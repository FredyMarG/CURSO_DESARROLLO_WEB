/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: WEB WORKERS API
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
    // Objeto centralizado que almacena el estado reactivo de la presentación y del laboratorio
    const AppState = {
        // Índice de la diapositiva actualmente visible (1 a 11)
        currentSlide: 1,
        // Cantidad total de diapositivas interactivas
        totalSlides: 12,
        // Modo de visualización activo: 'slides' (presentación) o 'guide' (documento continuo)
        viewMode: 'slides',
        // Indicador booleano para habilitar o silenciar efectos sonoros
        soundEnabled: true,
        // Estado de apertura de la ventana modal de vista general
        overviewOpen: false,

        // Estado del laboratorio interactivo de Web Workers
        wwLab: {
            // Referencia a la instancia activa de Worker
            worker: null,
            // Contador de clics realizados en la interfaz principal para probar fluidez
            uiClicks: 0,
            // Marca de tiempo de inicio del cálculo para medir duración
            startTime: 0
        }
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */
    // Generador de efectos de sonido procedurales sin archivos externos
    const SoundFX = {
        // Referencia al contexto único de audio del navegador
        ctx: null,

        // Inicializa el contexto de audio tras la primera acción del usuario
        init() {
            if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) { // Evalúa condición lógica
                const AudioConstructor = window.AudioContext || window.webkitAudioContext; // Declara e inicializa variable local
                this.ctx = new AudioConstructor();
            }
        },

        // Sonido suave de transición entre diapositivas
        slide() {
            if (!AppState.soundEnabled) return; // Evalúa condición lógica
            this.init();
            if (!this.ctx) return; // Evalúa condición lógica
            if (this.ctx.state === 'suspended') this.ctx.resume(); // Evalúa condición lógica

            const osc = this.ctx.createOscillator(); // Declara e inicializa variable local
            const gain = this.ctx.createGain(); // Declara e inicializa variable local
            osc.type = 'sine';
            const now = this.ctx.currentTime; // Declara e inicializa variable local

            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(480, now + 0.12);

            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.18);
        },

        // Sonido breve de clic para botones
        click() {
            if (!AppState.soundEnabled) return; // Evalúa condición lógica
            this.init();
            if (!this.ctx) return; // Evalúa condición lógica
            if (this.ctx.state === 'suspended') this.ctx.resume(); // Evalúa condición lógica

            const osc = this.ctx.createOscillator(); // Declara e inicializa variable local
            const gain = this.ctx.createGain(); // Declara e inicializa variable local
            osc.type = 'triangle';
            const now = this.ctx.currentTime; // Declara e inicializa variable local

            osc.frequency.setValueAtTime(600, now);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.04);
        },

        // Tono de confirmación cuando el Worker devuelve el resultado
        complete() {
            if (!AppState.soundEnabled) return; // Evalúa condición lógica
            this.init();
            if (!this.ctx) return; // Evalúa condición lógica
            if (this.ctx.state === 'suspended') this.ctx.resume(); // Evalúa condición lógica

            const osc = this.ctx.createOscillator(); // Declara e inicializa variable local
            const gain = this.ctx.createGain(); // Declara e inicializa variable local
            osc.type = 'sine';
            const now = this.ctx.currentTime; // Declara e inicializa variable local

            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.16);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.18);
        }
    };

    /* ==========================================================================
       3. CONTROLADOR DE NAVEGACIÓN DE DIAPOSITIVAS (SlideNavigation)
       ========================================================================== */
    // Orquesta la paginación, barra de progreso, atajos de teclado y modal de índice
    // La navegación pertenece al motor compartido slides.js; conserva la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE WEB WORKERS (WWLabController)
       ========================================================================== */
    // Gestiona la ejecución real de un Worker en segundo plano y mide la fluidez del hilo principal
    const WWLabController = {
        // Inicializa referencias del DOM y vincula controles
        init() {
            this.banner = document.getElementById('wwStatusBanner'); // Obtiene referencia al elemento del DOM
            this.statusText = document.getElementById('wwStatusText'); // Obtiene referencia al elemento del DOM
            this.badgeState = document.getElementById('wwBadgeState'); // Obtiene referencia al elemento del DOM

            this.uiClicksEl = document.getElementById('wwUiClicks'); // Obtiene referencia al elemento del DOM
            this.workerResultEl = document.getElementById('wwWorkerResult'); // Obtiene referencia al elemento del DOM
            this.elapsedTimeEl = document.getElementById('wwElapsedTime'); // Obtiene referencia al elemento del DOM

            this.btnStart = document.getElementById('btnStartWorker'); // Obtiene referencia al elemento del DOM
            this.btnTestUi = document.getElementById('btnTestUiFluency'); // Obtiene referencia al elemento del DOM
            this.btnTerminate = document.getElementById('btnTerminateWorker'); // Obtiene referencia al elemento del DOM
            this.btnClearLogs = document.getElementById('btnClearWwLogs'); // Obtiene referencia al elemento del DOM
            this.terminal = document.getElementById('wwLogTerminal'); // Obtiene referencia al elemento del DOM

            this.bindControls();
        },

        // Crea una instancia de Worker compatible tanto con localhost (worker.js) como con file:// (Blob)
        createWorkerInstance() {
            try { // Inicia bloque protegido contra errores
                // Si estamos bajo protocolo http/https usamos el archivo externo worker.js directamente
                if (window.location.protocol !== 'file:') { // Evalúa condición lógica
                    return new Worker('worker.js', { name: 'worker-calculo-intensivo' }); // Retorna el resultado de la función
                }
            } catch (_) {
                // Si falla por seguridad local, continuamos hacia el respaldo con Blob
            }

            // Respaldo dinámico mediante Blob para que funcione incluso abriendo index.html con doble clic
            const workerCode = `
                self.onmessage = (e) => {
                    const { iteraciones } = e.data;
                    let suma = 0;
                    for (let i = 0; i < iteraciones; i++) {
                        suma += i;
                    }
                    self.postMessage(suma);
                };
            `;
            const blob = new Blob([workerCode], { type: 'application/javascript' }); // Declara e inicializa variable local
            const blobUrl = URL.createObjectURL(blob); // Declara e inicializa variable local
            return new Worker(blobUrl, { name: 'worker-calculo-blob' }); // Retorna el resultado de la función
        },

        // Vincula los eventos de los botones del laboratorio
        bindControls() {
            // Botón para probar que la interfaz nunca se congela durante el cálculo
            if (this.btnTestUi) { // Evalúa condición lógica
                this.btnTestUi.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    SoundFX.click();
                    AppState.wwLab.uiClicks++;
                    if (this.uiClicksEl) this.uiClicksEl.textContent = AppState.wwLab.uiClicks; // Evalúa condición lógica
                });
            }

            // Botón para iniciar el cálculo pesado en el Web Worker
            if (this.btnStart) { // Evalúa condición lógica
                this.btnStart.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    SoundFX.click();

                    if (typeof window.Worker === 'undefined') { // Evalúa condición lógica
                        this.log('❌ Tu navegador no soporta Web Workers.');
                        return; // Retorna el resultado de la función
                    }

                    // Si existía un worker previo, lo limpiamos antes de crear uno nuevo
                    this.cleanupWorker();

                    // Actualizamos interfaz al estado de ejecución
                    if (this.banner) this.banner.className = 'ww-status-banner is-running'; // Evalúa condición lógica
                    if (this.statusText) this.statusText.textContent = 'Calculando 500,000,000 iteraciones en hilo secundario...'; // Evalúa condición lógica
                    if (this.badgeState) { // Evalúa condición lógica
                        this.badgeState.textContent = 'Ejecutando ⚙️'; // Actualiza contenido en el DOM
                        this.badgeState.className = 'badge badge-cyan';
                    }
                    if (this.workerResultEl) this.workerResultEl.textContent = 'Calculando...'; // Evalúa condición lógica
                    if (this.elapsedTimeEl) this.elapsedTimeEl.textContent = '...'; // Evalúa condición lógica

                    this.btnStart.disabled = true;
                    if (this.btnTerminate) this.btnTerminate.disabled = false; // Evalúa condición lógica

                    // Creamos el worker y guardamos el tiempo de inicio
                    AppState.wwLab.startTime = performance.now();
                    const worker = this.createWorkerInstance(); // Declara e inicializa variable local
                    AppState.wwLab.worker = worker;

                    this.log('🚀 [main.js -> worker] postMessage({ iteraciones: 500000000 }) enviado.');
                    worker.postMessage({ iteraciones: 500_000_000 });

                    // Escuchamos la respuesta final del hilo secundario
                    worker.onmessage = (e) => {
                        const elapsed = Math.round(performance.now() - AppState.wwLab.startTime); // Declara e inicializa variable local
                        if (this.banner) this.banner.className = 'ww-status-banner is-done'; // Evalúa condición lógica
                        if (this.statusText) this.statusText.textContent = 'Cálculo completado sin congelar el Main Thread.'; // Evalúa condición lógica
                        if (this.badgeState) { // Evalúa condición lógica
                            this.badgeState.textContent = 'Completado ✅'; // Actualiza contenido en el DOM
                            this.badgeState.className = 'badge badge-emerald';
                        }
                        if (this.workerResultEl) this.workerResultEl.textContent = e.data.toLocaleString('es-ES'); // Evalúa condición lógica
                        if (this.elapsedTimeEl) this.elapsedTimeEl.textContent = `${elapsed} ms`; // Evalúa condición lógica

                        SoundFX.complete();
                        this.log(`📥 [onmessage] Resultado recibido en ${elapsed} ms: ${e.data.toLocaleString('es-ES')}`);
                        this.cleanupWorker();
                    };

                    // Capturamos posibles errores del worker
                    worker.onerror = (err) => {
                        if (this.banner) this.banner.className = 'ww-status-banner'; // Evalúa condición lógica
                        if (this.statusText) this.statusText.textContent = `Error en worker: ${err.message}`; // Evalúa condición lógica
                        this.log(`❌ [onerror] Fallo en el hilo secundario: ${err.message}`);
                        this.cleanupWorker();
                    };
                });
            }

            // Botón para abortar manualmente el worker con terminate()
            if (this.btnTerminate) { // Evalúa condición lógica
                this.btnTerminate.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    SoundFX.click();
                    if (AppState.wwLab.worker) { // Evalúa condición lógica
                        this.cleanupWorker();
                        if (this.banner) this.banner.className = 'ww-status-banner'; // Evalúa condición lógica
                        if (this.statusText) this.statusText.textContent = 'Worker destruido manualmente con terminate().'; // Evalúa condición lógica
                        if (this.badgeState) { // Evalúa condición lógica
                            this.badgeState.textContent = 'Terminado 🛑'; // Actualiza contenido en el DOM
                            this.badgeState.className = 'badge badge-purple';
                        }
                        if (this.workerResultEl) this.workerResultEl.textContent = 'Abortado'; // Evalúa condición lógica
                        this.log('🛑 [worker.terminate()] Hilo secundario destruido inmediatamente.');
                    }
                });
            }

            // Botón para limpiar el terminal del laboratorio
            if (this.btnClearLogs) { // Evalúa condición lógica
                this.btnClearLogs.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                    SoundFX.click();
                    if (this.terminal) { // Evalúa condición lógica
                        this.terminal.innerHTML = ''; // Actualiza contenido en el DOM
                        this.log('🧹 Terminal de eventos limpiado.');
                    }
                });
            }
        },

        // Termina la instancia activa del worker y restablece los botones
        cleanupWorker() {
            if (AppState.wwLab.worker) { // Evalúa condición lógica
                AppState.wwLab.worker.terminate();
                AppState.wwLab.worker = null;
            }
            if (this.btnStart) this.btnStart.disabled = false; // Evalúa condición lógica
            if (this.btnTerminate) this.btnTerminate.disabled = true; // Evalúa condición lógica
        },

        // Registra una línea con marca temporal en el terminal
        log(message) {
            if (!this.terminal) return; // Evalúa condición lógica

            const now = new Date(); // Declara e inicializa variable local
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            const line = document.createElement('div'); // Declara e inicializa variable local
            line.className = 'ww-log-line';
            line.innerHTML = `
                <span class="ww-log-time">[${timeStr}]</span>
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
        WWLabController.init();
    }

    if (document.readyState === 'loading') { // Evalúa condición lógica
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();

