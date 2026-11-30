/*
 * Interfaz del Módulo 08: 08-pull-requests-y-colaboracion/actividad.js
 * Propósito: convertir los datos del formulario en un borrador Markdown de Pull Request
 *   y distinguir visualmente pruebas declaradas como completadas frente a pendientes.
 * Responsabilidades:
 *   1. Validar que el número de issue opcional sea entero positivo si se introduce.
 *   2. Renderizar la vista previa usando textContent para evitar interpretación HTML.
 *   3. Actualizar el borrador en tiempo real ante eventos input y change.
 * Dependencias: #prTitle, #prIssue, #prVerified, #prPreview y #prHint en index.html.
 */
(function () {
    // Obtiene el campo de título del Pull Request.
    const title = document.getElementById('prTitle');
    // Obtiene el campo opcional con el número de issue relacionado.
    const issue = document.getElementById('prIssue');
    // Obtiene la casilla que indica si el autor ya revisó y probó el cambio.
    const verified = document.getElementById('prVerified');
    // Obtiene el bloque donde se muestra la plantilla Markdown generada.
    const preview = document.getElementById('prPreview');
    // Obtiene el mensaje auxiliar de validación del número de issue.
    const hint = document.getElementById('prHint');

    // Construye un borrador Markdown seguro a partir de los controles locales del formulario.
    function renderPreview() {
        // Recorta espacios del número de issue; un campo vacío significa PR sin issue enlazado.
        const number = issue.value.trim();
        // Verifica mediante expresión regular que el número sea entero positivo (1 o mayor).
        const validNumber = /^[1-9][0-9]*$/.test(number);
        // Traduce el estado de la casilla en una tarea Markdown marcada o pendiente.
        const evidence = verified.checked ? '[x] Cambio revisado y probado' : '[ ] Revisar y probar el cambio';
        // Añade la cláusula Closes #N únicamente cuando el número es válido.
        const closes = validNumber ? '\n\nCloses #' + number : '';
        // Muestra aviso no bloqueante si el usuario escribió algo que no es un entero positivo.
        // El atributo informa el mismo error que el mensaje asociado mediante aria-describedby.
        issue.setAttribute('aria-invalid', String(Boolean(number && !validNumber)));
        // Mantiene el aviso visible sincronizado con aria-invalid; vacío es un valor permitido.
        hint.textContent = number && !validNumber ? 'Escribe un número positivo o deja el campo vacío.' : '';
        // Usa textContent para mantener el borrador como texto plano literal (previene XSS en DOM).
        preview.textContent = '## ' + (title.value.trim() || 'Título del PR') +
            '\n\n### Resumen\n- Describe el cambio y por qué se propone.\n\n### Pruebas\n- ' + evidence + closes;
    }

    // Refresca el borrador en cada pulsación sobre título o número de issue.
    title.addEventListener('input', renderPreview);
    // Recalcula Closes #N mientras se escribe el número, retirándolo si deja de ser válido.
    issue.addEventListener('input', renderPreview);
    // Refresca el borrador cuando cambia el estado marcado/desmarcado de la casilla.
    verified.addEventListener('change', renderPreview);
    // Genera la vista previa inicial al cargar la diapositiva.
    renderPreview();
})();
