/**
 * ==========================================================================
 * CONTROLADOR DEL CENTRO DE LABORATORIOS CSS (CSS/Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Gestiona los tres simuladores interactivos de CSS (Box Model,
 *   Especificidad y Flexbox) con salida accesible en regiones aria-live.
 * Responsabilidades:
 *   1. Calcular dimensiones reales con content-box vs border-box.
 *   2. Calcular la tupla (ID, Clase, Elemento) de selectores CSS.
 *   3. Resumir la distribución en ejes principal y cruzado de Flexbox.
 * Dependencias:
 *   - HTML: CSS/Laboratorios/index.html.
 * ==========================================================================
 */
"use strict";

(function () {
    // 1. Calculadora de Box Model (content-box vs border-box).
    const boxBtn = document.getElementById("cssLabBoxBtn");
    const boxOut = document.getElementById("cssLabBoxOut");
    if (boxBtn && boxOut) {
        boxBtn.addEventListener("click", () => {
            const width = Number(document.getElementById("cssLabWidth")?.value || 0);
            const padding = Number(document.getElementById("cssLabPadding")?.value || 0);
            const sizing = document.getElementById("cssLabSizing")?.value || "border-box";
            const total = sizing === "border-box" ? width : width + padding;
            boxOut.dataset.state = "ok";
            boxOut.textContent = `box-sizing: ${sizing} → ancho visual total = ${total} px (contenido ${sizing === "border-box" ? Math.max(0, width - padding) : width} px + padding ${padding} px).`;
        });
    }

    // 2. Simulador de Especificidad CSS (A, B, C).
    const specBtn = document.getElementById("cssLabSpecBtn");
    const specOut = document.getElementById("cssLabSpecOut");
    if (specBtn && specOut) {
        specBtn.addEventListener("click", () => {
            const raw = (document.getElementById("cssLabSelector")?.value || "").trim();
            if (!raw) {
                specOut.dataset.state = "error";
                specOut.textContent = "Escribe un selector CSS válido para calcular su especificidad.";
                return;
            }
            const ids = (raw.match(/#[a-zA-Z_-][\w-]*/g) || []).length;
            const classes = (raw.match(/(\.[a-zA-Z_-][\w-]*|\[[^\]]+\]|:(?!:)[\w-]+)/g) || []).length;
            const cleanForTags = raw
                .replace(/#[a-zA-Z_-][\w-]*/g, " ")
                .replace(/\.[a-zA-Z_-][\w-]*/g, " ")
                .replace(/\[[^\]]+\]/g, " ")
                .replace(/:{1,2}[\w-]+(\([^)]*\))?/g, " ");
            const elements = (cleanForTags.match(/\b[a-zA-Z][\w-]*\b/g) || []).length;
            specOut.dataset.state = "ok";
            specOut.textContent = `Especificidad (${ids}, ${classes}, ${elements}) → ${ids} ID, ${classes} clase/atributo/pseudoclase, ${elements} elemento.`;
        });
    }

    // 3. Resumen interactivo de Flexbox.
    const flexBtn = document.getElementById("cssLabFlexBtn");
    const flexOut = document.getElementById("cssLabFlexOut");
    if (flexBtn && flexOut) {
        flexBtn.addEventListener("click", () => {
            const justify = document.getElementById("cssLabJustify")?.value || "space-between";
            const align = document.getElementById("cssLabAlign")?.value || "center";
            flexOut.dataset.state = "ok";
            flexOut.textContent = `display: flex; justify-content: ${justify} (eje principal horizontal); align-items: ${align} (eje cruzado vertical).`;
        });
    }
})();
