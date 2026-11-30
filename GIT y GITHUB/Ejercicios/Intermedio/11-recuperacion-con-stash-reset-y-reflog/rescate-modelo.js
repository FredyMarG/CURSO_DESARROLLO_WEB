/**
 * Propósito: Simulador interactivo de rescate en terminal para el ejercicio 11 (`stash`, `reset` + `reflog` y `revert`).
 * Responsabilidades: Construir los 3 incidentes reproducibles sobre `window.CursoGit`, ejecutar comandos
 * reales del simulador, evaluar las condiciones de éxito por escenario y persistir logros en `localStorage`.
 * Dependencias: `window.CursoGit` (`../../../Recursos/JS/git-simulator.js`), DOM `#rescue-*` y `localStorage`.
 */
(() => {
    // Referencia al motor de simulación Git y elementos del DOM
    const model = window.CursoGit;
    // Conecta select con el control rescue-case para leer o actualizar la vista.
    const select = document.getElementById('rescue-case');
    // Conecta command con el control rescue-command para leer o actualizar la vista.
    const command = document.getElementById('rescue-command');
    // Conecta feedback con el control rescue-feedback para leer o actualizar la vista.
    const feedback = document.getElementById('rescue-feedback');
    // Conecta goal con el control rescue-goal para leer o actualizar la vista.
    const goal = document.getElementById('rescue-goal');
    // Conecta output con el control rescue-state para leer o actualizar la vista.
    const output = document.getElementById('rescue-state');

    // Objetivos esperados para cada incidente de rescate
    const goals = {
        stash: 'Recupera app.js y notas.txt conservando una copia del borrador en stash.',
        reset: 'Crea la rama rescate apuntando al commit c002 que pedimos recuperar.',
        revert: 'Revierte el cambio de c002 manteniendo c002 en el historial.'
    };

    // Estado del repositorio simulado y bandera de uso de stash
    let state;
    // Calcula savedOnce a partir del estado disponible para reutilizar el resultado del ejercicio de recuperación.
    let savedOnce;

    /** Ejecuta un comando en el modelo, actualiza el estado en memoria y retorna su mensaje de salida. */
    const execute = cmd => {
        // Aplica la transición simulada sobre el estado actual.
        const result = model.execute(state, cmd);
        // Actualiza la referencia de estado (conserva el anterior si el comando falló).
        state = result.state;
        // Devuelve el mensaje informativo para el panel de retroalimentación.
        return result.message;
    };

    /** Renderiza el estado actual del repositorio y evalúa si se cumplió la condición de éxito del caso activo. */
    function render(message) {
        // Obtiene la lista ordenada de commits alcanzables desde HEAD.
        const history = model.history(state);
        // Evalúa la condición de éxito específica según el incidente seleccionado (`stash`, `reset` o `revert`).
        const complete = {
            stash: savedOnce && state.stashes.length > 0
                && state.disk['app.js'] === 'borrador' && state.disk['notas.txt'] === 'pendiente',
            reset: state.branches.rescate === 'c002',
            revert: history[0]?.message === 'Revert cambio' && history[1]?.id === 'c002'
                && state.disk['app.js'] === 'const version = 1;'
        }[select.value];

        // Proyecta HEAD, índice, disco, estado corto, stashes e historial en el bloque `<pre>`.
        output.textContent = [
            'HEAD: ' + model.head(state), 'Índice: ' + Object.keys(state.index).join(', '),
            'Disco: ' + Object.keys(state.disk).join(', '), 'Estado: ' + (model.status(state).join(', ') || 'limpio'),
            'Stash: ' + state.stashes.length, 'Historial: ' + history.map(c => c.id + ' ' + c.message).join(' → ')
        ].join('\n');

        // Añade la confirmación visual si se verificó el objetivo.
        feedback.textContent = message + (complete ? ' · Objetivo verificado.' : '');
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de recuperación.
        if (complete) {
            // Persiste el logro de este incidente en localStorage tolerando almacenamiento restringido.
            try { localStorage.setItem('curso_git_rescate_v1_' + select.value, 'completado'); } catch {}
        }
    }

    /** Inicializa el incidente seleccionado con un estado inicial reproducible. */
    function reset() {
        // Parte de un repositorio limpio y crea el commit base `c001`.
        state = model.initial();
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de recuperación.
        savedOnce = false;
        ['git init', 'git add .', 'git commit -m "base"'].forEach(execute);
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de recuperación.
        if (select.value === 'stash') {
            // Para el caso stash, deja cambios sin confirmar en `app.js` y un archivo nuevo `notas.txt`.
            state = model.edit(model.edit(state, 'app.js', 'borrador'), 'notas.txt', 'pendiente');
        } else {
            // Para `reset` y `revert`, crea un segundo commit `c002` con `cambio problemático`.
            state = model.edit(state, 'app.js', 'cambio problemático');
            ['git add app.js', 'git commit -m "cambio"'].forEach(execute);
            // En `reset`, retrocede `HEAD~1` con `--hard` para que el estudiante rescate `c002` usando `reflog`.
            if (select.value === 'reset') execute('git reset --hard HEAD~1');
        }
        // Muestra la meta del incidente actual y recuerda si ya se completó antes.
        goal.textContent = goals[select.value];
        // Protege el recorrido de operaciones del navegador que pueden fallar por permisos o disponibilidad.
        try {
            // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de recuperación.
            if (localStorage.getItem('curso_git_rescate_v1_' + select.value) === 'completado') {
                goal.textContent += ' Ya verificaste este objetivo antes.';
            }
        } catch {}
        // Limpia el campo de comando y pinta el estado inicial.
        command.value = '';
        render('Incidente preparado.');
    }

    // Registra cambio de incidente, botón de reinicio y envío del formulario de comandos.
    select.addEventListener('change', reset);
    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
    document.getElementById('rescue-reset').addEventListener('click', reset);
    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
    document.getElementById('rescue-form').addEventListener('submit', event => {
        // Evita la recarga de la página al enviar el formulario.
        event.preventDefault();
        // Ejecuta el comando ingresado y registra si en algún momento se usó `stash`.
        const result = execute(command.value);
        savedOnce ||= state.stashes.length > 0;
        // Limpia la entrada y actualiza la vista.
        command.value = '';
        render(result);
    });
    // Prepara el primer incidente al cargar el script.
    reset();
})();
