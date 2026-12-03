/**
 * Propósito: seleccionar texto en el documento para facilitar la copia manual.
 * Responsabilidad: aplicar y comprobar los límites de la selección.
 * Dependencias: Selection y Range del navegador que contiene el elemento.
 */
function selectAcademyCopyText(element) {
    const owner = element.ownerDocument; // Usa el documento del recurso, incluso dentro de un iframe.
    const view = owner.defaultView; // Obtiene las APIs de selección de ese documento.
    const selection = view?.getSelection(); // Puede faltar si el documento perdió su ventana.
    if (!selection) return false; // Permite que el controlador indique cómo seleccionar a mano.

    const range = owner.createRange(); // Delimita exclusivamente el texto del recurso.
    range.selectNodeContents(element); // Incluye los nodos internos y excluye los controles adyacentes.
    selection.removeAllRanges(); // Sustituye cualquier selección anterior.
    selection.addRange(range); // Prepara el texto para el atajo de copiar del navegador.
    const selected = selection.rangeCount ? selection.getRangeAt(0) : null; // Comprueba que el navegador aplicó la selección.
    return Boolean(selected && // Requiere que la selección aplicada exista.
        selected.compareBoundaryPoints(view.Range.START_TO_START, range) === 0 && // Verifica el límite inicial.
        selected.compareBoundaryPoints(view.Range.END_TO_END, range) === 0 && // Verifica el límite final.
        selected.toString() === element.textContent); // Detecta cambios en el texto antes de anunciar el resultado.
}
