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
        // try/catch permite iniciar una sesión nueva si localStorage está bloqueado o JSON.parse encuentra un diario inválido.
        try {
            // Lee el historial persistido y lo valida paso a paso contra el simulador.
            const saved = JSON.parse(localStorage.getItem(storageKey));
            // Acepta arreglos de hasta 150 entradas para evitar bloqueos de memoria.
            if (Array.isArray(saved) && saved.length <= 150) {
                // Reconstruye cada acción desde un repositorio inicial y conserva el orden de los cambios.
                for (const entry of saved) {
                    // Si es una cadena de comando dentro del límite, la ejecuta en el simulador.
                    if (typeof entry === 'string' && entry.length <= 512) {
                        // Las cadenas guardadas se interpretan de nuevo con las reglas actuales del simulador.
                        const result = model.execute(state, entry);
                        // Solo conserva operaciones que el modelo pudo reproducir.
                        if (result.ok) { state = result.state; journal.push(entry); }
                    // Si es una edición/eliminación de archivo permitido, la aplica al árbol de trabajo simulado.
                    } else if (entry && ['index.html', 'app.js', 'notas.txt'].includes(entry.file)
                        && (entry.value === null || (typeof entry.value === 'string' && entry.value.length <= 4000))) {
                        // Las ediciones guardan ruta y contenido además de las órdenes, porque el disco puede cambiar fuera de la terminal.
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
        // Obtiene el input una sola vez; su propiedad value contiene el comando escrito, no el atributo HTML inicial.
        const cmdInput = document.getElementById('cmdInput');
        // Conserva la referencia al contenedor donde replaceChildren reconstruye las cinco misiones.
        const missionsEl = document.getElementById('missions');
        // Referencia el panel cuyo textContent mostrará disco, índice, HEAD y estado sin interpretar HTML.
        const liveState = document.getElementById('liveState');
        // Historial en memoria para navegar comandos anteriores con ArrowUp / ArrowDown.
        const commandHistory = [];
        // El cursor empieza en cero porque todavía no existen comandos en el historial de teclado.
        let cursor = 0;

        /** Agrega una entrada opcional al diario y lo guarda en `localStorage` respetando el tope de 150. */
        function save(entry) {
            // Agrega una acción solo cuando la operación produjo un cambio que se puede reconstruir.
            if (entry !== undefined) journal.push(entry);
            // Evita que el historial de reconstrucción crezca sin límite durante una sesión de práctica prolongada.
            if (journal.length > 150) {
                printLine('Límite del historial guardado. Puedes continuar en esta sesión.');
                // Termina esta ruta porque la condición previa impide continuar.
                return;
            }
            try { localStorage.setItem(storageKey, JSON.stringify(journal)); } catch { /* La terminal sigue disponible. */ }
        }

        /** Imprime una línea de texto seguro en la consola simulada y desplaza el scroll al final. */
        function printLine(text, color = '#e2e8f0') {
            // createElement crea un div desconectado; se configura antes de insertarlo con append.
            const line = document.createElement('div');
            // Usa el color asociado a una salida correcta, una explicación o un rechazo.
            line.style.color = color;
            // Respeta espacios y saltos para que comandos y estados se puedan comparar visualmente.
            line.style.whiteSpace = 'pre-wrap';
            // La respuesta del modelo se muestra como texto literal, incluidos los signos de la terminal.
            line.textContent = text;
            // Inserta la nueva línea al final para seguir la secuencia de comandos.
            termOut.append(line);
            // Mantiene visible la última respuesta al llegar al final de la superficie desplazable.
            termOut.scrollTop = termOut.scrollHeight;
        }

        /** Actualiza la lista de misiones, barra de progreso, banner de logro y resumen de áreas de Git. */
        function renderUI() {
            // Cada comprobación devuelve un booleano a partir del repositorio actual.
            const progress = missions.map(([, check]) => check());
            // Reemplaza los indicadores a la vez para que todas las misiones reflejen el mismo estado.
            missionsEl.replaceChildren(...missions.map(([label], index) => {
                // Crea un párrafo independiente para cada misión; map devuelve esos nodos en el orden del arreglo.
                const row = document.createElement('p');
                // Añade una palabra de estado que se puede leer aunque no se distinga el color.
                row.textContent = (progress[index] ? 'Completada: ' : 'Pendiente: ') + label;
                // Entrega la fila ya preparada para que replaceChildren la coloque en el orden de las misiones.
                return row;
            }));
            // Cuenta las condiciones verdaderas en lugar de contar órdenes enviadas.
            const done = progress.filter(Boolean).length;
            // Muestra el numerador y el total para que el progreso tenga una escala comprensible.
            document.getElementById('missionCount').textContent = done + '/' + missions.length;
            // Convierte la proporción de misiones satisfechas en el ancho porcentual del relleno.
            document.getElementById('progressFill').style.width = (100 * done / missions.length) + '%';
            // Revela el enlace al reto de terminal real cuando las cinco condiciones del simulador se cumplen.
            document.getElementById('winBanner').style.display = done === missions.length ? 'block' : 'none';
            // Agrupa los datos del repositorio necesarios para predecir el efecto del siguiente comando.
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
            // Recuerda incluso órdenes rechazadas para que el estudiante pueda recuperarlas y corregirlas con las flechas.
            commandHistory.push(command);
            // Deja el cursor después de la última entrada para que la primera flecha hacia arriba recupere la más reciente.
            cursor = commandHistory.length;
            // Clear limpia la ventana de salida, independientemente del estado del repositorio.
            if (command === 'clear') {
                // Elimina las líneas de la consola sin modificar commits, índice o historial de teclas.
                termOut.replaceChildren();
                // Evita pasar clear al modelo porque solo limpia la presentación.
                return;
            }
            // Hace visible la orden antes del resultado para poder comparar causa y efecto en la salida.
            printLine('$ ' + command, '#38bdf8');
            // Help responde desde los comandos de esta práctica sin escribir en el índice.
            if (command === 'help') {
                printLine('Comandos: git init; git status -s; git add . o ruta; git diff --cached; git rm --cached ruta; git restore --staged -- ruta; git commit -m "mensaje"; git log; git branch; git switch -c rama; git switch rama; git switch --detach c001.');
                // Help termina aquí porque la ayuda pertenece a la interfaz y no al repositorio simulado.
                return;
            }
            // Envía la orden solo al simulador y recibe el estado y la explicación del intento.
            const result = model.execute(state, command);
            // Usa el nuevo repositorio cuando procede; el modelo entrega el anterior si rechazó la orden.
            state = result.state;
            // Los intentos rechazados se muestran en la terminal sin guardarlos como decisiones de la práctica.
            if (result.ok) save(command);
            // El mensaje explica el resultado en texto y el tono rosado destaca el rechazo.
            printLine(result.message, result.ok ? '#e2e8f0' : '#fca5a5');
            // Vuelve a calcular las misiones y el estado visible a partir del modelo resultante.
            renderUI();
        }

        // Envía el comando escrito al pulsar Enter o el botón de envío.
        document.getElementById('cmdForm').addEventListener('submit', event => {
            // Impide que submit navegue o recargue la página, conservando el repositorio simulado en memoria.
            event.preventDefault();
            // Quita el relleno exterior de la entrada sin cambiar los argumentos interiores.
            const command = cmdInput.value.trim();
            // Una entrada vacía no genera una orden ni añade ruido al historial.
            if (!command) return;
            // Vacía el campo después de conservar o descartar la entrada según la acción; no altera el árbol Git.
            cmdInput.value = '';
            runCommand(command);
        });
        // Permite recorrer comandos previos con las flechas arriba y abajo dentro del campo de entrada.
        cmdInput.addEventListener('keydown', event => {
            // Restringe el historial a las dos flechas y deja el resto de teclas al campo de texto.
            if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
            // Al empezar la sesión no hay una orden anterior que mostrar.
            if (!commandHistory.length) return;
            // Impide el movimiento normal del cursor de texto al usar flechas reservadas para recorrer el historial.
            event.preventDefault();
            // Acota la posición a una orden existente o al espacio vacío tras la última.
            cursor = Math.max(0, Math.min(commandHistory.length, cursor + (event.key === 'ArrowUp' ? -1 : 1)));
            // Recupera la orden en esa posición; si el cursor está después de la última, muestra un campo vacío.
            cmdInput.value = commandHistory[cursor] || '';
        });
        // Conecta los botones rápidos de sugerencia de comandos (`.chip[data-cmd]`).
        document.querySelectorAll('.chip[data-cmd]').forEach(button => {
            // El atributo data-cmd indica la misma orden que se puede teclear en la consola.
            button.addEventListener('click', () => runCommand(button.dataset.cmd));
        });
        // Aplica ediciones manuales del editor de archivo al árbol de trabajo simulado.
        document.getElementById('editFile').addEventListener('click', () => {
            // Lee el nombre de archivo seleccionado; el modelo lo usa como clave del árbol de trabajo.
            const file = document.getElementById('pathEditor').value;
            // Lee el contenido actual del textarea, incluidas las líneas nuevas, para simular una edición.
            const value = document.getElementById('fileEditor').value;
            // Representa el cambio del editor en el disco y deja al estudiante decidir cuándo preparar.
            state = model.edit(state, file, value);
            save({ file, value });
            printLine('Edición en el árbol de trabajo: ' + file);
            renderUI();
        });
        // Simula la eliminación física del archivo seleccionado en el árbol de trabajo.
        document.getElementById('deleteFile').addEventListener('click', () => {
            // Lee el nombre de archivo seleccionado; el modelo lo usa como clave del árbol de trabajo.
            const file = document.getElementById('pathEditor').value;
            // Null representa una eliminación física que todavía hay que registrar en el índice.
            state = model.edit(state, file, null);
            save({ file, value: null });
            printLine('Eliminación simulada en disco: ' + file);
            renderUI();
        });
        // Reinicia el repositorio simulado, la bitácora y la consola manteniendo el foco en la entrada.
        document.getElementById('resetTerminal').addEventListener('click', () => {
            // Crea un escenario nuevo con los archivos de ejemplo y sin commits.
            state = model.initial();
            // Descarta la cadena de acciones de esta práctica para que recargar no las restaure.
            journal.length = 0;
            save();
            // Borra también el recorrido con flechas porque pertenece a la sesión anterior.
            commandHistory.length = 0;
            // Devuelve el cursor del historial a la posición vacía.
            cursor = 0;
            // Quita la salida de la sesión anterior para empezar con una terminal legible.
            termOut.replaceChildren();
            // Vacía el campo después de conservar o descartar la entrada según la acción; no altera el árbol Git.
            cmdInput.value = '';
            printLine('Repositorio de práctica reiniciado.');
            renderUI();
            // Devuelve el foco al control desde el que continúa la interacción.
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
        // Combina el panel general con las reglas propias del diccionario del ejercicio.
        dictWrap.className = "card dict-card";
        // Sincroniza el atributo del elemento con su función o estado en la interfaz.
        dictWrap.setAttribute("aria-label", "Diccionario de comandos Git");
        // Declara un filtro y la rejilla de definiciones que completará el controlador.
        dictWrap.innerHTML = `
            <div class="dict-head">
                <h2>📖 Diccionario Buscable de Comandos Git</h2>
                <input type="search" id="dictSearch" class="dict-search" placeholder="Filtrar comando (ej. restore, bisect, stash)..." aria-label="Filtrar comandos Git" />
            </div>
            <div class="dict-grid" id="dictGrid"></div>
        `;
        // Monta la ayuda después del simulador, en el flujo natural de lectura.
        document.querySelector(".wrap").appendChild(dictWrap);

        // Referencias al campo de filtrado y la rejilla del diccionario.
        const dictSearch = document.getElementById("dictSearch");
        // Referencia el contenedor del diccionario donde se muestran los comandos que coinciden con la búsqueda.
        const dictGrid = document.getElementById("dictGrid");

        /** Filtra y renderiza las tarjetas del diccionario según el texto buscado. */
        function renderDictionary(q = "") {
            // Normaliza la consulta para comparar términos sin depender de espacios en los extremos o mayúsculas.
            const term = q.trim().toLowerCase();
            // Mantiene las entradas cuyo nombre o descripción contiene el término consultado.
            const items = GIT_DICTIONARY.filter(item =>
                !term || item.cmd.toLowerCase().includes(term) || item.desc.toLowerCase().includes(term)
            );
            // Construye la tarjeta de cada definición del catálogo local y sustituye solo la rejilla filtrada.
            dictGrid.innerHTML = items.map(item => `
                <article class="dict-item">
                    <code>${item.cmd}</code>
                    <span class="dict-risk risk-${item.risk}">Impacto: ${item.impact} · Riesgo ${item.risk === "low" ? "Bajo" : item.risk === "med" ? "Medio" : "Alto"}</span>
                    <p>${item.desc}</p>
                    <p class="dict-example">Ej: ${item.ex}</p>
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
