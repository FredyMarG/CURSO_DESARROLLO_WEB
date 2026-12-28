/**
 * SISTEMA DINÁMICO DE CALIFICACIONES
 * Responsabilidad: leer las tres notas de cada materia, validar sus escalas,
 * decidir la aprobación y mostrar los criterios en la interfaz y en consola.
 * Dependencias: contenedor #resultado de index.html y feedback de academy.css.
 */

// Contenedor donde se crean las nueve filas una única vez.
const result = document.getElementById("resultado");

// Cada regla reúne la clave del objeto, el nombre y los límites de un criterio.
const reglas = [
    {clave: "asistencias", nombre: "asistencia", minimo: 90, maximo: 100, decimales: 2},
    {clave: "promedio", nombre: "promedio", minimo: 7, maximo: 10, decimales: 2},
    {clave: "trabajos", nombre: "trabajos", minimo: 3, maximo: 4, decimales: 0}
];

// null representa una entrada pendiente, no una calificación de cero.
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
 * Normaliza un número finito según la escala de su criterio.
 * @param {number} valor número leído del control nativo
 * @param {Object} regla límite máximo y cantidad de decimales
 * @returns {number} valor entre cero y el máximo de la escala
 */
function normalizar(valor, regla) {
    // Los trabajos son unidades completas: 3.8 representa 3 trabajos.
    const ajustado = regla.decimales === 0
        ? Math.floor(valor)
        : Number(valor.toFixed(regla.decimales));
    // Math.min/max evita valores por debajo de cero o por encima de la escala.
    return Math.max(0, Math.min(regla.maximo, ajustado));
}

/**
 * Lee un campo sin modificar la entrada que todavía se está escribiendo.
 * @param {HTMLInputElement} input control de tipo number
 * @param {Object} regla criterio asociado
 * @returns {{valor: number|null, necesitaAjuste: boolean}}
 */
function leerCampo(input, regla) {
    // El navegador puede mantener una representación incompleta (por ejemplo, "-").
    const numero = input.valueAsNumber;
    // No convertir una cadena vacía en cero ni evaluar un número no finito.
    if (input.validity.badInput || !Number.isFinite(numero)) {
        return {valor: null, necesitaAjuste: input.validity.badInput};
    }
    // Un número fuera de escala o precisión se confirma al abandonar el campo.
    const ajustado = normalizar(numero, regla);
    return {valor: numero === ajustado ? ajustado : null, necesitaAjuste: numero !== ajustado};
}

/**
 * Clasifica cada criterio en función del estado aceptado de la materia.
 * @param {Object} data objeto con las tres calificaciones
 * @returns {Object} listas de criterios pendientes e incumplidos
 */
function evaluar(data) {
    const pendientes = []; // Entradas no confirmadas o todavía vacías.
    const motivos = []; // Entradas aceptadas que no alcanzan su mínimo.
    // Recorre las reglas y consulta la misma clave en el objeto de la materia.
    for (const regla of reglas) {
        const valor = data[regla.clave];
        if (valor === null) pendientes.push(regla.nombre);
        else if (valor < regla.minimo) motivos.push(regla.nombre);
    }
    return {pendientes, motivos};
}

/** Presenta los mismos datos y criterios en la consola del navegador. */
function renderConsola() {
    console.clear(); // Limpia la salida anterior para mostrar el estado actual.
    // Object.entries permite recorrer nombre y objeto de notas conjuntamente.
    Object.entries(materias).forEach(([nombre, data]) => {
        console.group(`📘 ${nombre}`); // Agrupa los mensajes de una materia.
        for (const regla of reglas) {
            const valor = data[regla.clave];
            // Cada resultado tiene texto propio: el color es solo refuerzo visual.
            const estado = valor === null ? "Pendiente" : valor >= regla.minimo ? "OK" : "Insuficiente";
            const color = valor === null ? "inherit" : valor >= regla.minimo ? "green" : "red";
            // %c aplica el estilo suministrado como segundo argumento de console.log.
            console.log(`%c${regla.nombre}: ${estado}`, `color:${color}; margin-left: 20px; font-weight: bold;`);
        }
        console.groupEnd(); // Cierra el grupo antes de pasar a otra materia.
    });
    console.table(materias); // Resume los datos; las entradas pendientes aparecen como null.
}

// Crea una fila por materia, sin reconstruir la interfaz en cada pulsación.
Object.entries(materias).forEach(([nombre, data]) => {
    const fila = document.createElement("div");
    fila.classList.add("fila"); // Reutiliza la presentación compartida de academy.css.
    // Los nombres son claves fijas del objeto anterior, no texto introducido por el usuario.
    fila.innerHTML = `
        <span class="main-span">📘<span class="nombre">${nombre}</span></span>
        <input type="number" step="0.01" min="0" max="100" aria-label="Asistencia de ${nombre} (0 a 100)" placeholder="0–100">
        <input type="number" step="0.01" min="0" max="10" aria-label="Promedio de ${nombre} (0 a 10)" placeholder="0–10">
        <input type="number" step="1" min="0" max="4" aria-label="Trabajos de ${nombre} (0 a 4)" placeholder="0–4">
        <span class="estado" role="status" aria-atomic="true"></span>
    `;
    const inputs = fila.querySelectorAll("input"); // Conserva el orden de las tres reglas.
    const estado = fila.querySelector(".estado"); // Texto de aprobación, motivos o datos pendientes.

    /** Recalcula únicamente esta materia; nunca escribe en sus inputs. */
    function actualizar() {
        inputs.forEach((input, i) => {
            const regla = reglas[i]; // Relaciona el control con su criterio.
            const lectura = leerCampo(input, regla);
            data[regla.clave] = lectura.valor; // Actualiza el estado en memoria, no una base de datos.
            // Las clases reflejan solo una calificación aceptada, no una edición incompleta.
            input.classList.toggle("academy-field-pass", lectura.valor !== null && lectura.valor >= regla.minimo);
            input.classList.toggle("academy-field-fail", lectura.valor !== null && lectura.valor < regla.minimo);
            if (lectura.necesitaAjuste) input.setAttribute("aria-invalid", "true");
            else input.removeAttribute("aria-invalid");
        });
        const {pendientes, motivos} = evaluar(data); // Reutiliza una sola definición de los criterios.
        let mensaje;
        if (pendientes.length) {
            // Una fila incompleta no puede aprobarse ni reprobarse definitivamente.
            mensaje = "Pendiente: " + pendientes.join(", ");
            estado.className = "estado";
            fila.className = "fila";
        } else if (motivos.length === 0) {
            mensaje = "✅ Aprobado";
            estado.className = "estado aprobado";
            fila.className = "fila aprobado academy-feedback-success";
        } else {
            mensaje = "❌ Reprobado: " + motivos.join(", ");
            estado.className = "estado reprobado";
            fila.className = "fila reprobado academy-feedback-error";
        }
        // Evita volver a anunciar el mismo mensaje de estado en cada pulsación.
        if (estado.textContent !== mensaje) estado.textContent = mensaje;
    }

    // Inicializa los campos en cero como en la demostración original.
    inputs.forEach((input, i) => {
        const regla = reglas[i];
        input.value = data[regla.clave];
        // input permite vaciar un campo y escribir decimales sin sobrescribir la edición.
        input.addEventListener("input", () => {
            actualizar();
            renderConsola();
        });
        // Al perder el foco se normaliza solo el campo que termina de editarse.
        input.addEventListener("blur", () => {
            const numero = input.valueAsNumber;
            if (!input.validity.badInput && Number.isFinite(numero)) {
                input.value = normalizar(numero, regla);
            }
            // Si está vacío o incompleto se mantiene pendiente, nunca se sustituye por cero.
            actualizar();
            renderConsola();
        });
    });
    actualizar(); // Calcula el estado inicial de esta fila antes de mostrarla.
    result.appendChild(fila); // Inserta los controles una sola vez y conserva los eventos.
});
renderConsola(); // Muestra el resumen inicial cuando las nueve filas existen.
