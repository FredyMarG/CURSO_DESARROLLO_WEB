/**
 * Laboratorio M56: operaciones explícitas sobre un almacén propio y modelo separado.
 * Usa las funciones de main.js; navegación y progreso permanecen en el motor común.
 */
(function () {
    'use strict';

    function init() {
        // Vinculamos la presentación ya construida por el motor compartido.
        const by = id => document.getElementById(id);
        const mode = by('caModeSelect');
        const badge = by('caModeBadge');
        const status = by('caLabStatus');
        const count = by('caCount');
        const entries = by('caEntriesList');
        const terminal = by('caLogTerminal');
        const banner = by('caStatusBanner');
        const ids = ['btnCaPut', 'btnCaMatch', 'btnCaKeys', 'btnCaDeleteOne', 'btnCaDeleteAll'];
        const buttons = ids.map(by);
        // No accedemos al getter de CacheStorage hasta una interacción explícita.
        const nativeAvailable = window.isSecureContext && /^https?:$/.test(window.location.protocol) && 'caches' in window;
        const model = crearAlmacenM56(crearModeloCacheM56(), 'https://m56.invalid/leccion/');
        let busy = false; // Impide intercalar escrituras, lecturas y cambios de modo.
        let hits = 0;
        let misses = 0;

        // Las URLs y los errores pueden contener marcado; el registro solo acepta texto.
        function log(message) {
            const row = document.createElement('div');
            row.className = 'ca-log-line';
            const stamp = document.createElement('span');
            stamp.className = 'ca-log-time';
            stamp.textContent = '[' + new Date().toLocaleTimeString('es-CO') + '] ';
            const value = document.createElement('span');
            value.textContent = message;
            row.append(stamp, value);
            terminal.append(row);
            // Acotamos tanto la memoria como el tamaño del registro.
            while (terminal.children.length > 40) terminal.firstElementChild.remove();
            terminal.scrollTop = terminal.scrollHeight;
        }

        function show(message) {
            status.textContent = message; // El anuncio no depende de color ni de la consola.
            log(message);
        }

        function renderList(paths) {
            entries.replaceChildren();
            // null significa no consultado, distinto de una lista vacía verificada.
            count.textContent = paths === null ? '—' : String(paths.length);
            banner.classList.toggle('is-ready', !!paths?.length);
            if (!paths?.length) {
                entries.textContent = paths === null ? 'Sin consultar.' : 'Sin entradas en el almacén de práctica.';
                return;
            }
            for (const path of paths) {
                const chip = document.createElement('span');
                chip.className = 'ca-entry-chip';
                chip.textContent = path; // URL completa, incluidos parámetros y origen.
                entries.append(chip);
            }
        }

        function renderCounters() {
            by('caHits').textContent = String(hits);
            by('caMisses').textContent = String(misses);
        }

        function changeMode() {
            // El modelo vive solo en memoria y nunca se mezcla con el almacén nativo.
            const native = mode.value === 'native';
            badge.textContent = native ? 'CacheStorage real (por consultar)' : 'Modelo en memoria (sin persistencia)';
            hits = misses = 0;
            renderCounters();
            renderList(null);
            show(native ? 'Modo real seleccionado. Pulsa una operación para acceder.' :
                'Modelo seleccionado. No usa CacheStorage ni red.');
        }

        // Ejecuta una operación a la vez y distingue fallo de una ausencia normal.
        async function run(button, operation) {
            if (busy) return;
            busy = true;
            const focused = document.activeElement === button;
            buttons.forEach(control => { control.disabled = true; });
            mode.disabled = true;
            status.textContent = 'Operación en curso…';
            try {
                const native = mode.value === 'native';
                if (native && !nativeAvailable) throw new Error('Contexto no compatible');
                // El getter puede lanzar SecurityError; se captura sin cambiar de modo.
                const lab = native ? crearAlmacenM56(window.caches, window.location.href) : model;
                const message = await operation(lab);
                const paths = await lab.listar(); // Relee el estado observable; no crea caché vacía.
                renderList(paths);
                renderCounters();
                badge.textContent = native ? 'CacheStorage real (consultado)' : 'Modelo en memoria (sin persistencia)';
                show(message);
            } catch (error) {
                // Una escritura de dos recursos puede ser parcial; no inventamos el inventario.
                renderList(null);
                renderCounters();
                if (mode.value === 'native') badge.textContent = 'CacheStorage real (no confirmado)';
                show('Error: ' + error.message + '. El estado no está confirmado; lista de nuevo o elige el modelo.');
            } finally {
                busy = false;
                buttons.forEach(control => { control.disabled = false; });
                mode.disabled = false;
                // Devuelve el foco si el control deshabilitado lo perdió, sin robarlo a otro.
                if (focused && (document.activeElement === document.body || document.activeElement === button)) button.focus();
            }
        }

        const operations = [
            async lab => { await lab.guardar(); return 'put: dos respuestas de ejemplo guardadas.'; },
            async lab => {
                const value = await lab.consultar();
                if (value === undefined) { misses++; return 'MISS: saludo no encontrado.'; }
                hits++;
                return 'HIT: ' + value; // Texto almacenado, no HTML interpretado.
            },
            async () => 'keys: inventario consultado.',
            async lab => await lab.borrarSaludo() ? 'delete: saludo eliminado.' : 'delete: saludo ausente.',
            async lab => await lab.borrarAlmacen() ? 'CacheStorage.delete: almacén eliminado.' : 'CacheStorage.delete: almacén ausente.'
        ];
        buttons.forEach((button, index) => button.addEventListener('click', () => run(button, operations[index])));
        by('btnClearCaLogs').addEventListener('click', () => {
            terminal.replaceChildren();
            log('Registro limpiado. No cambia el almacén.');
        });
        mode.addEventListener('change', changeMode);
        // file:// o API ausente: el modelo es explícito, no una simulación de éxito real.
        mode.querySelector('option[value="native"]').disabled = !nativeAvailable;
        mode.value = nativeAvailable ? 'native' : 'model';
        changeMode();
    }

    // defer garantiza controles disponibles antes de inicializar.
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
