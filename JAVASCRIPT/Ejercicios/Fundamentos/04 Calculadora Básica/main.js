/**
 * EJERCICIO: calculadora básica con funciones flecha y menú por prompt.
 */

// Referencia el nodo "respuesta" en respuesta para leer entradas o reflejar cambios en pantalla.
const respuesta = document.getElementById("respuesta");
// Referencia el nodo "main-sol" en sol para leer entradas o reflejar cambios en pantalla.
const sol = document.getElementById("main-sol");

/** Suma dos valores numéricos */
const sumar = (num1, num2) => Number(num1) + Number(num2);

/** Resta dos valores numéricos */
const restar = (num1, num2) => Number(num1) - Number(num2);

/** Multiplica dos valores numéricos */
const multiplicar = (num1, num2) => Number(num1) * Number(num2);

/** Divide dos valores numéricos (el divisor cero se valida en calculo) */
const dividir = (num1, num2) => Number(num1) / Number(num2);

/** Pide un número válido por prompt y retorna null si se cancela o no es numérico */
function pedirNumero(mensaje) {
    // Prepara entrada con el valor derivado de prompt(mensaje).
    const entrada = prompt(mensaje);
    // Compara valor y tipo sin coerción implícita (entrada === null || entrada.trim() === "" ||).
    if (entrada === null || entrada.trim() === "" || !Number.isFinite(Number(entrada))) {
        // Entrega null al invocador.
        return null;
    }
    // Entrega Number(entrada) al invocador.
    return Number(entrada);
}

/** Muestra un mensaje de éxito (verde neón) o error (rojo neón) */
function mostrarResultado(texto, esError = false) {
    respuesta.className = "result academy-feedback-result " + (esError ? "academy-feedback-error" : "academy-feedback-success");
    respuesta.textContent = texto; // Actualiza contenido en el DOM
    sol.style.display = "block";
}

/**
 * Lee la operación elegida, pide números por prompt y muestra el resultado.
 */
function calculo() {
    // Referencia el nodo "operacion" en operacion para leer entradas o reflejar cambios en pantalla.
    const operacion = document.getElementById("operacion").value;

    // Compara valor y tipo sin coerción implícita (operacion < "1" || operacion > "4" || operac).
    if (!["1", "2", "3", "4"].includes(operacion)) {
        // Entrega mostrarResultado("El valor ingresado no es c al invocador.
        return mostrarResultado("El valor ingresado no es correcto (elige entre 1 y 4).", true);
    }

    // Prepara numero1 con el valor derivado de pedirNumero("Primer número").
    const numero1 = pedirNumero("Primer número");
    // Compara valor y tipo sin coerción implícita (numero1 === null) return mostrarResultado("¡).
    if (numero1 === null) return mostrarResultado("¡Error! Primer número inválido o cancelado.", true);

    // Prepara numero2 con el valor derivado de pedirNumero("Segundo número").
    const numero2 = pedirNumero("Segundo número");
    // Compara valor y tipo sin coerción implícita (numero2 === null) return mostrarResultado("¡).
    if (numero2 === null) return mostrarResultado("¡Error! Segundo número inválido o cancelado.", true);

    // Bifurca la lógica cuando se cumple (operacion == 1).
    if (operacion == 1) {
        mostrarResultado(`El resultado de la suma es ${sumar(numero1, numero2)}`);
    } else if (operacion == 2) {
        mostrarResultado(`El resultado de la resta es ${restar(numero1, numero2)}`);
    } else if (operacion == 3) {
        mostrarResultado(`El resultado de la multiplicación es ${multiplicar(numero1, numero2)}`);
    } else if (operacion == 4) {
        // Compara valor y tipo sin coerción implícita (numero2 === 0).
        if (numero2 === 0) {
            mostrarResultado("¡Error! No se puede dividir entre 0.", true);
        } else {
            mostrarResultado(`El resultado de la división es ${dividir(numero1, numero2)}`);
        }
    }
}
