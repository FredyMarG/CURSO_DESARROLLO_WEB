/* Interfaz de 11-recuperacion-con-stash-reset-y-reflog. Conecta las decisiones de recuperación con la evidencia inicial y final de cada incidente. */
        "use strict"; // Activa el modo estricto de JavaScript

        // Casos reales de rescate en Git
        const SCENARIOS = [
            {
                title: "Caso 1: Debes cambiar urgente a otra rama, pero tienes cambios a medias sin commit.",
                state: "Working Tree: app.js (modificado, sin terminar) | Rama actual: feat/perfil",
                opts: ["git reset --hard HEAD", "git stash push -m \"wip: perfil\"", "git rm -rf ."],
                ans: 1,
                ok: "✅ Exacto: git stash guarda tus cambios en una pila temporal y deja tu carpeta limpia para cambiar de rama.",
                err: "❌ Cuidado: reset --hard o rm borrarían tu trabajo sin guardarlo."
            },
            {
                title: "Caso 2: Agregaste .env por error con git add . (aún NO hiciste commit).",
                state: "Staging Area: [.env, index.html] | Rama actual: main",
                opts: ["git restore --staged .env", "git revert HEAD", "git push --force"],
                ans: 0,
                ok: "✅ Correcto: git restore --staged saca el archivo del Staging Area sin borrarlo de tu disco.",
                err: "❌ No hay commit aún que revertir; usa git restore --staged .env."
            },
            {
                title: "Caso 3: Hiciste un commit local con un mensaje erróneo y quieres deshacer el commit conservando todo en Staging.",
                state: "Commits locales (sin push): [c1, c2 \"asdf\"]",
                opts: ["git reset --hard HEAD~1", "git reset --soft HEAD~1", "git clone"],
                ans: 1,
                ok: "✅ Perfecto: --soft mueve HEAD atrás 1 commit y deja tus cambios listos en Staging.",
                err: "❌ --hard borraría tus cambios locales; --soft los conserva en Staging."
            },
            {
                title: "Caso 4: Un commit con un bug YA se subió a main en GitHub y otros compañeros ya hicieron pull.",
                state: "origin/main: [c1, c2(bug), c3] — Rama compartida",
                opts: ["git reset --hard HEAD~2", "git revert <hash-c2>", "git rebase -i HEAD~3"],
                ans: 1,
                ok: "✅ Muy bien: git revert crea un nuevo commit inverso sin reescribir la historia compartida.",
                err: "❌ En ramas compartidas ya subidas, nunca reescribas historia con reset o rebase; usa git revert."
            }
        ];

        // Referencia o variable de estado local
        const area = document.getElementById("quizArea");
        // Renderiza todos los escenarios interactivos
        SCENARIOS.forEach((sc, idx) => {
            // Referencia o variable de estado local
            const box = document.createElement("div");
            box.style.marginBottom = "22px";
            box.style.paddingBottom = "18px";
            box.style.borderBottom = idx < SCENARIOS.length - 1 ? "1px solid rgba(255,255,255,0.08)" : "none";
            box.innerHTML = `<h2 style="font-size:1.05rem;">${sc.title}</h2><div class="state-box">${sc.state}</div>`;
            // Referencia o variable de estado local
            const fb = document.createElement("div");
            fb.className = "fb";
            sc.opts.forEach((optText, oIdx) => {
                // Referencia o variable de estado local
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "opt";
                btn.textContent = optText;
                // Registra manejador de evento interactivo
                btn.onclick = () => {
                    box.querySelectorAll(".opt").forEach(b => b.classList.remove("ok", "err"));
                    // Referencia o variable de estado local
                    const right = oIdx === sc.ans;
                    btn.classList.add(right ? "ok" : "err");
                    fb.textContent = right ? sc.ok : sc.err;
                    fb.style.color = right ? "#6ee7b7" : "#fca5a5";
                };
                box.appendChild(btn);
            });
            box.appendChild(fb);
            area.appendChild(box);
        });
