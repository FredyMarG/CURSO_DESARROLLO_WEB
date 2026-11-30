/**
 * Propósito: Simulador comparativo de resolución de conflictos (`HEAD` vs entrante vs base común) para el ejercicio 10.
 * Responsabilidades: Cargar 5 escenarios de conflicto (modificación/modificación, `add/add`, `modify/delete`),
 * permitir elegir una resolución rápida o editar manualmente, abortar la fusión y validar que no queden
 * marcadores (`<<<<<<<`, `=======`, `>>>>>>>`) ni se incumpla el objetivo acordado.
 * Dependencias: DOM (`#editor`, `#caseTitle`, `#headBox`, `#inBox`, `#baseBox`, `#caseGoal`, `#fb`, botones `[data-case]`).
 */
        "use strict"; // Activa el modo estricto de JavaScript

        // Modela tres conflictos de modificación y luego agrega dos casos de rutas.
        const CASES = [
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Escenario 1 de 5: config.js (Puerto del servidor)",
                head: "HEAD (main):\nconst PORT = 3000;\nexport default { PORT };",
                incoming: "feat/produccion:\nconst PORT = process.env.PORT || 8080;\nexport default { PORT };",
                code: "<<<<<<< HEAD\nconst PORT = 3000;\n=======\nconst PORT = process.env.PORT || 8080;\n>>>>>>> feat/produccion\nexport default { PORT };",
                optHead: "const PORT = 3000;\nexport default { PORT };",
                optIn: "const PORT = process.env.PORT || 8080;\nexport default { PORT };",
                optBoth: "const PORT = process.env.PORT || 3000;\nexport default { PORT };"
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Escenario 2 de 5: styles.css (Color primario)",
                head: "HEAD (main):\n:root {\n  --primary: #38bdf8;\n}",
                incoming: "feat/tema-node:\n:root {\n  --primary: #10b981;\n}",
                code: ":root {\n<<<<<<< HEAD\n  --primary: #38bdf8;\n=======\n  --primary: #10b981;\n>>>>>>> feat/tema-node\n}",
                optHead: ":root {\n  --primary: #38bdf8;\n}",
                optIn: ":root {\n  --primary: #10b981;\n}",
                optBoth: ":root {\n  --primary: #38bdf8;\n  --accent: #10b981;\n}"
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Escenario 3 de 5: app.js (Combinar ambas funciones)",
                head: "HEAD (main):\nexport function sumar(a, b) { return a + b; }",
                incoming: "feat/resta:\nexport function restar(a, b) { return a - b; }",
                code: "<<<<<<< HEAD\nexport function sumar(a, b) { return a + b; }\n=======\nexport function restar(a, b) { return a - b; }\n>>>>>>> feat/resta",
                optHead: "export function sumar(a, b) { return a + b; }",
                optIn: "export function restar(a, b) { return a - b; }",
                optBoth: "export function sumar(a, b) { return a + b; }\nexport function restar(a, b) { return a - b; }"
            }
        ];

        // Índice del escenario actualmente seleccionado en pantalla (0..4).
        let active = 0;
        // Añade dos casos avanzados (add/add y modify/delete) al arreglo principal `CASES`.
        CASES.push(
            {"title":"4. Conflicto add/add en .env.example","base":"(sin ruta)","head":"PORT=3000","incoming":"LOG_LEVEL=info","code":"<<<<<<< HEAD\nPORT=3000\n=======\nLOG_LEVEL=info\n>>>>>>> feature","optHead":"PORT=3000","optIn":"LOG_LEVEL=info","optBoth":"PORT=3000\nLOG_LEVEL=info","answers":["PORT=3000\nLOG_LEVEL=info","LOG_LEVEL=info\nPORT=3000"],"goal":"Conserva las dos variables de ejemplo. El orden es libre."},
            {"title":"5. Conflicto modify/delete en compat.txt","base":"versión=1","head":"versión=2","incoming":"(archivo eliminado)","code":"versión=2","optHead":"versión=2","optIn":"","optBoth":"versión=2","answers":["versión=2",""],"goal":"Mantén la versión revisada o elimina el archivo. Vaciar el editor representa preparar la eliminación."}
        );
        // Referencias a los elementos de edición, encabezados comparativos y retroalimentación.
        const editor = document.getElementById("editor");
        // Referencia el encabezado donde se muestra el nombre del conflicto elegido.
        const title = document.getElementById("caseTitle");
        // Referencia el panel que presenta la versión de HEAD antes de integrar.
        const headBox = document.getElementById("headBox");
        // Referencia el panel que presenta la contribución entrante para compararla con HEAD.
        const inBox = document.getElementById("inBox");
        // Referencia la región de retroalimentación que comunica el resultado de la validación.
        const fb = document.getElementById("fb");

        /** Carga el escenario elegido en la vista comparativa, base común y editor. */
        function loadCase(idx) {
            // Registra qué conflicto se está resolviendo para usar su objetivo al verificar el editor.
            active = idx;
            // Selecciona los datos del conflicto indicado para llenar los paneles con sus versiones.
            const c = CASES[idx];
            // Identifica el conflicto seleccionado en la cabecera del laboratorio.
            title.textContent = c.title;
            // Textos de base común y objetivo para los primeros 3 escenarios.
            const bases = ["const PORT = 5000;", ":root { --primary: #667085; }", "// Operaciones compartidas"];
            // Conserva el orden de los elementos de goals para recorrerlos sin alterar su secuencia.
            const goals = ["Permite la variable de entorno y conserva 3000 como valor por defecto.",
                "Conserva el color entrante o combínalo como acento sin sustituir el color actual.",
                "Conserva ambas funciones sin cambiar su comportamiento."];
            // Muestra el ancestro común utilizado para comparar los dos cambios divergentes.
            document.getElementById("baseBox").textContent = "Base:\n" + (c.base ?? bases[idx]);
            // Presenta el criterio de resolución específico del conflicto seleccionado.
            document.getElementById("caseGoal").textContent = c.goal ?? goals[idx];
            // Habilita nuevamente el editor y el botón de verificación (por si se había abortado antes).
            editor.disabled = false;
            document.getElementById("verifyBtn").disabled = false;
            // Muestra la versión de la rama actual antes de integrar la otra.
            headBox.textContent = c.head;
            // Muestra la versión entrante para distinguir sus cambios de los de HEAD.
            inBox.textContent = c.incoming;
            // Carga el texto conflictivo inicial, incluidos los delimitadores que el estudiante debe resolver.
            editor.value = c.code;
            // Restablece la clase base y elimina las variantes de error o éxito anteriores.
            fb.className = "feedback";
            // Elimina la retroalimentación del caso anterior al preparar el nuevo conflicto.
            fb.textContent = "";
            // Resalta únicamente la pestaña del escenario activo.
            document.querySelectorAll("[data-case]").forEach((b, i) => b.classList.toggle("active", i === idx));
        }

        // Conecta los botones selectores de escenario (`[data-case]`).
        document.querySelectorAll("[data-case]").forEach(b => b.onclick = () => loadCase(Number(b.dataset.case)));
        // Restaura el escenario actual al estado inicial con marcadores de conflicto.
        document.getElementById("resetBtn").onclick = () => loadCase(active);
        // Simula `git merge --abort`: restaura `HEAD` y deshabilita la verificación hasta reiniciar.
        document.getElementById("abortBtn").onclick = () => {
            // Restaura la versión de HEAD del caso activo al cancelar la integración simulada.
            editor.value = CASES[active].optHead;
            // Bloquea la edición del conflicto que acaba de abortarse.
            editor.disabled = true;
            document.getElementById("verifyBtn").disabled = true;
            // Restablece la clase base y elimina las variantes de error o éxito anteriores.
            fb.className = "feedback";
            // Confirma la restauración de la versión actual al cancelar la integración simulada.
            fb.textContent = "Fusión abortada. Se restauró el contenido de la rama actual.";
        };
        // Botones rápidos para cargar en el editor la versión local, entrante o combinada.
        document.getElementById("pickHead").onclick = () => { editor.value = CASES[active].optHead; };
        // Copia la versión entrante al editor; todavía no acredita que satisfaga el objetivo.
        document.getElementById("pickIn").onclick = () => { editor.value = CASES[active].optIn; };
        // Carga la combinación prevista; la verificación posterior comprueba el resultado.
        document.getElementById("pickBoth").onclick = () => { editor.value = CASES[active].optBoth; };

        // Verifica que no queden marcadores de conflicto y se cumpla el resultado esperado.
        document.getElementById("verifyBtn").onclick = () => {
            // Lee exactamente lo que quedó en el editor para detectar marcadores sin resolver.
            const val = editor.value;
            // Detecta si aún existen líneas iniciadas por marcadores estándar de Git (`<<<<<<<`, `=======`, `>>>>>>>`).
            const hasMarkers = /^(<<<<<<<|=======|>>>>>>>)/m.test(val);
            // Rechaza una resolución que conserva delimitadores de conflicto pendientes.
            if (hasMarkers) {
                // Conserva la clase base y añade err para indicar visualmente el rechazo; el mensaje textual explica la causa.
                fb.className = "feedback err";
                // Identifica los marcadores que deben retirarse antes de confirmar la resolución.
                fb.textContent = "❌ Aún quedan marcadores de conflicto (<<<<<<<, ======= o >>>>>>>). Bórralos antes de hacer commit.";
                // Termina esta ruta porque la condición previa impide continuar.
                return;
            }
            // Recupera la solución del caso que se abrió, aunque el estudiante haya cambiado el texto.
            const c = CASES[active];
            // Ignora sangría y líneas vacías. Cada línea con contenido conserva sus separadores y espacios internos.
            const normalize = text => text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).join("\n");
            // El objetivo de color admite dos estrategias; los demás casos declaran sus alternativas de forma explícita.
            const answers = c.answers || (active === 1 ? [c.optIn, c.optBoth] : [c.optBoth]);
            // Rechaza resultados que cambien tokens o junten dos variables en una misma línea.
            if (!answers.some(answer => normalize(answer) === normalize(val))) {
                // Conserva la clase base y añade err para indicar visualmente el rechazo; el mensaje textual explica la causa.
                fb.className = "feedback err";
                // Informa que el contenido no satisface el objetivo concreto, aunque no tenga marcadores.
                fb.textContent = "Ajusta la resolución al objetivo del caso y verifica de nuevo.";
                // Termina esta ruta porque la condición previa impide continuar.
                return;
            }
            // Añade ok a la clase base únicamente después de superar ambas comprobaciones de contenido.
            fb.className = "feedback ok";
            // Distingue una resolución con contenido de una eliminación aceptada y orienta el siguiente paso en Git real.
            fb.textContent = val.trim() ? "Resultado verificado. En Git, prepara la ruta, comprueba las pruebas y continúa."
                : "Eliminación verificada. En Git, prepara la eliminación y continúa.";
        };

        // Carga el primer escenario al abrir la página.
        loadCase(0);
