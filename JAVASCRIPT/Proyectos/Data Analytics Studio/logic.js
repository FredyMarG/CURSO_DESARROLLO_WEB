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
    // Normaliza los saltos de línea y retira solo la marca BOM inicial.
    const src = String(text ?? "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    if (!src.trim()) return [];
    const rows = []; // Registros completos.
    let row = []; // Campos del registro que se está leyendo.
    let field = ""; // Texto acumulado en el campo.
    // bare: sin comillas; quoted: dentro de comillas; closed: comillas cerradas.
    let state = "bare";
    function pushField() {
      // Los espacios dentro de comillas son datos, no separadores.
      row.push(state === "closed" ? field : field.trim());
      field = "";
      state = "bare";
    }
    function pushRow() {
      pushField();
      rows.push(row);
      row = [];
    }
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (state === "quoted") {
        // Una pareja "" dentro del campo significa una comilla literal.
        if (ch === '"' && src[i + 1] === '"') { field += '"'; i++; }
        else if (ch === '"') state = "closed";
        else field += ch; // Incluye comas y saltos de línea internos.
      } else if (ch === ",") pushField();
      else if (ch === "\n") pushRow();
      else if (state === "closed") {
        // Tras cerrar un campo solo se aceptan espacios, separador o fin de registro.
        if (ch !== " " && ch !== "\t") throw new SyntaxError("Texto después de cerrar comillas");
      } else if (ch === '"') {
        if (field.trim()) throw new SyntaxError("Comilla dentro de campo sin delimitar");
        field = "";
        state = "quoted";
      } else field += ch;
    }
    if (state === "quoted") throw new SyntaxError("Campo entrecomillado sin cerrar");
    // No inventa una fila extra para el salto final; sí conserva un último campo vacío.
    if (state !== "bare" || field || row.length || !src.endsWith("\n")) pushRow();
    return rows;
  }

  /**
   * Asocia cada valor con su propia categoría antes de seleccionar filas válidas.
   * Requiere dos columnas, encabezado no vacío y números decimales finitos.
   */
  function analyzeCSV(text) {
    const rows = parseCSV(text);
    if (!rows.length || rows[0].length !== 2 || rows[0].some(x => !x.trim())) {
      throw new TypeError("Se requiere un encabezado de dos columnas");
    }
    const pairs = [];
    const rejected = [];
    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const value = row[1]?.trim() || "";
      // Number("") sería cero y Number("0x10") sería 16: no son decimales válidos aquí.
      if (row.length !== 2 || !row[0].trim() || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || !Number.isFinite(Number(value))) {
        rejected.push(i + 1); // Posición de registro CSV, no de línea física.
        continue;
      }
      pairs.push({label: row[0], value: Number(value)});
    }
    const summary = summarizeColumn(pairs.map(pair => pair.value));
    if (!Number.isFinite(summary.sum) || !Number.isFinite(summary.avg)) throw new RangeError("La suma excede el rango numérico");
    return {headers: rows[0], pairs, rejected, summary};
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
      min: nums.reduce((a, b) => Math.min(a, b)),
      max: nums.reduce((a, b) => Math.max(a, b))
    };
  }

  // El lenguaje de la hoja es deliberadamente pequeño: 20 celdas y operaciones explícitas.
  const validCell = /^[A-D][1-5]$/;
  const refToken = /^[A-Z]+[0-9]+$/;
  const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[+-]?\d+)?$/i;
  // Un número calculado no puede publicar infinito ni NaN; redondea el resultado a dos decimales.
  function finiteResult(value) {
    return Number.isFinite(value) ? Number(value.toFixed(2)) : "#ERROR!";
  }
  // Lee exclusivamente las propiedades propias; un dato heredado no forma parte de la hoja.
  function cellText(map, id) {
    if (!map || !Object.hasOwn(map, id)) return "";
    const entry = map[id];
    return typeof entry === "string" || typeof entry === "number" ? String(entry).trim() : "";
  }

  /**
   * Evalúa una celda de A1:D5 sin ejecutar código externo.
   * La ruta visiting detecta un ciclo en la rama actual, no referencias repetidas legítimas.
   * Los errores de una referencia se propagan hasta la celda que depende de ella.
   */
  function evalCell(cellId, rawMap, visiting = new Set()) {
    // No hay celdas fuera del área publicada, aunque exista una clave ajena en el respaldo.
    if (!validCell.test(cellId)) return "#REF!";
    if (visiting.has(cellId)) return "#CICLO!";
    const raw = cellText(rawMap, cellId);
    if (!raw.startsWith("=")) {
      // Conserva el vacío y el texto literal; interpreta solo notación decimal finita.
      if (!decimal.test(raw)) return raw;
      const number = Number(raw);
      return Number.isFinite(number) ? number : "#ERROR!";
    }
    // La nueva ruta contiene únicamente los ancestros de esta evaluación.
    const path = new Set(visiting);
    path.add(cellId);
    const expr = raw.slice(1).trim().toUpperCase();
    const resolve = ref => {
      // evalCell devuelve #REF! si el identificador está fuera de las 20 celdas.
      const result = evalCell(ref, rawMap, path);
      if (ERROR_TOKENS.has(result)) throw new Error(result);
      return result;
    };
    const numeric = token => {
      if (refToken.test(token)) {
        const value = resolve(token);
        // Una referencia vacía vale cero en aritmética binaria; texto no es número.
        if (value === "") return 0;
        if (typeof value !== "number") throw new Error("#ERROR!");
        return value;
      }
      // Un literal mal formado no puede colarse por la coerción de Number.
      if (!decimal.test(token) || !Number.isFinite(Number(token))) throw new Error("#ERROR!");
      return Number(token);
    };
    try {
      const range = expr.match(/^(SUM|AVERAGE|MIN|MAX|COUNT)\(\s*([A-Z]+[0-9]+)\s*:\s*([A-Z]+[0-9]+)\s*\)$/);
      if (range) {
        const [, fn, start, end] = range;
        if (!validCell.test(start) || !validCell.test(end)) return "#REF!";
        // Ambas esquinas delimitan el mismo rectángulo, cualquiera sea el orden.
        const left = Math.min(start.charCodeAt(0), end.charCodeAt(0));
        const right = Math.max(start.charCodeAt(0), end.charCodeAt(0));
        const top = Math.min(Number(start[1]), Number(end[1]));
        const bottom = Math.max(Number(start[1]), Number(end[1]));
        const values = [];
        for (let column = left; column <= right; column++) {
          for (let row = top; row <= bottom; row++) {
            const value = resolve(String.fromCharCode(column) + row);
            // COUNT cuenta números, no etiquetas ni celdas vacías. Las demás funciones
            // de este modelo didáctico rechazan etiquetas y omiten vacíos.
            if (value === "" || (fn === "COUNT" && typeof value !== "number")) continue;
            if (typeof value !== "number") throw new Error("#ERROR!");
            values.push(value);
          }
        }
        if (fn === "COUNT") return values.length;
        // Convenio de esta hoja simplificada: rango vacío retorna cero.
        if (!values.length) return 0;
        if (fn === "MIN") return Math.min(...values);
        if (fn === "MAX") return Math.max(...values);
        const sum = values.reduce((acc, value) => acc + value, 0);
        return finiteResult(fn === "SUM" ? sum : sum / values.length);
      }
      // Parser de una operación, sin precedencia, llamadas arbitrarias ni ejecución JS.
      const operand = "([A-Z]+[0-9]+|[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:E[+-]?\\d+)?)";
      const binary = expr.match(new RegExp("^" + operand + "\\s*([+*/-])\\s*" + operand + "$"));
      if (binary) {
        const left = numeric(binary[1]);
        const right = numeric(binary[3]);
        const op = binary[2];
        if (op === "/" && right === 0) return "#DIV/0!";
        const result = op === "+" ? left + right : op === "-" ? left - right : op === "*" ? left * right : left / right;
        return finiteResult(result);
      }
      // Una referencia directa también se resuelve de forma segura; puede ser texto.
      if (refToken.test(expr)) return resolve(expr);
      return "#ERROR!";
    } catch (error) {
      // Los tokens conocidos se muestran literalmente; ninguna excepción rompe el render.
      return ERROR_TOKENS.has(error.message) ? error.message : "#ERROR!";
    }
  }

  // Constante api: construye el objeto de configuración o estado para Data Analytics Studio.
  const api = { parseCSV, analyzeCSV, escapeCSVCell, summarizeColumn, evalCell };
  // Compara valor y tipo sin coerción implícita (typeof module !== "undefined" && module.expo).
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.MasterDataLogic = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
// Exportación dual para navegador y Node.js
