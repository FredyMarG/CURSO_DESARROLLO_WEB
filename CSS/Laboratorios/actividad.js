/**
 * ==========================================================================
 * CONTROLADOR DEL CENTRO DE LABORATORIOS CSS (CSS/Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Gestiona los tres simuladores interactivos de CSS (Box Model,
 *   Especificidad y Flexbox) con salida accesible en regiones aria-live.
 * Responsabilidades:
 *   1. Ilustrar dimensiones simplificadas con content-box vs border-box, sin bordes.
 *   2. Aproximar la tupla (ID, Clase, Elemento) de selectores simples; no es un analizador CSS completo.
 *   3. Resumir la distribución de Flexbox suponiendo flex-direction: row y escritura horizontal.
 * Dependencias:
 *   - HTML: CSS/Laboratorios/index.html.
 * ==========================================================================
 */
"use strict";

(function () {
    // 1. Calculadora de Box Model (content-box vs border-box).
    // Localiza el botón que activa el cálculo del modelo de caja.
    const boxBtn = document.getElementById("cssLabBoxBtn");
    // Localiza la región de salida que anuncia el resultado.
    const boxOut = document.getElementById("cssLabBoxOut");
    // Solo registra la interacción cuando existen ambos elementos de la vista.
    if (boxBtn && boxOut) {
        // Ejecuta la demostración al activar el botón, no durante la carga.
        boxBtn.addEventListener("click", () => {
            // Convierte el ancho introducido a número; usa cero si el campo está vacío.
            const width = Number(document.getElementById("cssLabWidth")?.value || 0);
            // Lee el relleno total que utiliza esta simulación simplificada.
            const padding = Number(document.getElementById("cssLabPadding")?.value || 0);
            // Lee el modelo de caja seleccionado, con border-box como respaldo.
            const sizing = document.getElementById("cssLabSizing")?.value || "border-box";
            // Calcula el ancho según el modelo simplificado, sin considerar bordes.
            const total = sizing === "border-box" ? width : width + padding;
            boxOut.dataset.state = "ok"; // Comunica el estado visual de la respuesta.
            // Presenta texto literal sin interpretar la entrada como HTML.
            boxOut.textContent = `box-sizing: ${sizing} → ancho visual total = ${total} px (contenido ${sizing === "border-box" ? Math.max(0, width - padding) : width} px + padding ${padding} px).`;
        });
    }

    // 2. Simulador de Especificidad CSS (A, B, C).
    // Localiza el control que inicia el cálculo de especificidad.
    const specBtn = document.getElementById("cssLabSpecBtn");
    // Localiza la región de retroalimentación de especificidad.
    const specOut = document.getElementById("cssLabSpecOut");
    // Solo registra la interacción cuando existen ambos elementos de la vista.
    if (specBtn && specOut) {
        // Ejecuta la demostración al activar el botón, no durante la carga.
        specBtn.addEventListener("click", () => {
            // Lee el selector y elimina espacios exteriores.
            const raw = (document.getElementById("cssLabSelector")?.value || "").trim();
            if (!raw) { // Evita calcular una entrada vacía.
                specOut.dataset.state = "error"; // Comunica el estado visual de la respuesta.
                // Presenta texto literal sin interpretar la entrada como HTML.
                specOut.textContent = "Escribe un selector CSS válido para calcular su especificidad.";
                return; // Termina el intento sin generar una puntuación.
            }
            // Cuenta patrones de ID mediante una expresión regular simplificada.
            const ids = (raw.match(/#[a-zA-Z_-][\w-]*/g) || []).length;
            // Cuenta patrones de clase, atributo y pseudoclase simple; no implementa toda la gramática CSS.
            const classes = (raw.match(/(\.[a-zA-Z_-][\w-]*|\[[^\]]+\]|:(?!:)[\w-]+)/g) || []).length;
            // Retira patrones conocidos para aproximar el recuento de tipos.
            const cleanForTags = raw
                .replace(/#[a-zA-Z_-][\w-]*/g, " ")
                .replace(/\.[a-zA-Z_-][\w-]*/g, " ")
                .replace(/\[[^\]]+\]/g, " ")
                .replace(/:{1,2}[\w-]+(\([^)]*\))?/g, " ");
            // Cuenta palabras restantes como aproximación de selectores de tipo.
            const elements = (cleanForTags.match(/\b[a-zA-Z][\w-]*\b/g) || []).length;
            specOut.dataset.state = "ok"; // Comunica el estado visual de la respuesta.
            // Presenta texto literal sin interpretar la entrada como HTML.
            specOut.textContent = `Especificidad (${ids}, ${classes}, ${elements}) → ${ids} ID, ${classes} clase/atributo/pseudoclase, ${elements} elemento.`;
        });
    }

    // 3. Resumen interactivo de Flexbox.
    // Localiza el botón de la demostración Flexbox.
    const flexBtn = document.getElementById("cssLabFlexBtn");
    // Localiza la región que presenta el resumen de distribución.
    const flexOut = document.getElementById("cssLabFlexOut");
    // Solo registra la interacción cuando existen ambos elementos de la vista.
    if (flexBtn && flexOut) {
        // Ejecuta la demostración al activar el botón, no durante la carga.
        flexBtn.addEventListener("click", () => {
            // Lee la distribución del eje principal elegida.
            const justify = document.getElementById("cssLabJustify")?.value || "space-between";
            // Lee la alineación transversal elegida.
            const align = document.getElementById("cssLabAlign")?.value || "center";
            flexOut.dataset.state = "ok"; // Comunica el estado visual de la respuesta.
            // Presenta texto literal sin interpretar la entrada como HTML.
            flexOut.textContent = `display: flex; justify-content: ${justify} (eje principal horizontal); align-items: ${align} (eje cruzado vertical).`;
        });
    }
})();
