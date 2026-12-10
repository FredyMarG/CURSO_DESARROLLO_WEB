// Guía Interactiva — Eventos de Teclado

// Obtiene la referencia DOM (keyInput) para leer o actualizar su estado en la interfaz.
const keyInput = document.getElementById("keyInput");
// Obtiene la referencia DOM (valKey) para leer o actualizar su estado en la interfaz.
const valKey = document.getElementById("valKey");
// Obtiene la referencia DOM (valCode) para leer o actualizar su estado en la interfaz.
const valCode = document.getElementById("valCode");
// Obtiene la referencia DOM (valMods) para leer o actualizar su estado en la interfaz.
const valMods = document.getElementById("valMods");
// Obtiene la referencia DOM (keyLog) para leer o actualizar su estado en la interfaz.
const keyLog = document.getElementById("keyLog");

// Registra el manejador del evento "keydown" sobre keyInput para responder a la interacción sin bloquear el hilo.
keyInput.addEventListener("keydown", (e) => {
    valKey.textContent = e.key === " " ? "Space" : e.key; // Actualiza contenido en el DOM
    valCode.textContent = e.code; // Actualiza contenido en el DOM

    // Constante mods: inicializa el arreglo de elementos ([]).
    const mods = [];
    // Evalúa la condición (e.ctrlKey) mods.push("Ctrl") para decidir la rama de ejecución.
    if (e.ctrlKey) mods.push("Ctrl");
    // Evalúa la condición (e.shiftKey) mods.push("Shift") para decidir la rama de ejecución.
    if (e.shiftKey) mods.push("Shift");
    // Evalúa la condición (e.altKey) mods.push("Alt") para decidir la rama de ejecución.
    if (e.altKey) mods.push("Alt");
    // Evalúa la condición (e.metaKey) mods.push("Meta") para decidir la rama de ejecución.
    if (e.metaKey) mods.push("Meta");
    valMods.textContent = mods.length ? mods.join(" + ") : "Ninguno"; // Actualiza contenido en el DOM

    // Crea dinámicamente un elemento DOM en line para insertarlo sin inyectar HTML inseguro.
    const line = document.createElement("div");
    line.textContent = `keydown → key="${e.key}" | code="${e.code}"${mods.length ? ` | [${mods.join("+")}]` : ""}`; // Actualiza contenido en el DOM
    keyLog.prepend(line);
    if (keyLog.children.length > 25) keyLog.lastElementChild.remove();
});
