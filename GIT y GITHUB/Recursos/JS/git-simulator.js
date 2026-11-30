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
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return state.branch === null ? state.detached : state.branches[state.branch];
    }

    /**
     * Devuelve el mapa de archivos del commit elegido (o un objeto vacío antes del primer commit).
     * @param {object} state Estado del repositorio simulado.
     * @param {string|null} [id=head(state)] Identificador del commit a inspeccionar.
     * @returns {object} Mapa `{ ruta: contenido }` del snapshot solicitado.
     */
    function snapshot(state, id = head(state)) {
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return state.commits[id]?.files || {};
    }

    /**
     * Recorre los padres visibles desde `HEAD` en orden preorden, evitando visitar dos veces ancestros comunes.
     * @param {object} state Estado del repositorio simulado.
     * @returns {object[]} Lista ordenada de commits alcanzables desde `HEAD`.
     */
    function history(state) {
        // Conserva el orden de los elementos de result para recorrerlos sin alterar su secuencia.
        const result = [];
        // Conserva el orden de los elementos de pending para recorrerlos sin alterar su secuencia.
        const pending = [head(state)];
        // Calcula seen a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const seen = new Set();
        while (pending.length) {
            const id = pending.shift(); // Saca la siguiente referencia pendiente para visitar sus padres.
            if (!id || seen.has(id)) continue; // Omite referencias vacías o commits ya visitados en merges.
            const commit = state.commits[id];
            result.push(commit);
            seen.add(id);
            pending.unshift(commit.parent, commit.mergeParent); // Conserva prioridad del primer padre antes del mergeParent.
        }
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (before[file] === after[file]) return ' ';
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return !own(before, file) ? 'A' : !own(after, file) ? 'D' : 'M';
    }

    /**
     * Calcula las líneas de `git status --short`: columna X (`HEAD` vs índice) y columna Y (índice vs disco).
     * @param {object} state Estado actual del repositorio.
     * @returns {string[]} Lista de líneas de estado corto; vacía si el árbol está limpio.
     */
    function status(state) {
        // Calcula base a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const base = snapshot(state);
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return routes(base, state.index, state.disk).flatMap(file => {
            // Calcula x a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const x = change(base, state.index, file);
            // Calcula y a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const y = change(state.index, state.disk, file);
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (name === 'HEAD') return head(state);
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (name === 'origin/main') return state.tracking;
        // `HEAD~n` recorre exclusivamente el primer padre `n` veces.
        const relative = /^HEAD~([1-9]\d{0,2})$/.exec(name);
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (relative) {
            // Calcula id a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            let id = head(state);
            // Avanza por índice porque la posición permite calcular el siguiente elemento.
            for (let count = 0; id && count < Number(relative[1]); count += 1) id = state.commits[id].parent;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return id;
        }
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (own(state.branches, name)) return state.branches[name];
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return own(state.commits, name) ? name : null;
    }

    /**
     * Mueve `HEAD` (o la rama activa) al commit `id` y registra la transición en `reflog`.
     * @param {object} state Borrador mutable del estado.
     * @param {string} id Nuevo commit destino.
     * @param {string} action Descripción corta del movimiento para el reflog.
     */
    function updateHead(state, id, action) {
        state.reflog.unshift({ before: head(state), after: id, action });
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (state.branch) state.branches[state.branch] = id;
        else state.detached = id;
    }

    /** Valida nombres de rama seguros siguiendo reglas simplificadas de `git check-ref-format`. */
    function branchName(name) {
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return /^[A-Za-z0-9][A-Za-z0-9./_-]*$/.test(name || '')
            && !name.includes('..') && !name.split('/').some(part =>
                !part || part.startsWith('.') || part.endsWith('.') || part.endsWith('.lock'))
            && name !== 'HEAD' && !own(Object.prototype, name);
    }

    /** Valida nombres de archivo permitidos dentro del disco simulado. */
    function fileName(name) {
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return typeof name === 'string' && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(name) && !own(Object.prototype, name);
    }

    /**
     * Interpreta un comando explícitamente soportado. Nunca entrega el texto a una terminal del sistema.
     * @param {object} state Estado validado por el modelo o creado mediante `initial`.
     * @param {string} raw Texto escrito en la terminal didáctica.
     * @returns {{state: object, ok: boolean, message: string}} Transición y explicación.
     */
    function execute(state, raw) {
        // La coincidencia completa impide aceptar argumentos después del mensaje de commit.
        const command = raw.trim();
        // Calcula commitMatch a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const commitMatch = /^git commit -m (["'])([^"'\r\n]+)\1$/.exec(command);
        // Calcula los valores a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const [git, verb, ...args] = command.split(/\s+/);
        // Calcula flags a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const flags = args.join(' ');
        // Se edita una copia. Si una precondición falla, el estudiante conserva exactamente su estado anterior.
        const draft = structuredClone(state);
        // Calcula fail a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const fail = message => ({ state, ok: false, message });
        // Calcula success a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        const success = message => ({ state: draft, ok: true, message });
        // Calcula base a partir del estado disponible para reutilizar el resultado del repositorio simulado.
        let base = snapshot(draft);
        // Una fusión o un push en avance rápido depende de alcanzabilidad, no del nombre ni del número de commits.
        const isAncestor = (earlier, later) => {
            // Conserva el orden de los elementos de queue para recorrerlos sin alterar su secuencia.
            const queue = [later];
            // Calcula visited a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const visited = new Set();
            while (queue.length) {
                // Calcula id a partir del estado disponible para reutilizar el resultado del repositorio simulado.
                const id = queue.pop();
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (!id || visited.has(id)) continue;
                // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
                if (id === earlier) return true;
                visited.add(id);
                queue.push(draft.commits[id].parent, draft.commits[id].mergeParent);
            }
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return false;
        };
        /** Confirma una copia del índice. Las ediciones posteriores en disco quedan fuera del commit. */
        function commit(message) {
            // Calcula id a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const id = 'c' + String(draft.serial += 1).padStart(3, '0');
            // Calcula mergeParent a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const mergeParent = draft.merge?.kind === 'merge' ? draft.merge.target : null;
            draft.commits[id] = { id, message, parent: head(draft), mergeParent, files: { ...draft.index } };
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.merge = null;
            updateHead(draft, id, 'commit: ' + message);
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (draft.rewrite) {
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.branch = draft.rewrite.branch;
                draft.branches[draft.branch] = id;
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.detached = null;
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.rewrite = null;
            }
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(id + ' ' + message);
        }
        /**
         * Compara tres versiones por ruta. Solo registra conflicto si ambos lados se apartaron de la base.
         * Para merge, parent es la base común. Para cherry-pick y rebase es el padre del cambio reproducido.
         */
        function integrate(parent, target, name, kind, message) {
            // Calcula theirs a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const theirs = snapshot(draft, target);
            // Conserva el orden de los elementos de conflicts para recorrerlos sin alterar su secuencia.
            const conflicts = [];
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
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
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (kind !== 'merge' && !conflicts.length && same(base, draft.index)) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('El cambio ya está presente; el commit quedaría vacío.');
            }
            draft.merge = { target, name, kind, message, conflicts }; // Mantiene contexto para --continue y --abort.
            return conflicts.length ? success('Conflictos en ' + conflicts.join(', ') + '. Edita y prepara el resultado, o aborta.')
                : commit(message);
        }
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (git !== 'git') return fail('Escribe un comando Git completo.');
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'init' && !args.length) {
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (state.initialized) return success('Repositorio existente, archivos e historial conservados.');
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.initialized = true;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('Repositorio inicializado en main.');
        }
        // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
        if (!state.initialized) return fail('Inicializa este repositorio con git init.');
        // Una vez iniciada una integración, solo su propio comando puede continuarla o abortarla.
        if (draft.merge && verb === draft.merge.kind) {
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (flags === '--abort') {
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (draft.rewrite) {
                    // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                    draft.branch = draft.rewrite.branch;
                    // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                    draft.detached = null;
                    // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                    base = snapshot(draft);
                    // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                    draft.rewrite = null;
                }
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.index = { ...base };
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.disk = { ...base };
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.merge = null;
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return success('Operación abortada. Se conservó el snapshot inicial.');
            }
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (flags === '--continue' && !draft.merge.conflicts.length) return commit(draft.merge.message);
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return fail('Resuelve los conflictos, prepara los cambios y continúa o aborta.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (draft.merge && !['add', 'status', 'diff', 'commit'].includes(verb)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return fail('Hay una integración pendiente. Resuelve las rutas y prepara el resultado o aborta.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'status' && ['', '-s', '--short'].includes(flags)) {
            // Conserva el orden de los elementos de lines para recorrerlos sin alterar su secuencia.
            const lines = [...status(draft), ...(draft.merge?.conflicts || []).map(file => 'UU ' + file)];
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('HEAD: ' + (draft.branch || head(draft) + ' (detached)') + '\n' + (lines.join('\n') || 'Árbol limpio.'));
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'add') {
            // Valida todas las rutas antes de preparar cualquiera, incluidas eliminaciones conocidas por el índice.
            const input = args[0] === '--' ? args.slice(1) : args;
            // Si se pasó `.` o `-A` como único argumento, selecciona la unión de disco, índice y HEAD.
            const selected = ['.', '-A'].includes(input[0]) && input.length === 1
                ? routes(draft.disk, draft.index, base) : input;
            // Rechaza rutas vacías, inválidas o inexistentes en disco, índice y HEAD.
            if (!selected.length || selected.some(file => !fileName(file) ||
                    ![draft.disk, draft.index, base].some(map => own(map, file)))) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('Indica rutas existentes o usa git add .');
            }
            // Si hay conflicto pendiente, impide preparar el archivo mientras conserve marcadores `<<<<<<<`, `=======` o `>>>>>>>`.
            if (draft.merge && selected.some(file => draft.merge.conflicts.includes(file) &&
                    /^(<<<<<<<|=======|>>>>>>>)/m.test(draft.disk[file] || ''))) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('Retira los marcadores del conflicto antes de preparar la resolución.');
            }
            // Copia la versión actual del disco al índice o elimina la entrada del índice si fue borrada en disco.
            for (const file of selected) {
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (own(draft.disk, file)) draft.index[file] = draft.disk[file];
                else delete draft.index[file];
            }
            // Quita las rutas recién preparadas de la lista de conflictos sin resolver.
            if (draft.merge) draft.merge.conflicts = draft.merge.conflicts.filter(file => !selected.includes(file));
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('Índice actualizado: ' + selected.join(', '));
        }
        // Soporta `git rm --cached [--] <ruta>` para retirar un archivo del índice sin borrarlo del disco.
        const cached = args[0] === '--cached' && args[1] === '--' ? args.slice(2) : args.slice(1);
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'rm' && args[0] === '--cached' && cached.length === 1 && own(draft.index, cached[0])) {
            // Calcula los valores a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const [file] = cached;
            // Protege al estudiante si el índice tiene cambios distintos tanto de HEAD como del disco.
            if (draft.index[file] !== base[file] && draft.index[file] !== draft.disk[file]) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('La versión preparada difiere de HEAD y del disco; revisa el índice antes de retirarla.');
            }
            delete draft.index[file];
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('Ruta retirada del índice; el archivo físico permanece.');
        }
        // Implementa `git diff` y `git diff --cached` (con o sin `--name-status`).
        if (verb === 'diff' && ['--cached', '--cached --name-status', '--name-status', ''].includes(flags)) {
            // `--cached` compara HEAD vs índice; sin `--cached` compara índice vs disco.
            const before = flags.includes('--cached') ? base : draft.index;
            // Calcula after a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const after = flags.includes('--cached') ? draft.index : draft.disk;
            // Calcula changes a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const changes = routes(before, after).flatMap(file => {
                // Calcula mark a partir del estado disponible para reutilizar el resultado del repositorio simulado.
                const mark = change(before, after, file);
                // Omite archivos sin cambios o archivos nuevos no rastreados (`A`) cuando no se usa `--cached`.
                return mark === ' ' || (!flags.includes('--cached') && mark === 'A')
                    ? [] : [mark + '\t' + file];
            });
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(changes.join('\n') || 'Sin diferencias.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'restore') {
            // Con `--staged`, el índice se restaura desde HEAD; sin él se copia del índice al disco.
            const staged = args[0] === '--staged';
            // Calcula rest a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const rest = staged || args[0] === '--worktree' ? args.slice(1) : args;
            // Calcula paths a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const paths = rest[0] === '--' ? rest.slice(1) : rest;
            // Calcula source a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const source = staged ? base : draft.index;
            // Calcula dest a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const dest = staged ? draft.index : draft.disk;
            // Antes del primer commit no existe HEAD; orienta a usar `git rm --cached`.
            if (staged && !head(draft)) return fail('HEAD aún no existe. Usa git rm --cached ruta para retirar una preparación inicial.');
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (paths.length !== 1 || !fileName(paths[0])
                || !(own(source, paths[0]) || (staged && own(dest, paths[0])))) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('Indica una ruta disponible en el índice o en HEAD.');
            }
            // Calcula file a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const file = paths[0];
            // Escribe la versión origen en destino o la elimina del destino si no existía en el origen.
            if (own(source, file)) dest[file] = source[file];
            else delete dest[file];
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(staged ? 'Índice restaurado desde HEAD. Disco intacto.' : 'Archivo restaurado desde el índice.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (commitMatch) {
            // Extrae el mensaje del commit y valida que no queden conflictos ni un índice idéntico a HEAD.
            const message = commitMatch[2].trim();
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (draft.merge?.conflicts.length) return fail('Todavía hay rutas sin resolver.');
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!message || (!draft.merge && same(base, draft.index))) return fail('Prepara un cambio y escribe un mensaje de commit.');
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return commit(message);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'fetch' && flags === 'origin') {
            // Descargar actualiza únicamente la referencia de seguimiento `origin/main` sin alterar `main`.
            if (!draft.origin) return fail('No existe un remoto origin en este escenario.');
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.tracking = draft.origin;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('origin/main local actualizado: ' + draft.tracking);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'push' && flags === 'origin main') {
            // Si el remoto no es ancestro del destino, publicar reemplazaría trabajo ajeno y se rechaza.
            const target = draft.branches.main;
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!draft.origin || !target) return fail('Configura origin y prepara una rama main con commits.');
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!isAncestor(draft.origin, target)) return fail('Push rechazado (non-fast-forward). Descarga e integra el trabajo remoto.');
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.origin = draft.tracking = target;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('El remoto simulado avanzó a ' + target);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'cherry-pick' && args.length === 1) {
            // Busca el commit origen y exige árbol limpio y commit de un solo padre.
            const target = revision(draft, args[0]);
            // Calcula entry a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const entry = draft.commits[target];
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (!entry || entry.mergeParent || !head(draft) || status(draft).length) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('Elige un commit de un solo linaje y parte de un árbol limpio.');
            }
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return integrate(snapshot(draft, entry.parent), target, entry.id, 'cherry-pick', entry.message);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'rebase' && args.length === 1) {
            // El caso educativo reproduce un commit privado sobre la base `onto` y guarda la rama para resolver o abortar.
            const onto = revision(draft, args[0]);
            // Calcula source a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const source = draft.commits[head(draft)];
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (!onto || !source?.parent || !draft.branch || status(draft).length || source.mergeParent
                || !isAncestor(source.parent, onto) || isAncestor(source.id, onto)) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('El rebase de este laboratorio requiere una rama limpia con un solo commit privado sobre una base común.');
            }
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (source.parent === onto) return success('La rama ya está sobre esa base.');
            // Coloca temporalmente HEAD en detached sobre `onto` antes de reaplicar el cambio de `source`.
            draft.rewrite = { branch: draft.branch };
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.branch = null;
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.detached = onto;
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            base = snapshot(draft);
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.index = { ...base };
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.disk = { ...base };
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return integrate(snapshot(draft, source.parent), source.id, source.id, 'rebase', source.message);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'merge') {
            // Calcula los valores a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const [mode, name] = args.length === 1 ? ['', args[0]] : args;
            // Calcula target a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const target = revision(draft, name);
            // Calcula current a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const current = head(draft);
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (!current || !target || status(draft).length || args.length > 2
                    || !['', '--no-ff', '--ff-only'].includes(mode)) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('Usa git merge con una referencia existente y un árbol limpio.');
            }
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (isAncestor(target, current)) return success('La referencia indicada ya está integrada.');
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (isAncestor(current, target) && mode !== '--no-ff') {
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.index = { ...snapshot(draft, target) };
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.disk = { ...draft.index };
                updateHead(draft, target, 'merge: avance rápido');
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return success('Avance rápido hasta ' + target);
            }
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (mode === '--ff-only') return fail('Las ramas divergen; no hay avance rápido.');
            // Calcula ancestor a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const ancestor = history(draft).find(entry => isAncestor(entry.id, target));
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!ancestor) return fail('Este simulador requiere un historial común.');
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return integrate(ancestor.files, target, name, 'merge', 'Merge ' + name);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'reset' && args.length === 2 && ['--soft', '--mixed', '--hard'].includes(args[0])) {
            // Soft conserva índice y disco. Mixed cambia índice. Hard también cambia rutas rastreadas en disco.
            const target = revision(draft, args[1]);
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!target) return fail('Indica un commit o referencia existente.');
            // Calcula files a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const files = snapshot(draft, target);
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (args[0] === '--hard') {
                // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
                for (const file of routes(base, draft.index, files)) {
                    // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                    if (own(files, file)) draft.disk[file] = files[file];
                    else delete draft.disk[file];
                }
            }
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (args[0] !== '--soft') draft.index = { ...files };
            updateHead(draft, target, 'reset ' + args[0]);
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(args[0] === '--hard'
                ? 'Reset simulado: descartaste ediciones de rutas rastreadas. El reflog conserva el commit anterior.'
                : 'HEAD apunta a ' + target + '. El árbol de trabajo no se modificó.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'reflog' && !args.length) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(draft.reflog.map(entry => (entry.before || '(inicio)') + ' → ' + entry.after + ' ' + entry.action)
                .join('\n') || 'Todavía no hay movimientos registrados.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'revert' && args.length === 1) {
            // Calcula target a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const target = draft.commits[revision(draft, args[0])];
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!target || target.mergeParent || status(draft).length) return fail('Indica un commit de un solo linaje y parte de un árbol limpio.');
            // Calcula parent a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const parent = snapshot(draft, target.parent);
            // Calcula changed a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const changed = routes(parent, target.files).filter(file => parent[file] !== target.files[file]);
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (!changed.length || changed.some(file => draft.disk[file] !== target.files[file])) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('La inversión no se puede aplicar limpiamente al snapshot actual.');
            }
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const file of changed) {
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (own(parent, file)) draft.disk[file] = parent[file];
                else delete draft.disk[file];
            }
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.index = { ...draft.disk };
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return commit('Revert ' + target.message);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'stash' && ['push', 'push -u'].includes(flags)) {
            // Conserva la versión original de cada ruta para detectar un choque cuando se vuelva a aplicar.
            if (!head(draft)) return fail('El stash necesita un commit inicial.');
            // Calcula tracked a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const tracked = routes(base, draft.index);
            // Calcula files a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const files = flags.endsWith('-u') ? routes(draft.disk, base, draft.index) : tracked;
            // Calcula changes a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const changes = files.filter(file => draft.disk[file] !== base[file] || draft.index[file] !== base[file]);
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!changes.length) return fail('No hay cambios que guardar con estas opciones.');
            draft.stashes.unshift(changes.map(file => ({ file, value: draft.disk[file] ?? null, previous: base[file] ?? null })));
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.index = { ...base };
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const file of changes) {
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (own(base, file)) draft.disk[file] = base[file];
                else delete draft.disk[file];
            }
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('Guardado en stash simulado: ' + changes.join(', '));
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'stash' && flags === 'list') {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(draft.stashes.map((entry, index) => 'stash@{' + index + '}: ' + entry.map(change => change.file).join(', '))
                .join('\n') || 'Sin entradas de stash.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'stash' && ['apply', 'pop'].includes(flags)) {
            // Calcula entry a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const entry = draft.stashes[0];
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!entry) return fail('No hay entradas de stash.');
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (entry.some(({ file, previous }) => (draft.disk[file] ?? null) !== previous || (draft.index[file] ?? null) !== previous)) {
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return fail('El borrador chocaría con cambios actuales; se conservó el stash sin modificar archivos.');
            }
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const { file, value } of entry) {
                // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
                if (value === null) delete draft.disk[file];
                else draft.disk[file] = value;
            }
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (flags === 'pop') draft.stashes.shift();
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(flags === 'pop' ? 'Se aplicó y retiró la entrada.' : 'Se aplicó el borrador y quedó una copia en el stash.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'log' && ['', '--oneline'].includes(flags)) {
            // Calcula commits a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const commits = history(draft);
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!commits.length) return fail('La rama todavía no contiene commits.');
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.viewedLog = true;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(commits.map(commit => commit.id + ' ' + commit.message).join('\n'));
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'branch' && !args.length) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(Object.keys(draft.branches).map(name => (draft.branch === name ? '* ' : '  ') + name).join('\n'));
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'branch' && [1, 2].includes(args.length) && branchName(args[0])) {
            // Calcula target a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const target = args[1] ? revision(draft, args[1]) : head(draft);
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!target || own(draft.branches, args[0])) return fail('Necesitas un commit y un nombre de rama disponible.');
            draft.branches[args[0]] = target;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success('Rama creada sin cambiar HEAD.');
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
        if (verb === 'switch' || verb === 'checkout') {
            // Calcula create a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const create = (verb === 'switch' && args[0] === '-c') || (verb === 'checkout' && args[0] === '-b');
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (create && args.length === 2 && branchName(args[1])) {
                // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
                if (own(draft.branches, args[1]) || !head(draft)) return fail('Necesitas un commit y un nombre de rama disponible.');
                draft.branches[args[1]] = head(draft);
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.branch = args[1];
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.detached = null;
                // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
                return success('Rama creada: ' + draft.branch);
            }
            // Calcula detach a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const detach = verb === 'switch' && args[0] === '--detach' && args.length === 2;
            // Calcula name a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const name = detach ? args[1] : args[0];
            // Calcula branch a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const branch = args.length === 1 && own(draft.branches, name);
            // Calcula target a partir del estado disponible para reutilizar el resultado del repositorio simulado.
            const target = (branch || detach) && revision(draft, name);
            // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
            if (!target) return fail('Indica una rama existente o usa git switch --detach c001.');
            // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
            if (target !== head(draft)) {
                // Comprueba este requisito antes de seguir para conservar un estado válido del repositorio simulado.
                if (status(draft).length) return fail('Este simulador exige un árbol limpio para cambiar de snapshot.');
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.index = { ...snapshot(draft, target) };
                // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
                draft.disk = { ...draft.index };
            }
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.branch = branch ? name : null;
            // Actualiza el estado que leerán los siguientes pasos del repositorio simulado.
            draft.detached = branch ? null : target;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return success(branch ? 'Rama activa: ' + name : 'Detached HEAD en ' + target + '. Crea una rama para conservar commits nuevos.');
        }
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return draft;
    }

    // Reúne la API pública compartida entre Node.js (pruebas) y navegador (`window.CursoGit`).
    const api = { initial, execute, edit, history, head, status, snapshot };
    // Resuelve la decisión por separado porque el efecto depende del estado actual del repositorio simulado.
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.CursoGit = api;
})(globalThis);
