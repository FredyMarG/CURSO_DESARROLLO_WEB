/**
 * GUÍA INTERACTIVA: FUNCIONES, PARÁMETROS REST, CALLBACKS Y CLOSURES
 */

"use strict"; // Activa el modo estricto de JavaScript

const liveConsole = document.getElementById("live-console"); // Región de registro de experimentos.

window.registrarFuncionLog = function registrar(mensaje) {
    const linea = document.createElement("div"); // Crea una línea independiente para el mensaje.
    linea.className = "log-line ok";
    linea.textContent = `> ${mensaje}`; // Inserta texto literal, no HTML.
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight; // Mantiene visible la última salida.
    console.log(mensaje); // Imprime salida en consola
};

// 1. Parámetros por defecto + Arrow Function
const saludarUsuario = (nombre = "Invitado") => `¡Hola, ${nombre}! Bienvenido a JS moderno.`; // Flecha con retorno implícito y parámetro por defecto.

document.getElementById("btn-saludar").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const raw = document.getElementById("fn-nombre").value.trim(); // Quita espacios de la entrada.
    const mensaje = raw ? saludarUsuario(raw) : saludarUsuario(undefined); // undefined activa el valor por defecto.
    document.getElementById("out-saludar").textContent = mensaje; // Actualiza contenido en el DOM
    window.registrarFuncionLog(`saludarUsuario(${raw ? `"${raw}"` : "undefined"}) -> "${mensaje}"`);
});

// 2. Parámetros Rest + Callbacks
function procesarLista(callback, ...numeros) { // Rest reúne los argumentos en un array.
    return callback(numeros); // Invoca la función recibida y entrega su resultado al llamador.
}

const cbSumar = (arr) => arr.reduce((a, b) => a + b, 0); // Acumula desde cero.
const cbPromedio = (arr) => (arr.length ? cbSumar(arr) / arr.length : 0); // Evita división por cero; la interfaz no admite lista vacía.

document.querySelectorAll("[data-cb]").forEach((btn) => {
    btn.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        const partes = document.getElementById("fn-nums").value.split(",").map(v => v.trim()); // Conserva cada entrada, incluso la vacía.
        const lista = partes.map(v => Number(v)); // Cero real se conserva como número.
        if (partes.some(v => v === "") || lista.some(n => !Number.isFinite(n))) {
            document.getElementById("out-rest").textContent = "Introduce una lista de números finitos separados por comas, sin campos vacíos.";
            window.registrarFuncionLog("Lista inválida: no se aplica el callback.");
            return; // No omite entradas inválidas ni las reemplaza con cero.
        }

        const tipo = btn.dataset.cb; // Identifica la función solicitada.
        const resultado = tipo === "sumar" ? procesarLista(cbSumar, ...lista) : procesarLista(cbPromedio, ...lista); // Spread convierte la lista en argumentos separados.

        if (!Number.isFinite(resultado)) {
            document.getElementById("out-rest").textContent = "El resultado excede el rango numérico finito; usa números menores.";
            window.registrarFuncionLog("Resultado no finito.");
            return; // Evita presentar Infinity o NaN como éxito.
        }
        document.getElementById("out-rest").textContent =
            `Números válidos: ${JSON.stringify(lista)}\nCallback (${tipo}): ${resultado}`;
        window.registrarFuncionLog(`Callback ${tipo} sobre ${JSON.stringify(lista)} -> ${resultado}`);
    });
});

// 3. Closures
function crearContador(inicial = 0) { // Crea un entorno léxico independiente por invocación.
    let cuenta = inicial; // Estado que comparten los métodos del mismo contador.
    // Devuelve métodos que conservan acceso a cuenta sin exponerla directamente.
    return {
        incrementar: () => ++cuenta,
        reiniciar: () => {
            cuenta = 0;
            return cuenta; // Retorna el resultado de la función
        }
    };
}

const contador = crearContador(0); // Una instancia preservada entre pulsaciones.

document.getElementById("btn-closure-inc").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const actual = contador.incrementar(); // Obtiene el nuevo valor tras sumar uno.
    document.getElementById("out-closure").textContent = `Cuenta actual (closure privado): ${actual}`; // Actualiza contenido en el DOM
    window.registrarFuncionLog(`Closure incrementar() -> ${actual}`);
});

document.getElementById("btn-closure-reset").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const actual = contador.reiniciar(); // Recupera el cero devuelto por reiniciar.
    document.getElementById("out-closure").textContent = `Cuenta reiniciada: ${actual}`; // Actualiza contenido en el DOM
    window.registrarFuncionLog(`Closure reiniciar() -> ${actual}`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren();
});

window.registrarFuncionLog("Laboratorio de Funciones listo.");

