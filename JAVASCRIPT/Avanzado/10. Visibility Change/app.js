/**
 * M43 · Laboratorio de Page Visibility. Separa sensor real y modelo manual.
 * Mide intervalos transcurridos con performance.now, sin contar ticks como
 * segundos. El reproductor es un estado didáctico, no un video real.
 */
(function () {
    'use strict';

    function init() {
        const by = id => document.getElementById(id); // Vincula la vista del laboratorio.
        if (!by('vcStatusBanner')) return;
        const terminal = by('vcLogTerminal');
        const lab = by('vcStatusBanner').closest('.slide');
        // El motor común puede mostrar toda la guía o solo una diapositiva.
        const labShown = () => !lab || lab.classList.contains('active') || document.body?.classList.contains('mode-guide');
        const setText = (id, value) => { if (by(id).textContent !== value) by(id).textContent = value; };
        // El documento puede estar oculto al abrirlo en otra pestaña.
        const actualState = () => document.hidden ? 'hidden' : 'visible';
        let mode = 'real';
        let state = actualState();
        let previous = performance.now(); // Instante inicial de la medición monotónica.
        let totals = {visible:0, hidden:0}; // Duración en milisegundos por estado.
        let switches = 0;
        let wantsPlay = true; // Intención manual; una pausa automática no la modifica.
        let timer = null; // Identificador del único intervalo de refresco, si existe.
        let pageActive = true;

        function log(message) {
            const row = document.createElement('div');
            row.className = 'vc-log-line';
            const stamp = document.createElement('span');
            stamp.className = 'vc-log-time';
            stamp.textContent = '[' + new Date().toLocaleTimeString('es-CO') + ']';
            const text = document.createElement('span');
            text.textContent = message; // No se analiza marcado procedente del registro.
            row.append(stamp,text);
            terminal.append(row);
            while (terminal.childElementCount > 100) terminal.firstElementChild.remove();
            terminal.scrollTop = terminal.scrollHeight;
        }

        function accrue() {
            // Una transición o un refresco acredita el lapso al estado anterior.
            const now = performance.now();
            if (pageActive) totals[state] += Math.max(0, now - previous);
            previous = now;
        }

        function metrics() {
            // Redondeo solo al mostrar: los milisegundos fraccionarios no se pierden.
            by('vcActiveSeconds').textContent = Math.floor(totals.visible / 1000) + 's';
            by('vcHiddenSeconds').textContent = Math.floor(totals.hidden / 1000) + 's';
            by('vcSwitchCount').textContent = String(switches);
        }

        function render() {
            const visible = state === 'visible';
            const simulated = mode === 'modelo';
            by('vcStatusBanner').className = 'vc-status-banner ' + (visible ? 'is-visible' : 'is-hidden');
            setText('vcStateText', simulated ? 'Modelo: ' + state : 'document.visibilityState: ' + state);
            by('vcHiddenBadge').textContent = (simulated ? 'Oculto en modelo: ' : 'document.hidden: ') + !visible;
            by('vcHiddenBadge').className = 'badge ' + (visible ? 'badge-emerald' : 'badge-purple');
            by('vcModeStatus').textContent = simulated
                ? 'Simulación manual. Sensor real: ' + actualState() + '.'
                : 'Sensor real. Los tiempos no miden atención ni lectura.';
            by('btnSimReal').setAttribute('aria-pressed', String(!simulated));
            const button = by('btnTogglePlayer');
            // La intención puede cancelarse aun oculto, sin iniciar una reproducción invisible.
            button.textContent = wantsPlay ? 'Pausar manualmente' : 'Solicitar reproducción';
            setText('vcPlayerTitle', !wantsPlay ? 'Reproductor: pausa manual'
                : visible ? 'Reproductor: reproduciendo (modelo)' : 'Reproductor: pausa automática');
            by('vcPlayerSub').textContent = !wantsPlay ? 'No se reanudará sin solicitud manual.'
                : visible ? 'Se pausará si el estado pasa a oculto.'
                : 'Se reanudará en el modelo al volver a visible, si no cancelas la solicitud.';
            metrics();
        }

        function transition(next) {
            accrue(); // Cierra el tramo antes de cambiar de categoría.
            if (state !== next) {
                switches++;
                state = next;
                log('[' + mode + '] transición a ' + state);
            }
            render(); // Un clic repetido no representa otra transición.
        }

        function switchMode(nextMode, nextState) {
            if (mode !== nextMode) {
                // Reiniciar al cambiar de fuente evita sumar tiempos observados y simulados.
                mode = nextMode;
                state = actualState();
                totals = {visible:0, hidden:0};
                switches = 0;
                previous = performance.now();
                log('Cambio de modo: ' + mode + '; métricas reiniciadas.');
            }
            transition(nextState);
        }

        function syncTimer() {
            // No se ejecuta el refresco en una pestaña realmente oculta.
            if (!pageActive || document.hidden || !labShown()) {
                if (timer !== null) clearInterval(timer);
                timer = null;
            } else if (timer === null) {
                accrue(); metrics(); // Ponte al día al entrar, aunque el visor estuviera cerrado.
                timer = setInterval(() => { accrue(); metrics(); }, 1000);
            }
        }

        document.addEventListener('visibilitychange', () => {
            // No se mezcla un evento del navegador con el escenario elegido manualmente.
            if (mode === 'real') transition(actualState());
            else { accrue(); render(); }
            syncTimer();
        });
        by('btnSimHide').addEventListener('click', () => switchMode('modelo','hidden'));
        by('btnSimShow').addEventListener('click', () => switchMode('modelo','visible'));
        by('btnSimReal').addEventListener('click', () => switchMode('real',actualState()));
        by('btnTogglePlayer').addEventListener('click', () => {
            wantsPlay = !wantsPlay;
            log(wantsPlay ? 'Solicitud manual de reproducción.' : 'Pausa solicitada manualmente.');
            render();
        });
        by('btnClearVcLogs').addEventListener('click', () => terminal.replaceChildren());
        window.addEventListener('pagehide', () => {
            // Cierra el tramo y cancela el refresco incluso si la página entra en bfcache.
            accrue();
            pageActive = false;
            syncTimer();
        });
        window.addEventListener('pageshow', () => {
            if (!pageActive) previous = performance.now(); // No atribuye la ausencia a lectura.
            pageActive = true;
            if (mode === 'real') transition(actualState());
            else render();
            syncTimer();
        });
        // Al salir de la lámina, detenemos solo el refresco; el sensor sigue midiendo tramos.
        if (lab && typeof MutationObserver === 'function') {
            const observer = new MutationObserver(syncTimer);
            observer.observe(lab, {attributes:true, attributeFilter:['class']});
            if (document.body) observer.observe(document.body, {attributes:true, attributeFilter:['class']});
        }
        render(); // Sin esperar a un primer cambio de visibilidad.
        syncTimer();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
    else init();
})();
