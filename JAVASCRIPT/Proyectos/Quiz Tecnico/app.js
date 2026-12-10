/**
 * ============================================================================
 * QUIZ TÉCNICO INTERACTIVO — MODOS EXAMEN, ESTUDIO Y REFUERZO
 * Incluye banco multi-módulo, explicaciones técnicas, racha y Top 5 en localStorage.
 * ============================================================================
 */
(() => {
    "use strict";

    // Prepara RANK_KEY con el valor derivado de "curso_quiz_tecnico_top5_v1".
    const RANK_KEY = "curso_quiz_tecnico_top5_v1";
    // Prepara MISSED_KEY con el valor derivado de "curso_quiz_tecnico_missed_v1".
    const MISSED_KEY = "curso_quiz_tecnico_missed_v1";
    // Valor numérico inicial SECONDS_PER_QUESTION (15) usado como punto de partida o límite.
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

    // Referencia el nodo "qProgress" en progressEl para leer entradas o reflejar cambios en pantalla.
    const progressEl = document.getElementById("qProgress");
    // Referencia el nodo "qScore" en scoreEl para leer entradas o reflejar cambios en pantalla.
    const scoreEl = document.getElementById("qScore");
    // Referencia el nodo "qStreak" en streakEl para leer entradas o reflejar cambios en pantalla.
    const streakEl = document.getElementById("qStreak");
    // Referencia el nodo "qTimer" en timerEl para leer entradas o reflejar cambios en pantalla.
    const timerEl = document.getElementById("qTimer");
    // Referencia el nodo "progressFill" en fillEl para leer entradas o reflejar cambios en pantalla.
    const fillEl = document.getElementById("progressFill");
    // Referencia el nodo "qTopic" en topicEl para leer entradas o reflejar cambios en pantalla.
    const topicEl = document.getElementById("qTopic");
    // Referencia el nodo "qText" en textEl para leer entradas o reflejar cambios en pantalla.
    const textEl = document.getElementById("qText");
    // Referencia el nodo "optionsGrid" en optionsEl para leer entradas o reflejar cambios en pantalla.
    const optionsEl = document.getElementById("optionsGrid");
    // Referencia el nodo "qFeedback" en fbEl para leer entradas o reflejar cambios en pantalla.
    const fbEl = document.getElementById("qFeedback");
    // Referencia el nodo "qExplanation" en expEl para leer entradas o reflejar cambios en pantalla.
    const expEl = document.getElementById("qExplanation");
    // Referencia el nodo "btnNext" en btnNext para leer entradas o reflejar cambios en pantalla.
    const btnNext = document.getElementById("btnNext");
    // Referencia el nodo "questionStage" en qStage para leer entradas o reflejar cambios en pantalla.
    const qStage = document.getElementById("questionStage");
    // Referencia el nodo "resultStage" en rStage para leer entradas o reflejar cambios en pantalla.
    const rStage = document.getElementById("resultStage");
    // Referencia el nodo "resultTitle" en rTitle para leer entradas o reflejar cambios en pantalla.
    const rTitle = document.getElementById("resultTitle");
    // Referencia el nodo "resultDesc" en rDesc para leer entradas o reflejar cambios en pantalla.
    const rDesc = document.getElementById("resultDesc");
    // Referencia el nodo "playerName" en nameInput para leer entradas o reflejar cambios en pantalla.
    const nameInput = document.getElementById("playerName");
    // Referencia el nodo "btnSaveScore" en btnSave para leer entradas o reflejar cambios en pantalla.
    const btnSave = document.getElementById("btnSaveScore");
    // Referencia el nodo "btnRestart" en btnRestart para leer entradas o reflejar cambios en pantalla.
    const btnRestart = document.getElementById("btnRestart");
    // Referencia el nodo "rankList" en rankList para leer entradas o reflejar cambios en pantalla.
    const rankList = document.getElementById("rankList");
    // Referencia el nodo ".mode-pill" en modeButtons para leer entradas o reflejar cambios en pantalla.
    const modeButtons = document.querySelectorAll(".mode-pill");
    // Referencia el nodo "topicFilter" en topicFilter para leer entradas o reflejar cambios en pantalla.
    const topicFilter = document.getElementById("topicFilter");
    // Referencia el nodo "reviewCount" en reviewCountEl para leer entradas o reflejar cambios en pantalla.
    const reviewCountEl = document.getElementById("reviewCount");

    let mode = "exam"; // "exam" | "study" | "review"
    // Variable activeQuestions: inicializa el arreglo de elementos ([...QUESTION_BANK]).
    let activeQuestions = [...QUESTION_BANK];
    // Valor numérico inicial idx (0) usado como punto de partida o límite.
    let idx = 0;
    // Valor numérico inicial score (0) usado como punto de partida o límite.
    let score = 0;
    // Valor numérico inicial streak (0) usado como punto de partida o límite.
    let streak = 0;
    // Prepara timeLeft con el valor derivado de SECONDS_PER_QUESTION.
    let timeLeft = SECONDS_PER_QUESTION;
    // Prepara timerId con el valor derivado de null.
    let timerId = null;
    // Bandera booleana answered (false) que controla el estado activo de esta operación.
    let answered = false;

    // Función loadJson (recibiendo (key, fallback)): encapsula esta lógica de Quiz Tecnico.
    function loadJson(key, fallback) {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Quiz Tecnico.
        try {
            // Recupera datos persistidos en localStorage para inicializar raw.
            const raw = localStorage.getItem(key);
            // Deserializa la cadena JSON recibida a objetos o arreglos manipulables en memoria.
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            // Entrega fallback al invocador.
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
        // Prepara missed con el valor derivado de loadJson(MISSED_KEY, []).
        const missed = loadJson(MISSED_KEY, []);
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        if (reviewCountEl) reviewCountEl.textContent = String(missed.length);
    }

    // Función recordMissed (recibiendo (questionId, wasCorrect)): encapsula esta lógica de Quiz Tecnico.
    function recordMissed(questionId, wasCorrect) {
        // Prepara missed con el valor derivado de loadJson(MISSED_KEY, []).
        let missed = loadJson(MISSED_KEY, []);
        // Bifurca la lógica cuando se cumple (wasCorrect).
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
        // Prepara list con el valor derivado de loadJson(RANK_KEY, []).
        const list = loadJson(RANK_KEY, []);
        rankList.innerHTML = "";
        // Corta la ejecución temprana si falta list.length para evitar referencias nulas.
        if (!list.length) {
            rankList.innerHTML = '<li style="list-style:none;margin-left:-20px;color:#e5ddc0;">Aún no hay puntajes guardados.</li>';
            // Sale de la función sin ejecutar acciones adicionales.
            return;
        }
        list.forEach((entry) => {
            // Construye un nodo <li> en memoria para renderizar el resultado sin usar innerHTML.
            const li = document.createElement("li");
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            li.textContent = `${entry.name} — ${entry.score} pts`;
            rankList.appendChild(li);
        });
    }

    // Función stopTimer (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function stopTimer() {
        // Compara valor y tipo sin coerción implícita (timerId !== null).
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    // Función startTimer (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function startTimer() {
        stopTimer();
        // Compara valor y tipo sin coerción implícita (mode !== "exam").
        if (mode !== "exam") {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            timerEl.textContent = mode === "study" ? "📖 Sin límite" : "🔁 Refuerzo";
            // Sale de la función sin ejecutar acciones adicionales.
            return;
        }
        timeLeft = SECONDS_PER_QUESTION;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        timerEl.textContent = `⏳ ${timeLeft}s`;
        timerId = setInterval(() => {
            timeLeft -= 1;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            timerEl.textContent = `⏳ ${timeLeft}s`;
            // Bifurca la lógica cuando se cumple (timeLeft <= 0).
            if (timeLeft <= 0) {
                stopTimer();
                resolveQuestion(-1);
            }
        }, 1000);
    }

    // Función buildPool (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function buildPool() {
        // Captura el valor actual ingresado en el control para procesarlo en selectedTopic.
        const selectedTopic = topicFilter ? topicFilter.value : "ALL";
        // Prepara pool con el valor derivado de selectedTopic === "ALL".
        let pool = selectedTopic === "ALL"
            ? [...QUESTION_BANK]
            : QUESTION_BANK.filter((q) => q.topic === selectedTopic);

        // Compara valor y tipo sin coerción implícita (mode === "review").
        if (mode === "review") {
            // Prepara missed con el valor derivado de new Set(loadJson(MISSED_KEY, [])).
            const missed = new Set(loadJson(MISSED_KEY, []));
            // Constante missedPool: almacena la función flecha que procesa esta acción en Quiz Tecnico.
            const missedPool = pool.filter((q) => missed.has(q.id));
            // Bifurca la lógica cuando se cumple (missedPool.length > 0).
            if (missedPool.length > 0) pool = missedPool;
        }
        // Entrega pool al invocador.
        return pool;
    }

    // Función showQuestion (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function showQuestion() {
        answered = false;
        // Prepara q con el valor derivado de activeQuestions[idx].
        const q = activeQuestions[idx];
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        progressEl.textContent = `Pregunta ${idx + 1} / ${activeQuestions.length}`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        scoreEl.textContent = `Puntos: ${score}`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        streakEl.textContent = `Racha: ${streak} 🔥`;
        fillEl.style.width = `${Math.round((idx / activeQuestions.length) * 100)}%`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        topicEl.textContent = q.topic;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        textEl.textContent = q.text;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        fbEl.textContent = "";
        // Bifurca la lógica cuando se cumple (expEl).
        if (expEl) {
            expEl.hidden = true;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            expEl.textContent = "";
        }
        btnNext.hidden = true;

        optionsEl.innerHTML = "";
        // Prepara frag con el valor derivado de document.createDocumentFragment().
        const frag = document.createDocumentFragment();
        q.options.forEach((opt, i) => {
            // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "opt-btn";
            btn.dataset.idx = String(i);
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
            frag.appendChild(btn);
        });
        optionsEl.appendChild(frag);
        startTimer();
    }

    // Función resolveQuestion (recibiendo (chosenIdx)): encapsula esta lógica de Quiz Tecnico.
    function resolveQuestion(chosenIdx) {
        // Bifurca la lógica cuando se cumple (answered).
        if (answered) return;
        answered = true;
        stopTimer();

        // Prepara q con el valor derivado de activeQuestions[idx].
        const q = activeQuestions[idx];
        // Prepara buttons con el valor derivado de optionsEl.querySelectorAll(".opt-btn").
        const buttons = optionsEl.querySelectorAll(".opt-btn");
        buttons.forEach((b) => {
            // Lee el metadato HTML data-* asociado en i para decidir la variante a ejecutar.
            const i = Number(b.dataset.idx);
            b.disabled = true;
            // Compara valor y tipo sin coerción implícita (i === q.answer) b.classList.add("is-correct").
            if (i === q.answer) b.classList.add("is-correct");
            else if (i === chosenIdx) b.classList.add("is-wrong");
        });

        // Prepara isCorrect con el valor derivado de chosenIdx === q.answer.
        const isCorrect = chosenIdx === q.answer;
        recordMissed(q.id, isCorrect);

        // Bifurca la lógica cuando se cumple (isCorrect).
        if (isCorrect) {
            streak += 1;
            // Prepara bonus con el valor derivado de streak >= 3 ? 5 : 0.
            const bonus = streak >= 3 ? 5 : 0;
            score += 10 + bonus;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            fbEl.textContent = `✅ ¡Correcto! +${10 + bonus} puntos${bonus ? " (incluye bono de racha)" : ""}.`;
        } else if (chosenIdx === -1) {
            streak = 0;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            fbEl.textContent = `⌛ Tiempo agotado. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        } else {
            streak = 0;
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            fbEl.textContent = `❌ Incorrecto. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        }

        // Bifurca la lógica cuando se cumple (expEl && q.explanation).
        if (expEl && q.explanation) {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            expEl.textContent = `💡 ${q.explanation}`;
            expEl.hidden = false;
        }

        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        scoreEl.textContent = `Puntos: ${score}`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        streakEl.textContent = `Racha: ${streak} 🔥`;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        btnNext.textContent = idx === activeQuestions.length - 1 ? "Ver resultado final 🏁" : "Siguiente pregunta ➡";
        btnNext.hidden = false;
    }

    // Función showResults (sin parámetros): encapsula esta lógica de Quiz Tecnico.
    function showResults() {
        stopTimer();
        fillEl.style.width = "100%";
        qStage.hidden = true;
        rStage.hidden = false;
        // Prepara maxBase con el valor derivado de activeQuestions.length * 10.
        const maxBase = activeQuestions.length * 10;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        rTitle.textContent = score >= maxBase * 0.8 ? "🏆 ¡Excelente dominio!" : "🎯 ¡Buen entrenamiento!";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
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

    // Escucha el evento "click" en optionsEl para actualizar el estado y la vista ante la interacción.
    optionsEl.addEventListener("click", (e) => {
        // Prepara btn con el valor derivado de e.target.closest(".opt-btn").
        const btn = e.target.closest(".opt-btn");
        // Corta la ejecución temprana si falta btn para evitar referencias nulas.
        if (!btn) return;
        resolveQuestion(Number(btn.dataset.idx));
    });

    // Escucha el evento "click" en btnNext para actualizar el estado y la vista ante la interacción.
    btnNext.addEventListener("click", () => {
        idx += 1;
        // Bifurca la lógica cuando se cumple (idx < activeQuestions.length) showQuestion().
        if (idx < activeQuestions.length) showQuestion();
        else showResults();
    });

    // Escucha el evento "click" en btnSave para actualizar el estado y la vista ante la interacción.
    btnSave.addEventListener("click", () => {
        // Captura el valor actual ingresado en el control para procesarlo en name.
        const name = nameInput.value.trim() || "Estudiante";
        // Prepara list con el valor derivado de loadJson(RANK_KEY, []).
        const list = loadJson(RANK_KEY, []);
        list.push({ name, score });
        list.sort((a, b) => b.score - a.score);
        saveJson(RANK_KEY, list.slice(0, 5));
        btnSave.disabled = true;
        renderRank();
    });

    // Escucha el evento "click" en btnRestart para actualizar el estado y la vista ante la interacción.
    btnRestart.addEventListener("click", restartQuiz);

    modeButtons.forEach((btn) => {
        // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
        btn.addEventListener("click", () => {
            mode = btn.dataset.mode;
            // Ejecuta esta operación dentro del flujo interactivo (modeButtons.forEach((b) => b.classList.toggl).
            modeButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
            restartQuiz();
        });
    });

    // Bifurca la lógica cuando se cumple (topicFilter).
    if (topicFilter) {
        // Escucha el evento "change" en topicFilter para actualizar el estado y la vista ante la interacción.
        topicFilter.addEventListener("change", restartQuiz);
    }

    updateReviewCounter();
    renderRank();
    restartQuiz();
})();
