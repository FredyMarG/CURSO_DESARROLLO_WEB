/**
 * Propósito: Simulador comparativo de resolución de conflictos (`HEAD` vs entrante vs base común) para el ejercicio 09.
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
        // Conecta title con el control caseTitle para leer o actualizar la vista.
        const title = document.getElementById("caseTitle");
        // Conecta headBox con el control headBox para leer o actualizar la vista.
        const headBox = document.getElementById("headBox");
        // Conecta inBox con el control inBox para leer o actualizar la vista.
        const inBox = document.getElementById("inBox");
        // Conecta fb con el control fb para leer o actualizar la vista.
        const fb = document.getElementById("fb");

        /** Carga el escenario elegido en la vista comparativa, base común y editor. */
        function loadCase(idx) {
            // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
            active = idx;
            // Calcula c a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
            const c = CASES[idx];
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            title.textContent = c.title;
            // Textos de base común y objetivo para los primeros 3 escenarios.
            const bases = ["const PORT = 5000;", ":root { --primary: #667085; }", "// Operaciones compartidas"];
            // Conserva el orden de los elementos de goals para recorrerlos sin alterar su secuencia.
            const goals = ["Permite la variable de entorno y conserva 3000 como valor por defecto.",
                "Conserva el color entrante o combínalo como acento sin sustituir el color actual.",
                "Conserva ambas funciones sin cambiar su comportamiento."];
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            document.getElementById("baseBox").textContent = "Base:\n" + (c.base ?? bases[idx]);
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            document.getElementById("caseGoal").textContent = c.goal ?? goals[idx];
            // Habilita nuevamente el editor y el botón de verificación (por si se había abortado antes).
            editor.disabled = false;
            document.getElementById("verifyBtn").disabled = false;
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            headBox.textContent = c.head;
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            inBox.textContent = c.incoming;
            // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
            editor.value = c.code;
            // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
            fb.className = "feedback";
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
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
            // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
            editor.value = CASES[active].optHead;
            // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
            editor.disabled = true;
            document.getElementById("verifyBtn").disabled = true;
            // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
            fb.className = "feedback";
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            fb.textContent = "Fusión abortada. Se restauró el contenido de la rama actual.";
        };
        // Botones rápidos para cargar en el editor la versión local, entrante o combinada.
        document.getElementById("pickHead").onclick = () => { editor.value = CASES[active].optHead; };
        // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
        document.getElementById("pickIn").onclick = () => { editor.value = CASES[active].optIn; };
        // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
        document.getElementById("pickBoth").onclick = () => { editor.value = CASES[active].optBoth; };

        // Verifica que no queden marcadores de conflicto y se cumpla el resultado esperado.
        document.getElementById("verifyBtn").onclick = () => {
            // Calcula val a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
            const val = editor.value;
            // Detecta si aún existen líneas iniciadas por marcadores estándar de Git (`<<<<<<<`, `=======`, `>>>>>>>`).
            const hasMarkers = /^(<<<<<<<|=======|>>>>>>>)/m.test(val);
            // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio simulado.
            if (hasMarkers) {
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "feedback err";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "❌ Aún quedan marcadores de conflicto (<<<<<<<, ======= o >>>>>>>). Bórralos antes de hacer commit.";
                // Termina esta ruta porque la condición previa impide continuar.
                return;
            }
            // Calcula c a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
            const c = CASES[active];
            // Ignora sangría y líneas vacías. Cada línea con contenido conserva sus separadores y espacios internos.
            const normalize = text => text.split(/\r?\n/).map(line => line.trim()).filter(Boolean).join("\n");
            // El objetivo de color admite dos estrategias; los demás casos declaran sus alternativas de forma explícita.
            const answers = c.answers || (active === 1 ? [c.optIn, c.optBoth] : [c.optBoth]);
            // Rechaza resultados que cambien tokens o junten dos variables en una misma línea.
            if (!answers.some(answer => normalize(answer) === normalize(val))) {
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                fb.className = "feedback err";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                fb.textContent = "Ajusta la resolución al objetivo del caso y verifica de nuevo.";
                // Termina esta ruta porque la condición previa impide continuar.
                return;
            }
            // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
            fb.className = "feedback ok";
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            fb.textContent = val.trim() ? "Resultado verificado. En Git, prepara la ruta, comprueba las pruebas y continúa."
                : "Eliminación verificada. En Git, prepara la eliminación y continúa.";
        };

        // Carga el primer escenario al abrir la página.
        loadCase(0);
