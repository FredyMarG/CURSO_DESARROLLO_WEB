/**
 * GESTIÓN DE EVENTOS Y CICLO DE VIDA DE LISTENERS (sin alert bloqueante)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (button) para leer o actualizar su estado en la interfaz.
const button = document.querySelector(".button");
// Obtiene la referencia DOM (outListener) para leer o actualizar su estado en la interfaz.
const outListener = document.getElementById("out-listener");

// Función saludarUnaVez(sin parámetros): ejecuta esta operación dentro de main.js.
function saludarUnaVez() {
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (outListener) {
        outListener.textContent = "✅ ¡Hola! Este listener se ejecutó 1 vez y ahora se ha auto-eliminado."; // Actualiza contenido en el DOM
    }
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (typeof window.registrarFuncionLog === "function") {
        window.registrarFuncionLog("saludarUnaVez() ejecutado y eliminado con removeEventListener.");
    }
    button.removeEventListener("click", saludarUnaVez);
}

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (button) {
    // Registra el manejador del evento "click" sobre button para responder a la interacción sin bloquear el hilo.
    button.addEventListener("click", saludarUnaVez);
    // Registra el manejador del evento "click" sobre button para responder a la interacción sin bloquear el hilo.
    button.addEventListener("click", (e) => {
        console.log("Listener persistente (target):", e.currentTarget); // Imprime salida en consola
    });
}
