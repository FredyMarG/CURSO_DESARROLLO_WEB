/**
 * Propósito: Renderizador interactivo del visor de documentación Markdown (`Documentacion/index.html`).
 * Responsabilidades: Cargar las 13 guías desde `window.DOCS_CONTENT` (`docs-data.js`), convertir Markdown
 * (encabezados, listas, tablas, citas, bloques de código y diagramas Mermaid) a HTML seguro, generar
 * la tabla de contenidos lateral, filtrar guías en tiempo real y habilitar el botón "Copiar".
 * Dependencias: `docs-data.js` (`window.DOCS_CONTENT`), `CursoGitDiagrams` opcional y DOM de `Documentacion/index.html`.
 */
        // Activamos el modo estricto de JavaScript
        "use strict";

        // Catálogo completo de las 13 guías Markdown en orden progresivo de aprendizaje con rutas canónicas hacia cada módulo
        const DOCS = [
          {
                    "file": "INTRODUCCION Y CONFIGURACION.md",
                    "title": "01. Introducción y Configuración",
                    "module": "../Fundamentos/01-introduccion-y-configuracion/index.html"
          },
          {
                    "file": "PRIMER REPOSITORIO.md",
                    "title": "02. Primer Repositorio y Commits",
                    "module": "../Fundamentos/02-primer-repositorio-y-commits/index.html"
          },
          {
                    "file": "REMOTOS Y GITHUB.md",
                    "title": "03. Repositorios Remotos y GitHub",
                    "module": "../Fundamentos/03-repositorios-remotos-y-github/index.html"
          },
          {
                    "file": "RAMAS Y MERGE.md",
                    "title": "04. Ramas y Merge",
                    "module": "../Fundamentos/04-ramas-y-merge/index.html"
          },
          {
                    "file": "RESOLUCION DE CONFLICTOS.md",
                    "title": "05. Resolución de Conflictos",
                    "module": "../Intermedio/05-resolucion-de-conflictos/index.html"
          },
          {
                    "file": "DESHACER Y STASH.md",
                    "title": "06. Deshacer Cambios y Stash",
                    "module": "../Intermedio/06-deshacer-cambios-y-stash/index.html"
          },
          {
                    "file": "REBASE E HISTORIAL.md",
                    "title": "07. Rebase e Historial Limpio",
                    "module": "../Intermedio/07-rebase-e-historial-limpio/index.html"
          },
          {
                    "file": "PULL REQUESTS.md",
                    "title": "08. Pull Requests y Colaboración",
                    "module": "../Intermedio/08-pull-requests-y-colaboracion/index.html"
          },
          {
                    "file": "FLUJOS Y VERSIONADO.md",
                    "title": "09. Flujos de Trabajo y Versionado",
                    "module": "../Intermedio/09-flujos-de-trabajo-y-versionado/index.html"
          },
          {
                    "file": "GIT AVANZADO.md",
                    "title": "10. Git Avanzado (Bisect, Worktree, Blame)",
                    "module": "../Avanzado/10-git-avanzado/index.html"
          },
          {
                    "file": "SEGURIDAD Y BUENAS PRACTICAS.md",
                    "title": "11. Seguridad, .gitignore y Secretos",
                    "module": "../Avanzado/11-seguridad-y-buenas-practicas/index.html"
          },
          {
                    "file": "GITHUB ACTIONS Y CI.md",
                    "title": "12. GitHub Actions y CI/CD",
                    "module": "../Avanzado/12-github-actions-y-ci/index.html"
          },
          {
                    "file": "FUNCIONAMIENTO INTERNO.md",
                    "title": "13. Funcionamiento Interno (Blobs, Trees, Refs)",
                    "module": "../Avanzado/13-funcionamiento-interno/index.html"
          }
];

        // Referencias a los elementos principales del DOM
        const docList = document.getElementById("docList"); // Lista lateral de apuntes
        const docSearch = document.getElementById("docSearch"); // Campo de búsqueda
        const docTitle = document.getElementById("docTitle"); // Título superior del apunte
        const docContent = document.getElementById("docContent"); // Contenedor del contenido renderizado
        const tocList = document.getElementById("tocList"); // Contenedor del índice derecho
        const moduleBtn = document.getElementById("moduleBtn"); // Botón dinámico hacia el módulo interactivo
        const docCopyStatus = document.getElementById("docCopyStatus"); // Región persistente que recibe confirmaciones de copia.

        // Almacena el nombre del archivo actualmente seleccionado
        let activeFile = DOCS[0].file;

        // Escapa caracteres especiales HTML para evitar inyecciones al renderizar texto
        const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

        // Los apuntes se escriben en el subdirectorio apuntes, aunque el visor esté en su carpeta superior.
        const notesBase = new URL("apuntes/", window.location.href);
        // El prefijo incluye la ruta de publicación y limita los destinos relativos al propio curso.
        const courseBase = new URL("../", window.location.href);

        // Formatea sintaxis en línea: código, negritas y cursivas
        const fmt = (t) =>
            esc(t)
                .replace(/`([^`]+)`/g, "<code>$1</code>") // Código en línea
                .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>") // Negritas
                .replace(/\*([^*]+)\*/g, "<em>$1</em>") // Cursivas
                // Reconoce referencias HTTPS y rutas relativas; los demás esquemas conservan su texto literal.
                .replace(/\[([^\]]+)\]\(((?:https:\/\/|\.{1,2}\/)[^()\s<>"\\]+)\)/g, (match, label, target) => {
                    try {
                        // Recupera el ampersand de las consultas escapadas y resuelve la ruta como en el archivo Markdown.
                        const url = new URL(target.replace(/&amp;/g, "&"), notesBase);
                        // Los enlaces relativos deben permanecer en el mismo esquema, host y carpeta del curso, incluso en file://.
                        const insideCourse = url.protocol === courseBase.protocol && url.host === courseBase.host &&
                            url.pathname.startsWith(courseBase.pathname);
                        // Solo acepta referencias externas HTTPS explícitas y enlaces internos que satisfacen ese límite.
                        if (!target.startsWith("https://") && !insideCourse) return match;
                        // Vuelve a escapar la URL al insertarla en un atributo, donde una comilla podría cerrar el valor.
                        const href = esc(url.href).replace(/"/g, "&quot;");
                        return `<a href="${href}" rel="noopener noreferrer">${label}</a>`;
                    } catch {
                        // Una URL mal formada queda visible como texto para que pueda diagnosticarse sin interrumpir la lectura.
                        return match;
                    }
                });

        // Convierte texto Markdown en HTML estructurado (incluye listas ordenadas, tablas, Mermaid y separadores) y genera el índice lateral
        function renderMd(md) {
            // Normaliza saltos de línea CRLF a LF y divide el documento línea por línea.
            const lines = md.replace(/\r\n/g, "\n").split("\n");
            // Acumuladores de HTML resultante, estado de bloque de código, lista activa, tabla activa y tabla de contenidos.
            let html = "", inCode = false, codeLang = "", listTag = "", inTable = false, hIdx = 0, toc = [];
            // Mantiene separadas las anclas nuevas de subapartados para conservar los enlaces existentes.
            let subheadingIndex = 0;
            // Helpers para cerrar listas o tablas abiertas antes de cambiar de bloque.
            const closeList = () => { if (listTag) { html += `</${listTag}>`; listTag = ""; } };
            // Cierra tbody y table cuando termina una tabla, y reinicia su estado para que la siguiente tenga su propia cabecera.
            const closeTable = () => { if (inTable) { html += "</tbody></table>"; inTable = false; } };

            // Procesa cada línea del documento Markdown secuencialmente.
            for (const line of lines) {
                // Detecta apertura o cierre de bloque cercado con triple comilla invertida (```).
                if (line.trim().startsWith("```")) {
                    closeList(); closeTable();
                    // La misma cerca abre o cierra el bloque según si el recorrido ya está leyendo código.
                    if (!inCode) {
                        // Extrae el lenguaje del bloque para distinguir diagramas Mermaid de código común.
                        codeLang = line.trim().slice(3).trim().toLowerCase();
                        html += codeLang === "mermaid"
                            ? '<div class="mermaid">'
                            : '<div class="code-wrap"><button class="copy-btn">Copiar</button><pre><code>';
                        // Mientras inCode sea verdadero, las líneas se muestran literalmente y no se interpretan como Markdown.
                        inCode = true;
                    } else {
                        // Cierra la etiqueta correspondiente al bloque que estaba abierto.
                        html += codeLang === "mermaid" ? "</div>" : "</code></pre></div>";
                        // Recupera el tratamiento normal de títulos, párrafos y listas en la siguiente línea.
                        inCode = false;
                        // Descarta el lenguaje anterior para que la siguiente cerca parta de un estado independiente.
                        codeLang = "";
                    }
                    continue;
                }
                // Dentro de un bloque de código o Mermaid, escapa HTML literal sin interpretar Markdown interno.
                if (inCode) { html += esc(line) + "\n"; continue; }

                // Recorta espacios laterales para identificar el tipo de línea Markdown.
                const tr = line.trim();
                // Las líneas vacías cierran listas y tablas abiertas.
                if (!tr) { closeList(); closeTable(); continue; }

                // Detecta filas de tabla Markdown (`| col1 | col2 |`).
                if (tr.startsWith("|") && tr.endsWith("|")) {
                    closeList();
                    // Retira las barras exteriores, divide por las barras interiores y quita el relleno de cada celda.
                    const cells = tr.slice(1, -1).split("|").map(c => c.trim());
                    // Omite la fila separadora de alineación (`|---|---|`).
                    if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;
                    // La primera fila abre la tabla y crea encabezados; las siguientes añaden celdas de datos.
                    if (!inTable) {
                        // Conserva el estado hasta que aparezca una línea vacía u otro tipo de bloque.
                        inTable = true;
                        html += "<table><thead><tr>" + cells.map(c => `<th>${fmt(c)}</th>`).join("") + "</tr></thead><tbody>";
                    } else {
                        html += "<tr>" + cells.map(c => `<td>${fmt(c)}</td>`).join("") + "</tr>";
                    }
                    continue;
                }
                // Si la línea ya no es fila de tabla, cierra la tabla si seguía abierta.
                closeTable();

                // Regla horizontal (`---`).
                if (/^---+$/.test(tr)) {
                    closeList();
                    html += "<hr>";
                // Reconoce la jerarquía completa de encabezados de Markdown.
                } else if (/^#{1,6}\s+/.test(tr)) {
                    closeList();
                    // Cuenta las almohadillas para conservar la profundidad del apartado en el apunte.
                    const lvl = tr.match(/^#{1,6}/)[0].length;
                    // Quita el prefijo Markdown para mostrar solo el texto del encabezado.
                    const raw = tr.replace(/^#{1,6}\s+/, "");
                    // Conserva las anclas s-N ya asignadas a niveles 1–3 y numera los subapartados por separado.
                    const id = lvl <= 3 ? "s-" + (++hIdx) : "s-sub-" + (++subheadingIndex);
                    // La cabecera del visor aporta el h1 principal; el título completo del apunte abre el artículo en h2.
                    const headingLevel = Math.max(2, lvl);
                    // Los subapartados quedan disponibles desde el índice de encabezados del lector de pantalla.
                    if (lvl <= 3 && hIdx > 1) toc.push({ id, lvl, text: raw.replace(/`/g, "") });
                    html += `<h${headingLevel} id="${id}">${fmt(raw)}</h${headingLevel}>`;
                // Elementos de lista no ordenada (`- ` o `* `).
                } else if (/^[-*]\s+/.test(tr)) {
                    // Cambia a una lista sin numerar solo si en el bloque anterior había otro tipo de lista.
                    if (listTag !== "ul") { closeList(); html += "<ul>"; listTag = "ul"; }
                    html += `<li>${fmt(tr.replace(/^[-*]\s+/, ""))}</li>`;
                // Elementos de lista ordenada (`1. `).
                } else if (/^\d+\.\s+/.test(tr)) {
                    // Abre una lista ordenada cuando comienza una secuencia nueva de pasos.
                    if (listTag !== "ol") { closeList(); html += "<ol>"; listTag = "ol"; }
                    html += `<li>${fmt(tr.replace(/^\d+\.\s+/, ""))}</li>`;
                // Citas en bloque (`> ...`).
                } else if (tr.startsWith(">")) {
                    closeList();
                    html += `<blockquote>${fmt(tr.replace(/^>\s*/, ""))}</blockquote>`;
                // Párrafo estándar.
                } else {
                    closeList();
                    html += `<p>${fmt(tr)}</p>`;
                }
            }
            // Cierra cualquier estructura abierta al llegar al final del documento.
            closeList();
            closeTable();
            // Si falta la cerca final, completa las etiquetas HTML según el bloque que quedó abierto.
            if (inCode) html += codeLang === "mermaid" ? "</div>" : "</code></pre></div>";
            // Conserva el artículo y el índice como salidas separadas para sus dos regiones del visor.
            return { html, toc };
        }

        // Identifica la última copia incluso al cambiar de apunte mientras el navegador responde.
        let copyAttempt = 0;
        // Conserva un temporizador por botón sin retener referencias a apuntes descartados.
        const copyTimers = new WeakMap();
        // Recuerda qué clic pertenece a cada botón para distinguir solicitudes simultáneas.
        const buttonAttempts = new WeakMap();

        // Carga y renderiza el apunte seleccionado en el lector central
        function loadDoc(doc) {
            // Invalida cualquier copia pendiente del apunte que está por desaparecer.
            copyAttempt++;
            docCopyStatus.textContent = "";
            activeFile = doc.file; // Identifica la guía que la barra lateral debe marcar como activa.
            docTitle.textContent = doc.title; // Actualiza título en cabecera
            if (moduleBtn && doc.module) moduleBtn.href = encodeURI(doc.module); // Enlaza al módulo interactivo del apunte
            try {
                // Crea una URL editable para compartir el apunte sin perder otros parámetros.
                const u = new URL(window.location.href);
                u.searchParams.set("doc", doc.file); // Codifica espacios y tildes en el parámetro de la guía.
                history.replaceState(null, "", u.toString()); // Cambia el enlace sin recargar ni llenar el historial.
            } catch (_) {}
            renderSidebar(docSearch.value); // Actualiza estado activo en la barra lateral

            // Lee el contenido desde window.DOCS_CONTENT (cargado por docs-data.js)
            const md = (window.DOCS_CONTENT && window.DOCS_CONTENT[doc.file]) || "";
            const { html, toc } = renderMd(md); // Convierte Markdown a HTML e índice
            docContent.innerHTML = html; // Inserta el contenido en el DOM

            // Expone las relaciones del diagrama como texto accesible mediante el lector local.
            window.CursoGitDiagrams?.(docContent);

            // Renderiza todos los enlaces del documento en la tabla de contenido derecha
            tocList.innerHTML = toc
                .map((t) => `<a class="toc-link lvl-${t.lvl}" href="#${t.id}">${esc(t.text)}</a>`)
                .join("");

            // Activa los botones "Copiar" en todos los bloques de código
            docContent.querySelectorAll(".copy-btn").forEach((b) =>
                b.addEventListener("click", async () => {
                    // El hermano pre contiene code; selecciona directamente el contenido del ejemplo, no el contenedor de bloque.
                    const code = b.nextElementSibling?.querySelector("code");
                    // Si falta el bloque de código, evita intentar copiar una referencia inexistente.
                    if (!code) return;
                    // Distingue este clic de otros intentos y cancela su aviso anterior.
                    const attempt = ++copyAttempt;
                    buttonAttempts.set(b, attempt);
                    clearTimeout(copyTimers.get(b));
                    b.textContent = "Copiando…";
                    docCopyStatus.textContent = "Copiando código…";
                    // La escritura asíncrona puede fallar por el protocolo o los permisos del navegador.
                    try {
                        await navigator.clipboard.writeText(code.textContent);
                        // No anuncia una operación perteneciente a otro intento o apunte.
                        if (attempt !== copyAttempt) { if (b.isConnected && buttonAttempts.get(b) === attempt) b.textContent = "Copiar"; return; }
                        b.textContent = "¡Copiado!"; // Confirma de forma visual en el control que el estudiante activó.
                        docCopyStatus.textContent = "Código copiado."; // Comunica el resultado sin mover el foco.
                    } catch {
                        // No altera la selección si la solicitud ya no corresponde al apunte activo.
                        if (attempt !== copyAttempt) { if (b.isConnected && buttonAttempts.get(b) === attempt) b.textContent = "Copiar"; return; }
                        // Fuera de un servidor local, el estudiante puede copiar manualmente la selección.
                        const selection = window.getSelection();
                        // Limita la selección a los nodos del ejemplo para facilitar la copia manual.
                        const range = document.createRange();
                        range.selectNodeContents(code);
                        if (!selection) {
                            b.textContent = "Copiar";
                            docCopyStatus.textContent = "No se pudo copiar. Selecciona el código manualmente.";
                            return;
                        }
                        selection.removeAllRanges();
                        selection.addRange(range);
                        // Comprueba los límites reales de la selección antes de anunciar que está disponible.
                        const selected = selection.rangeCount ? selection.getRangeAt(0) : null;
                        if (!selected || selected.compareBoundaryPoints(Range.START_TO_START, range) !== 0 ||
                            selected.compareBoundaryPoints(Range.END_TO_END, range) !== 0 || selected.toString() !== code.textContent) {
                            b.textContent = "Copiar";
                            docCopyStatus.textContent = "No se pudo copiar. Selecciona el código manualmente.";
                            return;
                        }
                        b.textContent = "Seleccionado"; // Distingue la selección del éxito de Clipboard API.
                        docCopyStatus.textContent = "Código seleccionado. Usa el atajo de copiar del navegador.";
                    }
                    // Recupera el nombre de la acción cuando termina la confirmación visual.
                    copyTimers.set(b, setTimeout(() => {
                        // No borra la etiqueta de una nueva operación pendiente en este botón.
                        if (buttonAttempts.get(b) === attempt) b.textContent = "Copiar";
                        copyTimers.delete(b);
                    }, 1400));
                })
            );
        }

        // Dibuja la lista de apuntes en la barra lateral aplicando el filtro de búsqueda
        function renderSidebar(q = "") {
            const term = q.trim().toLowerCase(); // Término de búsqueda en minúsculas
            docList.innerHTML = ""; // Limpia la lista previa
            DOCS.filter(
                (d) =>
                    !term ||
                    d.title.toLowerCase().includes(term) ||
                    ((window.DOCS_CONTENT && window.DOCS_CONTENT[d.file]) || "").toLowerCase().includes(term)
            ).forEach((doc) => {
                // Creamos un botón para cada apunte coincidente
                const b = document.createElement("button");
                // Señala el apunte activo también a las tecnologías de asistencia.
                b.className = "doc-item" + (doc.file === activeFile ? " active" : "");
                // Solo el apunte que está abierto recibe el estado que anuncia el lector de pantalla.
                if (doc.file === activeFile) b.setAttribute("aria-current", "true");
                // El título ayuda a reconocer la guía y el nombre de archivo permite localizar su fuente.
                b.innerHTML = `<strong>${doc.title}</strong><span>${doc.file}</span>`;
                // El render reemplaza el botón; conserva el punto de navegación en su sustituto.
                b.addEventListener("click", () => {
                    // Recuerda si la selección partió del botón enfocado antes de que cambie el DOM.
                    const hadFocus = document.activeElement === b;
                    loadDoc(doc);
                    // Evita que el foco se pierda en el body al cambiar de apunte con teclado.
                    if (hadFocus) docList.querySelector("[aria-current]")?.focus();
                });
                // Agrega la guía coincidente al listado lateral, respetando el orden del temario.
                docList.appendChild(b);
            });
        }

        // Escucha cambios en el buscador para filtrar en tiempo real
        docSearch.addEventListener("input", () => renderSidebar(docSearch.value));

        // Carga el apunte indicado por ?doc= o el primero por defecto
        const requestedDoc = new URLSearchParams(window.location.search).get("doc");
        // El enlace puede abrir una guía concreta. Si la clave no coincide, abre la primera del temario.
        const initialDoc = DOCS.find(d => d.file.toLowerCase() === (requestedDoc || "").toLowerCase()) || DOCS[0];
        loadDoc(initialDoc);
