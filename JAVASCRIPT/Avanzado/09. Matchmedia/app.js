/**
 * M42 · Monitor de consultas de medios. Usa MediaQueryList del navegador real
 * y un modelo independiente de anchos enteros de ejemplo. Depende del HTML
 * del laboratorio; la navegación y el tema pertenecen a la plantilla global.
 */
(function () {
    'use strict';

    // Las tres categorías cubren todos los anchos, incluidos los fraccionarios.
    const rules = [
        ['Mobile', '(width < 600px)', width => width < 600],
        ['Tablet', '(600px <= width < 1024px)', width => width >= 600 && width < 1024],
        ['Desktop', '(width >= 1024px)', width => width >= 1024],
        ['Dark', '(prefers-color-scheme: dark)', null],
        ['Landscape', '(orientation: landscape)', null],
        ['Pointer', '(pointer: fine)', null]
    ];

    function init() {
        // La función de consulta conserva las referencias por ID de la vista.
        const by = id => document.getElementById(id);
        if (!by('mqViewportMeter')) return; // No instalar sensores en otro documento.
        const terminal = by('mqLogTerminal');
        const mode = by('mqModeStatus');
        let modelWidth = null; // null identifica el sensor real, no un ancho cero.

        // Cada consulta posee su propia lectura nativa y dos contadores separados.
        const queries = rules.map(([key, rule, model]) => ({
            key, rule, model, mql: window.matchMedia(rule), nativeCount: 0, modelCount: 0
        }));

        function log(message) {
            // Construimos nodos de texto; el nombre de una consulta nunca se interpreta como HTML.
            const line = document.createElement('div');
            line.className = 'mq-log-line';
            const stamp = document.createElement('span');
            stamp.className = 'mq-log-time';
            stamp.textContent = '[' + new Date().toLocaleTimeString('es-CO') + ']';
            const body = document.createElement('span');
            body.textContent = message;
            line.append(stamp, body);
            terminal.append(line);
            // Acotamos el historial para que una sesión larga no acumule nodos indefinidamente.
            while (terminal.childElementCount > 100) terminal.firstElementChild.remove();
            terminal.scrollTop = terminal.scrollHeight;
        }

        function render() {
            // Solo las tres consultas de ancho usan el modelo; preferencias y orientación son reales.
            for (const item of queries) {
                const simulated = modelWidth !== null && item.model !== null;
                const matches = simulated ? item.model(modelWidth) : item.mql.matches;
                const badge = by('badgeMq' + item.key);
                by('cardMq' + item.key).classList.toggle('active', matches);
                badge.className = 'mq-badge-match ' + (matches ? 'is-true' : 'is-false');
                badge.textContent = (simulated ? 'modelo: ' : 'matches: ') + matches;
                by('countMq' + item.key).textContent = simulated
                    ? item.modelCount + ' cambios modelo · ' + item.nativeCount + ' reales'
                    : item.nativeCount + ' eventos reales';
            }

            // La barra representa el ancho seleccionado, mientras la altura se etiqueta siempre real.
            const width = modelWidth ?? window.innerWidth;
            by('mqResWidth').textContent = width;
            by('mqResHeight').textContent = window.innerHeight;
            by('mqViewportBarFill').style.width = Math.min(100, width / 1600 * 100) + '%';
            const device = by('mqDeviceLabel');
            // En modo real, la consulta CSS es la fuente de verdad para clasificar el viewport.
            const mobile = modelWidth === null ? queries[0].mql.matches : width < 600;
            const tablet = modelWidth === null ? queries[1].mql.matches : width >= 600 && width < 1024;
            device.textContent = mobile ? 'Móvil por ancho' : tablet ? 'Tablet por ancho' : 'Escritorio por ancho';
            device.className = 'badge ' + (mobile ? 'badge-purple' : tablet ? 'badge-cyan' : 'badge-emerald');
        }

        function setMode(width) {
            // La entrada a simulación compara el ejemplo con la lectura real actual.
            // Los clics posteriores solo incrementan si cambia el booleano del modelo.
            if (width !== null) {
                for (const item of queries.filter(q => q.model)) {
                    const previous = modelWidth === null ? item.mql.matches : item.model(modelWidth);
                    if (previous !== item.model(width)) item.modelCount++;
                }
            }
            modelWidth = width;
            mode.textContent = width === null
                ? 'Modo real: coincidencias del navegador.'
                : 'Modelo de ancho: ' + width + ' px; altura, preferencias y orientación reales.';
            for (const [id, target] of [['btnSimMobile',375],['btnSimTablet',768],['btnSimDesktop',1200],['btnSimReal',null]]) {
                by(id).setAttribute('aria-pressed', String(width === target));
            }
            render(); // No disparamos resize ni change artificiales en la página.
            log(width === null ? 'Medición real restaurada; no se generó un evento de ancho.'
                : '[Modelo] ancho ' + width + ' px; se cuentan únicamente transiciones booleanas.');
        }

        for (const item of queries) {
            // El navegador avisa cuando cambia el resultado; no es una notificación por píxel.
            item.mql.addEventListener('change', event => {
                item.nativeCount++;
                log('[Real] ' + item.rule + ': ' + event.matches);
                render(); // El evento real no reemplaza el ancho elegido en el modelo.
            });
        }
        // El medidor de dimensiones sí necesita resize, pero no suma eventos de media query.
        window.addEventListener('resize', render);
        for (const [id, width] of [['btnSimMobile',375],['btnSimTablet',768],['btnSimDesktop',1200],['btnSimReal',null]]) {
            by(id).addEventListener('click', () => setMode(width));
        }
        by('btnClearMqLogs').addEventListener('click', () => {
            terminal.replaceChildren(); // Limpiar el historial no cambia los contadores.
            log('Terminal limpiado; contadores conservados.');
        });
        setMode(null); // Presenta .matches desde el inicio, antes del primer evento.
    }

    // Los scripts defer normalmente encuentran el DOM listo; admite también inclusión temprana.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
    else init();
})();
