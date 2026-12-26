/**
 * ============================================================================
 * JAVASCRIPT (INTERMEDIO) - MÓDULO: EL OBJETO NAVIGATOR (BOM)
 * ARCHIVO: app.js
 * CONTROLADOR DEL LABORATORIO EN VIVO; navegación compartida en slides.js
 * Demostración pedagógica; datos reportados o simulados según el entorno.
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto para garantizar rigor en la ejecución de JavaScript
    'use strict'; // Activa el modo estricto de JavaScript

    /* ==========================================================================
       1. ESTADO GLOBAL DE LA APLICACIÓN (AppState)
       ========================================================================== */
    // El motor compartido controla el estado de presentación; no se duplica aquí.

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */

    /* ==========================================================================
       3. CONTROLADOR DE NAVEGACIÓN DE DIAPOSITIVAS (SlideNavigation)
       ========================================================================== */
    // La navegación pertenece al motor compartido slides.js; este archivo conserva solo la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE NAVIGATOR (NVLabController)
       ========================================================================== */
    // Lee propiedades reales de window.navigator y escucha eventos de red en tiempo real
    const NVLabController = {
        // Ejecuta esta operación dentro del flujo interactivo (init() {).
        init() {
            this.onlineBanner = document.getElementById('nvOnlineBanner'); // Obtiene referencia al elemento del DOM
            this.onlineText = document.getElementById('nvOnlineText'); // Obtiene referencia al elemento del DOM
            this.onlineBadge = document.getElementById('nvOnlineBadge'); // Obtiene referencia al elemento del DOM

            this.langEl = document.getElementById('nvLanguage'); // Obtiene referencia al elemento del DOM
            this.cpuEl = document.getElementById('nvCpu'); // Obtiene referencia al elemento del DOM
            this.cookiesEl = document.getElementById('nvCookies'); // Obtiene referencia al elemento del DOM
            this.pdfEl = document.getElementById('nvPdf'); // Obtiene referencia al elemento del DOM
            this.storageEl = document.getElementById('nvStorage'); // Obtiene referencia al elemento del DOM
            this.platformEl = document.getElementById('nvPlatform'); // Obtiene referencia al elemento del DOM

            this.btnRefresh = document.getElementById('btnRefreshNav'); // Obtiene referencia al elemento del DOM
            this.btnEstimate = document.getElementById('btnEstimateStorage'); // Obtiene referencia al elemento del DOM
            this.btnCopy = document.getElementById('btnCopyNavReport'); // Obtiene referencia al elemento del DOM
            this.btnClear = document.getElementById('btnClearNvLogs'); // Obtiene referencia al elemento del DOM
            this.terminal = document.getElementById('nvLogTerminal'); // Obtiene referencia al elemento del DOM

            this.bindNetworkEvents();
            this.bindControls();
            this.refreshDiagnostics();
        },

        // Actualiza todas las tarjetas con la información en vivo de window.navigator
        refreshDiagnostics() {
            const isOnline = navigator.onLine; // Declara e inicializa variable local
            if (this.onlineBanner) { // Evalúa condición lógica
                this.onlineBanner.className = isOnline ? 'nv-status-banner is-online' : 'nv-status-banner is-offline';
            }
            if (this.onlineText) this.onlineText.textContent = String(isOnline); // Evalúa condición lógica
            if (this.onlineBadge) { // Evalúa condición lógica
                this.onlineBadge.textContent = isOnline ? 'En línea según el navegador' : 'Sin conexión según el navegador'; // Actualiza contenido en el DOM
                this.onlineBadge.className = isOnline ? 'badge badge-emerald' : 'badge badge-purple';
            }

            if (this.langEl) { // Evalúa condición lógica
                const langs = Array.isArray(navigator.languages) ? navigator.languages.join(', ') : navigator.language; // Declara e inicializa variable local
                this.langEl.textContent = `${navigator.language} (${langs})`; // Actualiza contenido en el DOM
            }
            if (this.cpuEl) { // Evalúa condición lógica
                this.cpuEl.textContent = `${navigator.hardwareConcurrency || 'N/D'} procesadores lógicos reportados`; // Actualiza contenido en el DOM
            }
            if (this.cookiesEl) { // Evalúa condición lógica
                this.cookiesEl.textContent = typeof navigator.cookieEnabled === 'boolean' ? String(navigator.cookieEnabled) + ' (indicador)' : 'No disponible'; // Actualiza contenido en el DOM
            }
            if (this.pdfEl) { // Evalúa condición lógica
                this.pdfEl.textContent = typeof navigator.pdfViewerEnabled === 'boolean' ? String(navigator.pdfViewerEnabled) : 'No disponible'; // Actualiza contenido en el DOM
            }
            if (this.platformEl) { // Evalúa condición lógica
                this.platformEl.textContent = navigator.platform || 'No reportada'; // Actualiza contenido en el DOM
            }
        },

        // Escucha los eventos nativos de red 'online' y 'offline' sobre window
        bindNetworkEvents() {
            window.addEventListener('online', () => { // Registra escuchador de evento en el DOM
                this.refreshDiagnostics();
                this.log('🟢 [Evento online] El navegador reporta estado en línea; comprueba la petición real.');
            });

            window.addEventListener('offline', () => { // Registra escuchador de evento en el DOM
                this.refreshDiagnostics();
                this.log('🔴 [Evento offline] El navegador reporta estado sin conexión.');
            });
        },

        // Vincula los botones interactivos del panel de diagnóstico
        bindControls() {
            if (this.btnRefresh) { // Evalúa condición lógica
                this.btnRefresh.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    this.refreshDiagnostics();
                    this.log('🔄 Diagnóstico de window.navigator actualizado.');
                });
            }

            if (this.btnEstimate) { // Evalúa condición lógica
                this.btnEstimate.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    if (typeof navigator.storage?.estimate !== 'function') { // Evalúa condición lógica
                        if (this.storageEl) this.storageEl.textContent = 'No soportado'; // Evalúa condición lógica
                        this.log('⚠️ navigator.storage.estimate() no está disponible en este contexto.');
                        return; // Retorna el resultado de la función
                    }

                    try { // Inicia bloque protegido contra errores
                        const { usage, quota } = await navigator.storage.estimate(); // Declara e inicializa variable local
                        const usedMB = Number.isFinite(usage) ? (usage / 1024 ** 2).toFixed(2) + ' MiB' : 'N/D';
                        const quotaGB = Number.isFinite(quota) ? (quota / 1024 ** 3).toFixed(2) + ' GiB' : 'N/D';
                        const text = usedMB + ' / ' + quotaGB;
                        if (this.storageEl) this.storageEl.textContent = text; // Evalúa condición lógica
                        this.log(`💾 [storage.estimate] Estimación del origen: ${usedMB} / ${quotaGB}.`);
                    } catch (err) {
                        if (this.storageEl) this.storageEl.textContent = 'No se pudo estimar';
                        this.log('Error al estimar almacenamiento: ' + err.message);
                    }
                });
            }

            if (this.btnCopy) { // Evalúa condición lógica
                this.btnCopy.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    // Constante report: inicializa el arreglo de elementos ([).
                    const report = [
                        `Idioma: ${navigator.language}`,
                        `En línea: ${navigator.onLine}`,
                        `CPU Hilos: ${navigator.hardwareConcurrency || 'N/D'}`,
                        `Cookies: ${navigator.cookieEnabled}`,
                        `PDF Nativo: ${navigator.pdfViewerEnabled}`,
                        `Plataforma: ${navigator.platform}`
                    ].join(' | ');

                    if (navigator.clipboard && navigator.clipboard.writeText) { // Evalúa condición lógica
                        try { // Inicia bloque protegido contra errores
                            // Aguarda la resolución de la promesa (navigator.clipboard.writeText(report)) antes de procesar el resultado.
                            await navigator.clipboard.writeText(report);
                            this.log('📋 Reporte copiado al portapapeles con navigator.clipboard.writeText().');
                        } catch (err) {
                            this.log('No se pudo copiar: ' + err.message + '. Reporte para copiar manualmente: ' + report);
                        }
                    } else {
                        this.log(`ℹ️ Reporte generado: ${report}`);
                    }
                });
            }

            if (this.btnClear) { // Evalúa condición lógica
                this.btnClear.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    if (this.terminal) { // Evalúa condición lógica
                        this.terminal.replaceChildren(); // Actualiza contenido en el DOM
                        this.log('🧹 Terminal de diagnóstico limpiado.');
                    }
                });
            }

            // Inspector de APIs Modernas en Slide 12
            const btnModern = document.getElementById('btnTestModernNavigator'); // Declara e inicializa variable local
            const modernOut = document.getElementById('nv-modern-output'); // Declara e inicializa variable local
            if (btnModern && modernOut) { // Evalúa condición lógica
                btnModern.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
                    // Prepara uaData con el valor derivado de navigator.userAgentData.
                    const uaData = navigator.userAgentData
                        ? `platform=${navigator.userAgentData.platform || 'N/D'}, mobile=${navigator.userAgentData.mobile}`
                        : 'No soportado (fallback userAgent)';
                    // Prepara conn con el valor derivado de navigator.connection.
                    const conn = navigator.connection
                        ? `${navigator.connection.effectiveType || 'N/D'} (~${navigator.connection.downlink ?? '?'} Mbps)`
                        : 'No soportado';
                    let perm = 'N/D'; // Declara e inicializa variable local
                    if (navigator.permissions?.query) { // Evalúa condición lógica
                        try { // Inicia bloque protegido contra errores
                            const status = await navigator.permissions.query({ name: 'notifications' }); // Declara e inicializa variable local
                            perm = status.state;
                        } catch { perm = 'No consultable'; }
                    }
                    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
                    modernOut.textContent = [
                        `userAgentData: ${uaData}`,
                        `connection: ${conn}`,
                        `permissions(notifications): ${perm}`,
                        `clipboard: ${'clipboard' in navigator} | share: ${'share' in navigator} | sendBeacon: ${'sendBeacon' in navigator}`
                    ].join('\n');
                });
            }
        },

        // Registra una línea con marca temporal en el terminal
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
            line.className = 'nv-log-line';
            // No interpretar mensajes, datos del navegador ni errores como marcado.
            const time = document.createElement('span');
            time.className = 'nv-log-time';
            time.textContent = '[' + timeStr + ']';
            const body = document.createElement('span');
            body.textContent = message;
            line.append(time, body);

            this.terminal.appendChild(line);
            // Limita el historial de eventos para no acumular nodos indefinidamente.
            if (this.terminal.childElementCount > 100) this.terminal.firstElementChild.remove();
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    function startApplication() { // Define función reutilizable
        // El motor común ya controla las diapositivas.
        NVLabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        // Escucha el evento "DOMContentLoaded" en document para actualizar el estado y la vista ante la interacción.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

