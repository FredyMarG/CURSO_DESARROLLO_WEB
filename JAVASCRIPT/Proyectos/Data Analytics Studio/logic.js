// Parser CSV y motor de fórmulas sin eval() con propagación de errores
(function (root) {
  "use strict";

  // Prepara ERROR_TOKENS con el valor derivado de new Set(["#DIV/0!", "#CICLO!", "#ERROR!", "#….
  const ERROR_TOKENS = new Set(["#DIV/0!", "#CICLO!", "#ERROR!", "#REF!"]);

  /**
   * Parser CSV compatible con comillas dobles, comillas escapadas (""),
   * comas internas y saltos de línea dentro de campos entrecomillados.
   * Conserva campos vacíos como "" sin convertirlos a 0.
   */
  function parseCSV(text) {
    // Prepara src con el valor derivado de String(text || "").replace(/\r\n/g, "\n").re….
    const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    // Corta la ejecución temprana si falta src para evitar referencias nulas.
    if (!src) return [];
    // Constante rows: inicializa el arreglo de elementos ([]).
    const rows = [];
    // Variable row: inicializa el arreglo de elementos ([]).
    let row = [];
    // Prepara cur con el valor derivado de "".
    let cur = "";
    // Bandera booleana inQuotes (false) que controla el estado activo de esta operación.
    let inQuotes = false;

    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (let i = 0; i < src.length; i++) {
      // Prepara ch con el valor derivado de src[i].
      const ch = src[i];
      // Compara valor y tipo sin coerción implícita (ch === '"').
      if (ch === '"') {
        // Compara valor y tipo sin coerción implícita (inQuotes && src[i + 1] === '"').
        if (inQuotes && src[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        row.push(cur.trim());
        cur = "";
      } else if (ch === "\n" && !inQuotes) {
        row.push(cur.trim());
        rows.push(row);
        row = [];
        cur = "";
      } else {
        cur += ch;
      }
    }
    row.push(cur.trim());
    rows.push(row);
    // Entrega rows al invocador.
    return rows;
  }

  // Función escapeCSVCell (recibiendo (valor)): encapsula esta lógica de Data Analytics Studio.
  function escapeCSVCell(valor) {
    // Prepara texto con el valor derivado de String(valor ?? "").
    let texto = String(valor ?? "");
    // Bifurca la lógica cuando se cumple (/^[=+\-@\t\r]/.test(texto).
    if (/^[=+\-@\t\r]/.test(texto)) texto = `'${texto}`;
    // Entrega `"${texto.replace(/"/g, '""')}"` al invocador.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  /**
   * Resume una columna numérica ignorando valores ausentes ("", null, undefined).
   */
  function summarizeColumn(values) {
    // Constante nums: inicializa el arreglo de elementos ([]).
    const nums = [];
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (const v of values || []) {
      // Compara valor y tipo sin coerción implícita (v === "" || v === null || v === undefined).
      if (v === "" || v === null || v === undefined) continue;
      // Prepara n con el valor derivado de Number(v).
      const n = Number(v);
      // Bifurca la lógica cuando se cumple (Number.isFinite(n)) nums.push(n).
      if (Number.isFinite(n)) nums.push(n);
    }
    // Corta la ejecución temprana si falta nums.length para evitar referencias nulas.
    if (!nums.length) return { count: 0, sum: 0, avg: 0, min: null, max: null };
    // Constante sum: almacena la función flecha que procesa esta acción en Data Analytics Studio.
    const sum = nums.reduce((a, b) => a + b, 0);
    // Entrega { al invocador.
    return {
      count: nums.length,
      sum: Number(sum.toFixed(2)),
      avg: Number((sum / nums.length).toFixed(2)),
      min: Math.min(...nums),
      max: Math.max(...nums)
    };
  }

  /**
   * Evalúa una celda de hoja de cálculo sin eval() propagando errores (#DIV/0!, #CICLO!, #ERROR!).
   */
  function evalCell(cellId, rawMap, visiting = new Set()) {
    // Bifurca la lógica cuando se cumple (visiting.has(cellId).
    if (visiting.has(cellId)) return "#CICLO!";
    // Prepara raw con el valor derivado de String(rawMap[cellId] ?? "").trim().
    const raw = String(rawMap[cellId] ?? "").trim();
    // Corta la ejecución temprana si falta raw.startsWith("=" para evitar referencias nulas.
    if (!raw.startsWith("=")) {
      // Compara valor y tipo sin coerción implícita (raw === "").
      if (raw === "") return "";
      // Prepara n con el valor derivado de Number(raw).
      const n = Number(raw);
      // Entrega Number.isFinite(n) ? n : raw al invocador.
      return Number.isFinite(n) ? n : raw;
    }

    visiting.add(cellId);
    // Prepara expr con el valor derivado de raw.slice(1).trim().toUpperCase().
    const expr = raw.slice(1).trim().toUpperCase();

    // Constante resolveNumRef: almacena la función flecha que procesa esta acción en Data Analytics Studio.
    const resolveNumRef = (ref) => {
      // Prepara val con el valor derivado de evalCell(ref, rawMap, new Set(visiting)).
      const val = evalCell(ref, rawMap, new Set(visiting));
      // Bifurca la lógica cuando se cumple (ERROR_TOKENS.has(val)) throw new Error(val).
      if (ERROR_TOKENS.has(val)) throw new Error(val);
      // Compara valor y tipo sin coerción implícita (val === "").
      if (val === "") return 0;
      // Prepara n con el valor derivado de Number(val).
      const n = Number(val);
      // Corta la ejecución temprana si falta Number.isFinite(n)) throw new Error("#E para evitar referencias nulas.
      if (!Number.isFinite(n)) throw new Error("#ERROR!");
      // Entrega n al invocador.
      return n;
    };

    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Data Analytics Studio.
    try {
      // Prepara fnMatch con el valor derivado de expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([….
      const fnMatch = expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-D][1-5]):([A-D][1-5])\)$/);
      // Bifurca la lógica cuando se cumple (fnMatch).
      if (fnMatch) {
        // Prepara [, fn, start, end] con el valor derivado de fnMatch.
        const [, fn, start, end] = fnMatch;
        // Constante vals: inicializa el arreglo de elementos ([]).
        const vals = [];
        // Itera paso a paso sobre la colección o rango hasta agotar la condición.
        for (let c = start.charCodeAt(0); c <= end.charCodeAt(0); c++) {
          // Itera paso a paso sobre la colección o rango hasta agotar la condición.
          for (let r = Number(start[1]); r <= Number(end[1]); r++) {
            // Prepara ref con el valor derivado de String.fromCharCode(c) + r.
            const ref = String.fromCharCode(c) + r;
            // Prepara rawVal con el valor derivado de String(rawMap[ref] ?? "").trim().
            const rawVal = String(rawMap[ref] ?? "").trim();
            // Compara valor y tipo sin coerción implícita (rawVal === "").
            if (rawVal === "") continue;
            vals.push(resolveNumRef(ref));
          }
        }
        // Compara valor y tipo sin coerción implícita (fn === "COUNT").
        if (fn === "COUNT") return vals.length;
        // Corta la ejecución temprana si falta vals.length para evitar referencias nulas.
        if (!vals.length) return 0;
        // Compara valor y tipo sin coerción implícita (fn === "SUM") return Number(vals.reduce((a, ).
        if (fn === "SUM") return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
        // Compara valor y tipo sin coerción implícita (fn === "AVERAGE") return Number((vals.reduce).
        if (fn === "AVERAGE") return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
        // Compara valor y tipo sin coerción implícita (fn === "MIN") return Math.min(...vals).
        if (fn === "MIN") return Math.min(...vals);
        // Compara valor y tipo sin coerción implícita (fn === "MAX") return Math.max(...vals).
        if (fn === "MAX") return Math.max(...vals);
      }

      // Prepara binMatch con el valor derivado de expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([….
      const binMatch = expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*/])\s*([A-D][1-5]|\d+(?:\.\d+)?)$/);
      // Bifurca la lógica cuando se cumple (binMatch).
      if (binMatch) {
        // Prepara left con el valor derivado de /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNu….
        const left = /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNumRef(binMatch[1]) : Number(binMatch[1]);
        // Prepara right con el valor derivado de /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNu….
        const right = /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNumRef(binMatch[3]) : Number(binMatch[3]);
        // Prepara op con el valor derivado de binMatch[2].
        const op = binMatch[2];
        // Compara valor y tipo sin coerción implícita (op === "/" && right === 0).
        if (op === "/" && right === 0) return "#DIV/0!";
        // Prepara res con el valor derivado de op === "+" ? left + right : op === "-" ? lef….
        const res = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        // Entrega Number(res.toFixed(2)) al invocador.
        return Number(res.toFixed(2));
      }
      // Entrega "#ERROR!" al invocador.
      return "#ERROR!";
    } catch (e) {
      // Entrega ERROR_TOKENS.has(e.message) ? e.message : "# al invocador.
      return ERROR_TOKENS.has(e.message) ? e.message : "#ERROR!";
    }
  }

  // Constante api: construye el objeto de configuración o estado para Data Analytics Studio.
  const api = { parseCSV, escapeCSVCell, summarizeColumn, evalCell };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
