/**
 * GUÍA INTERACTIVA: ARRAYS Y MÉTODOS (ES2023+)
 */

"use strict"; // Activa el modo estricto de JavaScript

const liveConsole = document.getElementById("live-console"); // Región de registro de experimentos.

function registrar(mensaje, tipo = "ok") { // Añade un mensaje y su estado al registro del laboratorio.
    const linea = document.createElement("div"); // Crea una línea independiente para el mensaje.
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Inserta texto literal, no HTML.
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight; // Mantiene visible la última salida.
    console.log(mensaje); // Imprime salida en consola
}

// 1. Métodos Mutables
let frutas = ["Manzana", "Pera", "Naranja"]; // Estado mutable; reset reasigna una lista nueva.
const outMut = document.getElementById("out-arr-mut"); // Salida de longitud, contenido y último valor.

function renderFrutas(accion = "Estado inicial") { // Representa la lista después de cada operación.
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    outMut.textContent =
        `Acción: ${accion}\nArray: ${JSON.stringify(frutas)}\nLongitud: ${frutas.length} | Último (.at(-1)): ${frutas.at(-1) ?? "vacío"}`;
}

document.querySelectorAll("[data-arr]").forEach((btn) => {
    btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        const op = btn.dataset.arr; // La acción se lee del atributo data-arr del botón pulsado.
        const nueva = document.getElementById("input-fruta").value.trim() || "Uva"; // El ejemplo usa Uva si se omite el texto.
        let detalle = ""; // Declara e inicializa variable local

        if (op === "push") { // Evalúa condición lógica
            frutas.push(nueva);
            detalle = `push("${nueva}")`;
        } else if (op === "pop") {
            const eliminado = frutas.pop(); // pop devuelve el último valor, undefined si está vacío.
            detalle = `pop() -> eliminó ${JSON.stringify(eliminado)}`;
        } else if (op === "unshift") {
            frutas.unshift(nueva);
            detalle = `unshift("${nueva}")`;
        } else if (op === "shift") {
            const eliminado = frutas.shift(); // shift devuelve el primer valor, undefined si está vacío.
            detalle = `shift() -> eliminó ${JSON.stringify(eliminado)}`;
        } else {
            frutas = ["Manzana", "Pera", "Naranja"];
            detalle = "Reset";
        }

        renderFrutas(detalle);
        registrar(`${detalle} -> ${JSON.stringify(frutas)}`);
    });
});

// 2. Pipeline funcional
const preciosBase = [40, 120, 85, 210, 30]; // Datos originales que el pipeline no modifica.

document.getElementById("btn-pipeline").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const entrada = document.getElementById("input-min-precio").value.trim(); // Separa ausencia de un precio cero real.
    const min = Number(entrada); // Convierte el umbral una sola vez antes de filtrar.
    if (entrada === "" || !Number.isFinite(min) || min < 0) { // Rechaza valores que no representan un importe válido.
        document.getElementById("out-pipeline").textContent = "Introduce un precio mínimo válido, finito y no negativo.";
        registrar("Precio mínimo inválido.", "warn"); // El aviso se anuncia sin ejecutar el pipeline.
        return;
    }
    const filtrados = preciosBase.filter((p) => p >= min); // Conserva los importes que alcanzan el mínimo.
    const conDescuento = filtrados.map((p) => Number((p * 0.9).toFixed(2))); // Aplica el descuento del 10 % a cada precio.
    const total = conDescuento.reduce((acc, n) => acc + n, 0); // Suma con 0 inicial, incluso si no hubo coincidencias.

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-pipeline").textContent =
        `Original (intacto): ${JSON.stringify(preciosBase)}\n1) filter(>= ${min}): ${JSON.stringify(filtrados)}\n2) map(-10%): ${JSON.stringify(conDescuento)}\n3) reduce(suma): $${total.toFixed(2)}`;
    registrar(`Pipeline >= ${min} -> Total: $${total.toFixed(2)}`);
});

// 3. Inmutables ES2023
const numerosES2023 = [30, 5, 100, 20]; // La demostración compara las copias contra este mismo original.

document.querySelectorAll("[data-es2023]").forEach((btn) => {
    btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        const tipo = btn.dataset.es2023; // Elige el método de copia solicitado.
        let copia; // Recibe el array nuevo del método seleccionado.
        let etiqueta = ""; // Declara e inicializa variable local

        if (tipo === "sort") { // Evalúa condición lógica
            copia = numerosES2023.toSorted((a, b) => a - b);
            etiqueta = ".toSorted((a, b) => a - b)";
        } else if (tipo === "rev") {
            copia = numerosES2023.toReversed();
            etiqueta = ".toReversed()";
        } else {
            copia = numerosES2023.with(-1, 999);
            etiqueta = ".with(-1, 999)";
        }

        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        document.getElementById("out-es2023").textContent =
            `Método: ${etiqueta}\nOriginal (intacto): ${JSON.stringify(numerosES2023)}\nNuevo Array:        ${JSON.stringify(copia)}`;
        registrar(`${etiqueta} -> ${JSON.stringify(copia)} (original intacto)`);
    });
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren();
});

renderFrutas();
registrar("Laboratorio de Arrays listo.");

