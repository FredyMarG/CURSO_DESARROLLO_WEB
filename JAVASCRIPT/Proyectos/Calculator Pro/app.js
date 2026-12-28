/* Calculator Pro, adaptador del DOM preparado para Fundamentos.
 * Depende de logic.js y los controles declarados en index.html. No redefine las reglas aritméticas. */
"use strict";
(() => {
  const model = window.CalcProLogic.crearCalculadora(); // Instancia de cálculo por página.
  const root = document.querySelector('[data-project-demo="calculator-pro"]'); // Limita los atajos al proyecto.
  const display = document.getElementById("calcDisplay"); // Resultado actual, también foco para atajos de teclado.
  const error = document.getElementById("calcErr"); // Región de alertas sin HTML interpolado.
  const history = document.getElementById("calcHist"); // Lista de operaciones confirmadas.
  const memory = document.getElementById("calcMemory"); // Estado de memoria visible.
  const pending = document.getElementById("calcPending"); // Explicita el operador solicitado.
  let displayedHistory = -1; // Solo reconstruye el historial si se confirma una nueva cuenta.
  function setText(node,text) {
    if (node.textContent !== text) node.textContent = text; // Evita anuncios repetidos en regiones vivas sin cambios.
  }
  function render(state) {
    setText(display,state.current); // Muestra texto, no evalúa una expresión.
    display.scrollLeft = display.scrollWidth; // Si las cifras no caben, mantiene visible el extremo que se está editando.
    setText(error,state.error); // Separa una entrada inválida del número mostrado.
    setText(memory,"Memoria: " + state.memory); // Distingue memoria de historia.
    setText(pending,state.pending ? "Operación pendiente: " + state.previous + " " + state.pending : "Sin operación pendiente."); // Conserva el operando izquierdo visible mientras se escribe el segundo.
    if (displayedHistory === state.history.length) return; // No mueve las entradas de historial por cada dígito.
    displayedHistory = state.history.length;
    history.replaceChildren(...state.history.map(line => {
      const li = document.createElement("li"); // Cada operación ocupa una entrada de la lista.
      li.textContent = line; // No interpreta contenido como HTML.
      return li;
    }));
  }
  function dispatch(action,value) { render(model.action(action,value)); } // Conecta una acción válida con el modelo y la vista.
  root.addEventListener("click", event => {
    const button = event.target.closest("button"); // Delegación: recupera el botón aunque se pulse un elemento interior.
    if (!button || !root.contains(button)) return; // Ignora acciones ajenas a la calculadora.
    if (button.dataset.num !== undefined) dispatch("digit",button.dataset.num);
    else if (button.dataset.op !== undefined) dispatch("operator",button.dataset.op);
    else if (button.dataset.act) dispatch(({eq:"equal"})[button.dataset.act] || button.dataset.act);
  });
  root.addEventListener("keydown", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey && !["+","*","%"].includes(event.key)) return; // No captura atajos del navegador.
    if (event.target.closest("input,textarea,select,[contenteditable]")) return; // Respeta edición de cualquier campo futuro.
    if (event.key === "Enter" && event.target.closest("button")) return; // Enter activa el botón enfocado de forma nativa; evita doble acción.
    if (/^[0-9.]$/.test(event.key)) dispatch("digit",event.key);
    else if (["+","-","*","/","%"].includes(event.key)) dispatch("operator",event.key);
    else if (event.key === "Enter" || event.key === "=") dispatch("equal");
    else if (event.key === "Escape") dispatch("clear");
    else return; // Tab, flechas, espacio y otras teclas mantienen su comportamiento.
    event.preventDefault(); // Solo evita el comportamiento predeterminado en atajos consumidos.
  });
  render(model.snapshot()); // No registra una operación ni cambia datos al abrir.
})();
