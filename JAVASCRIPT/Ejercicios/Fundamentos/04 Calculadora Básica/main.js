/**
 * EJERCICIO: calculadora básica con funciones puras y entrada por prompt.
 * Los controles de la página invocan calculo; calcularOperacion puede probarse sin DOM.
 */

// Cada operación recibe dos números ya validados; la función de coordinación comprueba el resultado.
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => a / b; // El divisor cero se rechaza antes de invocar esta función.

/**
 * Aplica la operación elegida y retorna un resultado o un error comprensible.
 * @param {string} operacion - Valor del control, del "1" al "4".
 * @param {number} a - Primer número finito.
 * @param {number} b - Segundo número finito.
 * @returns {{texto: string, esError: boolean}}
 */
function calcularOperacion(operacion, a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return { texto: "¡Error! Introduce dos números finitos.", esError: true };
    }
    let resultado;
    let nombre;
    // Las opciones son strings, como el value de un input; evita igualdad con coerción.
    switch (operacion) {
        case "1": resultado = sumar(a, b); nombre = "suma"; break;
        case "2": resultado = restar(a, b); nombre = "resta"; break;
        case "3": resultado = multiplicar(a, b); nombre = "multiplicación"; break;
        case "4":
            if (b === 0) return { texto: "¡Error! No se puede dividir entre 0.", esError: true };
            resultado = dividir(a, b);
            nombre = "división";
            break;
        default: return { texto: "El valor ingresado no es correcto (elige entre 1 y 4).", esError: true };
    }
    // Incluso operandos finitos pueden generar Infinity por desbordamiento.
    if (!Number.isFinite(resultado)) {
        return { texto: "¡Error! El resultado excede el rango numérico finito.", esError: true };
    }
    return { texto: `El resultado de la ${nombre} es ${resultado}`, esError: false };
}

/** Distingue cancelar o dejar vacío de escribir un cero válido. */
function pedirNumero(mensaje) {
    const entrada = prompt(mensaje); // prompt devuelve string o null.
    if (entrada === null || entrada.trim() === "" || !Number.isFinite(Number(entrada))) {
        return null; // Señal de error; no sustituye la entrada por cero.
    }
    return Number(entrada);
}

/** Actualiza mensaje y estado visual sin interpretar HTML ni mover el foco. */
function mostrarResultado(texto, esError = false) {
    const respuesta = document.getElementById("respuesta");
    respuesta.className = "result academy-feedback-result " + (esError ? "academy-feedback-error" : "academy-feedback-success");
    respuesta.textContent = texto;
    document.getElementById("main-sol").style.display = "block";
}

/** Lee la operación, pide operandos y delega en la función de cálculo. */
function calculo() {
    const operacion = document.getElementById("operacion").value;
    // Evita pedir operandos cuando la operación no existe.
    if (!["1", "2", "3", "4"].includes(operacion)) {
        mostrarResultado("El valor ingresado no es correcto (elige entre 1 y 4).", true);
        return;
    }
    const numero1 = pedirNumero("Primer número");
    if (numero1 === null) {
        mostrarResultado("¡Error! Primer número inválido o cancelado.", true);
        return;
    }
    const numero2 = pedirNumero("Segundo número");
    if (numero2 === null) {
        mostrarResultado("¡Error! Segundo número inválido o cancelado.", true);
        return;
    }
    const resultado = calcularOperacion(operacion, numero1, numero2); // La función pura no conoce la vista.
    mostrarResultado(resultado.texto, resultado.esError);
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { calcularOperacion };
}
