/* Interfaz de 12-rebase-y-preparacion-de-pull-requests. Verifica un plan de rebase y un borrador de PR con requisitos separados. */
        "use strict"; // Activa el modo estricto de JavaScript

        const rows = ["c1", "c2", "c3", "c4"].map(id => document.getElementById(id).parentElement);
        const graph = document.getElementById("rebase-graph");
        const originalGraph = graph.textContent;
        const checkButton = document.getElementById("checkRebase");
        let rewritten = false;
        for (const row of rows) {
            const select = row.querySelector("select");
            select.setAttribute("aria-label", "Acción para " + row.querySelector("span").textContent);
            select.append(new Option("fixup", "fixup"));
            const up = document.createElement("button");
            up.type = "button";
            up.className = "btn";
            up.textContent = "Subir";
            up.setAttribute("aria-label", "Subir " + row.querySelector("span").textContent);
            up.addEventListener("click", () => {
                if (rows.includes(row.previousElementSibling)) row.parentNode.insertBefore(row, row.previousElementSibling);
                up.focus();
            });
            row.append(up);
        }
        document.getElementById("reset-rebase").onclick = () => {
            for (const row of rows) {
                row.querySelector("select").value = "pick";
                checkButton.before(row);
            }
            rewritten = false;
            graph.textContent = originalGraph;
            document.getElementById("rbFb").className = "fb";
            document.getElementById("prFb").className = "fb";
        };

        // Cada paso mueve o combina una parte del cambio sobre la rama reconstruida.
        document.getElementById("checkRebase").onclick = () => {
            // Referencia o variable de estado local
            const v1 = document.getElementById("c1").value;
            // Referencia o variable de estado local
            const v2 = document.getElementById("c2").value;
            // Referencia o variable de estado local
            const v3 = document.getElementById("c3").value;
            // Referencia o variable de estado local
            const v4 = document.getElementById("c4").value;
            // Referencia o variable de estado local
            const fb = document.getElementById("rbFb");
            const order = [...rows[0].parentNode.querySelectorAll(".row")].filter(row => rows.includes(row));
            const squashOrFixup = action => ["squash", "fixup"].includes(action);
            rewritten = v1 === "pick" && squashOrFixup(v2) && squashOrFixup(v3) && v4 === "drop"
                && [rows[1], rows[2]].every(row => order.indexOf(row) > order.indexOf(rows[0]));
            if (rewritten) {
                graph.textContent = "base → main: cambios publicados → a101′: formulario, estilos y etiqueta";
                fb.className = "fb ok";
                fb.textContent = "Resultado verificado: un commit sobre main conserva los tres cambios requeridos.";
            } else {
                graph.textContent = originalGraph;
                fb.className = "fb err";
                fb.textContent = "Revisa las dependencias: conserva el formulario antes de sus correcciones y omite el registro temporal.";
            }
        };

        // Valida la palabra clave de cierre de Issue y el checklist del PR
        document.getElementById("checkPr").onclick = () => {
            // Referencia o variable de estado local
            const txt = document.getElementById("issueInput").value.trim();
            // Referencia o variable de estado local
            const okChecks = document.getElementById("chk1").checked && document.getElementById("chk2").checked && document.getElementById("chk3").checked;
            // Referencia o variable de estado local
            const okIssue = /^(closes|fixes|resolves)\s+#35$/i.test(txt);
            // Referencia o variable de estado local
            const fb = document.getElementById("prFb");
            if (okIssue && okChecks && rewritten) {
                fb.className = "fb ok";
                fb.textContent = "PR simulado listo para revisión. GitHub cierra el issue al integrar hacia la rama predeterminada si aplican las palabras clave.";
            } else {
                fb.className = "fb err";
                fb.textContent = "Verifica primero el historial, enlaza el issue #35 y marca las tres comprobaciones.";
            }
        };
