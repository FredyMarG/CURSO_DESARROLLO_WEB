/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: SERVICE WORKERS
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
    const AppState = {
        currentSlide: 1,
        totalSlides: 12,
        viewMode: 'slides',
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
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE SERVICE WORKERS (SWLabController)
       ========================================================================== */
    const SWLabController = {
        init() {
            this.useNative = 'serviceWorker' in navigator && window.location.protocol !== 'file:';
            this.isRegistered = false;

            this.banner = document.getElementById('swStatusBanner'); // Obtiene referencia al elemento del DOM
            this.stateText = document.getElementById('swStateText'); // Obtiene referencia al elemento del DOM
            this.modeBadge = document.getElementById('swModeBadge'); // Obtiene referencia al elemento del DOM

            this.stepRegister = document.getElementById('stepRegister'); // Obtiene referencia al elemento del DOM
            this.stepInstall = document.getElementById('stepInstall'); // Obtiene referencia al elemento del DOM
            this.stepActivate = document.getElementById('stepActivate'); // Obtiene referencia al elemento del DOM
            this.stepFetch = document.getElementById('stepFetch'); // Obtiene referencia al elemento del DOM

            this.btnRegister = document.getElementById('btnSwRegister'); // Obtiene referencia al elemento del DOM
            this.btnMessage = document.getElementById('btnSwMessage'); // Obtiene referencia al elemento del DOM
            this.btnFetch = document.getElementById('btnSwFetch'); // Obtiene referencia al elemento del DOM
            this.btnClear = document.getElementById('btnClearSwLogs'); // Obtiene referencia al elemento del DOM
            this.terminal = document.getElementById('swLogTerminal'); // Obtiene referencia al elemento del DOM

            if (this.modeBadge) { // Evalúa condición lógica
                // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
                this.modeBadge.textContent = this.useNative
                    ? 'Entorno HTTPS/localhost (SW Real) ✅'
                    : 'Simulador Local (Protocolo file://)';
            }

            this.bindNativeMessages();
            this.bindControls();
        },

        bindNativeMessages() {
            if (!this.useNative) return; // Evalúa condición lógica
            navigator.serviceWorker.addEventListener('message', (e) => { // Registra escuchador de evento en el DOM
                this.log(`📥 [Mensaje del SW]: ${JSON.stringify(e.data)}`);
            });
        },

        markStep(stepEl) {
            if (stepEl) stepEl.classList.add('is-done'); // Evalúa condición lógica
        },

        bindControls() {
            // 1. Registrar / Simular ciclo de vida
            if (this.btnRegister) { // Evalúa condición lógica
                this.btnRegister.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    if (this.useNative) { // Evalúa condición lógica
                        try { // Inicia bloque protegido contra errores
                            const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' }); // Declara e inicializa variable local
                            this.isRegistered = true;
                            this.markStep(this.stepRegister);
                            this.markStep(this.stepInstall);
                            this.markStep(this.stepActivate);
                            if (this.banner) this.banner.className = 'sw-status-banner is-active'; // Evalúa condición lógica
                            if (this.stateText) this.stateText.textContent = `Activo (scope: ${reg.scope})`; // Evalúa condición lógica
                            this.log(`🚀 [register] Service Worker real registrado en scope: ${reg.scope}`);
                        } catch (err) {
                            this.log(`❌ Error al registrar SW: ${err.message}`);
                        }
                    } else {
                        this.isRegistered = true;
                        this.markStep(this.stepRegister);
                        this.log('1️⃣ [register("./sw.js")] Descargando y analizando archivo...');
                        setTimeout(() => {
                            this.markStep(this.stepInstall);
                            this.log('2️⃣ [install] caches.open("sw-master-level-v1") -> App Shell guardado.');
                        }, 250);
                        setTimeout(() => {
                            this.markStep(this.stepActivate);
                            if (this.banner) this.banner.className = 'sw-status-banner is-active'; // Evalúa condición lógica
                            if (this.stateText) this.stateText.textContent = 'activated (controlando pestaña)'; // Evalúa condición lógica
                            this.log('3️⃣ [activate] Cachés antiguas limpiadas. clients.claim() ejecutado.');
                        }, 550);
                    }
                });
            }

            // 2. Enviar postMessage() al Service Worker
            if (this.btnMessage) { // Evalúa condición lógica
                this.btnMessage.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (this.useNative && navigator.serviceWorker.controller) { // Evalúa condición lógica
                        navigator.serviceWorker.controller.postMessage({ tipo: 'OBTENER_VERSION' });
                        this.log('📤 [Página -> SW] postMessage({ tipo: "OBTENER_VERSION" }) enviado.');
                    } else if (this.isRegistered) {
                        this.log('📤 [Página -> SW] postMessage({ tipo: "OBTENER_VERSION" })');
                        this.log('📥 [SW -> Página] { version: "sw-master-level-v1", estado: "Activo y listo" }');
                    } else {
                        this.log('⚠️ Registra el Service Worker primero antes de enviar mensajes.');
                    }
                });
            }

            // 3. Simular interceptación de red (evento fetch)
            if (this.btnFetch) { // Evalúa condición lógica
                this.btnFetch.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (!this.isRegistered) { // Evalúa condición lógica
                        this.log('⚠️ Registra el Service Worker primero para activar el interceptor fetch.');
                        return; // Retorna el resultado de la función
                    }
                    this.markStep(this.stepFetch);
                    this.log('🌐 [Evento fetch] Interceptado GET /index.html -> event.respondWith(caches.match) ⚡ Servido desde Caché.');
                });
            }

            // 4. Limpiar terminal
            if (this.btnClear) { // Evalúa condición lógica
                this.btnClear.addEventListener('click', () => { // Registra escuchador de evento en el DOM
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
            line.className = 'sw-log-line';
            line.innerHTML = `
                <span class="sw-log-time">[${timeStr}]</span>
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
        SWLabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        // Registra el manejador del evento "DOMContentLoaded" sobre document para responder a la interacción sin bloquear el hilo.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

