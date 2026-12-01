/**
 * ==========================================================================
 * VALIDADOR INTERACTIVO DE EJERCICIOS M01 (m01-ejercicios.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Comprueba las respuestas conceptuales, prácticas y diagnósticas de los
 *   ejercicios de M01 (`01-introduccion-web` y `02-url-http-y-devtools`),
 *   mostrando retroalimentación accesible sin exigir CSS ni JS previos.
 *
 * Dependencias:
 *   - HTML: formularios `[data-hc-exercise]` en `Ejercicios/Fundamentos/`.
 * ==========================================================================
 */

"use strict";

(function () {
    const ANSWERS = {
        "m01-e01": { q1: "internet", q2: "dns", q3: "query", q4: "css" },
        "m01-e02": { q1: "https", q2: "404", q3: "network", q4: "http" },
    };

    const form = document.querySelector("[data-hc-exercise]");
    if (!form) return;

    const exId = form.dataset.hcExercise;
    const expected = ANSWERS[exId];
    const feedback = document.getElementById("hcExFeedback");
    const resetBtn = document.getElementById("hcExReset");
    if (!expected || !feedback) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Valida localmente sin recargar la página.
        const keys = Object.entries(expected);
        const missing = keys.filter(([name]) => !form.querySelector(`input[name="${name}"]:checked`));
        if (missing.length > 0) {
            feedback.dataset.state = "error";
            feedback.textContent = `Responde todas las cuestiones antes de comprobar (faltan ${missing.length}).`;
            return;
        }

        let hits = 0;
        for (const [name, ans] of keys) {
            if (form.querySelector(`input[name="${name}"]:checked`)?.value === ans) hits += 1;
        }

        if (hits === keys.length) {
            feedback.dataset.state = "ok";
            feedback.textContent = `Correcto: ${hits}/${keys.length} respuestas válidas. Puedes avanzar a la siguiente actividad.`;
        } else {
            feedback.dataset.state = "error";
            feedback.textContent = `Obtuviste ${hits}/${keys.length} aciertos. Revisa las pistas progresivas y corrige las opciones pendientes.`;
        }
    });

    resetBtn?.addEventListener("click", () => {
        form.reset(); // Restaura el formulario al estado inicial.
        delete feedback.dataset.state;
        feedback.textContent = "Formulario reiniciado. Elige una opción por cada apartado.";
    });
})();
