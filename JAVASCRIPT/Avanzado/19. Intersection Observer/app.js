/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: INTERSECTION OBSERVER API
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
        // Modo de visualización: 'slides' (presentación) o 'guide' (documento continuo)
        viewMode: 'slides',
        // Indicador booleano para activar o silenciar efectos sonoros
        overviewOpen: false,

        // Estado del laboratorio interactivo de Intersection Observer
        ioLab: {
            // Umbral o arreglo de umbrales activo en el observador real
            threshold: [0, 0.25, 0.5, 0.75, 1],
            // Margen de raíz activo para expandir o contraer el marco de detección
            rootMargin: '0px',
            // Referencia a la instancia activa de IntersectionObserver
            observer: null
        }
    };

    /* ==========================================================================
       2. MÓDULO DE AUDIO: SINTETIZADOR PROCEDURAL (Web Audio API)
       ========================================================================== */
    // Generador de efectos de sonido procedurales sin archivos de audio externos

    /* ==========================================================================
       3. CONTROLADOR DE NAVEGACIÓN DE DIAPOSITIVAS (SlideNavigation)
       ========================================================================== */
    // Orquesta la paginación, barra de progreso, atajos de teclado y modal de índice
    // La navegación pertenece al motor compartido slides.js; conserva la simulación.

    /* ==========================================================================
       4. CONTROLADOR DEL LABORATORIO INTERACTIVO DE INTERSECTION OBSERVER
       ========================================================================== */
    // Implementa un IntersectionObserver REAL sobre un contenedor scrolleable del DOM
    const IOLabController = {
        // Inicializa referencias, eventos y crea el observador nativo
        init() {
            // Contenedor scrollable que actúa como root del observador
            this.scrollViewport = document.getElementById('ioScrollViewport');
            // Terminal de logs del laboratorio
            this.terminal = document.getElementById('ioLogTerminal');

            // Mapa de los 3 elementos objetivo vigilados y sus elementos de métricas
            this.targets = [
                {
                    el: document.getElementById('ioTarget1'),
                    badge: document.getElementById('badgeIo1'),
                    ratioText: document.getElementById('ratioText1'),
                    ratioBar: document.getElementById('ratioBar1'),
                    name: 'Objetivo #1'
                },
                {
                    el: document.getElementById('ioTarget2'),
                    badge: document.getElementById('badgeIo2'),
                    ratioText: document.getElementById('ratioText2'),
                    ratioBar: document.getElementById('ratioBar2'),
                    name: 'Objetivo #2'
                },
                {
                    el: document.getElementById('ioTarget3'),
                    badge: document.getElementById('badgeIo3'),
                    ratioText: document.getElementById('ratioText3'),
                    ratioBar: document.getElementById('ratioBar3'),
                    name: 'Objetivo #3'
                }
            ];

            // Referencias de botones de configuración de threshold
            this.btnThresh0 = document.getElementById('btnThresh0');
            this.btnThresh05 = document.getElementById('btnThresh05');
            this.btnThresh1 = document.getElementById('btnThresh1');
            this.btnThreshArray = document.getElementById('btnThreshArray');

            // Referencias de botones de configuración de rootMargin
            this.btnMargin0 = document.getElementById('btnMargin0');
            this.btnMarginPos = document.getElementById('btnMarginPos');
            this.btnMarginNeg = document.getElementById('btnMarginNeg');

            // Referencias de botones de utilidad
            this.btnResetScroll = document.getElementById('btnResetScroll');
            this.btnClearLogs = document.getElementById('btnClearIoLogs');

            // Vinculamos los clics de todos los botones del panel
            this.bindControls();
            // Creamos y arrancamos la primera instancia de IntersectionObserver
            this.createObserver();
        },

        // Destruye cualquier observador previo y crea uno nuevo con las opciones activas
        createObserver() {
            // Si ya existe un observador activo, lo desconectamos limpiamente para evitar fugas
            if (AppState.ioLab.observer) {
                AppState.ioLab.observer.disconnect();
            }

            // Validamos que el contenedor root exista en el DOM
            if (!this.scrollViewport || typeof window.IntersectionObserver === 'undefined') return;

            // Construimos el objeto options con el root personalizado y los valores actuales
            const options = {
                // El marco de vigilancia es nuestra caja scrolleable en lugar de toda la ventana
                root: this.scrollViewport,
                // Margen de expansión o contracción configurado por el usuario
                rootMargin: AppState.ioLab.rootMargin,
                // Umbral o arreglo de umbrales configurado por el usuario
                threshold: AppState.ioLab.threshold
            };

            // Instanciamos el IntersectionObserver nativo del navegador
            const observer = new IntersectionObserver((entries) => {
                // Recorremos cada entrada reportada por el motor del navegador
                entries.forEach((entry) => {
                    // Buscamos la metadata visual asociada a este target
                    const item = this.targets.find(t => t.el === entry.target);
                    // Si no se encuentra, continuamos
                    if (!item) return;

                    // Calculamos el porcentaje redondeado de intersección
                    const pct = Math.round(entry.intersectionRatio * 100);

                    // Aplicamos o removemos la clase visual luminosa en la tarjeta objetivo
                    if (entry.isIntersecting) {
                        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                        item.el.classList.add('is-visible');
                        // Reproducimos un sonido sutil de confirmación al entrar
                    } else {
                        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
                        item.el.classList.remove('is-visible');
                    }

                    // Actualizamos el badge booleano de isIntersecting
                    if (item.badge) {
                        item.badge.textContent = `isIntersecting: ${entry.isIntersecting}`; // Actualiza contenido en el DOM
                        item.badge.className = entry.isIntersecting
                            ? 'io-badge-state is-true'
                            : 'io-badge-state is-false';
                    }

                    // Actualizamos el texto y la barra de progreso de intersectionRatio
                    if (item.ratioText) item.ratioText.textContent = `${pct}%`;
                    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                    if (item.ratioBar) item.ratioBar.style.width = `${pct}%`;

                    // Registramos la transición en el terminal de eventos
                    const estado = entry.isIntersecting ? 'ENTRÓ 🟢' : 'SALIÓ 🔴';
                    this.log(`${estado} ${item.name} -> ratio: ${pct}% (isIntersecting: ${entry.isIntersecting})`);
                });
            }, options);

            // Guardamos la instancia activa en el estado global
            AppState.ioLab.observer = observer;

            // Ponemos bajo vigilancia a cada uno de los 3 elementos objetivo
            this.targets.forEach((item) => {
                // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                if (item.el) {
                    observer.observe(item.el);
                }
            });
        },

        // Vincula los botones interactivos para cambiar options y controlar el scroll
        bindControls() {
            // Función auxiliar para actualizar threshold y reconstruir el observador
            const setThreshold = (value, label) => {
                AppState.ioLab.threshold = value;
                this.log(`⚙️ Nuevo threshold aplicado: ${label}`);
                this.createObserver();
            };

            // Función auxiliar para actualizar rootMargin y reconstruir el observador
            const setRootMargin = (value) => {
                AppState.ioLab.rootMargin = value;
                this.log(`📏 Nuevo rootMargin aplicado: "${value}"`);
                this.createObserver();
            };

            // Botones de threshold
            if (this.btnThresh0) this.btnThresh0.addEventListener('click', () => setThreshold(0, '0'));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.btnThresh05) this.btnThresh05.addEventListener('click', () => setThreshold(0.5, '0.5'));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.btnThresh1) this.btnThresh1.addEventListener('click', () => setThreshold(1.0, '1.0'));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.btnThreshArray) this.btnThreshArray.addEventListener('click', () => setThreshold([0, 0.25, 0.5, 0.75, 1], '[0, 0.25, 0.5, 0.75, 1]'));

            // Botones de rootMargin
            if (this.btnMargin0) this.btnMargin0.addEventListener('click', () => setRootMargin('0px'));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.btnMarginPos) this.btnMarginPos.addEventListener('click', () => setRootMargin('40px'));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (this.btnMarginNeg) this.btnMarginNeg.addEventListener('click', () => setRootMargin('-40px'));

            // Botón para devolver la caja scrolleable al tope superior
            if (this.btnResetScroll) {
                // Registra el manejador del evento "click" sobre this.btnResetScroll para responder a la interacción sin bloquear el hilo.
                this.btnResetScroll.addEventListener('click', () => {
                    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
                    if (this.scrollViewport) {
                        this.scrollViewport.scrollTo({ top: 0, behavior: 'smooth' });
                        this.log('⬆️ Scroll restablecido al inicio.');
                    }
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

        // Añade una línea con marca temporal al terminal del laboratorio
        log(message) {
            // Si no existe terminal en el DOM, salimos
            if (!this.terminal) return;

            // Generamos la hora actual en formato HH:MM:SS
            const now = new Date();
            // Declara la constante timeStr con su valor inicial para utilizarla en este bloque lógico.
            const timeStr = [
                String(now.getHours()).padStart(2, '0'),
                String(now.getMinutes()).padStart(2, '0'),
                String(now.getSeconds()).padStart(2, '0')
            ].join(':');

            // Creamos el elemento div de la línea
            const line = document.createElement('div');
            line.className = 'io-log-line';

            // Rellenamos con la marca temporal y el mensaje
            line.innerHTML = `
                <span class="io-log-time">[${timeStr}]</span>
                <span>${message}</span>
            `;

            // Insertamos al final del terminal
            this.terminal.appendChild(line);
            // Desplazamos el scroll del terminal automáticamente al último mensaje
            this.terminal.scrollTop = this.terminal.scrollHeight;
        }
    };

    /* ==========================================================================
       5. ARRANQUE DE LA APLICACIÓN (DOM READY)
       ========================================================================== */
    // Función de inicialización general
    function startApplication() {
        // Iniciamos navegación de diapositivas
        // El motor común ya controla las diapositivas.
        // Iniciamos el laboratorio interactivo de Intersection Observer
        IOLabController.init();
    }

    // Verificamos si el DOM ya terminó de cargarse
    if (document.readyState === 'loading') {
        // Registra el manejador del evento "DOMContentLoaded" sobre document para responder a la interacción sin bloquear el hilo.
        document.addEventListener('DOMContentLoaded', startApplication);
    } else {
        startApplication();
    }
})();
