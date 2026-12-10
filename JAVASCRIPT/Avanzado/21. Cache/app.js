/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: CACHE API (caches)
 * ARCHIVO: app.js
 * CONTROLADOR PRINCIPAL DE DIAPOSITIVAS, LABORATORIO EN VIVO Y SONIDO
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto para garantizar rigor en la ejecución de JavaScript
    'use strict'; // Activa el modo estricto de JavaScript

    /* ==========================================================================
       1. ESTADO GLOBAL DE LA APLICACIÓN (AppState)
       ========================================================================== */
    // Objeto centralizado que administra la diapositiva actual y las preferencias
    const AppState = {
        // Diapositiva actualmente visible (1 a 12)
        currentSlide: 1,
        // Cantidad total de diapositivas
        totalSlides: 12,
        // Modo activo: 'slides' o 'guide'
        viewMode: 'slides',
        // Estado de audio habilitado/silenciado
        overviewOpen: false
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */

    /* ==========================================================================
       3. CONTROLADOR DE NAVEGACIÓN DE DIAPOSITIVAS (SlideNavigation)
       ========================================================================== */
    // La navegación pertenece al motor compartido slides.js; conserva la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE CACHE API (CALabController)
       ========================================================================== */
    const CALabController = {
        // Nombre del almacén utilizado en el laboratorio
        CACHE_NAME: 'archivos.estaticos',

        // Inicializa referencias, detecta soporte real vs file:// y actualiza la UI
        async init() {
            this.hits = 0;
            this.misses = 0;
            this.memStore = new Map();
            this.useNative = 'caches' in window && window.location.protocol !== 'file:';

            this.banner = document.getElementById('caStatusBanner'); // Obtiene referencia al elemento del DOM
            this.modeBadge = document.getElementById('caModeBadge'); // Obtiene referencia al elemento del DOM
            this.countEl = document.getElementById('caCount'); // Obtiene referencia al elemento del DOM
            this.hitsEl = document.getElementById('caHits'); // Obtiene referencia al elemento del DOM
            this.missesEl = document.getElementById('caMisses'); // Obtiene referencia al elemento del DOM
            this.entriesListEl = document.getElementById('caEntriesList'); // Obtiene referencia al elemento del DOM

            this.btnPut = document.getElementById('btnCaPut'); // Obtiene referencia al elemento del DOM
            this.btnMatch = document.getElementById('btnCaMatch'); // Obtiene referencia al elemento del DOM
            this.btnKeys = document.getElementById('btnCaKeys'); // Obtiene referencia al elemento del DOM
            this.btnDeleteOne = document.getElementById('btnCaDeleteOne'); // Obtiene referencia al elemento del DOM
            this.btnDeleteAll = document.getElementById('btnCaDeleteAll'); // Obtiene referencia al elemento del DOM
            this.btnClearLogs = document.getElementById('btnClearCaLogs'); // Obtiene referencia al elemento del DOM
            this.terminal = document.getElementById('caLogTerminal'); // Obtiene referencia al elemento del DOM

            if (this.modeBadge) { // Evalúa condición lógica
                // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
                this.modeBadge.textContent = this.useNative
                    ? 'CacheStorage Real (HTTPS/localhost) ✅'
                    : 'Simulador Local (Protocolo file://)';
            }

            this.bindControls();
            // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
            await this.refreshEntries();
        },

        // Obtiene las rutas actualmente almacenadas en la caché
        async getStoredPaths() {
            if (this.useNative) { // Evalúa condición lógica
                const cache = await caches.open(this.CACHE_NAME); // Declara e inicializa variable local
                const requests = await cache.keys(); // Declara e inicializa variable local
                return requests.map(req => new URL(req.url).pathname); // Retorna el resultado de la función
            }
            return Array.from(this.memStore.keys()); // Retorna el resultado de la función
        },

        // Actualiza las tarjetas de conteo y los chips visuales
        async refreshEntries() {
            const paths = await this.getStoredPaths(); // Declara e inicializa variable local
            if (this.countEl) this.countEl.textContent = paths.length; // Evalúa condición lógica
            if (this.hitsEl) this.hitsEl.textContent = this.hits; // Evalúa condición lógica
            if (this.missesEl) this.missesEl.textContent = this.misses; // Evalúa condición lógica

            if (this.banner) { // Evalúa condición lógica
                this.banner.className = paths.length > 0 ? 'ca-status-banner is-ready' : 'ca-status-banner';
            }

            if (!this.entriesListEl) return; // Evalúa condición lógica
            if (paths.length === 0) { // Evalúa condición lógica
                this.entriesListEl.innerHTML = '<span style="color: var(--text-dim); font-size: 0.8rem;">Caché vacía (0 recursos)...</span>'; // Actualiza contenido en el DOM
                return; // Retorna el resultado de la función
            }

            this.entriesListEl.innerHTML = ''; // Actualiza contenido en el DOM
            paths.forEach(p => {
                const chip = document.createElement('span'); // Declara e inicializa variable local
                chip.className = 'ca-entry-chip';
                chip.textContent = p; // Actualiza contenido en el DOM
                this.entriesListEl.appendChild(chip);
            });
        },

        // Vincula los botones interactivos del laboratorio
        bindControls() {
            // 1. Guardar recursos con cache.put()
            if (this.btnPut) { // Evalúa condición lógica
                this.btnPut.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    if (this.useNative) { // Evalúa condición lógica
                        const cache = await caches.open(this.CACHE_NAME); // Declara e inicializa variable local
                        // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                        await cache.put('/api/config', new Response(JSON.stringify({ tema: 'oscuro' }), { headers: { 'Content-Type': 'application/json' } }));
                        // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                        await cache.put('/api/saludo', new Response('Hola desde CacheStorage real', { headers: { 'Content-Type': 'text/plain' } }));
                    } else {
                        this.memStore.set('/api/config', JSON.stringify({ tema: 'oscuro' }));
                        this.memStore.set('/api/saludo', 'Hola desde el simulador local');
                    }
                    // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                    await this.refreshEntries();
                    this.log('💾 [cache.put()] Guardados /api/config y /api/saludo en archivos.estaticos.');
                });
            }

            // 2. Consultar /api/saludo con caches.match()
            if (this.btnMatch) { // Evalúa condición lógica
                this.btnMatch.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    let foundText = null; // Declara e inicializa variable local

                    if (this.useNative) { // Evalúa condición lógica
                        const cache = await caches.open(this.CACHE_NAME); // Declara e inicializa variable local
                        const match = await cache.match('/api/saludo'); // Declara e inicializa variable local
                        if (match) foundText = await match.text(); // Evalúa condición lógica
                    } else {
                        if (this.memStore.has('/api/saludo')) { // Evalúa condición lógica
                            foundText = this.memStore.get('/api/saludo');
                        }
                    }

                    if (foundText !== null) { // Evalúa condición lógica
                        this.hits++;
                        this.log(`⚡ [CACHE HIT] caches.match('/api/saludo') -> "${foundText}"`);
                    } else {
                        this.misses++;
                        this.log('🐢 [CACHE MISS] /api/saludo no está en caché todavía.');
                    }
                    // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                    await this.refreshEntries();
                });
            }

            // 3. Listar llaves actuales con cache.keys()
            if (this.btnKeys) { // Evalúa condición lógica
                this.btnKeys.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    const paths = await this.getStoredPaths(); // Declara e inicializa variable local
                    this.log(paths.length > 0 ? `📋 [cache.keys()] ${paths.join(', ')}` : '📭 [cache.keys()] El almacén está vacío.');
                });
            }

            // 4. Eliminar /api/saludo con cache.delete()
            if (this.btnDeleteOne) { // Evalúa condición lógica
                this.btnDeleteOne.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    let deleted = false; // Declara e inicializa variable local
                    if (this.useNative) { // Evalúa condición lógica
                        const cache = await caches.open(this.CACHE_NAME); // Declara e inicializa variable local
                        deleted = await cache.delete('/api/saludo');
                    } else {
                        deleted = this.memStore.delete('/api/saludo');
                    }
                    // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                    await this.refreshEntries();
                    this.log(deleted ? '🗑️ [cache.delete()] /api/saludo eliminado.' : '⚠️ /api/saludo no existía en caché.');
                });
            }

            // 5. Vaciar todo el almacén con caches.delete()
            if (this.btnDeleteAll) { // Evalúa condición lógica
                this.btnDeleteAll.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    if (this.useNative) { // Evalúa condición lógica
                        // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                        await caches.delete(this.CACHE_NAME);
                    } else {
                        this.memStore.clear();
                    }
                    // Espera la resolución de la operación asíncrona antes de continuar con la siguiente instrucción.
                    await this.refreshEntries();
                    this.log(`💥 [caches.delete()] Almacén '${this.CACHE_NAME}' eliminado por completo.`);
                });
            }

            // 6. Limpiar logs
            if (this.btnClearLogs) { // Evalúa condición lógica
                this.btnClearLogs.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (this.terminal) { // Evalúa condición lógica
                        this.terminal.innerHTML = ''; // Actualiza contenido en el DOM
                        this.log('🧹 Terminal limpiado.');
                    }
                });
            }
        },

        log(message) {
            if (!this.terminal) return; // Evalúa condición lógica

            const now = new Date(); // Declara e inicializa variable local
            // Declara la constante timeStr con su valor inicial para utilizarla en este bloque lógico.
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            const line = document.createElement('div'); // Declara e inicializa variable local
            line.className = 'ca-log-line';
            line.innerHTML = `
                <span class="ca-log-time">[${timeStr}]</span>
                <span>${message}</span>
            `;

            this.terminal.appendChild(line);
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    function startApplication() { // Define función reutilizable
        // El motor común ya controla las diapositivas.
        CALabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        // Registra el manejador del evento "DOMContentLoaded" sobre document para responder a la interacción sin bloquear el hilo.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

