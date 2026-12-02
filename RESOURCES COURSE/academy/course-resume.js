/**
 * ==========================================================================
 * CONTROLADOR DE REANUDACIÓN REUTILIZABLE (RESOURCES COURSE/academy/course-resume.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Registra el último módulo visitado de un curso y activa el botón de
 *   reanudación en su índice principal sin duplicar scripts por curso.
 *
 * Responsabilidades:
 *   1. Guardar título y ruta relativa cuando `<body>` declara `data-course-module`
 *      o `data-hc-module`.
 *   2. Restaurar y mostrar `#courseResumeLink` o `#hcResumeLink` en la portada.
 *
 * Dependencias y almacenamiento:
 *   - `localStorage`: usa la clave declarada en `data-course-resume-key` o
 *     una clave independiente derivada de `data-course-id`.
 * ==========================================================================
 */

"use strict";

(function () {
    const body = document.body; // Referencia al cuerpo del documento actual.
    const courseId = body?.dataset?.courseId; // Identificador estable y exclusivo del curso.
    const storageKey = body?.dataset?.courseResumeKey || (courseId ? `academy_${courseId}_last_module` : ""); // Aísla el historial por curso.
    if (!storageKey) return; // Evita compartir accidentalmente progreso entre cursos sin configurar.
    const moduleLabel = body?.dataset?.courseModule || body?.dataset?.hcModule || ""; // Título legible del módulo.

    if (moduleLabel) {
        try {
            const href = body.dataset.coursePath || body.dataset.hcPath || window.location.pathname; // Ruta relativa.
            localStorage.setItem(storageKey, JSON.stringify({ title: moduleLabel, href })); // Guarda último acceso.
        } catch (_) {
            // Ignora errores si el navegador restringe el acceso a localStorage.
        }
    }

    // Busca el botón de reanudación genérico o el alias histórico `#hcResumeLink`.
    const resumeLink = document.getElementById("courseResumeLink") || document.getElementById("hcResumeLink");
    if (!resumeLink) return; // Sale limpiamente si la página no es un índice con botón de reanudación.

    try {
        const raw = localStorage.getItem(storageKey); // Lee el registro guardado para este curso.
        if (!raw) return; // No muestra el botón si todavía no hay historial registrado.
        const parsed = JSON.parse(raw); // Deserializa el objeto { title, href }.
        if (parsed && typeof parsed.href === "string" && parsed.href) {
            resumeLink.href = parsed.href; // Restaura el destino del último módulo visitado.
            resumeLink.textContent = `▶ Continuar: ${parsed.title || "Módulo en curso"}`; // Muestra nombre legible.
            resumeLink.hidden = false; // Hace visible el botón al confirmar datos válidos.
        }
    } catch (_) {
        // Si el JSON guardado estuviera corrupto, mantiene el botón oculto de forma segura.
    }
})();
