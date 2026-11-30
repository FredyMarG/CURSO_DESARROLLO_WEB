/* Presentación progresiva sin dependencias. El contenido está en el HTML y sigue legible sin JavaScript. */
(function (root) {
    'use strict';

    // Separa la posición de la competencia: visitar o terminar una presentación no equivale a dominar el tema.
    const prefix = 'curso_presentacion_v1:';
    const legacyKey = 'curso_web_progress';

    /**
     * Lee una posición guardada sin propagar errores de datos o permisos.
     * @param {Storage} storage Almacenamiento de la página actual.
     * @param {string} id Identificador estable del módulo.
     * @param {number} count Número de láminas disponibles.
     * @returns {{index: number, complete: boolean}} Estado acotado al contenido vigente.
     */
    function load(storage, id, count) {
        try {
            // JSON.parse puede fallar si se alteró el valor. Las comprobaciones también rechazan números negativos.
            const saved = JSON.parse(storage.getItem(prefix + id));
            if (Number.isInteger(saved?.index) && saved.index >= 0 && saved.index < count) {
                return { index: saved.index, complete: saved.complete === true };
            }
        } catch { /* El modo privado puede impedir leer; empezar sigue siendo posible. */ }
        return { index: 0, complete: false };
    }

    /**
     * Guarda el avance de lectura. Las excepciones de cuota no bloquean el control de la presentación.
     * @param {Storage} storage Almacenamiento disponible.
     * @param {string} id Identificador estable del módulo.
     * @param {{index: number, complete: boolean}} state Estado que resultó de una acción explícita.
     */
    function save(storage, id, state) {
        try {
            // Serializar un objeto mantiene juntos el índice y el estado de lectura.
            storage.setItem(prefix + id, JSON.stringify(state));
        } catch { /* La navegación sigue activa durante esta sesión. */ }
    }

    /**
     * Añade controles nativos a una presentación. Fuera del navegador se exporta el lector para probarlo.
     * @param {HTMLElement} deck Contenedor de las láminas y área de navegación.
     * @param {Storage} storage Almacenamiento del documento.
     */
    function mount(deck, storage) {
        // Solo se seleccionan láminas declaradas; los demás contenidos conservan su visibilidad.
        const slides = [...deck.querySelectorAll('[data-course-slide]')];
        const controls = deck.querySelector('[data-course-controls]');
        const id = deck.dataset.courseDeck;
        if (!id || !controls || !slides.length) return;

        // La posición persiste y el estado de evaluación de otros componentes se conserva.
        let state = load(storage, id, slides.length);
        const previous = controls.querySelector('[data-course-previous]');
        const next = controls.querySelector('[data-course-next]');
        const complete = controls.querySelector('[data-course-complete]');
        const counter = controls.querySelector('[data-course-position]');
        if (!previous || !next || !complete || !counter) return;

        /**
         * Refleja el mismo estado en la visibilidad, los botones y el aviso accesible.
         * @param {boolean} focus Indica si un desplazamiento explícito debe enfocar el título nuevo.
         */
        function render(focus) {
            // hidden retira láminas anteriores del flujo visual y del árbol accesible.
            slides.forEach((slide, index) => { slide.hidden = index !== state.index; });
            previous.disabled = state.index === 0;
            next.disabled = state.index === slides.length - 1;
            complete.disabled = state.index !== slides.length - 1 || state.complete;
            counter.textContent = 'Diapositiva ' + (state.index + 1) + ' de ' + slides.length +
                (state.complete ? ' · lectura completada' : '');
            if (focus) {
                // El título tiene tabindex=-1. Recibe foco tras navegar sin crear un paso extra de Tab.
                slides[state.index].querySelector('h3')?.focus({ preventScroll: true });
            }
        }

        /** Desplaza una lámina y rechaza los movimientos fuera de la presentación. */
        function move(offset) {
            const index = state.index + offset;
            if (index < 0 || index >= slides.length) return;
            state = { ...state, index };
            save(storage, id, state);
            render(true);
        }

        // Los botones conservan el comportamiento estándar de teclado y lector de pantalla.
        previous.addEventListener('click', () => move(-1));
        next.addEventListener('click', () => move(1));
        complete.addEventListener('click', () => {
            // Completar requiere una acción explícita y no altera puntuaciones ni registros de dominio.
            if (state.index !== slides.length - 1) return;
            state = { ...state, complete: true };
            save(storage, id, state);
            render(false);
        });
        controls.hidden = false;
        render(false);
    }

    // Node usa el lector y escritor como funciones puras en las pruebas del estado.
    if (typeof module === 'object' && module.exports) module.exports = { load, save };
    if (!root.document) return;

    // El getter de localStorage también puede lanzar. Un objeto vacío deja que load y save usen sus alternativas.
    let storage = {};
    try { storage = root.localStorage; } catch {}
    root.document.querySelectorAll('[data-course-deck]').forEach(deck => mount(deck, storage));

    // El índice reconoce el progreso anterior y el de las presentaciones nuevas sin convertir ni borrar claves.
    let oldProgress = {};
    try { oldProgress = JSON.parse(storage.getItem(legacyKey)) || {}; } catch {}
    root.document.querySelectorAll('[data-course-progress]').forEach(note => {
        const id = note.dataset.courseProgress;
        // Las primeras presentaciones guardaban solo los dos segmentos finales de la ruta.
        const legacyId = id.split('/').slice(-2).join('/');
        const oldEntry = Object.hasOwn(oldProgress, id) ? oldProgress[id]
            : Object.hasOwn(oldProgress, legacyId) ? oldProgress[legacyId] : null;
        const position = load(storage, id, Number.MAX_SAFE_INTEGER);
        note.textContent = oldEntry?.readingCompleted || oldEntry?.completed || position.complete ? 'Lectura completada'
            : oldEntry || position.index > 0 ? 'En progreso' : 'Pendiente';
    });
})(globalThis);
