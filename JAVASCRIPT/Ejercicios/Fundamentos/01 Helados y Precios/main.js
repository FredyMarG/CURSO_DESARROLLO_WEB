/** Ejercicio de condicionales: compara presupuestos exactos en centavos. */
"use strict";

// Convierte una entrada decimal en centavos enteros o devuelve null si no es válida.
function leerPresupuesto(entrada) {
    if (entrada === null) return null; // Cancelar no equivale a disponer de cero USD.
    const texto = entrada.trim().replace(",", "."); // Acepta coma o punto decimal.
    // Comprueba toda la entrada: solo dígitos y hasta dos decimales; no exponentes ni hexadecimal.
    if (!/^(?:\d+(?:\.\d{1,2})?|\.\d{1,2})$/.test(texto)) return null;
    const [entero, fraccion = ""] = texto.split("."); // Separa dólares de centavos.
    const centavos = Number(entero) * 100 + Number(fraccion.padEnd(2, "0")); // Evita restar importes decimales.
    return Number.isSafeInteger(centavos) ? centavos : null; // Rechaza cantidades que perderían precisión.
}

// Formatea el importe sin perder centavos al convertirlo a dólares.
function mostrarUSD(centavos) {
    return Math.floor(centavos / 100) + "." + String(centavos % 100).padStart(2, "0");
}

// La función recibe un nombre y un presupuesto en centavos, sin depender del DOM.
function recomendarHelado(nombre, centavos) {
    if (!Number.isSafeInteger(centavos) || centavos < 0) return "Ingresa un presupuesto válido.";
    let precio; // Guarda el precio seleccionado, también en centavos.
    let helado; // Guarda el nombre del producto seleccionado.
    // Se comparan los precios de mayor a menor: basta con la primera condición verdadera.
    if (centavos >= 290) { precio = 290; helado = "el helado con confites o el pote de 1/4 de kg"; } // Empate entre las opciones más caras.
    else if (centavos >= 180) { precio = 180; helado = "el helado de helardo"; } // Desde 1.80 y por debajo de 2.90 USD.
    else if (centavos >= 170) { precio = 170; helado = "el helado de heladovich"; } // Desde 1.70 hasta antes de 1.80.
    else if (centavos >= 160) { precio = 160; helado = "el helado de heladix"; } // Desde 1.60 hasta antes de 1.70.
    else if (centavos >= 100) { precio = 100; helado = "el helado de crema"; } // Desde 1.00 hasta antes de 1.60.
    else if (centavos >= 60) { precio = 60; helado = "el helado de agua"; } // Desde 0.60 hasta antes de 1.00.
    else return nombre + ", no tienes para ningún helado."; // El saldo no alcanza ni para la opción más barata.
    const vuelto = centavos - precio; // Resta enteros para conservar el cambio exacto.
    return nombre + ", cómprate " + helado + " y te sobran " + mostrarUSD(vuelto) + " USD.";
}

// Aplica exactamente la misma función a las tres personas del enunciado.
function consultarPresupuesto(nombre, id) {
    const entrada = prompt("¿Cuánto dinero tiene " + nombre + "?"); // Devuelve texto o null al cancelar.
    const centavos = leerPresupuesto(entrada); // Valida el importe antes de comparar precios.
    const presupuesto = document.getElementById(id); // Localiza el monto de esta persona.
    presupuesto.textContent = centavos === null ? nombre + ": presupuesto inválido." : nombre + " tiene " + mostrarUSD(centavos) + " USD"; // Muestra datos comprobados.
    const salida = document.getElementById(id + "_helado"); // Localiza su recomendación.
    salida.textContent = recomendarHelado(nombre, centavos); // Inserta texto seguro.
    salida.className = "academy-feedback-result " + (centavos === null ? "academy-feedback-error" : centavos < 60 ? "academy-feedback-warning" : "academy-feedback-success"); // Error, saldo insuficiente o compra posible.
}

// Solicita los tres presupuestos y hace visibles los resultados.
function solucion() {
    consultarPresupuesto("Roberto", "roberto"); // Usa el identificador de salida del primer comprador.
    consultarPresupuesto("Pedro", "pedro"); // Reutiliza la misma lógica para el segundo.
    consultarPresupuesto("Cofla", "cofla"); // Calcula el vuelto del tercero.
    document.getElementById("main-sol").style.display = "block"; // Revela los tres resultados.
}
