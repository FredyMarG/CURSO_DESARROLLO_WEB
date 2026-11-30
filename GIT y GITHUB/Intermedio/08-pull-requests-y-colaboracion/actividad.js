/* Interfaz de 08-pull-requests-y-colaboracion. Convierte los datos del formulario en un borrador de PR y distingue pruebas declaradas de pendientes. */
        (function () {
            // Cada campo representa una parte del borrador de revisión.
            const title = document.getElementById('prTitle');
            const issue = document.getElementById('prIssue');
            const verified = document.getElementById('prVerified');
            const preview = document.getElementById('prPreview');
            const hint = document.getElementById('prHint');

            /** Construye un borrador Markdown desde los controles locales. */
            function renderPreview() {
                // Un issue válido empieza en 1. Una referencia vacía permite proponer cambios sin issue.
                const number = issue.value.trim();
                const validNumber = /^[1-9][0-9]*$/.test(number);
                // El estado pertenece a la persona que hizo las pruebas. El formulario solo lo refleja.
                const evidence = verified.checked ? '[x] Cambio revisado y probado' : '[ ] Revisar y probar el cambio';
                const closes = validNumber ? '\n\nCloses #' + number : '';
                hint.textContent = number && !validNumber ? 'Escribe un número positivo o deja el campo vacío.' : '';
                // textContent mantiene el borrador como texto, incluso si el título contiene HTML.
                preview.textContent = '## ' + (title.value.trim() || 'Título del PR') +
                    '\n\n### Resumen\n- Describe el cambio y por qué se propone.\n\n### Pruebas\n- ' + evidence + closes;
            }

            // input actualiza texto en cada edición. change se dispara al cambiar el estado de la casilla.
            title.addEventListener('input', renderPreview);
            issue.addEventListener('input', renderPreview);
            verified.addEventListener('change', renderPreview);
            renderPreview();
        })();
