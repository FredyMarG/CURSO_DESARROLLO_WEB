/**
 * ==========================================================================
 * MOTOR DE EVALUACIONES PARA HTML Y CSS (Evaluaciones/evaluaciones.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Evalúa cuestionarios acreditables por nivel en `HTML y CSS/Evaluaciones/`,
 *   persiste resultados en `localStorage` (`hc_assessments`) y refleja el
 *   estado aprobado/pendiente en `Evaluaciones/index.html`.
 *
 * Responsabilidades:
 *   1. Validar respuestas seleccionadas sin permitir envíos incompletos.
 *   2. Calcular puntaje, emitir retroalimentación accesible y guardar estado.
 *   3. Actualizar las tarjetas del índice de evaluaciones al cargar.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `Evaluaciones/index.html` y `Evaluaciones/fundamentos.html`.
 *   - Almacenamiento: `localStorage` clave `hc_assessments`.
 * ==========================================================================
 */

"use strict";

(function () {
    const STORAGE_KEY = "hc_assessments"; // Clave dedicada para resultados de evaluaciones HTML y CSS.
    const ANSWERS = {
        "m01-fundamentos": {
            minPass: 5,
            keys: { q1: "a", q2: "a", q3: "b", q4: "b", q5: "a", q6: "a" },
        },
    };

    // Lee de forma segura el mapa de evaluaciones almacenado en localStorage.
    function readAssessments() {
        try {
            const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
        } catch (_) {
            return {}; // Si hay datos corruptos, devuelve un objeto limpio sin lanzar excepción.
        }
    }

    // Actualiza las tarjetas del índice de evaluaciones si existen elementos data-hc-assessment-result.
    const savedMap = readAssessments();
    document.querySelectorAll("[data-hc-assessment-result]").forEach((el) => {
        const id = el.dataset.hcAssessmentResult;
        const record = savedMap[id];
        if (!record) return;
        el.textContent = record.passed
            ? `Aprobada (${record.score}/${record.total}) · Repasar evaluación`
            : `Último intento: ${record.score}/${record.total} · Reintentar`;
    });

    // Conecta el formulario de evaluación si la vista actual contiene [data-hc-eval].
    const form = document.querySelector("[data-hc-eval]");
    if (!form) return;

    const evalId = form.dataset.hcEval;
    const config = ANSWERS[evalId];
    const feedback = document.getElementById("hcEvalFeedback");
    const resetBtn = document.getElementById("hcEvalReset");
    if (!config || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Evita recargar la página para validar en el cliente.
        const entries = Object.entries(config.keys);
        const missing = entries.filter(([name]) => !form.querySelector(`input[name="${name}"]:checked`));
        if (missing.length > 0) {
            feedback.dataset.state = "error";
            feedback.textContent = `Faltan ${missing.length} pregunta(s) por responder antes de comprobar.`;
            return;
        }

        let score = 0;
        for (const [name, expected] of entries) {
            const chosen = form.querySelector(`input[name="${name}"]:checked`)?.value;
            if (chosen === expected) score += 1;
        }

        const total = entries.length;
        const passed = score >= config.minPass;
        feedback.dataset.state = passed ? "ok" : "error";
        feedback.textContent = passed
            ? `Evaluación acreditada: ${score}/${total} aciertos. Resultado guardado en tu navegador.`
            : `Resultado: ${score}/${total} aciertos (necesitas al menos ${config.minPass}/${total}). Revisa las pistas y vuelve a intentarlo.`;

        try {
            const current = readAssessments();
            current[evalId] = { score, total, passed, updatedAt: new Date().toISOString() };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
        } catch (_) {
            // Ignora fallo de cuota o almacenamiento bloqueado manteniendo la retroalimentación visual.
        }
    });

    resetBtn?.addEventListener("click", () => {
        form.reset(); // Limpia todas las selecciones de radio buttons.
        delete feedback.dataset.state;
        feedback.textContent = "Respuestas reiniciadas. Selecciona una opción por cada pregunta.";
    });
})();
