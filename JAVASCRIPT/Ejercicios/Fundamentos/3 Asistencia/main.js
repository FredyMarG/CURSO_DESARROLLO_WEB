/**
 * EJERCICIO: registro de asistencia por 30 días y tabla de resultados.
 */

// Obtiene la referencia DOM (sol) para leer o actualizar su estado en la interfaz.
let sol = document.getElementById("sol"),
    main_sol = document.getElementById("main_sol")

/**
 * Pide cantidad de alumnos, simula 30 días de asistencia y pinta aprobados/reprobados.
 */
function result() {
    // Declara la variable cantidad con su valor inicial para utilizarla en este bloque lógico.
    let cantidad = parseInt(prompt("¿Cuantos alumnos son?")),
        alumnosTotales = [],
        alumnos = document.getElementById("cantidad"),
        data = document.getElementById("data");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (isNaN(cantidad) || cantidad == undefined) {
        cantidad = 0;
    }
    alumnos.innerHTML = `El total de alumnos es ${cantidad}`; // Actualiza contenido en el DOM

    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (let i = 0; i < cantidad; i++) {
        alumnosTotales[i] = [prompt("Nombre del alumno " + (i + 1)), 0];
    }

    /** Registra una 'P' de presente y suma al contador del alumno en la posición `p` */
    const asistencia = (nombre, p) => {
        let presencia = prompt(`Asistencia del alumno ${nombre}`); //Almacena si es presente o ausente dependiendo el nombre del alumno
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (presencia == "p" || presencia == "P") {
            alumnosTotales[p][1]++; //estoy tomando la posicion del primer array [p] y estoy tomando la posicion 1[1] dentro del segundo array
        }
    };

    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (let i = 0; i < 30; i++) {
        // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
        for (alumno in alumnosTotales) {
            asistencia(alumnosTotales[alumno][0], alumno);
        }
    }

    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (alumno in alumnosTotales) {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (30 - alumnosTotales[alumno][1] >= 18) {
            data.innerHTML += `<tr style="color: red;">
            <td>${+alumno + 1}</td>
            <td>${alumnosTotales[alumno][0]/**nombre */}</td>
            <td>${alumnosTotales[alumno][1]/**cantidad de asistencias */}</td>
            <td>${30 - alumnosTotales[alumno][1] + " REPROBADO"/**cantidad de fallas */}</td>
        </tr>`;
        } else {
            data.innerHTML += `<tr>
            <td>${+alumno + 1}</td>
            <td>${alumnosTotales[alumno][0]}</td>
            <td>${alumnosTotales[alumno][1]}</td>
            <td>${30 - alumnosTotales[alumno][1]}</td>
        </tr>`;
        }        
    }
}

// Registra el manejador del evento "click" sobre sol para responder a la interacción sin bloquear el hilo.
sol.addEventListener("click", ()=>{
    main_sol.style.display = "block"
})