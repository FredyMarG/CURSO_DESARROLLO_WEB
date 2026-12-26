/** Comprueba la resolución disponible y simula la decisión de compra. */
const solucion = document.getElementById("solucion"); // Contenedor del resultado.
const mensaje = document.getElementById("msg-respuesta"); // Mensaje visible.
const validacion = document.querySelector(".validacion"); // Información de la pantalla.


// Función cumpleResolucion (sin parámetros): encapsula esta lógica de 1 Comprar Computador.
function cumpleResolucion() {
    return screen.width >= 1920 && screen.height >= 1080; // Umbral ficticio de 1920 × 1080 px CSS, no prueba Full HD físico.
}

// Función actualizarResolucion (sin parámetros): encapsula esta lógica de 1 Comprar Computador.
function actualizarResolucion() {
    validacion.className = "validacion academy-feedback-result " + (cumpleResolucion() ? "academy-feedback-success" : "academy-feedback-warning");
    validacion.textContent = "Pantalla: " + screen.width + " × " + screen.height + " px CSS. Ventana: " + innerWidth + " × " + innerHeight + ". " + (cumpleResolucion() ? "Cumple el umbral CSS de la simulación." : "No cumple el umbral CSS de la simulación."); // Distingue pantalla de ventana.
    const idioma = navigator.language || "sin preferencia reportada"; // M28: no presupone ubicación ni idioma disponible.
    document.getElementById("idioma-reportado").textContent = "Idioma preferido: " + idioma;
}
// Función mostrarResultado (recibiendo (texto, correcto)): encapsula esta lógica de 1 Comprar Computador.
function mostrarResultado(texto, correcto) {
    mensaje.textContent = texto; // Inserta la respuesta como texto.
    mensaje.className = "resultado-msg academy-feedback-result " + (correcto ? "success academy-feedback-success" : "error academy-feedback-warning"); // Estado semántico.
    solucion.hidden = false; // Presenta el resultado.
    // La respuesta permanece visible hasta la siguiente decisión, para facilitar su lectura.
}
document.querySelector(".aceptar").addEventListener("click", () => {
    const valido = cumpleResolucion(); // Comprueba la condición del ejercicio.
    mostrarResultado(valido ? "Compra simulada confirmada." : "Las dimensiones CSS reportadas son inferiores al umbral de la simulación.", valido); // No simula éxito si no cumple.
});
document.querySelector(".cancelar").addEventListener("click", () => mostrarResultado("Compra cancelada.", false)); // Cancela la decisión.
window.addEventListener("resize", actualizarResolucion); // Refresca las dimensiones.
actualizarResolucion(); // Informa al cargar.
