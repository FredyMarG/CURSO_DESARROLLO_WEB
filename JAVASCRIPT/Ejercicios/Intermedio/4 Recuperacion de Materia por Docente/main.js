/** Asigna semanas de recuperación a estudiantes de ejemplo. */
const panel = document.getElementById("solucion"); // Panel de solución.
const grid = document.querySelector(".grid-container"); // Lista de estudiantes.
const confirmar = document.getElementById("confirmar"); // Acción de confirmación.
const resultado = document.getElementById("resultado"); // Mensaje accesible.
// Declara la constante alumnos con su valor inicial para utilizarla en este bloque lógico.
const alumnos = [
    {nombre:"Juan Perez",email:"juan@example.com",materia:"Matemáticas"},
    {nombre:"Ana Gomez",email:"ana@example.com",materia:"Cálculo 2"},
    {nombre:"Facundo Lopez",email:"facundo@example.com",materia:"Física 1"}
]; // Datos ficticios para la práctica.
let confirmado = false; // Mantiene el estado al volver a abrir el panel.
// Función renderizar(sin parámetros): ejecuta esta operación dentro de main.js.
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
// Registra el manejador del evento "click" sobre confirmar para responder a la interacción sin bloquear el hilo.
confirmar.addEventListener("click",()=> {
    if (confirmado) return; // Evita una segunda confirmación.
    const selects = [...grid.querySelectorAll("select")]; // Recupera los controles.
    resultado.hidden = false; // Muestra la respuesta.
    if (selects.length !== alumnos.length || selects.some(s=>!s.value)) { // Verifica todas las selecciones.
        resultado.className = "resultado-msg error"; // Estado de error.
        resultado.textContent = "Selecciona una semana para cada alumno."; // Indica la corrección necesaria.
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return;
    }
    for (const [i,select] of selects.entries()) { // Guarda los datos validados.
        alumnos[i].semana = select.value; // Actualiza el estado en memoria.
        select.parentElement.textContent = select.value; // Reemplaza el control por la semana.
    }
    confirmado = true; // Marca el estado final.
    confirmar.hidden = true; // Impide cambios accidentales.
    resultado.className = "resultado-msg success"; // Estado positivo.
    resultado.textContent = "Semanas asignadas en esta sesión."; // No afirma persistencia en un servidor.
});
