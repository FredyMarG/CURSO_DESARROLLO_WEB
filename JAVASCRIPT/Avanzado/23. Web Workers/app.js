/**
 * Laboratorio M55: un Worker dedicado por cálculo, con cancelación y limpieza.
 * El motor común conserva navegación, progreso y presentación.
 */
(function () {
    'use strict';

    function init() {
        // Recuperamos los controles del laboratorio; la navegación sigue siendo global.
        const by = id => document.getElementById(id);
        const start = by('btnStartWorker');
        const cancel = by('btnTerminateWorker');
        const input = by('wwIterations');
        const test = by('btnTestUiFluency');
        const clear = by('btnClearWwLogs');
        const status = by('wwStatusText');
        const badge = by('wwBadgeState');
        const banner = by('wwStatusBanner');
        const result = by('wwWorkerResult');
        const time = by('wwElapsedTime');
        const logPanel = by('wwLogTerminal');
        let active = null; // Identidad de la ejecución actual; las anteriores se ignoran.
        let clicks = 0; // Solo cuenta interacciones explícitas con el botón de prueba.

        // Tratamos mensajes y errores como texto, nunca como HTML interpretado.
        function log(message) {
            const row = document.createElement('div');
            row.className = 'ww-log-line';
            const stamp = document.createElement('span');
            stamp.className = 'ww-log-time';
            stamp.textContent = '[' + new Date().toLocaleTimeString('es-CO') + '] ';
            const detail = document.createElement('span');
            detail.textContent = message;
            row.append(stamp, detail);
            logPanel.append(row);
            // Acotamos memoria y tamaño del registro sin afectar el estado del cálculo.
            while (logPanel.children.length > 40) logPanel.firstElementChild.remove();
            logPanel.scrollTop = logPanel.scrollHeight;
        }

        // Actualizamos el texto anunciado, no solo el color del estado.
        function render(state, message, value, elapsed) {
            const labels = { idle: 'Listo', running: 'Ejecutando', done: 'Completado', error: 'Error', cancel: 'Cancelado' };
            banner.className = 'ww-status-banner is-' + state;
            status.textContent = message;
            badge.textContent = labels[state];
            result.textContent = value;
            time.textContent = elapsed;
        }

        // Invalida primero la identidad para que ninguna respuesta tardía cambie la UI.
        function cleanup(run, restoreFocus = true) {
            if (active !== run) return;
            active = null;
            clearTimeout(run.timer);
            if (run.worker) {
                // Desconectamos los receptores y detenemos una tarea que ya no necesitamos.
                run.worker.onmessage = run.worker.onerror = run.worker.onmessageerror = null;
                run.worker.terminate();
            }
            // Revocamos incluso si el constructor falló después de crear la URL temporal.
            if (run.url) URL.revokeObjectURL(run.url);
            const returnFocus = restoreFocus && document.activeElement === cancel;
            start.disabled = false;
            cancel.disabled = true;
            input.disabled = false;
            if (returnFocus) start.focus();
        }

        // Toda salida de una ejecución usa el mismo camino de liberación.
        function finish(run, state, message, value) {
            if (active !== run) return;
            const elapsed = Math.round(performance.now() - run.started) + ' ms';
            cleanup(run);
            render(state, message, value, elapsed);
            log(message);
        }

        start.addEventListener('click', () => {
            if (active) return; // Impide calcular dos veces con el mismo controlador.
            const n = input.valueAsNumber;
            if (!Number.isSafeInteger(n) || n < 0 || n > 10_000_000) {
                render('error', 'Usa un entero entre 0 y 10000000.', 'Sin resultado', '—');
                input.focus();
                return;
            }
            const run = { worker: null, url: null, timer: null, started: performance.now() };
            active = run;
            try {
                // En HTTP(S) el navegador carga el archivo real del mismo origen.
                if (typeof window.Worker !== 'function') throw new Error('Worker no disponible');
                let source = 'worker.js';
                let mode = 'archivo del mismo origen';
                if (window.location.protocol === 'file:') {
                    // El Blob usa exactamente la función local conocida, sin aceptar código externo.
                    const code = calcularSumaMensaje.toString() + '\nself.onmessage = e => self.postMessage(calcularSumaMensaje(e.data));';
                    run.url = URL.createObjectURL(new Blob([code], { type: 'application/javascript' }));
                    source = run.url;
                    mode = 'Blob local';
                }
                const worker = new window.Worker(source, { name: 'worker-calculo-intensivo' });
                run.worker = worker;
                // Registramos todos los receptores antes de enviar los datos.
                worker.onmessage = event => {
                    const data = event.data;
                    if (data?.ok !== true || data.iteraciones !== n || !Number.isSafeInteger(data.suma)) {
                        finish(run, 'error', 'Respuesta inválida del Worker.', 'Sin resultado');
                        return;
                    }
                    finish(run, 'done', 'Cálculo completado (' + mode + ').', String(data.suma));
                };
                worker.onerror = event => {
                    event.preventDefault(); // El mensaje se informa explícitamente en el laboratorio.
                    finish(run, 'error', 'Error en Worker: ' + (event.message || 'no pudo ejecutarse'), 'Sin resultado');
                };
                worker.onmessageerror = () => finish(run, 'error', 'No se pudo deserializar la respuesta.', 'Sin resultado');
                // La espera incluye arranque y transferencia; no es un benchmark de CPU.
                run.timer = setTimeout(() => finish(run, 'error', 'Tiempo de espera agotado.', 'Sin resultado'), 30000);
                const moveFocus = document.activeElement === start;
                cancel.disabled = false;
                if (moveFocus) cancel.focus();
                start.disabled = true;
                input.disabled = true;
                render('running', 'Calculando ' + n + ' iteraciones (' + mode + ')…', 'Calculando…', '…');
                log('postMessage: ' + n + ' iteraciones.');
                worker.postMessage({ iteraciones: n });
            } catch (error) {
                // Constructor, Blob, seguridad o envío pueden fallar de forma síncrona.
                finish(run, 'error', 'No se pudo iniciar: ' + error.message, 'Sin resultado');
            }
        });

        cancel.addEventListener('click', () => {
            if (active) finish(active, 'cancel', 'Cálculo cancelado con terminate().', 'Abortado');
        });
        test.addEventListener('click', () => {
            clicks++;
            by('wwUiClicks').textContent = String(clicks);
        });
        clear.addEventListener('click', () => {
            logPanel.replaceChildren();
            log('Registro limpiado.');
        });
        // No dejamos trabajo pendiente al abandonar ni una UI congelada al regresar.
        window.addEventListener('pagehide', () => {
            if (active) {
                cleanup(active, false);
                render('idle', 'En espera (cálculo anterior descartado).', '—', '—');
            }
        });
    }

    // Los scripts defer se ejecutan después de construir el documento.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
