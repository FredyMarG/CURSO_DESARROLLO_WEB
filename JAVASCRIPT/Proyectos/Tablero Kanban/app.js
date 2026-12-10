/**
 * ============================================================================
 * LÓGICA DE TABLERO KANBAN — DRAG & DROP, PRIORIDADES, FILTROS Y ACCESIBILIDAD
 * Incluye movimiento por teclado (⬅/➡), contadores, eliminación segura y
 * persistencia en localStorage con recuperación ante JSON inválido.
 * ============================================================================
 */
"use strict";

// Declara la constante COLUMNS con su valor inicial para utilizarla en este bloque lógico.
const COLUMNS = ["pendiente", "progreso", "completado"];
// Declara la constante DEFAULT_STATE con su valor inicial para utilizarla en este bloque lógico.
const DEFAULT_STATE = {
  pendiente: [{ id: "1", texto: "Aprender HTML & CSS", prioridad: "alta" }],
  progreso: [{ id: "2", texto: "Aprender JavaScript", prioridad: "media" }],
  completado: []
};

// Función cargarEstado(sin parámetros): ejecuta esta operación dentro de app.js.
function cargarEstado() {
  // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
  try {
    // Recupera datos persistidos en localStorage para inicializar raw.
    const raw = localStorage.getItem("kanban_estado");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!raw) return structuredClone(DEFAULT_STATE);
    // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
    const parsed = JSON.parse(raw);
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return {
      pendiente: Array.isArray(parsed.pendiente) ? parsed.pendiente : [],
      progreso: Array.isArray(parsed.progreso) ? parsed.progreso : [],
      completado: Array.isArray(parsed.completado) ? parsed.completado : []
    };
  } catch {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return structuredClone(DEFAULT_STATE);
  }
}

// Declara la variable estadoKanban con su valor inicial para utilizarla en este bloque lógico.
let estadoKanban = cargarEstado();

// Función guardarEstado(sin parámetros): ejecuta esta operación dentro de app.js.
function guardarEstado() {
  // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
  try {
    // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
    localStorage.setItem("kanban_estado", JSON.stringify(estadoKanban));
  } catch {
    // Ignora errores de almacenamiento en modo privado
  }
}

// Obtiene la referencia DOM (formTarea) para leer o actualizar su estado en la interfaz.
const formTarea = document.getElementById("form-tarea");
// Obtiene la referencia DOM (inputTarea) para leer o actualizar su estado en la interfaz.
const inputTarea = document.getElementById("texto-tarea");
// Obtiene la referencia DOM (prioridadSelect) para leer o actualizar su estado en la interfaz.
const prioridadSelect = document.getElementById("prioridad-tarea");
// Obtiene la referencia DOM (buscarInput) para leer o actualizar su estado en la interfaz.
const buscarInput = document.getElementById("buscar-kanban");
// Obtiene la referencia DOM (filtroPrioridad) para leer o actualizar su estado en la interfaz.
const filtroPrioridad = document.getElementById("filtro-prioridad");

// Función moverTarea(id, origen, destino): ejecuta esta operación dentro de app.js.
function moverTarea(id, origen, destino) {
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!estadoKanban[origen] || !estadoKanban[destino] || origen === destino) return;
  // Declara la constante indice con su valor inicial para utilizarla en este bloque lógico.
  const indice = estadoKanban[origen].findIndex((t) => t.id === id);
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (indice === -1) return;
  // Declara la constante [tareaMovida] con su valor inicial para utilizarla en este bloque lógico.
  const [tareaMovida] = estadoKanban[origen].splice(indice, 1);
  estadoKanban[destino].push(tareaMovida);
  guardarEstado();
  renderizarTablero();
}

// Función eliminarTarea(id, origen): ejecuta esta operación dentro de app.js.
function eliminarTarea(id, origen) {
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (!estadoKanban[origen]) return;
  estadoKanban[origen] = estadoKanban[origen].filter((t) => t.id !== id);
  guardarEstado();
  renderizarTablero();
}

// Función renderizarTablero(sin parámetros): ejecuta esta operación dentro de app.js.
function renderizarTablero() {
  // Declara la constante query con su valor inicial para utilizarla en este bloque lógico.
  const query = (buscarInput ? buscarInput.value : "").trim().toLowerCase();
  // Declara la constante prioFilter con su valor inicial para utilizarla en este bloque lógico.
  const prioFilter = filtroPrioridad ? filtroPrioridad.value : "todas";

  document.querySelectorAll(".columna").forEach((columnaEl) => {
    // Declara la constante claveColumna con su valor inicial para utilizarla en este bloque lógico.
    const claveColumna = columnaEl.dataset.columna;
    // Declara la constante colIndex con su valor inicial para utilizarla en este bloque lógico.
    const colIndex = COLUMNS.indexOf(claveColumna);
    // Declara la constante contenedor con su valor inicial para utilizarla en este bloque lógico.
    const contenedor = columnaEl.querySelector(".contenedor-tarjetas");
    // Declara la constante countEl con su valor inicial para utilizarla en este bloque lógico.
    const countEl = columnaEl.querySelector(`[data-count="${claveColumna}"]`);
    contenedor.innerHTML = "";

    // Declara la constante todas con su valor inicial para utilizarla en este bloque lógico.
    const todas = estadoKanban[claveColumna] || [];
    // Declara la constante visibles con su valor inicial para utilizarla en este bloque lógico.
    const visibles = todas.filter((t) => {
      // Declara la constante prio con su valor inicial para utilizarla en este bloque lógico.
      const prio = t.prioridad || "media";
      // Declara la constante matchTexto con su valor inicial para utilizarla en este bloque lógico.
      const matchTexto = !query || t.texto.toLowerCase().includes(query);
      // Declara la constante matchPrio con su valor inicial para utilizarla en este bloque lógico.
      const matchPrio = prioFilter === "todas" || prio === prioFilter;
      // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
      return matchTexto && matchPrio;
    });

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (countEl) countEl.textContent = String(visibles.length);

    visibles.forEach((tarea) => {
      // Declara la constante prio con su valor inicial para utilizarla en este bloque lógico.
      const prio = tarea.prioridad || "media";
      // Crea dinámicamente un elemento DOM en tarjeta para insertarlo sin inyectar HTML inseguro.
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.draggable = true;
      tarjeta.dataset.id = tarea.id;

      // Crea dinámicamente un elemento DOM en top para insertarlo sin inyectar HTML inseguro.
      const top = document.createElement("div");
      top.className = "tarjeta-top";

      // Crea dinámicamente un elemento DOM en badge para insertarlo sin inyectar HTML inseguro.
      const badge = document.createElement("span");
      badge.className = `prio-badge prio-${prio}`;
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      badge.textContent = prio;

      // Crea dinámicamente un elemento DOM en actions para insertarlo sin inyectar HTML inseguro.
      const actions = document.createElement("div");
      actions.className = "tarjeta-actions";

      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (colIndex > 0) {
        // Crea dinámicamente un elemento DOM en btnPrev para insertarlo sin inyectar HTML inseguro.
        const btnPrev = document.createElement("button");
        btnPrev.type = "button";
        btnPrev.className = "tarjeta-btn";
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        btnPrev.textContent = "⬅";
        btnPrev.title = "Mover a la columna anterior";
        btnPrev.setAttribute("aria-label", `Mover "${tarea.texto}" a la columna anterior`);
        // Registra el manejador del evento "click" sobre btnPrev para responder a la interacción sin bloquear el hilo.
        btnPrev.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex - 1]));
        actions.appendChild(btnPrev);
      }

      // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
      if (colIndex < COLUMNS.length - 1) {
        // Crea dinámicamente un elemento DOM en btnNext para insertarlo sin inyectar HTML inseguro.
        const btnNext = document.createElement("button");
        btnNext.type = "button";
        btnNext.className = "tarjeta-btn";
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        btnNext.textContent = "➡";
        btnNext.title = "Mover a la siguiente columna";
        btnNext.setAttribute("aria-label", `Mover "${tarea.texto}" a la siguiente columna`);
        // Registra el manejador del evento "click" sobre btnNext para responder a la interacción sin bloquear el hilo.
        btnNext.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex + 1]));
        actions.appendChild(btnNext);
      }

      // Crea dinámicamente un elemento DOM en btnDel para insertarlo sin inyectar HTML inseguro.
      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "tarjeta-btn";
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      btnDel.textContent = "✕";
      btnDel.title = "Eliminar tarea";
      btnDel.setAttribute("aria-label", `Eliminar "${tarea.texto}"`);
      // Registra el manejador del evento "click" sobre btnDel para responder a la interacción sin bloquear el hilo.
      btnDel.addEventListener("click", () => eliminarTarea(tarea.id, claveColumna));
      actions.appendChild(btnDel);

      top.append(badge, actions);

      // Crea dinámicamente un elemento DOM en textoEl para insertarlo sin inyectar HTML inseguro.
      const textoEl = document.createElement("p");
      textoEl.style.margin = "0";
      // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
      textoEl.textContent = tarea.texto;

      tarjeta.append(top, textoEl);

      // Registra el manejador del evento "dragstart" sobre tarjeta para responder a la interacción sin bloquear el hilo.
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
  // Declara la constante contenedor con su valor inicial para utilizarla en este bloque lógico.
  const contenedor = columnaEl.querySelector(".contenedor-tarjetas");

  // Registra el manejador del evento "dragover" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    columnaEl.classList.add("drag-over");
  });

  // Registra el manejador del evento "dragleave" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("dragleave", () => {
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    columnaEl.classList.remove("drag-over");
  });

  // Registra el manejador del evento "drop" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("drop", (evento) => {
    evento.preventDefault();
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    columnaEl.classList.remove("drag-over");
    // Protege las operaciones propensas a fallos dentro de un bloque try para capturar excepciones.
    try {
      // Convierte la cadena JSON en estructura JavaScript accesible dentro de datosArrastre.
      const datosArrastre = JSON.parse(evento.dataTransfer.getData("text/plain"));
      moverTarea(datosArrastre.id, datosArrastre.origen, columnaEl.dataset.columna);
    } catch {
      // Ignora drops con payload no válido
    }
  });
});

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (formTarea) {
  // Registra el manejador del evento "submit" sobre formTarea para responder a la interacción sin bloquear el hilo.
  formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    // Declara la constante textoLimpio con su valor inicial para utilizarla en este bloque lógico.
    const textoLimpio = inputTarea.value.trim();
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (buscarInput) buscarInput.addEventListener("input", renderizarTablero);
// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (filtroPrioridad) filtroPrioridad.addEventListener("change", renderizarTablero);

renderizarTablero();
