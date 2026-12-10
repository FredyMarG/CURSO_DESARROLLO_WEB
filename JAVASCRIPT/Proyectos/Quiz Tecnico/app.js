/**
 * ============================================================================
 * QUIZ TÉCNICO INTERACTIVO — MODOS EXAMEN, ESTUDIO Y REFUERZO
 * Incluye banco multi-módulo, explicaciones técnicas, racha y Top 5 en localStorage.
 * ============================================================================
 */
(() => {
    "use strict";

    // Inicializa RANK_KEY con el valor "curso_quiz_tecnico_top5_v1" (referencia inmutable) en Quiz Tecnico.
    const RANK_KEY = "curso_quiz_tecnico_top5_v1";
    // Inicializa MISSED_KEY con el valor "curso_quiz_tecnico_missed_v1" (referencia inmutable) en Quiz Tecnico.
    const MISSED_KEY = "curso_quiz_tecnico_missed_v1";
    // Inicializa SECONDS_PER_QUESTION con el valor 15 (referencia inmutable) en Quiz Tecnico.
    const SECONDS_PER_QUESTION = 15;

    // Banco ampliado de 15 preguntas con explicación técnica
    const QUESTION_BANK = [
        {
            id: "html-details",
            topic: "HTML5",
            text: "¿Qué par de etiquetas nativas permiten crear un acordeón accesible sin JavaScript?",
            options: ["<section> y <aside>", "<details> y <summary>", "<dialog> y <menu>", "<figure> y <figcaption>"],
            answer: 1,
            explanation: "<details> y <summary> ofrecen soporte nativo de teclado (Enter/Espacio) y estado abierto/cerrado para lectores de pantalla."
        },
        {
            id: "html-required",
            topic: "HTML5",
            text: "¿Qué atributo obliga a rellenar un campo antes de enviar un <form>?",
            options: ["validate", "mandatory", "required", "checked"],
            answer: 2,
            explanation: "El atributo booleano required activa la validación nativa del navegador antes de emitir el evento submit."
        },
        {
            id: "html-dialog",
            topic: "HTML5",
            text: "¿Qué método de <dialog> abre una ventana modal con ::backdrop y cierre nativo con Escape?",
            options: ["dialog.open()", "dialog.showModal()", "dialog.popup()", "dialog.focus()"],
            answer: 1,
            explanation: "showModal() coloca el diálogo en la capa superior (top-layer), bloquea el resto del documento y habilita ::backdrop."
        },
        {
            id: "css-container",
            topic: "CSS3",
            text: "¿Qué propiedad habilita consultas @container basadas en el ancho del contenedor padre?",
            options: ["container-type: inline-size", "display: container", "position: relative", "contain: strict-box"],
            answer: 0,
            explanation: "container-type: inline-size convierte el elemento en un contenedor consultable por su ancho en línea."
        },
        {
            id: "css-has",
            topic: "CSS3",
            text: "¿Qué pseudo-clase permite estilizar un elemento padre según el estado de un hijo?",
            options: [":where()", ":is()", ":has()", ":not()"],
            answer: 2,
            explanation: ":has() funciona como selector relacional, ideal para detectar hijos :checked o :focus-visible."
        },
        {
            id: "css-backface",
            topic: "CSS3",
            text: "¿Qué propiedad mantiene oculta la cara trasera durante un giro 3D con rotateY?",
            options: ["perspective: none", "backface-visibility: hidden", "overflow: clip", "transform-origin: center"],
            answer: 1,
            explanation: "backface-visibility: hidden evita que la cara rotada 180deg se muestre invertida como un espejo."
        },
        {
            id: "css-flex-shrink",
            topic: "CSS3",
            text: "En Flexbox, ¿qué combinación permite que un contenedor hijo con overflow-y: auto haga scroll correctamente?",
            options: ["min-height: 0", "z-index: 10", "float: none", "white-space: nowrap"],
            answer: 0,
            explanation: "Los ítems flex tienen min-height: auto por defecto; fijar min-height: 0 les permite encogerse y activar el scroll."
        },
        {
            id: "js-map",
            topic: "JavaScript",
            text: "¿Qué método de Array transforma cada elemento devolviendo un nuevo arreglo sin mutar el original?",
            options: [".forEach()", ".splice()", ".map()", ".push()"],
            answer: 2,
            explanation: ".map() es inmutable y retorna un nuevo Array de la misma longitud con cada elemento transformado."
        },
        {
            id: "js-closest",
            topic: "JavaScript",
            text: "En delegación de eventos, ¿qué método busca el ancestro más cercano que cumpla un selector?",
            options: ["e.target.closest()", "e.target.parentOnly()", "document.querySelectorAll()", "e.stopImmediatePropagation()"],
            answer: 0,
            explanation: "closest() sube desde el nodo exacto del clic hasta encontrar el botón o tarjeta padre que coincide con el selector."
        },
        {
            id: "js-abort",
            topic: "JavaScript",
            text: "¿Qué API nativa permite cancelar una petición fetch() en curso?",
            options: ["Promise.cancel()", "AbortController", "ClearTimeout()", "EventSource"],
            answer: 1,
            explanation: "Al pasar controller.signal a fetch(), llamar controller.abort() cancela peticiones obsoletas y evita race conditions."
        },
        {
            id: "js-json",
            topic: "JavaScript",
            text: "¿Qué método de JSON convierte un string JSON válido en objeto JavaScript?",
            options: ["JSON.stringify()", "JSON.parse()", "JSON.decode()", "Object.fromEntries()"],
            answer: 1,
            explanation: "JSON.parse() deserializa una cadena JSON en valores/objetos JS; JSON.stringify() hace la operación inversa."
        },
        {
            id: "js-ls",
            topic: "JS Master",
            text: "¿Qué almacenamiento del navegador persiste incluso después de cerrar la pestaña?",
            options: ["sessionStorage", "localStorage", "Variable global let", "RequestCache temporal"],
            answer: 1,
            explanation: "localStorage persiste por origen entre sesiones; sessionStorage se limpia al cerrar la pestaña."
        },
        {
            id: "js-idb",
            topic: "JS Master",
            text: "En IndexedDB, ¿en qué evento se deben crear los objectStore e índices?",
            options: ["onsuccess", "onupgradeneeded", "oncomplete", "onopen"],
            answer: 1,
            explanation: "onupgradeneeded se dispara cuando se crea la base por primera vez o se incrementa su número de versión."
        },
        {
            id: "js-canvas",
            topic: "JS Master",
            text: "¿Por qué es necesario escalar las coordenadas del puntero con getBoundingClientRect() en <canvas>?",
            options: [
                "Para cambiar el color del trazo automáticamente",
                "Porque el tamaño CSS visual puede diferir de los píxeles internos canvas.width/height",
                "Para activar WebGL por defecto",
                "Porque PointerEvent no entrega clientX"
            ],
            answer: 1,
            explanation: "Si el canvas se escala por CSS, mapear clientX/clientY al tamaño real del buffer evita trazos desplazados."
        },
        {
            id: "js-dnd",
            topic: "JS Master",
            text: "En HTML5 Drag & Drop, ¿qué debes hacer en el evento dragover para permitir soltar (drop)?",
            options: ["e.stopPropagation()", "e.preventDefault()", "return false en dragstart", "Usar setTimeout()"],
            answer: 1,
            explanation: "Por defecto los navegadores bloquean el drop; llamar e.preventDefault() en dragover habilita la zona receptora."
        }
    ];

    // Obtiene la referencia DOM (progressEl) para leer o actualizar su estado en la interfaz.
    const progressEl = document.getElementById("qProgress");
    // Obtiene la referencia DOM (scoreEl) para leer o actualizar su estado en la interfaz.
    const scoreEl = document.getElementById("qScore");
    // Obtiene la referencia DOM (streakEl) para leer o actualizar su estado en la interfaz.
    const streakEl = document.getElementById("qStreak");
    // Obtiene la referencia DOM (timerEl) para leer o actualizar su estado en la interfaz.
    const timerEl = document.getElementById("qTimer");
    // Obtiene la referencia DOM (fillEl) para leer o actualizar su estado en la interfaz.
    const fillEl = document.getElementById("progressFill");
    // Obtiene la referencia DOM (topicEl) para leer o actualizar su estado en la interfaz.
    const topicEl = document.getElementById("qTopic");
    // Obtiene la referencia DOM (textEl) para leer o actualizar su estado en la interfaz.
    const textEl = document.getElementById("qText");
    // Obtiene la referencia DOM (optionsEl) para leer o actualizar su estado en la interfaz.
    const optionsEl = document.getElementById("optionsGrid");
    // Obtiene la referencia DOM (fbEl) para leer o actualizar su estado en la interfaz.
    const fbEl = document.getElementById("qFeedback");
    // Obtiene la referencia DOM (expEl) para leer o actualizar su estado en la interfaz.
    const expEl = document.getElementById("qExplanation");
    // Obtiene la referencia DOM (btnNext) para leer o actualizar su estado en la interfaz.
    const btnNext = document.getElementById("btnNext");
    // Obtiene la referencia DOM (qStage) para leer o actualizar su estado en la interfaz.
    const qStage = document.getElementById("questionStage");
    // Obtiene la referencia DOM (rStage) para leer o actualizar su estado en la interfaz.
    const rStage = document.getElementById("resultStage");
    // Obtiene la referencia DOM (rTitle) para leer o actualizar su estado en la interfaz.
    const rTitle = document.getElementById("resultTitle");
    // Obtiene la referencia DOM (rDesc) para leer o actualizar su estado en la interfaz.
    const rDesc = document.getElementById("resultDesc");
    // Obtiene la referencia DOM (nameInput) para leer o actualizar su estado en la interfaz.
    const nameInput = document.getElementById("playerName");
    // Obtiene la referencia DOM (btnSave) para leer o actualizar su estado en la interfaz.
    const btnSave = document.getElementById("btnSaveScore");
    // Obtiene la referencia DOM (btnRestart) para leer o actualizar su estado en la interfaz.
    const btnRestart = document.getElementById("btnRestart");
    // Obtiene la referencia DOM (rankList) para leer o actualizar su estado en la interfaz.
    const rankList = document.getElementById("rankList");
    // Obtiene la referencia DOM (modeButtons) para leer o actualizar su estado en la interfaz.
    const modeButtons = document.querySelectorAll(".mode-pill");
    // Obtiene la referencia DOM (topicFilter) para leer o actualizar su estado en la interfaz.
    const topicFilter = document.getElementById("topicFilter");
    // Obtiene la referencia DOM (reviewCountEl) para leer o actualizar su estado en la interfaz.
    const reviewCountEl = document.getElementById("reviewCount");

    let mode = "exam"; // "exam" | "study" | "review"
    // Variable activeQuestions: inicializa el arreglo de elementos ([...QUESTION_BANK]).
    let activeQuestions = [...QUESTION_BANK];
    // Inicializa idx con el valor 0 (estado reasignable) en Quiz Tecnico.
    let idx = 0;
    // Inicializa score con el valor 0 (estado reasignable) en Quiz Tecnico.
    let score = 0;
    // Inicializa streak con el valor 0 (estado reasignable) en Quiz Tecnico.
    let streak = 0;
    // Asigna a timeLeft el resultado de SECONDS_PER_QUESTION para su uso en Quiz Tecnico.
    let timeLeft = SECONDS_PER_QUESTION;
    // Inicializa timerId con el valor null (estado reasignable) en Quiz Tecnico.
    let timerId = null;
    // Inicializa answered con el valor false (estado reasignable) en Quiz Tecnico.
    let answered = false;

    // Función loadJson (recibiendo (key, fallback)): encapsula esta lógica de Quiz Tecnico.
    function loadJson(key, fallback) {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Quiz Tecnico.
        try {
            // Recupera datos persistidos en localStorage para inicializar raw.
            const raw = localStorage.getItem(key);
            // Retorna raw ? JSON.parse(raw) : fallback como salida de la función actual.
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            // Retorna fallback como salida de la función actual.
            return fallback;
        }
    }

    // Función saveJson (recibiendo (key, value)): encapsula esta lógica de Quiz Tecnico.
    function saveJson(key, value) {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Quiz Tecnico.
        try {
            // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignora errores en modo restringido
        }
    }

    // Función updateReviewCounter (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function updateReviewCounter() {
        // Asigna a missed el resultado de loadJson(MISSED_KEY, []) para su uso en Quiz Tecnico.
        const missed = loadJson(MISSED_KEY, []);
        // Evalúa la condición (reviewCountEl) reviewCountEl.textContent = String(mi…) para decidir la rama de ejecución.
        if (reviewCountEl) reviewCountEl.textContent = String(missed.length);
    }

    // Función recordMissed (recibiendo (questionId, wasCorrect)): encapsula esta lógica de Quiz Tecnico.
    function recordMissed(questionId, wasCorrect) {
        // Asigna a missed el resultado de loadJson(MISSED_KEY, []) para su uso en Quiz Tecnico.
        let missed = loadJson(MISSED_KEY, []);
        // Evalúa la condición (wasCorrect) para decidir la rama de ejecución.
        if (wasCorrect) {
            missed = missed.filter((id) => id !== questionId);
        } else if (!missed.includes(questionId)) {
            missed.push(questionId);
        }
        saveJson(MISSED_KEY, missed);
        updateReviewCounter();
    }

    // Función renderRank (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function renderRank() {
        // Asigna a list el resultado de loadJson(RANK_KEY, []) para su uso en Quiz Tecnico.
        const list = loadJson(RANK_KEY, []);
        rankList.innerHTML = "";
        // Valida la ausencia o falsedad de list.length para cortar el flujo de forma segura.
        if (!list.length) {
            rankList.innerHTML = '<li style="list-style:none;margin-left:-20px;color:#e5ddc0;">Aún no hay puntajes guardados.</li>';
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        list.forEach((entry) => {
            // Crea dinámicamente un elemento DOM en li para insertarlo sin inyectar HTML inseguro.
            const li = document.createElement("li");
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            li.textContent = `${entry.name} — ${entry.score} pts`;
            rankList.appendChild(li);
        });
    }

    // Función stopTimer (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function stopTimer() {
        // Comprueba la igualdad estricta (timerId !== null) evitando coerciones implícitas.
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    // Función startTimer (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function startTimer() {
        stopTimer();
        // Comprueba la igualdad estricta (mode !== "exam") evitando coerciones implícitas.
        if (mode !== "exam") {
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            timerEl.textContent = mode === "study" ? "📖 Sin límite" : "🔁 Refuerzo";
            // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
            return;
        }
        timeLeft = SECONDS_PER_QUESTION;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        timerEl.textContent = `⏳ ${timeLeft}s`;
        timerId = setInterval(() => {
            timeLeft -= 1;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            timerEl.textContent = `⏳ ${timeLeft}s`;
            // Evalúa la condición (timeLeft <= 0) para decidir la rama de ejecución.
            if (timeLeft <= 0) {
                stopTimer();
                resolveQuestion(-1);
            }
        }, 1000);
    }

    // Función buildPool (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function buildPool() {
        // Asigna a selectedTopic el resultado de topicFilter ? topicFilter.value : "ALL" para su uso en Quiz Tecnico.
        const selectedTopic = topicFilter ? topicFilter.value : "ALL";
        // Asigna a pool el resultado de selectedTopic === "ALL" para su uso en Quiz Tecnico.
        let pool = selectedTopic === "ALL"
            ? [...QUESTION_BANK]
            : QUESTION_BANK.filter((q) => q.topic === selectedTopic);

        // Comprueba la igualdad estricta (mode === "review") evitando coerciones implícitas.
        if (mode === "review") {
            // Instancia Set en la constante missed para gestionar su ciclo de vida o datos.
            const missed = new Set(loadJson(MISSED_KEY, []));
            // Constante missedPool: almacena la función flecha que procesa esta acción en Quiz Tecnico.
            const missedPool = pool.filter((q) => missed.has(q.id));
            // Evalúa la condición (missedPool.length > 0) para decidir la rama de ejecución.
            if (missedPool.length > 0) pool = missedPool;
        }
        // Retorna pool como salida de la función actual.
        return pool;
    }

    // Función showQuestion (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function showQuestion() {
        answered = false;
        // Asigna a q el resultado de activeQuestions[idx] para su uso en Quiz Tecnico.
        const q = activeQuestions[idx];
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        progressEl.textContent = `Pregunta ${idx + 1} / ${activeQuestions.length}`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        scoreEl.textContent = `Puntos: ${score}`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        streakEl.textContent = `Racha: ${streak} 🔥`;
        fillEl.style.width = `${Math.round((idx / activeQuestions.length) * 100)}%`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        topicEl.textContent = q.topic;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        textEl.textContent = q.text;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        fbEl.textContent = "";
        // Evalúa la condición (expEl) para decidir la rama de ejecución.
        if (expEl) {
            expEl.hidden = true;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            expEl.textContent = "";
        }
        btnNext.hidden = true;

        optionsEl.innerHTML = "";
        // Asigna a frag el resultado de document.createDocumentFragment() para su uso en Quiz Tecnico.
        const frag = document.createDocumentFragment();
        q.options.forEach((opt, i) => {
            // Crea dinámicamente un elemento DOM en btn para insertarlo sin inyectar HTML inseguro.
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "opt-btn";
            btn.dataset.idx = String(i);
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
            frag.appendChild(btn);
        });
        optionsEl.appendChild(frag);
        startTimer();
    }

    // Función resolveQuestion (recibiendo (chosenIdx)): encapsula esta lógica de Quiz Tecnico.
    function resolveQuestion(chosenIdx) {
        // Evalúa la condición (answered) para decidir la rama de ejecución.
        if (answered) return;
        answered = true;
        stopTimer();

        // Asigna a q el resultado de activeQuestions[idx] para su uso en Quiz Tecnico.
        const q = activeQuestions[idx];
        // Asigna a buttons el resultado de optionsEl.querySelectorAll(".opt-btn") para su uso en Quiz Tecnico.
        const buttons = optionsEl.querySelectorAll(".opt-btn");
        buttons.forEach((b) => {
            // Asigna a i el resultado de Number(b.dataset.idx) para su uso en Quiz Tecnico.
            const i = Number(b.dataset.idx);
            b.disabled = true;
            // Comprueba la igualdad estricta (i === q.answer) b.classList.add("is-correct") evitando coerciones implícitas.
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === chosenIdx) b.classList.add("is-wrong");
        });

        // Asigna a isCorrect el resultado de chosenIdx === q.answer para su uso en Quiz Tecnico.
        const isCorrect = chosenIdx === q.answer;
        recordMissed(q.id, isCorrect);

        // Evalúa la condición (isCorrect) para decidir la rama de ejecución.
        if (isCorrect) {
            streak += 1;
            // Asigna a bonus el resultado de streak >= 3 ? 5 : 0 para su uso en Quiz Tecnico.
            const bonus = streak >= 3 ? 5 : 0;
            score += 10 + bonus;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            fbEl.textContent = `✅ ¡Correcto! +${10 + bonus} puntos${bonus ? " (incluye bono de racha)" : ""}.`;
        } else if (chosenIdx === -1) {
            streak = 0;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            fbEl.textContent = `⌛ Tiempo agotado. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        } else {
            streak = 0;
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            fbEl.textContent = `❌ Incorrecto. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        }

        // Evalúa la condición (expEl && q.explanation) para decidir la rama de ejecución.
        if (expEl && q.explanation) {
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            expEl.textContent = `💡 ${q.explanation}`;
            expEl.hidden = false;
        }

        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        scoreEl.textContent = `Puntos: ${score}`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        streakEl.textContent = `Racha: ${streak} 🔥`;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        btnNext.textContent = idx === activeQuestions.length - 1 ? "Ver resultado final 🏁" : "Siguiente pregunta ➡";
        btnNext.hidden = false;
    }

    // Función showResults (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function showResults() {
        stopTimer();
        fillEl.style.width = "100%";
        qStage.hidden = true;
        rStage.hidden = false;
        // Almacena en maxBase la cantidad de elementos o caracteres evaluados (activeQuestions.length * 10).
        const maxBase = activeQuestions.length * 10;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        rTitle.textContent = score >= maxBase * 0.8 ? "🏆 ¡Excelente dominio!" : "🎯 ¡Buen entrenamiento!";
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        rDesc.textContent = `Obtuviste ${score} puntos en ${activeQuestions.length} preguntas (${mode === "study" ? "Modo Estudio" : mode === "review" ? "Modo Refuerzo" : "Modo Examen"}).`;
        btnSave.disabled = mode !== "exam";
    }

    // Función restartQuiz (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function restartQuiz() {
        stopTimer();
        activeQuestions = buildPool();
        idx = 0;
        score = 0;
        streak = 0;
        qStage.hidden = false;
        rStage.hidden = true;
        showQuestion();
    }

    // Registra el manejador del evento "click" sobre optionsEl para responder a la interacción sin bloquear el hilo.
    optionsEl.addEventListener("click", (e) => {
        // Asigna a btn el resultado de e.target.closest(".opt-btn") para su uso en Quiz Tecnico.
        const btn = e.target.closest(".opt-btn");
        // Valida la ausencia o falsedad de btn para cortar el flujo de forma segura.
        if (!btn) return;
        resolveQuestion(Number(btn.dataset.idx));
    });

    // Registra el manejador del evento "click" sobre btnNext para responder a la interacción sin bloquear el hilo.
    btnNext.addEventListener("click", () => {
        idx += 1;
        // Evalúa la condición (idx < activeQuestions.length) showQuestion() para decidir la rama de ejecución.
        if (idx < activeQuestions.length) showQuestion();
        else showResults();
    });

    // Registra el manejador del evento "click" sobre btnSave para responder a la interacción sin bloquear el hilo.
    btnSave.addEventListener("click", () => {
        // Normaliza el texto en name mediante nameInput.value.trim() || "Estudiante".
        const name = nameInput.value.trim() || "Estudiante";
        // Asigna a list el resultado de loadJson(RANK_KEY, []) para su uso en Quiz Tecnico.
        const list = loadJson(RANK_KEY, []);
        list.push({ name, score });
        list.sort((a, b) => b.score - a.score);
        saveJson(RANK_KEY, list.slice(0, 5));
        btnSave.disabled = true;
        renderRank();
    });

    // Registra el manejador del evento "click" sobre btnRestart para responder a la interacción sin bloquear el hilo.
    btnRestart.addEventListener("click", restartQuiz);

    modeButtons.forEach((btn) => {
        // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
        btn.addEventListener("click", () => {
            mode = btn.dataset.mode;
            // Ejecuta la instrucción (modeButtons.forEach((b) => b.classList.toggle("is-active…) manteniendo el flujo del módulo.
            modeButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
            restartQuiz();
        });
    });

    // Evalúa la condición (topicFilter) para decidir la rama de ejecución.
    if (topicFilter) {
        // Registra el manejador del evento "change" sobre topicFilter para responder a la interacción sin bloquear el hilo.
        topicFilter.addEventListener("change", restartQuiz);
    }

    updateReviewCounter();
    renderRank();
    restartQuiz();
})();
