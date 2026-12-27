/**
 * Protocolo del cálculo de M55, compartido por el Worker de archivo y el Blob local.
 */
"use strict";

// Recibe datos (no código) y devuelve un resultado o un error de validación.
function calcularSumaMensaje(datos) {
    // La entrada debe ser un entero seguro; el límite protege tiempo y precisión.
    const n = datos?.iteraciones;
    if (!Number.isSafeInteger(n) || n < 0 || n > 10_000_000) {
        return { ok: false, error: "Usa un entero entre 0 y 10000000." };
    }
    // Sumamos de 0 a n-1: con este límite todos los acumulados son enteros seguros.
    let suma = 0;
    for (let i = 0; i < n; i++) {
        suma += i; // Incorporamos únicamente el entero de esta iteración.
    }
    // El receptor identifica el tipo de mensaje y la carga que lo originó.
    return { ok: true, iteraciones: n, suma };
}

// Solo instalamos el receptor en el ámbito de un Worker, no en window.
if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
    self.onmessage = (evento) => {
        // La clonación estructurada entrega la carga en evento.data.
        self.postMessage(calcularSumaMensaje(evento.data));
    };
}

// Permite comprobar el mismo cálculo en Node.js sin simular un hilo de navegador.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { calcularSumaMensaje };
}
