// Parser CSV y motor de fórmulas sin eval() con propagación de errores
(function (root) {
  "use strict";

  // Instancia Set en la constante ERROR_TOKENS para gestionar su ciclo de vida o datos.
  const ERROR_TOKENS = new Set(["#DIV/0!", "#CICLO!", "#ERROR!", "#REF!"]);

  /**
   * Parser CSV compatible con comillas dobles, comillas escapadas (""),
   * comas internas y saltos de línea dentro de campos entrecomillados.
   * Conserva campos vacíos como "" sin convertirlos a 0.
   */
  function parseCSV(text) {
    // Declara la constante src con su valor inicial para utilizarla en este bloque lógico.
    const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!src) return [];
    // Declara la constante rows con su valor inicial para utilizarla en este bloque lógico.
    const rows = [];
    // Declara la variable row con su valor inicial para utilizarla en este bloque lógico.
    let row = [];
    // Declara la variable cur con su valor inicial para utilizarla en este bloque lógico.
    let cur = "";
    // Declara la variable inQuotes con su valor inicial para utilizarla en este bloque lógico.
    let inQuotes = false;

    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (let i = 0; i < src.length; i++) {
      // Declara la constante ch con su valor inicial para utilizarla en este bloque lógico.
      const ch = src[i];
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (ch === '"') {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return rows;
  }

  // Función escapeCSVCell(valor): ejecuta esta operación dentro de logic.js.
  function escapeCSVCell(valor) {
    // Declara la variable texto con su valor inicial para utilizarla en este bloque lógico.
    let texto = String(valor ?? "");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (/^[=+\-@\t\r]/.test(texto)) texto = `'${texto}`;
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  /**
   * Resume una columna numérica ignorando valores ausentes ("", null, undefined).
   */
  function summarizeColumn(values) {
    // Declara la constante nums con su valor inicial para utilizarla en este bloque lógico.
    const nums = [];
    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (const v of values || []) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (v === "" || v === null || v === undefined) continue;
      // Declara la constante n con su valor inicial para utilizarla en este bloque lógico.
      const n = Number(v);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (Number.isFinite(n)) nums.push(n);
    }
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!nums.length) return { count: 0, sum: 0, avg: 0, min: null, max: null };
    // Declara la constante sum con su valor inicial para utilizarla en este bloque lógico.
    const sum = nums.reduce((a, b) => a + b, 0);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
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
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (visiting.has(cellId)) return "#CICLO!";
    // Declara la constante raw con su valor inicial para utilizarla en este bloque lógico.
    const raw = String(rawMap[cellId] ?? "").trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!raw.startsWith("=")) {
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (raw === "") return "";
      // Declara la constante n con su valor inicial para utilizarla en este bloque lógico.
      const n = Number(raw);
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return Number.isFinite(n) ? n : raw;
    }

    visiting.add(cellId);
    // Declara la constante expr con su valor inicial para utilizarla en este bloque lógico.
    const expr = raw.slice(1).trim().toUpperCase();

    // Declara la constante resolveNumRef con su valor inicial para utilizarla en este bloque lógico.
    const resolveNumRef = (ref) => {
      // Instancia Set en la constante val para gestionar su ciclo de vida o datos.
      const val = evalCell(ref, rawMap, new Set(visiting));
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (ERROR_TOKENS.has(val)) throw new Error(val);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (val === "") return 0;
      // Declara la constante n con su valor inicial para utilizarla en este bloque lógico.
      const n = Number(val);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (!Number.isFinite(n)) throw new Error("#ERROR!");
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return n;
    };

    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
      // Declara la constante fnMatch con su valor inicial para utilizarla en este bloque lógico.
      const fnMatch = expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-D][1-5]):([A-D][1-5])\)$/);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (fnMatch) {
        // Declara la constante [, fn, start, end] con su valor inicial para utilizarla en este bloque lógico.
        const [, fn, start, end] = fnMatch;
        // Declara la constante vals con su valor inicial para utilizarla en este bloque lógico.
        const vals = [];
        // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
        for (let c = start.charCodeAt(0); c <= end.charCodeAt(0); c++) {
          // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
          for (let r = Number(start[1]); r <= Number(end[1]); r++) {
            // Declara la constante ref con su valor inicial para utilizarla en este bloque lógico.
            const ref = String.fromCharCode(c) + r;
            // Declara la constante rawVal con su valor inicial para utilizarla en este bloque lógico.
            const rawVal = String(rawMap[ref] ?? "").trim();
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (rawVal === "") continue;
            vals.push(resolveNumRef(ref));
          }
        }
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (fn === "COUNT") return vals.length;
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (!vals.length) return 0;
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (fn === "SUM") return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (fn === "AVERAGE") return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (fn === "MIN") return Math.min(...vals);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (fn === "MAX") return Math.max(...vals);
      }

      // Declara la constante binMatch con su valor inicial para utilizarla en este bloque lógico.
      const binMatch = expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*/])\s*([A-D][1-5]|\d+(?:\.\d+)?)$/);
      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (binMatch) {
        // Declara la constante left con su valor inicial para utilizarla en este bloque lógico.
        const left = /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNumRef(binMatch[1]) : Number(binMatch[1]);
        // Declara la constante right con su valor inicial para utilizarla en este bloque lógico.
        const right = /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNumRef(binMatch[3]) : Number(binMatch[3]);
        // Declara la constante op con su valor inicial para utilizarla en este bloque lógico.
        const op = binMatch[2];
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (op === "/" && right === 0) return "#DIV/0!";
        // Declara la constante res con su valor inicial para utilizarla en este bloque lógico.
        const res = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return Number(res.toFixed(2));
      }
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return "#ERROR!";
    } catch (e) {
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return ERROR_TOKENS.has(e.message) ? e.message : "#ERROR!";
    }
  }

  // Declara la constante api con su valor inicial para utilizarla en este bloque lógico.
  const api = { parseCSV, escapeCSVCell, summarizeColumn, evalCell };
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
