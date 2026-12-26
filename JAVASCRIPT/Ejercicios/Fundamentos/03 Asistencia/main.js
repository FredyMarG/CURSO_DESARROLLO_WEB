/**
 * EJERCICIO: registra presentes y ausentes durante 30 jornadas y aplica el límite del 10 %.
 * La regla de dominio no depende del DOM; result recoge datos con prompt y publica solo un registro completo.
 */
const TOTAL_DIAS = 30;
const MAX_AUSENCIAS_PERMITIDAS = TOTAL_DIAS * 0.1; // 3 faltas en el periodo de ejemplo.
const MAX_ALUMNOS_DEMO = 10; // Limita únicamente esta demostración de diálogos consecutivos.

/**
 * Evalúa una cantidad entera de presentes en un periodo de jornadas enteras y positivas.
 * @param {number} asistencias - Jornadas en que el alumno estuvo presente.
 * @param {number} [totalDias=30] - Total de jornadas del periodo.
 * @returns {{ asistencias: number, ausencias: number, reprobado: boolean, estado: string }}
 * @throws {RangeError} Si las cantidades no representan un periodo válido.
 */
function evaluarAsistencia(asistencias, totalDias = TOTAL_DIAS) {
    // La regla opera sobre cantidades reales; no inventa asistencias al corregir entradas inválidas.
    if (!Number.isSafeInteger(totalDias) || totalDias <= 0 ||
        !Number.isSafeInteger(asistencias) || asistencias < 0 || asistencias > totalDias) {
        throw new RangeError("Las asistencias deben ser jornadas enteras entre 0 y el total positivo.");
    }
    const ausencias = totalDias - asistencias; // Días que faltan para completar el periodo.
    const limiteAusencias = totalDias * 0.1; // Se reprueba solo al superar el 10 %.
    const reprobado = ausencias > limiteAusencias;
    return {
        asistencias,
        ausencias,
        reprobado,
        estado: reprobado ? `${ausencias} REPROBADO` : String(ausencias)
    };
}

/**
 * Captura P/A de forma explícita y devuelve una tabla completa.
 * Si el alumno cancela o introduce un dato inválido, conserva el resultado anterior.
 */
function result() {
    const estado = document.getElementById("estado-asistencia"); // Región viva fuera de la tabla.
    const entrada = prompt("¿Cuántos alumnos son? (0 a 10 en esta demostración)");
    if (entrada === null) {
        estado.textContent = "Registro cancelado. Se conserva el resultado anterior.";
        return;
    }
    const cantidad = Number(entrada); // No trunca decimales ni interpreta prefijos parciales.
    if (entrada.trim() === "" || !Number.isInteger(cantidad) || cantidad < 0 || cantidad > MAX_ALUMNOS_DEMO) {
        estado.textContent = "Introduce una cantidad entera entre 0 y 10.";
        return;
    }
    const alumnosTotales = []; // Cada par guarda nombre y contador de presentes.
    for (let i = 0; i < cantidad; i++) {
        const nombre = prompt("Nombre del alumno " + (i + 1));
        if (nombre === null) {
            estado.textContent = "Registro cancelado. Se conserva el resultado anterior.";
            return;
        }
        alumnosTotales.push([nombre.trim() || `Alumno ${i + 1}`, 0]); // Nombre vacío usa una etiqueta de ejemplo.
    }
    // El bucle exterior representa cada jornada; el interior visita a cada alumno.
    for (let dia = 1; dia <= TOTAL_DIAS; dia++) {
        for (let alumno = 0; alumno < alumnosTotales.length; alumno++) {
            const presencia = prompt(`Día ${dia}: ${alumnosTotales[alumno][0]} (P presente, A ausente)`);
            if (presencia === null) {
                estado.textContent = "Registro cancelado. Se conserva el resultado anterior.";
                return;
            }
            const marca = presencia.trim().toUpperCase(); // P/p y A/a se interpretan de igual manera.
            if (marca !== "P" && marca !== "A") {
                estado.textContent = "Marca inválida: utiliza P o A. Se conserva el resultado anterior.";
                return; // Una tecla accidental no equivale a una falta.
            }
            if (marca === "P") alumnosTotales[alumno][1]++; // Solo P aumenta los presentes; A queda implícita.
        }
    }
    // Prepara filas con texto plano; ningún nombre escrito se interpreta como HTML.
    const filas = document.createDocumentFragment();
    for (let alumno = 0; alumno < alumnosTotales.length; alumno++) {
        const resumen = evaluarAsistencia(alumnosTotales[alumno][1], TOTAL_DIAS);
        const fila = document.createElement("tr");
        fila.classList.add(resumen.reprobado ? "academy-feedback-error" : "academy-feedback-success");
        const valores = [alumno + 1, alumnosTotales[alumno][0], resumen.asistencias,
            resumen.ausencias + (resumen.reprobado ? " · REPROBADO" : " · APROBADO")];
        for (const valor of valores) {
            const celda = document.createElement("td"); // Cada valor corresponde a una columna.
            celda.textContent = String(valor);
            fila.append(celda);
        }
        filas.append(fila);
    }
    // Publica solo después de recoger las 30 jornadas para todos los alumnos.
    document.getElementById("cantidad").textContent = `El total de alumnos es ${cantidad}`;
    document.getElementById("data").replaceChildren(filas);
    document.getElementById("main_sol").style.display = "block";
    estado.textContent = `Registro completo: ${cantidad} alumnos, ${TOTAL_DIAS} jornadas.`;
}

// Exportación para comprobar la regla de dominio sin navegador ni diálogos.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { evaluarAsistencia, TOTAL_DIAS, MAX_AUSENCIAS_PERMITIDAS };
}
