/**
 * GESTIÓN DE EVENTOS Y CICLO DE VIDA DE LISTENERS (sin alert bloqueante)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Referencia el nodo ".button" en button para leer entradas o reflejar cambios en pantalla.
const button = document.querySelector(".button");
// Referencia el nodo "out-listener" en outListener para leer entradas o reflejar cambios en pantalla.
const outListener = document.getElementById("out-listener");

// La misma referencia se entrega al registrar y al retirar el listener de saludo.
function saludarUnaVez() {
    // El nodo de salida puede no existir si el HTML se reutiliza.
    if (outListener) {
        outListener.textContent = "✅ ¡Hola! Este listener se ejecutó 1 vez y ahora se ha auto-eliminado."; // Actualiza contenido en el DOM
    }
    // Registra la salida únicamente si el simulador expuso su función de log.
    if (typeof window.registrarFuncionLog === "function") {
        window.registrarFuncionLog("saludarUnaVez() ejecutado y eliminado con removeEventListener.");
    }
    // Retira esta función; el segundo listener permanece asociado al botón.
    button.removeEventListener("click", saludarUnaVez);
}

// Solo conecta listeners si el botón existe en la vista.
if (button) {
    // Escucha el evento "click" en button para actualizar el estado y la vista ante la interacción.
    button.addEventListener("click", saludarUnaVez);
    // Escucha el evento "click" en button para actualizar el estado y la vista ante la interacción.
    button.addEventListener("click", (e) => {
        console.log("Listener persistente (target):", e.currentTarget); // Imprime salida en consola
    });
}
