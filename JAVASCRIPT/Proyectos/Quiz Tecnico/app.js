/**
 * ============================================================================
 * QUIZ TÉCNICO INTERACTIVO — MODOS EXAMEN, ESTUDIO Y REFUERZO
 * Incluye banco multi-módulo, explicaciones técnicas, racha y Top 5 en localStorage.
 * ============================================================================
 */
(() => {
    "use strict";

    const RANK_KEY = "curso_quiz_tecnico_top5_v1";
    const MISSED_KEY = "curso_quiz_tecnico_missed_v1";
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

    const progressEl = document.getElementById("qProgress");
    const scoreEl = document.getElementById("qScore");
    const streakEl = document.getElementById("qStreak");
    const timerEl = document.getElementById("qTimer");
    const fillEl = document.getElementById("progressFill");
    const topicEl = document.getElementById("qTopic");
    const textEl = document.getElementById("qText");
    const optionsEl = document.getElementById("optionsGrid");
    const fbEl = document.getElementById("qFeedback");
    const expEl = document.getElementById("qExplanation");
    const btnNext = document.getElementById("btnNext");
    const qStage = document.getElementById("questionStage");
    const rStage = document.getElementById("resultStage");
    const rTitle = document.getElementById("resultTitle");
    const rDesc = document.getElementById("resultDesc");
    const nameInput = document.getElementById("playerName");
    const btnSave = document.getElementById("btnSaveScore");
    const btnRestart = document.getElementById("btnRestart");
    const rankList = document.getElementById("rankList");
    const modeButtons = document.querySelectorAll(".mode-pill");
    const topicFilter = document.getElementById("topicFilter");
    const reviewCountEl = document.getElementById("reviewCount");

    let mode = "exam"; // "exam" | "study" | "review"
    let activeQuestions = [...QUESTION_BANK];
    let idx = 0;
    let score = 0;
    let streak = 0;
    let timeLeft = SECONDS_PER_QUESTION;
    let timerId = null;
    let answered = false;

    function loadJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function saveJson(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignora errores en modo restringido
        }
    }

    function updateReviewCounter() {
        const missed = loadJson(MISSED_KEY, []);
        if (reviewCountEl) reviewCountEl.textContent = String(missed.length);
    }

    function recordMissed(questionId, wasCorrect) {
        let missed = loadJson(MISSED_KEY, []);
        if (wasCorrect) {
            missed = missed.filter((id) => id !== questionId);
        } else if (!missed.includes(questionId)) {
            missed.push(questionId);
        }
        saveJson(MISSED_KEY, missed);
        updateReviewCounter();
    }

    function renderRank() {
        const list = loadJson(RANK_KEY, []);
        rankList.innerHTML = "";
        if (!list.length) {
            rankList.innerHTML = '<li style="list-style:none;margin-left:-20px;color:#e5ddc0;">Aún no hay puntajes guardados.</li>';
            return;
        }
        list.forEach((entry) => {
            const li = document.createElement("li");
            li.textContent = `${entry.name} — ${entry.score} pts`;
            rankList.appendChild(li);
        });
    }

    function stopTimer() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    function startTimer() {
        stopTimer();
        if (mode !== "exam") {
            timerEl.textContent = mode === "study" ? "📖 Sin límite" : "🔁 Refuerzo";
            return;
        }
        timeLeft = SECONDS_PER_QUESTION;
        timerEl.textContent = `⏳ ${timeLeft}s`;
        timerId = setInterval(() => {
            timeLeft -= 1;
            timerEl.textContent = `⏳ ${timeLeft}s`;
            if (timeLeft <= 0) {
                stopTimer();
                resolveQuestion(-1);
            }
        }, 1000);
    }

    function buildPool() {
        const selectedTopic = topicFilter ? topicFilter.value : "ALL";
        let pool = selectedTopic === "ALL"
            ? [...QUESTION_BANK]
            : QUESTION_BANK.filter((q) => q.topic === selectedTopic);

        if (mode === "review") {
            const missed = new Set(loadJson(MISSED_KEY, []));
            const missedPool = pool.filter((q) => missed.has(q.id));
            if (missedPool.length > 0) pool = missedPool;
        }
        return pool;
    }

    function showQuestion() {
        answered = false;
        const q = activeQuestions[idx];
        progressEl.textContent = `Pregunta ${idx + 1} / ${activeQuestions.length}`;
        scoreEl.textContent = `Puntos: ${score}`;
        streakEl.textContent = `Racha: ${streak} 🔥`;
        fillEl.style.width = `${Math.round((idx / activeQuestions.length) * 100)}%`;
        topicEl.textContent = q.topic;
        textEl.textContent = q.text;
        fbEl.textContent = "";
        if (expEl) {
            expEl.hidden = true;
            expEl.textContent = "";
        }
        btnNext.hidden = true;

        optionsEl.innerHTML = "";
        const frag = document.createDocumentFragment();
        q.options.forEach((opt, i) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "opt-btn";
            btn.dataset.idx = String(i);
            btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
            frag.appendChild(btn);
        });
        optionsEl.appendChild(frag);
        startTimer();
    }

    function resolveQuestion(chosenIdx) {
        if (answered) return;
        answered = true;
        stopTimer();

        const q = activeQuestions[idx];
        const buttons = optionsEl.querySelectorAll(".opt-btn");
        buttons.forEach((b) => {
            const i = Number(b.dataset.idx);
            b.disabled = true;
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === chosenIdx) b.classList.add("is-wrong");
        });

        const isCorrect = chosenIdx === q.answer;
        recordMissed(q.id, isCorrect);

        if (isCorrect) {
            streak += 1;
            const bonus = streak >= 3 ? 5 : 0;
            score += 10 + bonus;
            fbEl.textContent = `✅ ¡Correcto! +${10 + bonus} puntos${bonus ? " (incluye bono de racha)" : ""}.`;
        } else if (chosenIdx === -1) {
            streak = 0;
            fbEl.textContent = `⌛ Tiempo agotado. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        } else {
            streak = 0;
            fbEl.textContent = `❌ Incorrecto. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        }

        if (expEl && q.explanation) {
            expEl.textContent = `💡 ${q.explanation}`;
            expEl.hidden = false;
        }

        scoreEl.textContent = `Puntos: ${score}`;
        streakEl.textContent = `Racha: ${streak} 🔥`;
        btnNext.textContent = idx === activeQuestions.length - 1 ? "Ver resultado final 🏁" : "Siguiente pregunta ➡";
        btnNext.hidden = false;
    }

    function showResults() {
        stopTimer();
        fillEl.style.width = "100%";
        qStage.hidden = true;
        rStage.hidden = false;
        const maxBase = activeQuestions.length * 10;
        rTitle.textContent = score >= maxBase * 0.8 ? "🏆 ¡Excelente dominio!" : "🎯 ¡Buen entrenamiento!";
        rDesc.textContent = `Obtuviste ${score} puntos en ${activeQuestions.length} preguntas (${mode === "study" ? "Modo Estudio" : mode === "review" ? "Modo Refuerzo" : "Modo Examen"}).`;
        btnSave.disabled = mode !== "exam";
    }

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

    optionsEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".opt-btn");
        if (!btn) return;
        resolveQuestion(Number(btn.dataset.idx));
    });

    btnNext.addEventListener("click", () => {
        idx += 1;
        if (idx < activeQuestions.length) showQuestion();
        else showResults();
    });

    btnSave.addEventListener("click", () => {
        const name = nameInput.value.trim() || "Estudiante";
        const list = loadJson(RANK_KEY, []);
        list.push({ name, score });
        list.sort((a, b) => b.score - a.score);
        saveJson(RANK_KEY, list.slice(0, 5));
        btnSave.disabled = true;
        renderRank();
    });

    btnRestart.addEventListener("click", restartQuiz);

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            mode = btn.dataset.mode;
            modeButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
            restartQuiz();
        });
    });

    if (topicFilter) {
        topicFilter.addEventListener("change", restartQuiz);
    }

    updateReviewCounter();
    renderRank();
    restartQuiz();
})();
