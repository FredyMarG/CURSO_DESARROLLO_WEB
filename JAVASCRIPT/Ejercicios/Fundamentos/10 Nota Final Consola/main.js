/**
 * SISTEMA DINÁMICO DE CALIFICACIONES
 * Calcula el estado de aprobación de materias basándose en asistencia, promedio y trabajos entregados.
 */

/** Contenedor principal donde se inyectarán las filas de materias */
const result = document.getElementById("resultado");

/** @type {Object.<string, {asistencias: number, promedio: number, trabajos: number}>} Estado global de calificaciones */
const materias = {
    fisica: {asistencias: 0, promedio: 0, trabajos: 0},
    matematica: {asistencias: 0, promedio: 0, trabajos: 0},
    logica: {asistencias: 0, promedio: 0, trabajos: 0},
    quimica: {asistencias: 0, promedio: 0, trabajos: 0},
    calculo: {asistencias: 0, promedio: 0, trabajos: 0},
    programacion: {asistencias: 0, promedio: 0, trabajos: 0},
    biologia: {asistencias: 0, promedio: 0, trabajos: 0},
    bd: {asistencias: 0, promedio: 0, trabajos: 0},
    algebra: {asistencias: 0, promedio: 0, trabajos: 0}
};

/**
 * Renderiza el estado actual de las materias en la consola del desarrollador.
 * Utiliza grupos y estilos CSS para facilitar la lectura.
 */
function renderConsola() {
    console.clear(); // Imprime salida en consola

    Object.entries(materias).forEach(([nombre, data]) => {

        console.group(`📘 ${nombre}`); // Imprime salida en consola

        // Evaluación de Asistencia
        console.log(
            data.asistencias >= 90 ? "%c✅ Asistencia OK" : "%c❌ Asistencia baja",
            `color:${data.asistencias >= 90 ? "green" : "red"}; margin-left: 20px; font-weight: bold;`
        );

        // Evaluación de Promedio
        console.log(
            data.promedio >= 7 ? "%c✅ Promedio OK" : "%c❌ Promedio bajo",
            `color:${data.promedio >= 7 ? "green" : "red"}; margin-left: 20px; font-weight: bold;`
        );

        // Evaluación de Trabajos
        console.log(
            data.trabajos >= 3 ? "%c✅ Trabajos OK" : "%c❌ Trabajos incompletos",
            `color:${data.trabajos >= 3 ? "green" : "red"}; margin-left: 20px; font-weight: bold;`
        );

        console.groupEnd(); // Imprime salida en consola
    });

    // Resumen tabular en consola
    console.table(materias); // Imprime salida en consola
}

/**
 * Inicialización de la interfaz dinámica.
 * Crea elementos de entrada para cada materia definida en el objeto global.
 */
Object.entries(materias).forEach(([nombre, data]) => {

    // Se crea un elemento div para representar la fila de cada materia, y se le asigna la clase "fila" para aplicar estilos específicos a esta sección de la interfaz.
    const fila = document.createElement("div");
    // Ejecuta esta operación dentro del flujo interactivo (fila.classList.add("fila");).
    fila.classList.add("fila");

    fila.innerHTML = `
        <span class="main-span">📘<span class="nombre">${nombre}</span></span>
        <input type="number" step="0.01" min="0" max="100" aria-label="Asistencia de ${nombre} (0 a 100)" placeholder="0–100">
        <input type="number" step="0.01" min="0" max="10" aria-label="Promedio de ${nombre} (0 a 10)" placeholder="0–10">
        <input type="number" step="1" min="0" max="4" aria-label="Trabajos de ${nombre} (0 a 4)" placeholder="0–4">
        <span class="estado"></span>
    `;

    // Prepara inputs con el valor derivado de fila.querySelectorAll("input").
    const inputs = fila.querySelectorAll("input");
    // Prepara estado con el valor derivado de fila.querySelector(".estado").
    const estado = fila.querySelector(".estado");

    /**
     * Limita la cantidad de decimales de un valor
     * @param {string|number} valor 
     * @param {number} maxDecimales 
     * @returns {number}
     */
    function limitarDecimales(valor, maxDecimales = 2) {
        // Entrega Number(parseFloat(valor || 0).toFixed(maxDec al invocador.
        return Number(parseFloat(valor || 0).toFixed(maxDecimales));
    }

    /**
     * Convierte un valor a entero (suelo)
     * @param {string|number} valor 
     * @returns {number}
     */
    function soloEnteros(valor) {
        // Entrega Math.floor(Number(valor || 0)) al invocador.
        return Math.floor(Number(valor || 0));
    }

    /**
     * Lee los inputs, valida datos y actualiza el estado global y la UI
     */
    function actualizar() {
        let asistencias = Math.max(0, Math.min(100, limitarDecimales(inputs[0].value, 2))); // Limita el porcentaje.
        let promedio = Math.max(0, Math.min(10, limitarDecimales(inputs[1].value, 2))); // Respeta la escala.
        let trabajos = Math.max(0, Math.min(4, soloEnteros(inputs[2].value))); // Respeta el número de trabajos.

        // Reflejar cambios de validación en la UI
        inputs[0].value = asistencias;
        inputs[1].value = promedio;
        inputs[2].value = trabajos;

        // Actualizar base de datos local
        data.asistencias = asistencias;
        data.promedio = promedio;
        data.trabajos = trabajos;

        // Distingue los campos que cumplen cada requisito.
        [asistencias >= 90, promedio >= 7, trabajos >= 3].forEach((cumple, i) => {
            inputs[i].classList.toggle("academy-field-pass", cumple);
            inputs[i].classList.toggle("academy-field-fail", !cumple);
        });
        // Evaluación de reglas de negocio para aprobación
        if (asistencias >= 90 && promedio >= 7 && trabajos >= 3) {
            estado.textContent = "✅ Aprobado"; // Actualiza contenido en el DOM
            estado.className = "estado aprobado";
            fila.className = "fila aprobado academy-feedback-success";
        } else {
            const motivos = []; // Identifica cada requisito incumplido.
            if (asistencias < 90) motivos.push("asistencia");
            if (promedio < 7) motivos.push("promedio");
            if (trabajos < 3) motivos.push("trabajos");
            estado.textContent = "❌ Reprobado: " + motivos.join(", "); // Comunica los motivos sin depender del color.
            estado.className = "estado reprobado";
            fila.className = "fila reprobado academy-feedback-error";
        }

        renderConsola();
    }

    inputs.forEach(inp => {
        // Escucha el evento "input" en inp para actualizar el estado y la vista ante la interacción.
        inp.addEventListener("input", actualizar);
    });

    // Sincronización inicial
    actualizar();

    result.appendChild(fila);
});