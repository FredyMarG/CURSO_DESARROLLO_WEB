/**
 * @file main.js
 * @description Lógica de negocio para la gestión de promedios académicos.
 * Incluye validación de entradas, cálculos matemáticos, manejo de errores
 * y manipulación del DOM de index.html (formulario y diálogo nativo). No usa servidor.
 * @author Gemini Code Assist
 */

// --- Referencias a elementos del DOM ---
const sendButton = document.getElementById("guardar");
// Referencia el nodo ".modal-bg" en modal para leer entradas o reflejar cambios en pantalla.
const modal = document.querySelector(".modal-bg");
// Referencia el nodo "aceptar" en btnAceptar para leer entradas o reflejar cambios en pantalla.
const btnAceptar = document.getElementById("aceptar");
// Referencia el nodo "solucion" en solucionSection para leer entradas o reflejar cambios en pantalla.
const solucionSection = document.getElementById("solucion");

// --- Variables de estado global (Simulación de datos de servidor) ---
// Generamos dos notas aleatorias entre 1 y 10 para simular historial previo
const nota1 = Math.floor(Math.random() * 10) + 1;
// Calcula nota2 aplicando operaciones numéricas nativas de Math.
const nota2 = Math.floor(Math.random() * 10) + 1;

/**
 * Abre la práctica y dirige el foco al campo donde se ingresa la tercera nota.
 */
btnAceptar.addEventListener("click", () => {
    solucionSection.hidden = false;
    document.getElementById("nota").focus(); // Hace accesible el formulario que acaba de revelarse.
});

/**
 * El dato recibido se valida antes del cálculo. La función pura admite 0 y decimales.
 * Las primeras dos notas son datos simulados; no se envían a un servidor.
 */
function calcularPromedio(n1, n2, raw) {
    if (typeof raw !== "string" || raw.trim() === "") throw new RangeError("La nota debe ser un número entre 0 y 10");
    const tercera = Number(raw);
    if (![n1, n2, tercera].every(n => Number.isFinite(n) && n >= 0 && n <= 10)) {
        throw new RangeError("La nota debe ser un número entre 0 y 10");
    }
    return { tercera, promedio: (n1 + n2 + tercera) / 3 };
}

const notaForm = document.querySelector(".nota-form");
const notaInput = document.getElementById("nota");
notaForm.addEventListener("submit", evento => {
    // Un mismo camino para el botón y Enter; novalidate permite mostrar nuestros diagnósticos.
    evento.preventDefault();
    let datos;
    try {
        datos = calcularPromedio(nota1, nota2, notaInput.value);
    } catch (error) {
        if (!(error instanceof RangeError)) throw error; // Conserva fallos inesperados para depuración.
        abrirModal("Error", error.message, null, null);
        return;
    }
    // La interfaz se actualiza después de una validación correcta, no dentro del catch de entrada.
    abrirModal(verificarNota(nota1, nota2, datos.tercera), definirMensaje(datos.promedio), datos.tercera, datos.promedio);
});

/**
 * Mapea un promedio numérico a una descripción textual (Mensaje cualitativo).
 * @param {number} pr - El promedio calculado del alumno.
 * @returns {string} Mensaje descriptivo correspondiente a la nota.
 * @note Math.round() selecciona la categoría cualitativa; no decide la aprobación.
 */
const definirMensaje = (pr) => {
    let resultado;
    // Evalúa (Math.round(pr)) para seleccionar el caso coincidente sin múltiples if/else anidados.
    switch (Math.round(pr)) {
        case 0:  resultado = "Sin logro suficiente"; break;
        case 1:  resultado = "Muy deficiente"; break;
        case 2:  resultado = "Necesita refuerzo"; break;
        case 3:  resultado = "Comprensión inicial"; break;
        case 4:  resultado = "Muy mal"; break;
        case 5:  resultado = "Mal"; break;
        case 6:  resultado = "Regular"; break;
        case 7:  resultado = "Bien"; break;
        case 8:  resultado = "Muy bien"; break;
        case 9:  resultado = "Sobresaliente"; break;
        case 10: resultado = "Excelente"; break;
        default: resultado = "Nota fuera de rango";
    }
    // Entrega resultado al invocador.
    return resultado;
};

/**
 * Presenta dos decimales. Si el redondeo coincide con el umbral de 7
 * pero el número calculado no, explicita el valor sin ese redondeo.
 * Así la vista no muestra un 7.00 aparentemente exacto con un veredicto contrario.
 * @param {number} promedio - Resultado numérico ya validado.
 * @returns {string} Texto que distingue presentación y decisión.
 */
function formatearPromedio(promedio) {
    const redondeado = promedio.toFixed(2); // Solo convierte a texto, no altera el número.
    if (redondeado === "7.00" && promedio !== 7) {
        // Cuando el formato oculta de qué lado del umbral estamos, muestra el valor calculado.
        return `${redondeado} (redondeado; sin redondear: ${promedio}, ${promedio < 7 ? "inferior" : "superior"} a 7)`;
    }
    return redondeado;
}

/**
 * Realiza el cálculo del promedio y verifica el estado de aprobación.
 * @param {number} nota1 - Primera nota aleatoria.
 * @param {number} nota2 - Segunda nota aleatoria.
 * @param {number} prevRes - Nota ingresada por el usuario.
 * @returns {string} "Aprobado" o "Desaprobado".
 */
const verificarNota = (nota1, nota2, prevRes) => {
    // Prepara promedio con el valor derivado de (nota1 + nota2 + prevRes) / 3.
    const promedio = (nota1 + nota2 + prevRes) / 3;
    
    // Registro en consola para facilitar el rastreo (Debugging)
    console.log(`Cálculo: (${nota1} + ${nota2} + ${prevRes}) / 3 = ${formatearPromedio(promedio)}`);
    
    // Bifurca la lógica cuando se cumple (promedio >= 7).
    if (promedio >= 7) {
        // Entrega "Aprobado" al invocador.
        return "Aprobado";
    } else {
        // Entrega "Desaprobado" al invocador.
        return "Desaprobado";
    }
};

/**
 * Orquestador de la visualización del Modal.
 * @param {string} res - Estado final (Aprobado, Desaprobado o Error).
 * @param {string} msg - Mensaje cualitativo.
 * @param {number|null} prevRes - La nota capturada del input, o null ante error.
 * @param {number|null} promedio - El promedio resultante, o null ante error.
 */
const abrirModal = (res, msg, prevRes, promedio) => {
    // Actualización de texto en la vista
    document.querySelector(".primera").textContent = `Nota 1: ${nota1}`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.querySelector(".segunda").textContent = `Nota 2: ${nota2}`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.querySelector(".tercera").textContent = prevRes === null ? "" : `Nota 3: ${prevRes}`;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.querySelector(".promedio").textContent = promedio === null ? "" : `Promedio: ${formatearPromedio(promedio)}`;
    
    // Referencia el nodo ".resultado" en resElement para leer entradas o reflejar cambios en pantalla.
    const resElement = document.querySelector(".resultado");
    // Referencia el nodo ".mensaje" en msgElement para leer entradas o reflejar cambios en pantalla.
    const msgElement = document.querySelector(".mensaje");

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    resElement.textContent = res;
    document.getElementById("nota").setAttribute("aria-invalid", String(res === "Error"));
    document.getElementById("nota").classList.toggle("academy-field-fail", res === "Error");
    document.getElementById("nota").classList.toggle("academy-field-pass", res !== "Error");
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    msgElement.textContent = msg;

    // Gestión de estilos visuales según el resultado
    if (res === "Aprobado") {
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".resultado").classLi).
        document.querySelector(".resultado").classList.add("success-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".mensaje").classList).
        document.querySelector(".mensaje").classList.add("success-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".resultado").classLi).
        document.querySelector(".resultado").classList.remove("error-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".mensaje").classList).
        document.querySelector(".mensaje").classList.remove("error-res");
    }

    // Compara valor y tipo sin coerción implícita (res === "Desaprobado" || res === "Error").
    if (res === "Desaprobado" || res === "Error") {
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".resultado").classLi).
        document.querySelector(".resultado").classList.add("error-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".mensaje").classList).
        document.querySelector(".mensaje").classList.add("error-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".resultado").classLi).
        document.querySelector(".resultado").classList.remove("success-res");
        // Ejecuta esta operación dentro del flujo interactivo (document.querySelector(".mensaje").classList).
        document.querySelector(".mensaje").classList.remove("success-res");
    }

    // Activa la visualización del modal
    if (!modal.open) modal.showModal(); // Diálogo nativo con gestión de foco.
};

/**
 * Listener de cierre de modal.
 * Implementa delegación de eventos para cerrar si se hace clic fuera del contenido 
 * o en el botón específico de cierre.
 */
modal.addEventListener("click", (e) => {
    // Compara valor y tipo sin coerción implícita (e.target === modal || e.target.classList.con).
    if (e.target === modal || e.target.classList.contains("modal__close-button")) {
        modal.close();
    }
});
// Al cerrar una entrada inválida vuelvo al campo; en una válida, al botón de envío.
modal.addEventListener("close", () => {
    if (notaInput.getAttribute("aria-invalid") === "true") notaInput.focus();
    else sendButton.focus();
});
