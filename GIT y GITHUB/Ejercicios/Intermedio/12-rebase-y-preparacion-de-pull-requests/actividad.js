/**
 * Propósito: Simulador de planificación de `git rebase -i` y preparación de Pull Request (ejercicio 13).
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
            // Asigna la clase reutilizable btn al botón creado en memoria para compartir los estilos de los controles.
            up.className = "btn";
            // Etiqueta la acción que adelanta el commit una posición en la secuencia de rebase.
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
            // Coloca el control de reordenamiento junto al commit al que afecta.
            row.append(up);
        }
        // Restaura todas las filas a `pick` y su orden original antes del botón `checkButton`.
        document.getElementById("reset-rebase").onclick = () => {
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const row of rows) {
                // Restablece la acción de cada commit a pick; querySelector busca el selector dentro de su fila, no en todo el documento.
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
            // Lee la acción elegida para la primera corrección del plan de rebase.
            const v2 = document.getElementById("c2").value;
            // Lee la acción elegida para la segunda corrección del plan de rebase.
            const v3 = document.getElementById("c3").value;
            // Lee la acción elegida para el commit temporal que debe excluirse de la entrega.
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
            // Solo representa el historial reescrito si la secuencia elegida conserva los cambios exigidos.
            if (rewritten) {
                // Muestra el resultado de combinar los cambios requeridos sobre la punta actualizada de main.
                graph.textContent = "base → main: cambios publicados → a101′: formulario, estilos y etiqueta";
                // Mantiene la clase de retroalimentación y añade ok para representar la comprobación superada.
                fb.className = "fb ok";
                // Confirma que el commit combinado satisface la condición de contenido de esta simulación.
                fb.textContent = "Resultado verificado: un commit sobre main conserva los tres cambios requeridos.";
            } else {
                // Restaura la representación del historial de partida cuando la secuencia no es válida.
                graph.textContent = originalGraph;
                // Añade err para señalar la condición pendiente; el mensaje siguiente explica cómo corregirla.
                fb.className = "fb err";
                // Explica las dependencias entre cambios y la necesidad de excluir el registro temporal.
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
            // Exige conjuntamente historial válido, issue correcto y comprobaciones declaradas antes de aprobar el PR simulado.
            if (okIssue && okChecks && rewritten) {
                // Mantiene la clase de retroalimentación y añade ok para representar la comprobación superada.
                fb.className = "fb ok";
                // Comunica la preparación del PR sin afirmar que se publicó o integró en GitHub real.
                fb.textContent = "PR simulado listo para revisión. GitHub cierra el issue al integrar hacia la rama predeterminada si aplican las palabras clave.";
            } else {
                // Añade err para señalar la condición pendiente; el mensaje siguiente explica cómo corregirla.
                fb.className = "fb err";
                // Identifica las condiciones pendientes de la entrega simulada.
                fb.textContent = "Verifica primero el historial, enlaza el issue #35 y marca las tres comprobaciones.";
            }
        };
