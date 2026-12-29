/**
 * Asigna semanas de recuperación a estudiantes ficticios.
 * Depende de los controles, cuadrícula y región de estado de index.html;
 * no almacena datos fuera de la sesión ni hace peticiones a un servidor.
 */
const panel = document.getElementById("solucion"); // Panel de solución.
const grid = document.querySelector(".grid-container"); // Lista de estudiantes.
const confirmar = document.getElementById("confirmar"); // Acción de confirmación.
const resultado = document.getElementById("resultado"); // Mensaje accesible.
// Cada objeto reúne datos de un alumno; la propiedad semana se añade al confirmar.
const alumnos = [
    {nombre:"Juan Perez",email:"juan@example.com",materia:"Matemáticas"},
    {nombre:"Ana Gomez",email:"ana@example.com",materia:"Cálculo 2"},
    {nombre:"Facundo Lopez",email:"facundo@example.com",materia:"Física 1"}
]; // Datos ficticios para la práctica.
let confirmado = false; // Mantiene el estado al volver a abrir el panel.
// Crea cuatro celdas por alumno: nombre, correo, materia y selector de semana.
function renderizar() {
    if (grid.children.length) return; // Evita duplicar filas o perder selecciones.
    for (const alumno of alumnos) { // Recorre los registros.
        for (const campo of ["nombre","email","materia"]) { // Crea las tres columnas de datos.
            const celda = document.createElement("div"); // Contenedor de la celda.
            celda.className = campo; // Identifica el tipo de dato.
            celda.textContent = alumno[campo]; // Inserta texto seguro.
            grid.append(celda); // Agrega la celda.
        }
        const celda = document.createElement("div"); // Contenedor de selección.
        celda.className = "semana"; // Identifica la cuarta columna.
        const select = document.createElement("select"); // Control nativo.
        select.className = "semana-elegida"; // Permite recuperar las selecciones.
        select.setAttribute("aria-label","Semana para "+alumno.nombre); // Nombre accesible.
        for (const [value,label] of [["","Selecciona la semana"],["Semana 1","Semana 1"],["Semana 2","Semana 2"]]) { // Opciones permitidas.
            select.add(new Option(label,value)); // Añade cada opción.
        }
        celda.append(select); // Agrega el control a la celda.
        grid.append(celda); // Completa el registro.
    }
}
document.getElementById("aceptar").addEventListener("click",()=> {
    renderizar(); // Crea los registros una sola vez.
    panel.hidden = false; // Muestra la solución.
});
// Escucha el evento "click" en confirmar para actualizar el estado y la vista ante la interacción.
confirmar.addEventListener("click",()=> {
    if (confirmado) return; // Evita una segunda confirmación.
    const selects = [...grid.querySelectorAll("select")]; // Recupera los controles.
    resultado.hidden = false; // Muestra la respuesta.
    if (selects.length !== alumnos.length || selects.some(s=>!s.value)) { // Verifica todas las selecciones.
        resultado.className = "resultado-msg academy-feedback-result academy-feedback-error"; // Estado de error.
        resultado.textContent = "Selecciona una semana para cada alumno.";
        selects.forEach(s => { s.classList.toggle("academy-field-fail", !s.value); s.setAttribute("aria-invalid", String(!s.value)); });
        selects.find(s => !s.value)?.focus(); // Indica la corrección necesaria.
        // Sale de la función sin ejecutar acciones adicionales.
        return;
    }
    for (const [i,select] of selects.entries()) { // Guarda los datos validados.
        alumnos[i].semana = select.value; // Actualiza el estado en memoria.
        const celda = select.parentElement; // Conserva la cuarta celda para mostrar el resultado.
        celda.classList.add("academy-feedback-added"); // Diferencia visualmente la asignación confirmada.
        celda.textContent = select.value + " · Confirmada"; // Reemplaza el control por la semana.
    }
    confirmado = true; // Marca el estado final.
    confirmar.hidden = true; // Impide cambios accidentales.
    resultado.className = "resultado-msg academy-feedback-result academy-feedback-success"; // Estado positivo.
    resultado.textContent = "Semanas asignadas en esta sesión."; // No afirma persistencia en un servidor.
    // Al ocultar el botón activo, traslada el foco al resultado visible; tabindex="-1" evita añadir una parada Tab.
    resultado.focus();
});
