/**
 * Propósito: Controlador de la terminal interactiva simulada del ejercicio 03 (`Simulador de Terminal Git`).
 * Responsabilidades: Restaurar el diario de comandos y ediciones desde `localStorage`, evaluar las
 * 5 misiones progresivas, gestionar el historial navegable con flechas arriba/abajo, permitir editar
 * o eliminar archivos simulados y renderizar el diccionario buscable de comandos Git.
 * Dependencias: `window.CursoGit` (`../../Recursos/JS/git-simulator.js`), DOM de la terminal y `localStorage`.
 */
        "use strict"; // Activa el modo estricto de JavaScript

        // Referencia al motor compartido de simulación Git en memoria.
        const model = window.CursoGit;
        // Crea un repositorio limpio sin inicializar al iniciar la sesión.
        let state = model.initial();
        // Clave de `localStorage` para conservar el diario de comandos y ediciones válidas.
        const storageKey = 'curso_git_terminal_journal_v1';
        // Bitácora en memoria con las operaciones aceptadas para re-ejecutarlas al recargar.
        const journal = [];
        try {
            // Lee el historial persistido y lo valida paso a paso contra el simulador.
            const saved = JSON.parse(localStorage.getItem(storageKey));
            // Acepta arreglos de hasta 150 entradas para evitar bloqueos de memoria.
            if (Array.isArray(saved) && saved.length <= 150) {
                for (const entry of saved) {
                    // Si es una cadena de comando dentro del límite, la ejecuta en el simulador.
                    if (typeof entry === 'string' && entry.length <= 512) {
                        const result = model.execute(state, entry);
                        if (result.ok) { state = result.state; journal.push(entry); }
                    // Si es una edición/eliminación de archivo permitido, la aplica al árbol de trabajo simulado.
                    } else if (entry && ['index.html', 'app.js', 'notas.txt'].includes(entry.file)
                        && (entry.value === null || (typeof entry.value === 'string' && entry.value.length <= 4000))) {
                        state = model.edit(state, entry.file, entry.value);
                        journal.push(entry);
                    }
                }
            }
        } catch { /* Conserva un escenario utilizable si el almacenamiento no está disponible. */ }

        // Lista ordenada de las 5 misiones prácticas que evalúan el progreso del estudiante.
        const missions = [
            ['Inicializa el repositorio', () => state.initialized],
            ['Prepara index.html y app.js', () => ['index.html', 'app.js'].every(file =>
                Object.hasOwn(state.index, file) || Object.hasOwn(model.snapshot(state), file))],
            ['Crea el primer commit', () => Object.keys(state.commits).length > 0],
            ['Crea y activa otra rama', () => Object.keys(state.branches).length > 1 && !!state.branch && state.branch !== 'main'],
            ['Consulta el historial de la rama', () => state.viewedLog]
        ];
        // Referencias a los contenedores de salida, entrada, lista de misiones y estado en vivo.
        const termOut = document.getElementById('termOut');
        const cmdInput = document.getElementById('cmdInput');
        const missionsEl = document.getElementById('missions');
        const liveState = document.getElementById('liveState');
        // Historial en memoria para navegar comandos anteriores con ArrowUp / ArrowDown.
        const commandHistory = [];
        let cursor = 0;

        /** Agrega una entrada opcional al diario y lo guarda en `localStorage` respetando el tope de 150. */
        function save(entry) {
            if (entry !== undefined) journal.push(entry);
            if (journal.length > 150) {
                printLine('Límite del historial guardado. Puedes continuar en esta sesión.');
                return;
            }
            try { localStorage.setItem(storageKey, JSON.stringify(journal)); } catch { /* La terminal sigue disponible. */ }
        }

        /** Imprime una línea de texto seguro en la consola simulada y desplaza el scroll al final. */
        function printLine(text, color = '#e2e8f0') {
            const line = document.createElement('div');
            line.style.color = color;
            line.style.whiteSpace = 'pre-wrap';
            line.textContent = text;
            termOut.append(line);
            termOut.scrollTop = termOut.scrollHeight;
        }

        /** Actualiza la lista de misiones, barra de progreso, banner de logro y resumen de áreas de Git. */
        function renderUI() {
            const progress = missions.map(([, check]) => check());
            missionsEl.replaceChildren(...missions.map(([label], index) => {
                const row = document.createElement('p');
                row.textContent = (progress[index] ? 'Completada: ' : 'Pendiente: ') + label;
                return row;
            }));
            const done = progress.filter(Boolean).length;
            document.getElementById('missionCount').textContent = done + '/' + missions.length;
            document.getElementById('progressFill').style.width = (100 * done / missions.length) + '%';
            document.getElementById('winBanner').style.display = done === missions.length ? 'block' : 'none';
            liveState.textContent = [
                'HEAD: ' + (state.branch ?? model.head(state)),
                'Disco: ' + (Object.keys(state.disk).join(', ') || '(vacío)'),
                'Índice: ' + (Object.keys(state.index).join(', ') || '(vacío)'),
                'Snapshot HEAD: ' + (Object.keys(model.snapshot(state)).join(', ') || '(sin archivos)'),
                'Estado: ' + (model.status(state).join(' · ') || 'limpio')
            ].join('\n');
        }

        /** Procesa un comando ingresado, actualiza el historial y refleja la salida en consola y panel lateral. */
        function runCommand(command) {
            commandHistory.push(command);
            cursor = commandHistory.length;
            if (command === 'clear') {
                termOut.replaceChildren();
                return;
            }
            printLine('$ ' + command, '#38bdf8');
            if (command === 'help') {
                printLine('Comandos: git init; git status -s; git add . o ruta; git diff --cached; git rm --cached ruta; git restore --staged -- ruta; git commit -m "mensaje"; git log; git branch; git switch -c rama; git switch rama; git switch --detach c001.');
                return;
            }
            const result = model.execute(state, command);
            state = result.state;
            if (result.ok) save(command);
            printLine(result.message, result.ok ? '#e2e8f0' : '#fca5a5');
            renderUI();
        }

        // Envía el comando escrito al pulsar Enter o el botón de envío.
        document.getElementById('cmdForm').addEventListener('submit', event => {
            event.preventDefault();
            const command = cmdInput.value.trim();
            if (!command) return;
            cmdInput.value = '';
            runCommand(command);
        });
        // Permite recorrer comandos previos con las flechas arriba y abajo dentro del campo de entrada.
        cmdInput.addEventListener('keydown', event => {
            if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
            if (!commandHistory.length) return;
            event.preventDefault();
            cursor = Math.max(0, Math.min(commandHistory.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
            cmdInput.value = commandHistory[cursor] || '';
        });
        // Conecta los botones rápidos de sugerencia de comandos (`.chip[data-cmd]`).
        document.querySelectorAll('.chip[data-cmd]').forEach(button => {
            button.addEventListener('click', () => runCommand(button.dataset.cmd));
        });
        // Aplica ediciones manuales del editor de archivo al árbol de trabajo simulado.
        document.getElementById('editFile').addEventListener('click', () => {
            const file = document.getElementById('pathEditor').value;
            const value = document.getElementById('fileEditor').value;
            state = model.edit(state, file, value);
            save({ file, value });
            printLine('Edición en el árbol de trabajo: ' + file);
            renderUI();
        });
        // Simula la eliminación física del archivo seleccionado en el árbol de trabajo.
        document.getElementById('deleteFile').addEventListener('click', () => {
            const file = document.getElementById('pathEditor').value;
            state = model.edit(state, file, null);
            save({ file, value: null });
            printLine('Eliminación simulada en disco: ' + file);
            renderUI();
        });
        // Reinicia el repositorio simulado, la bitácora y la consola manteniendo el foco en la entrada.
        document.getElementById('resetTerminal').addEventListener('click', () => {
            state = model.initial();
            journal.length = 0;
            save();
            commandHistory.length = 0;
            cursor = 0;
            termOut.replaceChildren();
            cmdInput.value = '';
            printLine('Repositorio de práctica reiniciado.');
            renderUI();
            cmdInput.focus();
        });

        // Diccionario buscable de comandos Git esenciales con nivel de impacto y riesgo.
        const GIT_DICTIONARY = [
            { cmd: "git status -s", impact: "Solo lectura", risk: "low", desc: "Muestra estado compacto de Working Tree y Staging Area.", ex: "git status -s" },
            { cmd: "git restore --staged -- <ruta>", impact: "Staging Area", risk: "low", desc: "Saca un archivo o eliminación preparada del índice sin tocar el disco.", ex: "git restore --staged -- app.js" },
            { cmd: "git diff --cached --name-status", impact: "Solo lectura", risk: "low", desc: "Lista qué rutas están agregadas (A), modificadas (M) o eliminadas (D) en Staging.", ex: "git diff --cached --name-status" },
            { cmd: "git switch -c <rama>", impact: "HEAD / Ramas", risk: "low", desc: "Crea una nueva rama desde el commit actual y cambia a ella.", ex: "git switch -c feat/login" },
            { cmd: "git stash push -m \"...\"", impact: "Working & Staging", risk: "low", desc: "Guarda temporalmente cambios sin commit en una pila local.", ex: "git stash push -m \"wip: modal\"" },
            { cmd: "git revert <hash>", impact: "Historial (seguro)", risk: "med", desc: "Crea un nuevo commit inverso sin reescribir historia pública.", ex: "git revert a1b2c3d" },
            { cmd: "git reset --hard <ref>", impact: "HEAD + Staging + Disco", risk: "high", desc: "Descarta cambios locales y mueve HEAD; verifica antes con git reflog.", ex: "git reset --hard HEAD~1" },
            { cmd: "git bisect start / bad / good", impact: "HEAD (Detached)", risk: "low", desc: "Búsqueda binaria para localizar el primer commit que introdujo un bug.", ex: "git bisect start" },
            { cmd: "git cat-file -p HEAD", impact: "Solo lectura", risk: "low", desc: "Inspecciona objetos internos (commit, tree, blob) en .git/objects.", ex: "git cat-file -p HEAD" }
        ];

        // Crea e inserta la tarjeta del diccionario de comandos al final del contenedor `.wrap`.
        const dictWrap = document.createElement("section");
        dictWrap.className = "card dict-card";
        dictWrap.setAttribute("aria-label", "Diccionario de comandos Git");
        dictWrap.innerHTML = `
            <div class="dict-head">
                <h2>📖 Diccionario Buscable de Comandos Git</h2>
                <input type="search" id="dictSearch" class="dict-search" placeholder="Filtrar comando (ej. restore, bisect, stash)..." aria-label="Filtrar comandos Git" />
            </div>
            <div class="dict-grid" id="dictGrid"></div>
        `;
        document.querySelector(".wrap").appendChild(dictWrap);

        // Referencias al campo de filtrado y la rejilla del diccionario.
        const dictSearch = document.getElementById("dictSearch");
        const dictGrid = document.getElementById("dictGrid");

        /** Filtra y renderiza las tarjetas del diccionario según el texto buscado. */
        function renderDictionary(q = "") {
            const term = q.trim().toLowerCase();
            const items = GIT_DICTIONARY.filter(item =>
                !term || item.cmd.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term)
            );
            dictGrid.innerHTML = items.map(item => `
                <article class="dict-item">
                    <code>${item.cmd}</code>
                    <span class="dict-risk risk-${item.risk}">Impacto: ${item.impact} · Riesgo ${item.risk === "low" ? "Bajo" : item.risk === "med" ? "Medio" : "Alto"}</span>
                    <p>${item.desc}</p>
                    <p style="color:#94a3b8;font-family:'Fira Code',monospace;font-size:.78rem;">Ej: ${item.ex}</p>
                </article>
            `).join("");
        }

        // Filtra en vivo al escribir en el buscador del diccionario.
        dictSearch.addEventListener("input", () => renderDictionary(dictSearch.value));
        // Renderiza el diccionario completo al cargar la página.
        renderDictionary();

        // Muestra el mensaje inicial de bienvenida y pinta el estado inicial de misiones.
        printLine("Bienvenido al simulador Git. Escribe 'git init' o pulsa un comando sugerido.", "#94a3b8");
        renderUI();
