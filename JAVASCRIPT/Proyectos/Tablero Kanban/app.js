/**
 * ============================================================================
 * LÓGICA DE TABLERO KANBAN — DRAG & DROP, PRIORIDADES, FILTROS Y ACCESIBILIDAD
 * Incluye movimiento por teclado (⬅/➡), contadores, eliminación segura y
 * persistencia en localStorage con recuperación ante JSON inválido.
 * ============================================================================
 */
"use strict";

// Constante COLUMNS: inicializa el arreglo de elementos (["pendiente", "progreso", "completado"]).
const COLUMNS = ["pendiente", "progreso", "completado"];
// Constante DEFAULT_STATE: construye el objeto de configuración o estado para Tablero Kanban.
const DEFAULT_STATE = {
  pendiente: [{ id: "1", texto: "Aprender HTML & CSS", prioridad: "alta" }],
  progreso: [{ id: "2", texto: "Aprender JavaScript", prioridad: "media" }],
  completado: []
};

// Función cargarEstado (sin parámetros): encapsula esta lógica de Tablero Kanban.
function cargarEstado() {
  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Tablero Kanban.
  try {
    // Recupera datos persistidos en localStorage para inicializar raw.
    const raw = localStorage.getItem("kanban_estado");
    // Valida la ausencia o falsedad de raw) return structuredClone(DEFAULT_STATE para cortar el flujo de forma segura.
    if (!raw) return structuredClone(DEFAULT_STATE);
    // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
    const parsed = JSON.parse(raw);
    // Retorna { como salida de la función actual.
    return {
      pendiente: Array.isArray(parsed.pendiente) ? parsed.pendiente : [],
      progreso: Array.isArray(parsed.progreso) ? parsed.progreso : [],
      completado: Array.isArray(parsed.completado) ? parsed.completado : []
    };
  } catch {
    // Retorna structuredClone(DEFAULT_STATE) como salida de la función actual.
    return structuredClone(DEFAULT_STATE);
  }
}

// Asigna a estadoKanban el resultado de cargarEstado() para su uso en Tablero Kanban.
let estadoKanban = cargarEstado();

// Función guardarEstado (sin parámetros): encapsula esta lógica de Tablero Kanban.
function guardarEstado() {
  // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Tablero Kanban.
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

// Función moverTarea (recibiendo (id, origen, destino)): encapsula esta lógica de Tablero Kanban.
function moverTarea(id, origen, destino) {
  // Comprueba la igualdad estricta (!estadoKanban[origen] || !estadoKanban[destino] ) evitando coerciones implícitas.
  if (!estadoKanban[origen] || !estadoKanban[destino] || origen === destino) return;
  // Constante indice: almacena la función flecha que procesa esta acción en Tablero Kanban.
  const indice = estadoKanban[origen].findIndex((t) => t.id === id);
  // Comprueba la igualdad estricta (indice === -1) evitando coerciones implícitas.
  if (indice === -1) return;
  // Asigna a [tareaMovida] el resultado de estadoKanban[origen].splice(indice, 1) para su uso en Tablero Kanban.
  const [tareaMovida] = estadoKanban[origen].splice(indice, 1);
  estadoKanban[destino].push(tareaMovida);
  guardarEstado();
  renderizarTablero();
}

// Función eliminarTarea (recibiendo (id, origen)): encapsula esta lógica de Tablero Kanban.
function eliminarTarea(id, origen) {
  // Valida la ausencia o falsedad de estadoKanban[origen] para cortar el flujo de forma segura.
  if (!estadoKanban[origen]) return;
  estadoKanban[origen] = estadoKanban[origen].filter((t) => t.id !== id);
  guardarEstado();
  renderizarTablero();
}

// Función renderizarTablero (sin parámetros): encapsula esta lógica de Tablero Kanban.
function renderizarTablero() {
  // Normaliza el texto en query mediante (buscarInput ? buscarInput.value : "").tri.
  const query = (buscarInput ? buscarInput.value : "").trim().toLowerCase();
  // Asigna a prioFilter el resultado de filtroPrioridad ? filtroPrioridad.value : "todas… para su uso en Tablero Kanban.
  const prioFilter = filtroPrioridad ? filtroPrioridad.value : "todas";

  document.querySelectorAll(".columna").forEach((columnaEl) => {
    // Asigna a claveColumna el resultado de columnaEl.dataset.columna para su uso en Tablero Kanban.
    const claveColumna = columnaEl.dataset.columna;
    // Asigna a colIndex el resultado de COLUMNS.indexOf(claveColumna) para su uso en Tablero Kanban.
    const colIndex = COLUMNS.indexOf(claveColumna);
    // Asigna a contenedor el resultado de columnaEl.querySelector(".contenedor-tarjetas") para su uso en Tablero Kanban.
    const contenedor = columnaEl.querySelector(".contenedor-tarjetas");
    // Asigna a countEl el resultado de columnaEl.querySelector(`[data-count="${claveCol… para su uso en Tablero Kanban.
    const countEl = columnaEl.querySelector(`[data-count="${claveColumna}"]`);
    contenedor.innerHTML = "";

    // Asigna a todas el resultado de estadoKanban[claveColumna] || [] para su uso en Tablero Kanban.
    const todas = estadoKanban[claveColumna] || [];
    // Constante visibles: almacena la función flecha que procesa esta acción en Tablero Kanban.
    const visibles = todas.filter((t) => {
      // Asigna a prio el resultado de t.prioridad || "media" para su uso en Tablero Kanban.
      const prio = t.prioridad || "media";
      // Normaliza el texto en matchTexto mediante !query || t.texto.toLowerCase().includes(q.
      const matchTexto = !query || t.texto.toLowerCase().includes(query);
      // Asigna a matchPrio el resultado de prioFilter === "todas" || prio === prioFilter para su uso en Tablero Kanban.
      const matchPrio = prioFilter === "todas" || prio === prioFilter;
      // Retorna matchTexto && matchPrio como salida de la función actual.
      return matchTexto && matchPrio;
    });

    // Evalúa la condición (countEl) countEl.textContent = String(visibles.lengt…) para decidir la rama de ejecución.
    if (countEl) countEl.textContent = String(visibles.length);

    visibles.forEach((tarea) => {
      // Asigna a prio el resultado de tarea.prioridad || "media" para su uso en Tablero Kanban.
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

      // Evalúa la condición (colIndex > 0) para decidir la rama de ejecución.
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

      // Evalúa la condición (colIndex < COLUMNS.length - 1) para decidir la rama de ejecución.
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
  // Asigna a contenedor el resultado de columnaEl.querySelector(".contenedor-tarjetas") para su uso en Tablero Kanban.
  const contenedor = columnaEl.querySelector(".contenedor-tarjetas");

  // Registra el manejador del evento "dragover" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    // Aplica classList.add("drag-over") sobre columnaEl para actualizar su estado visual en el DOM.
    columnaEl.classList.add("drag-over");
  });

  // Registra el manejador del evento "dragleave" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("dragleave", () => {
    // Aplica classList.remove("drag-over") sobre columnaEl para actualizar su estado visual en el DOM.
    columnaEl.classList.remove("drag-over");
  });

  // Registra el manejador del evento "drop" sobre contenedor para responder a la interacción sin bloquear el hilo.
  contenedor.addEventListener("drop", (evento) => {
    evento.preventDefault();
    // Aplica classList.remove("drag-over") sobre columnaEl para actualizar su estado visual en el DOM.
    columnaEl.classList.remove("drag-over");
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Tablero Kanban.
    try {
      // Convierte la cadena JSON en estructura JavaScript accesible dentro de datosArrastre.
      const datosArrastre = JSON.parse(evento.dataTransfer.getData("text/plain"));
      moverTarea(datosArrastre.id, datosArrastre.origen, columnaEl.dataset.columna);
    } catch {
      // Ignora drops con payload no válido
    }
  });
});

// Evalúa la condición (formTarea) para decidir la rama de ejecución.
if (formTarea) {
  // Registra el manejador del evento "submit" sobre formTarea para responder a la interacción sin bloquear el hilo.
  formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    // Normaliza el texto en textoLimpio mediante inputTarea.value.trim().
    const textoLimpio = inputTarea.value.trim();
    // Valida la ausencia o falsedad de textoLimpio para cortar el flujo de forma segura.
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

// Evalúa la condición (buscarInput) buscarInput.addEventListener("input", r…) para decidir la rama de ejecución.
if (buscarInput) buscarInput.addEventListener("input", renderizarTablero);
// Evalúa la condición (filtroPrioridad) filtroPrioridad.addEventListener("c…) para decidir la rama de ejecución.
if (filtroPrioridad) filtroPrioridad.addEventListener("change", renderizarTablero);

renderizarTablero();
