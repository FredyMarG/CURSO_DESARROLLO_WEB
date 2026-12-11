/** Comprueba la resolución disponible y simula la decisión de compra. */
const solucion = document.getElementById("solucion"); // Contenedor del resultado.
const mensaje = document.getElementById("msg-respuesta"); // Mensaje visible.
const validacion = document.querySelector(".validacion"); // Información de la pantalla.
let temporizador; // Guarda un solo temporizador para evitar carreras entre clics.

// Función cumpleResolucion (sin parámetros): encapsula esta lógica de 1 Comprar Computador.
function cumpleResolucion() {
    return screen.width >= 1920 && screen.height >= 1080; // Full HD mínimo en dimensiones reportadas por el navegador.
}

// Función actualizarResolucion (sin parámetros): encapsula esta lógica de 1 Comprar Computador.
function actualizarResolucion() {
    validacion.textContent = "Pantalla: " + screen.width + " × " + screen.height + " px CSS. Ventana: " + innerWidth + " × " + innerHeight + ". " + (cumpleResolucion() ? "Cumple la resolución mínima reportada." : "No cumple la resolución mínima reportada."); // Distingue pantalla de ventana.
}
// Función mostrarResultado (recibiendo (texto, correcto)): encapsula esta lógica de 1 Comprar Computador.
function mostrarResultado(texto, correcto) {
    clearTimeout(temporizador); // Cancela un ocultamiento anterior.
    mensaje.textContent = texto; // Inserta la respuesta como texto.
    mensaje.className = "resultado-msg " + (correcto ? "success" : "error"); // Estado semántico.
    solucion.hidden = false; // Presenta el resultado.
    temporizador = setTimeout(() => { solucion.hidden = true; }, 4000); // Oculta después de cuatro segundos.
}
document.querySelector(".aceptar").addEventListener("click", () => {
    const valido = cumpleResolucion(); // Comprueba la condición del ejercicio.
    mostrarResultado(valido ? "Compra simulada confirmada." : "La resolución reportada es inferior a Full HD.", valido); // No simula éxito si no cumple.
});
document.querySelector(".cancelar").addEventListener("click", () => mostrarResultado("Compra cancelada.", false)); // Cancela la decisión.
window.addEventListener("resize", actualizarResolucion); // Refresca las dimensiones.
actualizarResolucion(); // Informa al cargar.
