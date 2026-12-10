/**
 * ==========================================================================
 * CONTROLADOR DEL CENTRO DE LABORATORIOS CSS (CSS/Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Gestiona los tres simuladores interactivos de CSS (Box Model,
 *   Especificidad y Flexbox) con salida accesible en regiones aria-live.
 * Responsabilidades:
<<<<<<< HEAD
 *   1. Calcular ancho declarado, contenido y exterior en content-box vs border-box.
 *   2. Calcular la especificidad (ID, Clase/Atributo/Pseudoclase, Elemento/Pseudoelemento)
 *      con soporte para listas, combinadores, :where(), :is(), :not() y :has().
 *   3. Resumir la distribución en ejes principal y cruzado de Flexbox sin asumir
 *      orientación fija cuando cambia flex-direction.
=======
 *   1. Ilustrar dimensiones simplificadas con content-box vs border-box, sin bordes.
 *   2. Aproximar la tupla (ID, Clase, Elemento) de selectores simples; no es un analizador CSS completo.
 *   3. Resumir la distribución de Flexbox suponiendo flex-direction: row y escritura horizontal.
>>>>>>> f9b6226149c569eea6c90d42953cc664fc869d65
 * Dependencias:
 *   - HTML: CSS/Laboratorios/index.html.
 * ==========================================================================
 */
"use strict";

(function () {
    /**
     * Compara dos tuplas de especificidad [a, b, c] en orden lexicográfico.
     *
     * @param {number[]} left - Primera tupla [A, B, C].
     * @param {number[]} right - Segunda tupla [A, B, C].
     * @returns {number} >0 si left gana, <0 si right gana, 0 si empatan.
     */
    function compareSpec(left, right) {
        // Compara primero IDs (A), luego clases/atributos/pseudoclases (B) y por último tipos (C).
        for (let i = 0; i < 3; i++) {
            if (left[i] !== right[i]) return left[i] - right[i];
        }
        return 0;
    }

    /**
     * Divide un selector o argumento funcional por comas de nivel superior,
     * respetando paréntesis () y corchetes [] anidados.
     *
     * @param {string} input - Cadena de selectores CSS.
     * @returns {string[]|null} Lista de selectores o null si hay delimitadores sin cerrar.
     */
    function splitTopLevelCommas(input) {
        const parts = []; // Almacena cada selector separado por coma superior.
        let depthParen = 0; // Nivel actual de paréntesis anidados.
        let depthBracket = 0; // Nivel actual de corchetes de atributo.
        let start = 0; // Índice donde inicia el segmento actual.

        for (let i = 0; i < input.length; i++) {
            const ch = input[i];
            if (ch === "(") depthParen++;
            else if (ch === ")") {
                depthParen--;
                if (depthParen < 0) return null; // Paréntesis de cierre huérfano.
            } else if (ch === "[") depthBracket++;
            else if (ch === "]") {
                depthBracket--;
                if (depthBracket < 0) return null; // Corchete de cierre huérfano.
            } else if (ch === "," && depthParen === 0 && depthBracket === 0) {
                parts.push(input.slice(start, i).trim());
                start = i + 1;
            }
        }
        // Rechaza la entrada si quedó algún paréntesis o corchete abierto.
        if (depthParen !== 0 || depthBracket !== 0) return null;
        parts.push(input.slice(start).trim());
        return parts;
    }

    /**
     * Calcula la especificidad [A, B, C] de un selector CSS simple o complejo.
     *
     * @param {string} selector - Selector CSS individual (sin comas de nivel superior).
     * @returns {number[]|null} Tupla [A, B, C] o null si contiene sintaxis no soportada.
     */
    function computeSingleSpecificity(selector) {
        let a = 0; // Selectores de ID (#nombre).
        let b = 0; // Clases (.x), atributos ([x]) y pseudoclases (:hover).
        let c = 0; // Tipos (div, a) y pseudoelementos (::before).
        let i = 0;

        while (i < selector.length) {
            const ch = selector[i];

            // Ignora espacios, combinadores y selector universal (* vale 0,0,0).
            if (/[\s>+~*]/.test(ch)) {
                i++;
                continue;
            }

            // Identificador (#id): suma 1 a la columna A.
            if (ch === "#") {
                const match = selector.slice(i).match(/^#[a-zA-Z_-][\w-]*/);
                if (!match) return null;
                a++;
                i += match[0].length;
                continue;
            }

            // Clase (.clase): suma 1 a la columna B.
            if (ch === ".") {
                const match = selector.slice(i).match(/^\.[a-zA-Z_-][\w-]*/);
                if (!match) return null;
                b++;
                i += match[0].length;
                continue;
            }

            // Selector de atributo ([attr=...]): suma 1 a la columna B.
            if (ch === "[") {
                const closeIdx = selector.indexOf("]", i + 1);
                if (closeIdx === -1) return null;
                b++;
                i = closeIdx + 1;
                continue;
            }

            // Pseudoelemento (::before) o pseudoclase (:hover, :is(), :where(), :not(), :has()).
            if (ch === ":") {
                if (selector[i + 1] === ":") {
                    const match = selector.slice(i).match(/^::[a-zA-Z_-][\w-]*/);
                    if (!match) return null;
                    c++;
                    i += match[0].length;
                    continue;
                }

                const match = selector.slice(i).match(/^:([a-zA-Z_-][\w-]*)/);
                if (!match) return null;
                const pseudoName = match[1].toLowerCase();
                i += match[0].length;

                // Si la pseudoclase acepta argumentos entre paréntesis, extrae su bloque equilibrado.
                if (selector[i] === "(") {
                    let depth = 1;
                    const argStart = i + 1;
                    i++;
                    while (i < selector.length && depth > 0) {
                        if (selector[i] === "(") depth++;
                        else if (selector[i] === ")") depth--;
                        i++;
                    }
                    if (depth !== 0) return null;
                    const inner = selector.slice(argStart, i - 1);

                    // :where() aporta siempre especificidad cero (0, 0, 0).
                    if (pseudoName === "where") continue;

                    // :is(), :not() y :has() toman el máximo entre sus selectores internos.
                    if (pseudoName === "is" || pseudoName === "not" || pseudoName === "has") {
                        const sub = computeSelectorListSpecificity(inner);
                        if (!sub) return null;
                        a += sub[0];
                        b += sub[1];
                        c += sub[2];
                        continue;
                    }

                    // Otras pseudoclases funcionales (ej. :nth-child(2n)) suman 1 a B.
                    b++;
                    continue;
                }

                b++;
                continue;
            }

            // Selector de tipo (nav, a, input): suma 1 a la columna C.
            const tagMatch = selector.slice(i).match(/^[a-zA-Z][\w-]*/);
            if (tagMatch) {
                c++;
                i += tagMatch[0].length;
                continue;
            }

            // Cualquier carácter no reconocido invalida la entrada de forma segura.
            return null;
        }

        return [a, b, c];
    }

    /**
     * Calcula la especificidad máxima de una lista de selectores separados por coma.
     *
     * @param {string} raw - Cadena con uno o más selectores CSS.
     * @returns {number[]|null} Tupla máxima [A, B, C] o null si hay error sintáctico.
     */
    function computeSelectorListSpecificity(raw) {
        const list = splitTopLevelCommas(raw);
        if (!list || list.some(item => item.length === 0)) return null;

        let best = [0, 0, 0];
        for (const item of list) {
            const spec = computeSingleSpecificity(item);
            if (!spec) return null;
            if (compareSpec(spec, best) > 0) best = spec;
        }
        return best;
    }

    // 1. Calculadora de Box Model (content-box vs border-box).
    // Localiza el botón que activa el cálculo del modelo de caja.
    const boxBtn = document.getElementById("cssLabBoxBtn");
    // Localiza la región de salida que anuncia el resultado.
    const boxOut = document.getElementById("cssLabBoxOut");
    // Solo registra la interacción cuando existen ambos elementos de la vista.
    if (boxBtn && boxOut) {
        // Ejecuta la demostración al activar el botón, no durante la carga.
        boxBtn.addEventListener("click", () => {
<<<<<<< HEAD
            const widthRaw = document.getElementById("cssLabWidth")?.value ?? "";
            const paddingRaw = document.getElementById("cssLabPadding")?.value ?? "";
            const width = Number(widthRaw);
            const padding = Number(paddingRaw);
            const sizing = document.getElementById("cssLabSizing")?.value || "border-box";

            // Valida que ambos valores numéricos sean finitos y no negativos.
            if (!Number.isFinite(width) || !Number.isFinite(padding) || width <= 0 || padding < 0) {
                boxOut.dataset.state = "error";
                boxOut.textContent = "Introduce un ancho positivo (> 0 px) y un padding no negativo (>= 0 px).";
                return;
            }

            // El relleno horizontal se aplica en ambos lados (izquierdo + derecho).
            const paddingBothSides = padding * 2;
            const outerWidth = sizing === "border-box" ? width : width + paddingBothSides;
            const contentWidth = sizing === "border-box" ? Math.max(0, width - paddingBothSides) : width;
            const overflowNote = sizing === "border-box" && paddingBothSides > width
                ? " Aviso: 2×padding supera el ancho declarado y el contenido queda en 0 px."
                : "";

            boxOut.dataset.state = "ok";
            boxOut.textContent = `box-sizing: ${sizing} → ancho exterior = ${outerWidth} px (declarado ${width} px, contenido ${contentWidth} px, padding izq+der ${paddingBothSides} px, border 0 px).${overflowNote}`;
=======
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
>>>>>>> f9b6226149c569eea6c90d42953cc664fc869d65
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
<<<<<<< HEAD

            const result = computeSelectorListSpecificity(raw);
            if (!result) {
                specOut.dataset.state = "error";
                specOut.textContent = "Selector no válido o fuera del alcance admitido (revisa paréntesis, corchetes o caracteres especiales).";
                return;
            }

            const [ids, classes, elements] = result;
            specOut.dataset.state = "ok";
            specOut.textContent = `Especificidad (${ids}, ${classes}, ${elements}) → ${ids} ID, ${classes} clase/atributo/pseudoclase, ${elements} elemento/pseudoelemento.`;
=======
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
>>>>>>> f9b6226149c569eea6c90d42953cc664fc869d65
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
<<<<<<< HEAD
            flexOut.dataset.state = "ok";
            flexOut.textContent = `display: flex; justify-content: ${justify} (eje principal; horizontal con flex-direction: row, vertical con column); align-items: ${align} (eje cruzado perpendicular al principal).`;
=======
            flexOut.dataset.state = "ok"; // Comunica el estado visual de la respuesta.
            // Presenta texto literal sin interpretar la entrada como HTML.
            flexOut.textContent = `display: flex; justify-content: ${justify} (eje principal horizontal); align-items: ${align} (eje cruzado vertical).`;
>>>>>>> f9b6226149c569eea6c90d42953cc664fc869d65
        });
    }
})();
