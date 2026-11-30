/**
 * Propósito: Simulador comparativo de flujos de ramas (Git Flow, GitHub Flow y Trunk-Based) para el proyecto 03.
 * Responsabilidades: Aplicar las transiciones de ramas (`feature`, `release`, `hotfix`), mantener versiones
 * SemVer y etiquetas simuladas, y mostrar las puntas de cada rama junto con los padres de sus commits.
 * Dependencias: `window.CursoGit` (`../../../Recursos/JS/git-simulator.js`) y DOM (`#gfLog`, `#flow-policy`, `#l*`).
 */
(() => {
    // Referencia al motor compartido de simulación Git en memoria.
    const git = window.CursoGit;
    // Elemento de salida textual para registrar mensajes de flujo y etiquetas.
    const log = document.getElementById('gfLog');
    // Selector de estrategia (`git-flow`, `github-flow` o `trunk`).
    const policy = document.getElementById('flow-policy');
    // Variables de estado de la sesión: repositorio, ramas activas, versión SemVer [M, m, p], bandera de entrega y tags.
    let state, feature, hotfix, version, ready, tags;

    /** Ejecuta una secuencia de comandos sobre un borrador, lanzando error si algún paso falla o queda en conflicto. */
    function run(draft, commands) {
        // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
        for (const command of commands) {
            // Aplica cada orden sobre el borrador de la simulación para detener la secuencia si falla algún paso.
            const result = git.execute(draft, command);
            // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
            if (!result.ok || result.state.merge) throw new Error(result.message);
            // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
            draft = result.state;
        }
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return draft;
    }

    /** Devuelve la rama de integración según la estrategia elegida (`develop` en Git Flow o `main` en los demás). */
    const develop = () => policy.value === 'git-flow' ? 'develop' : 'main';

    /** Actualiza en pantalla los commits punta de cada rama, sus padres y las etiquetas registradas. */
    function render(message) {
        // Helper local para pintar el commit y padres de una rama en su tarjeta correspondiente.
        const show = (id, name) => {
            // Lee el identificador al que apunta esta rama antes de mostrar el detalle de su último commit.
            const commit = state.branches[name];
            // Busca en el mapa de commits el objeto referenciado por la rama y así puede mostrar su mensaje.
            const entry = state.commits[commit];
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            document.getElementById(id).textContent = entry
                ? commit + ' ' + entry.message + ' · Padres: ' + [entry.parent, entry.mergeParent].filter(Boolean).join(', ')
                : '(sin rama activa)';
        };
        show('lMain', 'main');
        show('lDev', 'develop');
        show('lFeat', feature);
        show('lHot', hotfix);
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        log.textContent = message + '\nTags: ' + Object.entries(tags).map(([name, id]) => name + '→' + id).join(', ');
    }

    /** Reinicia el simulador con un commit base, rama `develop` (si aplica) y etiqueta inicial `v1.0.0`. */
    function reset() {
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        state = run(git.initial(), ['git init', 'git add .', 'git commit -m "base"']);
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (develop() === 'develop') state = run(state, ['git branch develop']);
        // Marca la feature como cerrada en el controlador sin borrar su referencia Git.
        feature = null;
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        hotfix = null;
        // Exige integrar otra funcionalidad antes de generar una nueva publicación MINOR.
        ready = false;
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        version = [1, 0, 0];
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        tags = { 'v1.0.0': git.head(state) };
        render('Escenario reiniciado · ' + policy.options[policy.selectedIndex].text);
    }

    /** Conecta un botón por `id` capturando errores de secuencia para mostrarlos en el log sin romper la UI. */
    function operate(id, action) {
        // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
        document.getElementById(id).addEventListener('click', () => {
            // Captura errores de precondición o del motor de simulación y los convierte en retroalimentación visible.
            try { render(action()); } catch (error) { render(error.message); }
        });
    }

    // Crea una rama de funcionalidad (o un commit pequeño directo sobre `main` en modo Trunk-Based).
    operate('btnFeat', () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (feature || ready) throw new Error('Termina la integración o la entrega anterior.');
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (policy.value === 'trunk') {
            // Cambia primero a la rama principal para controlar la base de la siguiente operación.
            let next = run(state, ['git switch main']);
            // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
            next = git.edit(next, 'pagos.txt', 'Cambio pequeño ' + (version[1] + 1));
            // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
            state = run(next, ['git add pagos.txt', 'git commit -m "feat: cambio pequeño validado"']);
            // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
            ready = true;
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return 'Cambio pequeño integrado en trunk tras la revisión simulada.';
        }
        // Deriva la rama de funcionalidad de la versión menor siguiente para distinguir recorridos sucesivos.
        const name = 'feature/pagos-' + (version[1] + 1);
        // Parte de develop y crea la rama de funcionalidad apuntando al mismo commit inicial.
        let next = run(state, ['git switch ' + develop(), 'git switch -c ' + name]);
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        next = git.edit(next, 'pagos.txt', 'Capacidad ' + (version[1] + 1));
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        state = run(next, ['git add pagos.txt', 'git commit -m "feat: pagos"']);
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        feature = name;
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return name + ' nace desde ' + develop() + ' y tiene un commit propio.';
    });

    // Integra la rama feature con `--no-ff` para conservar los dos padres del punto de integración.
    operate('btnMergeFeat', () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (!feature) throw new Error('Esta estrategia necesita una feature abierta o ya integró el cambio en trunk.');
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        state = run(state, ['git switch ' + develop(), 'git merge --no-ff ' + feature]);
        // Marca la feature como cerrada en el controlador sin borrar su referencia Git.
        feature = null;
        // Habilita la entrega simulada porque el cambio ya fue integrado.
        ready = true;
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return 'Feature integrada y lista para preparar la publicación.';
    });

    // Publica una nueva versión MINOR etiquetada en `main` (pasando por `release/*` en Git Flow).
    operate('btnRelease', () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (!ready) throw new Error('Integra una funcionalidad antes de subir MINOR.');
        // Incrementa MINOR y reinicia PATCH a cero; MAJOR conserva su valor.
        const nextVersion = [version[0], version[1] + 1, 0];
        // Compone la etiqueta SemVer completa a partir de los tres números de la versión de entrega.
        const tag = 'v' + nextVersion.join('.');
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (develop() === 'develop') {
            // Usa el nombre de la versión como sufijo para identificar su rama temporal de preparación.
            const candidate = 'release/' + tag;
            // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
            state = run(state, ['git switch develop', 'git branch ' + candidate,
                'git switch main', 'git merge --no-ff ' + candidate, 'git switch develop', 'git merge main',
                'git switch main']);
        }
        // Adopta la versión nueva únicamente después de completar las operaciones previstas.
        version = nextVersion;
        tags[tag] = state.branches.main; // Registra la etiqueta simulada asociada al identificador de la punta publicada.
        // Exige integrar otra funcionalidad antes de generar una nueva publicación MINOR.
        ready = false;
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return 'Publicación simulada: ' + tag + '.';
    });

    // Simula un hotfix urgente desde `main` incrementando PATCH y sincronizando `develop` en Git Flow.
    operate('btnHotfix', () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (feature || ready) throw new Error('Finaliza la feature pendiente antes de este incidente guiado.');
        // Incrementa solo PATCH porque el incidente corrige una versión existente.
        const nextVersion = [version[0], version[1], version[2] + 1];
        // Convierte los números de la nueva versión de parche en la etiqueta que identificará el hotfix.
        const tag = 'v' + nextVersion.join('.');
        // Usa la versión corregida en el nombre de la rama para distinguirla de otro arreglo.
        const name = 'hotfix/' + tag;
        // Crea el hotfix a partir de main para ensayar la corrección sobre la línea publicada.
        let next = run(state, ['git switch main', 'git switch -c ' + name]);
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        next = git.edit(next, 'hotfix.txt', 'Corrección ' + tag);
        // Conserva el orden de los elementos de commands para recorrerlos sin alterar su secuencia.
        const commands = ['git add hotfix.txt', 'git commit -m "fix: incidente urgente"', 'git switch main', 'git merge --no-ff ' + name];
        // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
        if (develop() === 'develop') commands.push('git switch develop', 'git merge main', 'git switch main');
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        state = run(next, commands);
        // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
        hotfix = name;
        // Adopta la versión nueva únicamente después de completar las operaciones previstas.
        version = nextVersion;
        tags[tag] = state.branches.main; // Registra la etiqueta simulada asociada al identificador de la punta publicada.
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return 'Corrección integrada y etiquetada como ' + tag + '.';
    });

    // Reinicia el escenario al cambiar la estrategia o pulsar el botón de reinicio.
    policy.addEventListener('change', reset);
    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
    document.getElementById('flow-reset').addEventListener('click', reset);
    // Inicializa la vista al cargar el script.
    reset();
})();
