/**
 * Propósito: Simulador interactivo de rescate en terminal para el ejercicio 11 (`stash`, `reset` + `reflog` y `revert`).
 * Responsabilidades: Construir los 3 incidentes reproducibles sobre `window.CursoGit`, ejecutar comandos
 * reales del simulador, evaluar las condiciones de éxito por escenario y persistir logros en `localStorage`.
 * Dependencias: `window.CursoGit` (`../../../Recursos/JS/git-simulator.js`), DOM `#rescue-*` y `localStorage`.
 */
(() => {
    // Referencia al motor de simulación Git y elementos del DOM
    const model = window.CursoGit;
    const select = document.getElementById('rescue-case');
    const command = document.getElementById('rescue-command');
    const feedback = document.getElementById('rescue-feedback');
    const goal = document.getElementById('rescue-goal');
    const output = document.getElementById('rescue-state');

    // Objetivos esperados para cada incidente de rescate
    const goals = {
        stash: 'Recupera app.js y notas.txt conservando una copia del borrador en stash.',
        reset: 'Crea la rama rescate apuntando al commit c002 que pedimos recuperar.',
        revert: 'Revierte el cambio de c002 manteniendo c002 en el historial.'
    };

    // Estado del repositorio simulado y bandera de uso de stash
    let state;
    let savedOnce;

    // Ejecuta un comando en el modelo y retorna su mensaje de salida
    const execute = cmd => {
        const result = model.execute(state, cmd);
        state = result.state;
        return result.message;
    };

    // Renderiza el estado actual y evalúa si se cumplió la condición de éxito
    function render(message) {
        const history = model.history(state);
        const complete = {
            stash: savedOnce && state.stashes.length > 0
                && state.disk['app.js'] === 'borrador' && state.disk['notas.txt'] === 'pendiente',
            reset: state.branches.rescate === 'c002',
            revert: history[0]?.message === 'Revert cambio' && history[1]?.id === 'c002'
                && state.disk['app.js'] === 'const version = 1;'
        }[select.value];

        output.textContent = [
            'HEAD: ' + model.head(state), 'Índice: ' + Object.keys(state.index).join(', '),
            'Disco: ' + Object.keys(state.disk).join(', '), 'Estado: ' + (model.status(state).join(', ') || 'limpio'),
            'Stash: ' + state.stashes.length, 'Historial: ' + history.map(c => c.id + ' ' + c.message).join(' → ')
        ].join('\n');

        feedback.textContent = message + (complete ? ' · Objetivo verificado.' : '');
        if (complete) {
            try { localStorage.setItem('curso_git_rescate_v1_' + select.value, 'completado'); } catch {}
        }
    }

    // Inicializa el incidente seleccionado con un estado reproducible
    function reset() {
        state = model.initial();
        savedOnce = false;
        ['git init', 'git add .', 'git commit -m "base"'].forEach(execute);
        if (select.value === 'stash') {
            state = model.edit(model.edit(state, 'app.js', 'borrador'), 'notas.txt', 'pendiente');
        } else {
            state = model.edit(state, 'app.js', 'cambio problemático');
            ['git add app.js', 'git commit -m "cambio"'].forEach(execute);
            if (select.value === 'reset') execute('git reset --hard HEAD~1');
        }
        goal.textContent = goals[select.value];
        try {
            if (localStorage.getItem('curso_git_rescate_v1_' + select.value) === 'completado') {
                goal.textContent += ' Ya verificaste este objetivo antes.';
            }
        } catch {}
        command.value = '';
        render('Incidente preparado.');
    }

    // Registra cambio de incidente, reinicio y envío de comandos
    select.addEventListener('change', reset);
    document.getElementById('rescue-reset').addEventListener('click', reset);
    document.getElementById('rescue-form').addEventListener('submit', event => {
        event.preventDefault();
        const result = execute(command.value);
        savedOnce ||= state.stashes.length > 0;
        command.value = '';
        render(result);
    });
    reset();
})();
