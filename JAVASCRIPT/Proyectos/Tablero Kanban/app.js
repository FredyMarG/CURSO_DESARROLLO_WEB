/**
 * ============================================================================
 * LÓGICA DE TABLERO KANBAN — DRAG & DROP, PRIORIDADES, FILTROS Y ACCESIBILIDAD
 * Incluye movimiento por teclado (⬅/➡), contadores, eliminación segura y
 * persistencia en localStorage con recuperación ante JSON inválido.
 * ============================================================================
 */
"use strict";

const COLUMNS = ["pendiente", "progreso", "completado"];
const DEFAULT_STATE = {
  pendiente: [{ id: "1", texto: "Aprender HTML & CSS", prioridad: "alta" }],
  progreso: [{ id: "2", texto: "Aprender JavaScript", prioridad: "media" }],
  completado: []
};

function cargarEstado() {
  try {
    const raw = localStorage.getItem("kanban_estado");
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      pendiente: Array.isArray(parsed.pendiente) ? parsed.pendiente : [],
      progreso: Array.isArray(parsed.progreso) ? parsed.progreso : [],
      completado: Array.isArray(parsed.completado) ? parsed.completado : []
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

let estadoKanban = cargarEstado();

function guardarEstado() {
  try {
    localStorage.setItem("kanban_estado", JSON.stringify(estadoKanban));
  } catch {
    // Ignora errores de almacenamiento en modo privado
  }
}

const formTarea = document.getElementById("form-tarea");
const inputTarea = document.getElementById("texto-tarea");
const prioridadSelect = document.getElementById("prioridad-tarea");
const buscarInput = document.getElementById("buscar-kanban");
const filtroPrioridad = document.getElementById("filtro-prioridad");

function moverTarea(id, origen, destino) {
  if (!estadoKanban[origen] || !estadoKanban[destino] || origen === destino) return;
  const indice = estadoKanban[origen].findIndex((t) => t.id === id);
  if (indice === -1) return;
  const [tareaMovida] = estadoKanban[origen].splice(indice, 1);
  estadoKanban[destino].push(tareaMovida);
  guardarEstado();
  renderizarTablero();
}

function eliminarTarea(id, origen) {
  if (!estadoKanban[origen]) return;
  estadoKanban[origen] = estadoKanban[origen].filter((t) => t.id !== id);
  guardarEstado();
  renderizarTablero();
}

function renderizarTablero() {
  const query = (buscarInput ? buscarInput.value : "").trim().toLowerCase();
  const prioFilter = filtroPrioridad ? filtroPrioridad.value : "todas";

  document.querySelectorAll(".columna").forEach((columnaEl) => {
    const claveColumna = columnaEl.dataset.columna;
    const colIndex = COLUMNS.indexOf(claveColumna);
    const contenedor = columnaEl.querySelector(".contenedor-tarjetas");
    const countEl = columnaEl.querySelector(`[data-count="${claveColumna}"]`);
    contenedor.innerHTML = "";

    const todas = estadoKanban[claveColumna] || [];
    const visibles = todas.filter((t) => {
      const prio = t.prioridad || "media";
      const matchTexto = !query || t.texto.toLowerCase().includes(query);
      const matchPrio = prioFilter === "todas" || prio === prioFilter;
      return matchTexto && matchPrio;
    });

    if (countEl) countEl.textContent = String(visibles.length);

    visibles.forEach((tarea) => {
      const prio = tarea.prioridad || "media";
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.draggable = true;
      tarjeta.dataset.id = tarea.id;

      const top = document.createElement("div");
      top.className = "tarjeta-top";

      const badge = document.createElement("span");
      badge.className = `prio-badge prio-${prio}`;
      badge.textContent = prio;

      const actions = document.createElement("div");
      actions.className = "tarjeta-actions";

      if (colIndex > 0) {
        const btnPrev = document.createElement("button");
        btnPrev.type = "button";
        btnPrev.className = "tarjeta-btn";
        btnPrev.textContent = "⬅";
        btnPrev.title = "Mover a la columna anterior";
        btnPrev.setAttribute("aria-label", `Mover "${tarea.texto}" a la columna anterior`);
        btnPrev.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex - 1]));
        actions.appendChild(btnPrev);
      }

      if (colIndex < COLUMNS.length - 1) {
        const btnNext = document.createElement("button");
        btnNext.type = "button";
        btnNext.className = "tarjeta-btn";
        btnNext.textContent = "➡";
        btnNext.title = "Mover a la siguiente columna";
        btnNext.setAttribute("aria-label", `Mover "${tarea.texto}" a la siguiente columna`);
        btnNext.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex + 1]));
        actions.appendChild(btnNext);
      }

      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "tarjeta-btn";
      btnDel.textContent = "✕";
      btnDel.title = "Eliminar tarea";
      btnDel.setAttribute("aria-label", `Eliminar "${tarea.texto}"`);
      btnDel.addEventListener("click", () => eliminarTarea(tarea.id, claveColumna));
      actions.appendChild(btnDel);

      top.append(badge, actions);

      const textoEl = document.createElement("p");
      textoEl.style.margin = "0";
      textoEl.textContent = tarea.texto;

      tarjeta.append(top, textoEl);

      tarjeta.addEventListener("dragstart", (evento) => {
        evento.dataTransfer.setData("text/plain", JSON.stringify({
          id: tarea.id,
          origen: claveColumna
        }));
      });

      contenedor.appendChild(tarjeta);
    });
  });
}

// Configuración de zonas de suelta (Dropzones)
document.querySelectorAll(".columna").forEach((columnaEl) => {
  const contenedor = columnaEl.querySelector(".contenedor-tarjetas");

  contenedor.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    columnaEl.classList.add("drag-over");
  });

  contenedor.addEventListener("dragleave", () => {
    columnaEl.classList.remove("drag-over");
  });

  contenedor.addEventListener("drop", (evento) => {
    evento.preventDefault();
    columnaEl.classList.remove("drag-over");
    try {
      const datosArrastre = JSON.parse(evento.dataTransfer.getData("text/plain"));
      moverTarea(datosArrastre.id, datosArrastre.origen, columnaEl.dataset.columna);
    } catch {
      // Ignora drops con payload no válido
    }
  });
});

if (formTarea) {
  formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    const textoLimpio = inputTarea.value.trim();
    if (!textoLimpio) return;

    estadoKanban.pendiente.push({
      id: Date.now().toString(),
      texto: textoLimpio,
      prioridad: prioridadSelect ? prioridadSelect.value : "media"
    });
    inputTarea.value = "";
    guardarEstado();
    renderizarTablero();
  });
}

if (buscarInput) buscarInput.addEventListener("input", renderizarTablero);
if (filtroPrioridad) filtroPrioridad.addEventListener("change", renderizarTablero);

renderizarTablero();
