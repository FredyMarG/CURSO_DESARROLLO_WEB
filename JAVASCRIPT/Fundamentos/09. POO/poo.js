/**
 * GUÍA INTERACTIVA: PROGRAMACIÓN ORIENTADA A OBJETOS (ES2022+)
 */

"use strict"; // Activa el modo estricto de JavaScript

// Conecta con el panel de consola simulada para mostrar salidas al estudiante.
const liveConsole = document.getElementById("live-console");

// Función registrar (recibiendo (mensaje, tipo = "ok")): encapsula esta lógica de 09. POO.
function registrar(mensaje, tipo = "ok") {
    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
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
        // Entrega "Sonido genérico" al invocador.
        return "Sonido genérico";
    }

    describir() {
        // Invoca sonido() de la instancia concreta: muestra el polimorfismo.
        return `${this.nombre} (${this.especie}) dice: ${this.sonido()}`;
    }
}

class Perro extends Animal { // Define clase
    constructor(nombre, raza) {
        super(nombre, "Perro");
        this.raza = raza;
    }

    sonido() {
        // Entrega "¡Guau!" al invocador.
        return "¡Guau!";
    }
}

document.getElementById("btn-crear-perro").addEventListener("click", () => {
    // Referencia el nodo "poo-nombre" en nombre para leer entradas o reflejar cambios en pantalla.
    const nombre = document.getElementById("poo-nombre").value.trim() || "Rex";
    // Referencia el nodo "poo-raza" en raza para leer entradas o reflejar cambios en pantalla.
    const raza = document.getElementById("poo-raza").value.trim() || "Mestizo";
    // Prepara perro con el valor derivado de new Perro(nombre, raza).
    const perro = new Perro(nombre, raza);

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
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
        // Entrega this.#saldo al invocador.
        return this.#saldo;
    }

    depositar(monto) {
        // Rechaza cadenas, NaN, infinitos, cero y valores negativos sin alterar el saldo.
        if (!Number.isFinite(monto) || monto <= 0) {
            throw new Error("El depósito debe ser positivo y finito."); // Lanza excepción controlada
        }
        const siguiente = this.#saldo + monto;
        if (!Number.isFinite(siguiente)) throw new RangeError("Saldo fuera del rango finito.");
        this.#saldo = siguiente;
    }

    retirar(monto) {
        // Rechaza cadenas, NaN, infinitos, cero y valores negativos sin alterar el saldo.
        if (!Number.isFinite(monto) || monto <= 0) {
            throw new Error("El retiro debe ser positivo y finito."); // Lanza excepción controlada
        }
        // Bifurca la lógica cuando se cumple (monto > this.#saldo).
        if (monto > this.#saldo) {
            throw new Error("Fondos insuficientes."); // Lanza excepción controlada
        }
        this.#saldo -= monto;
    }
}

// Prepara cuenta con el valor derivado de new CuentaBancaria().
const cuenta = new CuentaBancaria();
// Referencia el nodo "out-poo-cuenta" en outCuenta para leer entradas o reflejar cambios en pantalla.
const outCuenta = document.getElementById("out-poo-cuenta");

document.getElementById("btn-depositar").addEventListener("click", () => {
    // Captura el valor actual ingresado en el control para procesarlo en monto.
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
    // Captura el valor actual ingresado en el control para procesarlo en monto.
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
        // Comprueba el tipo antes de acceder a trim y exige longitud mínima tras recortar.
        return typeof texto === "string" && texto.trim().length >= this.MIN_CARACTERES;
    }
}

document.getElementById("btn-static").addEventListener("click", () => {
    // Referencia el nodo "poo-validar-nombre" en texto para leer entradas o reflejar cambios en pantalla.
    const texto = document.getElementById("poo-validar-nombre").value;
    // Prepara valido con el valor derivado de Validador.esNombreValido(texto).
    const valido = Validador.esNombreValido(texto);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-poo-static").textContent =
        `Validador.esNombreValido(${JSON.stringify(texto)}) -> ${valido} (mín. ${Validador.MIN_CARACTERES} caracteres)`;
    registrar(`Validador.esNombreValido("${texto}") -> ${valido}`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => {
    liveConsole.replaceChildren();
});

registrar("Laboratorio de POO listo.");
