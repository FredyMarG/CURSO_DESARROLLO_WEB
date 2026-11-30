/* Interfaz de 09-resolucion-de-conflictos. Compara el estado de una integración y valida la resolución que se prepara en el índice. */
        "use strict"; // Activa el modo estricto de JavaScript

        // Tres escenarios reales de conflicto con vistas separadas HEAD vs Entrante
        const CASES = [
            {
                title: "Escenario 1 de 3: config.js (Puerto del servidor)",
                head: "HEAD (main):\nconst PORT = 3000;\nexport default { PORT };",
                incoming: "feat/produccion:\nconst PORT = process.env.PORT || 8080;\nexport default { PORT };",
                code: "<<<<<<< HEAD\nconst PORT = 3000;\n=======\nconst PORT = process.env.PORT || 8080;\n>>>>>>> feat/produccion\nexport default { PORT };",
                optHead: "const PORT = 3000;\nexport default { PORT };",
                optIn: "const PORT = process.env.PORT || 8080;\nexport default { PORT };",
                optBoth: "const PORT = process.env.PORT || 3000;\nexport default { PORT };",
                mustContain: ["PORT", "export default"]
            },
            {
                title: "Escenario 2 de 3: styles.css (Color primario)",
                head: "HEAD (main):\n:root {\n  --primary: #38bdf8;\n}",
                incoming: "feat/tema-node:\n:root {\n  --primary: #10b981;\n}",
                code: ":root {\n<<<<<<< HEAD\n  --primary: #38bdf8;\n=======\n  --primary: #10b981;\n>>>>>>> feat/tema-node\n}",
                optHead: ":root {\n  --primary: #38bdf8;\n}",
                optIn: ":root {\n  --primary: #10b981;\n}",
                optBoth: ":root {\n  --primary: #38bdf8;\n  --accent: #10b981;\n}",
                mustContain: ["--primary:", ":root"]
            },
            {
                title: "Escenario 3 de 3: app.js (Combinar ambas funciones)",
                head: "HEAD (main):\nexport function sumar(a, b) { return a + b; }",
                incoming: "feat/resta:\nexport function restar(a, b) { return a - b; }",
                code: "<<<<<<< HEAD\nexport function sumar(a, b) { return a + b; }\n=======\nexport function restar(a, b) { return a - b; }\n>>>>>>> feat/resta",
                optHead: "export function sumar(a, b) { return a + b; }",
                optIn: "export function restar(a, b) { return a - b; }",
                optBoth: "export function sumar(a, b) { return a + b; }\nexport function restar(a, b) { return a - b; }",
                mustContain: ["sumar", "restar"]
            }
        ];

        // Referencia o variable de estado local
        let active = 0;
        CASES.push(
            {"title":"4. Conflicto add/add en .env.example","base":"(sin ruta)","head":"PORT=3000","incoming":"LOG_LEVEL=info","code":"<<<<<<< HEAD\nPORT=3000\n=======\nLOG_LEVEL=info\n>>>>>>> feature","optHead":"PORT=3000","optIn":"LOG_LEVEL=info","optBoth":"PORT=3000\nLOG_LEVEL=info","answers":["PORT=3000\nLOG_LEVEL=info","LOG_LEVEL=info\nPORT=3000"],"goal":"Conserva las dos variables de ejemplo. El orden es libre."},
            {"title":"5. Conflicto modify/delete en compat.txt","base":"versión=1","head":"versión=2","incoming":"(archivo eliminado)","code":"versión=2","optHead":"versión=2","optIn":"","optBoth":"versión=2","answers":["versión=2",""],"goal":"Mantén la versión revisada o elimina el archivo. Vaciar el editor representa preparar la eliminación."}
        );
        // Referencia o variable de estado local
        const editor = document.getElementById("editor");
        // Referencia o variable de estado local
        const title = document.getElementById("caseTitle");
        // Referencia o variable de estado local
        const headBox = document.getElementById("headBox");
        // Referencia o variable de estado local
        const inBox = document.getElementById("inBox");
        // Referencia o variable de estado local
        const fb = document.getElementById("fb");

        // Carga el escenario elegido en la vista comparativa y el editor
        function loadCase(idx) {
            active = idx;
            // Referencia o variable de estado local
            const c = CASES[idx];
            title.textContent = c.title;
            const bases = ["const PORT = 5000;", ":root { --primary: #667085; }", "// Operaciones compartidas"];
            const goals = ["Permite la variable de entorno y conserva 3000 como valor por defecto.",
                "Conserva el color entrante o combínalo como acento sin sustituir el color actual.",
                "Conserva ambas funciones sin cambiar su comportamiento."];
            document.getElementById("baseBox").textContent = "Base:\n" + (c.base ?? bases[idx]);
            document.getElementById("caseGoal").textContent = c.goal ?? goals[idx];
            editor.disabled = false;
            document.getElementById("verifyBtn").disabled = false;
            headBox.textContent = c.head;
            inBox.textContent = c.incoming;
            editor.value = c.code;
            fb.className = "feedback";
            fb.textContent = "";
            document.querySelectorAll("[data-case]").forEach((b, i) => b.classList.toggle("active", i === idx));
        }

        // Registra manejador de evento interactivo
        document.querySelectorAll("[data-case]").forEach(b => b.onclick = () => loadCase(Number(b.dataset.case)));
        // Registra manejador de evento interactivo
        document.getElementById("resetBtn").onclick = () => loadCase(active);
        document.getElementById("abortBtn").onclick = () => {
            editor.value = CASES[active].optHead;
            editor.disabled = true;
            document.getElementById("verifyBtn").disabled = true;
            fb.className = "feedback";
            fb.textContent = "Fusión abortada. Se restauró el contenido de la rama actual.";
        };
        // Registra manejador de evento interactivo
        document.getElementById("pickHead").onclick = () => { editor.value = CASES[active].optHead; };
        // Registra manejador de evento interactivo
        document.getElementById("pickIn").onclick = () => { editor.value = CASES[active].optIn; };
        // Registra manejador de evento interactivo
        document.getElementById("pickBoth").onclick = () => { editor.value = CASES[active].optBoth; };

        // Verifica que no queden marcadores y se conserve el código válido
        document.getElementById("verifyBtn").onclick = () => {
            // Referencia o variable de estado local
            const val = editor.value;
            // Referencia o variable de estado local
            const hasMarkers = /^(<<<<<<<|=======|>>>>>>>)/m.test(val);
            if (hasMarkers) {
                fb.className = "feedback err";
                fb.textContent = "❌ Aún quedan marcadores de conflicto (<<<<<<<, ======= o >>>>>>>). Bórralos antes de hacer commit.";
                return;
            }
            const c = CASES[active];
            const compact = text => text.replace(/\s+/g, "");
            const answers = c.answers || (active === 1 ? [c.optIn, c.optBoth] : [c.optBoth]);
            if (!answers.some(answer => compact(answer) === compact(val))) {
                fb.className = "feedback err";
                fb.textContent = "Ajusta la resolución al objetivo del caso y verifica de nuevo.";
                return;
            }
            fb.className = "feedback ok";
            fb.textContent = val.trim() ? "Resultado verificado. En Git, prepara la ruta, comprueba las pruebas y continúa."
                : "Eliminación verificada. En Git, prepara la eliminación y continúa.";
        };

        loadCase(0);
