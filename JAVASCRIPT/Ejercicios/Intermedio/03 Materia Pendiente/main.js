/** Valida un formulario de inscripción y simula el envío sin servidor. */
const form = document.querySelector(".ask form"); // Captura el formulario.
const nombre = document.getElementById("nombre"); // Nombre completo.
const mail = document.getElementById("mail"); // Correo electrónico.
const materia = document.getElementById("materia"); // Materia adeudada.
const solucion = document.getElementById("solucion"); // Panel de respuesta.
const respuesta = document.getElementById("respuesta"); // Mensaje accesible.

// Función validarCampos (sin parámetros): encapsula esta lógica de 3 Materia Pendiente.
function validarCampos() {
    const valor = nombre.value.trim();
    const reglas = [
        [nombre, valor.length >= 5 && valor.length <= 40 && /^\p{L}[\p{L}\p{M} .'’-]*$/u.test(valor), "Escribe un nombre válido de 5 a 40 caracteres."],
        [mail, !!mail.value.trim() && mail.validity.valid, "Escribe un correo electrónico válido."],
        [materia, materia.value.trim().length >= 4 && materia.value.trim().length <= 40, "La materia debe tener entre 4 y 40 caracteres."]
    ];
    for (const [campo, valido, mensaje] of reglas) {
        campo.setAttribute("aria-invalid", String(!valido));
        campo.classList.toggle("academy-field-pass", valido);
        campo.classList.toggle("academy-field-fail", !valido);
        document.getElementById(campo.id + "-error").textContent = valido ? "" : mensaje;
    }
    const fallo = reglas.find(regla => !regla[1]);
    if (fallo) fallo[0].focus(); // Dirige al primer campo que debe corregirse.
    return fallo ? fallo[2] : "";
}
// Escucha el evento "submit" en form para actualizar el estado y la vista ante la interacción.
form.addEventListener("submit", evento => {
    evento.preventDefault(); // Evita recargar o enviar datos a un servidor.
    const error = validarCampos(); // Evalúa los campos.
    respuesta.className = "resultado-msg academy-feedback-result " + (error ? "error academy-feedback-error" : "success academy-feedback-success"); // Estado de respuesta.
    respuesta.textContent = error || "Solicitud simulada correctamente para " + nombre.value.trim() + "."; // Inserta texto sin interpretar HTML.
    solucion.hidden = false; // Muestra la respuesta.
});
