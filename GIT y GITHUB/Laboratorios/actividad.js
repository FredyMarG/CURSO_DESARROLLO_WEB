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
// WeakMap usa elementos DOM como claves sin impedir que el navegador libere un botón retirado; cada valor identifica su temporizador.
const copyTimers = new WeakMap();
// Cada botón conserva su intento vigente y la región común solo anuncia la última acción solicitada.
const copyAttempts = new WeakMap();
// Contador global creciente: permite comparar el orden de solicitudes aunque las promesas terminen desordenadas.
let latestCopy = 0;

// El botón comunica el resultado donde el estudiante activó la copia, aunque el estado accesible esté fuera del panel.
function showCopyResult(button, feedback, label, message, attempt) {
    // Ignora resultados de un clic anterior sobre el mismo botón.
    if (copyAttempts.get(button) !== attempt) return;
    clearTimeout(copyTimers.get(button)); // Evita que el temporizador de una copia anterior borre el aviso nuevo.
    button.textContent = label; // El texto distingue la escritura efectiva de la selección para copiar a mano.
    if (attempt === latestCopy) feedback.textContent = message; // Anuncia solo la última acción solicitada sin mover el foco.
    copyTimers.set(button, setTimeout(() => {
        if (copyAttempts.get(button) !== attempt) return; // Un aviso anterior no debe borrar el de otro intento.
        button.textContent = 'Copiar'; // Recupera la etiqueta de la acción disponible al terminar el aviso.
        copyTimers.delete(button); // Retira la referencia al temporizador que ya se ejecutó.
    }, 2200));
}

// Delega los clics de todo el documento para no registrar un listener por cada botón de laboratorio.
document.addEventListener('click', async event => {
    // El atributo del cuerpo activa las variables de color que ya usan los módulos.
    const themeButton = event.target.closest('.theme-dot[data-set-theme]');
    if (themeButton) {
        // Activa la paleta elegida mediante el atributo que leen las hojas de estilos.
        document.body.dataset.theme = themeButton.dataset.setTheme;
        // Solo el color seleccionado conserva el indicador visible y el estado anunciado.
        for (const option of themeButton.parentElement.querySelectorAll('.theme-dot')) {
            const selected = option === themeButton; // Distingue el control pulsado de los demás.
            option.classList.toggle('active', selected); // Actualiza el indicador visual de selección.
            option.setAttribute('aria-pressed', String(selected)); // Expone el mismo estado a las tecnologías de asistencia.
        }
        return; // Elegir la paleta termina aquí y no activa el portapapeles.
    }

    // closest busca el botón desde el elemento pulsado y sus ancestros, permitiendo delegar clics incluso sobre un icono interior.
    const button = event.target.closest('.copy-btn');
    // Corta la ejecución cuando el usuario hace clic fuera de los botones de copia.
    if (!button) return;

    // El elemento de código anterior contiene solo la orden, sin la etiqueta que cambia en el botón.
    const code = button.previousElementSibling;
    // Obtiene la región de estado con role="status" donde se informa el resultado de la copia.
    const feedback = document.getElementById('copy-state');

    // Registra el intento antes de esperar la respuesta asíncrona del navegador.
    const attempt = ++latestCopy;
    // Guarda el identificador por botón para que una respuesta antigua no cambie su etiqueta.
    copyAttempts.set(button, attempt);
    // Cancela la restauración de etiqueta de una solicitud anterior antes de mostrar el estado pendiente.
    clearTimeout(copyTimers.get(button));
    // Indica que la operación aún no tiene resultado confirmado.
    button.textContent = 'Copiando…';
    // La región viva comunica el estado pendiente sin exigir que el usuario cambie el foco.
    feedback.textContent = 'Copiando comando…';

    // Intenta Clipboard API; necesita un contexto seguro y puede fallar por permisos o restricciones del navegador.
    try {
        // Escribe el texto plano exacto del guion en el portapapeles del sistema.
        await navigator.clipboard.writeText(code.textContent);
        // Informa al estudiante que la copia tuvo éxito.
        showCopyResult(button, feedback, 'Copiado', 'Comando copiado.', attempt);
    } catch {
        // Un rechazo antiguo no debe seleccionar texto ni interferir con el comando más reciente.
        if (copyAttempts.get(button) !== attempt) return;
        // Si otro botón inició una copia después, informa solo en el botón antiguo sin alterar la selección global.
        if (attempt !== latestCopy) {
            showCopyResult(button, feedback, 'No copiado', 'No se pudo copiar.', attempt);
            return;
        }
        // Respaldo accesible cuando se abre en file:// o el navegador restringe el portapapeles:
        // Crea un rango DOM limitado al código para que el atajo manual no copie el panel completo.
        const range = document.createRange();
        // Selecciona los nodos internos sin incluir el botón ni las instrucciones circundantes.
        range.selectNodeContents(code);
        // Obtiene la selección activa de la ventana.
        const selection = window.getSelection();
        if (!selection) {
            showCopyResult(button, feedback, 'No copiado', 'Selecciona y copia el comando manualmente.', attempt);
            return;
        }
        // Limpia selecciones previas para evitar mezclar texto ajeno.
        selection.removeAllRanges();
        // Aplica el rango del comando para que el estudiante pueda copiarlo con Ctrl+C.
        selection.addRange(range);
        // Indica claramente que el texto quedó seleccionado para copia manual.
        showCopyResult(button, feedback, 'Seleccionado', 'Comando seleccionado. Usa el atajo de copiar del navegador.', attempt);
    }
});
