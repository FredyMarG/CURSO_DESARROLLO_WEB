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
    // Normaliza el texto en src mediante String(text || "").replace(/\r\n/g, "\n")..
    const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    // Valida la ausencia o falsedad de src para cortar el flujo de forma segura.
    if (!src) return [];
    // Constante rows: inicializa el arreglo de elementos ([]).
    const rows = [];
    // Variable row: inicializa el arreglo de elementos ([]).
    let row = [];
    // Inicializa cur con el valor "" (estado reasignable) en Data Analytics Studio.
    let cur = "";
    // Inicializa inQuotes con el valor false (estado reasignable) en Data Analytics Studio.
    let inQuotes = false;

    // Recorre la secuencia (let i = 0; i < src.length; i++) aplicando la lógica por iteración.
    for (let i = 0; i < src.length; i++) {
      // Asigna a ch el resultado de src[i] para su uso en Data Analytics Studio.
      const ch = src[i];
      // Comprueba la igualdad estricta (ch === '"') evitando coerciones implícitas.
      if (ch === '"') {
        // Comprueba la igualdad estricta (inQuotes && src[i + 1] === '"') evitando coerciones implícitas.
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
    // Retorna rows como salida de la función actual.
    return rows;
  }

  // Función escapeCSVCell (recibiendo (valor)): encapsula esta lógica de Data Analytics Studio.
  function escapeCSVCell(valor) {
    // Asigna a texto el resultado de String(valor ?? "") para su uso en Data Analytics Studio.
    let texto = String(valor ?? "");
    // Evalúa la condición (/^[=+\-@\t\r]/.test(texto) para decidir la rama de ejecución.
    if (/^[=+\-@\t\r]/.test(texto)) texto = `'${texto}`;
    // Retorna `"${texto.replace(/"/g, '""')}"` como salida de la función actual.
    return `"${texto.replace(/"/g, '""')}"`;
  }

  /**
   * Resume una columna numérica ignorando valores ausentes ("", null, undefined).
   */
  function summarizeColumn(values) {
    // Constante nums: inicializa el arreglo de elementos ([]).
    const nums = [];
    // Recorre la secuencia (const v of values || []) aplicando la lógica por iteración.
    for (const v of values || []) {
      // Comprueba la igualdad estricta (v === "" || v === null || v === undefined) evitando coerciones implícitas.
      if (v === "" || v === null || v === undefined) continue;
      // Asigna a n el resultado de Number(v) para su uso en Data Analytics Studio.
      const n = Number(v);
      // Evalúa la condición (Number.isFinite(n)) nums.push(n) para decidir la rama de ejecución.
      if (Number.isFinite(n)) nums.push(n);
    }
    // Valida la ausencia o falsedad de nums.length para cortar el flujo de forma segura.
    if (!nums.length) return { count: 0, sum: 0, avg: 0, min: null, max: null };
    // Constante sum: almacena la función flecha que procesa esta acción en Data Analytics Studio.
    const sum = nums.reduce((a, b) => a + b, 0);
    // Retorna { como salida de la función actual.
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
    // Evalúa la condición (visiting.has(cellId) para decidir la rama de ejecución.
    if (visiting.has(cellId)) return "#CICLO!";
    // Normaliza el texto en raw mediante String(rawMap[cellId] ?? "").trim().
    const raw = String(rawMap[cellId] ?? "").trim();
    // Valida la ausencia o falsedad de raw.startsWith("=" para cortar el flujo de forma segura.
    if (!raw.startsWith("=")) {
      // Comprueba la igualdad estricta (raw === "") evitando coerciones implícitas.
      if (raw === "") return "";
      // Asigna a n el resultado de Number(raw) para su uso en Data Analytics Studio.
      const n = Number(raw);
      // Retorna Number.isFinite(n) ? n : raw como salida de la función actual.
      return Number.isFinite(n) ? n : raw;
    }

    visiting.add(cellId);
    // Normaliza el texto en expr mediante raw.slice(1).trim().toUpperCase().
    const expr = raw.slice(1).trim().toUpperCase();

    // Constante resolveNumRef: almacena la función flecha que procesa esta acción en Data Analytics Studio.
    const resolveNumRef = (ref) => {
      // Instancia Set en la constante val para gestionar su ciclo de vida o datos.
      const val = evalCell(ref, rawMap, new Set(visiting));
      // Evalúa la condición (ERROR_TOKENS.has(val)) throw new Error(val) para decidir la rama de ejecución.
      if (ERROR_TOKENS.has(val)) throw new Error(val);
      // Comprueba la igualdad estricta (val === "") evitando coerciones implícitas.
      if (val === "") return 0;
      // Asigna a n el resultado de Number(val) para su uso en Data Analytics Studio.
      const n = Number(val);
      // Valida la ausencia o falsedad de Number.isFinite(n)) throw new Error("#ERROR! para cortar el flujo de forma segura.
      if (!Number.isFinite(n)) throw new Error("#ERROR!");
      // Retorna n como salida de la función actual.
      return n;
    };

    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Data Analytics Studio.
    try {
      // Asigna a fnMatch el resultado de expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-D]… para su uso en Data Analytics Studio.
      const fnMatch = expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-D][1-5]):([A-D][1-5])\)$/);
      // Evalúa la condición (fnMatch) para decidir la rama de ejecución.
      if (fnMatch) {
        // Asigna a [, fn, start, end] el resultado de fnMatch para su uso en Data Analytics Studio.
        const [, fn, start, end] = fnMatch;
        // Constante vals: inicializa el arreglo de elementos ([]).
        const vals = [];
        // Recorre la secuencia (let c = start.charCodeAt(0); c <= end.charCodeAt…) aplicando la lógica por iteración.
        for (let c = start.charCodeAt(0); c <= end.charCodeAt(0); c++) {
          // Recorre la secuencia (let r = Number(start[1]); r <= Number(end[1]); r…) aplicando la lógica por iteración.
          for (let r = Number(start[1]); r <= Number(end[1]); r++) {
            // Asigna a ref el resultado de String.fromCharCode(c) + r para su uso en Data Analytics Studio.
            const ref = String.fromCharCode(c) + r;
            // Normaliza el texto en rawVal mediante String(rawMap[ref] ?? "").trim().
            const rawVal = String(rawMap[ref] ?? "").trim();
            // Comprueba la igualdad estricta (rawVal === "") evitando coerciones implícitas.
            if (rawVal === "") continue;
            vals.push(resolveNumRef(ref));
          }
        }
        // Comprueba la igualdad estricta (fn === "COUNT") evitando coerciones implícitas.
        if (fn === "COUNT") return vals.length;
        // Valida la ausencia o falsedad de vals.length para cortar el flujo de forma segura.
        if (!vals.length) return 0;
        // Comprueba la igualdad estricta (fn === "SUM") return Number(vals.reduce((a, b) =) evitando coerciones implícitas.
        if (fn === "SUM") return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
        // Comprueba la igualdad estricta (fn === "AVERAGE") return Number((vals.reduce((a,) evitando coerciones implícitas.
        if (fn === "AVERAGE") return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
        // Comprueba la igualdad estricta (fn === "MIN") return Math.min(...vals) evitando coerciones implícitas.
        if (fn === "MIN") return Math.min(...vals);
        // Comprueba la igualdad estricta (fn === "MAX") return Math.max(...vals) evitando coerciones implícitas.
        if (fn === "MAX") return Math.max(...vals);
      }

      // Asigna a binMatch el resultado de expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*… para su uso en Data Analytics Studio.
      const binMatch = expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*/])\s*([A-D][1-5]|\d+(?:\.\d+)?)$/);
      // Evalúa la condición (binMatch) para decidir la rama de ejecución.
      if (binMatch) {
        // Asigna a left el resultado de /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNumRef… para su uso en Data Analytics Studio.
        const left = /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNumRef(binMatch[1]) : Number(binMatch[1]);
        // Asigna a right el resultado de /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNumRef… para su uso en Data Analytics Studio.
        const right = /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNumRef(binMatch[3]) : Number(binMatch[3]);
        // Asigna a op el resultado de binMatch[2] para su uso en Data Analytics Studio.
        const op = binMatch[2];
        // Comprueba la igualdad estricta (op === "/" && right === 0) evitando coerciones implícitas.
        if (op === "/" && right === 0) return "#DIV/0!";
        // Asigna a res el resultado de op === "+" ? left + right : op === "-" ? left - … para su uso en Data Analytics Studio.
        const res = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        // Retorna Number(res.toFixed(2)) como salida de la función actual.
        return Number(res.toFixed(2));
      }
      // Retorna "#ERROR!" como salida de la función actual.
      return "#ERROR!";
    } catch (e) {
      // Retorna ERROR_TOKENS.has(e.message) ? e.message : "#ERROR!" como salida de la función actual.
      return ERROR_TOKENS.has(e.message) ? e.message : "#ERROR!";
    }
  }

  // Constante api: construye el objeto de configuración o estado para Data Analytics Studio.
  const api = { parseCSV, escapeCSVCell, summarizeColumn, evalCell };
  // Verifica el tipo en tiempo de ejecución (typeof module !== "undefined" && module.exports) para evitar errores de tipo.
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
