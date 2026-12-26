/** Inspector de key, code, modificadores y repetición en un campo local. No observa otros campos ni transmite datos. */

// Referencia el nodo "keyInput" en keyInput para leer entradas o reflejar cambios en pantalla.
const keyInput = document.getElementById("keyInput");
// Referencia el nodo "valKey" en valKey para leer entradas o reflejar cambios en pantalla.
const valKey = document.getElementById("valKey");
// Referencia el nodo "valCode" en valCode para leer entradas o reflejar cambios en pantalla.
const valCode = document.getElementById("valCode");
// Referencia el nodo "valMods" en valMods para leer entradas o reflejar cambios en pantalla.
const valMods = document.getElementById("valMods");
// Referencia el nodo "keyLog" en keyLog para leer entradas o reflejar cambios en pantalla.
const keyLog = document.getElementById("keyLog");

// Escucha el evento "keydown" en keyInput para actualizar el estado y la vista ante la interacción.
keyInput.addEventListener("keydown", (e) => {
    valKey.textContent = e.key === " " ? "Space" : e.key; // Actualiza contenido en el DOM
    valCode.textContent = e.code; // Posición física, no necesariamente carácter.

    // Constante mods: inicializa el arreglo de elementos ([]).
    const mods = [];
    // Bifurca la lógica cuando se cumple (e.ctrlKey) mods.push("Ctrl").
    if (e.ctrlKey) mods.push("Ctrl");
    // Bifurca la lógica cuando se cumple (e.shiftKey) mods.push("Shift").
    if (e.shiftKey) mods.push("Shift");
    // Bifurca la lógica cuando se cumple (e.altKey) mods.push("Alt").
    if (e.altKey) mods.push("Alt");
    // Bifurca la lógica cuando se cumple (e.metaKey) mods.push("Meta").
    if (e.metaKey) mods.push("Meta");
    valMods.textContent = mods.length ? mods.join(" + ") : "Ninguno"; // Actualiza contenido en el DOM

    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const line = document.createElement("div");
    line.textContent = `keydown → key="${e.key}" | code="${e.code}" | repeat=${e.repeat} | composing=${e.isComposing}${mods.length ? ` | [${mods.join("+")}]` : ""}`; // Actualiza contenido en el DOM
    keyLog.prepend(line);
    if (keyLog.children.length > 25) keyLog.lastElementChild.remove(); // Evita acumular registros sin límite.
});
