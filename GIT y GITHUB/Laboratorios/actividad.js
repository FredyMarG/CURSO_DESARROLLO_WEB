/*
 * Interfaz del Centro de Laboratorios: Laboratorios/actividad.js
 * Propósito: copiar al portapapeles el bloque de comandos Git desechables de cada laboratorio
 *   y ofrecer respaldo mediante selección automática del texto si el navegador bloquea Clipboard API.
 * Responsabilidades:
 *   1. Escuchar clics en botones .copy-btn mediante delegación global sobre document.
 *   2. Leer textContent del bloque <pre> hermano anterior sin modificar el comando ni ejecutarlo.
 *   3. Anunciar el estado en #copy-state para lectores de pantalla.
 * Dependencias: botones .copy-btn precedidos de <pre> y elemento #copy-state en Laboratorios/index.html.
 */
// Delega los clics de todo el documento para no registrar un listener por cada botón de laboratorio.
document.addEventListener('click', async event => {
    // Busca si el clic ocurrió dentro de un botón .copy-btn; si no, sale sin hacer nada.
    const button = event.target.closest('.copy-btn');
    // Corta la ejecución cuando el usuario hace clic fuera de los botones de copia.
    if (!button) return;

    // Localiza el bloque <pre> inmediatamente anterior al botón, que contiene el guion de comandos.
    const code = button.previousElementSibling;
    // Obtiene la región de estado con role="status" donde se informa el resultado de la copia.
    const feedback = document.getElementById('copy-state');

    // Intenta copiar con la API asíncrona del portapapeles (requiere HTTPS o localhost).
    try {
        // Escribe el texto plano exacto del guion en el portapapeles del sistema.
        await navigator.clipboard.writeText(code.textContent);
        // Informa al estudiante que la copia tuvo éxito.
        feedback.textContent = 'Comando copiado.';
    } catch {
        // Respaldo accesible cuando se abre en file:// o el navegador restringe el portapapeles:
        // Crea un rango DOM para seleccionar todo el contenido del bloque <pre>.
        const range = document.createRange();
        // Ajusta el rango para cubrir todos los nodos internos del <pre>.
        range.selectNodeContents(code);
        // Obtiene la selección activa de la ventana.
        const selection = window.getSelection();
        // Limpia selecciones previas para evitar mezclar texto ajeno.
        selection.removeAllRanges();
        // Aplica el rango del comando para que el estudiante pueda copiarlo con Ctrl+C.
        selection.addRange(range);
        // Indica claramente que el texto quedó seleccionado para copia manual.
        feedback.textContent = 'Comando seleccionado. Usa el atajo de copiar del navegador.';
    }
});
