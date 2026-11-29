/**
 * ============================================================================
 * QUIZ TÉCNICO INTERACTIVO — BANCO DE PREGUNTAS, TEMPORIZADOR Y RANKING
 * Usa setInterval, delegación de eventos y localStorage.
 * Comentado línea por línea en español.
 * ============================================================================
 */
(() => {
    'use strict'; // Activa modo estricto

    // Clave en localStorage para almacenar el Top 5 de puntajes
    const RANK_KEY = 'curso_quiz_tecnico_top5_v1';
    const SECONDS_PER_QUESTION = 15; // Tiempo límite por pregunta

    // Banco de 10 preguntas sobre HTML5, CSS3 y JavaScript
    const QUESTIONS = [
        { topic: 'HTML5', text: '¿Qué par de etiquetas nativas permiten crear un acordeón accesible sin JavaScript?', options: ['<section> y <aside>', '<details> y <summary>', '<dialog> y <menu>', '<figure> y <figcaption>'], answer: 1 },
        { topic: 'HTML5', text: '¿Qué atributo obliga a rellenar un campo antes de enviar un <form>?', options: ['validate', 'mandatory', 'required', 'checked'], answer: 2 },
        { topic: 'CSS3', text: '¿Qué propiedad habilita consultas @container basadas en el ancho del contenedor padre?', options: ['container-type: inline-size', 'display: container', 'position: relative', 'contain: strict-box'], answer: 0 },
        { topic: 'CSS3', text: '¿Qué pseudo-clase permite estilizar un elemento padre según el estado de un hijo?', options: [':where()', ':is()', ':has()', ':not()'], answer: 2 },
        { topic: 'CSS3', text: '¿Qué propiedad mantiene oculta la cara trasera durante un giro 3D con rotateY?', options: ['perspective: none', 'backface-visibility: hidden', 'overflow: clip', 'transform-origin: center'], answer: 1 },
        { topic: 'JavaScript', text: '¿Qué método de Array transforma cada elemento devolviendo un nuevo arreglo sin mutar el original?', options: ['.forEach()', '.splice()', '.map()', '.push()'], answer: 2 },
        { topic: 'JavaScript', text: 'En delegación de eventos, ¿qué método busca el ancestro más cercano que cumpla un selector?', options: ['e.target.closest()', 'e.target.parentOnly()', 'document.querySelectorAll()', 'e.stopImmediatePropagation()'], answer: 0 },
        { topic: 'JavaScript', text: '¿Qué API nativa permite cancelar una petición fetch() en curso?', options: ['Promise.cancel()', 'AbortController', 'ClearTimeout()', 'EventSource'], answer: 1 },
        { topic: 'JavaScript', text: '¿Qué método de JSON convierte un string JSON válido en objeto JavaScript?', options: ['JSON.stringify()', 'JSON.parse()', 'JSON.decode()', 'Object.fromEntries()'], answer: 1 },
        { topic: 'JavaScript', text: '¿Qué almacenamiento del navegador persiste incluso después de cerrar la pestaña?', options: ['sessionStorage', 'localStorage', 'Variable global let', 'RequestCache temporal'], answer: 1 }
    ];

    // Referencias a nodos del DOM
    const progressEl = document.getElementById('qProgress');
    const scoreEl = document.getElementById('qScore');
    const streakEl = document.getElementById('qStreak');
    const timerEl = document.getElementById('qTimer');
    const fillEl = document.getElementById('progressFill');
    const topicEl = document.getElementById('qTopic');
    const textEl = document.getElementById('qText');
    const optionsEl = document.getElementById('optionsGrid');
    const fbEl = document.getElementById('qFeedback');
    const btnNext = document.getElementById('btnNext');
    const qStage = document.getElementById('questionStage');
    const rStage = document.getElementById('resultStage');
    const rTitle = document.getElementById('resultTitle');
    const rDesc = document.getElementById('resultDesc');
    const nameInput = document.getElementById('playerName');
    const btnSave = document.getElementById('btnSaveScore');
    const rankList = document.getElementById('rankList');

    // Estado interno del juego
    let idx = 0; // Índice de la pregunta actual
    let score = 0; // Puntuación acumulada
    let streak = 0; // Racha de aciertos seguidos
    let timeLeft = SECONDS_PER_QUESTION; // Segundos restantes
    let timerId = null; // ID del setInterval activo
    let answered = false; // Evita múltiples respuestas en una misma pregunta

    // Carga el ranking guardado en localStorage
    function loadRank() {
        try {
            const raw = localStorage.getItem(RANK_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            return [];
        }
    }

    // Dibuja el Top 5 en el panel lateral
    function renderRank() {
        const list = loadRank();
        rankList.innerHTML = '';
        if (list.length === 0) {
            rankList.innerHTML = '<li style="list-style:none;margin-left:-20px;color:#e5ddc0;">Aún no hay puntajes guardados.</li>';
            return;
        }
        list.forEach((entry) => {
            const li = document.createElement('li');
            li.textContent = `${entry.name} — ${entry.score} pts`;
            rankList.appendChild(li);
        });
    }

    // Detiene el temporizador activo si existe
    function stopTimer() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    // Inicia la cuenta regresiva de 15 segundos para la pregunta actual
    function startTimer() {
        stopTimer();
        timeLeft = SECONDS_PER_QUESTION;
        timerEl.textContent = `⏳ ${timeLeft}s`;
        timerId = setInterval(() => {
            timeLeft -= 1;
            timerEl.textContent = `⏳ ${timeLeft}s`;
            if (timeLeft <= 0) {
                stopTimer();
                resolveQuestion(-1); // Marca tiempo agotado
            }
        }, 1000);
    }

    // Muestra la pregunta correspondiente al índice actual
    function showQuestion() {
        answered = false;
        const q = QUESTIONS[idx];
        progressEl.textContent = `Pregunta ${idx + 1} / ${QUESTIONS.length}`;
        scoreEl.textContent = `Puntos: ${score}`;
        streakEl.textContent = `Racha: ${streak} 🔥`;
        fillEl.style.width = `${Math.round((idx / QUESTIONS.length) * 100)}%`;
        topicEl.textContent = q.topic;
        textEl.textContent = q.text;
        fbEl.textContent = '';
        btnNext.hidden = true;

        optionsEl.innerHTML = '';
        const frag = document.createDocumentFragment();
        q.options.forEach((opt, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'opt-btn';
            btn.dataset.idx = String(i);
            btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
            frag.appendChild(btn);
        });
        optionsEl.appendChild(frag);
        startTimer();
    }

    // Evalúa la opción elegida (-1 si se agotó el tiempo)
    function resolveQuestion(chosenIdx) {
        if (answered) return;
        answered = true;
        stopTimer();

        const q = QUESTIONS[idx];
        const buttons = optionsEl.querySelectorAll('.opt-btn');
        buttons.forEach((b) => {
            const i = Number(b.dataset.idx);
            b.disabled = true;
            if (i === q.answer) b.classList.add('is-correct');
            else if (i === chosenIdx) b.classList.add('is-wrong');
        });

        if (chosenIdx === q.answer) {
            streak += 1;
            const bonus = streak >= 3 ? 5 : 0; // Bono por racha de 3+ aciertos
            score += 10 + bonus;
            fbEl.textContent = `✅ ¡Correcto! +${10 + bonus} puntos${bonus ? ' (incluye bono de racha)' : ''}.`;
        } else if (chosenIdx === -1) {
            streak = 0;
            fbEl.textContent = `⌛ Tiempo agotado. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        } else {
            streak = 0;
            fbEl.textContent = `❌ Incorrecto. La respuesta correcta era la ${String.fromCharCode(65 + q.answer)}.`;
        }

        scoreEl.textContent = `Puntos: ${score}`;
        streakEl.textContent = `Racha: ${streak} 🔥`;
        btnNext.textContent = idx === QUESTIONS.length - 1 ? 'Ver resultado final 🏁' : 'Siguiente pregunta ➡';
        btnNext.hidden = false;
    }

    // Muestra la pantalla final al responder todas las preguntas
    function showResults() {
        stopTimer();
        fillEl.style.width = '100%';
        qStage.hidden = true;
        rStage.hidden = false;
        rTitle.textContent = score >= 80 ? '🏆 ¡Excelente dominio!' : '🎯 ¡Buen entrenamiento!';
        rDesc.textContent = `Obtuviste ${score} puntos en ${QUESTIONS.length} preguntas de HTML5, CSS3 y JavaScript.`;
        btnSave.disabled = false;
    }

    // Delegación de clics sobre las opciones de respuesta
    optionsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.opt-btn');
        if (!btn) return;
        resolveQuestion(Number(btn.dataset.idx));
    });

    // Avanza a la siguiente pregunta o muestra el resultado final
    btnNext.addEventListener('click', () => {
        idx += 1;
        if (idx < QUESTIONS.length) showQuestion();
        else showResults();
    });

    // Guarda el puntaje actual en el Top 5 de localStorage
    btnSave.addEventListener('click', () => {
        const name = nameInput.value.trim() || 'Estudiante';
        const list = loadRank();
        list.push({ name, score });
        list.sort((a, b) => b.score - a.score);
        try {
            localStorage.setItem(RANK_KEY, JSON.stringify(list.slice(0, 5)));
        } catch (_) {}
        btnSave.disabled = true;
        renderRank();
    });

    // Reinicia el cuestionario desde la pregunta 1
    document.getElementById('btnRestart').addEventListener('click', () => {
        idx = 0;
        score = 0;
        streak = 0;
        rStage.hidden = true;
        qStage.hidden = false;
        showQuestion();
    });

    renderRank();
    showQuestion();
})();
