/** Ejercicio de condicionales: compara presupuestos sin repetir la misma lógica. */
"use strict";

// La función recibe el nombre y presupuesto de una persona, sin depender del DOM.
function recomendarHelado(nombre, dinero) {
    if (!Number.isFinite(dinero) || dinero < 0) return "Ingresa un presupuesto válido."; // Rechaza valores inválidos.
    let precio; // Guarda el precio seleccionado.
    let helado; // Guarda el nombre del producto seleccionado.
    // Se comparan los precios de mayor a menor: basta con la primera condición verdadera.
    if (dinero >= 2.9) { precio = 2.9; helado = "el helado con confites o el pote de 1/4 de kg"; }
    else if (dinero >= 1.8) { precio = 1.8; helado = "el helado de helardo"; }
    else if (dinero >= 1.7) { precio = 1.7; helado = "el helado de heladovich"; }
    else if (dinero >= 1.6) { precio = 1.6; helado = "el helado de heladix"; }
    else if (dinero >= 1) { precio = 1; helado = "el helado de crema"; }
    else if (dinero >= 0.6) { precio = 0.6; helado = "el helado de agua"; }
    else return nombre + ", no tienes para ningún helado."; // No alcanza para el más barato.
    const vuelto = Number((dinero - precio).toFixed(3)); // Limita el error de representación decimal.
    return nombre + ", cómprate " + helado + " y te sobran " + vuelto + " USD."; // Devuelve texto, no HTML.
}

// Aplica exactamente la misma función a las tres personas del enunciado.
function consultarPresupuesto(nombre, id) {
    const entrada = prompt("¿Cuánto dinero tiene " + nombre + "?"); // Solicita un monto.
    const dinero = entrada === null || entrada.trim() === "" ? NaN : Number(entrada); // No convierte una cancelación en cero.
    document.getElementById(id).textContent = Number.isFinite(dinero) && dinero >= 0 ? nombre + " tiene " + dinero + " USD" : nombre + ": presupuesto inválido."; // Inserta texto seguro.
    const salida = document.getElementById(id + "_helado");
    salida.textContent = recomendarHelado(nombre, dinero);
    salida.className = "academy-feedback-result " + (!Number.isFinite(dinero) || dinero < 0 ? "academy-feedback-error" : dinero < .6 ? "academy-feedback-warning" : "academy-feedback-success"); // Reutiliza la misma lógica.
}

// Función solucion (sin parámetros): encapsula esta lógica de 1 Helados y Precios.
function solucion() {
    consultarPresupuesto("Roberto", "roberto"); // Evalúa el primer presupuesto.
    consultarPresupuesto("Pedro", "pedro"); // Evalúa el segundo presupuesto.
    consultarPresupuesto("Cofla", "cofla"); // Evalúa el tercer presupuesto.
    document.getElementById("main-sol").style.display = "block"; // Muestra los resultados sin depender de un checkbox oculto.
}
