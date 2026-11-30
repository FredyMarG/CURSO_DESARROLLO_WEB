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

        // Almacena el nombre del archivo actualmente seleccionado
        let activeFile = DOCS[0].file;

        // Escapa caracteres especiales HTML para evitar inyecciones al renderizar texto
        const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

        // Formatea sintaxis en línea: código, negritas y cursivas
        const fmt = (t) =>
            esc(t)
                .replace(/`([^`]+)`/g, "<code>$1</code>") // Código en línea
                .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>") // Negritas
                .replace(/\*([^*]+)\*/g, "<em>$1</em>") // Cursivas
                .replace(/\[([^\]]+)\]\((https:\/\/[A-Za-z0-9./?&=_:#%~+;-]+)\)/g,
                    '<a href="$2" rel="noopener noreferrer">$1</a>');

        // Convierte texto Markdown en HTML estructurado (incluye listas ordenadas, tablas, Mermaid y separadores) y genera el índice lateral
        function renderMd(md) {
            // Normaliza saltos de línea CRLF a LF y divide el documento línea por línea.
            const lines = md.replace(/\r\n/g, "\n").split("\n");
            // Acumuladores de HTML resultante, estado de bloque de código, lista activa, tabla activa y tabla de contenidos.
            let html = "", inCode = false, codeLang = "", listTag = "", inTable = false, hIdx = 0, toc = [];
            // Helpers para cerrar listas o tablas abiertas antes de cambiar de bloque.
            const closeList = () => { if (listTag) { html += `</${listTag}>`; listTag = ""; } };
            const closeTable = () => { if (inTable) { html += "</tbody></table>"; inTable = false; } };

            // Procesa cada línea del documento Markdown secuencialmente.
            for (const line of lines) {
                // Detecta apertura o cierre de bloque cercado con triple comilla invertida (```).
                if (line.trim().startsWith("```")) {
                    closeList(); closeTable();
                    if (!inCode) {
                        // Extrae el lenguaje del bloque para distinguir diagramas Mermaid de código común.
                        codeLang = line.trim().slice(3).trim().toLowerCase();
                        html += codeLang === "mermaid"
                            ? '<div class="mermaid">'
                            : '<div class="code-wrap"><button class="copy-btn">Copiar</button><pre><code>';
                        inCode = true;
                    } else {
                        // Cierra la etiqueta correspondiente al bloque que estaba abierto.
                        html += codeLang === "mermaid" ? "</div>" : "</code></pre></div>";
                        inCode = false;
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
                    const cells = tr.slice(1, -1).split("|").map(c => c.trim());
                    // Omite la fila separadora de alineación (`|---|---|`).
                    if (cells.every(c => /^:?-{2,}:?$/.test(c))) continue;
                    if (!inTable) {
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
                // Encabezados de nivel 1 a 3 (`#`, `##`, `###`) con ancla generada para el índice lateral.
                } else if (/^#{1,3}\s+/.test(tr)) {
                    closeList();
                    const lvl = tr.match(/^(#{1,3})/)[1].length;
                    const raw = tr.replace(/^#{1,3}\s+/, "");
                    const id = "s-" + (++hIdx);
                    if (lvl >= 1 && hIdx > 1) toc.push({ id, lvl, text: raw.replace(/`/g, "") });
                    html += `<h${lvl} id="${id}">${fmt(raw)}</h${lvl}>`;
                // Elementos de lista no ordenada (`- ` o `* `).
                } else if (/^[-*]\s+/.test(tr)) {
                    if (listTag !== "ul") { closeList(); html += "<ul>"; listTag = "ul"; }
                    html += `<li>${fmt(tr.replace(/^[-*]\s+/, ""))}</li>`;
                // Elementos de lista ordenada (`1. `).
                } else if (/^\d+\.\s+/.test(tr)) {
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
            if (inCode) html += codeLang === "mermaid" ? "</div>" : "</code></pre></div>";
            return { html, toc };
        }

        // Carga y renderiza el apunte seleccionado en el lector central
        function loadDoc(doc) {
            activeFile = doc.file; // Actualiza archivo activo
            docTitle.textContent = doc.title; // Actualiza título en cabecera
            if (moduleBtn && doc.module) moduleBtn.href = encodeURI(doc.module); // Enlaza al módulo interactivo del apunte
            try {
                const u = new URL(window.location.href);
                u.searchParams.set("doc", doc.file);
                history.replaceState(null, "", u.toString());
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
                    // Solo confirmamos la copia después de que el navegador acepte la escritura.
                    const code = b.nextElementSibling;
                    if (!code) return;
                    try {
                        await navigator.clipboard.writeText(code.textContent);
                        b.textContent = "¡Copiado!";
                    } catch {
                        // Fuera de un servidor local, el estudiante puede copiar manualmente la selección.
                        const selection = window.getSelection();
                        const range = document.createRange();
                        range.selectNodeContents(code);
                        selection.removeAllRanges();
                        selection.addRange(range);
                        b.textContent = "Seleccionado";
                    }
                    setTimeout(() => (b.textContent = "Copiar"), 1400);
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
                b.className = "doc-item" + (doc.file === activeFile ? " active" : "");
                b.innerHTML = `<strong>${doc.title}</strong><span>${doc.file}</span>`;
                b.addEventListener("click", () => loadDoc(doc));
                docList.appendChild(b);
            });
        }

        // Escucha cambios en el buscador para filtrar en tiempo real
        docSearch.addEventListener("input", () => renderSidebar(docSearch.value));

        // Carga el apunte indicado por ?doc= o el primero por defecto
        const requestedDoc = new URLSearchParams(window.location.search).get("doc");
        const initialDoc = DOCS.find(d => d.file.toLowerCase() === (requestedDoc || "").toLowerCase()) || DOCS[0];
        loadDoc(initialDoc);
