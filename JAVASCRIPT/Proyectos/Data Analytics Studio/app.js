/**
 * Adaptador de la práctica CSV: lectura de archivo, validación, resumen, gráfico
 * Canvas y tabla paginada equivalente. Depende de MasterDataLogic y del HTML.
 */
(() => {
  "use strict";
  const input = document.getElementById("csvInput"); // Texto CSV editable.
  const file = document.getElementById("csvFile"); // Archivo local opcional, no se sube.
  const stats = document.getElementById("statsGrid"); // Resumen de filas válidas.
  const status = document.getElementById("csvStatus"); // Estado y registros omitidos.
  const table = document.getElementById("csvRows"); // Equivalente textual de todos los valores.
  const pageInfo = document.getElementById("csvPage"); // Rango visible.
  const prev = document.getElementById("csvPrev");
  const next = document.getElementById("csvNext");
  const canvas = document.getElementById("chartCanvas");
  const ctx = canvas.getContext("2d");
  const pageSize = 12; // Cada página tiene las mismas filas en tabla y gráfico.
  let generation = 0; // Invalida lecturas de archivo al editar, analizar o importar otro.
  let result = null;
  let page = 0;
  const format = value => value === null ? "N/D" : String(value);
  function renderPage() {
    // Una página sin resultado representa un estado vacío o un error.
    const total = result?.pairs.length || 0;
    const offset = page * pageSize;
    const pairs = result?.pairs.slice(offset, offset + pageSize) || [];
    table.replaceChildren();
    for (const pair of pairs) {
      const row = document.createElement("tr");
      const label = document.createElement("th");
      label.scope = "row";
      label.textContent = pair.label;
      const value = document.createElement("td");
      value.textContent = format(pair.value);
      row.append(label, value);
      table.appendChild(row);
    }
    pageInfo.textContent = total ? `Registros ${offset + 1}–${offset + pairs.length} de ${total} válidos.` : "Sin registros válidos.";
    // No se desactiva un botón enfocado sin dejar una posición de foco predecible.
    const active = document.activeElement;
    prev.disabled = page === 0;
    next.disabled = offset + pageSize >= total;
    if (active === prev && prev.disabled) (next.disabled ? input : next).focus();
    if (active === next && next.disabled) (prev.disabled ? input : prev).focus();
    if (!ctx) return; // La tabla sigue ofreciendo todos los datos sin Canvas.
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!pairs.length) return;
    // Se escala con el mayor valor absoluto de la página; así cero tiene un origen común.
    const magnitude = pairs.reduce((max, pair) => Math.max(max, Math.abs(pair.value)), 1);
    // El eje central permite barras positivas hacia arriba y negativas hacia abajo.
    const zero = canvas.height / 2;
    const height = zero - 25;
    const width = (canvas.width - 60) / pairs.length;
    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(35, zero);
    ctx.lineTo(canvas.width - 15, zero);
    ctx.stroke();
    ctx.font = "12px system-ui";
    pairs.forEach((pair, i) => {
      const x = 40 + i * width;
      const h = (pair.value / magnitude) * height;
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(x, Math.min(zero, zero - h), Math.max(1, width - 12), Math.abs(h));
      ctx.fillStyle = "#f8fafc";
      ctx.fillText(String(offset + i + 1), x + 4, canvas.height - 5);
    });
  }
  function analyze() {
    ++generation; // Hace obsoleto cualquier archivo todavía en lectura.
    result = null;
    page = 0;
    stats.replaceChildren();
    try {
      result = window.MasterDataLogic.analyzeCSV(input.value);
      const summary = result.summary;
      // Usa texto plano en las estadísticas y conserva null como N/D, no cero.
      for (const [key, value] of [["Registros", summary.count], ["Suma total", summary.sum], ["Promedio", summary.count ? summary.avg : "N/D"], ["Mín / Máx", `${format(summary.min)} / ${format(summary.max)}`]]) {
        const item = document.createElement("div");
        item.className = "stat";
        const name = document.createElement("span");
        name.textContent = key;
        const number = document.createElement("strong");
        number.textContent = String(value);
        item.append(name, number);
        stats.appendChild(item);
      }
      // Un registro CSV puede ocupar varias líneas físicas; se reporta su posición lógica.
      const omitted = result.rejected;
      status.textContent = `${summary.count} registros válidos. ${omitted.length} omitidos.` +
        (omitted.length ? ` Posiciones CSV: ${omitted.slice(0, 20).join(", ")}${omitted.length > 20 ? "…" : ""}.` : "");
    } catch (error) {
      status.textContent = `No se pudo analizar: ${error.message}.`;
    }
    renderPage();
  }
  // Una lectura de archivo no debe reemplazar una edición posterior.
  file.addEventListener("change", async () => {
    const selected = file.files[0];
    if (!selected) return;
    const mine = ++generation;
    status.textContent = "Leyendo archivo local…";
    try {
      // El límite hace explícita la escala de esta práctica de procesamiento en la ventana.
      if (selected.size > 1024 * 1024) throw new RangeError("Máximo 1 MiB en esta práctica");
      const text = await selected.text();
      if (generation !== mine) return;
      input.value = text;
      analyze();
    } catch (error) {
      if (generation === mine) status.textContent = `No se pudo importar: ${error.message}.`;
    }
  });
  input.addEventListener("input", () => {
    ++generation;
    result = null;
    page = 0;
    stats.replaceChildren();
    status.textContent = "CSV editado. Pulsa Analizar CSV para actualizar.";
    renderPage();
  });
  document.getElementById("btnAnalyze").addEventListener("click", analyze);
  prev.addEventListener("click", () => { if (page > 0) { page--; renderPage(); } });
  next.addEventListener("click", () => { if (result && (page + 1) * pageSize < result.pairs.length) { page++; renderPage(); } });
  analyze(); // La muestra inicial funciona sin red ni selección de archivo.
})();
