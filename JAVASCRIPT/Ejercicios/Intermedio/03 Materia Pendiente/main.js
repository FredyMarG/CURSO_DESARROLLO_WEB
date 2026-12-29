/**
 * Valida el formulario de inscripción de index.html y simula el envío.
 * Actualiza mensajes, foco y clases de feedback compartido; no contacta un servidor.
 */
const form = document.querySelector(".ask form"); // Captura el formulario.
const nombre = document.getElementById("nombre"); // Nombre completo.
const mail = document.getElementById("mail"); // Correo electrónico.
const materia = document.getElementById("materia"); // Materia adeudada.
const solucion = document.getElementById("solucion"); // Panel de respuesta.
const respuesta = document.getElementById("respuesta"); // Mensaje accesible.

// Valida todos los campos, actualiza indicaciones por campo y devuelve el primer error o una cadena vacía.
function validarCampos() {
    const valor = nombre.value.trim(); // Quita espacios exteriores antes de contar caracteres.
    const reglas = [ // Cada regla agrupa el control, el resultado booleano y su diagnóstico.
        // Regla didáctica: comienza por letra Unicode y admite marcas, espacios, guion, punto y apóstrofes; no prueba identidad.
        [nombre, valor.length >= 5 && valor.length <= 40 && /^\p{L}[\p{L}\p{M} .'’-]*$/u.test(valor), "Escribe un nombre válido de 5 a 40 caracteres."],
        // type=email aporta validity.valid incluso cuando novalidate evita el mensaje automático al enviar.
        [mail, !!mail.value.trim() && mail.validity.valid, "Escribe un correo electrónico válido."],
        // La asignatura se escribe como texto; solo se comprueba longitud, no pertenencia a un catálogo.
        [materia, materia.value.trim().length >= 4 && materia.value.trim().length <= 40, "La materia debe tener entre 4 y 40 caracteres."]
    ];
    for (const [campo, valido, mensaje] of reglas) { // Desestructura cada regla para aplicar el mismo feedback.
        campo.setAttribute("aria-invalid", String(!valido)); // Expone el estado del campo a tecnología de asistencia.
        campo.classList.toggle("academy-field-pass", valido); // Activa el estilo de campo válido solo si pasó.
        campo.classList.toggle("academy-field-fail", !valido); // Elimina o activa el estilo de error según la regla.
        document.getElementById(campo.id + "-error").textContent = valido ? "" : mensaje; // Actualiza el texto enlazado mediante aria-describedby.
    }
    const fallo = reglas.find(regla => !regla[1]); // Localiza el primer booleano falso en el orden del formulario.
    if (fallo) fallo[0].focus(); // Dirige al primer campo que debe corregirse.
    return fallo ? fallo[2] : ""; // Devuelve el diagnóstico o indica ausencia de errores.
}
// El evento submit cubre tanto el botón como la tecla Enter; un solo camino de validación.
form.addEventListener("submit", evento => {
    evento.preventDefault(); // Evita recargar o enviar datos a un servidor.
    const error = validarCampos(); // Evalúa los campos.
    respuesta.className = "resultado-msg academy-feedback-result " + (error ? "error academy-feedback-error" : "success academy-feedback-success"); // Estado de respuesta.
    respuesta.textContent = error || "Solicitud simulada correctamente para " + nombre.value.trim() + "."; // Inserta texto sin interpretar HTML.
    solucion.hidden = false; // Muestra la respuesta.
});
