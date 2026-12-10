/**
 * EJERCICIO: calculadora básica con funciones flecha y menú por prompt.
 */

// Obtiene la referencia DOM (respuesta) para leer o actualizar su estado en la interfaz.
const respuesta = document.getElementById("respuesta");
// Obtiene la referencia DOM (sol) para leer o actualizar su estado en la interfaz.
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
    // Asigna a entrada el resultado de prompt(mensaje) para su uso en 4 Calculadora Básica.
    const entrada = prompt(mensaje);
    // Comprueba la igualdad estricta (entrada === null || entrada.trim() === "" || Num) evitando coerciones implícitas.
    if (entrada === null || entrada.trim() === "" || Number.isNaN(Number(entrada))) {
        // Retorna null como salida de la función actual.
        return null;
    }
    // Retorna Number(entrada) como salida de la función actual.
    return Number(entrada);
}

/** Muestra un mensaje de éxito (verde neón) o error (rojo neón) */
function mostrarResultado(texto, esError = false) {
    respuesta.className = esError ? "result error" : "result success";
    respuesta.textContent = texto; // Actualiza contenido en el DOM
    sol.style.display = "block";
}

/**
 * Lee la operación elegida, pide números por prompt y muestra el resultado.
 */
function calculo() {
    // Obtiene la referencia DOM (operacion) para leer o actualizar su estado en la interfaz.
    const operacion = document.getElementById("operacion").value;

    // Comprueba la igualdad estricta (operacion < "1" || operacion > "4" || operacion ) evitando coerciones implícitas.
    if (operacion < "1" || operacion > "4" || operacion === "") {
        // Retorna mostrarResultado("El valor ingresado no es correcto … como salida de la función actual.
        return mostrarResultado("El valor ingresado no es correcto (elige entre 1 y 4).", true);
    }

    // Asigna a numero1 el resultado de pedirNumero("Primer número") para su uso en 4 Calculadora Básica.
    const numero1 = pedirNumero("Primer número");
    // Comprueba la igualdad estricta (numero1 === null) return mostrarResultado("¡Erro) evitando coerciones implícitas.
    if (numero1 === null) return mostrarResultado("¡Error! Primer número inválido o cancelado.", true);

    // Asigna a numero2 el resultado de pedirNumero("Segundo número") para su uso en 4 Calculadora Básica.
    const numero2 = pedirNumero("Segundo número");
    // Comprueba la igualdad estricta (numero2 === null) return mostrarResultado("¡Erro) evitando coerciones implícitas.
    if (numero2 === null) return mostrarResultado("¡Error! Segundo número inválido o cancelado.", true);

    // Evalúa la condición (operacion == 1) para decidir la rama de ejecución.
    if (operacion == 1) {
        mostrarResultado(`El resultado de la suma es ${sumar(numero1, numero2)}`);
    } else if (operacion == 2) {
        mostrarResultado(`El resultado de la resta es ${restar(numero1, numero2)}`);
    } else if (operacion == 3) {
        mostrarResultado(`El resultado de la multiplicación es ${multiplicar(numero1, numero2)}`);
    } else if (operacion == 4) {
        // Comprueba la igualdad estricta (numero2 === 0) evitando coerciones implícitas.
        if (numero2 === 0) {
            mostrarResultado("¡Error! No se puede dividir entre 0.", true);
        } else {
            mostrarResultado(`El resultado de la división es ${dividir(numero1, numero2)}`);
        }
    }
}
