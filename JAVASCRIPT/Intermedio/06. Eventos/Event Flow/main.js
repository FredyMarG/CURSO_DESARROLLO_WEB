/**
 * Observa la propagación real de click entre abuelo, padre e hijo.
 * Depende de los controles y del registro de salida de index.html; no realiza red ni modifica progreso.
 */
const abuelo = document.getElementById("abuelo"); // Ancestro exterior y punto de inicio del registro.
const padre = document.getElementById("padre"); // Ancestro intermedio donde se puede detener el evento.
const hijo = document.getElementById("hijo"); // Botón nativo: admite ratón y teclado.
const chkCapture = document.getElementById("chkCapture"); // Escoge captura o burbujeo.
const chkStop = document.getElementById("chkStop"); // Detiene en el padre si está marcado.
const flowLog = document.getElementById("flowLog"); // Salida accesible del recorrido.
let controller = new AbortController(); // Agrupa listeners para reemplazarlos sin duplicados.

function registrar(evento, nodo) {
    // AT_TARGET se informa incluso cuando el listener se registró con capture.
    const fase = evento.eventPhase === Event.AT_TARGET ? "TARGET"
        : evento.eventPhase === Event.CAPTURING_PHASE ? "CAPTURING" : "BUBBLING";
    const line = document.createElement("div"); // Cada paso se conserva en su propio nodo.
    line.textContent = `• [${fase}] → ${nodo}`; // El nombre se muestra como texto.
    flowLog.appendChild(line);
}

function bindListeners() {
    controller.abort(); // Retira el grupo antiguo antes de registrar el nuevo.
    controller = new AbortController();
    const signal = controller.signal;
    const opts = { capture: chkCapture.checked, signal };
    // Limpia al comenzar el evento, no al alcanzar el hijo: en captura podría no llegar a él.
    abuelo.addEventListener("click", () => flowLog.replaceChildren(), { capture: true, signal });
    abuelo.addEventListener("click", e => registrar(e, "Abuelo (Rojo)"), opts);
    padre.addEventListener("click", e => {
        registrar(e, "Padre (Azul)");
        if (chkStop.checked) {
            e.stopPropagation(); // En captura impide llegar al hijo; en burbujeo impide llegar al abuelo.
            const line = document.createElement("div");
            line.textContent = "[STOP] e.stopPropagation() ejecutado en Padre";
            flowLog.appendChild(line);
        }
    }, opts);
    hijo.addEventListener("click", e => registrar(e, "Hijo (Botón)"), { signal });
}
// La reconfiguración no depende de recargar la página.
chkCapture.addEventListener("change", bindListeners);
document.getElementById("btnClear").addEventListener("click", () => {
    flowLog.textContent = 'Pulsa el botón "Hijo" para observar el flujo.';
});
bindListeners();
