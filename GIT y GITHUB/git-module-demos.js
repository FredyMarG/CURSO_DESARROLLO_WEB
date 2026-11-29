/* Adapta los controles de las presentaciones al modelo compartido de Git. */
(function (root) {
    'use strict';

    // Las demostraciones siempre trabajan en copias en memoria, incluso cuando el curso se sirve desde el disco.
    const git = root.CursoGit;
    const byId = id => root.document.getElementById(id);
    if (!git) return;

    /**
     * Ejecuta una secuencia como una sola acción del botón. Si un paso falla, se mantiene el estado inicial.
     * @param {object} state Snapshot y referencias de partida.
     * @param {string[]} commands Operaciones explícitas admitidas por el modelo.
     * @returns {{ok: boolean, state: object, message: string}} Resultado para el panel de estado.
     */
    function run(state, commands) {
        let next = state;
        let message = '';
        for (const command of commands) {
            // execute devuelve un objeto con el estado anterior cuando no puede aplicar la transición.
            const result = git.execute(next, command);
            if (!result.ok) return { ...result, state };
            next = result.state;
            message = result.message;
        }
        return { ok: true, state: next, message };
    }

    /** Todos los paneles comienzan con un commit conocido para poder comparar con HEAD. */
    function base() {
        return run(git.initial(), ['git init', 'git add .', 'git commit -m "base"']).state;
    }

    /** Crea un commit didáctico cambiando una ruta y preparando esa versión, sin tocar otras rutas. */
    function record(state, file, text, label) {
        const edited = git.edit(state, file, text);
        return run(edited, ['git add ' + file, 'git commit -m "' + label + '"']);
    }

    const staging = byId('simRepoState');
    if (staging) {
        let repo = base();
        let edits = 0;
        staging.setAttribute('role', 'status');
        staging.style.whiteSpace = 'pre-wrap';
        const show = message => {
            // El índice y el disco se leen por separado. Dos ediciones pueden producir MM.
            staging.textContent = [
                'Disco: ' + repo.disk['index.html'],
                'Índice: ' + repo.index['index.html'],
                'HEAD: ' + git.snapshot(repo)['index.html'],
                'Estado corto: ' + (git.status(repo).join(', ') || 'limpio'),
                message
            ].join('\n');
        };
        byId('simEditBtn').onclick = () => {
            edits += 1;
            repo = git.edit(repo, 'index.html', 'Edición ' + edits);
            show('Cambió el contenido del disco. El índice conserva la copia anterior.');
        };
        const apply = command => {
            const result = run(repo, [command]);
            repo = result.state;
            show(result.message);
        };
        byId('simAddBtn').onclick = () => apply('git add index.html');
        byId('simCommitBtn').onclick = () => apply('git commit -m "docs: actualiza portada"');
        byId('simResetBtn').onclick = () => {
            repo = base();
            edits = 0;
            show('Estado inicial restaurado.');
        };
        show('Edita, prepara y edita otra vez antes de confirmar.');
    }

    const remote = byId('remStage');
    if (remote) {
        let repo = base();
        repo = { ...repo, origin: git.head(repo), tracking: git.head(repo) };
        remote.setAttribute('role', 'status');
        remote.style.whiteSpace = 'pre-wrap';
        const show = message => {
            // origin/main es solo el último estado descargado. Se muestra aparte del remoto simulado.
            remote.textContent = [
                'main local: ' + repo.branches.main,
                'origin/main local: ' + repo.tracking,
                'main remoto simulado: ' + repo.origin,
                'Linaje local: ' + git.history(repo).map(commit => commit.id).join(' ← '),
                message
            ].join('\n');
        };
        const apply = (...commands) => {
            const result = run(repo, commands);
            repo = result.state;
            show(result.message);
        };
        byId('remLocalCommit').onclick = () => {
            const result = record(repo, 'local.txt', 'Trabajo local ' + (repo.serial + 1), 'añade trabajo local');
            if (result.ok) repo = result.state;
            show(result.message);
        };
        byId('remTeamCommit').onclick = () => {
            // El otro clon se representa por una rama que parte del remoto, que puede divergir de main local.
            const name = 'equipo-' + (repo.serial + 1);
            const other = run(repo, ['git branch ' + name + ' ' + repo.origin, 'git switch ' + name]);
            if (!other.ok) { show(other.message); return; }
            const changed = record(other.state, 'equipo.txt', 'Trabajo remoto ' + name, 'aporte remoto');
            if (!changed.ok) { show(changed.message); return; }
            const returned = run(changed.state, ['git switch main']);
            if (returned.ok) repo = { ...returned.state, origin: changed.state.branches[name] };
            show('El remoto avanzó. La referencia local aún necesita fetch.');
        };
        byId('remPush').onclick = () => apply('git push origin main');
        byId('remPull').onclick = () => apply('git fetch origin', 'git merge origin/main');
        // Fetch tiene un botón propio para experimentar que la observación no cambia main.
        const fetchButton = root.document.createElement('button');
        fetchButton.type = 'button';
        fetchButton.className = byId('remPull').className;
        fetchButton.textContent = 'Fetch (solo descargar)';
        fetchButton.onclick = () => apply('git fetch origin');
        byId('remPull').before(fetchButton);
        show('Los tres estados comenzarán alineados. Prueba un commit local y otro remoto.');
    }

    const branches = byId('brOut');
    if (branches) {
        let repo = base();
        branches.setAttribute('role', 'status');
        branches.style.whiteSpace = 'pre-wrap';
        const show = message => {
            const tip = repo.commits[git.head(repo)];
            // Dos padres corresponden a un merge explícito. Un avance rápido conserva el commit de la rama entrante.
            branches.textContent = [
                'HEAD: ' + repo.branch + ' → ' + git.head(repo),
                'main: ' + repo.branches.main,
                'feat/ui: ' + (repo.branches['feat/ui'] || '(sin crear)'),
                'Padres de HEAD: ' + [tip.parent, tip.mergeParent].filter(Boolean).join(', '),
                message
            ].join('\n');
        };
        function feature() {
            const command = repo.branches['feat/ui'] ? 'git switch feat/ui' : 'git switch -c feat/ui';
            return run(repo, [command]);
        }
        function createOn(result, file, summary) {
            if (!result.ok) { show(result.message); return; }
            const created = record(result.state, file, summary + ' ' + (repo.serial + 1), summary);
            if (created.ok) repo = created.state;
            show(created.message);
        }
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

    const conflict = byId('confPreview');
    if (conflict) {
        // Dos ramas reemplazan el mismo texto a partir de una versión conocida.
        const local = 'título=Git y GitHub';
        const incoming = 'título=Control de versiones';
        const pivot = record(base(), 'titulo.txt', 'título=Curso', 'base del título').state;
        const branch = run(pivot, ['git switch -c feat/git']).state;
        const feature = record(branch, 'titulo.txt', incoming, 'título en la rama').state;
        const main = run(feature, ['git switch main']).state;
        const current = record(main, 'titulo.txt', local, 'título en main').state;
        const unresolved = run(current, ['git merge feat/git']).state;
        const output = byId('confStatus');
        const choices = { current: local, incoming, both: local + ' · Control de versiones' };
        let repo;

        /** Proyecta el texto del disco junto con las rutas que Git aún considera sin resolver. */
        function show(message) {
            conflict.textContent = repo.disk['titulo.txt'];
            output.textContent = message + ' · Índice: ' + (repo.merge?.conflicts.length
                ? repo.merge.conflicts.join(', ') + ' sin resolver' : 'sin rutas pendientes');
        }
        for (const button of root.document.querySelectorAll('[data-pick]')) {
            button.addEventListener('click', () => {
                // Editar quita los marcadores del disco. El índice solo cambia con una operación de Git.
                if (!repo.merge) return;
                repo = git.edit(repo, 'titulo.txt', choices[button.dataset.pick]);
                show('Texto editado. Prepara titulo.txt para marcarlo como resuelto.');
            });
        }
        byId('confStage').addEventListener('click', () => {
            const result = run(repo, ['git add titulo.txt']);
            repo = result.state;
            show(result.message);
        });
        byId('confFinish').addEventListener('click', () => {
            if (!repo.merge) { show('El merge ya se confirmó. Reinicia para repetir.'); return; }
            const result = run(repo, ['git commit -m "resuelve el título"']);
            repo = result.state;
            const head = repo.commits[git.head(repo)];
            show(result.ok ? 'Merge confirmado con padres ' + head.parent + ' y ' + head.mergeParent : result.message);
        });
        function restart() {
            repo = unresolved;
            show('Git detuvo la integración.');
        }
        byId('confRestart').addEventListener('click', restart);
        restart();
    }

    const undo = byId('undoOut');
    if (undo) {
        // Todas las comparaciones parten del mismo commit privado y carpetas limpias.
        const before = record(base(), 'app.js', 'contenido del segundo commit', 'cambio local').state;
        function show(state, message) {
            undo.textContent = [
                'Disco: ' + state.disk['app.js'], 'Índice: ' + state.index['app.js'],
                'HEAD: ' + git.head(state), 'Historial: ' + git.history(state).map(entry => entry.id).join(' ← '),
                'Estado corto: ' + (git.status(state).join(', ') || 'limpio'), message
            ].join('\n');
        }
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

    const rewrite = byId('rbOut');
    if (rewrite) {
        // Las rutas distintas permiten comparar los padres sin que un conflicto distraiga del objetivo.
        const before = base();
        const feature = run(before, ['git switch -c feat/api']).state;
        const developed = record(feature, 'api.txt', 'respuesta', 'cambio de la rama').state;
        const main = run(developed, ['git switch main']).state;
        const diverged = record(main, 'docs.txt', 'guía', 'cambio en main').state;
        function show(state, message) {
            rewrite.textContent = [
                'main: ' + state.branches.main, 'feat/api: ' + state.branches['feat/api'],
                ...git.history(state).map(commit => commit.id + ' ← ' + [commit.parent, commit.mergeParent].filter(Boolean).join(' y ')),
                message
            ].join('\n');
        }
        function compare(...commands) {
            const result = run(diverged, commands);
            show(result.state, result.message);
        }
        byId('rbMergeBtn').onclick = () => compare('git merge feat/api');
        byId('rbRebaseBtn').onclick = () => compare('git switch feat/api', 'git rebase main');
        show(diverged, 'Compara integrar la rama en main con reaplicar su commit sobre main.');
    }
})(globalThis);
