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
    // Corta la ejecución temprana si falta raw) return structuredClone(DEFAULT_STA para evitar referencias nulas.
    if (!raw) return structuredClone(DEFAULT_STATE);
    // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
    const parsed = JSON.parse(raw);
    // Entrega { al invocador.
    return {
      pendiente: Array.isArray(parsed.pendiente) ? parsed.pendiente : [],
      progreso: Array.isArray(parsed.progreso) ? parsed.progreso : [],
      completado: Array.isArray(parsed.completado) ? parsed.completado : []
    };
  } catch {
    // Entrega structuredClone(DEFAULT_STATE) al invocador.
    return structuredClone(DEFAULT_STATE);
  }
}

// Prepara estadoKanban con el valor derivado de cargarEstado().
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

// Referencia el nodo "form-tarea" en formTarea para leer entradas o reflejar cambios en pantalla.
const formTarea = document.getElementById("form-tarea");
// Referencia el nodo "texto-tarea" en inputTarea para leer entradas o reflejar cambios en pantalla.
const inputTarea = document.getElementById("texto-tarea");
// Referencia el nodo "prioridad-tarea" en prioridadSelect para leer entradas o reflejar cambios en pantalla.
const prioridadSelect = document.getElementById("prioridad-tarea");
// Referencia el nodo "buscar-kanban" en buscarInput para leer entradas o reflejar cambios en pantalla.
const buscarInput = document.getElementById("buscar-kanban");
// Referencia el nodo "filtro-prioridad" en filtroPrioridad para leer entradas o reflejar cambios en pantalla.
const filtroPrioridad = document.getElementById("filtro-prioridad");

// Función moverTarea (recibiendo (id, origen, destino)): encapsula esta lógica de Tablero Kanban.
function moverTarea(id, origen, destino) {
  // Corta la ejecución temprana si falta estadoKanban[origen] || !estadoKanban[d para evitar referencias nulas.
  if (!estadoKanban[origen] || !estadoKanban[destino] || origen === destino) return;
  // Constante indice: almacena la función flecha que procesa esta acción en Tablero Kanban.
  const indice = estadoKanban[origen].findIndex((t) => t.id === id);
  // Compara valor y tipo sin coerción implícita (indice === -1).
  if (indice === -1) return;
  // Prepara [tareaMovida] con el valor derivado de estadoKanban[origen].splice(indice, 1).
  const [tareaMovida] = estadoKanban[origen].splice(indice, 1);
  estadoKanban[destino].push(tareaMovida);
  guardarEstado();
  renderizarTablero();
}

// Función eliminarTarea (recibiendo (id, origen)): encapsula esta lógica de Tablero Kanban.
function eliminarTarea(id, origen) {
  // Corta la ejecución temprana si falta estadoKanban[origen] para evitar referencias nulas.
  if (!estadoKanban[origen]) return;
  estadoKanban[origen] = estadoKanban[origen].filter((t) => t.id !== id);
  guardarEstado();
  renderizarTablero();
}

// Función renderizarTablero (sin parámetros): encapsula esta lógica de Tablero Kanban.
function renderizarTablero() {
  // Captura el valor actual ingresado en el control para procesarlo en query.
  const query = (buscarInput ? buscarInput.value : "").trim().toLowerCase();
  // Captura el valor actual ingresado en el control para procesarlo en prioFilter.
  const prioFilter = filtroPrioridad ? filtroPrioridad.value : "todas";

  document.querySelectorAll(".columna").forEach((columnaEl) => {
    // Lee el metadato HTML data-* asociado en claveColumna para decidir la variante a ejecutar.
    const claveColumna = columnaEl.dataset.columna;
    // Prepara colIndex con el valor derivado de COLUMNS.indexOf(claveColumna).
    const colIndex = COLUMNS.indexOf(claveColumna);
    // Prepara contenedor con el valor derivado de columnaEl.querySelector(".contenedor-tarjeta….
    const contenedor = columnaEl.querySelector(".contenedor-tarjetas");
    // Prepara countEl con el valor derivado de columnaEl.querySelector(`[data-count="${clav….
    const countEl = columnaEl.querySelector(`[data-count="${claveColumna}"]`);
    contenedor.innerHTML = "";

    // Prepara todas con el valor derivado de estadoKanban[claveColumna] || [].
    const todas = estadoKanban[claveColumna] || [];
    // Constante visibles: almacena la función flecha que procesa esta acción en Tablero Kanban.
    const visibles = todas.filter((t) => {
      // Prepara prio con el valor derivado de t.prioridad || "media".
      const prio = t.prioridad || "media";
      // Prepara matchTexto con el valor derivado de !query || t.texto.toLowerCase().includes(que….
      const matchTexto = !query || t.texto.toLowerCase().includes(query);
      // Prepara matchPrio con el valor derivado de prioFilter === "todas" || prio === prioFilte….
      const matchPrio = prioFilter === "todas" || prio === prioFilter;
      // Entrega matchTexto && matchPrio al invocador.
      return matchTexto && matchPrio;
    });

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (countEl) countEl.textContent = String(visibles.length);

    visibles.forEach((tarea) => {
      // Prepara prio con el valor derivado de tarea.prioridad || "media".
      const prio = tarea.prioridad || "media";
      // Prepara tarjeta con el valor derivado de document.createElement("article").
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      tarjeta.draggable = true;
      tarjeta.dataset.id = tarea.id;

      // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
      const top = document.createElement("div");
      top.className = "tarjeta-top";

      // Construye un nodo <span> en memoria para renderizar el resultado sin usar innerHTML.
      const badge = document.createElement("span");
      badge.className = `prio-badge prio-${prio}`;
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      badge.textContent = prio;

      // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
      const actions = document.createElement("div");
      actions.className = "tarjeta-actions";

      // Bifurca la lógica cuando se cumple (colIndex > 0).
      if (colIndex > 0) {
        // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
        const btnPrev = document.createElement("button");
        btnPrev.type = "button";
        btnPrev.className = "tarjeta-btn";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        btnPrev.textContent = "⬅";
        btnPrev.title = "Mover a la columna anterior";
        btnPrev.setAttribute("aria-label", `Mover "${tarea.texto}" a la columna anterior`);
        // Escucha el evento "click" en btnPrev para actualizar el estado y la vista ante la interacción.
        btnPrev.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex - 1]));
        actions.appendChild(btnPrev);
      }

      // Bifurca la lógica cuando se cumple (colIndex < COLUMNS.length - 1).
      if (colIndex < COLUMNS.length - 1) {
        // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
        const btnNext = document.createElement("button");
        btnNext.type = "button";
        btnNext.className = "tarjeta-btn";
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        btnNext.textContent = "➡";
        btnNext.title = "Mover a la siguiente columna";
        btnNext.setAttribute("aria-label", `Mover "${tarea.texto}" a la siguiente columna`);
        // Escucha el evento "click" en btnNext para actualizar el estado y la vista ante la interacción.
        btnNext.addEventListener("click", () => moverTarea(tarea.id, claveColumna, COLUMNS[colIndex + 1]));
        actions.appendChild(btnNext);
      }

      // Construye un nodo <button> en memoria para renderizar el resultado sin usar innerHTML.
      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "tarjeta-btn";
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      btnDel.textContent = "✕";
      btnDel.title = "Eliminar tarea";
      btnDel.setAttribute("aria-label", `Eliminar "${tarea.texto}"`);
      // Escucha el evento "click" en btnDel para actualizar el estado y la vista ante la interacción.
      btnDel.addEventListener("click", () => eliminarTarea(tarea.id, claveColumna));
      actions.appendChild(btnDel);

      top.append(badge, actions);

      // Construye un nodo <p> en memoria para renderizar el resultado sin usar innerHTML.
      const textoEl = document.createElement("p");
      textoEl.style.margin = "0";
      // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
      textoEl.textContent = tarea.texto;

      tarjeta.append(top, textoEl);

      // Escucha el evento "dragstart" en tarjeta para actualizar el estado y la vista ante la interacción.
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
  // Prepara contenedor con el valor derivado de columnaEl.querySelector(".contenedor-tarjeta….
  const contenedor = columnaEl.querySelector(".contenedor-tarjetas");

  // Escucha el evento "dragover" en contenedor para actualizar el estado y la vista ante la interacción.
  contenedor.addEventListener("dragover", (evento) => {
    evento.preventDefault();
    // Ejecuta esta operación dentro del flujo interactivo (columnaEl.classList.add("drag-over");).
    columnaEl.classList.add("drag-over");
  });

  // Escucha el evento "dragleave" en contenedor para actualizar el estado y la vista ante la interacción.
  contenedor.addEventListener("dragleave", () => {
    // Ejecuta esta operación dentro del flujo interactivo (columnaEl.classList.remove("drag-over");).
    columnaEl.classList.remove("drag-over");
  });

  // Escucha el evento "drop" en contenedor para actualizar el estado y la vista ante la interacción.
  contenedor.addEventListener("drop", (evento) => {
    evento.preventDefault();
    // Ejecuta esta operación dentro del flujo interactivo (columnaEl.classList.remove("drag-over");).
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

// Bifurca la lógica cuando se cumple (formTarea).
if (formTarea) {
  // Escucha el evento "submit" en formTarea para actualizar el estado y la vista ante la interacción.
  formTarea.addEventListener("submit", (e) => {
    e.preventDefault();
    // Captura el valor actual ingresado en el control para procesarlo en textoLimpio.
    const textoLimpio = inputTarea.value.trim();
    // Corta la ejecución temprana si falta textoLimpio para evitar referencias nulas.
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

// Bifurca la lógica cuando se cumple (buscarInput) buscarInput.addEventListener("i).
if (buscarInput) buscarInput.addEventListener("input", renderizarTablero);
// Bifurca la lógica cuando se cumple (filtroPrioridad) filtroPrioridad.addEventLis).
if (filtroPrioridad) filtroPrioridad.addEventListener("change", renderizarTablero);

renderizarTablero();
