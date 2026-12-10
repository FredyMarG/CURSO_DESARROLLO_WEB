/**
 * ==========================================================================
 * CONTROLADOR DEL CENTRO DE LABORATORIOS CSS (CSS/Laboratorios/actividad.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Gestiona los tres simuladores interactivos de CSS (Box Model,
 *   Especificidad y Flexbox) con salida accesible en regiones aria-live.
 * Responsabilidades:
 *   1. Calcular ancho declarado, contenido y exterior en content-box vs border-box.
 *   2. Analizar la especificidad (ID, Clase/Atributo/Pseudoclase, Elemento/Pseudoelemento)
 *      con soporte para listas individuales, combinadores, cadenas, escapes,
 *      :where(), :is(), :not(), :has(), :nth-child(... of ...) y pseudoelementos.
 *   3. Resumir la distribución en ejes principal y cruzado de Flexbox según
 *      flex-direction y modo de escritura.
 * Dependencias:
 *   - HTML: CSS/Laboratorios/index.html.
 * ==========================================================================
 */
"use strict";

(function (root) {
    // Pseudoelementos históricos de CSS2 admitidos con un solo ":".
    const LEGACY_PSEUDO_ELEMENTS = new Set(["before", "after", "first-line", "first-letter"]);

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
     * respetando comillas, caracteres escapados, paréntesis () y corchetes [].
     *
     * @param {string} input - Cadena de selectores CSS.
     * @returns {string[]|null} Lista de selectores o null si hay delimitadores sin cerrar.
     */
    function splitTopLevelCommas(input) {
        const parts = []; // Almacena cada selector separado por coma superior.
        let depthParen = 0; // Nivel actual de paréntesis anidados.
        let depthBracket = 0; // Nivel actual de corchetes de atributo.
        let quote = null; // Comilla activa (' o ") si estamos dentro de una cadena.
        let start = 0; // Índice donde inicia el segmento actual.

        for (let i = 0; i < input.length; i++) {
            const ch = input[i];
            if (ch === "\\" && i + 1 < input.length) {
                i++; // Salta el carácter escapado completo.
                continue;
            }
            if (quote) {
                if (ch === quote) quote = null;
                continue;
            }
            if (ch === '"' || ch === "'") {
                quote = ch;
                continue;
            }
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
        // Rechaza la entrada si quedó una cadena, paréntesis o corchete abierto.
        if (quote || depthParen !== 0 || depthBracket !== 0) return null;
        parts.push(input.slice(start).trim());
        return parts;
    }

    /**
     * Lee un identificador CSS a partir de una posición, admitiendo escapes con "\".
     *
     * @param {string} text - Cadena completa del selector.
     * @param {number} start - Índice inicial del identificador.
     * @returns {{ value: string, end: number }|null} Identificador y posición final o null.
     */
    function readCssIdentifier(text, start) {
        let i = start;
        let value = "";
        while (i < text.length) {
            const ch = text[i];
            if (ch === "\\" && i + 1 < text.length) {
                value += text[i + 1];
                i += 2;
                continue;
            }
            if (/[\w-]/.test(ch)) {
                value += ch;
                i++;
                continue;
            }
            break;
        }
        if (!value || /^\d/.test(value)) return null;
        return { value, end: i };
    }

    /**
     * Extrae el contenido equilibrado entre "(" y ")" respetando comillas y escapes.
     *
     * @param {string} text - Cadena fuente.
     * @param {number} openIdx - Índice del carácter "(".
     * @returns {{ inner: string, end: number }|null} Contenido interno o null si no cierra.
     */
    function readBalancedParens(text, openIdx) {
        let depth = 1;
        let quote = null;
        let i = openIdx + 1;
        while (i < text.length && depth > 0) {
            const ch = text[i];
            if (ch === "\\" && i + 1 < text.length) {
                i += 2;
                continue;
            }
            if (quote) {
                if (ch === quote) quote = null;
                i++;
                continue;
            }
            if (ch === '"' || ch === "'") {
                quote = ch;
                i++;
                continue;
            }
            if (ch === "(") depth++;
            else if (ch === ")") depth--;
            i++;
        }
        if (quote || depth !== 0) return null;
        return { inner: text.slice(openIdx + 1, i - 1), end: i };
    }

    /**
     * Extrae la cláusula `of <selector-list>` dentro de :nth-child() o :nth-last-child().
     *
     * @param {string} inner - Argumento interno de la pseudoclase funcional.
     * @returns {{ anb: string, selectorList: string|null }|null} Partes separadas o null si es inválido.
     */
    function splitNthOfClause(inner) {
        let depthParen = 0;
        let depthBracket = 0;
        let quote = null;
        for (let i = 0; i < inner.length; i++) {
            const ch = inner[i];
            if (ch === "\\" && i + 1 < inner.length) {
                i++;
                continue;
            }
            if (quote) {
                if (ch === quote) quote = null;
                continue;
            }
            if (ch === '"' || ch === "'") {
                quote = ch;
                continue;
            }
            if (ch === "(") depthParen++;
            else if (ch === ")") depthParen--;
            else if (ch === "[") depthBracket++;
            else if (ch === "]") depthBracket--;
            else if (depthParen === 0 && depthBracket === 0) {
                const rest = inner.slice(i);
                const ofMatch = rest.match(/^\s+of(?:\s+(.*))?$/is);
                if (ofMatch && i > 0) {
                    const anb = inner.slice(0, i).trim();
                    const selectorList = (ofMatch[1] || "").trim();
                    if (!anb || !selectorList) return null;
                    return { anb, selectorList };
                }
            }
        }
        const trimmed = inner.trim();
        return trimmed ? { anb: trimmed, selectorList: null } : null;
    }

    /**
     * Calcula la especificidad [A, B, C] de un selector CSS simple o complejo.
     *
     * @param {string} selector - Selector CSS individual (sin comas de nivel superior).
     * @param {boolean} [allowLeadingCombinator=false] - Permite combinador inicial (para :has()).
     * @returns {number[]|null} Tupla [A, B, C] o null si contiene sintaxis no válida/soportada.
     */
    function computeSingleSpecificity(selector, allowLeadingCombinator = false) {
        const trimmed = selector.trim();
        if (!trimmed) return null;

        let a = 0; // Selectores de ID (#nombre).
        let b = 0; // Clases (.x), atributos ([x]) y pseudoclases (:hover).
        let c = 0; // Tipos (div, a) y pseudoelementos (::before / :before).
        let i = 0;
        let hasSimple = false; // Indica si ya se leyó al menos un selector simple en el compuesto actual.
        let pendingCombinator = false; // Indica si hay un combinador explícito esperando selector siguiente.

        while (i < trimmed.length) {
            const ch = trimmed[i];

            // Espacios en blanco actúan como combinador descendiente si ya hay un selector previo.
            if (/\s/.test(ch)) {
                while (i < trimmed.length && /\s/.test(trimmed[i])) i++;
                continue;
            }

            // Combinadores explícitos (>, +, ~): no pueden encadenarse ni cerrar el selector.
            if (ch === ">" || ch === "+" || ch === "~") {
                if (pendingCombinator) return null;
                if (!hasSimple && !allowLeadingCombinator) return null;
                pendingCombinator = true;
                hasSimple = false;
                i++;
                continue;
            }

            // Selector universal (*): aporta (0, 0, 0) pero cuenta como selector simple válido.
            if (ch === "*") {
                hasSimple = true;
                pendingCombinator = false;
                i++;
                continue;
            }

            // Identificador (#id): suma 1 a la columna A.
            if (ch === "#") {
                const ident = readCssIdentifier(trimmed, i + 1);
                if (!ident) return null;
                a++;
                hasSimple = true;
                pendingCombinator = false;
                i = ident.end;
                continue;
            }

            // Clase (.clase): suma 1 a la columna B.
            if (ch === ".") {
                const ident = readCssIdentifier(trimmed, i + 1);
                if (!ident) return null;
                b++;
                hasSimple = true;
                pendingCombinator = false;
                i = ident.end;
                continue;
            }

            // Selector de atributo ([attr="..."]): respeta comillas internas y suma 1 a B.
            if (ch === "[") {
                let j = i + 1;
                let quote = null;
                let closed = false;
                while (j < trimmed.length) {
                    const cAt = trimmed[j];
                    if (cAt === "\\" && j + 1 < trimmed.length) {
                        j += 2;
                        continue;
                    }
                    if (quote) {
                        if (cAt === quote) quote = null;
                        j++;
                        continue;
                    }
                    if (cAt === '"' || cAt === "'") {
                        quote = cAt;
                        j++;
                        continue;
                    }
                    if (cAt === "]") {
                        closed = true;
                        break;
                    }
                    j++;
                }
                if (!closed || !trimmed.slice(i + 1, j).trim()) return null;
                b++;
                hasSimple = true;
                pendingCombinator = false;
                i = j + 1;
                continue;
            }

            // Pseudoelemento (::before) o pseudoclase (:hover, :is(), :where(), :not(), :has(), :nth-child()).
            if (ch === ":") {
                if (trimmed[i + 1] === ":") {
                    const ident = readCssIdentifier(trimmed, i + 2);
                    if (!ident) return null;
                    c++;
                    hasSimple = true;
                    pendingCombinator = false;
                    i = ident.end;
                    if (trimmed[i] === "(") {
                        const balanced = readBalancedParens(trimmed, i);
                        if (!balanced || !balanced.inner.trim()) return null;
                        i = balanced.end;
                    }
                    continue;
                }

                const ident = readCssIdentifier(trimmed, i + 1);
                if (!ident) return null;
                const pseudoName = ident.value.toLowerCase();
                i = ident.end;
                hasSimple = true;
                pendingCombinator = false;

                if (trimmed[i] === "(") {
                    const balanced = readBalancedParens(trimmed, i);
                    if (!balanced) return null;
                    const inner = balanced.inner;
                    i = balanced.end;

                    // :where() exige argumento válido y aporta siempre (0, 0, 0).
                    if (pseudoName === "where") {
                        const sub = computeSelectorListSpecificity(inner, false);
                        if (!sub) return null;
                        continue;
                    }

                    // :is(), :not() y :has() toman la especificidad máxima entre sus argumentos.
                    if (pseudoName === "is" || pseudoName === "not" || pseudoName === "has") {
                        const sub = computeSelectorListSpecificity(inner, pseudoName === "has");
                        if (!sub) return null;
                        a += sub.max[0];
                        b += sub.max[1];
                        c += sub.max[2];
                        continue;
                    }

                    // :nth-child(An+B of S) y :nth-last-child(An+B of S) suman (0, 1, 0) + máximo de S.
                    if (pseudoName === "nth-child" || pseudoName === "nth-last-child") {
                        const nth = splitNthOfClause(inner);
                        if (!nth) return null;
                        b++;
                        if (nth.selectorList !== null) {
                            const sub = computeSelectorListSpecificity(nth.selectorList, false);
                            if (!sub) return null;
                            a += sub.max[0];
                            b += sub.max[1];
                            c += sub.max[2];
                        }
                        continue;
                    }

                    // Otras pseudoclases funcionales (ej. :lang(es)) requieren argumento no vacío y suman 1 a B.
                    if (!inner.trim()) return null;
                    b++;
                    continue;
                }

                // Pseudoelementos históricos de CSS2 (:before, :after, :first-line, :first-letter) valen (0, 0, 1).
                if (LEGACY_PSEUDO_ELEMENTS.has(pseudoName)) c++;
                else b++;
                continue;
            }

            // Selector de tipo (nav, a, input): suma 1 a la columna C.
            const ident = readCssIdentifier(trimmed, i);
            if (ident) {
                c++;
                hasSimple = true;
                pendingCombinator = false;
                i = ident.end;
                continue;
            }

            // Cualquier carácter no reconocido (como "&" u operadores sueltos) invalida la entrada.
            return null;
        }

        // Rechaza selectores que terminan con un combinador pendiente (ej. "div >").
        if (pendingCombinator || !hasSimple) return null;
        return [a, b, c];
    }

    /**
     * Analiza una lista de selectores CSS separados por coma de nivel superior.
     *
     * @param {string} raw - Cadena con uno o más selectores CSS.
     * @param {boolean} [allowLeadingCombinator=false] - Permite combinador inicial en cada elemento (para :has()).
     * @returns {{ items: Array<{ selector: string, spec: number[] }>, max: number[] }|null}
     */
    function computeSelectorListSpecificity(raw, allowLeadingCombinator = false) {
        const list = splitTopLevelCommas(raw);
        if (!list || list.some(item => item.length === 0)) return null;

        const items = [];
        let max = [0, 0, 0];
        for (const item of list) {
            const spec = computeSingleSpecificity(item, allowLeadingCombinator);
            if (!spec) return null;
            items.push({ selector: item, spec });
            if (compareSpec(spec, max) > 0) max = spec;
        }
        return { items, max };
    }

    /**
     * Calcula las dimensiones del modelo de caja para width, padding horizontal y box-sizing.
     *
     * @param {number} width - Ancho declarado positivo (> 0).
     * @param {number} padding - Relleno horizontal por lado (>= 0).
     * @param {string} sizing - "border-box" o "content-box".
     * @returns {{ valid: boolean, error?: string, outerWidth?: number, contentWidth?: number, paddingBothSides?: number, overflowNote?: string }}
     */
    function computeBoxModel(width, padding, sizing) {
        if (!Number.isFinite(width) || !Number.isFinite(padding) || width <= 0 || padding < 0) {
            return {
                valid: false,
                error: "Introduce un ancho positivo (> 0 px) y un padding no negativo (>= 0 px)."
            };
        }
        const normalizedSizing = sizing === "content-box" ? "content-box" : "border-box";
        const paddingBothSides = padding * 2;
        const outerWidth = normalizedSizing === "border-box"
            ? Math.max(width, paddingBothSides)
            : width + paddingBothSides; // El relleno no puede comprimirse por debajo de su tamaño.
        const contentWidth = normalizedSizing === "border-box"
            ? Math.max(0, width - paddingBothSides)
            : width;
        const overflowNote = normalizedSizing === "border-box" && paddingBothSides > width
            ? " Aviso: 2×padding supera el ancho declarado y el contenido queda en 0 px."
            : "";
        return {
            valid: true,
            sizing: normalizedSizing,
            width,
            outerWidth,
            contentWidth,
            paddingBothSides,
            overflowNote
        };
    }

    // Expone las funciones puras para pruebas unitarias en Node sin afectar el navegador.
    if (typeof module === "object" && module.exports) {
        module.exports = {
            computeSingleSpecificity,
            computeSelectorListSpecificity,
            computeBoxModel
        };
    }

    if (!root || !root.document) return;

    // 1. Calculadora de Box Model (content-box vs border-box).
    const boxBtn = root.document.getElementById("cssLabBoxBtn");
    const boxOut = root.document.getElementById("cssLabBoxOut");
    if (boxBtn && boxOut) {
        boxBtn.addEventListener("click", () => {
            const widthRaw = root.document.getElementById("cssLabWidth")?.value ?? "";
            const paddingRaw = root.document.getElementById("cssLabPadding")?.value ?? "";
            if (widthRaw.trim() === "" || paddingRaw.trim() === "") {
                boxOut.dataset.state = "error";
                boxOut.textContent = "Introduce un ancho positivo (> 0 px) y un padding no negativo (>= 0 px).";
                return;
            }
            const res = computeBoxModel(
                Number(widthRaw),
                Number(paddingRaw),
                root.document.getElementById("cssLabSizing")?.value || "border-box"
            );
            if (!res.valid) {
                boxOut.dataset.state = "error";
                boxOut.textContent = res.error;
                return;
            }
            boxOut.dataset.state = "ok";
            boxOut.textContent = `box-sizing: ${res.sizing} → ancho exterior = ${res.outerWidth} px (declarado ${res.width} px, contenido ${res.contentWidth} px, padding izq+der ${res.paddingBothSides} px, border 0 px).${res.overflowNote}`;
        });
    }

    // 2. Simulador de Especificidad CSS (A, B, C).
    const specBtn = root.document.getElementById("cssLabSpecBtn");
    const specOut = root.document.getElementById("cssLabSpecOut");
    if (specBtn && specOut) {
        specBtn.addEventListener("click", () => {
            const raw = (root.document.getElementById("cssLabSelector")?.value || "").trim();
            if (!raw) {
                specOut.dataset.state = "error";
                specOut.textContent = "Escribe un selector CSS válido para calcular su especificidad.";
                return;
            }

            const result = computeSelectorListSpecificity(raw, false);
            if (!result) {
                specOut.dataset.state = "error";
                specOut.textContent = "Selector no válido o fuera del alcance admitido (revisa combinadores, paréntesis o argumentos vacíos).";
                return;
            }

            specOut.dataset.state = "ok";
            if (result.items.length === 1) {
                const [ids, classes, elements] = result.items[0].spec;
                specOut.textContent = `Especificidad (${ids}, ${classes}, ${elements}) → ${ids} ID, ${classes} clase/atributo/pseudoclase, ${elements} elemento/pseudoelemento.`;
            } else {
                const detail = result.items
                    .map(entry => `${entry.selector} → (${entry.spec[0]}, ${entry.spec[1]}, ${entry.spec[2]})`)
                    .join("; ");
                specOut.textContent = `Especificidades individuales: ${detail}.`;
            }
        });
    }

    // 3. Resumen interactivo de Flexbox.
    const flexBtn = root.document.getElementById("cssLabFlexBtn");
    const flexOut = root.document.getElementById("cssLabFlexOut");
    if (flexBtn && flexOut) {
        flexBtn.addEventListener("click", () => {
            const justify = root.document.getElementById("cssLabJustify")?.value || "space-between";
            const align = root.document.getElementById("cssLabAlign")?.value || "center";
            flexOut.dataset.state = "ok";
            flexOut.textContent = `display: flex; justify-content: ${justify} (eje principal: en línea con row/row-reverse, en bloque con column/column-reverse según modo de escritura); align-items: ${align} (eje cruzado perpendicular al principal).`;
        });
    }
})(typeof globalThis !== "undefined" ? globalThis : this);
