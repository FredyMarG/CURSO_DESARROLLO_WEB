/*
 * Interfaz del Centro de Laboratorios: Laboratorios/actividad.js
 * Propósito: copiar al portapapeles el bloque de comandos Git desechables de cada laboratorio
 *   y ofrecer respaldo mediante selección automática del texto si el navegador bloquea Clipboard API.
 * Responsabilidades:
 *   1. Aplicar la paleta elegida y escuchar clics de copia mediante delegación en el documento.
 *   2. Leer textContent del elemento <code> anterior sin ejecutar el comando.
 *   3. Mostrar el resultado en el botón y anunciarlo en #copy-state.
 * Dependencias: una fila .command con código, botón .copy-btn y la región #copy-state.
 */
// Un temporizador por botón permite reiniciar el aviso al repetir la copia de una misma orden.
const copyTimers = new WeakMap();

// El botón comunica el resultado donde el estudiante activó la copia, aunque el estado accesible esté fuera del panel.
function showCopyResult(button, feedback, label, message) {
    clearTimeout(copyTimers.get(button)); // Evita que el temporizador de una copia anterior borre el aviso nuevo.
    button.textContent = label; // El texto distingue la escritura efectiva de la selección para copiar a mano.
    feedback.textContent = message; // La región de estado anuncia el resultado sin mover el foco.
    copyTimers.set(button, setTimeout(() => {
        button.textContent = 'Copiar'; // Recupera la etiqueta de la acción disponible al terminar el aviso.
        copyTimers.delete(button); // Retira la referencia al temporizador que ya se ejecutó.
    }, 2200));
}

// Delega los clics de todo el documento para no registrar un listener por cada botón de laboratorio.
document.addEventListener('click', async event => {
    // El atributo del cuerpo activa las variables de color que ya usan los módulos.
    const themeButton = event.target.closest('.theme-dot[data-set-theme]');
    if (themeButton) {
        document.body.dataset.theme = themeButton.dataset.setTheme;
        // Solo el color seleccionado conserva el indicador visible y el estado anunciado.
        for (const option of themeButton.parentElement.querySelectorAll('.theme-dot')) {
            const selected = option === themeButton;
            option.classList.toggle('active', selected);
            option.setAttribute('aria-pressed', String(selected));
        }
        return; // Elegir la paleta termina aquí y no activa el portapapeles.
    }

    // Busca si el clic ocurrió dentro de un botón .copy-btn; si no, sale sin hacer nada.
    const button = event.target.closest('.copy-btn');
    // Corta la ejecución cuando el usuario hace clic fuera de los botones de copia.
    if (!button) return;

    // El elemento de código anterior contiene solo la orden, sin la etiqueta que cambia en el botón.
    const code = button.previousElementSibling;
    // Obtiene la región de estado con role="status" donde se informa el resultado de la copia.
    const feedback = document.getElementById('copy-state');

    // Intenta copiar con la API asíncrona del portapapeles (requiere HTTPS o localhost).
    try {
        // Escribe el texto plano exacto del guion en el portapapeles del sistema.
        await navigator.clipboard.writeText(code.textContent);
        // Informa al estudiante que la copia tuvo éxito.
        showCopyResult(button, feedback, 'Copiado', 'Comando copiado.');
    } catch {
        // Respaldo accesible cuando se abre en file:// o el navegador restringe el portapapeles:
        // Crea un rango DOM limitado al código para que el atajo manual no copie el panel completo.
        const range = document.createRange();
        // Selecciona los nodos internos sin incluir el botón ni las instrucciones circundantes.
        range.selectNodeContents(code);
        // Obtiene la selección activa de la ventana.
        const selection = window.getSelection();
        // Limpia selecciones previas para evitar mezclar texto ajeno.
        selection.removeAllRanges();
        // Aplica el rango del comando para que el estudiante pueda copiarlo con Ctrl+C.
        selection.addRange(range);
        // Indica claramente que el texto quedó seleccionado para copia manual.
        showCopyResult(button, feedback, 'Seleccionado', 'Comando seleccionado. Usa el atajo de copiar del navegador.');
    }
});
