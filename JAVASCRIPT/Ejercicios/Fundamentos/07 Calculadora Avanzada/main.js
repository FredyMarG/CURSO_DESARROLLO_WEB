/**
 * Calculadora orientada a objetos: reúne las operaciones en una clase.
 * El controlador valida los datos y presenta solo resultados reales finitos.
 * Depende de #operacion, #respuesta y #main-sol de index.html.
 */

const respuesta = document.getElementById("respuesta"); // Región de estado accesible.
const sol = document.getElementById("main-sol"); // Panel que contiene la salida.

/** Métodos aritméticos: reciben números ya validados y devuelven números. */
class Calculadora {
    sumar(num1, num2) {
        return num1 + num2; // Suma sin coerción de cadenas.
    }
    restar(num1, num2) {
        return num1 - num2; // Diferencia entre el primero y el segundo operando.
    }
    multiplicar(num1, num2) {
        return num1 * num2; // Producto de los dos números.
    }
    dividir(num1, num2) {
        return num1 / num2; // El controlador comprueba antes que num2 no sea cero.
    }
    potencia(num, exp) {
        return Math.pow(num, exp); // Eleva la base num al exponente exp.
    }
    raizCuadrada(num) {
        return Math.sqrt(num); // Devuelve la raíz cuadrada real para num >= 0.
    }
    raizCubica(num) {
        return Math.cbrt(num); // Admite números negativos, a diferencia de sqrt.
    }
}

const calculadora = new Calculadora(); // Una instancia reutiliza todos los métodos.

/** Pide un número por prompt y devuelve null si se cancela o no es válido. */
function pedirNumero(mensaje) {
    const entrada = prompt(mensaje); // prompt devuelve texto o null al cancelar.
    if (entrada === null || entrada.trim() === "" || !Number.isFinite(Number(entrada))) {
        return null; // No se confunde un campo vacío con el cero válido.
    }
    return Number(entrada); // Convierte explícitamente la entrada a number.
}

/** Presenta texto y estado visual, sin interpretar HTML. */
function mostrarResultado(texto, esError = false) {
    respuesta.className = "result academy-feedback-result " + (esError ? "academy-feedback-error" : "academy-feedback-success");
    respuesta.textContent = texto; // La salida es legible incluso sin distinguir colores.
    sol.style.display = "block"; // Hace visible el panel en ambos estados.
}

/**
 * Un operando finito no garantiza un resultado finito.
 * @param {string} descripcion texto de la operación
 * @param {number} resultado retorno de uno de los métodos de la clase
 */
function mostrarCalculo(descripcion, resultado) {
    if (Number.isNaN(resultado)) {
        return mostrarResultado("¡Error! La operación no tiene un resultado real definido.", true);
    }
    if (!Number.isFinite(resultado)) {
        // Infinity o -Infinity pueden aparecer por desbordamiento o una potencia indefinida.
        return mostrarResultado("¡Error! La operación no tiene un resultado real finito.", true);
    }
    mostrarResultado(descripcion + resultado); // Solo un resultado válido se muestra como éxito.
}

/** Valida la selección y los operandos antes de invocar los métodos. */
function calculo() {
    const entrada = document.getElementById("operacion").value; // El valor del input es texto.
    const operacion = Number(entrada); // Conversión única para elegir por número entero.
    if (entrada === "" || !Number.isInteger(operacion) || operacion < 1 || operacion > 7) {
        return mostrarResultado("El valor ingresado no es correcto (elige entre 1 y 7).", true);
    }

    if (operacion <= 5) { // Las opciones del 1 al 5 requieren dos operandos.
        const numero1 = pedirNumero("Primer número");
        if (numero1 === null) return mostrarResultado("¡Error! Primer número inválido o cancelado.", true);
        const numero2 = pedirNumero(operacion === 5 ? "Ingrese el exponente" : "Segundo número");
        if (numero2 === null) return mostrarResultado("¡Error! Segundo número inválido o cancelado.", true);

        if (operacion === 1) {
            mostrarCalculo(`${numero1} + ${numero2} = `, calculadora.sumar(numero1, numero2));
        } else if (operacion === 2) {
            mostrarCalculo(`${numero1} - ${numero2} = `, calculadora.restar(numero1, numero2));
        } else if (operacion === 3) {
            mostrarCalculo(`${numero1} × ${numero2} = `, calculadora.multiplicar(numero1, numero2));
        } else if (operacion === 4) {
            // En JavaScript dividir por cero no lanza una excepción: se comprueba explícitamente.
            if (numero2 === 0) return mostrarResultado("¡Error! No se puede dividir entre 0.", true);
            mostrarCalculo(`${numero1} ÷ ${numero2} = `, calculadora.dividir(numero1, numero2));
        } else {
            mostrarCalculo(`${numero1} ^ ${numero2} = `, calculadora.potencia(numero1, numero2));
        }
    } else if (operacion === 6) {
        const numero1 = pedirNumero("Número para calcular la raíz cuadrada");
        if (numero1 === null) return mostrarResultado("¡Error! Número inválido o cancelado.", true);
        // La raíz cuadrada de un número negativo no pertenece al conjunto de números reales.
        if (numero1 < 0) return mostrarResultado("¡Error! No existe raíz cuadrada real de un número negativo.", true);
        mostrarCalculo(`La raíz cuadrada de ${numero1} es `, calculadora.raizCuadrada(numero1));
    } else {
        const numero1 = pedirNumero("Número para calcular la raíz cúbica");
        if (numero1 === null) return mostrarResultado("¡Error! Número inválido o cancelado.", true);
        mostrarCalculo(`La raíz cúbica de ${numero1} es `, calculadora.raizCubica(numero1));
    }
}
