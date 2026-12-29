/**
 * SISTEMA DE INSCRIPCIÓN DE MATERIAS
 * Este script gestiona la lógica de negocio para inscribir alumnos en diferentes materias,
 * controlando el cupo máximo, evitando duplicados y actualizando el DOM en tiempo real.
 */

// 1. REFERENCIAS AL DOM
// Capturamos los elementos necesarios para interactuar con la interfaz de usuario.
let nombre = document.getElementById("nombre"),         // Campo de texto para el nombre del alumno.
    mat = document.getElementById("materia"),           // Menú desplegable para seleccionar la materia.
    sol = document.getElementById("main-sol"),         // Contenedor que envuelve la sección de resultados.
    resultado = document.getElementById("resultado"),   // Elemento para mostrar mensajes de estado (éxito/error/aviso).
    form = document.getElementById("inscripcion-form"), // El formulario que dispara el evento de envío.
    before = document.getElementById("before"),         // Área para mostrar el estado de la materia ANTES de la acción.
    after = document.getElementById("after");           // Área para mostrar el estado de la materia DESPUÉS de la acción.


// 2. ESTADO LOCAL EN MEMORIA
// Cada arreglo guarda al profesor en el índice 0 y después a los estudiantes.
// Se conserva entre envíos, pero se reinicia al recargar la página; no es una base de datos.
const materias = {
    matematicas: ['Carlos', 'Juan', 'Pedro', 'Maria', 'Luisa', 'Andres', 'Sofia', 'Diego', 'Camila'],
    fisica: ['Laura', 'Pedro', 'Andres', 'Juan', 'Valentina', 'Sofia', 'Mateo', 'Camila', 'Daniel'],
    quimica: ['Andres', 'Maria', 'Juan', 'Santiago', 'Camila', 'Valentina', 'Diego', 'Luisa', 'Mateo'],
    programacion: ['Diego', 'Carlos', 'Juan', 'Sofia', 'Mateo', 'Andres', 'Camila', 'Pedro', 'Valentina'],
    bases_datos: ['Sofia', 'Maria', 'Pedro', 'Juan', 'Luisa', 'Daniel', 'Andres', 'Mateo', 'Camila'],
    logica: ['Mateo', 'Juan', 'Pedro', 'Sofia', 'Camila', 'Andres', 'Valentina', 'Maria', 'Daniel'],
    estadistica: ['Valentina', 'Santiago', 'Juan', 'Pedro', 'Camila', 'Sofia', 'Mateo', 'Luisa', 'Andres'],
    algebra: ['Daniel', 'Juan', 'Maria', 'Pedro', 'Sofia', 'Camila', 'Andres', 'Mateo', 'Luisa'],
    calculo: ['Santiago', 'Pedro', 'Juan', 'Valentina', 'Camila', 'Sofia', 'Mateo', 'Andres', 'Maria'],
    inteligencia_artificial: ['Camila', 'Juan', 'Pedro', 'Sofia', 'Mateo', 'Andres', 'Valentina', 'Maria', 'Diego'],
    redes: ['Juan', 'Pedro', 'Andres', 'Sofia', 'Camila', 'Mateo', 'Valentina', 'Daniel', 'Luisa'],
    sistemas_operativos: ['Pedro', 'Juan', 'Maria', 'Sofia', 'Camila', 'Mateo', 'Andres', 'Valentina', 'Diego']
}


// Representa una lista con nodos de texto; los nombres nunca se interpretan como HTML.
function mostrarLista(panel, titulo, alumnos, destacado = "") {
    const encabezado = document.createElement("p"); // Crea el título del estado.
    encabezado.textContent = titulo + " (" + alumnos.length + " alumnos):"; // Muestra el número de inscritos.
    const lista = document.createElement("ul"); // Crea una lista semántica.
    alumnos.forEach(alumno => { // Recorre la colección de estudiantes.
        const item = document.createElement("li"); // Crea un elemento por estudiante.
        item.textContent = alumno; // Inserta el nombre como texto seguro.
        if (alumno === destacado) {
            const nuevo = panel === after; // Distingue una inscripción nueva de un duplicado.
            item.classList.add("alumno-destacado", nuevo ? "academy-feedback-added" : "academy-feedback-existing");
            const etiqueta = document.createElement("span"); // El estado también se comunica sin depender del color.
            etiqueta.className = "academy-feedback-label";
            etiqueta.textContent = nuevo ? "Nuevo inscrito" : "Ya inscrito";
            item.appendChild(etiqueta);
        }
        lista.appendChild(item); // Añade la fila a la lista.
    });
    panel.replaceChildren(encabezado, lista); // Sustituye el estado anterior sin concatenar HTML.
    panel.style.display = "block"; // Hace visible el panel actualizado.
}

// Actualiza el mensaje de estado mediante texto seguro y una clase semántica.
function avisar(estado, mensaje) {
    resultado.className = "resultado " + estado; // Aplica un estado visual semántico.
    resultado.textContent = mensaje; // Muestra el mensaje de forma segura.
}

// Valida la entrada, conserva el estado previo y decide si se puede inscribir.
function solucion(e) {
    e.preventDefault(); // Evita la recarga del formulario.
    sol.style.display = "block"; // Presenta la respuesta.
    const alumno = nombre.value.trim(); // Lee el nombre sin espacios exteriores.
    const materia = mat.value; // Lee la clave seleccionada.
    before.replaceChildren(); // Limpia el panel inicial.
    after.replaceChildren(); // Limpia el resultado anterior.
    before.style.display = after.style.display = "none"; // Oculta ambos hasta tener datos.
    nombre.removeAttribute("aria-invalid"); // Reinicia los indicadores de la validación anterior.
    mat.removeAttribute("aria-invalid"); // Limpia también el indicador de la materia.
    const materiaValida = Object.hasOwn(materias, materia); // No acepta propiedades heredadas.
    if (!alumno) nombre.setAttribute("aria-invalid", "true"); // Identifica el nombre vacío para tecnología asistiva.
    if (!materiaValida) mat.setAttribute("aria-invalid", "true"); // Señala una materia inexistente o sin seleccionar.
    if (!alumno || !materiaValida) { // Basta un campo inválido para impedir la inscripción.
        const mensaje = !alumno && !materiaValida ? // Distingue dos errores simultáneos de uno aislado.
            "Escribe el nombre y selecciona una materia válida."
            : !alumno ? "Escribe el nombre del alumno." : "Selecciona una materia válida.";
        avisar("error", mensaje); // Identifica qué falta.
        (!alumno ? nombre : mat).focus(); // Devuelve el foco al primer campo por corregir.
        return; // No modifica ninguna lista si falta un dato.
    }
    const registro = materias[materia]; // El índice 0 contiene al profesor.
    const alumnos = registro.slice(1); // El cupo cuenta únicamente estudiantes.
    const etiqueta = mat.options[mat.selectedIndex].textContent.trim(); // Usa el nombre legible de la materia.
    const normalizar = valor => valor.trim().normalize("NFC").toLocaleLowerCase("es"); // Compara sin distinguir mayúsculas.
    const existente = alumnos.find(a => normalizar(a) === normalizar(alumno)); // Busca duplicados.
    mostrarLista(before, "Antes", alumnos, existente); // Conserva el estado previo.
    if (existente) { // Impide la segunda inscripción del mismo estudiante.
        avisar("warning", alumno + " ya está inscrito en " + etiqueta + ".");
        // Sale de la función sin ejecutar acciones adicionales.
        return;
    }
    if (alumnos.length >= 20) { // Comprueba el límite definido en el enunciado.
        avisar("error", "Cupo lleno en " + etiqueta + ".");
        // Sale de la función sin ejecutar acciones adicionales.
        return;
    }
    registro.push(alumno); // Conserva la inscripción en el registro original.
    alumnos.push(alumno); // Refleja el nuevo estudiante en la lista visible.
    mostrarLista(after, "Después", alumnos, alumno); // Presenta el estado posterior.
    avisar("success", alumno + " fue inscrito en " + etiqueta + "."); // Confirma la inscripción.
    form.reset(); // Deja listo el formulario para otro estudiante.
}

form.addEventListener("submit", solucion); // Conecta la interacción del usuario.
nombre.addEventListener("input", () => nombre.removeAttribute("aria-invalid")); // Retira el indicador mientras se corrige.
mat.addEventListener("change", () => mat.removeAttribute("aria-invalid")); // Permite volver a validar la selección.
