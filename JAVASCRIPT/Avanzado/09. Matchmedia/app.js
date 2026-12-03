/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: WINDOW.MATCHMEDIA()
 * ARCHIVO: app.js
 * CONTROLADOR PRINCIPAL DE DIAPOSITIVAS, LABORATORIO RESPONSIVE Y SONIDO
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

(function () {
    // Activamos el modo estricto de ECMAScript para asegurar buenas prácticas y evitar variables globales no declaradas
    'use strict'; // Activa el modo estricto de JavaScript

    /* ==========================================================================
       1. ESTADO GLOBAL DE LA APLICACIÓN (AppState)
       ========================================================================== */
    // Objeto centralizado que administra el estado reactivo del visor y del laboratorio interactivo
    const AppState = {
        // Índice de la diapositiva actualmente mostrada (del 1 al 11)
        currentSlide: 1,
        // Número total de diapositivas interactivas definidas en el documento
        totalSlides: 12,
        // Modo de visualización actual: 'slides' para presentación o 'guide' para lectura continua
        viewMode: 'slides',
        // Indicador booleano para habilitar o silenciar los efectos del sintetizador de audio
        soundEnabled: true,
        // Estado booleano de visibilidad de la ventana modal con la cuadrícula de diapositivas
        overviewOpen: false,

        // Estado del laboratorio de Media Queries interactivas
        mqLab: {
            // Modo de emulación activo: false para ventana real o número de píxeles emulados
            emulatedWidth: null,
            // Registro de contadores de eventos 'change' disparados por cada consulta
            counts: {
                // Contador para la consulta de móviles
                mobile: 0,
                // Contador para la consulta de tabletas
                tablet: 0,
                // Contador para la consulta de computadoras de escritorio
                desktop: 0,
                // Contador para la consulta de modo oscuro del sistema
                dark: 0,
                // Contador para la consulta de orientación horizontal
                landscape: 0,
                // Contador para la consulta de puntero fino de ratón
                pointer: 0
            }
        }
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */
    // Generador de audio sin dependencias externas mediante síntesis de ondas
    const SoundFX = {
        // Variable para almacenar la instancia única de AudioContext
        ctx: null,

        // Método de inicialización segura del contexto tras la primera acción del usuario
        init() {
            // Verificamos si el contexto aún no ha sido instanciado y existe compatibilidad
            if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
                // Obtenemos la referencia a la clase constructora estándar o con prefijo
                const AudioConstructor = window.AudioContext || window.webkitAudioContext;
                // Instanciamos el contexto de audio del navegador
                this.ctx = new AudioConstructor();
            }
        },

        // Sonido armónico suave para transiciones de diapositiva
        slide() {
            // Verificamos que el usuario tenga el sonido habilitado
            if (!AppState.soundEnabled) return;
            // Inicializamos el contexto si aún no existe
            this.init();
            // Salimos de inmediato si el navegador no soporta Web Audio API
            if (!this.ctx) return;

            // Reanudamos el contexto en caso de que esté suspendido por políticas de ahorro de energía
            if (this.ctx.state === 'suspended') {
                // Reanudamos de forma asíncrona
                this.ctx.resume();
            }

            // Creamos un oscilador para generar la onda periódica
            const osc = this.ctx.createOscillator();
            // Creamos un nodo de ganancia para modelar la envolvente de volumen
            const gain = this.ctx.createGain();

            // Configuramos una forma de onda senoidal suave y agradable
            osc.type = 'sine';
            // Obtenemos el tiempo actual del reloj del motor de audio
            const now = this.ctx.currentTime;

            // Fijamos la frecuencia inicial en 320 Hz
            osc.frequency.setValueAtTime(320, now);
            // Efectuamos una rampa exponencial ascendente hasta 480 Hz en 120 milisegundos
            osc.frequency.exponentialRampToValueAtTime(480, now + 0.12);

            // Fijamos el volumen inicial en cero absoluto
            gain.gain.setValueAtTime(0.001, now);
            // Rampa lineal rápida de ataque a volumen audible
            gain.gain.linearRampToValueAtTime(0.08, now + 0.02);
            // Decaimiento exponencial suave hasta extinguirse en 180 milisegundos
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

            // Conectamos el oscilador al nodo de ganancia
            osc.connect(gain);
            // Conectamos la ganancia a los altavoces o auriculares del dispositivo
            gain.connect(this.ctx.destination);

            // Iniciamos la oscilación inmediatamente
            osc.start(now);
            // Detenemos el generador al culminar los 180 milisegundos
            osc.stop(now + 0.18);
        },

        // Sonido de clic sutil para botones y controles de interfaz
        click() {
            // Si el sonido está apagado, salimos
            if (!AppState.soundEnabled) return;
            // Inicializamos el contexto
            this.init();
            // Si no hay soporte, abortamos
            if (!this.ctx) return;

            // Reanudamos el contexto si estuviera suspendido
            if (this.ctx.state === 'suspended') this.ctx.resume();

            // Creamos el oscilador de audio
            const osc = this.ctx.createOscillator();
            // Creamos el nodo de volumen
            const gain = this.ctx.createGain();

            // Usamos onda triangular de ataque percusivo
            osc.type = 'triangle';
            // Tiempo actual
            const now = this.ctx.currentTime;

            // Frecuencia fija aguda de 600 Hz
            osc.frequency.setValueAtTime(600, now);
            // Volumen inicial
            gain.gain.setValueAtTime(0.05, now);
            // Desvanecimiento veloz en 40 milisegundos
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

            // Conexión del circuito de audio
            osc.connect(gain);
            // Salida de audio
            gain.connect(this.ctx.destination);

            // Disparo instantáneo
            osc.start(now);
            // Parada inmediata
            osc.stop(now + 0.04);
        },

        // Tono brillante al disparar un evento reactivo de cambio de breakpoint
        matchEvent() {
            // Verificamos que el sonido esté encendido
            if (!AppState.soundEnabled) return;
            // Aseguramos contexto activo
            this.init();
            // Salida si no hay soporte
            if (!this.ctx) return;

            // Reanudar contexto si está pausado
            if (this.ctx.state === 'suspended') this.ctx.resume();

            // Creamos el oscilador
            const osc = this.ctx.createOscillator();
            // Creamos el nodo de ganancia
            const gain = this.ctx.createGain();

            // Onda senoidal pura
            osc.type = 'sine';
            // Marca de tiempo
            const now = this.ctx.currentTime;

            // Frecuencia inicial en tono medio (520 Hz)
            osc.frequency.setValueAtTime(520, now);
            // Modulación en rampa hacia un tono más agudo (880 Hz)
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.15);

            // Volumen inicial
            gain.gain.setValueAtTime(0.06, now);
            // Decaimiento natural
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);

            // Conectamos componentes
            osc.connect(gain);
            // Conexión a bocinas
            gain.connect(this.ctx.destination);

            // Ejecución
            osc.start(now);
            // Finalización
            osc.stop(now + 0.15);
        }
    };

    /* ==========================================================================
       3. CONTROLADOR DE DIAPOSITIVAS Y NAVEGACIÓN (SlideNavigation)
       ========================================================================== */
    // Objeto encargado de orquestar la paginación, teclado, pantalla completa e indicadores
    // La navegación pertenece al motor compartido slides.js; este archivo conserva solo la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE MATCHMEDIA (MQLabController)
       ========================================================================== */
    // Gestiona los monitores en tiempo real, eventos 'change', tarjetas y simulador de anchos
    const MQLabController = {
        // Inicializa el laboratorio y registra las Media Queries nativas del navegador
        init() {
            // Referencias del panel del medidor de resolución
            this.resWidth = document.getElementById('mqResWidth');
            this.resHeight = document.getElementById('mqResHeight');
            this.deviceLabel = document.getElementById('mqDeviceLabel');
            this.barFill = document.getElementById('mqViewportBarFill');

            // Terminal de registro de eventos
            this.terminal = document.getElementById('mqLogTerminal');

            // Botones de controles de simulación
            this.btnSimMobile = document.getElementById('btnSimMobile');
            this.btnSimTablet = document.getElementById('btnSimTablet');
            this.btnSimDesktop = document.getElementById('btnSimDesktop');
            this.btnSimReal = document.getElementById('btnSimReal');
            this.btnClearLogs = document.getElementById('btnClearMqLogs');

            // Definimos la configuración de las 6 Media Queries que serán monitoreadas
            this.queries = [
                {
                    key: 'mobile',
                    cardId: 'cardMqMobile',
                    badgeId: 'badgeMqMobile',
                    countId: 'countMqMobile',
                    rule: '(max-width: 599px)',
                    name: 'Móvil Estrecho',
                    mql: window.matchMedia('(max-width: 599px)')
                },
                {
                    key: 'tablet',
                    cardId: 'cardMqTablet',
                    badgeId: 'badgeMqTablet',
                    countId: 'countMqTablet',
                    rule: '(min-width: 600px) and (max-width: 1023px)',
                    name: 'Tablet / Portátil',
                    mql: window.matchMedia('(min-width: 600px) and (max-width: 1023px)')
                },
                {
                    key: 'desktop',
                    cardId: 'cardMqDesktop',
                    badgeId: 'badgeMqDesktop',
                    countId: 'countMqDesktop',
                    rule: '(min-width: 1024px)',
                    name: 'Escritorio Amplio',
                    mql: window.matchMedia('(min-width: 1024px)')
                },
                {
                    key: 'dark',
                    cardId: 'cardMqDark',
                    badgeId: 'badgeMqDark',
                    countId: 'countMqDark',
                    rule: '(prefers-color-scheme: dark)',
                    name: 'Tema Oscuro del Sistema',
                    mql: window.matchMedia('(prefers-color-scheme: dark)')
                },
                {
                    key: 'landscape',
                    cardId: 'cardMqLandscape',
                    badgeId: 'badgeMqLandscape',
                    countId: 'countMqLandscape',
                    rule: '(orientation: landscape)',
                    name: 'Orientación Horizontal',
                    mql: window.matchMedia('(orientation: landscape)')
                },
                {
                    key: 'pointer',
                    cardId: 'cardMqPointer',
                    badgeId: 'badgeMqPointer',
                    countId: 'countMqPointer',
                    rule: '(pointer: fine)',
                    name: 'Ratón Preciso (Fine Pointer)',
                    mql: window.matchMedia('(pointer: fine)')
                }
            ];

            // Suscribimos cada Media Query y realizamos su evaluación inicial obligatoria
            this.setupMediaQueries();
            // Vinculamos la actualización continua del visor del viewport
            this.bindViewportMeter();
            // Vinculamos los botones de emulación y limpieza
            this.bindControls();
            // Log de bienvenida inicial en el terminal del laboratorio
            this.log('Sistema de monitoreo reactivo listo. Redimensiona tu ventana para ver eventos en vivo.');
        },

        // Configura los oyentes y ejecuta la evaluación inicial para cada consulta
        setupMediaQueries() {
            // Iteramos sobre las consultas definidas
            this.queries.forEach(item => {
                // Evaluamos el estado inicial de inmediato usando .matches
                this.updateCardUI(item, item.mql.matches, false);

                // Registramos el manejador oficial de eventos mediante addEventListener("change")
                item.mql.addEventListener('change', (e) => {
                    // Incrementamos el contador de disparos para esta regla
                    AppState.mqLab.counts[item.key]++;
                    // Actualizamos la tarjeta con el nuevo estado booleano
                    this.updateCardUI(item, e.matches, true);
                    // Disparamos sonido armónico de detección de cambio
                    SoundFX.matchEvent();
                    // Registramos la notificación en el terminal interactivo
                    const statusText = e.matches ? 'CUMPLE (matches: true)' : 'DEJÓ DE CUMPLIR (matches: false)';
                    this.log(`⚡ [Evento 'change'] ${item.name}: ${statusText}`);
                });
            });
        },

        // Actualiza el aspecto de una tarjeta de consulta según su estado booleano
        updateCardUI(item, matches, isEvent) {
            // Buscamos los elementos del DOM de la tarjeta
            const cardEl = document.getElementById(item.cardId);
            const badgeEl = document.getElementById(item.badgeId);
            const countEl = document.getElementById(item.countId);

            // Si los elementos existen en el DOM
            if (cardEl && badgeEl) {
                // Si la consulta coincide actualmente
                if (matches) {
                    cardEl.classList.add('active');
                    badgeEl.className = 'mq-badge-match is-true';
                    badgeEl.textContent = 'matches: true'; // Actualiza contenido en el DOM
                } else {
                    cardEl.classList.remove('active');
                    badgeEl.className = 'mq-badge-match is-false';
                    badgeEl.textContent = 'matches: false'; // Actualiza contenido en el DOM
                }
            }

            // Actualizamos el contador de eventos si corresponde
            if (countEl) {
                const count = AppState.mqLab.counts[item.key] || 0;
                countEl.textContent = `${count} ${count === 1 ? 'evento' : 'eventos'}`; // Actualiza contenido en el DOM
            }
        },

        // Mantiene actualizado el indicador numérico de dimensiones y la barra de ancho
        bindViewportMeter() {
            // Función interna para refrescar métricas
            const refreshMeter = () => {
                // Leemos las dimensiones reales del viewport
                const width = AppState.mqLab.emulatedWidth || window.innerWidth;
                const height = window.innerHeight;

                // Actualizamos los textos de ancho y alto
                if (this.resWidth) this.resWidth.textContent = width;
                if (this.resHeight) this.resHeight.textContent = height;

                // Calculamos el porcentaje visual para la barra de 0 a 1600px
                const barPercent = Math.min(Math.max((width / 1600) * 100, 10), 100);
                if (this.barFill) {
                    this.barFill.style.width = `${barPercent}%`;
                }

                // Determinamos la etiqueta de categoría de dispositivo
                if (this.deviceLabel) {
                    if (width < 600) {
                        this.deviceLabel.textContent = '📱 Móvil'; // Actualiza contenido en el DOM
                        this.deviceLabel.className = 'badge badge-purple';
                    } else if (width < 1024) {
                        this.deviceLabel.textContent = '💻 Tablet'; // Actualiza contenido en el DOM
                        this.deviceLabel.className = 'badge badge-cyan';
                    } else {
                        this.deviceLabel.textContent = '🖥️ Escritorio'; // Actualiza contenido en el DOM
                        this.deviceLabel.className = 'badge badge-emerald';
                    }
                }
            };

            // Ejecutamos inmediatamente
            refreshMeter();
            // Escuchamos redimensionamiento para actualizar únicamente el medidor visual
            window.addEventListener('resize', refreshMeter);
        },

        // Vincula los botones de control interactivo del laboratorio
        bindControls() {
            // Botón para simular resolución móvil de 375px
            if (this.btnSimMobile) {
                this.btnSimMobile.addEventListener('click', () => {
                    SoundFX.click();
                    this.simulateWidth(375, 'Móvil (375px)');
                });
            }

            // Botón para simular resolución tablet de 768px
            if (this.btnSimTablet) {
                this.btnSimTablet.addEventListener('click', () => {
                    SoundFX.click();
                    this.simulateWidth(768, 'Tablet (768px)');
                });
            }

            // Botón para simular resolución de escritorio de 1200px
            if (this.btnSimDesktop) {
                this.btnSimDesktop.addEventListener('click', () => {
                    SoundFX.click();
                    this.simulateWidth(1200, 'Escritorio (1200px)');
                });
            }

            // Botón para restablecer la medición real del viewport físico
            if (this.btnSimReal) {
                this.btnSimReal.addEventListener('click', () => {
                    SoundFX.click();
                    AppState.mqLab.emulatedWidth = null;
                    // Reevaluamos tarjetas con las instancias reales
                    this.queries.forEach(item => {
                        this.updateCardUI(item, item.mql.matches, false);
                    });
                    this.log('🔄 Modo de medición restablecido al ancho real del navegador.');
                    // Disparamos actualización del medidor
                    window.dispatchEvent(new Event('resize'));
                });
            }

            // Botón para limpiar los mensajes del terminal
            if (this.btnClearLogs) {
                this.btnClearLogs.addEventListener('click', () => {
                    SoundFX.click();
                    if (this.terminal) {
                        this.terminal.innerHTML = ''; // Actualiza contenido en el DOM
                        this.log('🧹 Terminal de eventos limpiado.');
                    }
                });
            }
        },

        // Simula visualmente el comportamiento de las tarjetas ante un ancho específico
        simulateWidth(targetWidth, labelName) {
            // Guardamos el ancho simulado en el estado
            AppState.mqLab.emulatedWidth = targetWidth;

            // Evaluamos lógicamente cada regla según el ancho simulado
            this.queries.forEach(item => {
                let simulatedMatch = false;

                if (item.key === 'mobile') {
                    simulatedMatch = targetWidth <= 599;
                } else if (item.key === 'tablet') {
                    simulatedMatch = targetWidth >= 600 && targetWidth <= 1023;
                } else if (item.key === 'desktop') {
                    simulatedMatch = targetWidth >= 1024;
                } else {
                    // Para preferencias de hardware o sistema mantenemos la lectura nativa
                    simulatedMatch = item.mql.matches;
                }

                // Incrementamos contador
                AppState.mqLab.counts[item.key]++;
                // Actualizamos tarjeta
                this.updateCardUI(item, simulatedMatch, true);
            });

            // Emitimos sonido de evento
            SoundFX.matchEvent();
            // Registramos en el terminal
            this.log(`🎯 [Simulador] Ancho fijado a ${labelName}. Evaluadas consultas dinámicas.`);
            // Disparamos evento de resize para actualizar la barra y la etiqueta
            window.dispatchEvent(new Event('resize'));
        },

        // Registra una línea con marca de tiempo en el terminal visual del laboratorio
        log(message) {
            // Si el terminal no existe en el DOM, salimos
            if (!this.terminal) return;

            // Obtenemos la hora, minutos y segundos actuales con formato de dos dígitos
            const now = new Date();
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            // Creamos el contenedor de la línea
            const line = document.createElement('div');
            line.className = 'mq-log-line';

            // Marcado con marca de tiempo atenuada y texto del evento
            line.innerHTML = `
                <span class="mq-log-time">[${timeStr}]</span>
                <span>${message}</span>
            `;

            // Incorporamos la línea al terminal
            this.terminal.appendChild(line);
            // Hacemos scroll automático hacia el final del terminal
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE AUTOMÁTICO DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    // Función de inicialización invocada cuando el documento HTML está completamente parseado
    function startApplication() {
        // Inicializamos el controlador de navegación de diapositivas
        // El motor común ya controla las diapositivas.
        // Inicializamos el controlador del laboratorio interactivo de matchMedia
        MQLabController.init();
    }

    // Comprobamos si el DOM ya ha sido cargado o esperamos el evento DOMContentLoaded
    if (document.readyState === 'loading') {
        // Esperamos a que finalice el parseo del DOM
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        // Si ya está listo, arrancamos inmediatamente
        startApplication();
    }
})();
