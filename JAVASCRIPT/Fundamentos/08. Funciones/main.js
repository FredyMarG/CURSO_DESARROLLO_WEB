/**
 * GESTIÓN DE EVENTOS Y CICLO DE VIDA DE LISTENERS (sin alert bloqueante)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Referencia el nodo ".button" en button para leer entradas o reflejar cambios en pantalla.
const button = document.querySelector(".button");
// Referencia el nodo "out-listener" en outListener para leer entradas o reflejar cambios en pantalla.
const outListener = document.getElementById("out-listener");

// Función saludarUnaVez (sin parámetros): encapsula esta lógica de 08. Funciones.
function saludarUnaVez() {
    // Bifurca la lógica cuando se cumple (outListener).
    if (outListener) {
        outListener.textContent = "✅ ¡Hola! Este listener se ejecutó 1 vez y ahora se ha auto-eliminado."; // Actualiza contenido en el DOM
    }
    // Compara valor y tipo sin coerción implícita (typeof window.registrarFuncionLog === "funct).
    if (typeof window.registrarFuncionLog === "function") {
        window.registrarFuncionLog("saludarUnaVez() ejecutado y eliminado con removeEventListener.");
    }
    button.removeEventListener("click", saludarUnaVez);
}

// Bifurca la lógica cuando se cumple (button).
if (button) {
    // Escucha el evento "click" en button para actualizar el estado y la vista ante la interacción.
    button.addEventListener("click", saludarUnaVez);
    // Escucha el evento "click" en button para actualizar el estado y la vista ante la interacción.
    button.addEventListener("click", (e) => {
        console.log("Listener persistente (target):", e.currentTarget); // Imprime salida en consola
    });
}
