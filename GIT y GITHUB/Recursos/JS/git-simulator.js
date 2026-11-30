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
        return state.branch === null ? state.detached : state.branches[state.branch];
    }

    /**
     * Devuelve el mapa de archivos del commit elegido (o un objeto vacío antes del primer commit).
     * @param {object} state Estado del repositorio simulado.
     * @param {string|null} [id=head(state)] Identificador del commit a inspeccionar.
     * @returns {object} Mapa `{ ruta: contenido }` del snapshot solicitado.
     */
    function snapshot(state, id = head(state)) {
        return state.commits[id]?.files || {};
    }

    /**
     * Recorre los padres visibles desde `HEAD` en orden preorden, evitando visitar dos veces ancestros comunes.
     * @param {object} state Estado del repositorio simulado.
     * @returns {object[]} Lista ordenada de commits alcanzables desde `HEAD`.
     */
    function history(state) {
        const result = [];
        const pending = [head(state)];
        const seen = new Set();
        while (pending.length) {
            const id = pending.shift(); // Saca la siguiente referencia pendiente para visitar sus padres.
            if (!id || seen.has(id)) continue; // Omite referencias vacías o commits ya visitados en merges.
            const commit = state.commits[id];
            result.push(commit);
            seen.add(id);
            pending.unshift(commit.parent, commit.mergeParent); // Conserva prioridad del primer padre antes del mergeParent.
        }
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
        if (before[file] === after[file]) return ' ';
        return !own(before, file) ? 'A' : !own(after, file) ? 'D' : 'M';
    }

    /**
     * Calcula las líneas de `git status --short`: columna X (`HEAD` vs índice) y columna Y (índice vs disco).
     * @param {object} state Estado actual del repositorio.
     * @returns {string[]} Lista de líneas de estado corto; vacía si el árbol está limpio.
     */
    function status(state) {
        const base = snapshot(state);
        return routes(base, state.index, state.disk).flatMap(file => {
            const x = change(base, state.index, file);
            const y = change(state.index, state.disk, file);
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
        if (name === 'HEAD') return head(state);
        if (name === 'origin/main') return state.tracking;
        // `HEAD~n` recorre exclusivamente el primer padre `n` veces.
        const relative = /^HEAD~([1-9]\d{0,2})$/.exec(name);
        if (relative) {
            let id = head(state);
            for (let count = 0; id && count < Number(relative[1]); count += 1) id = state.commits[id].parent;
            return id;
        }
        if (own(state.branches, name)) return state.branches[name];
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
        if (state.branch) state.branches[state.branch] = id;
        else state.detached = id;
    }

    /** Valida nombres de rama seguros siguiendo reglas simplificadas de `git check-ref-format`. */
    function branchName(name) {
        return /^[A-Za-z0-9][A-Za-z0-9./_-]*$/.test(name || '')
            && !name.includes('..') && !name.split('/').some(part =>
                !part || part.startsWith('.') || part.endsWith('.') || part.endsWith('.lock'))
            && name !== 'HEAD' && !own(Object.prototype, name);
    }

    /** Valida nombres de archivo permitidos dentro del disco simulado. */
    function fileName(name) {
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
        const commitMatch = /^git commit -m (["'])([^"'\r\n]+)\1$/.exec(command);
        const [git, verb, ...args] = command.split(/\s+/);
        const flags = args.join(' ');
        // Se edita una copia. Si una precondición falla, el estudiante conserva exactamente su estado anterior.
        const draft = structuredClone(state);
        const fail = message => ({ state, ok: false, message });
        const success = message => ({ state: draft, ok: true, message });
        let base = snapshot(draft);
        // Una fusión o un push en avance rápido depende de alcanzabilidad, no del nombre ni del número de commits.
        const isAncestor = (earlier, later) => {
            const queue = [later];
            const visited = new Set();
            while (queue.length) {
                const id = queue.pop();
                if (!id || visited.has(id)) continue;
                if (id === earlier) return true;
                visited.add(id);
                queue.push(draft.commits[id].parent, draft.commits[id].mergeParent);
            }
            return false;
        };
        /** Confirma una copia del índice. Las ediciones posteriores en disco quedan fuera del commit. */
        function commit(message) {
            const id = 'c' + String(draft.serial += 1).padStart(3, '0');
            const mergeParent = draft.merge?.kind === 'merge' ? draft.merge.target : null;
            draft.commits[id] = { id, message, parent: head(draft), mergeParent, files: { ...draft.index } };
            draft.merge = null;
            updateHead(draft, id, 'commit: ' + message);
            if (draft.rewrite) {
                draft.branch = draft.rewrite.branch;
                draft.branches[draft.branch] = id;
                draft.detached = null;
                draft.rewrite = null;
            }
            return success(id + ' ' + message);
        }
        /**
         * Compara tres versiones por ruta. Solo registra conflicto si ambos lados se apartaron de la base.
         * Para merge, parent es la base común. Para cherry-pick y rebase es el padre del cambio reproducido.
         */
        function integrate(parent, target, name, kind, message) {
            const theirs = snapshot(draft, target);
            const conflicts = [];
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
            if (kind !== 'merge' && !conflicts.length && same(base, draft.index)) {
                return fail('El cambio ya está presente; el commit quedaría vacío.');
            }
            draft.merge = { target, name, kind, message, conflicts }; // Mantiene contexto para --continue y --abort.
            return conflicts.length ? success('Conflictos en ' + conflicts.join(', ') + '. Edita y prepara el resultado, o aborta.')
                : commit(message);
        }
        if (git !== 'git') return fail('Escribe un comando Git completo.');
        if (verb === 'init' && !args.length) {
            if (state.initialized) return success('Repositorio existente, archivos e historial conservados.');
            draft.initialized = true;
            return success('Repositorio inicializado en main.');
        }
        if (!state.initialized) return fail('Inicializa este repositorio con git init.');
        // Una vez iniciada una integración, solo su propio comando puede continuarla o abortarla.
        if (draft.merge && verb === draft.merge.kind) {
            if (flags === '--abort') {
                if (draft.rewrite) {
                    draft.branch = draft.rewrite.branch;
                    draft.detached = null;
                    base = snapshot(draft);
                    draft.rewrite = null;
                }
                draft.index = { ...base };
                draft.disk = { ...base };
                draft.merge = null;
                return success('Operación abortada. Se conservó el snapshot inicial.');
            }
            if (flags === '--continue' && !draft.merge.conflicts.length) return commit(draft.merge.message);
            return fail('Resuelve los conflictos, prepara los cambios y continúa o aborta.');
        }
        if (draft.merge && !['add', 'status', 'diff', 'commit'].includes(verb)) {
            return fail('Hay una integración pendiente. Resuelve las rutas y prepara el resultado o aborta.');
        }
        if (verb === 'status' && ['', '-s', '--short'].includes(flags)) {
            const lines = [...status(draft), ...(draft.merge?.conflicts || []).map(file => 'UU ' + file)];
            return success('HEAD: ' + (draft.branch || head(draft) + ' (detached)') + '\n' + (lines.join('\n') || 'Árbol limpio.'));
        }
        if (verb === 'add') {
            // Valida todas las rutas antes de preparar cualquiera, incluidas eliminaciones conocidas por el índice.
            const input = args[0] === '--' ? args.slice(1) : args;
            // Si se pasó `.` o `-A` como único argumento, selecciona la unión de disco, índice y HEAD.
            const selected = ['.', '-A'].includes(input[0]) && input.length === 1
                ? routes(draft.disk, draft.index, base) : input;
            // Rechaza rutas vacías, inválidas o inexistentes en disco, índice y HEAD.
            if (!selected.length || selected.some(file => !fileName(file) ||
                    ![draft.disk, draft.index, base].some(map => own(map, file)))) {
                return fail('Indica rutas existentes o usa git add .');
            }
            // Si hay conflicto pendiente, impide preparar el archivo mientras conserve marcadores `<<<<<<<`, `=======` o `>>>>>>>`.
            if (draft.merge && selected.some(file => draft.merge.conflicts.includes(file) &&
                    /^(<<<<<<<|=======|>>>>>>>)/m.test(draft.disk[file] || ''))) {
                return fail('Retira los marcadores del conflicto antes de preparar la resolución.');
            }
            // Copia la versión actual del disco al índice o elimina la entrada del índice si fue borrada en disco.
            for (const file of selected) {
                if (own(draft.disk, file)) draft.index[file] = draft.disk[file];
                else delete draft.index[file];
            }
            // Quita las rutas recién preparadas de la lista de conflictos sin resolver.
            if (draft.merge) draft.merge.conflicts = draft.merge.conflicts.filter(file => !selected.includes(file));
            return success('Índice actualizado: ' + selected.join(', '));
        }
        // Soporta `git rm --cached [--] <ruta>` para retirar un archivo del índice sin borrarlo del disco.
        const cached = args[0] === '--cached' && args[1] === '--' ? args.slice(2) : args.slice(1);
        if (verb === 'rm' && args[0] === '--cached' && cached.length === 1 && own(draft.index, cached[0])) {
            const [file] = cached;
            // Protege al estudiante si el índice tiene cambios distintos tanto de HEAD como del disco.
            if (draft.index[file] !== base[file] && draft.index[file] !== draft.disk[file]) {
                return fail('La versión preparada difiere de HEAD y del disco; revisa el índice antes de retirarla.');
            }
            delete draft.index[file];
            return success('Ruta retirada del índice; el archivo físico permanece.');
        }
        // Implementa `git diff` y `git diff --cached` (con o sin `--name-status`).
        if (verb === 'diff' && ['--cached', '--cached --name-status', '--name-status', ''].includes(flags)) {
            // `--cached` compara HEAD vs índice; sin `--cached` compara índice vs disco.
            const before = flags.includes('--cached') ? base : draft.index;
            const after = flags.includes('--cached') ? draft.index : draft.disk;
            const changes = routes(before, after).flatMap(file => {
                const mark = change(before, after, file);
                // Omite archivos sin cambios o archivos nuevos no rastreados (`A`) cuando no se usa `--cached`.
                return mark === ' ' || (!flags.includes('--cached') && mark === 'A')
                    ? [] : [mark + '\t' + file];
            });
            return success(changes.join('\n') || 'Sin diferencias.');
        }
        if (verb === 'restore') {
            // Con `--staged`, el índice se restaura desde HEAD; sin él se copia del índice al disco.
            const staged = args[0] === '--staged';
            const rest = staged || args[0] === '--worktree' ? args.slice(1) : args;
            const paths = rest[0] === '--' ? rest.slice(1) : rest;
            const source = staged ? base : draft.index;
            const dest = staged ? draft.index : draft.disk;
            // Antes del primer commit no existe HEAD; orienta a usar `git rm --cached`.
            if (staged && !head(draft)) return fail('HEAD aún no existe. Usa git rm --cached ruta para retirar una preparación inicial.');
            if (paths.length !== 1 || !fileName(paths[0])
                || !(own(source, paths[0]) || (staged && own(dest, paths[0])))) {
                return fail('Indica una ruta disponible en el índice o en HEAD.');
            }
            const file = paths[0];
            // Escribe la versión origen en destino o la elimina del destino si no existía en el origen.
            if (own(source, file)) dest[file] = source[file];
            else delete dest[file];
            return success(staged ? 'Índice restaurado desde HEAD. Disco intacto.' : 'Archivo restaurado desde el índice.');
        }
        if (commitMatch) {
            // Extrae el mensaje del commit y valida que no queden conflictos ni un índice idéntico a HEAD.
            const message = commitMatch[2].trim();
            if (draft.merge?.conflicts.length) return fail('Todavía hay rutas sin resolver.');
            if (!message || (!draft.merge && same(base, draft.index))) return fail('Prepara un cambio y escribe un mensaje de commit.');
            return commit(message);
        }
        if (verb === 'fetch' && flags === 'origin') {
            // Descargar actualiza únicamente la referencia de seguimiento `origin/main` sin alterar `main`.
            if (!draft.origin) return fail('No existe un remoto origin en este escenario.');
            draft.tracking = draft.origin;
            return success('origin/main local actualizado: ' + draft.tracking);
        }
        if (verb === 'push' && flags === 'origin main') {
            // Si el remoto no es ancestro del destino, publicar reemplazaría trabajo ajeno y se rechaza.
            const target = draft.branches.main;
            if (!draft.origin || !target) return fail('Configura origin y prepara una rama main con commits.');
            if (!isAncestor(draft.origin, target)) return fail('Push rechazado (non-fast-forward). Descarga e integra el trabajo remoto.');
            draft.origin = draft.tracking = target;
            return success('El remoto simulado avanzó a ' + target);
        }
        if (verb === 'cherry-pick' && args.length === 1) {
            // Busca el commit origen y exige árbol limpio y commit de un solo padre.
            const target = revision(draft, args[0]);
            const entry = draft.commits[target];
            if (!entry || entry.mergeParent || !head(draft) || status(draft).length) {
                return fail('Elige un commit de un solo linaje y parte de un árbol limpio.');
            }
            return integrate(snapshot(draft, entry.parent), target, entry.id, 'cherry-pick', entry.message);
        }
        if (verb === 'rebase' && args.length === 1) {
            // El caso educativo reproduce un commit privado sobre la base `onto` y guarda la rama para resolver o abortar.
            const onto = revision(draft, args[0]);
            const source = draft.commits[head(draft)];
            if (!onto || !source?.parent || !draft.branch || status(draft).length || source.mergeParent
                || !isAncestor(source.parent, onto) || isAncestor(source.id, onto)) {
                return fail('El rebase de este laboratorio requiere una rama limpia con un solo commit privado sobre una base común.');
            }
            if (source.parent === onto) return success('La rama ya está sobre esa base.');
            // Coloca temporalmente HEAD en detached sobre `onto` antes de reaplicar el cambio de `source`.
            draft.rewrite = { branch: draft.branch };
            draft.branch = null;
            draft.detached = onto;
            base = snapshot(draft);
            draft.index = { ...base };
            draft.disk = { ...base };
            return integrate(snapshot(draft, source.parent), source.id, source.id, 'rebase', source.message);
        }
        if (verb === 'merge') {
            const [mode, name] = args.length === 1 ? ['', args[0]] : args;
            const target = revision(draft, name);
            const current = head(draft);
            if (!current || !target || status(draft).length || args.length > 2
                    || !['', '--no-ff', '--ff-only'].includes(mode)) {
                return fail('Usa git merge con una referencia existente y un árbol limpio.');
            }
            if (isAncestor(target, current)) return success('La referencia indicada ya está integrada.');
            if (isAncestor(current, target) && mode !== '--no-ff') {
                draft.index = { ...snapshot(draft, target) };
                draft.disk = { ...draft.index };
                updateHead(draft, target, 'merge: avance rápido');
                return success('Avance rápido hasta ' + target);
            }
            if (mode === '--ff-only') return fail('Las ramas divergen; no hay avance rápido.');
            const ancestor = history(draft).find(entry => isAncestor(entry.id, target));
            if (!ancestor) return fail('Este simulador requiere un historial común.');
            return integrate(ancestor.files, target, name, 'merge', 'Merge ' + name);
        }
        if (verb === 'reset' && args.length === 2 && ['--soft', '--mixed', '--hard'].includes(args[0])) {
            // Soft conserva índice y disco. Mixed cambia índice. Hard también cambia rutas rastreadas en disco.
            const target = revision(draft, args[1]);
            if (!target) return fail('Indica un commit o referencia existente.');
            const files = snapshot(draft, target);
            if (args[0] === '--hard') {
                for (const file of routes(base, draft.index, files)) {
                    if (own(files, file)) draft.disk[file] = files[file];
                    else delete draft.disk[file];
                }
            }
            if (args[0] !== '--soft') draft.index = { ...files };
            updateHead(draft, target, 'reset ' + args[0]);
            return success(args[0] === '--hard'
                ? 'Reset simulado: descartaste ediciones de rutas rastreadas. El reflog conserva el commit anterior.'
                : 'HEAD apunta a ' + target + '. El árbol de trabajo no se modificó.');
        }
        if (verb === 'reflog' && !args.length) {
            return success(draft.reflog.map(entry => (entry.before || '(inicio)') + ' → ' + entry.after + ' ' + entry.action)
                .join('\n') || 'Todavía no hay movimientos registrados.');
        }
        if (verb === 'revert' && args.length === 1) {
            const target = draft.commits[revision(draft, args[0])];
            if (!target || target.mergeParent || status(draft).length) return fail('Indica un commit de un solo linaje y parte de un árbol limpio.');
            const parent = snapshot(draft, target.parent);
            const changed = routes(parent, target.files).filter(file => parent[file] !== target.files[file]);
            if (!changed.length || changed.some(file => draft.disk[file] !== target.files[file])) {
                return fail('La inversión no se puede aplicar limpiamente al snapshot actual.');
            }
            for (const file of changed) {
                if (own(parent, file)) draft.disk[file] = parent[file];
                else delete draft.disk[file];
            }
            draft.index = { ...draft.disk };
            return commit('Revert ' + target.message);
        }
        if (verb === 'stash' && ['push', 'push -u'].includes(flags)) {
            // Conserva la versión original de cada ruta para detectar un choque cuando se vuelva a aplicar.
            if (!head(draft)) return fail('El stash necesita un commit inicial.');
            const tracked = routes(base, draft.index);
            const files = flags.endsWith('-u') ? routes(draft.disk, base, draft.index) : tracked;
            const changes = files.filter(file => draft.disk[file] !== base[file] || draft.index[file] !== base[file]);
            if (!changes.length) return fail('No hay cambios que guardar con estas opciones.');
            draft.stashes.unshift(changes.map(file => ({ file, value: draft.disk[file] ?? null, previous: base[file] ?? null })));
            draft.index = { ...base };
            for (const file of changes) {
                if (own(base, file)) draft.disk[file] = base[file];
                else delete draft.disk[file];
            }
            return success('Guardado en stash simulado: ' + changes.join(', '));
        }
        if (verb === 'stash' && flags === 'list') {
            return success(draft.stashes.map((entry, index) => 'stash@{' + index + '}: ' + entry.map(change => change.file).join(', '))
                .join('\n') || 'Sin entradas de stash.');
        }
        if (verb === 'stash' && ['apply', 'pop'].includes(flags)) {
            const entry = draft.stashes[0];
            if (!entry) return fail('No hay entradas de stash.');
            if (entry.some(({ file, previous }) => (draft.disk[file] ?? null) !== previous || (draft.index[file] ?? null) !== previous)) {
                return fail('El borrador chocaría con cambios actuales; se conservó el stash sin modificar archivos.');
            }
            for (const { file, value } of entry) {
                if (value === null) delete draft.disk[file];
                else draft.disk[file] = value;
            }
            if (flags === 'pop') draft.stashes.shift();
            return success(flags === 'pop' ? 'Se aplicó y retiró la entrada.' : 'Se aplicó el borrador y quedó una copia en el stash.');
        }
        if (verb === 'log' && ['', '--oneline'].includes(flags)) {
            const commits = history(draft);
            if (!commits.length) return fail('La rama todavía no contiene commits.');
            draft.viewedLog = true;
            return success(commits.map(commit => commit.id + ' ' + commit.message).join('\n'));
        }
        if (verb === 'branch' && !args.length) {
            return success(Object.keys(draft.branches).map(name => (draft.branch === name ? '* ' : '  ') + name).join('\n'));
        }
        if (verb === 'branch' && [1, 2].includes(args.length) && branchName(args[0])) {
            const target = args[1] ? revision(draft, args[1]) : head(draft);
            if (!target || own(draft.branches, args[0])) return fail('Necesitas un commit y un nombre de rama disponible.');
            draft.branches[args[0]] = target;
            return success('Rama creada sin cambiar HEAD.');
        }
        if (verb === 'switch' || verb === 'checkout') {
            const create = (verb === 'switch' && args[0] === '-c') || (verb === 'checkout' && args[0] === '-b');
            if (create && args.length === 2 && branchName(args[1])) {
                if (own(draft.branches, args[1]) || !head(draft)) return fail('Necesitas un commit y un nombre de rama disponible.');
                draft.branches[args[1]] = head(draft);
                draft.branch = args[1];
                draft.detached = null;
                return success('Rama creada: ' + draft.branch);
            }
            const detach = verb === 'switch' && args[0] === '--detach' && args.length === 2;
            const name = detach ? args[1] : args[0];
            const branch = args.length === 1 && own(draft.branches, name);
            const target = (branch || detach) && revision(draft, name);
            if (!target) return fail('Indica una rama existente o usa git switch --detach c001.');
            if (target !== head(draft)) {
                if (status(draft).length) return fail('Este simulador exige un árbol limpio para cambiar de snapshot.');
                draft.index = { ...snapshot(draft, target) };
                draft.disk = { ...draft.index };
            }
            draft.branch = branch ? name : null;
            draft.detached = branch ? null : target;
            return success(branch ? 'Rama activa: ' + name : 'Detached HEAD en ' + target + '. Crea una rama para conservar commits nuevos.');
        }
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
        return draft;
    }

    // Reúne la API pública compartida entre Node.js (pruebas) y navegador (`window.CursoGit`).
    const api = { initial, execute, edit, history, head, status, snapshot };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.CursoGit = api;
})(globalThis);
