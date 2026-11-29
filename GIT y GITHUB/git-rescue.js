/* Banco de incidentes reproducibles para el proyecto Git Rescue Center. */
(function (root) {
    'use strict';
    const git = typeof module === 'object' && module.exports ? require('./git-simulator.js') : root.CursoGit;
    /**
     * Prepara un incidente conocido a partir de comandos del simulador.
     * @param {object} state Snapshot inicial en memoria.
     * @param {...string} commands Operaciones internas necesarias para preparar la evidencia.
     * @returns {object} Estado que verá el estudiante al seleccionar el incidente.
     * @throws {Error} Una secuencia inválida indica que el escenario debe corregirse.
     */
    function sequence(state, ...commands) {
        for (const command of commands) {
            const result = git.execute(state, command);
            if (!result.ok) throw new Error(command + ': ' + result.message);
            state = result.state;
        }
        return state;
    }

    const base = () => sequence(git.initial(), 'git init', 'git add .', 'git commit -m "base"');
    const changed = (repo, text = 'cambio recuperable') =>
        sequence(git.edit(repo, 'app.js', text), 'git add app.js', 'git commit -m "cambio"');
    /** Fabrica dos historiales desde el mismo padre, con cambios que pueden competir por la misma ruta. */
    function split(conflicting) {
        let repo = sequence(base(), 'git switch -c companero');
        repo = conflicting ? changed(repo, 'cambio del compañero')
            : sequence(git.edit(repo, 'notas.txt', 'notas del compañero'), 'git add notas.txt', 'git commit -m "notas"');
        const origin = git.head(repo);
        repo = changed(sequence(repo, 'git switch main'), 'mi cambio local');
        // El remoto tiene el commit del compañero. La referencia descargada sigue en el ancestro común.
        return { ...repo, origin, tracking: 'c001' };
    }

    const cases = {
        branch: {
            title: 'Commit en rama privada incorrecta',
            goal: 'Conserva c002 en la rama rescate y deja main apuntando a c001.',
            hint: 'Primero fija el commit en una nueva referencia. Solo esta rama privada de prueba puede volver al commit base.',
            solution: 'git branch rescate → git reset --hard HEAD~1.',
            init: () => changed(base()),
            check: repo => repo.branches.rescate === 'c002' && repo.branches.main === 'c001'
        },
        detached: {
            title: 'Detached HEAD con commit nuevo',
            goal: 'Representa el trabajo de c002 con una rama llamada rescate.',
            hint: 'Lee HEAD y su historial. Una rama puede apuntar al commit sin alterar el contenido.',
            solution: 'git switch -c rescate, o git branch rescate para crear únicamente la referencia.',
            init: () => changed(sequence(base(), 'git switch --detach c001')),
            check: repo => repo.branches.rescate === 'c002'
        },
        disk: {
            title: 'Eliminación en el árbol de trabajo',
            goal: 'Recupera app.js desde su versión preparada y deja el escenario limpio.',
            hint: 'El archivo faltante existe en el índice; restore sin --staged escribe en el árbol de trabajo.',
            solution: 'git restore -- app.js y git status -s.',
            init: () => git.edit(base(), 'app.js', null),
            check: repo => repo.disk['app.js'] === 'const version = 1;' && git.status(repo).length === 0
        },
        reset: {
            title: 'Reset accidental en una rama privada',
            goal: 'Fija el commit perdido c002 en una referencia llamada rescate.',
            hint: 'Consulta el reflog para ver la punta antes del reset.',
            solution: 'git reflog → git switch --detach c002 → git switch -c rescate.',
            init: () => sequence(changed(base()), 'git reset --hard HEAD~1'),
            check: repo => repo.branches.rescate === 'c002'
        },
        conflict: {
            title: 'Merge conflictivo',
            goal: 'Resuelve app.js conservando ambas contribuciones en el texto mi cambio local + cambio del compañero.',
            hint: 'Usa el editor, prepara app.js y continúa el merge. Lee ambos padres del resultado.',
            solution: 'Escribe el resultado acordado en el editor; git add app.js → git merge --continue.',
            init: () => sequence(split(true), 'git merge companero'),
            check: repo => repo.commits[git.head(repo)]?.mergeParent === 'c002'
                && repo.disk['app.js'] === 'mi cambio local + cambio del compañero'
        },
        rebase: {
            title: 'Rebase interrumpido',
            goal: 'Aborta el rebase conflictivo y conserva la rama main y el contenido previo.',
            hint: 'Durante la reproducción, HEAD temporal apunta a la nueva base. Abort vuelve a la rama de partida.',
            solution: 'git status -s → git rebase --abort → git log --oneline.',
            init: () => sequence(split(true), 'git rebase companero'),
            check: repo => repo.branch === 'main' && repo.branches.main === 'c003'
                && !repo.rewrite && !repo.merge && repo.disk['app.js'] === 'mi cambio local'
        },
        stash: {
            title: 'Borrador ausente del árbol de trabajo',
            goal: 'Recupera el borrador y conserva la entrada de stash como respaldo.',
            hint: 'Lista las entradas disponibles y aplica la más reciente sin retirarla.',
            solution: 'git stash list → git stash apply.',
            init: () => sequence(git.edit(base(), 'app.js', 'borrador'), 'git stash push'),
            check: repo => repo.disk['app.js'] === 'borrador' && repo.stashes.length === 1
        },
        rejected: {
            title: 'Push rechazado con ramas divergentes',
            goal: 'Publica en el remoto simulado un historial que conserve el cambio local y el de tu compañero.',
            hint: 'Descarga primero, revisa ambas puntas e integra el trabajo público. El push solo avanzará el remoto.',
            solution: 'git fetch origin → git merge origin/main → git push origin main.',
            init: () => split(false),
            check: repo => repo.origin === repo.branches.main && git.snapshot(repo)['notas.txt'] === 'notas del compañero'
                && repo.commits[repo.origin]?.mergeParent === 'c002'
        },
        staged: {
            title: 'Eliminación preparada por equivocación',
            goal: 'Retira la eliminación del índice sin borrar ni restaurar el archivo físico.',
            hint: 'Verifica el cambio con diff --cached y restaura únicamente el índice.',
            solution: 'git diff --cached --name-status → git restore --staged -- app.js.',
            init: () => sequence(git.edit(base(), 'app.js', 'edición que debes conservar'), 'git rm --cached app.js'),
            check: repo => repo.index['app.js'] === 'const version = 1;' && repo.disk['app.js'] === 'edición que debes conservar'
        }
    };

    if (typeof module === 'object' && module.exports) module.exports = { cases };
    if (!root.document) return;
    const select = document.getElementById('incident');
    if (!select) return;
    const goal = document.getElementById('incident-goal');
    const initialState = document.getElementById('incident-initial');
    const currentState = document.getElementById('incident-current');
    const feedback = document.getElementById('incident-feedback');
    const history = document.getElementById('incident-history');
    const text = document.getElementById('incident-command');
    const solved = new Set();
    const key = 'curso_git_rescue_center_v1';
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (Array.isArray(saved)) saved.filter(id => typeof id === 'string' && Object.hasOwn(cases, id)).forEach(id => solved.add(id));
    } catch { /* Se comienza sin incidentes marcados. */ }
    for (const [id, scenario] of Object.entries(cases)) select.append(new Option(scenario.title, id));
    let repo;
    const describe = state => {
        const entries = files => Object.entries(files).map(([name, value]) => name + ': ' + value).join(', ');
        return [
            'HEAD: ' + (state.branch || '(detached)') + ' → ' + git.head(state),
            'Referencias: ' + Object.entries(state.branches).map(([name, id]) => name + '→' + id).join(', '),
            'Remoto simulado: ' + (state.origin || 'sin configurar') + ' · origin/main local: ' + (state.tracking || 'sin fetch'),
            'Disco: ' + entries(state.disk),
            'Índice: ' + entries(state.index),
            'Conflictos: ' + (state.merge?.conflicts.join(', ') || 'ninguno'),
            'Stashes: ' + state.stashes.length,
            'Reflog: ' + state.reflog.map(entry => entry.before + '→' + entry.after).join(', '),
            'Historial: ' + git.history(state).map(commit => commit.id + ' ← ' +
                [commit.parent, commit.mergeParent].filter(Boolean).join(' y ')).join(' · ')
        ].join('\n');
    };
    /** Resume las áreas del repositorio y marca el caso al comprobar su condición de éxito. */
    function render(message) {
        currentState.textContent = describe(repo);
        if (cases[select.value].check(repo)) {
            solved.add(select.value);
            try { localStorage.setItem(key, JSON.stringify([...solved])); } catch {}
            message += '\nObjetivo verificado.';
        }
        history.textContent = solved.size + ' de ' + Object.keys(cases).length + ' incidentes verificados.';
        feedback.textContent = message;
    }
    const discard = document.getElementById('incident-discard');

    /** Reinicia el incidente actual sin borrar el registro de otros incidentes ya superados. */
    function reset() {
        const active = cases[select.value];
        repo = active.init();
        goal.textContent = active.goal;
        document.getElementById('incident-hint').textContent = active.hint;
        document.getElementById('incident-solution').textContent = active.solution;
        initialState.textContent = describe(repo);
        text.value = '';
        document.getElementById('incident-file').value = '';
        discard.checked = false;
        render('Escenario listo. Observa la evidencia inicial.');
    }
    select.addEventListener('change', reset);
    document.getElementById('incident-reset').addEventListener('click', reset);
    document.getElementById('incident-edit').addEventListener('click', () => {
        repo = git.edit(repo, 'app.js', document.getElementById('incident-file').value);
        render('app.js editado en el árbol de trabajo.');
    });
    document.getElementById('incident-form').addEventListener('submit', event => {
        event.preventDefault();
        const command = text.value;
        // El simulador admite espacios entre tokens. La confirmación debe reconocer la misma sintaxis.
        if (/^(?:git\s+)?reset\s+--hard(?:\s|$)/.test(command.trim()) && !discard.checked) {
            feedback.textContent = 'Confirma que aceptas descartar los cambios rastreados del escenario.';
            return;
        }
        const result = git.execute(repo, command);
        repo = result.state;
        text.value = '';
        discard.checked = false;
        render(result.message);
    });
    reset();
})(globalThis);
