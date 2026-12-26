/** Demuestra WindowProxy y dialog; depende de los controles de window.html, sin red. */
let ventanaHija = null; // Conserva la referencia únicamente a la ventana de demostración.
const winStatus = document.getElementById("winStatus"); // Región de feedback de ventana.
const modernDialog = document.getElementById("modernDialog"); // Diálogo modal nativo.
const dialogNameInput = document.getElementById("dialogNameInput"); // Dato de prueba del usuario.
const modalResult = document.getElementById("modalResult"); // Resultado persistente tras cerrar.
const openerButton = document.getElementById("btnShowModal"); // Control que abre el diálogo.

document.getElementById("btnOpenWin").addEventListener("click", () => {
    // Una ventana nueva en blanco tiene origen heredado; no reutilizamos un nombre que pueda apuntar a otro origen.
    if (ventanaHija && !ventanaHija.closed) {
        winStatus.textContent = "La ventana de demostración sigue abierta; ciérrala antes de abrir otra.";
        return;
    }
    ventanaHija = window.open("", "_blank", "width=400,height=300");
    winStatus.className = "output";
    if (!ventanaHija) { // El bloqueo de popups puede devolver null.
        winStatus.textContent = "El navegador bloqueó la ventana emergente. Puedes continuar con el diálogo de esta página.";
        return;
    }
    try {
        const doc = ventanaHija.document; // Solo accesible mientras conserve el mismo origen.
        doc.title = "Demostración Window";
        const title = doc.createElement("h2"); // No interpreta etiquetas de entrada.
        title.textContent = "Ventana controlada por JS";
        doc.body.replaceChildren(title);
        winStatus.className = "output ok";
        winStatus.textContent = "Ventana abierta (ventana.closed === false).";
    } catch { // El navegador puede impedir acceso a documentos de otro origen.
        winStatus.textContent = "Ventana abierta, pero el documento no está accesible.";
    }
});
document.getElementById("btnCheckWin").addEventListener("click", () => {
    winStatus.className = "output";
    winStatus.textContent = ventanaHija ? "Estado actual: ventana.closed === " + ventanaHija.closed : "No has abierto ninguna ventana todavía.";
});
document.getElementById("btnCloseWin").addEventListener("click", () => {
    winStatus.className = "output";
    if (ventanaHija && !ventanaHija.closed) {
        ventanaHija.close(); // Pedimos el cierre; comprobamos el resultado, no lo damos por hecho.
        winStatus.textContent = "Estado tras solicitar cierre: ventana.closed === " + ventanaHija.closed;
    } else {
        winStatus.textContent = "No hay ventana abierta.";
    }
});
openerButton.addEventListener("click", () => {
    dialogNameInput.value = ""; // Comienza otro intento sin reutilizar nombre ni resultado.
    dialogNameInput.setCustomValidity("");
    modernDialog.returnValue = ""; // Escape puede cerrar sin asignar un valor nuevo.
    modernDialog.showModal(); // El navegador gestiona foco inicial y contenido inerte.
});
dialogNameInput.addEventListener("input", () => dialogNameInput.setCustomValidity("")); // Permite corregir.
modernDialog.querySelector("form").addEventListener("submit", event => {
    if (!dialogNameInput.value.trim()) { // required acepta espacios; el dominio exige nombre no vacío.
        event.preventDefault();
        dialogNameInput.setCustomValidity("Escribe un nombre, no solo espacios.");
        dialogNameInput.reportValidity();
    }
});
document.getElementById("btnCancelDialog").addEventListener("click", () => modernDialog.close("cancelado"));
modernDialog.addEventListener("cancel", () => { modernDialog.returnValue = "cancelado"; }); // Escape.
modernDialog.addEventListener("close", () => {
    const confirmed = modernDialog.returnValue === "confirmado"; // Distingue confirmación de cancelación.
    modalResult.className = confirmed ? "output ok" : "output";
    modalResult.textContent = confirmed ? "Modal confirmado por: " + dialogNameInput.value.trim() : "Modal cerrado/cancelado sin bloquear el hilo.";
    openerButton.focus(); // Restituye el foco incluso al cerrar por Escape.
});
document.getElementById("btnPrint").addEventListener("click", () => window.print()); // Solicita imprimir; no imprime automáticamente.
