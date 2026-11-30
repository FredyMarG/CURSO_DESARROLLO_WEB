/* Interfaz de Laboratorios. Copia comandos de Git como texto y selecciona el comando si el navegador bloquea el portapapeles. */
// Delegación global sobre los botones de copia de scripts desechables
document.addEventListener('click', async event => {
    const button = event.target.closest('.copy-btn');
    if (!button) return;

    // El bloque <pre> con el script está justo antes del botón
    const code = button.previousElementSibling;
    const feedback = document.getElementById('copy-state');

    try {
        // Intenta usar la API moderna Clipboard (requiere contexto seguro o localhost)
        await navigator.clipboard.writeText(code.textContent);
        feedback.textContent = 'Comando copiado.';
    } catch {
        // Respaldo manual: selecciona el texto del <pre> para copiar con Ctrl+C
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        feedback.textContent = 'Comando seleccionado. Usa el atajo de copiar del navegador.';
    }
});
