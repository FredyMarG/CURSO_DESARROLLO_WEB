/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: MEMOIZATION (MEMOIZACIÓN)
 * ARCHIVO: app.js
 * CONTROLADOR DEL LABORATORIO DE FIBONACCI (DOM, Map y performance.now)
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto para garantizar rigor en la ejecución de JavaScript
    'use strict'; // Activa el modo estricto de JavaScript

    // Controlador específico del laboratorio; navegación pertenece al motor compartido.
    const MMLabController = {
        // Ejecuta esta operación dentro del flujo interactivo (init() {).
        init() {
            this.cache = new Map();
            this.hits = 0;
            this.misses = 0;

            this.banner = document.getElementById('mmStatusBanner'); // Obtiene referencia al elemento del DOM
            this.statusText = document.getElementById('mmStatusText'); // Obtiene referencia al elemento del DOM
            this.badgeState = document.getElementById('mmBadgeState'); // Obtiene referencia al elemento del DOM

            this.resultEl = document.getElementById('mmResult'); // Obtiene referencia al elemento del DOM
            this.timeEl = document.getElementById('mmTime'); // Obtiene referencia al elemento del DOM
            this.hitsEl = document.getElementById('mmHits'); // Obtiene referencia al elemento del DOM
            this.missesEl = document.getElementById('mmMisses'); // Obtiene referencia al elemento del DOM
            this.cachePillsEl = document.getElementById('mmCachePills'); // Obtiene referencia al elemento del DOM

            this.inputN = document.getElementById('mmInputN'); // Obtiene referencia al elemento del DOM
            this.btnCalcMemo = document.getElementById('btnCalcMemo'); // Obtiene referencia al elemento del DOM
            this.btnCalcNoMemo = document.getElementById('btnCalcNoMemo'); // Obtiene referencia al elemento del DOM
            this.btnClearCache = document.getElementById('btnClearCache'); // Obtiene referencia al elemento del DOM
            this.btnClearLogs = document.getElementById('btnClearMmLogs'); // Obtiene referencia al elemento del DOM
            this.terminal = document.getElementById('mmLogTerminal'); // Obtiene referencia al elemento del DOM

            this.bindControls();
            this.renderCachePills();
        },

        // Fibonacci recursivo tradicional SIN caché O(2^n)
        fibSlow(n) {
            if (n <= 1) return n; // Evalúa condición lógica
            return this.fibSlow(n - 1) + this.fibSlow(n - 2); // Retorna el resultado de la función
        },

        // Fibonacci recursivo CON caché Map O(n)
        fibMemo(n) {
            if (this.cache.has(n)) return this.cache.get(n); // Todos los resultados, incluidos 0 y 1, usan el mismo contrato.
            const res = n <= 1 ? n : this.fibMemo(n - 1) + this.fibMemo(n - 2); // Resuelve una sola vez cada subproblema.
            this.cache.set(n, res);
            return res; // Retorna el resultado de la función
        },

        // Renderiza visualmente las entradas almacenadas actualmente en el Map
        renderCachePills() {
            if (!this.cachePillsEl) return; // Evalúa condición lógica
            if (this.cache.size === 0) { // Evalúa condición lógica
                this.cachePillsEl.textContent = "Caché vacía (0 entradas)…"; // Actualiza contenido en el DOM
                return; // Retorna el resultado de la función
            }

            this.cachePillsEl.replaceChildren(); // Actualiza contenido en el DOM
            // Mostramos hasta las últimas 12 claves para mantener limpio el panel
            const entries = Array.from(this.cache.entries()).slice(-12); // Declara e inicializa variable local
            entries.forEach(([k, v]) => {
                const chip = document.createElement('span'); // Declara e inicializa variable local
                chip.className = 'mm-cache-chip';
                chip.textContent = `fib(${k}) = ${v.toLocaleString('es-ES')}`; // Actualiza contenido en el DOM
                this.cachePillsEl.appendChild(chip);
            });
        },

        // Mantiene el mismo argumento al comparar; nunca ajusta silenciosamente la entrada.
        readInput(max) {
            const text = this.inputN.value.trim(); // Evita convertir vacío en cero.
            const n = Number(text);
            if (!text || !Number.isInteger(n) || n < 0 || n > max) {
                this.inputN.setAttribute('aria-invalid', 'true');
                this.statusText.textContent = 'Escribe un entero de 0 a ' + max + (max === 32 ? ' para la comparación sin caché' : '') + '. No se calculó.';
                return null;
            }
            this.inputN.removeAttribute('aria-invalid');
            return n;
        },
        // Vincula los botones del laboratorio
        bindControls() {
            // Botón para calcular CON memoización
            if (this.btnCalcMemo) { // Evalúa condición lógica
                this.btnCalcMemo.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    const n = this.readInput(42);
                    if (n === null) return;

                    const wasHit = this.cache.has(n); // Declara e inicializa variable local
                    const t0 = performance.now(); // Declara e inicializa variable local
                    const res = this.fibMemo(n); // Declara e inicializa variable local
                    const elapsed = (performance.now() - t0).toFixed(3); // Declara e inicializa variable local

                    if (wasHit) { // Evalúa condición lógica
                        this.hits++;
                        if (this.banner) this.banner.className = 'mm-status-banner is-hit'; // Evalúa condición lógica
                        if (this.statusText) this.statusText.textContent = `fib(${n}) devuelto desde Map en ${elapsed} ms`; // Evalúa condición lógica
                        if (this.badgeState) { // Evalúa condición lógica
                            this.badgeState.textContent = 'CACHE HIT ⚡'; // Actualiza contenido en el DOM
                            this.badgeState.className = 'badge badge-emerald';
                        }
                        this.log(`⚡ [CACHE HIT] fib(${n}) = ${res.toLocaleString('es-ES')} (${elapsed} ms)`);
                    } else {
                        this.misses++;
                        if (this.banner) this.banner.className = 'mm-status-banner is-miss'; // Evalúa condición lógica
                        if (this.statusText) this.statusText.textContent = `fib(${n}) calculado y guardado en Map (${elapsed} ms)`; // Evalúa condición lógica
                        if (this.badgeState) { // Evalúa condición lógica
                            this.badgeState.textContent = 'CACHE MISS 💾'; // Actualiza contenido en el DOM
                            this.badgeState.className = 'badge badge-cyan';
                        }
                        this.log(`💾 [CACHE MISS] fib(${n}) = ${res.toLocaleString('es-ES')} calculado en ${elapsed} ms`);
                    }

                    if (this.resultEl) this.resultEl.textContent = res.toLocaleString('es-ES'); // Evalúa condición lógica
                    if (this.timeEl) this.timeEl.textContent = `${elapsed} ms`; // Evalúa condición lógica
                    if (this.hitsEl) this.hitsEl.textContent = this.hits; // Evalúa condición lógica
                    if (this.missesEl) this.missesEl.textContent = this.misses; // Evalúa condición lógica
                    this.renderCachePills();
                });
            }

            // Botón para calcular SIN memoización (comparativa real de velocidad)
            if (this.btnCalcNoMemo) { // Evalúa condición lógica
                this.btnCalcNoMemo.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    const n = this.readInput(32); // Acota trabajo exponencial en el hilo de interfaz.
                    if (n === null) return;

                    const t0 = performance.now(); // Declara e inicializa variable local
                    const res = this.fibSlow(n); // Declara e inicializa variable local
                    const elapsed = (performance.now() - t0).toFixed(2); // Declara e inicializa variable local

                    if (this.banner) this.banner.className = 'mm-status-banner'; // Evalúa condición lógica
                    if (this.statusText) this.statusText.textContent = `fibSinMemo(${n}) recalculado desde cero`; // Evalúa condición lógica
                    if (this.badgeState) { // Evalúa condición lógica
                        this.badgeState.textContent = 'SIN CACHÉ 🐢'; // Actualiza contenido en el DOM
                        this.badgeState.className = 'badge badge-purple';
                    }
                    if (this.resultEl) this.resultEl.textContent = res.toLocaleString('es-ES'); // Evalúa condición lógica
                    if (this.timeEl) this.timeEl.textContent = `${elapsed} ms`; // Evalúa condición lógica

                    this.log(`🐢 [SIN MEMO] fib(${n}) = ${res.toLocaleString('es-ES')} tardó ${elapsed} ms`);
                });
            }

            // Botón para limpiar la caché del Map
            if (this.btnClearCache) { // Evalúa condición lógica
                this.btnClearCache.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    this.cache.clear();
                    this.hits = 0;
                    this.misses = 0;
                    if (this.hitsEl) this.hitsEl.textContent = '0'; // Evalúa condición lógica
                    if (this.missesEl) this.missesEl.textContent = '0'; // Evalúa condición lógica
                    if (this.resultEl) this.resultEl.textContent = '-'; // Evalúa condición lógica
                    if (this.timeEl) this.timeEl.textContent = '0.00 ms'; // Evalúa condición lógica
                    if (this.banner) this.banner.className = 'mm-status-banner'; // Evalúa condición lógica
                    if (this.statusText) this.statusText.textContent = 'Caché reiniciada'; // Evalúa condición lógica
                    if (this.badgeState) { // Evalúa condición lógica
                        this.badgeState.textContent = 'En espera'; // Actualiza contenido en el DOM
                        this.badgeState.className = 'badge badge-cyan';
                    }
                    this.renderCachePills();
                    this.log('🗑️ Caché Map() vaciada completamente.');
                });
            }

            // Botón para limpiar logs
            if (this.btnClearLogs) { // Evalúa condición lógica
                this.btnClearLogs.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (this.terminal) { // Evalúa condición lógica
                        this.terminal.replaceChildren(); // Actualiza contenido en el DOM
                        this.log('🧹 Terminal limpiado.');
                    }
                });
            }
        },

        log(message) {
            if (!this.terminal) return; // Evalúa condición lógica

            const now = new Date(); // Declara e inicializa variable local
            // Constante timeStr: inicializa el arreglo de elementos ([).
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            const line = document.createElement('div'); // Declara e inicializa variable local
            line.className = 'mm-log-line';
            const stamp = document.createElement('span');
            stamp.className = 'mm-log-time';
            stamp.textContent = '[' + timeStr + ']';
            const body = document.createElement('span');
            body.textContent = message; // El registro nunca interpreta HTML.
            line.append(stamp, body);

            this.terminal.appendChild(line);
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    function startApplication() { // Define función reutilizable
        // El motor común ya controla las diapositivas.
        MMLabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        // Escucha el evento "DOMContentLoaded" en document para actualizar el estado y la vista ante la interacción.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

