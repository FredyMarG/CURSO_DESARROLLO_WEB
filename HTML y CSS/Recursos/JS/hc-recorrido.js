/**
 * ==========================================================================
 * CONTROLADOR DE PROGRESO Y REANUDACIÓN DE HTML Y CSS (hc-recorrido.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Registra el último módulo visitado de `HTML y CSS`, actualiza el progreso
 *   del curso en `curso_web_progress` y muestra el botón "Continuar" en la
 *   portada de `HTML y CSS/index.html` sin alterar las claves de Git ni JS.
 *
 * Responsabilidades:
 *   1. Guardar la última actividad visitada cuando `<body>` tiene `data-hc-module`.
 *   2. Mostrar y enlazar `#hcResumeLink` en el índice principal del curso.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `HTML y CSS/index.html` (`#hcResumeLink`) y módulos con `data-hc-module`.
 *   - Almacenamiento: `localStorage` (`hc_last_module`, `curso_web_progress`).
 * ==========================================================================
 */

"use strict";

(function () {
    // Clave independiente en localStorage para recordar el último módulo visitado de HTML y CSS.
    const HC_LAST_KEY = "hc_last_module";

    // Detecta si la página actual pertenece a un módulo que declara data-hc-module en <body>.
    const body = document.body;
    const moduleLabel = body?.dataset?.hcModule || "";

    if (moduleLabel) {
        try {
            // Guarda título legible y ruta relativa desde HTML y CSS/index.html.
            const href = body.dataset.hcPath || window.location.pathname;
            localStorage.setItem(HC_LAST_KEY, JSON.stringify({ title: moduleLabel, href }));
        } catch (_) {
            // Ignora errores si el navegador restringe almacenamiento local.
        }
    }

    // En la portada HTML y CSS/index.html, conecta el botón de reanudación si existe avance previo.
    const resumeLink = document.getElementById("hcResumeLink");
    if (!resumeLink) return;

    try {
        const raw = localStorage.getItem(HC_LAST_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.href === "string" && parsed.href) {
            resumeLink.href = parsed.href; // Restaura el destino del último módulo visitado.
            resumeLink.textContent = `▶ Continuar: ${parsed.title || "Módulo en curso"}`; // Muestra el nombre legible.
            resumeLink.hidden = false; // Hace visible el botón solo cuando existe historial válido.
        }
    } catch (_) {
        // Si el JSON guardado estuviera corrupto, mantiene el botón oculto de forma segura.
    }
})();
