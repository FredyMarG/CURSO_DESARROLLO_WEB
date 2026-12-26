/**
 * GUÍA INTERACTIVA: OBJETO MATH Y PRECISIÓN NUMÉRICA
 */

"use strict"; // Activa el modo estricto de JavaScript

const liveConsole = document.getElementById("live-console"); // Declara e inicializa variable local

function registrar(mensaje) { // Define función reutilizable
    const linea = document.createElement("div"); // Declara e inicializa variable local
    linea.className = "log-line ok";
    linea.textContent = `> ${mensaje}`; // Actualiza contenido en el DOM
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight;
    console.log(mensaje); // Imprime salida en consola
}

// 1. Redondeo
document.getElementById("btn-redondear").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const entrada = document.getElementById("math-num").value;
    const n = Number(entrada);
    // Number("") es 0: no permite distinguir el control vacío sin comprobar la cadena.
    if (entrada.trim() === "" || !Number.isFinite(n)) {
        document.getElementById("out-redondeo").textContent = "Escribe un número finito.";
        return;
    }

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-redondeo").textContent =
        `Entrada: ${n}\n` +
        `Math.round(${n}): ${Math.round(n)}\n` +
        `Math.floor(${n}): ${Math.floor(n)}\n` +
        `Math.ceil(${n}):  ${Math.ceil(n)}\n` +
        `Math.trunc(${n}): ${Math.trunc(n)}\n` +
        `Math.sign(${n}):  ${Math.sign(n)}`;
    registrar(`Redondeos para ${n} calculados.`);
});

// 2. Aleatorio en rango y UUID
function aleatorioEntre(min, max) {
    // El contrato admite enteros seguros y un ancho representable.
    if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max) || min > max) return null;
    const ancho = max - min + 1;
    if (!Number.isSafeInteger(ancho)) return null;
    // Limita el resultado por posibles redondeos de coma flotante.
    return Math.min(max, Math.floor(Math.random() * ancho) + min);
}

document.getElementById("btn-random").addEventListener("click", () => {
    const entradaMin = document.getElementById("math-min").value;
    const entradaMax = document.getElementById("math-max").value;
    // El cero es una entrada legítima; vacío, fracciones y rango inverso no lo son.
    const min = Number(entradaMin);
    const max = Number(entradaMax);
    const aleatorio = entradaMin === "" || entradaMax === "" ? null : aleatorioEntre(min, max);
    const salida = document.getElementById("out-random");
    if (aleatorio === null) {
        salida.textContent = "Usa enteros seguros, mínimo menor o igual al máximo y un ancho seguro.";
        return;
    }
    salida.textContent = `Rango [${min}, ${max}] -> Resultado: ${aleatorio}`;
    registrar(`Aleatorio [${min}, ${max}] -> ${aleatorio}`);
});

document.getElementById("btn-uuid").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    // randomUUID pertenece a Web Crypto, no a Math; requiere un contexto compatible.
    if (typeof globalThis.crypto?.randomUUID !== "function") {
        document.getElementById("out-random").textContent = "UUID no disponible en este entorno; usa localhost o HTTPS compatible.";
        return;
    }
    const uuid = globalThis.crypto.randomUUID();
    document.getElementById("out-random").textContent = `crypto.randomUUID():\n${uuid}`; // Actualiza contenido en el DOM
    registrar(`UUID generado: ${uuid}`);
});

// 3. Precisión flotante
document.getElementById("btn-flotante").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const suma = 0.1 + 0.2; // Declara e inicializa variable local
    const exacta = suma === 0.3; // Declara e inicializa variable local
    const conEpsilon = Math.abs(suma - 0.3) < Number.EPSILON; // Declara e inicializa variable local
    const centavos = (10 + 20) / 100; // Declara e inicializa variable local

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-flotante").textContent =
        `0.1 + 0.2 = ${suma}\n` +
        `(0.1 + 0.2) === 0.3 -> ${exacta}\n` +
        `Con Number.EPSILON -> ${conEpsilon}\n` +
        `En centavos (10 + 20) / 100 -> ${centavos}`;
    registrar(`0.1 + 0.2 = ${suma} (EPSILON=${conEpsilon})`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren();
});

registrar("Laboratorio de Math listo.");

