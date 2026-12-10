/**
 * GESTIÓN DE EVENTOS Y CICLO DE VIDA DE LISTENERS (sin alert bloqueante)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (button) para leer o actualizar su estado en la interfaz.
const button = document.querySelector(".button");
// Obtiene la referencia DOM (outListener) para leer o actualizar su estado en la interfaz.
const outListener = document.getElementById("out-listener");

// Función saludarUnaVez (sin parámetros): encapsula esta lógica de 08. Funciones.
function saludarUnaVez() {
    // Evalúa la condición (outListener) para decidir la rama de ejecución.
    if (outListener) {
        outListener.textContent = "✅ ¡Hola! Este listener se ejecutó 1 vez y ahora se ha auto-eliminado."; // Actualiza contenido en el DOM
    }
    // Verifica el tipo en tiempo de ejecución (typeof window.registrarFuncionLog === "function") para evitar errores de tipo.
    if (typeof window.registrarFuncionLog === "function") {
        window.registrarFuncionLog("saludarUnaVez() ejecutado y eliminado con removeEventListener.");
    }
    button.removeEventListener("click", saludarUnaVez);
}

// Evalúa la condición (button) para decidir la rama de ejecución.
if (button) {
    // Registra el manejador del evento "click" sobre button para responder a la interacción sin bloquear el hilo.
    button.addEventListener("click", saludarUnaVez);
    // Registra el manejador del evento "click" sobre button para responder a la interacción sin bloquear el hilo.
    button.addEventListener("click", (e) => {
        console.log("Listener persistente (target):", e.currentTarget); // Imprime salida en consola
    });
}
