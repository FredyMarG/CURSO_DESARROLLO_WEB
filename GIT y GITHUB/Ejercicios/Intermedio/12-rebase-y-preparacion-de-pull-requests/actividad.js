/**
 * Propósito: Simulador de planificación de `git rebase -i` y preparación de Pull Request (ejercicio 12).
 * Responsabilidades: Permitir reordenar 4 commits (`c1`–`c4`) y elegir su acción (`pick`, `squash`, `fixup`, `drop`),
 * validar que el historial reescrito conserve el orden y las correcciones requeridas, y verificar
 * el enlace de cierre de issue (`Closes/Fixes/Resolves #35`) y el checklist del Pull Request.
 * Dependencias: DOM (`#c1`–`#c4`, `#rebase-graph`, `#checkRebase`, `#reset-rebase`, `#checkPr`, `#issueInput`, `#chk1`–`#chk3`).
 */
        "use strict"; // Activa el modo estricto de JavaScript

        // Obtiene las filas contenedores de los 4 commits del plan de rebase interactivo.
        const rows = ["c1", "c2", "c3", "c4"].map(id => document.getElementById(id).parentElement);
        // Elemento que muestra la representación gráfica del historial resultante.
        const graph = document.getElementById("rebase-graph");
        // Guarda el grafo original para restaurarlo al reiniciar o cuando el plan sea inválido.
        const originalGraph = graph.textContent;
        // Botón que dispara la validación del plan de rebase.
        const checkButton = document.getElementById("checkRebase");
        // Bandera que indica si el historial ya fue validado antes de enviar el PR.
        let rewritten = false;
        // Un plan modificado deja de ser la revisión que se había comprobado.
        function invalidatePlan() {
            rewritten = false;
            graph.textContent = originalGraph;
            // Borra el éxito anterior de ambos pasos para pedir una verificación nueva.
            for (const id of ["rbFb", "prFb"]) {
                const feedback = document.getElementById(id);
                feedback.className = "fb";
                feedback.textContent = "";
            }
        }
        // Añade la opción `fixup` y botón "Subir" en cada fila de commit.
        for (const row of rows) {
            // Lee el selector propio de esta fila aunque el estudiante la mueva.
            const select = row.querySelector("select");
            // Fixup conserva el cambio de la corrección y reutiliza el mensaje del commit anterior.
            select.append(new Option("fixup", "fixup"));
            // Una acción distinta invalida el resultado evaluado.
            select.addEventListener("change", invalidatePlan);
            // Crea un botón por commit para reordenar el plan también con teclado.
            const up = document.createElement("button");
            // Mover una fila es una acción del plan y no un envío.
            up.type = "button";
            // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
            up.className = "btn";
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            up.textContent = "Subir";
            // Sincroniza el atributo del elemento con su función o estado en la interfaz.
            up.setAttribute("aria-label", "Subir " + row.querySelector("label").textContent);
            // Intercambia la fila con su hermana anterior para cambiar el orden del rebase.
            up.addEventListener("click", () => {
                // El primer commit no puede superar la cabecera del plan.
                if (rows.includes(row.previousElementSibling)) {
                    row.parentNode.insertBefore(row, row.previousElementSibling);
                    invalidatePlan();
                }
                // Devuelve el foco al control desde el que continúa la interacción.
                up.focus();
            });
            // Monta los nodos preparados para que aparezcan en la región correspondiente.
            row.append(up);
        }
        // Restaura todas las filas a `pick` y su orden original antes del botón `checkButton`.
        document.getElementById("reset-rebase").onclick = () => {
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const row of rows) {
                // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
                row.querySelector("select").value = "pick";
                checkButton.before(row);
            }
            // Reiniciar conserva las selecciones del PR, pero exige validar de nuevo la serie.
            invalidatePlan();
        };

        // Cada paso mueve o combina una parte del cambio sobre la rama reconstruida.
        document.getElementById("checkRebase").onclick = () => {
            // Lee la acción elegida para cada uno de los 4 commits (`c1` base, `c2`/`c3` correcciones, `c4` temporal).
            const v1 = document.getElementById("c1").value;
            // Conecta v2 con el control c2 para leer o actualizar la vista.
            const v2 = document.getElementById("c2").value;
            // Conecta v3 con el control c3 para leer o actualizar la vista.
            const v3 = document.getElementById("c3").value;
            // Conecta v4 con el control c4 para leer o actualizar la vista.
            const v4 = document.getElementById("c4").value;
            // Contenedor de retroalimentación del bloque de rebase.
            const fb = document.getElementById("rbFb");
            // Obtiene el orden actual de las filas en el DOM tras posibles movimientos con "Subir".
            const order = [...rows[0].parentNode.querySelectorAll(".row")].filter(row => rows.includes(row));
            // Helper para aceptar indistintamente `squash` o `fixup` al absorber correcciones.
            const squashOrFixup = action => ["squash", "fixup"].includes(action);
            // Verifica acciones y que `c2`/`c3` sigan ubicados después del commit base `c1`.
            rewritten = v1 === "pick" && squashOrFixup(v2) && squashOrFixup(v3) && v4 === "drop"
                && [rows[1], rows[2]].every(row => order.indexOf(row) > order.indexOf(rows[0]));
            // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio simulado.
            if (rewritten) {
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                graph.textContent = "base → main: cambios publicados → a101′: formulario, estilos y etiqueta";
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "fb ok";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "Resultado verificado: un commit sobre main conserva los tres cambios requeridos.";
            } else {
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                graph.textContent = originalGraph;
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "fb err";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "Revisa las dependencias: conserva el formulario antes de sus correcciones y omite el registro temporal.";
            }
        };

        // Valida la palabra clave de cierre de Issue y el checklist del PR.
        document.getElementById("checkPr").onclick = () => {
            // Texto ingresado en el campo de enlace al issue.
            const txt = document.getElementById("issueInput").value.trim();
            // Comprueba que las tres casillas obligatorias del checklist estén marcadas.
            const okChecks = document.getElementById("chk1").checked && document.getElementById("chk2").checked && document.getElementById("chk3").checked;
            // Exige una palabra clave válida de cierre automático en GitHub (`Closes`, `Fixes` o `Resolves #35`).
            const okIssue = /^(closes|fixes|resolves)\s+#35$/i.test(txt);
            // Caja de retroalimentación de la sección de Pull Request.
            const fb = document.getElementById("prFb");
            // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio simulado.
            if (okIssue && okChecks && rewritten) {
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "fb ok";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "PR simulado listo para revisión. GitHub cierra el issue al integrar hacia la rama predeterminada si aplican las palabras clave.";
            } else {
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "fb err";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "Verifica primero el historial, enlaza el issue #35 y marca las tres comprobaciones.";
            }
        };
