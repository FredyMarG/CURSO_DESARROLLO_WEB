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
                    const statusText = e.matches ? 'CUMPLE (matches: true)' : 'DEJÓ DE CUMPLIR (matches: false)';
                    this.log(`⚡ [Evento 'change'] ${item.name}: ${statusText}`);
                });
            });
        },

        // Actualiza el aspecto de una tarjeta de consulta según su estado booleano
        updateCardUI(item, matches, isEvent) {
            // Buscamos los elementos del DOM de la tarjeta
            const cardEl = document.getElementById(item.cardId);
            // Obtiene la referencia DOM (badgeEl) para leer o actualizar su estado en la interfaz.
            const badgeEl = document.getElementById(item.badgeId);
            // Obtiene la referencia DOM (countEl) para leer o actualizar su estado en la interfaz.
            const countEl = document.getElementById(item.countId);

            // Si los elementos existen en el DOM
            if (cardEl && badgeEl) {
                // Si la consulta coincide actualmente
                if (matches) {
                    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                    cardEl.classList.add('active');
                    badgeEl.className = 'mq-badge-match is-true';
                    badgeEl.textContent = 'matches: true'; // Actualiza contenido en el DOM
                } else {
                    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                    cardEl.classList.remove('active');
                    badgeEl.className = 'mq-badge-match is-false';
                    badgeEl.textContent = 'matches: false'; // Actualiza contenido en el DOM
                }
            }

            // Actualizamos el contador de eventos si corresponde
            if (countEl) {
                // Declara la constante count con su valor inicial para utilizarla en este bloque lógico.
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
                // Declara la constante height con su valor inicial para utilizarla en este bloque lógico.
                const height = window.innerHeight;

                // Actualizamos los textos de ancho y alto
                if (this.resWidth) this.resWidth.textContent = width;
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (this.resHeight) this.resHeight.textContent = height;

                // Calculamos el porcentaje visual para la barra de 0 a 1600px
                const barPercent = Math.min(Math.max((width / 1600) * 100, 10), 100);
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (this.barFill) {
                    this.barFill.style.width = `${barPercent}%`;
                }

                // Determinamos la etiqueta de categoría de dispositivo
                if (this.deviceLabel) {
                    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
                // Registra el manejador del evento "click" sobre this.btnSimMobile para responder a la interacción sin bloquear el hilo.
                this.btnSimMobile.addEventListener('click', () => {
                    this.simulateWidth(375, 'Móvil (375px)');
                });
            }

            // Botón para simular resolución tablet de 768px
            if (this.btnSimTablet) {
                // Registra el manejador del evento "click" sobre this.btnSimTablet para responder a la interacción sin bloquear el hilo.
                this.btnSimTablet.addEventListener('click', () => {
                    this.simulateWidth(768, 'Tablet (768px)');
                });
            }

            // Botón para simular resolución de escritorio de 1200px
            if (this.btnSimDesktop) {
                // Registra el manejador del evento "click" sobre this.btnSimDesktop para responder a la interacción sin bloquear el hilo.
                this.btnSimDesktop.addEventListener('click', () => {
                    this.simulateWidth(1200, 'Escritorio (1200px)');
                });
            }

            // Botón para restablecer la medición real del viewport físico
            if (this.btnSimReal) {
                // Registra el manejador del evento "click" sobre this.btnSimReal para responder a la interacción sin bloquear el hilo.
                this.btnSimReal.addEventListener('click', () => {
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

        // Simula visualmente el comportamiento de las tarjetas ante un ancho específico
        simulateWidth(targetWidth, labelName) {
            // Guardamos el ancho simulado en el estado
            AppState.mqLab.emulatedWidth = targetWidth;

            // Evaluamos lógicamente cada regla según el ancho simulado
            this.queries.forEach(item => {
                // Declara la variable simulatedMatch con su valor inicial para utilizarla en este bloque lógico.
                let simulatedMatch = false;

                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
            // Declara la constante timeStr con su valor inicial para utilizarla en este bloque lógico.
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
