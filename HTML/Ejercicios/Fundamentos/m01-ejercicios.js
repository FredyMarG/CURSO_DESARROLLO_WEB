/**
 * ==========================================================================
 * VALIDADOR INTERACTIVO DE EJERCICIOS — FUNDAMENTOS 01 (m01-ejercicios.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Comprueba las respuestas conceptuales, prácticas y diagnósticas de los
 *   ejercicios iniciales (`01-introduccion-web` y `02-url-http-y-devtools`),
 *   mostrando retroalimentación accesible sin exigir CSS ni JS previos.
 *
 * Dependencias:
 *   - HTML: formularios `[data-hc-exercise]` en `Ejercicios/Fundamentos/`.
 *   - Nota pedagógica: código de infraestructura; no es requisito de aprendizaje en 01.
 * ==========================================================================
 */

"use strict";

(function () {
    // Diccionario de claves correctas indexado por identificador interno de ejercicio.
    const ANSWERS = {
        "m01-e01": { q1: "internet", q2: "dns", q3: "query", q4: "css" },
        "m01-e02": { q1: "https", q2: "404", q3: "network", q4: "http" },
    };

    const form = document.querySelector("[data-hc-exercise]"); // Localiza el formulario activo en la página.
    if (!form) return; // Sale si la vista actual no contiene formulario de ejercicio.

    const exId = form.dataset.hcExercise; // Identificador del ejercicio actual ("m01-e01" o "m01-e02").
    const expected = ANSWERS[exId]; // Recupera las respuestas esperadas para ese ejercicio.
    const feedback = document.getElementById("hcExFeedback"); // Región viva accesible para retroalimentación.
    const resetBtn = document.getElementById("hcExReset"); // Botón opcional para limpiar selecciones.
    if (!expected || !feedback) return; // Evita errores si faltan claves o contenedor de salida.

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Evita recargar la página para validar localmente en el navegador.
        const keys = Object.entries(expected); // Convierte las claves esperadas en pares [pregunta, respuesta].
        const missing = keys.filter(([name]) => !form.querySelector(`input[name="${name}"]:checked`)); // Detecta vacías.
        if (missing.length > 0) {
            feedback.dataset.state = "error"; // Marca el aviso con estilo de error.
            feedback.textContent = `Responde todas las cuestiones antes de comprobar (faltan ${missing.length}).`; // Guía al alumno.
            return; // Detiene la validación hasta completar todas las preguntas.
        }

        let hits = 0; // Inicializa el contador de aciertos.
        for (const [name, ans] of keys) {
            if (form.querySelector(`input[name="${name}"]:checked`)?.value === ans) hits += 1; // Suma si coincide.
        }

        if (hits === keys.length) {
            feedback.dataset.state = "ok"; // Aplica estado visual de éxito.
            feedback.textContent = `Correcto: ${hits}/${keys.length} respuestas válidas. Puedes avanzar a la siguiente actividad.`;
        } else {
            feedback.dataset.state = "error"; // Aplica estado visual de corrección pendiente.
            feedback.textContent = `Obtuviste ${hits}/${keys.length} aciertos. Revisa las pistas progresivas y corrige las opciones pendientes.`;
        }
    });

    resetBtn?.addEventListener("click", () => {
        form.reset(); // Restaura todos los controles del formulario al estado inicial.
        delete feedback.dataset.state; // Limpia atributos de estado (ok/error).
        feedback.textContent = "Formulario reiniciado. Elige una opción por cada apartado."; // Mensaje accesible neutro.
    });
})();
