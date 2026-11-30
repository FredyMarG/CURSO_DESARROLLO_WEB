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
                // Describe el estado inicial; no consulta ni modifica un repositorio real.
                state: "Working Tree: app.js (modificado, sin terminar) | Rama actual: feat/perfil",
                // Enumera las órdenes candidatas que se muestran como texto en los botones.
                opts: ["git reset --hard HEAD", "git stash push -m \"wip: perfil\"", "git rm -rf ."],
                // Índice de la respuesta esperada, empezando en cero.
                ans: 1,
                // Explicación que se muestra al acertar el criterio del caso.
                ok: "✅ Exacto: git stash guarda tus cambios en una pila temporal y deja tu carpeta limpia para cambiar de rama.",
                // Retroalimentación para orientar un nuevo intento sin ejecutar la orden.
                err: "❌ Cuidado: reset --hard o rm borrarían tu trabajo sin guardarlo."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 2: Agregaste .env por error con git add . (aún NO hiciste commit).",
                // Describe el estado inicial; no consulta ni modifica un repositorio real.
                state: "Staging Area: [.env, index.html] | Rama actual: main",
                // Enumera las órdenes candidatas que se muestran como texto en los botones.
                opts: ["git restore --staged .env", "git revert HEAD", "git push --force"],
                // Índice de la respuesta esperada, empezando en cero.
                ans: 0,
                // Explicación que se muestra al acertar el criterio del caso.
                ok: "✅ Correcto: git restore --staged saca el archivo del Staging Area sin borrarlo de tu disco.",
                // Retroalimentación para orientar un nuevo intento sin ejecutar la orden.
                err: "❌ No hay commit aún que revertir; usa git restore --staged .env."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 3: Hiciste un commit local con un mensaje erróneo y quieres deshacer el commit conservando todo en Staging.",
                // Describe el estado inicial; no consulta ni modifica un repositorio real.
                state: "Commits locales (sin push): [c1, c2 \"asdf\"]",
                // Enumera las órdenes candidatas que se muestran como texto en los botones.
                opts: ["git reset --hard HEAD~1", "git reset --soft HEAD~1", "git clone"],
                // Índice de la respuesta esperada, empezando en cero.
                ans: 1,
                // Explicación que se muestra al acertar el criterio del caso.
                ok: "✅ Perfecto: --soft mueve HEAD atrás 1 commit y deja tus cambios listos en Staging.",
                // Retroalimentación para orientar un nuevo intento sin ejecutar la orden.
                err: "❌ --hard borraría tus cambios locales; --soft los conserva en Staging."
            },
            {
                // Nombra el escenario que el estudiante reconoce en los controles.
                title: "Caso 4: Un commit con un bug YA se subió a main en GitHub y otros compañeros ya hicieron pull.",
                // Describe el estado inicial; no consulta ni modifica un repositorio real.
                state: "origin/main: [c1, c2(bug), c3] — Rama compartida",
                // Enumera las órdenes candidatas que se muestran como texto en los botones.
                opts: ["git reset --hard HEAD~2", "git revert <hash-c2>", "git rebase -i HEAD~3"],
                // Índice de la respuesta esperada, empezando en cero.
                ans: 1,
                // Explicación que se muestra al acertar el criterio del caso.
                ok: "✅ Muy bien: git revert crea un nuevo commit inverso sin reescribir la historia compartida.",
                // Retroalimentación para orientar un nuevo intento sin ejecutar la orden.
                err: "❌ En ramas compartidas ya subidas, nunca reescribas historia con reset o rebase; usa git revert."
            }
        ];

        // Contenedor principal donde se insertarán los bloques de cada escenario.
        const area = document.getElementById("quizArea");
        // Renderiza todos los escenarios interactivos en orden.
        SCENARIOS.forEach((sc, idx) => {
            // Bloque contenedor de un caso individual con separador visual excepto en el último.
            const box = document.createElement("div");
            // Separa cada pregunta de la siguiente con 22px de margen externo.
            box.style.marginBottom = "22px";
            // Reserva 18px de espacio interior debajo de las opciones y la retroalimentación.
            box.style.paddingBottom = "18px";
            // Dibuja un separador solo si existe otra pregunta después; idx comienza en cero.
            box.style.borderBottom = idx < SCENARIOS.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none";
            // Construye el encabezado y estado a partir de constantes del banco; las respuestas del usuario no se insertan como HTML.
            box.innerHTML = `<h2 style="font-size:1.05rem;">${sc.title}</h2><div class="state-box">${sc.state}</div>`;
            // Elemento de retroalimentación debajo de las opciones de respuesta.
            const fb = document.createElement("div");
            // Vincula el contenedor de retroalimentación con sus reglas CSS.
            fb.className = "fb";
            // Crea un botón por cada comando candidato definido en `sc.opts`.
            sc.opts.forEach((optText, oIdx) => {
                // Botón de opción sin envío de formulario.
                const btn = document.createElement("button");
                // Evita el envío accidental de un formulario si el botón se reutiliza dentro de uno.
                btn.type = "button";
                // Asigna la clase común que permite estilizar y localizar las opciones de este caso.
                btn.className = "opt";
                // Asigna la descripción de la decisión al botón que ejecutará esa alternativa de recuperación.
                btn.textContent = optText;
                // Evalúa si el índice pulsado coincide con la respuesta correcta `sc.ans`.
                btn.onclick = () => {
                    // Limpia marcas previas de acierto/error en los botones del mismo caso.
                    box.querySelectorAll(".opt").forEach(b => b.classList.remove("ok", "err"));
                    // Compara índices numéricos con igualdad estricta; la decisión no depende del texto ni ejecuta Git.
                    const right = oIdx === sc.ans;
                    // Marca el botón con clase `ok` (verde) o `err` (rojo).
                    btn.classList.add(right ? "ok" : "err");
                    // Muestra la explicación correspondiente y ajusta el color del mensaje.
                    fb.textContent = right ? sc.ok : sc.err;
                    // Refuerza visualmente el resultado; el mensaje textual también distingue acierto y error.
                    fb.style.color = right ? "#6ee7b7" : "#fca5a5";
                };
                // Añade cada botón al caso en el mismo orden que las opciones del arreglo.
                box.appendChild(btn);
            });
            // Coloca el mensaje después de todas las opciones para mantener la secuencia de lectura.
            box.appendChild(fb);
            // Inserta el caso completo en quizArea una vez construidos sus controles.
            area.appendChild(box);
        });
