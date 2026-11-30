/**
 * Propósito: Cuestionario interactivo de decisiones de recuperación en Git (`stash`, `restore --staged`, `reset --soft` y `revert`).
 * Responsabilidades: Renderizar 4 escenarios clínicos de error frecuente, evaluar la opción seleccionada
 * por el estudiante y mostrar retroalimentación inmediata explicando el impacto de cada comando.
 * Dependencias: DOM `#quizArea`.
 */
        "use strict"; // Activa el modo estricto de JavaScript

        // Casos reales de rescate en Git con su estado inicial, opciones y retroalimentación pedagógica.
        const SCENARIOS = [
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 1: Debes cambiar urgente a otra rama, pero tienes cambios a medias sin commit.",
                state: "Working Tree: app.js (modificado, sin terminar) | Rama actual: feat/perfil",
                opts: ["git reset --hard HEAD", "git stash push -m \"wip: perfil\"", "git rm -rf ."],
                ans: 1,
                ok: "✅ Exacto: git stash guarda tus cambios en una pila temporal y deja tu carpeta limpia para cambiar de rama.",
                err: "❌ Cuidado: reset --hard o rm borrarían tu trabajo sin guardarlo."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 2: Agregaste .env por error con git add . (aún NO hiciste commit).",
                state: "Staging Area: [.env, index.html] | Rama actual: main",
                opts: ["git restore --staged .env", "git revert HEAD", "git push --force"],
                ans: 0,
                ok: "✅ Correcto: git restore --staged saca el archivo del Staging Area sin borrarlo de tu disco.",
                err: "❌ No hay commit aún que revertir; usa git restore --staged .env."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 3: Hiciste un commit local con un mensaje erróneo y quieres deshacer el commit conservando todo en Staging.",
                state: "Commits locales (sin push): [c1, c2 \"asdf\"]",
                opts: ["git reset --hard HEAD~1", "git reset --soft HEAD~1", "git clone"],
                ans: 1,
                ok: "✅ Perfecto: --soft mueve HEAD atrás 1 commit y deja tus cambios listos en Staging.",
                err: "❌ --hard borraría tus cambios locales; --soft los conserva en Staging."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 4: Un commit con un bug YA se subió a main en GitHub y otros compañeros ya hicieron pull.",
                state: "origin/main: [c1, c2(bug), c3] — Rama compartida",
                opts: ["git reset --hard HEAD~2", "git revert <hash-c2>", "git rebase -i HEAD~3"],
                ans: 1,
                ok: "✅ Muy bien: git revert crea un nuevo commit inverso sin reescribir la historia compartida.",
                err: "❌ En ramas compartidas ya subidas, nunca reescribas historia con reset o rebase; usa git revert."
            }
        ];

        // Contenedor principal donde se insertarán los bloques de cada escenario.
        const area = document.getElementById("quizArea");
        // Renderiza todos los escenarios interactivos en orden.
        SCENARIOS.forEach((sc, idx) => {
            // Bloque contenedor de un caso individual con separador visual excepto en el último.
            const box = document.createElement("div");
            // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
            box.style.marginBottom = "22px";
            // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
            box.style.paddingBottom = "18px";
            // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
            box.style.borderBottom = idx < SCENARIOS.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none";
            // Muestra el título del caso y la caja de estado del repositorio.
            box.innerHTML = `<h2 style="font-size:1.05rem;">${sc.title}</h2><div class="state-box">${sc.state}</div>`;
            // Elemento de retroalimentación debajo de las opciones de respuesta.
            const fb = document.createElement("div");
            // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
            fb.className = "fb";
            // Crea un botón por cada comando candidato definido en `sc.opts`.
            sc.opts.forEach((optText, oIdx) => {
                // Botón de opción sin envío de formulario.
                const btn = document.createElement("button");
                // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
                btn.type = "button";
                // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
                btn.className = "opt";
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                btn.textContent = optText;
                // Evalúa si el índice pulsado coincide con la respuesta correcta `sc.ans`.
                btn.onclick = () => {
                    // Limpia marcas previas de acierto/error en los botones del mismo caso.
                    box.querySelectorAll(".opt").forEach(b => b.classList.remove("ok", "err"));
                    // Comprueba si la opción elegida es la esperada.
                    const right = oIdx === sc.ans;
                    // Marca el botón con clase `ok` (verde) o `err` (rojo).
                    btn.classList.add(right ? "ok" : "err");
                    // Muestra la explicación correspondiente y ajusta el color del mensaje.
                    fb.textContent = right ? sc.ok : sc.err;
                    // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
                    fb.style.color = right ? "#6ee7b7" : "#fca5a5";
                };
                // Monta los nodos preparados para que aparezcan en la región correspondiente.
                box.appendChild(btn);
            });
            // Monta los nodos preparados para que aparezcan en la región correspondiente.
            box.appendChild(fb);
            // Monta los nodos preparados para que aparezcan en la región correspondiente.
            area.appendChild(box);
        });
