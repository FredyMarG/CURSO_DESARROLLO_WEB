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
    // Cada demostración se monta únicamente en el módulo que declara su panel.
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
            // Incrementa el contador antes de generar el contenido para que cada edición sea distinguible de la anterior.
            edits += 1;
            // Cuenta ediciones para mostrar en el disco una versión distinta de la que ya quedó preparada.
            repo = git.edit(repo, 'index.html', 'Edición ' + edits);
            show('Cambió el contenido del disco. El índice conserva la copia anterior.');
        };
        // Helper local para aplicar un único comando Git y refrescar el panel.
        const apply = command => {
            // Aplica la orden al repositorio del panel y conserva el mensaje para explicar su efecto.
            const result = run(repo, [command]);
            // Guarda el estado devuelto; el modelo devuelve el mismo repositorio ante un rechazo.
            repo = result.state;
            // Proyecta el nuevo estado y el resultado de la orden sin ejecutar comandos del sistema.
            show(result.message);
        };
        // Prepara `index.html`, confirma el snapshot o restaura la demo inicial.
        byId('simAddBtn').onclick = () => apply('git add index.html');
        // Confirma el contenido preparado en el índice, no necesariamente la última edición del disco.
        byId('simCommitBtn').onclick = () => apply('git commit -m "docs: actualiza portada"');
        byId('simResetBtn').onclick = () => {
            // Vuelve al snapshot preparado por la demostración antes de la primera edición.
            repo = base();
            // Reinicia la numeración visual para reconocer la primera edición del nuevo intento.
            edits = 0;
            show('Estado inicial restaurado.');
        };
        // Muestra la instrucción inicial al cargar la lección.
        show('Edita, prepara y edita otra vez antes de confirmar.');
    }

    // --- Panel 2: Sincronización con remoto (`fetch`, `merge`, `push`, `pull`) ---
    const remote = byId('remStage');
    // Los controles remotos solo existen en la presentación de sincronización.
    if (remote) {
        // Parte del commit `base` y alinea `origin` y `origin/main` local con `HEAD`.
        let repo = base();
        // Empieza con un remoto local simulado y una referencia descargada que coinciden con la punta local.
        repo = { ...repo, origin: git.head(repo), tracking: git.head(repo) };
        // Accesibilidad y formato multilínea del panel de remoto.
        remote.setAttribute('role', 'status');
        // Conserva los saltos de línea del modelo para mostrar por separado las referencias.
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
            // Ejecuta la lista de operaciones en orden, conservando el resultado que alcanzó el modelo.
            const result = run(repo, commands);
            // Redibuja con la última transición alcanzada después de ejecutar el conjunto de órdenes.
            repo = result.state;
            show(result.message);
        };
        // Crea un commit en `main` local sin enviarlo todavía al remoto.
        byId('remLocalCommit').onclick = () => {
            // Simula un aporte propio en un archivo distinto para crear divergencia sin provocar conflicto de contenido.
            const result = record(repo, 'local.txt', 'Trabajo local ' + (repo.serial + 1), 'añade trabajo local');
            // Incorpora el aporte solo si se pudo preparar y confirmar.
            if (result.ok) repo = result.state;
            show(result.message);
        };
        // Simula el trabajo de otra persona en el remoto creando una rama temporal desde `origin`.
        byId('remTeamCommit').onclick = () => {
            // El otro clon se representa por una rama que parte del remoto, que puede divergir de `main` local.
            const name = 'equipo-' + (repo.serial + 1);
            // Crea una rama temporal desde la punta remota para representar el trabajo de la otra persona.
            const other = run(repo, ['git branch ' + name + ' ' + repo.origin, 'git switch ' + name]);
            // Detiene el aporte remoto si no se pudo recrear su punto de partida.
            if (!other.ok) { show(other.message); return; }
            // El commit remoto toca equipo.txt, por separado de la ruta editada en el clon local.
            const changed = record(other.state, 'equipo.txt', 'Trabajo remoto ' + name, 'aporte remoto');
            // Conserva la punta remota actual si el modelo no pudo confirmar el aporte.
            if (!changed.ok) { show(changed.message); return; }
            // Vuelve al contexto local antes de publicar la punta temporal como aporte externo.
            const returned = run(changed.state, ['git switch main']);
            // Actualiza solo la punta del remoto simulado (`origin`) dejando intacta `origin/main` local.
            if (returned.ok) repo = { ...returned.state, origin: changed.state.branches[name] };
            show('El remoto avanzó. La referencia local aún necesita fetch.');
        };
        // Conecta los botones de publicación (`push`) e integración con la referencia descargada.
        byId('remPush').onclick = () => apply('git push origin main');
        byId('remPull').onclick = () => apply('git merge --ff-only origin/main'); // En Fundamentos solo se integra por avance rápido.
        // `Fetch` tiene un botón propio para experimentar que descargar referencias no cambia `main`.
        const fetchButton = root.document.createElement('button');
        // Este control acciona el modelo y no envía ningún formulario.
        fetchButton.type = 'button';
        // Identificador estable para ubicar el paso de descarga en el recorrido del curso.
        fetchButton.id = 'remFetch';
        // Usa las clases del botón contiguo para que fetch y pull compartan sus estados visuales.
        fetchButton.className = byId('remPull').className;
        // Distingue descargar referencias de integrar el cambio que ya está visible.
        fetchButton.textContent = 'Fetch (solo descargar)';
        // El clic descarga la referencia hacia el modelo local sin mover main.
        fetchButton.onclick = () => apply('git fetch origin');
        byId('remPull').before(fetchButton);
        show('Los tres estados comenzarán alineados. Prueba un commit local y otro remoto.');
    }

    // --- Panel 3: Ramas y fusión (`Fast-Forward` vs `Merge` con dos padres) ---
    const branches = byId('brOut');
    // La demostración de ramas requiere la salida y los controles presentes en ese módulo.
    if (branches) {
        // Inicia el escenario de ramas desde el commit `base`.
        let repo = base();
        // Declara el panel de ramas como región de estado para anunciar cambios sin trasladar el foco.
        branches.setAttribute('role', 'status');
        // Mantiene el grafo de terminal en líneas separadas sin imponer un ancho fijo.
        branches.style.whiteSpace = 'pre-wrap';
        /** Muestra HEAD, ambas ramas y los padres del commit actual para distinguir Fast-Forward de Merge. */
        const show = message => {
            // Lee el commit de la rama activa para mostrar su identificador y sus padres.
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
            // Reutiliza la rama de práctica en los intentos posteriores y la crea la primera vez.
            const command = repo.branches['feat/ui'] ? 'git switch feat/ui' : 'git switch -c feat/ui';
            // Devuelve la transición para que el llamador decida si además registra un cambio en la rama.
            return run(repo, [command]);
        }
        /** Crea un commit sobre la rama devuelta por `result` y actualiza el panel. */
        function createOn(result, file, summary) {
            // Si cambiar a la rama falló, evita confirmar en el contexto que quedó activo.
            if (!result.ok) { show(result.message); return; }
            // Usa un archivo y un número de revisión para distinguir cada aporte en el grafo.
            const created = record(result.state, file, summary + ' ' + (repo.serial + 1), summary);
            // Solo cambia el modelo visible cuando se pudo registrar la mejora.
            if (created.ok) repo = created.state;
            show(created.message);
        }
        // Conecta botones para crear/cambiar a `feat/ui`, hacer commits en cada rama y fusionar en `main`.
        byId('brCreate').onclick = () => {
            // Obtiene el resultado de activar o crear la referencia de trabajo.
            const result = feature();
            // Conserva la referencia nueva para que el siguiente botón trabaje en ella.
            repo = result.state;
            show(result.message);
        };
        // El clic crea un commit en la rama de trabajo; createOn recibe el resultado de cambiar de rama.
        byId('brCommitFeat').onclick = () => createOn(feature(), 'ui.txt', 'Cambio en feature');
        // El segundo control introduce una modificación en main para que ambas ramas puedan divergir.
        byId('brCommitMain').onclick = () => createOn(run(repo, ['git switch main']), 'principal.txt', 'Cambio en main');
        // Permite predecir y comprobar un avance rápido sin integrar automáticamente una divergencia.
        const fastForward = byId('brFastForward');
        if (fastForward) fastForward.onclick = () => {
            // Vuelve a main y aplica la estrategia explícita, conservando las puntas si se rechaza.
            const result = run(repo, ['git switch main', 'git merge --ff-only feat/ui']);
            repo = result.state; // Conserva el estado alcanzado, incluso si el merge no fue posible.
            show(result.message); // Anuncia el resultado en la región accesible.
        };
        const reset = byId('brReset');
        if (reset) reset.onclick = () => {
            repo = base(); // Recupera únicamente el escenario simulado, no el progreso del estudiante.
            show('Escenario reiniciado. Crea una rama y predice la integración.');
        };
        byId('brMerge').onclick = () => {
            // Regresa a main antes de integrar la rama para que la fusión mueva la referencia prevista.
            const result = run(repo, ['git switch main', 'git merge feat/ui']);
            // Actualiza el repositorio con la integración o con la última transición alcanzada.
            repo = result.state;
            show(result.message);
        };
        show('Integra primero sin mover main y vuelve a comparar después de que ambas ramas avancen.');
    }

    // --- Panel 4: Resolución interactiva de conflictos ---
    const conflict = byId('confPreview');
    // El panel de conflicto modela dos ediciones incompatibles solo en su presentación.
    if (conflict) {
        // Dos ramas reemplazan el mismo texto a partir de una versión conocida (`título=Curso`).
        const local = 'título=Git y GitHub';
        // incoming es la versión confirmada en feat/git; difiere del texto local para provocar un conflicto reproducible.
        const incoming = 'título=Control de versiones';
        // Las dos puntas parten de un título común confirmado en el repositorio.
        const pivot = record(base(), 'titulo.txt', 'título=Curso', 'base del título').state;
        // Abre la rama que representará el cambio entrante desde la misma base que main.
        const branch = run(pivot, ['git switch -c feat/git']).state;
        // La rama entrante registra su propia elección de título.
        const feature = record(branch, 'titulo.txt', incoming, 'título en la rama').state;
        // Recupera main desde el estado que ya contiene las dos referencias.
        const main = run(feature, ['git switch main']).state;
        // Prepara una diferencia local sobre la misma línea para reproducir el conflicto.
        const current = record(main, 'titulo.txt', local, 'título en main').state;
        // Ejecuta el merge conflictivo para dejar el estado inicial detenido en conflicto.
        const unresolved = run(current, ['git merge feat/git']).state;
        // La salida comunica si la resolución sigue en disco o ya fue preparada.
        const output = byId('confStatus');
        // Mapa de resoluciones rápidas que simulan editar `titulo.txt` en el editor.
        const choices = { current: local, incoming, both: local + ' · Control de versiones' };
        // El repositorio visible se inicializa al arrancar o reiniciar el caso.
        let repo;

        /** Proyecta el texto del disco junto con las rutas que Git aún considera sin resolver. */
        function show(message) {
            // Muestra los marcadores del conflicto o la versión elegida sin interpretarlos como HTML.
            conflict.textContent = repo.disk['titulo.txt'];
            // Diferencia una resolución pendiente de git add y un estado apto para confirmar.
            output.textContent = message + ' · Índice: ' + (repo.merge?.conflicts.length
                ? repo.merge.conflicts.join(', ') + ' sin resolver' : 'sin rutas pendientes');
        }
        // Cada botón `[data-pick]` escribe la opción elegida en disco sin marcarla aún en el índice.
        for (const button of root.document.querySelectorAll('[data-pick]')) {
            // Cada control elige una versión del título y deja la decisión sin preparar hasta el siguiente paso.
            button.addEventListener('click', () => {
                // Editar quita los marcadores del disco; el índice solo cambia con `git add`.
                if (!repo.merge) return;
                // Escribe la elección en el directorio de trabajo; el índice todavía conserva las etapas del conflicto.
                repo = git.edit(repo, 'titulo.txt', choices[button.dataset.pick]);
                show('Texto editado. Prepara titulo.txt para marcarlo como resuelto.');
            });
        }
        // Marca `titulo.txt` como resuelto en el índice mediante `git add`.
        byId('confStage').addEventListener('click', () => {
            // Git add comprueba los marcadores y prepara el contenido que se confirmó como resolución.
            const result = run(repo, ['git add titulo.txt']);
            // Sustituye la referencia repo por el estado devuelto por el motor; el DOM se actualizará a partir de ese estado, no al revés.
            repo = result.state;
            show(result.message);
        });
        // Concluye el merge creando el commit de integración de dos padres.
        byId('confFinish').addEventListener('click', () => {
            // Evita crear un commit extra si ya se cerró la integración del caso.
            if (!repo.merge) { show('El merge ya se confirmó. Reinicia para repetir.'); return; }
            // El commit toma la resolución preparada y finaliza el merge pendiente.
            const result = run(repo, ['git commit -m "resuelve el título"']);
            // Recupera el estado tras confirmar para comprobar su número de padres.
            repo = result.state;
            // El segundo padre permite distinguir el resultado de un commit ordinario.
            const head = repo.commits[git.head(repo)];
            show(result.ok ? 'Merge confirmado con padres ' + head.parent + ' y ' + head.mergeParent : result.message);
        });
        /** Restaura el estado de conflicto inicial para repetir la práctica. */
        function restart() {
            // Recupera el repositorio de conflicto inicial, con las mismas dos puntas.
            repo = unresolved;
            show('Git detuvo la integración.');
        }
        // Conserva una acción separada para volver a comparar los tres caminos de resolución.
        byId('confRestart').addEventListener('click', restart);
        restart();
    }

    // --- Panel 5: Comparación de `reset --soft`, `--mixed`, `--hard` y `revert` ---
    const undo = byId('undoOut');
    // Las operaciones de recuperación comparan la misma base solo en el módulo que presenta esos controles.
    if (undo) {
        // Todas las comparaciones parten del mismo commit privado y carpetas limpias.
        const before = record(base(), 'app.js', 'contenido del segundo commit', 'cambio local').state;
        /** Muestra disco, índice, HEAD, historial y estado corto resultantes tras la operación elegida. */
        function show(state, message) {
            // Construye una vista de rama, índice y disco para comparar sus tres resultados.
            undo.textContent = [
                'Disco: ' + state.disk['app.js'], 'Índice: ' + state.index['app.js'],
                'HEAD: ' + git.head(state), 'Historial: ' + git.history(state).map(entry => entry.id).join(' ← '),
                'Estado corto: ' + (git.status(state).join(', ') || 'limpio'), message
            ].join('\n');
        }
        // Cada botón `[data-undo]` aplica `revert` o `reset` desde el mismo estado inicial `before`.
        for (const button of root.document.querySelectorAll('[data-undo]')) {
            // Cada botón simula una decisión sobre el mismo estado para que se puedan comparar resultados.
            button.addEventListener('click', () => {
                // El atributo identifica si el botón invierte un commit o aplica un modo de reset.
                const mode = button.dataset.undo;
                // Elige el SHA actual para revert o el padre para poder observar las diferencias de alcance.
                const command = mode === 'revert' ? 'git revert ' + git.head(before) : 'git reset --' + mode + ' HEAD~1';
                // Inicia cada comparación desde el mismo repositorio en lugar de acumular recuperaciones.
                const result = run(before, [command]);
                show(result.state, result.message);
            });
        }
        show(before, 'Compara cada alternativa desde este estado de partida.');
    }

    // --- Panel 6: Comparación de `merge` vs `rebase` ---
    const rewrite = byId('rbOut');
    // La comparación de rebase y merge usa el panel que muestra dos historias posibles.
    if (rewrite) {
        // Las rutas distintas (`api.txt` y `docs.txt`) evitan conflictos para centrar la atención en los padres.
        const before = base();
        // Crea la referencia que tendrá un único commit privado desde el origen compartido.
        const feature = run(before, ['git switch -c feat/api']).state;
        // Confirma el aporte privado en una ruta para poder comprobar que sobreviva a ambos caminos.
        const developed = record(feature, 'api.txt', 'respuesta', 'cambio de la rama').state;
        // Cambia a la rama destino antes de crear una historia divergente.
        const main = run(developed, ['git switch main']).state;
        // El cambio de documentación queda en main y proporciona una base nueva para el rebase.
        const diverged = record(main, 'docs.txt', 'guía', 'cambio en main').state;
        /** Muestra las puntas de `main` y `feat/api` junto con la cadena de padres de cada commit. */
        function show(state, message) {
            // Muestra las puntas y los padres para distinguir reaplicar de fusionar.
            rewrite.textContent = [
                'main: ' + state.branches.main, 'feat/api: ' + state.branches['feat/api'],
                ...git.history(state).map(commit => commit.id + ' ← ' + [commit.parent, commit.mergeParent].filter(Boolean).join(' y ')),
                message
            ].join('\n');
        }
        /** Ejecuta la estrategia elegida (`merge` o `rebase`) partiendo siempre del estado divergente `diverged`. */
        function compare(...commands) {
            // Cada alternativa empieza con el grafo original de modo que las diferencias se deban a la estrategia elegida.
            const result = run(diverged, commands);
            show(result.state, result.message);
        }
        // Merge integra feat/api desde main y conserva los commits originales mediante sus referencias.
        byId('rbMergeBtn').onclick = () => compare('git merge feat/api');
        // Rebase cambia a feat/api y reaplica su commit sobre main; compara la cadena de padres resultante.
        byId('rbRebaseBtn').onclick = () => compare('git switch feat/api', 'git rebase main');
        show(diverged, 'Compara integrar la rama en main con reaplicar su commit sobre main.');
    }
})(globalThis);
