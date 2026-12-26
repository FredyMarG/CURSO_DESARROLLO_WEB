/** Planificador de dos semanas: 8 horas diarias, bloques de hasta 4 horas. */
function crearPlan() {
    const plan = []; // Guarda los catorce días.
    for (let i = 0; i < 14; i++) { // Recorre ambas semanas.
        const estudio = i < 6 || i >= 10 ? 2 : 1; // Distribuye 24 horas de estudio.
        const practicos = i < 10 ? 2 : 1; // Distribuye 24 horas de práctica.
        const casa = i < 6 ? 0 : 1; // Distribuye 8 horas de tareas domésticas.
        plan.push({ estudio, practicos, trabajo: 4, casa }); // Cuatro horas de trabajo cada día.
    }
    return plan; // Entrega una planificación verificable.
}

const tareas = document.getElementById("container-work"); // Localiza el contenedor.
const diasSemana = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"]; // Nombres de los días.
const plan = crearPlan(); // Construye el horario.
let semana; // Referencia al contenedor de la semana actual.

plan.forEach((dia, i) => { // Recorre las actividades por día.
    if (i % 7 === 0) { // Abre una semana cada siete días.
        const detalle = document.createElement("details"); // Crea un bloque expandible.
        detalle.className = "week academy-plan-week"; // Aplica el componente común.
        detalle.open = i === 0; // Muestra la primera semana desde el inicio.
        const titulo = document.createElement("summary"); // Crea su encabezado accesible.
        titulo.textContent = "Semana " + (Math.floor(i / 7) + 1); // Numera la semana.
        semana = document.createElement("div"); // Crea la lista de días.
        semana.className = "dias academy-plan-grid"; // Declara el contenedor.
        detalle.append(titulo, semana); // Agrupa los elementos.
        tareas.appendChild(detalle); // Añade la semana al documento.
    }
    const tarjeta = document.createElement("div"); // Crea una tarjeta diaria.
    tarjeta.className = "dia academy-plan-day"; // Usa el estado semántico de planificación.
    const titulo = document.createElement("h4"); // Encabezado del día.
    titulo.textContent = diasSemana[i % 7] + " (día " + (i + 1) + ")"; // Identifica el día.
    tarjeta.appendChild(titulo); // Inserta el encabezado.
    console.groupCollapsed(titulo.textContent); // Agrupa la salida educativa en consola.
    for (const [actividad, horas] of Object.entries(dia)) { // Recorre las cuatro categorías.
        if (!horas) continue; // Omite actividades sin horas asignadas.
        const texto = actividad + ": " + horas + " h"; // Formatea la asignación.
        const linea = document.createElement("p"); // Crea una línea de texto.
        linea.textContent = texto; // Presenta el texto sin interpretar HTML.
        linea.className = "academy-plan-activity"; // Reutiliza el estilo de cada actividad.
        linea.dataset.activity = actividad; // Renderiza sin HTML dinámico.
        tarjeta.appendChild(linea); // Inserta la actividad.
        console.log(texto); // Muestra la misma información en consola.
    }
    const total = document.createElement("p"); // Crea el resumen de las cuatro categorías.
    total.className = "academy-plan-total"; // Aplica la identidad visual del total.
    total.textContent = "Total: " + Object.values(dia).reduce((suma, horas) => suma + horas, 0) + " h";
    tarjeta.appendChild(total); // Añade el total al final de la tarjeta.
    console.groupEnd(); // Cierra el grupo diario.
    semana.appendChild(tarjeta); // Añade el día a su semana.
});
console.table(plan); // Permite comprobar el reparto completo.
