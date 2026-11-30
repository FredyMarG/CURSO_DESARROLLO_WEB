/**
 * Propósito: Banco de incidentes reproducibles y controlador de interfaz para el proyecto Git Rescue Center.
 * Responsabilidades: Construir escenarios iniciales mediante secuencias del simulador (`sequence`),
 * evaluar si el repositorio cumple la condición de éxito (`check`) y conectar el selector, editor
 * simulado, confirmación de `reset --hard` y persistencia en `localStorage`.
 * Dependencias: `CursoGit` (`./git-simulator.js`), DOM de Git Rescue Center (`#incident*`) y `localStorage`.
 */
(function (root) {
    // Activa el modo estricto para evitar fugas al ámbito global y detectar asignaciones inválidas.
    'use strict';
    // Carga el motor compartido de simulación desde Node (pruebas) o desde `window.CursoGit` (navegador).
    const git = typeof module === 'object' && module.exports ? require('./git-simulator.js') : root.CursoGit;

    /**
     * Prepara un incidente conocido a partir de comandos del simulador.
     * @param {object} state Snapshot inicial en memoria.
     * @param {...string} commands Operaciones internas necesarias para preparar la evidencia.
     * @returns {object} Estado que verá el estudiante al seleccionar el incidente.
     * @throws {Error} Una secuencia inválida indica que el escenario debe corregirse.
     */
    function sequence(state, ...commands) {
        // Ejecuta cada comando en orden encadenando el estado resultante.
        for (const command of commands) {
            // execute devuelve una transición del modelo en memoria; la preparación no ejecuta Git ni toca archivos reales.
            const result = git.execute(state, command);
            // Si algún paso de preparación falla, lanza un error explícito para detectarlo en pruebas.
            if (!result.ok) throw new Error(command + ': ' + result.message);
            // Avanza el acumulador de estado para el siguiente comando.
            state = result.state;
        }
        // Devuelve el estado final listo para entregarse al estudiante.
        return state;
    }

    // Crea un repositorio base con un primer commit (`c001`) llamado `base`.
    const base = () => sequence(git.initial(), 'git init', 'git add .', 'git commit -m "base"');
    // Edita `app.js` con el texto indicado y genera un segundo commit (`cambio`).
    const changed = (repo, text = 'cambio recuperable') =>
        sequence(git.edit(repo, 'app.js', text), 'git add app.js', 'git commit -m "cambio"');

    /**
     * Fabrica dos historiales divergentes desde el mismo padre (`c001`), simulando trabajo en paralelo.
     * @param {boolean} conflicting Si es `true`, ambos lados modifican `app.js` para provocar conflicto.
     * @returns {object} Estado con `origin` apuntando al commit remoto simulado y `tracking` en la base común.
     */
    function split(conflicting) {
        // Crea una rama `companero` desde `c001` para simular el historial remoto.
        let repo = sequence(base(), 'git switch -c companero');
        // Si es conflictivo edita `app.js`; si no, crea `notas.txt` sin colisión de rutas.
        repo = conflicting ? changed(repo, 'cambio del compañero')
            : sequence(git.edit(repo, 'notas.txt', 'notas del compañero'), 'git add notas.txt', 'git commit -m "notas"');
        // Guarda el identificador del commit remoto antes de volver a `main`.
        const origin = git.head(repo);
        // Regresa a `main` y registra un commit local divergente en `app.js`.
        repo = changed(sequence(repo, 'git switch main'), 'mi cambio local');
        // El remoto tiene el commit del compañero; la referencia `origin/main` sigue en el ancestro común `c001`.
        return { ...repo, origin, tracking: 'c001' };
    }

    // Diccionario de incidentes evaluables; cada entrada define título, meta, pista, solución, `init` y `check`.
    const cases = {
        branch: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Commit en rama privada incorrecta',
            // Comprueba dos referencias: crear el respaldo no basta si main sigue apuntando al commit equivocado.
            goal: 'Conserva c002 en la rama rescate y deja main apuntando a c001.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Primero fija el commit en una nueva referencia. Solo esta rama privada de prueba puede volver al commit base.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git branch rescate → git reset --hard HEAD~1.',
            init: () => changed(base()),
            check: repo => repo.branches.rescate === 'c002' && repo.branches.main === 'c001'
        },
        detached: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Detached HEAD con commit nuevo',
            // Exige una referencia nombrada al commit creado con HEAD separado; no obliga a cambiar de rama.
            goal: 'Representa el trabajo de c002 con una rama llamada rescate.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Lee HEAD y su historial. Una rama puede apuntar al commit sin alterar el contenido.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git switch -c rescate, o git branch rescate para crear únicamente la referencia.',
            init: () => changed(sequence(base(), 'git switch --detach c001')),
            check: repo => repo.branches.rescate === 'c002'
        },
        disk: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Eliminación en el árbol de trabajo',
            // Exige recuperar el contenido original y que status no muestre cambios pendientes.
            goal: 'Recupera app.js desde su versión preparada y deja el escenario limpio.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'El archivo faltante existe en el índice; restore sin --staged escribe en el árbol de trabajo.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git restore -- app.js y git status -s.',
            init: () => git.edit(base(), 'app.js', null),
            check: repo => repo.disk['app.js'] === 'const version = 1;' && git.status(repo).length === 0
        },
        reset: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Reset accidental en una rama privada',
            // Comprueba que el commit sigue accesible mediante una rama aunque reset haya movido HEAD.
            goal: 'Fija el commit perdido c002 en una referencia llamada rescate.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Consulta el reflog para ver la punta antes del reset.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git reflog → git switch --detach c002 → git switch -c rescate.',
            init: () => sequence(changed(base()), 'git reset --hard HEAD~1'),
            check: repo => repo.branches.rescate === 'c002'
        },
        conflict: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Merge conflictivo',
            goal: 'Resuelve app.js conservando ambas contribuciones en el texto mi cambio local + cambio del compañero.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Usa el editor, prepara app.js y continúa el merge. Lee ambos padres del resultado.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'Escribe el resultado acordado en el editor; git add app.js → git merge --continue.',
            init: () => sequence(split(true), 'git merge companero'),
            check: repo => repo.commits[git.head(repo)]?.mergeParent === 'c002'
                && repo.disk['app.js'] === 'mi cambio local + cambio del compañero'
        },
        rebase: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Rebase interrumpido',
            goal: 'Aborta el rebase conflictivo y conserva la rama main y el contenido previo.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Durante la reproducción, HEAD temporal apunta a la nueva base. Abort vuelve a la rama de partida.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git status -s → git rebase --abort → git log --oneline.',
            init: () => sequence(split(true), 'git rebase companero'),
            check: repo => repo.branch === 'main' && repo.branches.main === 'c003'
                && !repo.rewrite && !repo.merge && repo.disk['app.js'] === 'mi cambio local'
        },
        stash: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Borrador ausente del árbol de trabajo',
            goal: 'Recupera el borrador y conserva la entrada de stash como respaldo.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Lista las entradas disponibles y aplica la más reciente sin retirarla.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git stash list → git stash apply.',
            init: () => sequence(git.edit(base(), 'app.js', 'borrador'), 'git stash push'),
            check: repo => repo.disk['app.js'] === 'borrador' && repo.stashes.length === 1
        },
        rejected: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Push rechazado con ramas divergentes',
            goal: 'Publica en el remoto simulado un historial que conserve el cambio local y el de tu compañero.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Descarga primero, revisa ambas puntas e integra el trabajo público. El push solo avanzará el remoto.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git fetch origin → git merge origin/main → git push origin main.',
            init: () => split(false),
            check: repo => repo.origin === repo.branches.main && git.snapshot(repo)['notas.txt'] === 'notas del compañero'
                && repo.commits[repo.origin]?.mergeParent === 'c002'
        },
        staged: {
            // Nombra el escenario que el estudiante reconoce en los controles.
            title: 'Eliminación preparada por equivocación',
            goal: 'Retira la eliminación del índice sin borrar ni restaurar el archivo físico.',
            // Ofrece una orientación breve antes de mostrar la respuesta completa.
            hint: 'Verifica el cambio con diff --cached y restaura únicamente el índice.',
            // Conserva una respuesta de referencia que se muestra después del intento.
            solution: 'git diff --cached --name-status → git restore --staged -- app.js.',
            init: () => sequence(git.edit(base(), 'app.js', 'edición que debes conservar'), 'git rm --cached app.js'),
            check: repo => repo.index['app.js'] === 'const version = 1;' && repo.disk['app.js'] === 'edición que debes conservar'
        }
    };

    // Expone el catálogo de incidentes en CommonJS para validar escenarios desde pruebas automatizadas.
    if (typeof module === 'object' && module.exports) module.exports = { cases };
    // Si no hay documento DOM (entorno Node), finaliza antes de consultar elementos HTML.
    if (!root.document) return;
    // Selector desplegable de incidentes disponibles.
    const select = document.getElementById('incident');
    // Si la vista no contiene el selector `#incident`, no inicializa el panel.
    if (!select) return;
    // Referencias a los elementos de salida, retroalimentación y entrada de comandos.
    const goal = document.getElementById('incident-goal');
    // Referencia la región que conserva la evidencia del repositorio antes de ejecutar la primera orden.
    const initialState = document.getElementById('incident-initial');
    // Referencia la región que presenta el estado resultante para compararlo con el inicial.
    const currentState = document.getElementById('incident-current');
    // Referencia la salida que explica el resultado del comando y orienta el siguiente intento.
    const feedback = document.getElementById('incident-feedback');
    // Referencia la región que muestra la secuencia de operaciones del incidente.
    const history = document.getElementById('incident-history');
    // Obtiene el input cuyo value se entrega al motor simulado; no se ejecuta un proceso del sistema.
    const text = document.getElementById('incident-command');
    // Conjunto en memoria que almacena los identificadores de incidentes ya verificados.
    const solved = new Set();
    // Clave de `localStorage` dedicada al proyecto Git Rescue Center.
    const key = 'curso_git_rescue_center_v1';
    // Aísla el acceso al almacenamiento del navegador para que una restricción de permisos no interrumpa la práctica.
    try {
        // Recupera la lista persistida de incidentes resueltos.
        const saved = JSON.parse(root.localStorage.getItem(key));
        // filter rechaza datos persistidos que no sean identificadores propios del catálogo; forEach los incorpora al Set sin duplicarlos.
        if (Array.isArray(saved)) saved.filter(id => typeof id === 'string' && Object.hasOwn(cases, id)).forEach(id => solved.add(id));
    } catch { /* Se comienza sin incidentes marcados si el almacenamiento falla o es inválido. */ }
    // Puebla el `<select>` con una `<option>` por cada incidente registrado.
    for (const [id, scenario] of Object.entries(cases)) select.append(new Option(scenario.title, id));
    // Variable mutable que mantiene el estado actual del repositorio simulado en pantalla.
    let repo;

    /**
     * Formatea un resumen legible de todas las áreas internas del repositorio simulado.
     * @param {object} state Estado actual del simulador.
     * @returns {string} Reporte multilínea con HEAD, ramas, remoto, disco, índice, conflictos, stash, reflog e historial.
     */
    const describe = state => {
        // Convierte un mapa `{ archivo: contenido }` en una cadena compacta `archivo: contenido`.
        const entries = files => Object.entries(files).map(([name, value]) => name + ': ' + value).join(', ');
        // Construye cada línea informativa para mostrarla en bloques `<pre>` / texto plano.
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

    /**
     * Resume las áreas del repositorio y marca el caso al comprobar su condición de éxito.
     * @param {string} message Mensaje de salida del último comando o acción ejecutada.
     */
    function render(message) {
        // Actualiza el panel del estado actual del repositorio.
        currentState.textContent = describe(repo);
        // Comprueba si el estado actual satisface la condición `check` del incidente seleccionado.
        if (cases[select.value].check(repo)) {
            // Registra el identificador como resuelto en el conjunto en memoria.
            solved.add(select.value);
            // Persiste la lista de incidentes resueltos tolerando almacenamiento bloqueado.
            try { localStorage.setItem(key, JSON.stringify([...solved])); } catch {}
            // Añade la confirmación visual al mensaje mostrado.
            message += '\nObjetivo verificado.';
        }
        // Actualiza el contador global de incidentes completados.
        history.textContent = solved.size + ' de ' + Object.keys(cases).length + ' incidentes verificados.';
        // Muestra el mensaje resultante al estudiante.
        feedback.textContent = message;
    }

    // Casilla de confirmación obligatoria antes de ejecutar `git reset --hard`.
    const discard = document.getElementById('incident-discard');

    /** Reinicia el incidente actual sin borrar el registro de otros incidentes ya superados. */
    function reset() {
        // Obtiene la definición del incidente seleccionado actualmente.
        const active = cases[select.value];
        // Genera una copia limpia del estado inicial del incidente.
        repo = active.init();
        // Muestra objetivo, pista y solución de referencia en sus respectivos contenedores.
        goal.textContent = active.goal;
        // Presenta la pista del incidente seleccionado sin mostrar automáticamente su solución.
        document.getElementById('incident-hint').textContent = active.hint;
        // Prepara la solución específica del incidente en el panel correspondiente.
        document.getElementById('incident-solution').textContent = active.solution;
        // Muestra la instantánea inicial para que el estudiante pueda compararla durante el rescate.
        initialState.textContent = describe(repo);
        // Limpia el campo de comando y el editor de texto de `app.js`.
        text.value = '';
        // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
        document.getElementById('incident-file').value = '';
        // Desmarca la casilla de confirmación destructiva por seguridad.
        discard.checked = false;
        // Renderiza el estado recién inicializado.
        render('Escenario listo. Observa la evidencia inicial.');
    }

    // Cambia el escenario activo cada vez que el estudiante elige otro incidente.
    select.addEventListener('change', reset);
    // Permite reiniciar manualmente el incidente actual mediante su botón.
    document.getElementById('incident-reset').addEventListener('click', reset);
    // Simula la edición manual de `app.js` en el disco del árbol de trabajo.
    document.getElementById('incident-edit').addEventListener('click', () => {
        // Aplica el texto del campo `#incident-file` sobre `app.js` en disco.
        repo = git.edit(repo, 'app.js', document.getElementById('incident-file').value);
        // Refresca los paneles indicando que el cambio quedó en el árbol de trabajo.
        render('app.js editado en el árbol de trabajo.');
    });
    // Procesa el envío de comandos Git escritos en el formulario de rescate.
    document.getElementById('incident-form').addEventListener('submit', event => {
        // Evita la recarga de la página al enviar el formulario.
        event.preventDefault();
        // Toma el texto tal como lo escribió el usuario.
        const command = text.value;
        // El simulador admite espacios entre tokens; exige confirmación explícita antes de `reset --hard`.
        if (/^(?:git\s+)?reset\s+--hard(?:\s|$)/.test(command.trim()) && !discard.checked) {
            // Solicita confirmación explícita antes de simular la pérdida de cambios rastreados.
            feedback.textContent = 'Confirma que aceptas descartar los cambios rastreados del escenario.';
            // Termina esta ruta porque la condición previa impide continuar.
            return;
        }
        // Ejecuta el comando sobre el estado actual del repositorio simulado.
        const result = git.execute(repo, command);
        // Actualiza la referencia de estado (permanece sin cambios si el comando falló).
        repo = result.state;
        // Limpia el campo de texto y reinicia la casilla de confirmación.
        text.value = '';
        // Retira la autorización de descarte tras utilizarla, evitando reutilizarla en otra operación.
        discard.checked = false;
        // Vuelve a pintar el estado y comprueba si se alcanzó la meta del incidente.
        render(result.message);
    });
    // Inicializa el primer incidente al cargar la página.
    reset();
})(globalThis);
