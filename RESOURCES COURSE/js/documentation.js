/**
 * ============================================================================
 * MOTOR UNIFICADO DE DOCUMENTACIÓN MARKDOWN (RESOURCES COURSE/js/documentation.js)
 * ----------------------------------------------------------------------------
 * Consolida:
 *   1. Renderizador Markdown seguro offline, TOC, buscador y copiado accesible.
 *   2. Selector cruzado de centros de documentación y tema por tecnología.
 * ============================================================================
 */
/**
 * Propósito: Renderizador interactivo del visor de documentación Markdown (`Documentacion/index.html`).
 * Responsabilidades: Cargar las 13 guías desde `window.DOCS_CONTENT` (`docs-data.js`), convertir Markdown
 * (encabezados, listas, tablas, citas, bloques de código y diagramas Mermaid) a HTML seguro, generar
 * la tabla de contenidos lateral, filtrar guías en tiempo real y habilitar el botón "Copiar".
 * Dependencias: catálogo `ACADEMY_DOCS`, contenido `DOCS_CONTENT`, renderizador opcional
 * `ACADEMY_DOCS_RENDER_DIAGRAMS` y elementos del visor.
 */
        // Activamos el modo estricto de JavaScript
        "use strict";

        // Catálogo completo de las 13 guías Markdown en orden progresivo de aprendizaje con rutas canónicas hacia cada módulo
        const DOCS = window.ACADEMY_DOCS; // Catálogo específico del curso, cargado antes del motor compartido.
        if (!Array.isArray(DOCS) || !DOCS.length) throw new Error('Catálogo de apuntes vacío');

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
            if (moduleBtn && doc.module) moduleBtn.href = new URL(doc.module, location.href).href; // Conserva rutas absolutas codificadas y destinos relativos.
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
            window.ACADEMY_DOCS_RENDER_DIAGRAMS?.(docContent); // Permite que el curso represente sus propios diagramas.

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


/**
 * ============================================================================
 * SELECTOR CRUZADO ENTRE CENTROS DE DOCUMENTACIÓN
 * Inyecta en .topbar una barra compacta para saltar directamente entre
 * los centros activos desde cualquier apunte.
 * ============================================================================
 */
(function () {
    'use strict';

    const topbar = document.querySelector('.topbar'); // Declara e inicializa variable local
    if (!topbar || topbar.querySelector('.docs-switcher')) return; // Evalúa condición lógica

    // La URL del script identifica la raíz incluso en un subdirectorio de publicación o en file://.
    const resourcesRoot = new URL('../', document.currentScript.src);
    const academyRoot = new URL('../', resourcesRoot);
    const courses = window.ACADEMY_PORTAL_REGISTRY?.navigation || []; // El lector puede abrirse sin centros registrados.
    const DOC_CENTERS = courses.filter(course => course.group === 'courses' && course.docs?.href).map(course => ({
        label: course.docs.label || course.title, // La etiqueta breve es opcional.
        href: new URL(course.docs.href, academyRoot).href, // Conserva rutas con espacios y acentos.
        icon: course.icons?.[0] ? new URL('assets/icons/' + course.icons[0], resourcesRoot).href : '',
        theme: course.theme, // El tema puede compartirse entre varios cursos.
    }));

    // Reemplaza el favicon de la pestaña por el logo oficial local de la documentación activa
    const currentDirectory = new URL('.', location.href).href; // La búsqueda y el fragmento no afectan al centro activo.
    const activeCenter = DOC_CENTERS.find(center => new URL('.', center.href).href === currentDirectory);
    if (activeCenter && activeCenter.icon) { // Evalúa condición lógica
        const iconLink = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); // Declara e inicializa variable local
        iconLink.type = 'image/svg+xml';
        iconLink.href = activeCenter.icon;
    }

    // Paleta de color acorde a cada tecnología con contraste alto sobre fondo oscuro (#070a13)
    const THEME_BY_ID = {
        git:     { primary: '#f05032', secondary: '#38bdf8', onPrimary: '#070a13' }, // Coral Git
        html:    { primary: '#f97316', secondary: '#fb923c', onPrimary: '#070a13' }, // Naranja HTML
        css:     { primary: '#38bdf8', secondary: '#7dd3fc', onPrimary: '#070a13' }, // Azul CSS
        junior:  { primary: '#facc15', secondary: '#fde047', onPrimary: '#070a13' }, // Amarillo oficial JS
        mid:     { primary: '#facc15', secondary: '#fde047', onPrimary: '#070a13' },
        master:  { primary: '#facc15', secondary: '#fde047', onPrimary: '#070a13' },
        node:    { primary: '#10b981', secondary: '#34d399', onPrimary: '#070a13' }  // Verde Node.js
    };
    const palette = THEME_BY_ID[activeCenter?.theme] || THEME_BY_ID.node; // Conserva el tema de respaldo de la plantilla.

    // Aplica variables CSS de color y fuerza la misma tipografía ('Fira Code') en los números de índice
    const rootStyle = document.documentElement.style; // Declara e inicializa variable local
    rootStyle.setProperty('--primary', palette.primary);
    rootStyle.setProperty('--cyan', palette.secondary);
    rootStyle.setProperty('--mono', "'Fira Code', monospace");

    rootStyle.setProperty("--docs-on-primary", palette.onPrimary); // Contraste para controles seleccionados.

    // Construye el contenedor de navegación entre documentaciones
    const nav = document.createElement('nav'); // Declara e inicializa variable local
    nav.className = 'docs-switcher';
    nav.setAttribute('aria-label', 'Cambiar de documentación');

    DOC_CENTERS.forEach((center) => {
        const a = document.createElement('a'); // Declara e inicializa variable local
        const isCurrent = center === activeCenter; // Solo el centro abierto recibe el estado activo.
        a.className = 'docs-switch-pill' + (isCurrent ? ' active' : '');
        a.href = encodeURI(center.href);
        a.textContent = center.label; // Actualiza texto plano en el DOM
        if (isCurrent) a.setAttribute('aria-current', 'page'); // Evalúa condición lógica
        nav.appendChild(a);
    });

    // Inserta el selector justo después de .brand dentro de .topbar
    const brand = topbar.querySelector('.brand'); // Declara e inicializa variable local
    if (brand && brand.nextSibling) topbar.insertBefore(nav, brand.nextSibling); // Evalúa condición lógica
    else topbar.appendChild(nav);

    // Barra universal de progreso de lectura superior (si el visor no define una propia)
    if (!document.getElementById('readProgress')) { // Evalúa condición lógica
        const rp = document.createElement('div'); // Declara e inicializa variable local
        rp.id = 'readProgress';
        rp.style.cssText = 'position:fixed;top:0;left:0;height:3px;width:0%;background:linear-gradient(90deg,var(--primary,#38bdf8),var(--cyan,#10b981));z-index:60;transition:width 0.1s linear;';
        document.body.prepend(rp);
        window.addEventListener('scroll', () => { // Registra escuchador de evento en el DOM
            const max = document.documentElement.scrollHeight - window.innerHeight; // Declara e inicializa variable local
            rp.style.width = max > 0 ? `${Math.min(100, Math.round((window.scrollY / max) * 100))}%` : '0%';
        }, { passive: true });
    }

    // Navegación inferior universal entre guías (⬅ Anterior / Siguiente ➡) y sincronización ?doc=
    const reader = document.querySelector('main.reader'); // Declara e inicializa variable local
    const docList = document.getElementById('docList'); // Declara e inicializa variable local
    const docContent = document.getElementById('docContent'); // Declara e inicializa variable local
    if (reader && docList && docContent && !document.getElementById('docNav')) { // Evalúa condición lógica
        const docNav = document.createElement('div'); // Declara e inicializa variable local
        docNav.id = 'docNav';
        docNav.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:28px;padding-top:18px;border-top:1px solid var(--border,rgba(255,255,255,0.1));flex-wrap:wrap;';
        reader.appendChild(docNav);

        const syncBottomNav = () => {
            const items = Array.from(docList.querySelectorAll('.doc-item')); // Declara e inicializa variable local
            const activeIdx = items.findIndex(b => b.classList.contains('active')); // Declara e inicializa variable local
            const prevBtn = activeIdx > 0 ? items[activeIdx - 1] : null; // Declara e inicializa variable local
            const nextBtn = activeIdx >= 0 && activeIdx < items.length - 1 ? items[activeIdx + 1] : null; // Declara e inicializa variable local
            const label = (b) => b.querySelector('strong')?.textContent || b.textContent.trim(); // Declara e inicializa variable local

            docNav.innerHTML = ''; // Actualiza estructura HTML interna
            const left = prevBtn ? document.createElement('button') : document.createElement('span'); // Declara e inicializa variable local
            if (prevBtn) { // Evalúa condición lógica
                left.className = 'btn';
                left.textContent = `⬅ ${label(prevBtn)}`; // Actualiza texto plano en el DOM
                left.addEventListener('click', () => { prevBtn.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
            }
            const right = nextBtn ? document.createElement('button') : document.createElement('span'); // Declara e inicializa variable local
            if (nextBtn) { // Evalúa condición lógica
                right.className = 'btn';
                right.textContent = `${label(nextBtn)} ➡`; // Actualiza texto plano en el DOM
                right.addEventListener('click', () => { nextBtn.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
            }
            docNav.append(left, right);
        };

        new MutationObserver(syncBottomNav).observe(docContent, { childList: true });
        syncBottomNav();
    }

    // Da formato estético uniforme al prefijo numérico (ej. "01.") en la barra lateral de los 5 visores (incluyendo Node)
    if (docList) { // Evalúa condición lógica
        const decorateSidebarNumbers = () => {
            docList.querySelectorAll('.doc-item strong').forEach((el) => {
                if (el.querySelector('.doc-item-num')) return; // Evalúa condición lógica
                // Acepta formatos como "01.", "05B.", "20A." o "01–02." para aplicar la misma píldora uniforme
                const m = el.textContent.trim().match(/^(\d{2}(?:[A-Z]|[-–]\d{2})?\.)\s+([\s\S]+)$/); // Declara e inicializa variable local
                if (m) el.innerHTML = `<span class="doc-item-num">${m[1]}</span>${m[2]}`; // Evalúa condición lógica
            });
        };
        new MutationObserver(decorateSidebarNumbers).observe(docList, { childList: true });
        decorateSidebarNumbers();
    }

    // Normaliza el panel derecho (#tocList) en los 5 visores:
    // quita emojis y numera de forma uniforme secciones (01.) y subsecciones (01.1., 01.2.)
    const tocList = document.getElementById('tocList'); // Declara e inicializa variable local
    if (tocList) { // Evalúa condición lógica
        const decorateTocNumbers = () => {
            const links = Array.from(tocList.querySelectorAll('.toc-link')); // Declara e inicializa variable local
            if (!links.length) return; // Evalúa condición lógica
            // Si hay encabezados lvl-1 (#) en el índice, esos son las secciones principales; si no, lvl-2 (##)
            const hasLvl1 = links.some(a => a.classList.contains('lvl-1')); // Declara e inicializa variable local
            const mainClass = hasLvl1 ? 'lvl-1' : 'lvl-2'; // Declara e inicializa variable local
            let secNum = 0; // Declara e inicializa variable local
            let subNum = 0; // Declara e inicializa variable local

            links.forEach((a) => {
                // Elimina cualquier emoji, keycap (1️⃣, 🔟) y prefijo manual previo (1., 3.1., A.)
                let text = a.textContent
                    .replace(/(?:[0-9#*]\uFE0F?\u20E3|[\p{Extended_Pictographic}\uFE0F\u200D])/gu, '')
                    .replace(/\s+/g, ' ')
                    .trim();
                text = text.replace(/^(?:\d+(?:\.\d+)*|[A-Z])[.)]\s+/, '').trim();

                const isMain = a.classList.contains(mainClass); // Declara e inicializa variable local
                if (isMain) { // Evalúa condición lógica
                    secNum += 1;
                    subNum = 0;
                } else {
                    if (secNum === 0) secNum = 1; // Evalúa condición lógica
                    subNum += 1;
                }

                const numLabel = isMain
                    ? `${String(secNum).padStart(2, '0')}.`
                    : `${String(secNum).padStart(2, '0')}.${subNum}`;

                a.textContent = ''; // Actualiza texto plano en el DOM
                const badge = document.createElement('span'); // Declara e inicializa variable local
                badge.className = 'toc-num';
                badge.textContent = numLabel; // Actualiza texto plano en el DOM
                a.append(badge, document.createTextNode(text));
            });
        };
        new MutationObserver(decorateTocNumbers).observe(tocList, { childList: true });
        decorateTocNumbers();
    }

    // 1. ScrollSpy automático en #tocList
    if (tocList && docContent && 'IntersectionObserver' in window) { // Evalúa condición lógica
        let spyObserver = null; // Declara e inicializa variable local
        const bindScrollSpy = () => {
            if (spyObserver) spyObserver.disconnect(); // Evalúa condición lógica
            const headings = Array.from(docContent.querySelectorAll('h1[id], h2[id], h3[id]')); // Declara e inicializa variable local
            if (!headings.length) return; // Evalúa condición lógica
            spyObserver = new IntersectionObserver((entries) => {
                const visible = entries.find(e => e.isIntersecting); // Declara e inicializa variable local
                if (!visible) return; // Evalúa condición lógica
                tocList.querySelectorAll('.toc-link').forEach(a =>
                    a.classList.toggle('active', a.getAttribute('href') === `#${visible.target.id}`)
                );
            }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
            headings.forEach(h => spyObserver.observe(h));
        };
        new MutationObserver(bindScrollSpy).observe(docContent, { childList: true });
        bindScrollSpy();
    }

    // 2. Tiempo estimado de lectura + Botón Modo Enfoque en .reader-head
    const readerHead = document.querySelector('.reader-head'); // Declara e inicializa variable local
    const layoutEl = document.querySelector('.layout'); // Declara e inicializa variable local
    if (readerHead && docContent && !readerHead.querySelector('.reader-tools')) { // Evalúa condición lógica
        const tools = document.createElement('div'); // Declara e inicializa variable local
        tools.className = 'reader-tools';

        const readTime = document.createElement('span'); // Declara e inicializa variable local
        readTime.className = 'read-time-badge';
        const updateReadTime = () => {
            const words = (docContent.textContent || '').trim().split(/\s+/).filter(Boolean).length; // Declara e inicializa variable local
            const mins = Math.max(1, Math.round(words / 200)); // Declara e inicializa variable local
            readTime.textContent = `⏱️ ~${mins} min`; // Actualiza texto plano en el DOM
        };
        new MutationObserver(updateReadTime).observe(docContent, { childList: true });
        updateReadTime();
        tools.appendChild(readTime);

        if (layoutEl) { // Evalúa condición lógica
            const focusBtn = document.createElement('button'); // Declara e inicializa variable local
            focusBtn.type = 'button';
            focusBtn.className = 'btn';
            focusBtn.textContent = '📖 Modo Enfoque'; // Actualiza texto plano en el DOM
            focusBtn.addEventListener('click', () => { // Registra escuchador de evento en el DOM
                const on = layoutEl.classList.toggle('focus-mode'); // Declara e inicializa variable local
                focusBtn.textContent = on ? '📑 Mostrar Paneles' : '📖 Modo Enfoque'; // Actualiza texto plano en el DOM
            });
            tools.appendChild(focusBtn);
        }

        const modBtn = document.getElementById('moduleBtn'); // Declara e inicializa variable local
        if (modBtn) tools.appendChild(modBtn); // Evalúa condición lógica
        readerHead.appendChild(tools);
    }

    // 3. Botón flotante ↑ Subir
    if (!document.getElementById('backToTopDocs')) { // Evalúa condición lógica
        const topBtn = document.createElement('button'); // Declara e inicializa variable local
        topBtn.id = 'backToTopDocs';
        topBtn.type = 'button';
        topBtn.textContent = '↑ Subir'; // Actualiza texto plano en el DOM
        topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        document.body.appendChild(topBtn);
        window.addEventListener('scroll', () => { // Registra escuchador de evento en el DOM
            topBtn.classList.toggle('visible', window.scrollY > 400);
        }, { passive: true });
    }

    // 4. Atajo de teclado ("/" o Ctrl+K) para enfocar #docSearch y Escape para limpiar
    const docSearchInput = document.getElementById('docSearch'); // Declara e inicializa variable local
    if (docSearchInput) { // Evalúa condición lógica
        document.addEventListener('keydown', (e) => { // Registra escuchador de evento en el DOM
            if ((e.key === '/' || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) && document.activeElement !== docSearchInput) { // Evalúa condición lógica
                e.preventDefault();
                docSearchInput.focus();
                docSearchInput.select();
            } else if (e.key === 'Escape' && document.activeElement === docSearchInput && docSearchInput.value) {
                docSearchInput.value = '';
                docSearchInput.dispatchEvent(new Event('input'));
            }
        });
    }

    // Soporte universal de enlace directo ?doc=<archivo> en cualquiera de los 5 visores
    const reqDoc = new URLSearchParams(window.location.search).get('doc'); // Declara e inicializa variable local
    if (reqDoc && docList) { // Evalúa condición lógica
        const target = Array.from(docList.querySelectorAll('.doc-item')).find(b =>
            b.textContent.toLowerCase().includes(reqDoc.toLowerCase())
        );
        if (target && !target.classList.contains('active')) target.click(); // Evalúa condición lógica
    }
})();


