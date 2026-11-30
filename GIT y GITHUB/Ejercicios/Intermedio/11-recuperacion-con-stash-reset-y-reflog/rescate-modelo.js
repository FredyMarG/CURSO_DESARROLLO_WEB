/**
 * Propósito: Simulador interactivo de rescate en terminal para el ejercicio 12 (`stash`, `reset` + `reflog` y `revert`).
 * Responsabilidades: Construir los 3 incidentes reproducibles sobre `window.CursoGit`, ejecutar comandos
 * reales del simulador, evaluar las condiciones de éxito por escenario y persistir logros en `localStorage`.
 * Dependencias: `window.CursoGit` (`../../../Recursos/JS/git-simulator.js`), DOM `#rescue-*` y `localStorage`.
 */
(() => {
    // Referencia al motor de simulación Git y elementos del DOM
    const model = window.CursoGit;
    // Lee el incidente elegido para preparar el repositorio y evaluar su objetivo particular.
    const select = document.getElementById('rescue-case');
    // Identifica el campo donde se escribe la orden que procesará el motor Git simulado.
    const command = document.getElementById('rescue-command');
    // Localiza la región que comunica el resultado de la orden y el cumplimiento del objetivo.
    const feedback = document.getElementById('rescue-feedback');
    // Localiza el texto que explica qué debe recuperar el estudiante en el incidente activo.
    const goal = document.getElementById('rescue-goal');
    // Localiza el bloque que muestra HEAD, índice, disco, stash e historial del modelo.
    const output = document.getElementById('rescue-state');

    // Objetivos esperados para cada incidente de rescate
    const goals = {
        stash: 'Recupera app.js y notas.txt conservando una copia del borrador en stash.',
        reset: 'Crea la rama rescate apuntando al commit c002 que pedimos recuperar.',
        revert: 'Revierte el cambio de c002 manteniendo c002 en el historial.'
    };

    // Estado del repositorio simulado y bandera de uso de stash
    let state;
    // Guarda el estado de si el estudiante llegó a preservar el trabajo antes de ejecutar una recuperación.
    let savedOnce;

    /** Ejecuta un comando en el modelo, actualiza el estado en memoria y retorna su mensaje de salida. */
    const execute = cmd => {
        // El motor recibe el estado y el comando, y devuelve una transición sin invocar procesos del sistema.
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
        // Construye un mapa de condiciones booleanas y selecciona la del incidente con la clave select.value.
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
        // Guarda el logro únicamente cuando el estado cumple la condición concreta del incidente.
        if (complete) {
            // Escribe el logro bajo una clave por incidente; si el almacenamiento falla, la comprobación sigue siendo visible.
            try { localStorage.setItem('curso_git_rescate_v1_' + select.value, 'completado'); } catch {}
        }
    }

    /** Inicializa el incidente seleccionado con un estado inicial reproducible. */
    function reset() {
        // Parte de un repositorio limpio y crea el commit base `c001`.
        state = model.initial();
        // Reinicia la evidencia de haber guardado el borrador; un intento anterior no acredita el nuevo.
        savedOnce = false;
        // Ejecuta las tres órdenes en el orden del array para preparar el commit inicial del modelo.
        ['git init', 'git add .', 'git commit -m "base"'].forEach(execute);
        // Prepara un borrador sin confirmar para practicar stash; los otros casos requieren un commit problemático.
        if (select.value === 'stash') {
            // Para el caso stash, deja cambios sin confirmar en `app.js` y un archivo nuevo `notas.txt`.
            state = model.edit(model.edit(state, 'app.js', 'borrador'), 'notas.txt', 'pendiente');
        } else {
            // Para `reset` y `revert`, crea un segundo commit `c002` con `cambio problemático`.
            state = model.edit(state, 'app.js', 'cambio problemático');
            // Prepara el archivo antes de confirmar el segundo snapshot; el commit conserva solo lo que está en el índice.
            ['git add app.js', 'git commit -m "cambio"'].forEach(execute);
            // En `reset`, retrocede `HEAD~1` con `--hard` para que el estudiante rescate `c002` usando `reflog`.
            if (select.value === 'reset') execute('git reset --hard HEAD~1');
        }
        // Muestra la meta del incidente actual y recuerda si ya se completó antes.
        goal.textContent = goals[select.value];
        // Consulta el logro anterior sin impedir la práctica si el navegador restringe el almacenamiento.
        try {
            // Añade la nota histórica solo si el incidente seleccionado ya fue verificado.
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
    // Recrea el incidente elegido sin conservar cambios parciales del intento actual.
    document.getElementById('rescue-reset').addEventListener('click', reset);
    // Intercepta el envío del formulario para procesar la orden dentro de la simulación.
    document.getElementById('rescue-form').addEventListener('submit', event => {
        // Evita la recarga de la página al enviar el formulario.
        event.preventDefault();
        // Ejecuta el comando ingresado y registra si en algún momento se usó `stash`.
        const result = execute(command.value);
        // ||= conserva true tras el primer stash; no exige que la pila permanezca intacta durante todos los pasos.
        savedOnce ||= state.stashes.length > 0;
        // Vacía el input para la siguiente orden; el estado resultante permanece en memoria.
        command.value = '';
        // Vuelve a calcular el criterio de éxito desde el estado resultante, no desde el texto del comando.
        render(result);
    });
    // Prepara el primer incidente al cargar el script.
    reset();
})();
