/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: PAGE VISIBILITY API (visibilitychange)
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
    // Objeto centralizado que almacena el estado reactivo de la presentación y el laboratorio
    const AppState = {
        // Índice de la diapositiva actualmente visible (1 a 11)
        currentSlide: 1,
        // Cantidad total de diapositivas interactivas
        totalSlides: 12,
        // Modo de visualización activo: 'slides' (diapositivas) o 'guide' (documento continuo)
        viewMode: 'slides',
        // Indicador booleano para habilitar o silenciar los efectos sonoros
        overviewOpen: false,

        // Estado del laboratorio interactivo de Page Visibility API
        vcLab: {
            // Estado lógico actual ("visible" o "hidden")
            currentState: 'visible',
            // Contador de segundos transcurridos con la pestaña visible
            activeSeconds: 0,
            // Contador de segundos transcurridos con la pestaña oculta
            hiddenSeconds: 0,
            // Contador total de cambios de visibilidad detectados
            switchCount: 0,
            // Estado del reproductor inteligente: reproduciendo o pausado
            isPlaying: true,
            // Bandera para recordar si fue pausado automáticamente al ocultar la pestaña
            pausedBySystem: false,
            // Título original de la pestaña para restaurarlo al volver
            originalTitle: document.title
        }
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */
    // Generador de efectos de sonido procedurales sin archivos externos

    /* ==========================================================================
       3. CONTROLADOR DE NAVEGACIÓN DE DIAPOSITIVAS (SlideNavigation)
       ========================================================================== */
    // Orquesta la paginación, barra de progreso, teclado, modo guía y modal de índice
    // La navegación pertenece al motor compartido slides.js; conserva la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE VISIBILITYCHANGE
       ========================================================================== */
    // Escucha el evento real document.visibilitychange y simula el reproductor inteligente
    const VCLabController = {
        // Inicializa referencias, contadores y escuchadores nativos
        init() {
            // Referencias del banner de estado
            this.banner = document.getElementById('vcStatusBanner');
            this.stateText = document.getElementById('vcStateText');
            this.hiddenBadge = document.getElementById('vcHiddenBadge');

            // Referencias de tarjetas de métricas
            this.activeSecondsEl = document.getElementById('vcActiveSeconds');
            this.hiddenSecondsEl = document.getElementById('vcHiddenSeconds');
            this.switchCountEl = document.getElementById('vcSwitchCount');

            // Referencias del reproductor inteligente
            this.playerTitle = document.getElementById('vcPlayerTitle');
            this.playerSub = document.getElementById('vcPlayerSub');
            this.btnTogglePlayer = document.getElementById('btnTogglePlayer');

            // Botones de simulación y terminal
            this.btnSimHide = document.getElementById('btnSimHide');
            this.btnSimShow = document.getElementById('btnSimShow');
            this.btnClearLogs = document.getElementById('btnClearVcLogs');
            this.terminal = document.getElementById('vcLogTerminal');

            // Vinculamos el evento real visibilitychange sobre document
            this.bindVisibilityEvent();
            // Vinculamos botones del laboratorio
            this.bindControls();
            // Iniciamos el cronómetro de tiempo activo vs oculto (1 segundo)
            this.startMetricsTimer();
            // Sincronizamos el estado inicial en la UI
            this.updateUI();
        },

        // Registra el escuchador nativo del navegador sobre document
        bindVisibilityEvent() {
            // Registra el manejador del evento "visibilitychange" sobre document para responder a la interacción sin bloquear el hilo.
            document.addEventListener('visibilitychange', () => {
                // Delegamos el manejo al método común pasando el estado real del navegador
                this.handleVisibilityChange(document.visibilityState, false);
            });
        },

        // Procesa una transición de estado (real o simulada)
        handleVisibilityChange(newState, isSimulated) {
            // Actualizamos el estado guardado
            AppState.vcLab.currentState = newState;
            // Incrementamos el contador de cambios detectados
            AppState.vcLab.switchCount++;

            // Evaluamos si pasó a segundo plano ("hidden") o regresó a primer plano ("visible")
            if (newState === 'hidden') {
                // Si el reproductor estaba activo, lo pausamos automáticamente
                if (AppState.vcLab.isPlaying) {
                    AppState.vcLab.isPlaying = false;
                    AppState.vcLab.pausedBySystem = true;
                    document.title = '⏸️ En pausa - Vuelve pronto';
                }
                // Declara la constante prefix con su valor inicial para utilizarla en este bloque lógico.
                const prefix = isSimulated ? '[Simulación]' : '[Evento Real]';
                this.log(`🙈 ${prefix} visibilityState === "hidden" (hidden: true). Procesos pausados.`);
            } else {
                // Si fue pausado por el sistema al ocultarse, reanudamos automáticamente
                if (AppState.vcLab.pausedBySystem) {
                    AppState.vcLab.isPlaying = true;
                    AppState.vcLab.pausedBySystem = false;
                }
                // Restauramos el título original de la pestaña
                document.title = AppState.vcLab.originalTitle;
                // Emitimos sonido sutil al regresar
                const prefix = isSimulated ? '[Simulación]' : '[Evento Real]';
                this.log(`👁️ ${prefix} visibilityState === "visible" (hidden: false). Pestaña activa.`);
            }

            // Refrescamos todas las tarjetas y badges visuales
            this.updateUI();
        },

        // Vincula los botones interactivos de simulación y control manual
        bindControls() {
            // Botón para pausar o reproducir manualmente el reproductor inteligente
            if (this.btnTogglePlayer) {
                // Registra el manejador del evento "click" sobre this.btnTogglePlayer para responder a la interacción sin bloquear el hilo.
                this.btnTogglePlayer.addEventListener('click', () => {
                    AppState.vcLab.isPlaying = !AppState.vcLab.isPlaying;
                    // Al ser acción manual del usuario, limpiamos la bandera automática
                    AppState.vcLab.pausedBySystem = false;
                    // Declara la constante msg con su valor inicial para utilizarla en este bloque lógico.
                    const msg = AppState.vcLab.isPlaying
                        ? '▶️ Reproducción iniciada manualmente por el usuario.'
                        : '⏸️ Pausado manualmente (no se reanudará solo al volver).';
                    this.log(msg);
                    this.updateUI();
                });
            }

            // Botón para simular ocultar la pestaña ("hidden")
            if (this.btnSimHide) {
                // Registra el manejador del evento "click" sobre this.btnSimHide para responder a la interacción sin bloquear el hilo.
                this.btnSimHide.addEventListener('click', () => {
                    this.handleVisibilityChange('hidden', true);
                });
            }

            // Botón para simular regresar a la pestaña ("visible")
            if (this.btnSimShow) {
                // Registra el manejador del evento "click" sobre this.btnSimShow para responder a la interacción sin bloquear el hilo.
                this.btnSimShow.addEventListener('click', () => {
                    this.handleVisibilityChange('visible', true);
                });
            }

            // Botón para limpiar los registros del terminal
            if (this.btnClearLogs) {
                // Registra el manejador del evento "click" sobre this.btnClearLogs para responder a la interacción sin bloquear el hilo.
                this.btnClearLogs.addEventListener('click', () => {
                    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                    if (this.terminal) {
                        this.terminal.innerHTML = ''; // Actualiza contenido en el DOM
                        this.log('🧹 Terminal de eventos limpiado.');
                    }
                });
            }
        },

        // Inicia un intervalo de 1 segundo para contabilizar tiempo visible vs oculto
        startMetricsTimer() {
            setInterval(() => {
                // Incrementamos el contador correspondiente según el estado actual
                if (AppState.vcLab.currentState === 'visible') {
                    AppState.vcLab.activeSeconds++;
                } else {
                    AppState.vcLab.hiddenSeconds++;
                }
                // Actualizamos los contadores numéricos en pantalla
                if (this.activeSecondsEl) this.activeSecondsEl.textContent = `${AppState.vcLab.activeSeconds}s`;
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (this.hiddenSecondsEl) this.hiddenSecondsEl.textContent = `${AppState.vcLab.hiddenSeconds}s`;
            }, 1000);
        },

        // Sincroniza los elementos visuales del laboratorio con el estado actual
        updateUI() {
            // Declara la constante isVisible con su valor inicial para utilizarla en este bloque lógico.
            const isVisible = AppState.vcLab.currentState === 'visible';

            // Actualizamos banner y badges de estado
            if (this.banner) {
                this.banner.className = isVisible ? 'vc-status-banner is-visible' : 'vc-status-banner is-hidden';
            }
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.stateText) {
                this.stateText.textContent = `document.visibilityState === "${AppState.vcLab.currentState}"`; // Actualiza contenido en el DOM
            }
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.hiddenBadge) {
                this.hiddenBadge.textContent = `document.hidden: ${!isVisible}`; // Actualiza contenido en el DOM
                this.hiddenBadge.className = isVisible ? 'badge badge-emerald' : 'badge badge-purple';
            }

            // Actualizamos contador de cambios de pestaña
            if (this.switchCountEl) {
                this.switchCountEl.textContent = AppState.vcLab.switchCount; // Actualiza contenido en el DOM
            }

            // Actualizamos interfaz del reproductor inteligente
            if (this.playerTitle && this.playerSub && this.btnTogglePlayer) {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (AppState.vcLab.isPlaying) {
                    this.playerTitle.textContent = '▶️ Reproductor Inteligente: Reproduciendo'; // Actualiza contenido en el DOM
                    this.playerSub.textContent = 'Se pausará automáticamente si ocultas la pestaña.'; // Actualiza contenido en el DOM
                    this.btnTogglePlayer.textContent = '⏸️ Pausar Manual'; // Actualiza contenido en el DOM
                } else if (AppState.vcLab.pausedBySystem) {
                    this.playerTitle.textContent = '⏸️ Reproductor Inteligente: Pausado por Sistema'; // Actualiza contenido en el DOM
                    this.playerSub.textContent = 'Se reanudará automáticamente cuando la pestaña vuelva a estar visible.'; // Actualiza contenido en el DOM
                    this.btnTogglePlayer.textContent = '▶️ Reanudar'; // Actualiza contenido en el DOM
                } else {
                    this.playerTitle.textContent = '⏹️ Reproductor Inteligente: Pausado Manualmente'; // Actualiza contenido en el DOM
                    this.playerSub.textContent = 'Respetando pausa manual del usuario (no se reanudará solo).'; // Actualiza contenido en el DOM
                    this.btnTogglePlayer.textContent = '▶️ Reanudar'; // Actualiza contenido en el DOM
                }
            }
        },

        // Registra un evento con marca temporal en el terminal del laboratorio
        log(message) {
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (!this.terminal) return;

            // Instancia Date en la constante now para gestionar su ciclo de vida o datos.
            const now = new Date();
            // Declara la constante timeStr con su valor inicial para utilizarla en este bloque lógico.
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            // Crea dinámicamente un elemento DOM en line para insertarlo sin inyectar HTML inseguro.
            const line = document.createElement('div');
            line.className = 'vc-log-line';
            line.innerHTML = `
                <span class="vc-log-time">[${timeStr}]</span>
                <span>${message}</span>
            `;

            this.terminal.appendChild(line);
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    // Función de inicialización general al cargar el documento
    function startApplication() {
        // Iniciamos navegación de diapositivas
        // El motor común ya controla las diapositivas.
        // Iniciamos el laboratorio interactivo de visibilitychange
        VCLabController.init();
    }

    // Esperamos a que el DOM esté listo si aún se encuentra cargando
    if (document.readyState === 'loading') {
        // Registra el manejador del evento "DOMContentLoaded" sobre document para responder a la interacción sin bloquear el hilo.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();
