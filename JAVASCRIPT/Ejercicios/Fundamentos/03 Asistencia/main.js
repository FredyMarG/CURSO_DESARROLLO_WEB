/**
 * EJERCICIO: registro de asistencia por 30 días y evaluación del límite del 10 % de ausencias.
 */

const TOTAL_DIAS = 30;
const MAX_AUSENCIAS_PERMITIDAS = TOTAL_DIAS * 0.1; // 10 % de 30 jornadas = 3 ausencias máximas.

/**
 * Evalúa si un alumno aprueba o reprueba según sus asistencias en un periodo de 30 jornadas.
 * @param {number} asistencias - Total de días presentes registrados.
 * @param {number} [totalDias=30] - Total de jornadas del periodo.
 * @returns {{ asistencias: number, ausencias: number, reprobado: boolean, estado: string }}
 */
function evaluarAsistencia(asistencias, totalDias = TOTAL_DIAS) {
    const presentes = Math.max(0, Math.min(totalDias, Number(asistencias) || 0));
    const ausencias = totalDias - presentes;
    const limiteAusencias = totalDias * 0.1;
    const reprobado = ausencias > limiteAusencias;
    return {
        asistencias: presentes,
        ausencias,
        reprobado,
        estado: reprobado ? `${ausencias} REPROBADO` : String(ausencias)
    };
}

let sol = typeof document !== "undefined" ? document.getElementById("sol") : null,
    main_sol = typeof document !== "undefined" ? document.getElementById("main_sol") : null;

/**
 * Pide cantidad de alumnos, simula 30 días de asistencia y renderiza aprobados/reprobados en la tabla.
 */
function result() {
    let cantidad = parseInt(prompt("¿Cuantos alumnos son?"), 10),
        alumnosTotales = [],
        alumnos = document.getElementById("cantidad"),
        data = document.getElementById("data");
    if (Number.isNaN(cantidad) || cantidad < 0) {
        cantidad = 0;
    }
    alumnos.textContent = `El total de alumnos es ${cantidad}`;
    data.textContent = "";

    for (let i = 0; i < cantidad; i++) {
        const nombre = prompt("Nombre del alumno " + (i + 1)) || `Alumno ${i + 1}`;
        alumnosTotales[i] = [nombre, 0];
    }

    /** Registra una 'P' de presente y suma al contador del alumno en la posición `p`. */
    const asistencia = (nombre, p) => {
        let presencia = prompt(`Asistencia del alumno ${nombre} (P para presente)`);
        if (presencia === "p" || presencia === "P") {
            alumnosTotales[p][1]++;
        }
    };

    for (let i = 0; i < TOTAL_DIAS; i++) {
        for (let alumno = 0; alumno < alumnosTotales.length; alumno++) {
            asistencia(alumnosTotales[alumno][0], alumno);
        }
    }

    for (let alumno = 0; alumno < alumnosTotales.length; alumno++) {
        const resumen = evaluarAsistencia(alumnosTotales[alumno][1], TOTAL_DIAS);
        const fila = document.createElement("tr");
        fila.classList.add(resumen.reprobado ? "academy-feedback-error" : "academy-feedback-success"); // Diferencia el estado sin estilos directos.

        const colIdx = document.createElement("td");
        colIdx.textContent = String(alumno + 1);
        const colNombre = document.createElement("td");
        colNombre.textContent = alumnosTotales[alumno][0];
        const colPres = document.createElement("td");
        colPres.textContent = String(resumen.asistencias);
        const colEstado = document.createElement("td");
        colEstado.textContent = resumen.ausencias + (resumen.reprobado ? " · REPROBADO" : " · APROBADO");

        fila.append(colIdx, colNombre, colPres, colEstado);
        data.appendChild(fila);
    }
}

if (sol) {
    sol.addEventListener("click", () => {
        if (main_sol) main_sol.style.display = "block";
    });
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { evaluarAsistencia, TOTAL_DIAS, MAX_AUSENCIAS_PERMITIDAS };
}