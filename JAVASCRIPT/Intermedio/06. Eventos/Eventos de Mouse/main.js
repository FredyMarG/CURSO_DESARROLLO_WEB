/** // Guía Interactiva — Eventos de Mouse. Usa controles de index.html; no usa red ni modifica progreso. */

const mousePad = document.getElementById("mousePad"); // Área acotada de práctica del puntero.
const coordsText = document.getElementById("coordsText"); // Salida de coordenadas relativas al área.
const mouseLog = document.getElementById("mouseLog"); // Registro acotado de eventos.

function logMouse(evento, detalle = "") { // Define función reutilizable
    const line = document.createElement("div"); // Nodo dedicado a una entrada de la consola.
    line.textContent = `[${new Date().toLocaleTimeString()}] ${evento} ${detalle}`; // Actualiza contenido en el DOM
    mouseLog.appendChild(line);
    // Conserva las 25 entradas más recientes para no acumular nodos durante la práctica.
    if (mouseLog.children.length > 25) mouseLog.firstElementChild.remove();
    mouseLog.scrollTop = mouseLog.scrollHeight;
}

// Escucha el evento "click" en mousePad para actualizar el estado y la vista ante la interacción.
mousePad.addEventListener("click", (e) => logMouse("click", `(botón ${e.button})`));
// Escucha el evento "dblclick" en mousePad para actualizar el estado y la vista ante la interacción.
mousePad.addEventListener("dblclick", () => logMouse("dblclick", "Doble clic detectado"));
mousePad.addEventListener("contextmenu", (e) => { // Registra escuchador de evento en el DOM
    e.preventDefault();
    logMouse("contextmenu", "Menú contextual bloqueado con preventDefault()");
});
mousePad.addEventListener("mouseenter", () => { // Registra escuchador de evento en el DOM
    // Marca visualmente este control como activo tras la selección.
    mousePad.classList.add("active");
    logMouse("mouseenter", "Cursor entró al área");
});
mousePad.addEventListener("mouseleave", () => { // Registra escuchador de evento en el DOM
    // Limpia la selección visual previa antes de resaltar el elemento activo.
    mousePad.classList.remove("active");
    logMouse("mouseleave", "Cursor salió del área");
});
mousePad.addEventListener("mousemove", (e) => { // Registra escuchador de evento en el DOM
    const rect = mousePad.getBoundingClientRect(); // Rectángulo del área en coordenadas del viewport.
    const x = Math.round(e.clientX - rect.left); // Distancia CSS horizontal al borde izquierdo.
    const y = Math.round(e.clientY - rect.top); // Distancia CSS vertical al borde superior.
    coordsText.textContent = `X: ${x}px | Y: ${y}px`; // Actualiza contenido en el DOM
});

document.getElementById("btnClearLog").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    mouseLog.replaceChildren(); // Limpia únicamente el registro de la práctica.
});

