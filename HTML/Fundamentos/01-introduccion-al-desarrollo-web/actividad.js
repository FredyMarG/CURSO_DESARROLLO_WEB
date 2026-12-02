/**
 * ==========================================================================
 * ACTIVIDAD INTERACTIVA DEL MÓDULO 01: INTRODUCCIÓN AL DESARROLLO WEB
 * --------------------------------------------------------------------------
 * Propósito:
 *   Proporciona el inspector interactivo de URL integrado en la diapositiva
 *   de laboratorio del Módulo 01 y la comprobación rápida de conceptos.
 *   Este archivo pertenece a la infraestructura del simulador educativo; el
 *   estudiante no necesita dominar JavaScript en M01 para cursar el módulo.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `HTML y CSS/Fundamentos/01-introduccion-al-desarrollo-web/index.html`
 *     (`#m01UrlInput`, `#m01UrlBtn`, `#m01UrlOutput`).
 *   - Motor compartido: `RESOURCES COURSE/plantilla/slides-engine.js`.
 * ==========================================================================
 */

"use strict";

(function () {
    const urlInput = document.getElementById("m01UrlInput"); // Campo donde el estudiante escribe o prueba una URL.
    const urlBtn = document.getElementById("m01UrlBtn"); // Botón que ejecuta la descomposición de la URL.
    const urlOutput = document.getElementById("m01UrlOutput"); // Región viva donde se muestran las partes detectadas.

    if (!urlInput || !urlBtn || !urlOutput) return; // Sale limpiamente si la vista no contiene el simulador.

    // Descompone una URL válida usando la API nativa URL del navegador sin llamadas de red.
    function inspectUrl() {
        const raw = urlInput.value.trim(); // Elimina espacios accidentales al inicio o final.
        if (!raw) {
            urlOutput.textContent = "Escribe una URL completa (por ejemplo: https://developer.mozilla.org/es/docs/Web).";
            return;
        }
        try {
            const parsed = new URL(raw); // Valida y analiza esquema, host, puerto, ruta, query y fragmento.
            const parts = [
                `Esquema: ${parsed.protocol}`,
                `Host: ${parsed.hostname}`,
                `Puerto: ${parsed.port || (parsed.protocol === "https:" ? "443 (por defecto)" : parsed.protocol === "http:" ? "80 (por defecto)" : "N/A")}`,
                `Ruta: ${parsed.pathname}`,
                `Query: ${parsed.search || "(ninguna)"}`,
                `Fragmento (solo navegador): ${parsed.hash || "(ninguno)"}`,
            ];
            urlOutput.textContent = parts.join(" | "); // Muestra todas las partes en texto plano seguro.
        } catch (_) {
            urlOutput.textContent = "URL no válida. Asegúrate de incluir el esquema (https:// o http://)."; // Retroalimentación clara ante formato incompleto.
        }
    }

    urlBtn.addEventListener("click", inspectUrl); // Permite analizar al pulsar el botón.
    inspectUrl(); // Ejecuta un primer análisis inicial con el ejemplo precargado.
})();
