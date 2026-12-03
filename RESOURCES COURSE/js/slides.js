/**
 * ============================================================================
 * MOTOR UNIFICADO DE PRESENTACIONES Y DIAPOSITIVAS (RESOURCES COURSE/js/slides.js)
 * ----------------------------------------------------------------------------
 * Consolida:
 *   1. Motor de diapositivas interactivas (carrusel, modo guía, atajos, índice).
 *   2. Controlador progresivo de presentaciones embebidas ([data-course-deck]).
 * ============================================================================
 */
/**
 * ============================================================================
 * MOTOR DE PRESENTACIONES INTERACTIVAS
 * Controla navegación de diapositivas, modo guía, índice rápido, sonido,
 * laboratorio en vivo, saltos rápidos, quiz interactivo y copia de código.
 * Documentación pedagógica LÍNEA POR LÍNEA en español.
 * ============================================================================
 */
(function () {
    // Activa el modo estricto para evitar errores silenciosos y malas prácticas en JS
    'use strict'; // Activa el modo estricto de JavaScript

    // Obtiene todas las secciones con clase .slide y las convierte en un Array real
    if (typeof document === 'undefined') return;
    const slides = Array.from(document.querySelectorAll('.slide'));
    // Almacena la cantidad total de diapositivas disponibles en la presentación
    const totalSlides = slides.length;
    // Índice de la diapositiva visible actualmente (inicia en 1)
    let currentSlide = 1;
    // Modo de visualización activo: 'slides' (diapositivas) o 'guide' (documento continuo)
    let viewMode = 'slides';
    // Bandera booleana que indica si los efectos de audio están activados
    const soundPreferenceKey = 'academy_slide_sound_enabled'; // Comparte la preferencia entre tecnologías.
    let soundEnabled = true; // Conserva el comportamiento aprobado si no existe una preferencia.
    try {
        soundEnabled = window.localStorage.getItem(soundPreferenceKey) !== 'false'; // Recupera la elección del estudiante.
    } catch {
        // El modo privado o file:// puede impedir el almacenamiento; la interfaz sigue funcionando.
    }

    // Monta los botones compartidos antes de resolver sus IDs y registrar eventos.
    // El marcador es optativo: las páginas antiguas conservan sus controles estáticos.
    const sharedActions = document.querySelector('[data-academy-slide-actions]'); // Localiza el punto de montaje de la plantilla.
    if (sharedActions) { // Solo interviene en módulos migrados explícitamente.
        // HTML constante del repositorio: no incorpora entradas externas ni del estudiante.
        sharedActions.insertAdjacentHTML('afterend', `<button class="nav-btn" id="btnGoLab">🧪 <span class="btn-text">Lab</span></button>
            <button class="nav-btn" id="btnToggleMode"><span id="modeIcon">📑</span> <span class="btn-text" id="modeText">Modo Guía</span></button>
            <button class="nav-btn" id="btnToggleSound"><span id="soundIcon">🔊</span></button>
            <button class="nav-btn" id="btnOverview">▦</button>
            <button class="nav-btn" id="btnFullscreen">⛶</button>`); // Inserta los controles con sus IDs históricos.
        sharedActions.remove(); // Retira el marcador para evitar montajes repetidos.
    }

    const sharedControls = document.querySelector('[data-academy-slide-controls]'); // Localiza los controles inferiores declarados por el módulo.
    if (sharedControls) {
        const showShortcutHint = sharedControls.dataset.academySlideControls === 'shortcuts'; // Conserva la variante con atajos visibles.
        const previous = showShortcutHint ? '⬅ Anterior' : '← Anterior'; // Mantiene el texto aprobado de cada variante.
        const next = showShortcutHint ? 'Siguiente ➡' : 'Siguiente →'; // Conserva la orientación de la flecha de avance.
        const middle = showShortcutHint
            ? '<span class="ctrl-hint">Flechas ← → · Tecla O</span>' // La variante de Git explica los atajos.
            : '<div class="dots-nav" id="dotsNav"></div>'; // La variante de HTML conserva el espacio del indicador.
        const overviewHeader = showShortcutHint ? '' : `<div class="overview-header">
            <h3>Mapa de diapositivas</h3>
            <button class="ctrl-btn" id="btnCloseOverview" type="button">✕ Cerrar</button>
        </div>`; // Conserva el encabezado aprobado de HTML y su control de cierre.
        sharedControls.insertAdjacentHTML('afterend', `<footer class="bottom-controls">
            <button class="ctrl-btn" id="btnPrev" type="button">${previous}</button>
            ${middle}
            <button class="ctrl-btn${showShortcutHint ? '' : ' primary'}" id="btnNext" type="button">${next}</button>
        </footer>
        <div class="overview-modal" id="overviewModal">
            ${overviewHeader}
            <div class="overview-grid" id="overviewGrid"></div>
        </div>`); // Inserta HTML fijo y conserva los identificadores que usa el motor.
        sharedControls.remove(); // Retira el punto de montaje después de sustituirlo.
    }

    // --- Referencias a elementos del DOM de la barra superior y controles ---
    // Barra de relleno que refleja el porcentaje de avance
    const progressBar = document.getElementById('progressBar');
    // Texto indicador del número actual sobre el total (ej. "1 / 8")
    const slideIndicator = document.getElementById('slideIndicator');
    // Botón inferior para retroceder una diapositiva
    const btnPrev = document.getElementById('btnPrev');
    // Botón inferior para avanzar una diapositiva
    const btnNext = document.getElementById('btnNext');
    // Botón superior para alternar entre Modo Slides y Modo Guía
    const btnToggleMode = document.getElementById('btnToggleMode');
    // Icono dentro del botón de cambio de modo
    const modeIcon = document.getElementById('modeIcon');
    // Texto descriptivo dentro del botón de cambio de modo
    const modeText = document.getElementById('modeText');
    // Botón superior para abrir o cerrar el índice general de diapositivas
    const btnOverview = document.getElementById('btnOverview');
    // Contenedor modal a pantalla completa del índice de diapositivas
    const overviewModal = document.getElementById('overviewModal');
    // Cuadrícula donde se inyectan dinámicamente las tarjetas del índice
    const overviewGrid = document.getElementById('overviewGrid');
    // Botón superior para activar o salir de pantalla completa
    const btnFullscreen = document.getElementById('btnFullscreen');
    // Botón superior para activar o silenciar los sonidos
    const btnToggleSound = document.getElementById('btnToggleSound');
    // Icono del altavoz dentro del botón de sonido
    const soundIcon = document.getElementById('soundIcon');
    // Botón superior de acceso directo a la diapositiva del Laboratorio
    const btnGoLab = document.getElementById('btnGoLab');

    // --- Sintetizador ligero de sonido usando Web Audio API ---
    const SoundFX = {
        // Contexto de audio reutilizable (se crea bajo demanda tras interacción del usuario)
        ctx: null,
        // Genera un tono breve que cambia suavemente de freqStart a freqEnd en dur segundos
        beep(freqStart, freqEnd, dur) {
            // Si el usuario silenció el audio, no produce sonido
            if (!soundEnabled) return;
            // Obtiene el constructor compatible de AudioContext
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            // Si el navegador no soporta Web Audio API, sale sin error
            if (!AudioCtx) return;
            // Inicializa el contexto de audio la primera vez
            if (!this.ctx) this.ctx = new AudioCtx();
            // Reanuda el contexto si el navegador lo pausó por política de autoplay
            if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); // Un bloqueo de audio no impide continuar la actividad.

            // Crea el oscilador (generador de onda) y el nodo de ganancia (volumen)
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            // Obtiene el instante exacto del reloj interno de audio
            const now = this.ctx.currentTime;
            // Selecciona onda senoidal suave
            osc.type = 'sine';
            // Fija la frecuencia inicial
            osc.frequency.setValueAtTime(freqStart, now);
            // Desliza exponencialmente la frecuencia hacia freqEnd
            osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
            // Volumen bajo (0.05) para no resultar molesto
            gain.gain.setValueAtTime(0.05, now);
            // Atenúa el volumen hasta casi cero para evitar chasquidos al detenerse
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            // Conecta oscilador -> ganancia -> altavoces del dispositivo
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            // Inicia y programa la parada automática del oscilador
            osc.start(now);
            osc.stop(now + dur);
        }
    };

    // --- Navegación principal entre diapositivas ---
    function goToSlide(n) {
        // Limita el número de diapositiva al rango válido [1, totalSlides]
        if (n < 1) n = 1;
        if (n > totalSlides) n = totalSlides;
        // Actualiza el estado global con la diapositiva seleccionada
        currentSlide = n;

        // Activa la clase .active solo en la diapositiva correspondiente
        slides.forEach((s, idx) => {
            s.classList.toggle('active', idx + 1 === currentSlide);
        });

        // Actualiza el ancho proporcional de la barra de progreso
        if (progressBar) progressBar.style.width = `${(currentSlide / totalSlides) * 100}%`;
        // Actualiza el texto del indicador numérico
        if (slideIndicator) slideIndicator.textContent = `${currentSlide} / ${totalSlides}`;
        // Deshabilita el botón Anterior en la primera diapositiva
        if (btnPrev) btnPrev.disabled = currentSlide === 1;
        // Deshabilita el botón Siguiente en la última diapositiva
        if (btnNext) btnNext.disabled = currentSlide === totalSlides;

        // Resalta también la tarjeta activa dentro del modal de índice (Overview)
        if (overviewGrid) {
            overviewGrid.querySelectorAll('.overview-item').forEach((item, idx) => {
                item.classList.toggle('active', idx + 1 === currentSlide);
            });
        }

        // La transición entre diapositivas se mantiene silenciosa al avanzar o retroceder.
        // En modo presentación desplaza suavemente el scroll al inicio de la página
        if (viewMode === 'slides') window.scrollTo({ top: 0, behavior: 'smooth' });
        // Alcanzar la última diapositiva registra lectura. La evaluación guarda su propia evidencia.
        if (currentSlide === totalSlides && totalSlides > 0) {
            saveProgress({ readingVisited: true });
        }
    }

    // --- Persistencia de progreso en localStorage ---
    // Construye una clave única basada en la ruta del módulo dentro del curso
    function getModuleKey() {
        // Git conserva la clave anterior durante la reorganización de niveles.
        if (document.body.dataset.gitModule) return document.body.dataset.gitModule + '/index.html';
        const modulePath = window.location.pathname; // Usa la ruta completa para distinguir vistas con el mismo nombre.
        const configuredKey = document.body.dataset.courseProgressKey; // Una clave explícita sobrevive a cambios de ruta.
        return configuredKey || modulePath.replace(/\/$/, '/index.html'); // Unifica las dos entradas del módulo por HTTP.
    }

    // Mezcla y guarda datos de avance (completado, puntaje de quiz) en localStorage
    function saveProgress(patch, fromReadingControls = false) {
        try { // Inicia bloque protegido contra errores
            // Lee el registro previo guardado en el navegador
            const raw = localStorage.getItem('curso_web_progress');
            // Parsea el JSON existente o inicia un objeto vacío
            let stored;
            try { stored = raw ? JSON.parse(raw) : null; } catch (error) {
                if (fromReadingControls) throw error; // El control de lectura respeta un historial que no puede interpretar.
                stored = null; // Un cuestionario puede recuperar el historial y guardar un resultado nuevo.
            }
            if (fromReadingControls && stored !== null && (typeof stored !== 'object' || Array.isArray(stored))) return false;
            const data = stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};
            // Obtiene el identificador del módulo actual
            const key = getModuleKey();
            // Fusiona marca de tiempo actual, datos previos y los nuevos cambios
            const timestamp = fromReadingControls ? {} : { updatedAt: Date.now() }; // La barra de lectura preserva la fecha de la evaluación anterior.
            data[key] = { ...data[key], ...patch, ...timestamp };
            // Persiste el objeto actualizado en localStorage
            localStorage.setItem('curso_web_progress', JSON.stringify(data));
            return true; // Permite confirmar la lectura desde los controles externos.
        } catch (_) {
            // Ignora errores si el navegador bloquea localStorage (ej. modo privado estricto)
            return false;
        }
    }

    // La interfaz de navegación comparte la clave y la persistencia del motor.
    window.AcademySlides = {
        // Los simuladores pueden saltar a su diapositiva sin duplicar la navegación.
        goToSlide,
        // Comparte la elección de sonido con los simuladores del curso.
        isSoundEnabled: () => soundEnabled,
        recordReading(complete = false) {
            const patch = { readingVisited: true }; // Registra lectura al cambiar de diapositiva.
            if (complete) patch.readingCompleted = true; // Una acción explícita acredita que se terminó de leer.
            return saveProgress(patch, true); // Conserva los datos anteriores del módulo y del resto del curso.
        },
    };

    // --- Construcción dinámica del modal de índice (Overview) ---
    if (overviewGrid) {
        slides.forEach((s, idx) => {
            // Crea un botón tipo tarjeta para cada diapositiva
            const btn = document.createElement('button');
            btn.className = 'overview-item';
            // Lee el título definido en data-title o usa un nombre genérico
            const title = s.dataset.title || `Diapositiva ${idx + 1}`;
            // Inserta número de slide y título
            btn.innerHTML = `<span class="overview-num">SLIDE ${idx + 1}</span><strong>${title}</strong>`; // Actualiza contenido en el DOM
            // Al hacer clic: vuelve a modo slides si estaba en guía, navega y cierra el modal
            btn.addEventListener('click', () => {
                if (viewMode === 'guide') toggleMode();
                goToSlide(idx + 1);
                overviewModal.classList.remove('open');
            });
            // Agrega la tarjeta a la cuadrícula del modal
            overviewGrid.appendChild(btn);
        });
    }

    // Alterna entre ver una diapositiva a la vez ('slides') o todas seguidas ('guide')
    function toggleMode() {
        viewMode = viewMode === 'slides' ? 'guide' : 'slides';
        // Actualiza las clases del <body> que controlan la visibilidad en CSS
        document.body.classList.toggle('mode-presentation', viewMode === 'slides');
        document.body.classList.toggle('mode-guide', viewMode === 'guide');
        // Cambia icono y texto del botón para reflejar el siguiente modo disponible
        if (modeIcon) modeIcon.textContent = viewMode === 'slides' ? '📑' : '🎞️';
        if (modeText) modeText.textContent = viewMode === 'slides' ? 'Modo Guía' : 'Diapositivas';
        SoundFX.beep(480, 360, 0.1);
    }

    // --- Asignación de eventos a los botones de la interfaz ---
    if (btnPrev) btnPrev.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (btnNext) btnNext.addEventListener('click', () => goToSlide(currentSlide + 1));
    if (btnToggleMode) btnToggleMode.addEventListener('click', toggleMode);
    if (btnOverview && overviewModal) {
        // Abre/cierra el modal al pulsar el botón de cuadrícula
        btnOverview.addEventListener('click', () => overviewModal.classList.toggle('open'));
        overviewModal.querySelector('#btnCloseOverview')?.addEventListener('click', () => {
            overviewModal.classList.remove('open'); // Cierra desde el control visible.
            btnOverview.focus(); // Devuelve el foco al control que abre el mapa.
        });
        // Cierra el modal si se hace clic en el fondo oscuro fuera de las tarjetas
        overviewModal.addEventListener('click', (e) => {
            if (e.target === overviewModal) overviewModal.classList.remove('open');
        });
    }
    if (btnToggleSound && soundIcon) {
        function renderSoundPreference() {
            soundIcon.textContent = soundEnabled ? '🔊' : '🔇'; // Representa la preferencia real.
            btnToggleSound.setAttribute('aria-label', 'Sonidos de la presentación'); // Proporciona nombre accesible estable.
            btnToggleSound.setAttribute('aria-pressed', String(soundEnabled)); // Comunica el estado a tecnologías de asistencia.
            btnToggleSound.title = soundEnabled ? 'Silenciar efectos de sonido' : 'Activar efectos de sonido'; // Explica la acción siguiente.
        }
        renderSoundPreference(); // Sincroniza el botón al abrir cualquier módulo.
        btnToggleSound.addEventListener('click', () => {
            soundEnabled = !soundEnabled; // Alterna únicamente efectos de la academia.
            try {
                window.localStorage.setItem(soundPreferenceKey, String(soundEnabled)); // Conserva la elección entre páginas.
            } catch {
                // Permite usar el control aunque el navegador no permita persistencia.
            }
            renderSoundPreference(); // Actualiza icono, etiqueta y estado accesible.
        });
        window.addEventListener('storage', event => {
            if (event.key !== soundPreferenceKey && event.key !== null) return; // Ignora datos ajenos.
            soundEnabled = event.newValue !== 'false'; // Sincroniza las pestañas del mismo origen.
            renderSoundPreference(); // Evita estados contradictorios.
        });
    }
    if (btnFullscreen) {
        // Solicita pantalla completa o sale de ella según el estado actual
        btnFullscreen.addEventListener('click', () => {
            if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
            else document.exitFullscreen?.(); // Rama alternativa
        });
    }
    if (btnGoLab) {
        // Busca la diapositiva marcada con data-lab="true" y salta directo a ella
        btnGoLab.addEventListener('click', () => {
            const labIdx = slides.findIndex(s => s.dataset.lab === 'true');
            if (labIdx !== -1) {
                if (viewMode === 'guide') {
                    slides[labIdx].scrollIntoView({ behavior: 'smooth' });
                } else {
                    goToSlide(labIdx + 1);
                }
            }
        });
    }

    // --- Atajos de teclado globales ---
    document.addEventListener('keydown', (e) => {
        // Evita interceptar teclas mientras el usuario escribe en inputs o editores
        const tag = document.activeElement?.tagName;
        if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;

        // Flecha derecha o Espacio avanzan en modo diapositivas
        if (e.key === 'ArrowRight' || e.key === ' ') {
            if (viewMode === 'slides') { e.preventDefault(); goToSlide(currentSlide + 1); }
        // Flecha izquierda retrocede en modo diapositivas
        } else if (e.key === 'ArrowLeft') {
            if (viewMode === 'slides') { e.preventDefault(); goToSlide(currentSlide - 1); }
        // Tecla 'O' abre o cierra el índice rápido (Overview)
        } else if (e.key.toLowerCase() === 'o' && overviewModal) {
            overviewModal.classList.toggle('open');
        // Tecla 'Escape' cierra el modal de índice si está abierto
        } else if (e.key === 'Escape' && overviewModal) {
            overviewModal.classList.remove('open');
        // Tecla 'F' alterna el modo pantalla completa
        } else if (e.key.toLowerCase() === 'f') {
            if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
            else document.exitFullscreen?.(); // Rama alternativa
        }
    });

    // --- Laboratorio HTML/CSS en Vivo ---
    // Editor de texto y marco iframe de vista previa
    const labEditor = document.getElementById('labEditor');
    const labPreview = document.getElementById('labPreview');
    // Botones de ejemplos preconfigurados dentro del laboratorio
    const presetBtns = document.querySelectorAll('.preset-btn[data-code]');

    // Inyecta el código HTML/CSS actual del editor dentro del iframe aislado
    function updatePreview() {
        if (labEditor && labPreview) {
            const raw = labEditor.value || ''; // Obtiene el código actual del editor
            // Detecta si el ejemplo define un fondo claro en body/html para elegir color de texto legible
            const hasLightBg = /(?:body|html)\s*\{[^}]*background(?:-color)?\s*:\s*(?:#f|#e|#d|#c|#fff|white|rgb\(\s*2)/i.test(raw);
            const textColor = hasLightBg ? '#0f172a' : '#f8fafc';
            const baseStyle = `<style>html,body{color:${textColor};font-family:system-ui,-apple-system,sans-serif;margin:0;}code{background:rgba(56,189,248,0.15);color:#38bdf8;padding:2px 6px;border-radius:4px;}</style>`;
            labPreview.srcdoc = baseStyle + raw; // Asigna valor con estilo base legible
        }
    }

    if (labEditor && labPreview) {
        const initialCode = labEditor.value; // Guarda el código inicial para restaurar
        const labSplit = labEditor.closest('.lab-split'); // Contenedor de editor + vista previa
        let runStatusEl = null; // Referencia al indicador de estado de ejecución

        // Crea la barra superior de ejecución si aún no existe
        if (labSplit && labSplit.parentNode && !labSplit.parentNode.querySelector('.lab-actions-bar')) {
            const bar = document.createElement('div');
            bar.className = 'lab-actions-bar';
            bar.innerHTML = `
                <div class="lab-actions-group">
                    <button type="button" class="lab-run-btn" title="Ejecutar código (Ctrl + Enter)">▶ Ejecutar Código</button>
                    <button type="button" class="lab-reset-btn" title="Restaurar ejemplo original">↻ Restaurar</button>
                </div>
                <span class="lab-run-status">● Vista en vivo · Ctrl + Enter</span>
            `;
            labSplit.parentNode.insertBefore(bar, labSplit);
            runStatusEl = bar.querySelector('.lab-run-status');

            bar.querySelector('.lab-run-btn').addEventListener('click', () => {
                updatePreview();
                SoundFX.beep(520, 680, 0.1);
                if (runStatusEl) {
                    runStatusEl.textContent = `✓ Ejecutado (${new Date().toLocaleTimeString()})`;
                }
            });

            bar.querySelector('.lab-reset-btn').addEventListener('click', () => {
                const activePreset = document.querySelector('.preset-btn.active[data-code]');
                labEditor.value = activePreset ? activePreset.dataset.code : initialCode;
                updatePreview();
                SoundFX.beep(420, 520, 0.08);
                if (runStatusEl) {
                    runStatusEl.textContent = '↻ Código restaurado y ejecutado';
                }
            });
        }

        // Atajo Ctrl+Enter / Cmd+Enter dentro del editor para ejecutar manualmente
        labEditor.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                updatePreview();
                SoundFX.beep(520, 680, 0.1);
                if (runStatusEl) {
                    runStatusEl.textContent = `✓ Ejecutado (${new Date().toLocaleTimeString()})`;
                }
            }
        });

        // Actualiza la vista previa en cada pulsación de tecla dentro del editor
        labEditor.addEventListener('input', updatePreview);
        // Conecta cada botón de ejemplo para reemplazar el código del editor
        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                presetBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                labEditor.value = btn.dataset.code;
                updatePreview();
                SoundFX.beep(520, 620, 0.08);
            });
        });
        // Una vista previa aislada abre su propio documento cuando el estudiante llega al laboratorio.
        if (labPreview.hasAttribute('sandbox') && 'IntersectionObserver' in window) {
            // Esperar al primer cruce evita ejecutar el ejemplo de una diapositiva que aún está oculta.
            const previewObserver = new IntersectionObserver(entries => {
                // Basta una intersección inicial. Después los controles y el editor actualizan la vista.
                if (!entries.some(entry => entry.isIntersecting)) return;
                previewObserver.disconnect();
                // Si el estudiante ya usó un control, su acción preparó el documento de la vista previa.
                if (!labPreview.hasAttribute('srcdoc')) updatePreview();
            });
            previewObserver.observe(labPreview);
        } else {
            // Mantiene la inicialización directa al usar la plantilla sin aislamiento o en un navegador antiguo.
            updatePreview();
        }

        // Conecta botones "Probar este ejemplo en el Lab" repartidos en las diapositivas
        document.querySelectorAll('.try-lab-btn[data-lab-code]').forEach(btn => {
            btn.addEventListener('click', () => {
                // Carga el código del atributo data-lab-code en el editor
                labEditor.value = btn.dataset.labCode;
                updatePreview();
                // Localiza la diapositiva del laboratorio y navega hacia ella
                const labIdx = slides.findIndex(s => s.dataset.lab === 'true');
                if (labIdx !== -1) {
                    if (viewMode === 'guide') {
                        slides[labIdx].scrollIntoView({ behavior: 'smooth' });
                    } else {
                        goToSlide(labIdx + 1);
                    }
                }
                SoundFX.beep(540, 700, 0.12);
            });
        });
    }

    // --- Saltos rápidos desde tarjetas hero o botones con data-jump="N" ---
    document.querySelectorAll('[data-jump]').forEach(el => {
        el.addEventListener('click', () => {
            // Convierte el número de diapositiva destino a entero base 10
            const targetSlide = parseInt(el.dataset.jump, 10);
            if (!Number.isNaN(targetSlide)) {
                if (viewMode === 'guide') {
                    slides[targetSlide - 1]?.scrollIntoView({ behavior: 'smooth' });
                } else {
                    goToSlide(targetSlide);
                }
            }
        });
    });

    // --- Motor de Quiz Interactivo (.quiz-container) ---
    document.querySelectorAll('.quiz-container').forEach(container => {
        // Obtiene todas las preguntas y referencias de puntaje/reinicio del bloque
        const questions = Array.from(container.querySelectorAll('.quiz-question'));
        const scoreEl = container.querySelector('.quiz-score');
        const resetBtn = container.querySelector('.quiz-reset-btn');
        // Contadores de respuestas correctas y preguntas contestadas
        let correctCount = 0;
        let answeredCount = 0;

        // Refresca el texto del marcador superior del cuestionario
        function updateScore() {
            if (scoreEl) {
                scoreEl.textContent = `Puntaje: ${correctCount} / ${questions.length} (${answeredCount} respondidas)`; // Actualiza contenido en el DOM
            }
        }

        questions.forEach(q => {
            // Lee respuesta correcta y mensajes personalizados desde atributos data-*
            const answer = q.dataset.answer;
            const explainOk = q.dataset.ok || '¡Correcto! Excelente comprensión del concepto.';
            const explainErr = q.dataset.err || 'Revisa la explicación de las diapositivas anteriores e inténtalo de nuevo.';
            const options = Array.from(q.querySelectorAll('.quiz-option'));
            const feedback = q.querySelector('.quiz-feedback');

            options.forEach(opt => {
                opt.addEventListener('click', () => {
                    // Evita responder dos veces la misma pregunta
                    if (q.dataset.answered === 'true') return;
                    q.dataset.answered = 'true';
                    answeredCount++;

                    // Comprueba si la opción elegida coincide con data-answer
                    const isRight = opt.dataset.opt === answer;
                    // Deshabilita todas las opciones y marca en verde la respuesta correcta
                    options.forEach(o => {
                        o.disabled = true;
                        if (o.dataset.opt === answer) o.classList.add('is-correct');
                    });

                    if (isRight) {
                        // Incrementa puntaje y muestra retroalimentación positiva
                        correctCount++;
                        opt.classList.add('is-correct');
                        if (feedback) {
                            feedback.textContent = `✅ ${explainOk}`; // Actualiza contenido en el DOM
                            feedback.className = 'quiz-feedback show ok';
                        }
                        SoundFX.beep(520, 740, 0.14);
                    } else {
                        // Marca la opción elegida como errónea y muestra explicación
                        opt.classList.add('is-wrong');
                        if (feedback) {
                            feedback.textContent = `❌ ${explainErr}`; // Actualiza contenido en el DOM
                            feedback.className = 'quiz-feedback show err';
                        }
                        SoundFX.beep(240, 170, 0.16);
                    }
                    updateScore();
                    // Al completar todas las preguntas guarda el resultado en localStorage
                    if (answeredCount === questions.length) {
                        const result = { quizScore: correctCount, quizTotal: questions.length };
                        saveProgress(result);
                    }
                });
            });
        });

        // Restaura el quiz a su estado inicial al pulsar Reiniciar
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                correctCount = 0;
                answeredCount = 0;
                questions.forEach(q => {
                    delete q.dataset.answered;
                    q.querySelectorAll('.quiz-option').forEach(o => {
                        o.disabled = false;
                        o.classList.remove('is-correct', 'is-wrong');
                    });
                    const fb = q.querySelector('.quiz-feedback');
                    if (fb) {
                        // Retira también el texto anterior para que el lector de pantalla reciba el nuevo intento.
                        fb.textContent = '';
                        fb.className = 'quiz-feedback';
                    }
                });
                updateScore();
                SoundFX.beep(420, 520, 0.1);
            });
        }

        // Muestra el marcador inicial al cargar
        updateScore();
    });

    // --- Botón Copiar automático en todos los bloques de código (.code-block) ---
    document.querySelectorAll('pre.code-block').forEach(pre => {
        // Evita envolver dos veces el mismo bloque
        if (pre.parentElement?.classList.contains('code-block-wrap')) return;
        // Crea un contenedor relativo para posicionar el botón Copiar encima
        const wrap = document.createElement('div');
        wrap.className = 'code-block-wrap';
        pre.parentNode.insertBefore(wrap, pre);
        wrap.appendChild(pre);

        // Crea el botón Copiar y copia el contenido al portapapeles al hacer clic
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'code-copy-btn';
        btn.textContent = 'Copiar'; // Actualiza contenido en el DOM
        btn.addEventListener('click', () => {
            navigator.clipboard?.writeText(pre.textContent || ''); // Actualiza contenido en el DOM
            btn.textContent = '¡Copiado!'; // Actualiza contenido en el DOM
            SoundFX.beep(600, 760, 0.08);
            // Restaura el texto original después de 1.4 segundos
            setTimeout(() => { btn.textContent = 'Copiar'; }, 1400); // Actualiza contenido en el DOM
        });
        wrap.appendChild(btn);
    });

    // Arranque inicial mostrando siempre la diapositiva 1
    goToSlide(1);
})();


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

