/**
 * @file main.js
 * @description Lógica de negocio para la gestión de promedios académicos.
 * Incluye validación de entradas, cálculos matemáticos, manejo de errores 
 * y manipulación dinámica del DOM para feedback visual.
 * @author Gemini Code Assist
 */

// --- Referencias a elementos del DOM ---
const sendButton = document.getElementById("guardar");
// Obtiene la referencia DOM (modal) para leer o actualizar su estado en la interfaz.
const modal = document.querySelector(".modal-bg");
// Obtiene la referencia DOM (btnAceptar) para leer o actualizar su estado en la interfaz.
const btnAceptar = document.getElementById("aceptar");
// Obtiene la referencia DOM (solucionSection) para leer o actualizar su estado en la interfaz.
const solucionSection = document.getElementById("solucion");

// --- Variables de estado global (Simulación de datos de servidor) ---
// Generamos dos notas aleatorias entre 1 y 10 para simular historial previo
const nota1 = Math.floor(Math.random() * 10) + 1;
// Calcula el valor numérico nota2 a partir de Math.floor(Math.random() * 10) + 1.
const nota2 = Math.floor(Math.random() * 10) + 1;

/**
 * Evento para confirmar la lectura del resultado.
 * Muestra la sección de "solución" final en el documento.
 */
btnAceptar.addEventListener("click", () => {
    solucionSection.hidden = false;
});

/**
 * Evento principal de ejecución.
 * Se dispara al intentar guardar la tercera nota. 
 * Implementa un bloque try-catch para gestionar errores de validación.
 */
const notaForm = document.querySelector(".nota-form");
// Evalúa la condición (notaForm) para decidir la rama de ejecución.
if (notaForm) {
    // Registra el manejador del evento "submit" sobre notaForm para responder a la interacción sin bloquear el hilo.
    notaForm.addEventListener("submit", (e) => {
        e.preventDefault();
        sendButton.click();
    });
}

// Registra el manejador del evento "click" sobre sendButton para responder a la interacción sin bloquear el hilo.
sendButton.addEventListener("click", () => {
    let resultado, mensaje;
    // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en 5 Promedio de Notas Corrección.
    try {
        // 1. Sanitización: Convertimos la entrada a número decimal válido
        const raw = document.getElementById("nota").value.trim();
        // Asigna a prevRes el resultado de Number(raw) para su uso en 5 Promedio de Notas Corrección.
        const prevRes = Number(raw);
        
        // 2. Validación de datos: Comprobamos que sea número en el rango [0, 10]
        if (raw === "" || Number.isNaN(prevRes) || prevRes < 0 || prevRes > 10) {
            // Propaga el error (new Error("La nota debe ser un número entre 0) para que lo capture el bloque try/catch superior.
            throw new Error("La nota debe ser un número entre 0 y 10");
        }

        // 3. Procesamiento: Cálculo del promedio aritmético simple
        const promedio = (nota1 + nota2 + prevRes) / 3;
        
        // 4. Lógica de Negocio: Obtenemos el mensaje cualitativo y el estado de aprobación
        mensaje = definirMensaje(promedio);
        resultado = verificarNota(nota1, nota2, prevRes);
        
        // 5. Interfaz: Actualizamos y mostramos el modal con los resultados
        abrirModal(resultado, mensaje, prevRes, promedio);

    } catch (error) {
        // Manejo de excepciones: Captura errores de validación y los muestra al usuario
        resultado = "Error";
        mensaje = error.message;
        abrirModal(resultado, mensaje, null, null);
    }
});

/**
 * Mapea un promedio numérico a una descripción textual (Mensaje cualitativo).
 * @param {number} pr - El promedio calculado del alumno.
 * @returns {string} Mensaje descriptivo correspondiente a la nota.
 * @note Se usa Math.round() para normalizar el valor y poder compararlo en el switch.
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
    // Retorna resultado como salida de la función actual.
    return resultado;
};

/**
 * Realiza el cálculo del promedio y verifica el estado de aprobación.
 * @param {number} nota1 - Primera nota aleatoria.
 * @param {number} nota2 - Segunda nota aleatoria.
 * @param {number} prevRes - Nota ingresada por el usuario.
 * @returns {string} "Aprobado" o "Desaprobado".
 */
const verificarNota = (nota1, nota2, prevRes) => {
    // Asigna a promedio el resultado de (nota1 + nota2 + prevRes) / 3 para su uso en 5 Promedio de Notas Corrección.
    const promedio = (nota1 + nota2 + prevRes) / 3;
    
    // Registro en consola para facilitar el rastreo (Debugging)
    console.log(`Cálculo: (${nota1} + ${nota2} + ${prevRes}) / 3 = ${promedio.toFixed(2)}`);
    
    // Evalúa la condición (promedio >= 7) para decidir la rama de ejecución.
    if (promedio >= 7) {
        // Retorna "Aprobado" como salida de la función actual.
        return "Aprobado";
    } else {
        // Retorna "Desaprobado" como salida de la función actual.
        return "Desaprobado";
    }
};

/**
 * Orquestador de la visualización del Modal.
 * @param {string} res - Estado final (Aprobado, Desaprobado o Error).
 * @param {string} msg - Mensaje cualitativo.
 * @param {number} prevRes - La nota capturada del input.
 * @param {number} promedio - El promedio resultante.
 */
const abrirModal = (res, msg, prevRes, promedio) => {
    // Actualización de texto en la vista
    document.querySelector(".primera").textContent = `Nota 1: ${nota1}`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.querySelector(".segunda").textContent = `Nota 2: ${nota2}`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.querySelector(".tercera").textContent = prevRes === null ? "" : `Nota 3: ${prevRes}`;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.querySelector(".promedio").textContent = promedio === null ? "" : `Promedio: ${promedio.toFixed(2)}`;
    
    // Obtiene la referencia DOM (resElement) para leer o actualizar su estado en la interfaz.
    const resElement = document.querySelector(".resultado");
    // Obtiene la referencia DOM (msgElement) para leer o actualizar su estado en la interfaz.
    const msgElement = document.querySelector(".mensaje");

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    resElement.textContent = res;
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    msgElement.textContent = msg;

    // Gestión de estilos visuales según el resultado
    if (res === "Aprobado") {
        // Ejecuta la instrucción (document.querySelector(".resultado").classList.add("succ…) manteniendo el flujo del módulo.
        document.querySelector(".resultado").classList.add("success-res");
        // Ejecuta la instrucción (document.querySelector(".mensaje").classList.add("succes…) manteniendo el flujo del módulo.
        document.querySelector(".mensaje").classList.add("success-res");
        // Ejecuta la instrucción (document.querySelector(".resultado").classList.remove("e…) manteniendo el flujo del módulo.
        document.querySelector(".resultado").classList.remove("error-res");
        // Ejecuta la instrucción (document.querySelector(".mensaje").classList.remove("err…) manteniendo el flujo del módulo.
        document.querySelector(".mensaje").classList.remove("error-res");
    }

    // Comprueba la igualdad estricta (res === "Desaprobado" || res === "Error") evitando coerciones implícitas.
    if (res === "Desaprobado" || res === "Error") {
        // Ejecuta la instrucción (document.querySelector(".resultado").classList.add("erro…) manteniendo el flujo del módulo.
        document.querySelector(".resultado").classList.add("error-res");
        // Ejecuta la instrucción (document.querySelector(".mensaje").classList.add("error-…) manteniendo el flujo del módulo.
        document.querySelector(".mensaje").classList.add("error-res");
        // Ejecuta la instrucción (document.querySelector(".resultado").classList.remove("s…) manteniendo el flujo del módulo.
        document.querySelector(".resultado").classList.remove("success-res");
        // Ejecuta la instrucción (document.querySelector(".mensaje").classList.remove("suc…) manteniendo el flujo del módulo.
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
    // Comprueba la igualdad estricta (e.target === modal || e.target.classList.contain) evitando coerciones implícitas.
    if (e.target === modal || e.target.classList.contains("modal__close-button")) {
        modal.close();
    }
});