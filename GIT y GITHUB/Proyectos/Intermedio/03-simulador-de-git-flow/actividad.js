/* Interfaz de 03-simulador-de-git-flow. Aplica políticas de ramas sobre el modelo de Git y muestra los padres del commit resultante. */
(() => {
    // Referencias al motor Git, consola de registro y selector de estrategia
    const git = window.CursoGit;
    const log = document.getElementById('gfLog');
    const policy = document.getElementById('flow-policy');
    let state, feature, hotfix, version, ready, tags;

    // Ejecuta una secuencia de comandos sobre un borrador lanzando error si alguno falla
    function run(draft, commands) {
        for (const command of commands) {
            const result = git.execute(draft, command);
            if (!result.ok || result.state.merge) throw new Error(result.message);
            draft = result.state;
        }
        return draft;
    }

    // Determina la rama de integración según la estrategia elegida (Git Flow vs GitHub/Trunk)
    const develop = () => policy.value === 'git-flow' ? 'develop' : 'main';

    // Actualiza en pantalla los commits punta de cada rama y sus padres
    function render(message) {
        const show = (id, name) => {
            const commit = state.branches[name];
            const entry = state.commits[commit];
            document.getElementById(id).textContent = entry
                ? commit + ' ' + entry.message + ' · Padres: ' + [entry.parent, entry.mergeParent].filter(Boolean).join(', ')
                : '(sin rama activa)';
        };
        show('lMain', 'main');
        show('lDev', 'develop');
        show('lFeat', feature);
        show('lHot', hotfix);
        log.textContent = message + '\nTags: ' + Object.entries(tags).map(([name, id]) => name + '→' + id).join(', ');
    }

    // Reinicia el simulador con un commit base y etiqueta v1.0.0
    function reset() {
        state = run(git.initial(), ['git init', 'git add .', 'git commit -m "base"']);
        if (develop() === 'develop') state = run(state, ['git branch develop']);
        feature = null;
        hotfix = null;
        ready = false;
        version = [1, 0, 0];
        tags = { 'v1.0.0': git.head(state) };
        render('Escenario reiniciado · ' + policy.options[policy.selectedIndex].text);
    }

    // Envuelve cada botón capturando errores de flujo para mostrarlos en el log
    function operate(id, action) {
        document.getElementById(id).addEventListener('click', () => {
            try { render(action()); } catch (error) { render(error.message); }
        });
    }

    // Crea una rama de funcionalidad (o commit directo en trunk-based)
    operate('btnFeat', () => {
        if (feature || ready) throw new Error('Termina la integración o la entrega anterior.');
        if (policy.value === 'trunk') {
            let next = run(state, ['git switch main']);
            next = git.edit(next, 'pagos.txt', 'Cambio pequeño ' + (version[1] + 1));
            state = run(next, ['git add pagos.txt', 'git commit -m "feat: cambio pequeño validado"']);
            ready = true;
            return 'Cambio pequeño integrado en trunk tras la revisión simulada.';
        }
        const name = 'feature/pagos-' + (version[1] + 1);
        let next = run(state, ['git switch ' + develop(), 'git switch -c ' + name]);
        next = git.edit(next, 'pagos.txt', 'Capacidad ' + (version[1] + 1));
        state = run(next, ['git add pagos.txt', 'git commit -m "feat: pagos"']);
        feature = name;
        return name + ' nace desde ' + develop() + ' y tiene un commit propio.';
    });

    // Integra la rama feature con --no-ff para conservar el historial de la rama
    operate('btnMergeFeat', () => {
        if (!feature) throw new Error('Esta estrategia necesita una feature abierta o ya integró el cambio en trunk.');
        state = run(state, ['git switch ' + develop(), 'git merge --no-ff ' + feature]);
        feature = null;
        ready = true;
        return 'Feature integrada y lista para preparar la publicación.';
    });

    // Publica una nueva versión MINOR etiquetada en main
    operate('btnRelease', () => {
        if (!ready) throw new Error('Integra una funcionalidad antes de subir MINOR.');
        const nextVersion = [version[0], version[1] + 1, 0];
        const tag = 'v' + nextVersion.join('.');
        if (develop() === 'develop') {
            const candidate = 'release/' + tag;
            state = run(state, ['git switch develop', 'git branch ' + candidate,
                'git switch main', 'git merge --no-ff ' + candidate, 'git switch develop', 'git merge main',
                'git switch main']);
        }
        version = nextVersion;
        tags[tag] = state.branches.main;
        ready = false;
        return 'Publicación simulada: ' + tag + '.';
    });

    // Simula un hotfix urgente desde main incrementando PATCH y sincronizando develop
    operate('btnHotfix', () => {
        if (feature || ready) throw new Error('Finaliza la feature pendiente antes de este incidente guiado.');
        const nextVersion = [version[0], version[1], version[2] + 1];
        const tag = 'v' + nextVersion.join('.');
        const name = 'hotfix/' + tag;
        let next = run(state, ['git switch main', 'git switch -c ' + name]);
        next = git.edit(next, 'hotfix.txt', 'Corrección ' + tag);
        const commands = ['git add hotfix.txt', 'git commit -m "fix: incidente urgente"', 'git switch main', 'git merge --no-ff ' + name];
        if (develop() === 'develop') commands.push('git switch develop', 'git merge main', 'git switch main');
        state = run(next, commands);
        hotfix = name;
        version = nextVersion;
        tags[tag] = state.branches.main;
        return 'Corrección integrada y etiquetada como ' + tag + '.';
    });

    policy.addEventListener('change', reset);
    document.getElementById('flow-reset').addEventListener('click', reset);
    reset();
})();
