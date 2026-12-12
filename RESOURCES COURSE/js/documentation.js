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
 * Dependencias: registro de cursos o catálogo explícito `ACADEMY_DOCS`, contenido `DOCS_CONTENT`
 * y los motores compartidos de Markdown, portapapeles y desplazamiento.
 */
        // Activamos el modo estricto de JavaScript
        "use strict";

        const academyResourcesRoot = new URL('../', document.currentScript.src); // Resuelve recursos locales incluso con file://.
        const academyRepositoryRoot = new URL('../', academyResourcesRoot); // Resuelve rutas del registro desde la raíz publicada.
        const docsCourseId = document.body.dataset.courseId; // Identifica el itinerario que aporta las guías.
        const registeredDocs = docsCourseId && window.ACADEMY_PORTAL_REGISTRY?.resources
            .filter(item => item.courseId === docsCourseId && item.kind === 'module' && item.docFile) // Selecciona apuntes en orden pedagógico.
            .flatMap(item => {
                const module = new URL(item.href, academyRepositoryRoot).href; // Conserva el destino canónico.
                const primary = { file: item.docFile, title: item.docTitle || item.title, module }; // Apunte principal.
                const supplements = (item.supplementalDocs || []).map(file => ({ file, title: 'Complemento · ' + file.replace(/\.md$/i, ''), module })); // Mantiene apuntes adicionales junto a su módulo.
                return [primary, ...supplements]; // Respeta el itinerario y evita perder material.
            });
        const DOCS = registeredDocs || window.ACADEMY_DOCS; // Un curso registrado usa rutas actuales, la muestra puede declarar su propio catálogo.
        if (!Array.isArray(DOCS) || !DOCS.length) throw new Error('Catálogo de apuntes vacío');
        window.ACADEMY_DOCS = DOCS; // Mantiene la API que los lectores anteriores exponían.
        const renderDocsDiagrams = window[document.body.dataset.docsDiagrams] || window.ACADEMY_DOCS_RENDER_DIAGRAMS; // Usa la extensión pedagógica si la vista la declara.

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
            const { html, toc } = renderAcademyMarkdown(md, window.location.href); // Convierte Markdown a HTML e índice
            docContent.innerHTML = html; // Inserta el contenido en el DOM

            // Expone las relaciones del diagrama como texto accesible mediante el lector local.
            if (typeof renderDocsDiagrams === 'function') renderDocsDiagrams(docContent); // Permite que el curso represente sus propios diagramas.

            // Renderiza todos los enlaces del documento en la tabla de contenido derecha
            tocList.innerHTML = toc
                .map((t) => `<a class="toc-link lvl-${t.lvl}" href="#${t.id}">${escapeAcademyMarkdownText(t.text)}</a>`) // El índice muestra los títulos como texto.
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
                        // Delega la selección y su comprobación a clipboard.js para ofrecer copia manual.
                        if (!selectAcademyCopyText(code)) {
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

        // Dibuja la lista de apuntes con búsqueda tolerante a acentos y estado accesible.
        const searchStatus = document.createElement("p"); // Mantiene un único contador, fuera de la lista de botones.
        searchStatus.className = "academy-doc-search-status"; // Comparte el estilo del lector.
        searchStatus.setAttribute("role", "status"); // Anuncia coincidencias sin desplazar el foco.
        docList.before(searchStatus); // Sitúa el resultado junto a la búsqueda.
        const normalizeSearch = value => String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); // Iguala acentos y mayúsculas.
        function renderSidebar(q = "") {
            const terms = normalizeSearch(q).split(/\s+/).filter(Boolean); // Permite combinar palabras en cualquier orden.
            docList.replaceChildren(); // Conserva el contenedor y su semántica.
            const matches = DOCS.filter(doc => { // Busca en el título y el contenido local real.
                const text = normalizeSearch(doc.title + " " + ((window.DOCS_CONTENT && window.DOCS_CONTENT[doc.file]) || ""));
                return terms.every(term => text.includes(term)); // Exige todas las palabras de búsqueda.
            });
            searchStatus.textContent = matches.length ? matches.length + " de " + DOCS.length + " apuntes" : "No hay apuntes que coincidan. Prueba otra búsqueda."; // Informa incluso cuando no hay resultados.
            matches.forEach((doc) => {
                // Creamos un botón para cada apunte coincidente
                const b = document.createElement("button");
                // Señala el apunte activo también a las tecnologías de asistencia.
                b.className = "doc-item" + (doc.file === activeFile ? " active" : "");
                // Solo el apunte que está abierto recibe el estado que anuncia el lector de pantalla.
                if (doc.file === activeFile) b.setAttribute("aria-current", "true");
                // El título ayuda a reconocer la guía y el nombre de archivo permite localizar su fuente.
                const title = document.createElement("strong"); // Presenta el título como texto, no HTML.
                title.textContent = doc.title;
                const filename = document.createElement("span"); // Conserva la referencia al archivo fuente.
                filename.textContent = doc.file;
                b.append(title, filename);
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
    const courses = window.ACADEMY_PORTAL_REGISTRY?.navigation || []; // El lector puede abrirse sin centros registrados.
    const DOC_CENTERS = courses.filter(course => course.group === 'courses' && course.docs?.href).map(course => ({
        label: course.docs.label || course.title, // La etiqueta breve es opcional.
        href: new URL(course.docs.href, academyRepositoryRoot).href, // Conserva rutas con espacios y acentos.
        icon: course.icons?.[0] ? new URL('assets/icons/' + course.icons[0], academyResourcesRoot).href : '', // Resuelve la marca del centro desde los recursos comunes.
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

    const declaredTheme = activeCenter?.theme || document.body.dataset.tech || 'node'; // El centro, el HTML o la plantilla deciden la tecnología.
    const theme = ['junior', 'mid', 'master'].includes(declaredTheme) ? 'js' : declaredTheme; // Los nombres históricos comparten la paleta JavaScript.
    document.documentElement.dataset.tech = theme; // La hoja común resuelve los colores del lector desde la tecnología.

    // Construye el contenedor de navegación entre documentaciones
    const nav = document.createElement('nav'); // Declara e inicializa variable local
    nav.className = 'docs-switcher';
    nav.setAttribute('aria-label', 'Cambiar de documentación');

    DOC_CENTERS.forEach((center) => {
        const a = document.createElement('a'); // Declara e inicializa variable local
        const isCurrent = center === activeCenter; // Solo el centro abierto recibe el estado activo.
        a.className = 'docs-switch-pill' + (isCurrent ? ' active' : '');
        a.href = encodeURI(center.href);
        a.dataset.tech = ['junior', 'mid', 'master'].includes(center.theme) ? 'js' : center.theme; // Identifica la tecnología de destino.
        if (center.icon) { // Usa exclusivamente la marca local registrada.
            const image = document.createElement('img'); // Crea un icono decorativo.
            image.src = center.icon; // Conserva la ruta resuelta desde el catálogo.
            image.alt = ''; // El nombre adyacente identifica el enlace.
            image.width = image.height = 18; // Reserva espacio uniforme.
            a.appendChild(image); // Sitúa el icono antes del nombre.
        }
        a.appendChild(document.createTextNode(center.label)); // Conserva la etiqueta original sin interpretar HTML.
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
        rp.setAttribute('aria-hidden', 'true'); // La barra visual complementa la navegación por encabezados.
        document.body.prepend(rp);
        let scrollRaf = 0; // Evita recalcular scrollHeight varias veces dentro del mismo fotograma.
        window.addEventListener('scroll', () => { // Registra escuchador pasivo en el DOM.
            if (scrollRaf) return; // Descarta lecturas repetidas hasta el siguiente repintado.
            scrollRaf = requestAnimationFrame(() => {
                scrollRaf = 0; // Libera el turno para el próximo desplazamiento.
                const max = document.documentElement.scrollHeight - window.innerHeight; // Calcula el recorrido desplazable.
                rp.style.width = max > 0 ? `${Math.min(100, Math.round((window.scrollY / max) * 100))}%` : '0%';
            });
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
        mountAcademyScrollTop(topBtn, 400); // Comparte el desplazamiento y conserva el umbral del lector.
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


