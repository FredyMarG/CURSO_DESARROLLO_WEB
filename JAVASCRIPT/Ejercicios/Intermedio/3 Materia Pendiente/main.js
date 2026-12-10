/** Valida un formulario de inscripción y simula el envío sin servidor. */
const form = document.querySelector(".ask form"); // Captura el formulario.
const nombre = document.getElementById("nombre"); // Nombre completo.
const mail = document.getElementById("mail"); // Correo electrónico.
const materia = document.getElementById("materia"); // Materia adeudada.
const solucion = document.getElementById("solucion"); // Panel de respuesta.
const respuesta = document.getElementById("respuesta"); // Mensaje accesible.

// Función validarCampos (sin parámetros): encapsula esta lógica de 3 Materia Pendiente.
function validarCampos() {
    const valor = nombre.value.trim(); // Elimina espacios exteriores.
    if (valor.length < 5 || valor.length > 40 || !/^\p{L}[\p{L}\p{M} .'’-]*$/u.test(valor)) return "Escribe un nombre válido de 5 a 40 caracteres."; // Valida formato, no identidad.
    if (!mail.value.trim() || !mail.validity.valid) return "Escribe un correo electrónico válido."; // Usa la validación nativa de email.
    if (materia.value.trim().length < 4 || materia.value.trim().length > 40) return "La materia debe tener entre 4 y 40 caracteres."; // Valida la materia.
    return ""; // Sin errores.
}
// Registra el manejador del evento "submit" sobre form para responder a la interacción sin bloquear el hilo.
form.addEventListener("submit", evento => {
    evento.preventDefault(); // Evita recargar o enviar datos a un servidor.
    const error = validarCampos(); // Evalúa los campos.
    respuesta.className = "resultado-msg " + (error ? "error" : "success"); // Estado de respuesta.
    respuesta.textContent = error || "Solicitud simulada correctamente para " + nombre.value.trim() + "."; // Inserta texto sin interpretar HTML.
    solucion.hidden = false; // Muestra la respuesta.
});
