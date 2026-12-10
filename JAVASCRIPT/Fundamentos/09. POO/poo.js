/**
 * GUÍA INTERACTIVA: PROGRAMACIÓN ORIENTADA A OBJETOS (ES2022+)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (liveConsole) para leer o actualizar su estado en la interfaz.
const liveConsole = document.getElementById("live-console");

// Función registrar(mensaje, tipo = "ok"): ejecuta esta operación dentro de poo.js.
function registrar(mensaje, tipo = "ok") {
    // Crea dinámicamente un elemento DOM en linea para insertarlo sin inyectar HTML inseguro.
    const linea = document.createElement("div");
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Actualiza contenido en el DOM
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight;
    console.log(mensaje); // Imprime salida en consola
}

// 1. Clases, Herencia y Polimorfismo
class Animal { // Define clase
    constructor(nombre, especie) {
        this.nombre = nombre;
        this.especie = especie;
    }

    sonido() {
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return "Sonido genérico";
    }

    describir() {
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return `${this.nombre} (${this.especie}) dice: ${this.sonido()}`;
    }
}

class Perro extends Animal { // Define clase
    constructor(nombre, raza) {
        super(nombre, "Perro");
        this.raza = raza;
    }

    sonido() {
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return "¡Guau!";
    }
}

document.getElementById("btn-crear-perro").addEventListener("click", () => {
    // Obtiene la referencia DOM (nombre) para leer o actualizar su estado en la interfaz.
    const nombre = document.getElementById("poo-nombre").value.trim() || "Rex";
    // Obtiene la referencia DOM (raza) para leer o actualizar su estado en la interfaz.
    const raza = document.getElementById("poo-raza").value.trim() || "Mestizo";
    // Declara la constante perro con su valor inicial para utilizarla en este bloque lógico.
    const perro = new Perro(nombre, raza);

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById("out-poo-herencia").textContent =
        `${perro.describir()}\nRaza: ${perro.raza}\n` +
        `perro instanceof Perro:  ${perro instanceof Perro}\n` +
        `perro instanceof Animal: ${perro instanceof Animal}`;
    registrar(`Instanciado Perro("${nombre}", "${raza}").`);
});

// 2. Encapsulamiento con #campoPrivado
class CuentaBancaria { // Define clase
    #saldo = 100;

    get saldo() {
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return this.#saldo;
    }

    depositar(monto) {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (Number.isNaN(monto) || monto <= 0) {
            throw new Error("El depósito debe ser mayor a 0."); // Lanza excepción controlada
        }
        this.#saldo += monto;
    }

    retirar(monto) {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (Number.isNaN(monto) || monto <= 0) {
            throw new Error("El retiro debe ser mayor a 0."); // Lanza excepción controlada
        }
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (monto > this.#saldo) {
            throw new Error("Fondos insuficientes."); // Lanza excepción controlada
        }
        this.#saldo -= monto;
    }
}

// Declara la constante cuenta con su valor inicial para utilizarla en este bloque lógico.
const cuenta = new CuentaBancaria();
// Obtiene la referencia DOM (outCuenta) para leer o actualizar su estado en la interfaz.
const outCuenta = document.getElementById("out-poo-cuenta");

document.getElementById("btn-depositar").addEventListener("click", () => {
    // Obtiene la referencia DOM (monto) para leer o actualizar su estado en la interfaz.
    const monto = Number(document.getElementById("poo-monto").value);
    try { // Inicia bloque protegido contra errores
        cuenta.depositar(monto);
        outCuenta.textContent = `✅ Depósito de $${monto} exitoso.\nSaldo actual (getter): $${cuenta.saldo}`; // Actualiza contenido en el DOM
        registrar(`Depósito $${monto} -> Saldo: $${cuenta.saldo}`);
    } catch (err) {
        outCuenta.textContent = `❌ ${err.message}\nSaldo actual: $${cuenta.saldo}`; // Actualiza contenido en el DOM
        registrar(err.message, "err");
    }
});

document.getElementById("btn-retirar").addEventListener("click", () => {
    // Obtiene la referencia DOM (monto) para leer o actualizar su estado en la interfaz.
    const monto = Number(document.getElementById("poo-monto").value);
    try { // Inicia bloque protegido contra errores
        cuenta.retirar(monto);
        outCuenta.textContent = `✅ Retiro de $${monto} exitoso.\nSaldo actual (getter): $${cuenta.saldo}`; // Actualiza contenido en el DOM
        registrar(`Retiro $${monto} -> Saldo: $${cuenta.saldo}`);
    } catch (err) {
        outCuenta.textContent = `❌ ${err.message}\nSaldo actual: $${cuenta.saldo}`; // Actualiza contenido en el DOM
        registrar(err.message, "err");
    }
});

// 3. Métodos estáticos
class Validador { // Define clase
    static MIN_CARACTERES = 3;

    static esNombreValido(texto) {
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return typeof texto === "string" && texto.trim().length >= this.MIN_CARACTERES;
    }
}

document.getElementById("btn-static").addEventListener("click", () => {
    // Obtiene la referencia DOM (texto) para leer o actualizar su estado en la interfaz.
    const texto = document.getElementById("poo-validar-nombre").value;
    // Declara la constante valido con su valor inicial para utilizarla en este bloque lógico.
    const valido = Validador.esNombreValido(texto);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById("out-poo-static").textContent =
        `Validador.esNombreValido(${JSON.stringify(texto)}) -> ${valido} (mín. ${Validador.MIN_CARACTERES} caracteres)`;
    registrar(`Validador.esNombreValido("${texto}") -> ${valido}`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => {
    liveConsole.replaceChildren();
});

registrar("Laboratorio de POO listo.");
