/**
 * Propósito: Motor didáctico compartido de simulación de Git en memoria (`CursoGit`).
 * Responsabilidades: Modelar working directory (`disk`), staging (`index`), commits (`commits`),
 * ramas (`branches`), `HEAD` (simbólico o `detached`), `reflog`, `stashes`, conflictos de `merge`/`rebase`/`cherry-pick`
 * y remoto simulado (`origin` / `tracking`), validando nombres de ramas/archivos e interpretando comandos
 * explícitamente soportados sin ejecutar procesos del sistema operativo.
 * Dependencias: Ninguna externa; funciona tanto en el navegador (`window.CursoGit`) como en Node.js (`module.exports`).
 */
(function (root) {
    // Activa el modo estricto para detectar errores de alcance y asignaciones inválidas.
    'use strict';

    // Estas rutas son material de práctica inicial; el disco simulado nunca lee archivos reales del equipo.
    const original = { 'index.html': '<h1>Portada</h1>', 'app.js': 'const version = 1;' };
    // Verifica propiedad propia para evitar colisiones con claves heredadas de `Object.prototype` (p. ej. `toString`).
    const own = (files, name) => Object.hasOwn(files, name);
    // Ordenar las entradas evita que el orden de inserción altere la comparación entre dos snapshots.
    const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
    // La unión ordenada de claves permite detectar archivos eliminados que ya no existen en el mapa destino.
    const routes = (...maps) => [...new Set(maps.flatMap(map => Object.keys(map)))].sort();

    /**
     * Crea un escenario nuevo sin inicializar (`git init` pendiente).
     * @returns {object} Estado inicial con copias independientes de disco, índice, ramas, reflog y stashes.
     */
    function initial() {
        // Separa los mapas desde el inicio para que cambiar el disco no altere el índice ni otras sesiones.
        return { initialized: false, branch: 'main', branches: { main: null }, detached: null,
            disk: { ...original }, index: {}, commits: {}, serial: 0, viewedLog: false,
            reflog: [], stashes: [], merge: null, rewrite: null, origin: null, tracking: null };
    }

    /**
     * Resuelve el identificador de commit al que apunta `HEAD` (por rama activa o en modo detached).
     * @param {object} state Estado del repositorio simulado.
     * @returns {string|null} Hash simbólico del commit actual o `null` si aún no hay commits.
     */
    function head(state) {
        // Lee el SHA de la referencia activa o el SHA directo cuando HEAD está separado.
        return state.branch === null ? state.detached : state.branches[state.branch];
    }

    /**
     * Devuelve el mapa de archivos del commit elegido (o un objeto vacío antes del primer commit).
     * @param {object} state Estado del repositorio simulado.
     * @param {string|null} [id=head(state)] Identificador del commit a inspeccionar.
     * @returns {object} Mapa `{ ruta: contenido }` del snapshot solicitado.
     */
    function snapshot(state, id = head(state)) {
        // Una rama sin commits tiene un árbol vacío. El acceso opcional evita tratar null como un commit.
        return state.commits[id]?.files || {};
    }

    /**
     * Recorre los padres visibles desde `HEAD` en orden preorden, evitando visitar dos veces ancestros comunes.
     * @param {object} state Estado del repositorio simulado.
     * @returns {object[]} Lista ordenada de commits alcanzables desde `HEAD`.
     */
    function history(state) {
        // Acumula los commits alcanzables que luego mostrará el historial.
        const result = [];
        // Comienza en la punta visible y descubre los padres conforme recorre el grafo.
        const pending = [head(state)];
        // Registra cada SHA visitado porque dos ramas pueden llegar al mismo ancestro tras una fusión.
        const seen = new Set();
        // Continúa mientras queden referencias por visitar; shift y unshift dan prioridad a los padres recién descubiertos.
        while (pending.length) {
            const id = pending.shift(); // Saca la siguiente referencia pendiente para visitar sus padres.
            if (!id || seen.has(id)) continue; // Omite referencias vacías o commits ya visitados en merges.
            // Resuelve el identificador en el diccionario de commits del modelo.
            const commit = state.commits[id];
            // Añade el objeto completo al historial que consume la interfaz.
            result.push(commit);
            // Marca el identificador antes de recorrer los padres para no duplicar ancestros compartidos.
            seen.add(id);
            pending.unshift(commit.parent, commit.mergeParent); // Conserva prioridad del primer padre antes del mergeParent.
        }
        // Devuelve el recorrido en el orden calculado, con los ancestros compartidos una sola vez.
        return result;
    }

    /**
     * Clasifica el estado de una ruta entre dos snapshots usando códigos abreviados de Git (` `, `A`, `D`, `M`).
     * @param {object} before Snapshot base.
     * @param {object} after Snapshot posterior.
     * @param {string} file Ruta a comparar.
     * @returns {string} Código de estado de un carácter.
     */
    function change(before, after, file) {
        // Un espacio indica que los dos estados tienen el mismo contenido para esa ruta.
        if (before[file] === after[file]) return ' ';
        // La ausencia en la base indica alta, la ausencia en el destino indica baja y dos versiones distintas indican modificación.
        return !own(before, file) ? 'A' : !own(after, file) ? 'D' : 'M';
    }

    /**
     * Calcula las líneas de `git status --short`: columna X (`HEAD` vs índice) y columna Y (índice vs disco).
     * @param {object} state Estado actual del repositorio.
     * @returns {string[]} Lista de líneas de estado corto; vacía si el árbol está limpio.
     */
    function status(state) {
        // El árbol del commit actual es la referencia para interpretar la primera columna.
        const base = snapshot(state);
        // Recorre la unión de rutas para mostrar también las que desaparecieron de un estado.
        return routes(base, state.index, state.disk).flatMap(file => {
            // X compara el snapshot confirmado con lo que quedaría en el próximo commit.
            const x = change(base, state.index, file);
            // Y compara el índice con las ediciones físicas que siguen pendientes.
            const y = change(state.index, state.disk, file);
            // Omite rutas iguales en los tres estados y conserva la excepción de un archivo borrado del índice pero presente en disco.
            return x === ' ' && y === ' ' ? [] : [
                (!own(state.index, file) && own(state.disk, file) ? (x === 'D' ? 'D  ' + file + '\n' : '') + '??'
                    : x + y) + ' ' + file
            ];
        });
    }

    /**
     * Resuelve referencias conocidas (`HEAD`, `origin/main`, `HEAD~n`, ramas o hashes explícitos).
     * @param {object} state Estado del repositorio.
     * @param {string} name Referencia o revisión a resolver.
     * @returns {string|null} Identificador del commit resuelto o `null` si no existe.
     */
    function revision(state, name) {
        // HEAD puede resolverse independientemente de si apunta a una rama o a un SHA directo.
        if (name === 'HEAD') return head(state);
        // origin/main es la referencia descargada local, distinta del estado actual del remoto.
        if (name === 'origin/main') return state.tracking;
        // `HEAD~n` recorre exclusivamente el primer padre `n` veces.
        const relative = /^HEAD~([1-9]\d{0,2})$/.exec(name);
        // Solo los nombres que coinciden con HEAD~n entran en el recorrido del primer padre.
        if (relative) {
            // Cada paso relativo parte de la revisión actual, igual que HEAD.
            let id = head(state);
            // Sigue el primer padre hasta agotar el número pedido o llegar a la raíz del historial.
            for (let count = 0; id && count < Number(relative[1]); count += 1) id = state.commits[id].parent;
            // El resultado puede ser null si el estudiante pide más antepasados de los disponibles.
            return id;
        }
        // Las ramas se resuelven antes que los identificadores de commit explícitos.
        if (own(state.branches, name)) return state.branches[name];
        // Una revisión desconocida no tiene un SHA válido en el modelo.
        return own(state.commits, name) ? name : null;
    }

    /**
     * Mueve `HEAD` (o la rama activa) al commit `id` y registra la transición en `reflog`.
     * @param {object} state Borrador mutable del estado.
     * @param {string} id Nuevo commit destino.
     * @param {string} action Descripción corta del movimiento para el reflog.
     */
    function updateHead(state, id, action) {
        // Registra primero la punta antigua y la nueva; unshift deja la transición más reciente al comienzo.
        state.reflog.unshift({ before: head(state), after: id, action });
        // Una rama activa recibe el movimiento en su puntero. En detached se actualiza HEAD directamente.
        if (state.branch) state.branches[state.branch] = id;
        // Sin rama activa, el movimiento cambia únicamente la referencia directa de HEAD.
        else state.detached = id;
    }

    /** Valida nombres de rama seguros siguiendo reglas simplificadas de `git check-ref-format`. */
    function branchName(name) {
        // Acepta un subconjunto de referencias y excluye rutas ambiguas y claves reservadas del objeto.
        return /^[A-Za-z0-9][A-Za-z0-9./_-]*$/.test(name || '')
            && !name.includes('..') && !name.split('/').some(part =>
                !part || part.startsWith('.') || part.endsWith('.') || part.endsWith('.lock'))
            && name !== 'HEAD' && !own(Object.prototype, name);
    }

    /** Valida nombres de archivo permitidos dentro del disco simulado. */
    function fileName(name) {
        // El laboratorio usa rutas planas y evita colisiones con propiedades heredadas.
        return typeof name === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) && !own(Object.prototype, name);
    }

    /**
     * Interpreta un comando explícitamente soportado. Nunca entrega el texto a una terminal del sistema.
     * @param {object} state Estado validado por el modelo o creado mediante `initial`.
     * @param {string} raw Texto escrito en la terminal didáctica.
     * @returns {{state: object, ok: boolean, message: string}} Transición y explicación.
     */
    function execute(state, raw) {
        // trim elimina espacios exteriores de la entrada sin modificar los espacios internos de un mensaje entre comillas.
        const command = raw.trim();
        // Los anclajes ^ y $ exigen una orden completa; la captura de comillas y su referencia inversa obligan a cerrar con el mismo delimitador.
        const commitMatch = /^git commit -m (["'])([^"'\r\n]+)\1$/.exec(command);
        // Divide el resto en prefijo, subcomando y argumentos posicionales de las operaciones admitidas.
        const [git, verb, ...args] = command.split(/\s+/);
        // Reúne los argumentos para comparar combinaciones exactas de opciones.
        const flags = args.join(' ');
        // Se edita una copia. Si una precondición falla, el estudiante conserva exactamente su estado anterior.
        const draft = structuredClone(state);
        // Un comando rechazado devuelve la instancia original. Los cambios del borrador quedan aislados.
        const fail = message => ({ state, ok: false, message });
        // Un comando aceptado entrega el borrador para que la interfaz pueda guardar el nuevo estado.
        const success = message => ({ state: draft, ok: true, message });
        // Conserva como base el snapshot visible al iniciar el comando. Rebase puede cambiar la revisión sobre la que aplica el parche.
        let base = snapshot(draft);
        // Una fusión o un push en avance rápido depende de alcanzabilidad, no del nombre ni del número de commits.
        const isAncestor = (earlier, later) => {
            // Busca hacia atrás desde la punta presuntamente más nueva.
            const queue = [later];
            // Controla los dos caminos de un merge con un solo conjunto para evitar recorrerlos dos veces.
            const visited = new Set();
            while (queue.length) {
                // Extrae una revisión de la pila de candidatos para visitar también sus padres.
                const id = queue.pop();
                // Ignora referencias vacías y ancestros compartidos ya recorridos.
                if (!id || visited.has(id)) continue;
                // Encontrar el SHA anterior demuestra que existe un camino de ascendencia.
                if (id === earlier) return true;
                visited.add(id);
                queue.push(draft.commits[id].parent, draft.commits[id].mergeParent);
            }
            // Si se agotaron los padres, la punta anterior no es alcanzable desde la candidata.
            return false;
        };
        /** Confirma una copia del índice. Las ediciones posteriores en disco quedan fuera del commit. */
        function commit(message) {
            // Genera un identificador legible y único en la simulación. Git real calcula el hash del objeto.
            const id = 'c' + String(draft.serial += 1).padStart(3, '0');
            // Solo un merge produce segundo padre. Rebase y cherry-pick reaplican cambios con un solo padre.
            const mergeParent = draft.merge?.kind === 'merge' ? draft.merge.target : null;
            draft.commits[id] = { id, message, parent: head(draft), mergeParent, files: { ...draft.index } };
            // El commit registra el resultado y consume la integración pendiente.
            draft.merge = null;
            updateHead(draft, id, 'commit: ' + message);
            // En rebase, el nuevo commit se creó con HEAD separado y debe quedar accesible desde la rama original.
            if (draft.rewrite) {
                // Recupera el nombre de rama guardado al preparar el rebase.
                draft.branch = draft.rewrite.branch;
                draft.branches[draft.branch] = id;
                // Limpia el puntero directo porque HEAD ha vuelto a una rama.
                draft.detached = null;
                // Descarta los datos transitorios una vez que la rama quedó actualizada.
                draft.rewrite = null;
            }
            // Entrega el SHA abreviado y el mensaje como confirmación de lo que guardó el índice.
            return success(id + ' ' + message);
        }
        /**
         * Compara tres versiones por ruta. Solo registra conflicto si ambos lados se apartaron de la base.
         * Para merge, parent es la base común. Para cherry-pick y rebase es el padre del cambio reproducido.
         */
        function integrate(parent, target, name, kind, message) {
            // Lee la versión entrante del objetivo de merge o del commit que se reproduce.
            const theirs = snapshot(draft, target);
            // Conserva las rutas que aún requieren decisión del estudiante antes de confirmar.
            const conflicts = [];
            // Incluye rutas de los tres estados para reconocer altas y eliminaciones además de ediciones.
            for (const file of routes(base, parent, theirs)) {
                if (base[file] === theirs[file] || theirs[file] === parent[file]) continue; // Ours ya contiene el cambio o theirs no aporta uno.
                if (base[file] !== parent[file]) {
                    conflicts.push(file);
                    draft.disk[file] = '<<<<<<< HEAD\n' + (base[file] ?? '') + '\n=======\n' + (theirs[file] ?? '') + '\n>>>>>>>';
                } else if (own(theirs, file)) {
                    draft.index[file] = draft.disk[file] = theirs[file];
                } else {
                    delete draft.disk[file];
                    delete draft.index[file];
                }
            }
            // Si un parche reproducido no cambió el índice, no generes un commit vacío.
            if (kind !== 'merge' && !conflicts.length && same(base, draft.index)) {
                // El rechazo informa de que el cambio ya estaba aplicado y mantiene el estado anterior.
                return fail('El cambio ya está presente; el commit quedaría vacío.');
            }
            draft.merge = { target, name, kind, message, conflicts }; // Mantiene contexto para --continue y --abort.
            return conflicts.length ? success('Conflictos en ' + conflicts.join(', ') + '. Edita y prepara el resultado, o aborta.')
                : commit(message);
        }
        // El laboratorio interpreta solo órdenes que comienzan con git.
        if (git !== 'git') return fail('Escribe un comando Git completo.');
        // En este modelo init se ofrece sin argumentos y prepara la rama inicial main.
        if (verb === 'init' && !args.length) {
            // Repetir init conserva archivos y referencias, como al volver a inicializar el mismo escenario.
            if (state.initialized) return success('Repositorio existente, archivos e historial conservados.');
            // Habilita las demás operaciones sin preparar automáticamente los archivos del disco.
            draft.initialized = true;
            // Comunica qué rama inicial quedó disponible tras la orden.
            return success('Repositorio inicializado en main.');
        }
        // Estado, commits y referencias requieren haber abierto el repositorio simulado.
        if (!state.initialized) return fail('Inicializa este repositorio con git init.');
        // Una vez iniciada una integración, solo su propio comando puede continuarla o abortarla.
        if (draft.merge && verb === draft.merge.kind) {
            // Abortar repone el snapshot de partida y limpia el contexto pendiente del comando.
            if (flags === '--abort') {
                // El rebase se inició en detached; para abortarlo primero hay que volver a su rama guardada.
                if (draft.rewrite) {
                    // Restaura el nombre de la rama de origen del rebase.
                    draft.branch = draft.rewrite.branch;
                    // Retira la referencia temporal que se usó para aplicar el parche sobre otra base.
                    draft.detached = null;
                    // Obtiene el snapshot de la rama restaurada, que puede ser distinto a la base temporal del rebase.
                    base = snapshot(draft);
                    // Consume el contexto de la reescritura cancelada.
                    draft.rewrite = null;
                }
                // Clona el snapshot inicial para que las operaciones posteriores sobre el índice sean independientes.
                draft.index = { ...base };
                // Restaura la copia del disco desde la misma base y quita los marcadores generados por la integración.
                draft.disk = { ...base };
                // Al quitar la operación pendiente ya no se acepta continuarla.
                draft.merge = null;
                // Confirma la restauración; el escenario solo admite integraciones que empezaron con árbol limpio.
                return success('Operación abortada. Se conservó el snapshot inicial.');
            }
            // Continuar requiere que el índice ya no tenga ninguna ruta pendiente de resolución.
            if (flags === '--continue' && !draft.merge.conflicts.length) return commit(draft.merge.message);
            // Informa que la operación sigue abierta y que aún se puede preparar o cancelar.
            return fail('Resuelve los conflictos, prepara los cambios y continúa o aborta.');
        }
        // Durante el conflicto permite inspeccionar y preparar sin perder el contexto de la integración.
        if (draft.merge && !['add', 'status', 'diff', 'commit'].includes(verb)) {
            // El estado anterior se conserva si se intenta una orden que cambiaría el contexto.
            return fail('Hay una integración pendiente. Resuelve las rutas y prepara el resultado o aborta.');
        }
        // Las dos opciones de estado abreviado comparten la misma salida didáctica.
        if (verb === 'status' && ['', '-s', '--short'].includes(flags)) {
            // Añade el indicador de rutas sin fusionar a las diferencias de disco e índice.
            const lines = [...status(draft), ...(draft.merge?.conflicts || []).map(file => 'UU ' + file)];
            // Expone la rama activa o el SHA directo y deja explícito el caso de árbol limpio.
            return success('HEAD: ' + (draft.branch || head(draft) + ' (detached)') + '\n' + (lines.join('\n') || 'Árbol limpio.'));
        }
        // El subcomando add elige qué rutas del árbol se copiarán al próximo snapshot.
        if (verb === 'add') {
            // Valida todas las rutas antes de preparar cualquiera, incluidas eliminaciones conocidas por el índice.
            const input = args[0] === '--' ? args.slice(1) : args;
            // Si se pasó `.` o `-A` como único argumento, selecciona la unión de disco, índice y HEAD.
            const selected = ['.', '-A'].includes(input[0]) && input.length === 1
                ? routes(draft.disk, draft.index, base) : input;
            // Rechaza rutas vacías, inválidas o inexistentes en disco, índice y HEAD.
            if (!selected.length || selected.some(file => !fileName(file) ||
                    ![draft.disk, draft.index, base].some(map => own(map, file)))) {
                // El rechazo evita preparar solo parte de una lista de rutas mal escrita.
                return fail('Indica rutas existentes o usa git add .');
            }
            // Si hay conflicto pendiente, impide preparar el archivo mientras conserve marcadores `<<<<<<<`, `=======` o `>>>>>>>`.
            if (draft.merge && selected.some(file => draft.merge.conflicts.includes(file) &&
                    /^(<<<<<<<|=======|>>>>>>>)/m.test(draft.disk[file] || ''))) {
                // Los marcadores son material de diagnóstico. Resolver el escenario exige editar antes de preparar.
                return fail('Retira los marcadores del conflicto antes de preparar la resolución.');
            }
            // Copia la versión actual del disco al índice o elimina la entrada del índice si fue borrada en disco.
            for (const file of selected) {
                // Una ruta aún presente se copia al índice; una eliminada se representa quitando su entrada.
                if (own(draft.disk, file)) draft.index[file] = draft.disk[file];
                else delete draft.index[file];
            }
            // filter conserva únicamente los conflictos cuya ruta no pertenece a selected; preparar una resolución retira esa ruta de los pendientes.
            if (draft.merge) draft.merge.conflicts = draft.merge.conflicts.filter(file => !selected.includes(file));
            // Enumera las rutas afectadas para que el estudiante contraste el alcance con git diff.
            return success('Índice actualizado: ' + selected.join(', '));
        }
        // Soporta `git rm --cached [--] <ruta>` para retirar un archivo del índice sin borrarlo del disco.
        const cached = args[0] === '--cached' && args[1] === '--' ? args.slice(2) : args.slice(1);
        // La retirada del índice solo procede para una ruta preparada y una opción --cached reconocida.
        if (verb === 'rm' && args[0] === '--cached' && cached.length === 1 && own(draft.index, cached[0])) {
            // La desestructuración extrae la única ruta después de validar que existe en el índice.
            const [file] = cached;
            // Protege al estudiante si el índice tiene cambios distintos tanto de HEAD como del disco.
            if (draft.index[file] !== base[file] && draft.index[file] !== draft.disk[file]) {
                // Evita descartar una tercera versión que solo se conserva en el índice.
                return fail('La versión preparada difiere de HEAD y del disco; revisa el índice antes de retirarla.');
            }
            delete draft.index[file];
            // Confirma que esta operación cambió la entrada de seguimiento y dejó intacta la copia de trabajo.
            return success('Ruta retirada del índice; el archivo físico permanece.');
        }
        // Implementa `git diff`, `git diff --cached` y su sinónimo `git diff --staged` (con o sin `--name-status`).
        if (verb === 'diff' && ['--cached', '--staged', '--cached --name-status', '--staged --name-status', '--name-status', ''].includes(flags)) {
            const isStaged = flags.includes('--cached') || flags.includes('--staged');
            // `--cached`/`--staged` compara HEAD vs índice; sin esas banderas compara índice vs disco.
            const before = isStaged ? base : draft.index;
            // La comparación termina en el índice con --cached/--staged y en el disco sin esa opción.
            const after = isStaged ? draft.index : draft.disk;
            // La unión de rutas permite listar también los archivos ausentes en el estado de destino.
            const changes = routes(before, after).flatMap(file => {
                // Calcula la letra que describe el cambio según presencia y contenido en los dos estados comparados.
                const mark = change(before, after, file);
                // Omite archivos sin cambios o archivos nuevos no rastreados (`A`) cuando no se usa `--cached`/`--staged`.
                return mark === ' ' || (!isStaged && mark === 'A')
                    ? [] : [mark + '\t' + file];
            });
            // Una salida vacía de diferencias se explica de forma explícita en la simulación.
            return success(changes.join('\n') || 'Sin diferencias.');
        }
        // Restore copia una versión entre estados sin crear commits ni mover referencias.
        if (verb === 'restore') {
            // Con `--staged`, el índice se restaura desde HEAD; sin él se copia del índice al disco.
            const staged = args[0] === '--staged';
            // Retira la opción de destino si existe y conserva los argumentos de ruta.
            const rest = staged || args[0] === '--worktree' ? args.slice(1) : args;
            // El separador -- permite marcar dónde empiezan las rutas.
            const paths = rest[0] === '--' ? rest.slice(1) : rest;
            // Para restaurar el índice, toma HEAD como origen. Para restaurar el disco, toma el índice.
            const source = staged ? base : draft.index;
            // Elige el mapa que se va a sustituir y deja intacto el otro estado.
            const dest = staged ? draft.index : draft.disk;
            // Antes del primer commit no existe HEAD; orienta a usar `git rm --cached`.
            if (staged && !head(draft)) return fail('HEAD aún no existe. Usa git rm --cached ruta para retirar una preparación inicial.');
            // Valida una ruta exacta y exige que el estado de origen permita identificarla.
            if (paths.length !== 1 || !fileName(paths[0])
                || !(own(source, paths[0]) || (staged && own(dest, paths[0])))) {
                // El rechazo conserva tanto la preparación como las ediciones físicas.
                return fail('Indica una ruta disponible en el índice o en HEAD.');
            }
            // Extrae la ruta literal que superó las comprobaciones anteriores.
            const file = paths[0];
            // Escribe la versión origen en destino o la elimina del destino si no existía en el origen.
            if (own(source, file)) dest[file] = source[file];
            else delete dest[file];
            // La salida identifica el único destino modificado para contrastarlo con status.
            return success(staged ? 'Índice restaurado desde HEAD. Disco intacto.' : 'Archivo restaurado desde el índice.');
        }
        // Solo una cabecera completa de commit -m entra en la rama de confirmación.
        if (commitMatch) {
            // Extrae el mensaje del commit y valida que no queden conflictos ni un índice idéntico a HEAD.
            const message = commitMatch[2].trim();
            // Un commit de integración requiere terminar todas las resoluciones.
            if (draft.merge?.conflicts.length) return fail('Todavía hay rutas sin resolver.');
            // La práctica exige un mensaje y cambios preparados, excepto al cerrar un merge válido.
            if (!message || (!draft.merge && same(base, draft.index))) return fail('Prepara un cambio y escribe un mensaje de commit.');
            // Confirma el snapshot del índice con un padre, o dos si el contexto es un merge.
            return commit(message);
        }
        // Fetch solo reconoce origin y actualiza la referencia de seguimiento sin integrar.
        if (verb === 'fetch' && flags === 'origin') {
            // Descargar actualiza únicamente la referencia de seguimiento `origin/main` sin alterar `main`.
            if (!draft.origin) return fail('No existe un remoto origin en este escenario.');
            // Copia la punta remota en la referencia local para que pueda compararse con main.
            draft.tracking = draft.origin;
            // Informa del SHA observado sin cambiar HEAD, disco ni índice.
            return success('origin/main local actualizado: ' + draft.tracking);
        }
        // La práctica publica únicamente la rama main en el remoto simulado.
        if (verb === 'push' && flags === 'origin main') {
            // Si el remoto no es ancestro del destino, publicar reemplazaría trabajo ajeno y se rechaza.
            const target = draft.branches.main;
            // Una publicación requiere un remoto configurado y un SHA de main que se pueda enviar.
            if (!draft.origin || !target) return fail('Configura origin y prepara una rama main con commits.');
            // Rechaza la sustitución de una punta remota que no sea ancestro de la propuesta.
            if (!isAncestor(draft.origin, target)) return fail('Push rechazado (non-fast-forward). Descarga e integra el trabajo remoto.');
            // Cuando el remoto acepta, su punta y la referencia observada pasan a coincidir.
            draft.origin = draft.tracking = target;
            // Comunica la nueva punta remota una vez aceptado el avance.
            return success('El remoto simulado avanzó a ' + target);
        }
        // Cherry-pick reproduce el cambio de una sola revisión identificada por el estudiante.
        if (verb === 'cherry-pick' && args.length === 1) {
            // Busca el commit origen y exige árbol limpio y commit de un solo padre.
            const target = revision(draft, args[0]);
            // Consulta el commit completo para comparar su árbol con el de su padre.
            const entry = draft.commits[target];
            // Exige un historial y un árbol limpio. Los commits de merge requieren una estrategia que este modelo no cubre.
            if (!entry || entry.mergeParent || !head(draft) || status(draft).length) {
                // Ofrece un requisito reproducible en lugar de intentar aplicar un parche incompleto.
                return fail('Elige un commit de un solo linaje y parte de un árbol limpio.');
            }
            // Calcula el cambio del commit elegido respecto a su primer padre y lo aplica a la rama actual.
            return integrate(snapshot(draft, entry.parent), target, entry.id, 'cherry-pick', entry.message);
        }
        // Rebase admite una base de destino para reaplicar un solo commit privado en este escenario.
        if (verb === 'rebase' && args.length === 1) {
            // El caso educativo reproduce un commit privado sobre la base `onto` y guarda la rama para resolver o abortar.
            const onto = revision(draft, args[0]);
            // El commit que se reproduce es la punta actual antes de cambiar temporalmente HEAD.
            const source = draft.commits[head(draft)];
            // Comprueba los límites de este modelo antes de cambiar referencias o el árbol.
            if (!onto || !source?.parent || !draft.branch || status(draft).length || source.mergeParent
                || !isAncestor(source.parent, onto) || isAncestor(source.id, onto)) {
                // El diagnóstico explica que el laboratorio simplifica el rebase de varias revisiones.
                return fail('El rebase de este laboratorio requiere una rama limpia con un solo commit privado sobre una base común.');
            }
            // Ya existe esa base como padre y la operación no necesita recrear el commit.
            if (source.parent === onto) return success('La rama ya está sobre esa base.');
            // Coloca temporalmente HEAD en detached sobre `onto` antes de reaplicar el cambio de `source`.
            draft.rewrite = { branch: draft.branch };
            // Deja HEAD separado mientras aplica el parche para conservar la punta original durante el intento.
            draft.branch = null;
            // Coloca el puntero directo en la base elegida para que el nuevo commit parta de ella.
            draft.detached = onto;
            // El origen de la comparación ahora es el árbol de la base nueva.
            base = snapshot(draft);
            // Prepara una copia de esa base en el índice antes de integrar.
            draft.index = { ...base };
            // Usa una copia separada para que resolver cambios en el disco no altere el índice de inmediato.
            draft.disk = { ...base };
            // Aplica el cambio del commit privado respecto a su padre anterior.
            return integrate(snapshot(draft, source.parent), source.id, source.id, 'rebase', source.message);
        }
        // Merge admite una referencia y una opción de estrategia dentro del subconjunto modelado.
        if (verb === 'merge') {
            // Separa la estrategia opcional del nombre de destino que se tiene que resolver.
            const [mode, name] = args.length === 1 ? ['', args[0]] : args;
            // Convierte la rama o referencia entrante en un SHA del grafo simulado.
            const target = revision(draft, name);
            // Conserva la punta local antes de comparar parentescos.
            const current = head(draft);
            // La práctica exige dos commits válidos y un árbol limpio para restaurar con facilidad si aparece conflicto.
            if (!current || !target || status(draft).length || args.length > 2
                    || !['', '--no-ff', '--ff-only'].includes(mode)) {
                // Si los argumentos o el contexto son inválidos, deja ambas ramas intactas.
                return fail('Usa git merge con una referencia existente y un árbol limpio.');
            }
            // La rama actual ya contiene la referencia de destino y no requiere ningún cambio.
            if (isAncestor(target, current)) return success('La referencia indicada ya está integrada.');
            // Si la rama local es ancestro, puede avanzar al destino salvo que se pida una fusión explícita.
            if (isAncestor(current, target) && mode !== '--no-ff') {
                // El nuevo índice representa el snapshot al que avanzará la rama.
                draft.index = { ...snapshot(draft, target) };
                // Replica el mismo contenido en disco sin compartir el mapa del índice.
                draft.disk = { ...draft.index };
                updateHead(draft, target, 'merge: avance rápido');
                // Informa de que solo se movió la punta y no se creó un commit de merge.
                return success('Avance rápido hasta ' + target);
            }
            // Un avance rápido obligatorio se detiene cuando cada rama tiene commits propios.
            if (mode === '--ff-only') return fail('Las ramas divergen; no hay avance rápido.');
            // Busca un ancestro compartido para comparar los dos cambios en casos simples de la práctica.
            const ancestor = history(draft).find(entry => isAncestor(entry.id, target));
            // Este modelo solo representa historias que se desprenden de un origen común.
            if (!ancestor) return fail('Este simulador requiere un historial común.');
            // Compara la base común con ambas puntas y registra la operación con segundo padre.
            return integrate(ancestor.files, target, name, 'merge', 'Merge ' + name);
        }
        // El modo de reset determina si se cambian, además de la referencia, el índice y el disco.
        if (verb === 'reset' && args.length === 2 && ['--soft', '--mixed', '--hard'].includes(args[0])) {
            // Soft conserva índice y disco. Mixed cambia índice. Hard también cambia rutas rastreadas en disco.
            const target = revision(draft, args[1]);
            // Valida la revisión antes de mover punteros o descartar ediciones.
            if (!target) return fail('Indica un commit o referencia existente.');
            // Obtiene el árbol del destino para los modos que cambian archivos o preparación.
            const files = snapshot(draft, target);
            // Solo hard sincroniza las rutas rastreadas del directorio de trabajo.
            if (args[0] === '--hard') {
                // La unión de caminos detecta tanto archivos reemplazados como salidas del seguimiento.
                for (const file of routes(base, draft.index, files)) {
                    // Escribe en disco el archivo de destino si está presente; en otro caso descarta la ruta rastreada.
                    if (own(files, file)) draft.disk[file] = files[file];
                    else delete draft.disk[file];
                }
            }
            // Soft conserva el índice. Mixed y hard lo alinean con el árbol destino.
            if (args[0] !== '--soft') draft.index = { ...files };
            updateHead(draft, target, 'reset ' + args[0]);
            // Distingue en la salida los dos estados que cada modo cambió o conservó.
            return success(args[0] === '--hard'
                ? 'Reset simulado: descartaste ediciones de rutas rastreadas. El reflog conserva el commit anterior.'
                : 'HEAD apunta a ' + target + '. El árbol de trabajo no se modificó.');
        }
        // El reflog de la práctica muestra movimientos locales del puntero.
        if (verb === 'reflog' && !args.length) {
            // map transforma cada entrada del reflog en texto con origen, destino y acción; no cambia las referencias al consultar el historial.
            return success(draft.reflog.map(entry => (entry.before || '(inicio)') + ' → ' + entry.after + ' ' + entry.action)
                .join('\n') || 'Todavía no hay movimientos registrados.');
        }
        // Revert aplica la diferencia inversa como otro commit en vez de mover la rama hacia atrás.
        if (verb === 'revert' && args.length === 1) {
            // Lee el commit a invertir, para comparar su árbol con el del padre.
            const target = draft.commits[revision(draft, args[0])];
            // La simulación invierte commits de un solo padre a partir de una copia limpia.
            if (!target || target.mergeParent || status(draft).length) return fail('Indica un commit de un solo linaje y parte de un árbol limpio.');
            // Usa como destino de cada cambio la versión previa al commit elegido.
            const parent = snapshot(draft, target.parent);
            // Selecciona únicamente las rutas que ese commit cambió, incluidas altas y bajas.
            const changed = routes(parent, target.files).filter(file => parent[file] !== target.files[file]);
            // Comprueba que el cambio sigue presente tal como se registró antes de intentar invertirlo.
            if (!changed.length || changed.some(file => draft.disk[file] !== target.files[file])) {
                // Evita sobrescribir trabajo posterior cuando el inverso no puede aplicarse directamente.
                return fail('La inversión no se puede aplicar limpiamente al snapshot actual.');
            }
            // Aplica el inverso a cada ruta afectada por la revisión original.
            for (const file of changed) {
                // Si el padre contenía la ruta, recupera aquella versión en disco.
                if (own(parent, file)) draft.disk[file] = parent[file];
                else delete draft.disk[file];
            }
            // Prepara el resultado completo tras verificar que el árbol estaba limpio al iniciar.
            draft.index = { ...draft.disk };
            // Crea la revisión inversa y conserva el commit que originó el cambio.
            return commit('Revert ' + target.message);
        }
        // La opción -u incluye archivos nuevos que aún no tienen entrada en el índice.
        if (verb === 'stash' && ['push', 'push -u'].includes(flags)) {
            // Conserva la versión original de cada ruta para detectar un choque cuando se vuelva a aplicar.
            if (!head(draft)) return fail('El stash necesita un commit inicial.');
            // Las rutas rastreadas se obtienen de HEAD y del índice.
            const tracked = routes(base, draft.index);
            // Con -u la selección considera además el árbol de trabajo para incluir archivos sin seguimiento.
            const files = flags.endsWith('-u') ? routes(draft.disk, base, draft.index) : tracked;
            // filter compara ambos estados con el snapshot base; || incluye una ruta si cambia en cualquiera de las dos áreas.
            const changes = files.filter(file => draft.disk[file] !== base[file] || draft.index[file] !== base[file]);
            // No registra una entrada vacía si ninguna ruta cambió dentro del alcance solicitado.
            if (!changes.length) return fail('No hay cambios que guardar con estas opciones.');
            draft.stashes.unshift(changes.map(file => ({ file, value: draft.disk[file] ?? null, previous: base[file] ?? null })));
            // Repone el índice base una vez guardadas las diferencias en la entrada de stash.
            draft.index = { ...base };
            // Devuelve cada ruta guardada a su estado anterior a las modificaciones.
            for (const file of changes) {
                // Las rutas del snapshot vuelven con el contenido confirmado; las restantes salen del disco simulado.
                if (own(base, file)) draft.disk[file] = base[file];
                else delete draft.disk[file];
            }
            // Informa qué rutas se guardaron para comprobar el efecto de -u.
            return success('Guardado en stash simulado: ' + changes.join(', '));
        }
        // Listar muestra las entradas sin aplicar ni consumir ninguna.
        if (verb === 'stash' && flags === 'list') {
            // Las referencias se numeran desde la última entrada guardada.
            return success(draft.stashes.map((entry, index) => 'stash@{' + index + '}: ' + entry.map(change => change.file).join(', '))
                .join('\n') || 'Sin entradas de stash.');
        }
        // Apply y pop comparten la restauración, pero pop consume una entrada si tuvo éxito.
        if (verb === 'stash' && ['apply', 'pop'].includes(flags)) {
            // Sin selector explícito, ambos comandos usan la entrada más reciente del modelo.
            const entry = draft.stashes[0];
            // Evita modificar el árbol cuando no existe un borrador que recuperar.
            if (!entry) return fail('No hay entradas de stash.');
            // Compara índice y disco con la versión previa para no mezclar ediciones incompatibles.
            if (entry.some(({ file, previous }) => (draft.disk[file] ?? null) !== previous || (draft.index[file] ?? null) !== previous)) {
                // Al rechazar la recuperación deja el borrador disponible para otro intento.
                return fail('El borrador chocaría con cambios actuales; se conservó el stash sin modificar archivos.');
            }
            // Recorre las rutas del borrador en lugar de sustituir todo el árbol.
            for (const { file, value } of entry) {
                // Un valor nulo representa una eliminación guardada en esa ruta.
                if (value === null) delete draft.disk[file];
                else draft.disk[file] = value;
            }
            // Retira la entrada únicamente para pop y después de aplicar todo su contenido.
            if (flags === 'pop') draft.stashes.shift();
            // Explica si quedó una copia en el stash tras la recuperación.
            return success(flags === 'pop' ? 'Se aplicó y retiró la entrada.' : 'Se aplicó el borrador y quedó una copia en el stash.');
        }
        // Log y log --oneline comparten el historial abreviado del ejercicio.
        if (verb === 'log' && ['', '--oneline'].includes(flags)) {
            // Obtiene revisiones alcanzables desde la punta actual.
            const commits = history(draft);
            // Una rama sin su primer commit todavía no ofrece un historial visible.
            if (!commits.length) return fail('La rama todavía no contiene commits.');
            // Registra que el estudiante inspeccionó el historial para evaluar el objetivo de la misión.
            draft.viewedLog = true;
            // Une un identificador y su mensaje por cada revisión recorrida.
            return success(commits.map(commit => commit.id + ' ' + commit.message).join('\n'));
        }
        // Branch sin argumentos permite observar qué referencias existen.
        if (verb === 'branch' && !args.length) {
            // El asterisco señala la rama activa y deja todas sin marcar si HEAD está separado.
            return success(Object.keys(draft.branches).map(name => (draft.branch === name ? '* ' : '  ') + name).join('\n'));
        }
        // Branch con nombre crea una referencia, con un SHA opcional como punto de inicio.
        if (verb === 'branch' && [1, 2].includes(args.length) && branchName(args[0])) {
            // Sin punto de partida explícito, la referencia nace en el commit de HEAD.
            const target = args[1] ? revision(draft, args[1]) : head(draft);
            // Valida el destino y evita sobrescribir una rama existente.
            if (!target || own(draft.branches, args[0])) return fail('Necesitas un commit y un nombre de rama disponible.');
            draft.branches[args[0]] = target;
            // Informa que crear el puntero no activa la nueva rama.
            return success('Rama creada sin cambiar HEAD.');
        }
        // Switch y checkout comparten el manejo de ramas dentro del subconjunto declarado.
        if (verb === 'switch' || verb === 'checkout') {
            // Reconoce las dos opciones equivalentes para crear y activar una rama.
            const create = (verb === 'switch' && args[0] === '-c') || (verb === 'checkout' && args[0] === '-b');
            // Comprueba que la creación tenga un solo nombre válido y ningún argumento extra.
            if (create && args.length === 2 && branchName(args[1])) {
                // Una nueva rama requiere un commit que señalar y un nombre que no exista.
                if (own(draft.branches, args[1]) || !head(draft)) return fail('Necesitas un commit y un nombre de rama disponible.');
                draft.branches[args[1]] = head(draft);
                // Activa la nueva referencia después de copiar la punta actual.
                draft.branch = args[1];
                // Deja atrás el puntero directo porque la rama nueva conserva esa revisión.
                draft.detached = null;
                // Confirma que la nueva rama quedó activa.
                return success('Rama creada: ' + draft.branch);
            }
            // Switch --detach recibe una revisión y evita mover o crear ramas.
            const detach = verb === 'switch' && args[0] === '--detach' && args.length === 2;
            // Una revisión separada ocupa la posición posterior a --detach.
            const name = detach ? args[1] : args[0];
            // Sin --detach se exige una rama reconocida.
            const branch = args.length === 1 && own(draft.branches, name);
            // Resuelve el destino solo cuando la forma de la orden es válida.
            const target = (branch || detach) && revision(draft, name);
            // La instrucción de ayuda distingue activar una rama de visitar un SHA.
            if (!target) return fail('Indica una rama existente o usa git switch --detach c001.');
            // Solo sustituye el árbol cuando el destino tiene otro commit.
            if (target !== head(draft)) {
                // La práctica exige partir de estados iguales para cambiar el snapshot sin que se pierdan ediciones.
                if (status(draft).length) return fail('Este simulador exige un árbol limpio para cambiar de snapshot.');
                // Prepara una copia del árbol de destino como índice del nuevo contexto.
                draft.index = { ...snapshot(draft, target) };
                // Separa el directorio de trabajo del índice para que las ediciones futuras queden pendientes.
                draft.disk = { ...draft.index };
            }
            // Para una rama guarda su nombre. Para detached deja la rama vacía y usa el SHA directo.
            draft.branch = branch ? name : null;
            // El puntero directo se conserva solo cuando ninguna rama proporciona HEAD.
            draft.detached = branch ? null : target;
            // La salida explica cómo conservar futuros commits al trabajar con HEAD separado.
            return success(branch ? 'Rama activa: ' + name : 'Detached HEAD en ' + target + '. Crea una rama para conservar commits nuevos.');
        }
        // Enumera formas de ayuda en lugar de aceptar comandos que el modelo no implementa.
        return fail('Operación fuera del conjunto soportado o argumentos incorrectos. Escribe help.');
    }

    /**
     * Actualiza solo el árbol de trabajo. `null` simula una eliminación y no borra la copia preparada.
     * @param {object} state Estado actual.
     * @param {string} file Ruta del archivo de práctica.
     * @param {string|null} value Contenido nuevo o ausencia deliberada.
     * @returns {object} Copia actualizada o entrada intacta si los argumentos son inválidos.
     */
    function edit(state, file, value) {
        // Rechaza nombres de archivo inválidos o valores que no sean texto ni `null`.
        if (!fileName(file) || (value !== null && typeof value !== 'string')) return state;
        // Trabaja sobre una copia profunda para mantener inmutabilidad del estado recibido.
        const draft = structuredClone(state);
        // `null` elimina la entrada del disco simulado; cualquier cadena actualiza su contenido.
        if (value === null) delete draft.disk[file];
        else draft.disk[file] = value;
        // Devuelve el nuevo estado de práctica; el repositorio anterior queda disponible para comparar o deshacer la simulación.
        return draft;
    }

    // Reúne la API pública compartida entre Node.js (pruebas) y navegador (`window.CursoGit`).
    const api = { initial, execute, edit, history, head, status, snapshot };
    // Node recibe el modelo para pruebas y el navegador lo expone a los paneles que lo usan.
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.CursoGit = api;
})(globalThis);
