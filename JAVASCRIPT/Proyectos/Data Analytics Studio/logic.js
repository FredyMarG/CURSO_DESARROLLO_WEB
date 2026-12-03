// Parser CSV y motor de fórmulas sin eval() con propagación de errores
(function (root) {
  "use strict";

  const ERROR_TOKENS = new Set(["#DIV/0!", "#CICLO!", "#ERROR!", "#REF!"]);

  /**
   * Parser CSV compatible con comillas dobles, comillas escapadas (""),
   * comas internas y saltos de línea dentro de campos entrecomillados.
   * Conserva campos vacíos como "" sin convertirlos a 0.
   */
  function parseCSV(text) {
    const src = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").trim();
    if (!src) return [];
    const rows = [];
    let row = [];
    let cur = "";
    let inQuotes = false;

    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === '"') {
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
    return rows;
  }

  function escapeCSVCell(valor) {
    let texto = String(valor ?? "");
    if (/^[=+\-@\t\r]/.test(texto)) texto = `'${texto}`;
    return `"${texto.replace(/"/g, '""')}"`;
  }

  /**
   * Resume una columna numérica ignorando valores ausentes ("", null, undefined).
   */
  function summarizeColumn(values) {
    const nums = [];
    for (const v of values || []) {
      if (v === "" || v === null || v === undefined) continue;
      const n = Number(v);
      if (Number.isFinite(n)) nums.push(n);
    }
    if (!nums.length) return { count: 0, sum: 0, avg: 0, min: null, max: null };
    const sum = nums.reduce((a, b) => a + b, 0);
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
    if (visiting.has(cellId)) return "#CICLO!";
    const raw = String(rawMap[cellId] ?? "").trim();
    if (!raw.startsWith("=")) {
      if (raw === "") return "";
      const n = Number(raw);
      return Number.isFinite(n) ? n : raw;
    }

    visiting.add(cellId);
    const expr = raw.slice(1).trim().toUpperCase();

    const resolveNumRef = (ref) => {
      const val = evalCell(ref, rawMap, new Set(visiting));
      if (ERROR_TOKENS.has(val)) throw new Error(val);
      if (val === "") return 0;
      const n = Number(val);
      if (!Number.isFinite(n)) throw new Error("#ERROR!");
      return n;
    };

    try {
      const fnMatch = expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(([A-D][1-5]):([A-D][1-5])\)$/);
      if (fnMatch) {
        const [, fn, start, end] = fnMatch;
        const vals = [];
        for (let c = start.charCodeAt(0); c <= end.charCodeAt(0); c++) {
          for (let r = Number(start[1]); r <= Number(end[1]); r++) {
            const ref = String.fromCharCode(c) + r;
            const rawVal = String(rawMap[ref] ?? "").trim();
            if (rawVal === "") continue;
            vals.push(resolveNumRef(ref));
          }
        }
        if (fn === "COUNT") return vals.length;
        if (!vals.length) return 0;
        if (fn === "SUM") return Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
        if (fn === "AVERAGE") return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
        if (fn === "MIN") return Math.min(...vals);
        if (fn === "MAX") return Math.max(...vals);
      }

      const binMatch = expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*/])\s*([A-D][1-5]|\d+(?:\.\d+)?)$/);
      if (binMatch) {
        const left = /^[A-D][1-5]$/.test(binMatch[1]) ? resolveNumRef(binMatch[1]) : Number(binMatch[1]);
        const right = /^[A-D][1-5]$/.test(binMatch[3]) ? resolveNumRef(binMatch[3]) : Number(binMatch[3]);
        const op = binMatch[2];
        if (op === "/" && right === 0) return "#DIV/0!";
        const res = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        return Number(res.toFixed(2));
      }
      return "#ERROR!";
    } catch (e) {
      return ERROR_TOKENS.has(e.message) ? e.message : "#ERROR!";
    }
  }

  const api = { parseCSV, escapeCSVCell, summarizeColumn, evalCell };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
