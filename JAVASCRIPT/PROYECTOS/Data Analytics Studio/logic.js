// Parser CSV y motor de fórmulas sin eval()
/**
 * Lógica pura para Data Analytics Studio & Spreadsheet Lite (JS Master)
 * - parseCSV: soporta comillas dobles y comas internas.
 * - evalFormula: parser aritmético seguro SIN eval() con detección de ciclos.
 */
(function (root) {
  "use strict";

  function parseCSV(text) {
    const rows = [];
    const lines = String(text || "").trim().split(/\r?\n/);
    for (const line of lines) {
      const cols = [];
      let cur = "";
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') { cur += '"'; i++; }
          else inQuotes = !inQuotes;
        } else if (ch === "," && !inQuotes) {
          cols.push(cur.trim());
          cur = "";
        } else {
          cur += ch;
        }
      }
      cols.push(cur.trim());
      rows.push(cols);
    }
    return rows;
  }

  function summarizeColumn(values) {
    const nums = values.map(Number).filter(n => Number.isFinite(n));
    if (!nums.length) return { count: 0, sum: 0, avg: 0, min: 0, max: 0 };
    const sum = nums.reduce((a, b) => a + b, 0);
    return {
      count: nums.length,
      sum: Number(sum.toFixed(2)),
      avg: Number((sum / nums.length).toFixed(2)),
      min: Math.min(...nums),
      max: Math.max(...nums)
    };
  }

  function evalCell(cellId, rawMap, visiting = new Set()) {
    if (visiting.has(cellId)) return "#CICLO!";
    const raw = String(rawMap[cellId] ?? "").trim();
    if (!raw.startsWith("=")) {
      if (raw === "") return 0;
      const n = Number(raw);
      return Number.isFinite(n) ? n : raw;
    }

    visiting.add(cellId);
    const expr = raw.slice(1).trim().toUpperCase();

    const resolveRef = (ref) => {
      const val = evalCell(ref, rawMap, new Set(visiting));
      if (val === "#CICLO!") throw new Error("CYCLE");
      const n = Number(val);
      return Number.isFinite(n) ? n : 0;
    };

    try {
      const sumMatch = expr.match(/^SUM\(([A-D][1-5]):([A-D][1-5])\)$/);
      if (sumMatch) {
        const [, start, end] = sumMatch;
        let total = 0;
        for (let c = start.charCodeAt(0); c <= end.charCodeAt(0); c++) {
          for (let r = Number(start[1]); r <= Number(end[1]); r++) {
            total += resolveRef(String.fromCharCode(c) + r);
          }
        }
        return Number(total.toFixed(2));
      }

      const binMatch = expr.match(/^([A-D][1-5]|\d+(?:\.\d+)?)\s*([+\-*/])\s*([A-D][1-5]|\d+(?:\.\d+)?)$/);
      if (binMatch) {
        const left = /^[A-D][1-5]$/.test(binMatch[1]) ? resolveRef(binMatch[1]) : Number(binMatch[1]);
        const right = /^[A-D][1-5]$/.test(binMatch[3]) ? resolveRef(binMatch[3]) : Number(binMatch[3]);
        const op = binMatch[2];
        if (op === "/" && right === 0) return "#DIV/0!";
        const res = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        return Number(res.toFixed(2));
      }
      return "#ERROR!";
    } catch (e) {
      return e.message === "CYCLE" ? "#CICLO!" : "#ERROR!";
    }
  }

  const api = { parseCSV, summarizeColumn, evalCell };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

// Exportación dual para navegador y Node.js
