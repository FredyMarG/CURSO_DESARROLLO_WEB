/**
 * Propósito: Adaptar los paneles interactivos embebidos en las lecciones de Git al simulador compartido `CursoGit`.
 * Responsabilidades: Conectar los botones y áreas de estado de staging (`#simRepoState`), remotos (`#remStage`),
 * ramas (`#brOut`), conflictos (`#confPreview`), deshacer (`#undoOut`) y rebase vs merge (`#rbOut`),
 * ejecutando todas las transiciones en memoria sin tocar archivos del disco real.
 * Dependencias: `window.CursoGit` (`git-simulator.js`) y los contenedores/botones propios de cada módulo.
 */
(function (root) {
    // Activa modo estricto para prevenir errores silenciosos.
    'use strict';

    // Las demostraciones siempre trabajan en copias en memoria, incluso cuando el curso se sirve desde el disco.
    const git = root.CursoGit;
    // Helper corto para localizar nodos del DOM por su atributo `id`.
    const byId = id => root.document.getElementById(id);
    // Si el motor `CursoGit` no está cargado en la página, aborta sin errores.
    if (!git) return;

    /**
     * Ejecuta una secuencia como una sola acción del botón. Si un paso falla, se mantiene el estado inicial.
     * @param {object} state Snapshot y referencias de partida.
     * @param {string[]} commands Operaciones explícitas admitidas por el modelo.
     * @returns {{ok: boolean, state: object, message: string}} Resultado para el panel de estado.
     */
    function run(state, commands) {
        // Copia de trabajo que avanza comando a comando dentro de la transacción simulada.
        let next = state;
        // Almacena el último mensaje devuelto por el simulador.
        let message = '';
        // Recorre cada comando en secuencia.
        for (const command of commands) {
            // `execute` devuelve el estado anterior si no puede aplicar la transición.
            const result = git.execute(next, command);
            // Ante el primer fallo, revierte al `state` original y devuelve el mensaje de error.
            if (!result.ok) return { ...result, state };
            // Avanza el estado acumulado.
            next = result.state;
            // Conserva el mensaje de éxito de la operación.
            message = result.message;
        }
        // Devuelve el estado final y el último mensaje tras completar toda la secuencia.
        return { ok: true, state: next, message };
    }

    /** Todos los paneles comienzan con un commit conocido para poder comparar con HEAD. */
    function base() {
        // Inicializa repositorio, prepara archivos base y crea el commit inicial `base`.
        return run(git.initial(), ['git init', 'git add .', 'git commit -m "base"']).state;
    }

    /**
     * Crea un commit didáctico cambiando una ruta y preparando esa versión, sin tocar otras rutas.
     * @param {object} state Estado actual del repositorio simulado.
     * @param {string} file Nombre del archivo a modificar en disco.
     * @param {string} text Nuevo contenido del archivo.
     * @param {string} label Mensaje del commit generado.
     * @returns {{ok: boolean, state: object, message: string}} Resultado de la secuencia `add` + `commit`.
     */
    function record(state, file, text, label) {
        // Escribe el cambio únicamente en el árbol de trabajo simulado.
        const edited = git.edit(state, file, text);
        // Prepara exclusivamente ese archivo y lo confirma con el mensaje indicado.
        return run(edited, ['git add ' + file, 'git commit -m "' + label + '"']);
    }

    // --- Panel 1: Área de preparación (Working Directory vs Staging vs HEAD) ---
    const staging = byId('simRepoState');
    if (staging) {
        // Inicia el repositorio simulado desde el commit `base`.
        let repo = base();
        // Contador de ediciones consecutivas para distinguir cada versión de `index.html`.
        let edits = 0;
        // Marca la región como `role="status"` para anunciar cambios de forma accesible.
        staging.setAttribute('role', 'status');
        // Conserva saltos de línea para mostrar cada área en su propia fila.
        staging.style.whiteSpace = 'pre-wrap';
        /** Actualiza el texto del panel mostrando disco, índice, HEAD y estado corto. */
        const show = message => {
            // El índice y el disco se leen por separado; dos ediciones pueden producir estado `MM`.
            staging.textContent = [
                'Disco: ' + repo.disk['index.html'],
                'Índice: ' + repo.index['index.html'],
                'HEAD: ' + git.snapshot(repo)['index.html'],
                'Estado corto: ' + (git.status(repo).join(', ') || 'limpio'),
                message
            ].join('\n');
        };
        // Simula editar `index.html` en el disco sin tocar el índice.
        byId('simEditBtn').onclick = () => {
            edits += 1;
            repo = git.edit(repo, 'index.html', 'Edición ' + edits);
            show('Cambió el contenido del disco. El índice conserva la copia anterior.');
        };
        // Helper local para aplicar un único comando Git y refrescar el panel.
        const apply = command => {
            const result = run(repo, [command]);
            repo = result.state;
            show(result.message);
        };
        // Prepara `index.html`, confirma el snapshot o restaura la demo inicial.
        byId('simAddBtn').onclick = () => apply('git add index.html');
        byId('simCommitBtn').onclick = () => apply('git commit -m "docs: actualiza portada"');
        byId('simResetBtn').onclick = () => {
            repo = base();
            edits = 0;
            show('Estado inicial restaurado.');
        };
        // Muestra la instrucción inicial al cargar la lección.
        show('Edita, prepara y edita otra vez antes de confirmar.');
    }

    // --- Panel 2: Sincronización con remoto (`fetch`, `merge`, `push`, `pull`) ---
    const remote = byId('remStage');
    if (remote) {
        // Parte del commit `base` y alinea `origin` y `origin/main` local con `HEAD`.
        let repo = base();
        repo = { ...repo, origin: git.head(repo), tracking: git.head(repo) };
        // Accesibilidad y formato multilínea del panel de remoto.
        remote.setAttribute('role', 'status');
        remote.style.whiteSpace = 'pre-wrap';
        /** Muestra la posición de `main` local, `origin/main`, el remoto simulado y el linaje. */
        const show = message => {
            // `origin/main` es solo el último estado descargado; se muestra aparte del remoto simulado.
            remote.textContent = [
                'main local: ' + repo.branches.main,
                'origin/main local: ' + repo.tracking,
                'main remoto simulado: ' + repo.origin,
                'Linaje local: ' + git.history(repo).map(commit => commit.id).join(' ← '),
                message
            ].join('\n');
        };
        // Ejecuta uno o varios comandos en secuencia y actualiza el estado visual.
        const apply = (...commands) => {
            const result = run(repo, commands);
            repo = result.state;
            show(result.message);
        };
        // Crea un commit en `main` local sin enviarlo todavía al remoto.
        byId('remLocalCommit').onclick = () => {
            const result = record(repo, 'local.txt', 'Trabajo local ' + (repo.serial + 1), 'añade trabajo local');
            if (result.ok) repo = result.state;
            show(result.message);
        };
        // Simula el trabajo de otra persona en el remoto creando una rama temporal desde `origin`.
        byId('remTeamCommit').onclick = () => {
            // El otro clon se representa por una rama que parte del remoto, que puede divergir de `main` local.
            const name = 'equipo-' + (repo.serial + 1);
            const other = run(repo, ['git branch ' + name + ' ' + repo.origin, 'git switch ' + name]);
            if (!other.ok) { show(other.message); return; }
            const changed = record(other.state, 'equipo.txt', 'Trabajo remoto ' + name, 'aporte remoto');
            if (!changed.ok) { show(changed.message); return; }
            const returned = run(changed.state, ['git switch main']);
            // Actualiza solo la punta del remoto simulado (`origin`) dejando intacta `origin/main` local.
            if (returned.ok) repo = { ...returned.state, origin: changed.state.branches[name] };
            show('El remoto avanzó. La referencia local aún necesita fetch.');
        };
        // Conecta los botones de publicación (`push`) e integración (`pull` = `fetch` + `merge`).
        byId('remPush').onclick = () => apply('git push origin main');
        byId('remPull').onclick = () => apply('git fetch origin', 'git merge origin/main');
        // `Fetch` tiene un botón propio para experimentar que descargar referencias no cambia `main`.
        const fetchButton = root.document.createElement('button');
        fetchButton.type = 'button';
        fetchButton.className = byId('remPull').className;
        fetchButton.textContent = 'Fetch (solo descargar)';
        fetchButton.onclick = () => apply('git fetch origin');
        byId('remPull').before(fetchButton);
        show('Los tres estados comenzarán alineados. Prueba un commit local y otro remoto.');
    }

    // --- Panel 3: Ramas y fusión (`Fast-Forward` vs `Merge` con dos padres) ---
    const branches = byId('brOut');
    if (branches) {
        // Inicia el escenario de ramas desde el commit `base`.
        let repo = base();
        branches.setAttribute('role', 'status');
        branches.style.whiteSpace = 'pre-wrap';
        /** Muestra HEAD, ambas ramas y los padres del commit actual para distinguir Fast-Forward de Merge. */
        const show = message => {
            const tip = repo.commits[git.head(repo)];
            // Dos padres corresponden a un merge explícito; un avance rápido conserva el commit de la rama entrante.
            branches.textContent = [
                'HEAD: ' + repo.branch + ' → ' + git.head(repo),
                'main: ' + repo.branches.main,
                'feat/ui: ' + (repo.branches['feat/ui'] || '(sin crear)'),
                'Padres de HEAD: ' + [tip.parent, tip.mergeParent].filter(Boolean).join(', '),
                message
            ].join('\n');
        };
        /** Cambia a `feat/ui` o la crea si todavía no existe en el repositorio. */
        function feature() {
            const command = repo.branches['feat/ui'] ? 'git switch feat/ui' : 'git switch -c feat/ui';
            return run(repo, [command]);
        }
        /** Crea un commit sobre la rama devuelta por `result` y actualiza el panel. */
        function createOn(result, file, summary) {
            if (!result.ok) { show(result.message); return; }
            const created = record(result.state, file, summary + ' ' + (repo.serial + 1), summary);
            if (created.ok) repo = created.state;
            show(created.message);
        }
        // Conecta botones para crear/cambiar a `feat/ui`, hacer commits en cada rama y fusionar en `main`.
        byId('brCreate').onclick = () => {
            const result = feature();
            repo = result.state;
            show(result.message);
        };
        byId('brCommitFeat').onclick = () => createOn(feature(), 'ui.txt', 'Cambio en feature');
        byId('brCommitMain').onclick = () => createOn(run(repo, ['git switch main']), 'principal.txt', 'Cambio en main');
        byId('brMerge').onclick = () => {
            const result = run(repo, ['git switch main', 'git merge feat/ui']);
            repo = result.state;
            show(result.message);
        };
        show('Integra primero sin mover main y vuelve a comparar después de que ambas ramas avancen.');
    }

    // --- Panel 4: Resolución interactiva de conflictos ---
    const conflict = byId('confPreview');
    if (conflict) {
        // Dos ramas reemplazan el mismo texto a partir de una versión conocida (`título=Curso`).
        const local = 'título=Git y GitHub';
        const incoming = 'título=Control de versiones';
        const pivot = record(base(), 'titulo.txt', 'título=Curso', 'base del título').state;
        const branch = run(pivot, ['git switch -c feat/git']).state;
        const feature = record(branch, 'titulo.txt', incoming, 'título en la rama').state;
        const main = run(feature, ['git switch main']).state;
        const current = record(main, 'titulo.txt', local, 'título en main').state;
        // Ejecuta el merge conflictivo para dejar el estado inicial detenido en conflicto.
        const unresolved = run(current, ['git merge feat/git']).state;
        const output = byId('confStatus');
        // Mapa de resoluciones rápidas que simulan editar `titulo.txt` en el editor.
        const choices = { current: local, incoming, both: local + ' · Control de versiones' };
        let repo;

        /** Proyecta el texto del disco junto con las rutas que Git aún considera sin resolver. */
        function show(message) {
            conflict.textContent = repo.disk['titulo.txt'];
            output.textContent = message + ' · Índice: ' + (repo.merge?.conflicts.length
                ? repo.merge.conflicts.join(', ') + ' sin resolver' : 'sin rutas pendientes');
        }
        // Cada botón `[data-pick]` escribe la opción elegida en disco sin marcarla aún en el índice.
        for (const button of root.document.querySelectorAll('[data-pick]')) {
            button.addEventListener('click', () => {
                // Editar quita los marcadores del disco; el índice solo cambia con `git add`.
                if (!repo.merge) return;
                repo = git.edit(repo, 'titulo.txt', choices[button.dataset.pick]);
                show('Texto editado. Prepara titulo.txt para marcarlo como resuelto.');
            });
        }
        // Marca `titulo.txt` como resuelto en el índice mediante `git add`.
        byId('confStage').addEventListener('click', () => {
            const result = run(repo, ['git add titulo.txt']);
            repo = result.state;
            show(result.message);
        });
        // Concluye el merge creando el commit de integración de dos padres.
        byId('confFinish').addEventListener('click', () => {
            if (!repo.merge) { show('El merge ya se confirmó. Reinicia para repetir.'); return; }
            const result = run(repo, ['git commit -m "resuelve el título"']);
            repo = result.state;
            const head = repo.commits[git.head(repo)];
            show(result.ok ? 'Merge confirmado con padres ' + head.parent + ' y ' + head.mergeParent : result.message);
        });
        /** Restaura el estado de conflicto inicial para repetir la práctica. */
        function restart() {
            repo = unresolved;
            show('Git detuvo la integración.');
        }
        byId('confRestart').addEventListener('click', restart);
        restart();
    }

    // --- Panel 5: Comparación de `reset --soft`, `--mixed`, `--hard` y `revert` ---
    const undo = byId('undoOut');
    if (undo) {
        // Todas las comparaciones parten del mismo commit privado y carpetas limpias.
        const before = record(base(), 'app.js', 'contenido del segundo commit', 'cambio local').state;
        /** Muestra disco, índice, HEAD, historial y estado corto resultantes tras la operación elegida. */
        function show(state, message) {
            undo.textContent = [
                'Disco: ' + state.disk['app.js'], 'Índice: ' + state.index['app.js'],
                'HEAD: ' + git.head(state), 'Historial: ' + git.history(state).map(entry => entry.id).join(' ← '),
                'Estado corto: ' + (git.status(state).join(', ') || 'limpio'), message
            ].join('\n');
        }
        // Cada botón `[data-undo]` aplica `revert` o `reset` desde el mismo estado inicial `before`.
        for (const button of root.document.querySelectorAll('[data-undo]')) {
            button.addEventListener('click', () => {
                const mode = button.dataset.undo;
                const command = mode === 'revert' ? 'git revert ' + git.head(before) : 'git reset --' + mode + ' HEAD~1';
                const result = run(before, [command]);
                show(result.state, result.message);
            });
        }
        show(before, 'Compara cada alternativa desde este estado de partida.');
    }

    // --- Panel 6: Comparación de `merge` vs `rebase` ---
    const rewrite = byId('rbOut');
    if (rewrite) {
        // Las rutas distintas (`api.txt` y `docs.txt`) evitan conflictos para centrar la atención en los padres.
        const before = base();
        const feature = run(before, ['git switch -c feat/api']).state;
        const developed = record(feature, 'api.txt', 'respuesta', 'cambio de la rama').state;
        const main = run(developed, ['git switch main']).state;
        const diverged = record(main, 'docs.txt', 'guía', 'cambio en main').state;
        /** Muestra las puntas de `main` y `feat/api` junto con la cadena de padres de cada commit. */
        function show(state, message) {
            rewrite.textContent = [
                'main: ' + state.branches.main, 'feat/api: ' + state.branches['feat/api'],
                ...git.history(state).map(commit => commit.id + ' ← ' + [commit.parent, commit.mergeParent].filter(Boolean).join(' y ')),
                message
            ].join('\n');
        }
        /** Ejecuta la estrategia elegida (`merge` o `rebase`) partiendo siempre del estado divergente `diverged`. */
        function compare(...commands) {
            const result = run(diverged, commands);
            show(result.state, result.message);
        }
        byId('rbMergeBtn').onclick = () => compare('git merge feat/api');
        byId('rbRebaseBtn').onclick = () => compare('git switch feat/api', 'git rebase main');
        show(diverged, 'Compara integrar la rama en main con reaplicar su commit sobre main.');
    }
})(globalThis);
