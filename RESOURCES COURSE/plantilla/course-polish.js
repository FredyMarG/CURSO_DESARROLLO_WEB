/**
 * ============================================================================
 * TRANSFORMADOR DE INTERFAZ UNIFICADA ESTILO JUNIOR LEVEL (ARRAYS)
 * Convierte automáticamente los módulos de HTML/CSS, JS Mid y JS Master
 * al formato: .jr-top-nav -> .jr-hero -> #jrDocSlides -> .jr-main-grid -> .jr-console-panel
 * Documentación línea por línea en español.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    const body = document.body; // Lee las opciones declaradas por el módulo.
    const academyRoot = new URL("../../", document.currentScript.src); // Ubica Resources en HTTP local y file://.
    const registry = window.ACADEMY_PORTAL_REGISTRY; // Usa el registro local cuando la vista está matriculada.
    const registeredModules = (registry?.resources || []).filter(item => item.kind === "module");
    const currentPath = new URL(location.href); // Normaliza enlaces a carpetas, consultas y fragmentos.
    currentPath.search = "";
    currentPath.hash = "";
    if (currentPath.pathname.endsWith("/")) currentPath.pathname += "index.html";
    const currentModule = registeredModules.find(item => new URL(item.href, academyRoot).href === currentPath.href);
    const course = registry?.navigation.find(item => item.id === currentModule?.courseId); // Conserva los metadatos del curso actual.
    const rawFolder = body.dataset.gitModule || body.dataset.courseModule || currentModule?.title || document.title;
    const topicFolder = rawFolder; // Mantiene el título histórico de los módulos existentes.
    const fileBase = currentPath.pathname.split("/").at(-1).replace(/\.html?$/i, ""); // Ayuda a resolver apuntes anteriores.
    const fixedGitTheme = Boolean(body.dataset.gitModule); // Activa la lectura acreditada compatible con el progreso del piloto.
    const docFile = currentModule?.docFile || body.dataset.courseDocFile; // La ficha puede identificar su apunte exacto.
    const portalHref = new URL("index.html", academyRoot).href; // Resuelve los accesos generales desde el motor.
    const docsHref = new URL(course?.docs?.href || portalHref, academyRoot); // Destino registrado o entrada de la academia.
    if (body.dataset.courseDocs) docsHref.href = new URL(body.dataset.courseDocs, location.href).href; // Admite vistas de plantilla.
    if (docFile) docsHref.searchParams.set("doc", docFile); // El visor abre la guía solicitada.
    const meta = {
        badge: course?.badge || document.querySelector(".brand-badge")?.textContent.trim() || "📘 CURSO WEB",
        levelLabel: course?.title ? "🔀 " + course.title : "📘 Curso",
        filter: course?.id || "all",
        docsHref: docsHref.href,
        portalHref,
    };
    const icon = currentModule?.icons?.[0] || course?.icons?.[0]; // Respeta las marcas declaradas por el curso.
    if (icon) {
        const link = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement("link")), { rel: "icon" });
        link.type = "image/svg+xml"; // También funciona con la red externa bloqueada.
        link.href = new URL("RESOURCES COURSE/assets/icons/" + icon, academyRoot).href;
    }
    const tech = body.dataset.tech || (fixedGitTheme ? "git" : course?.theme); // El tema fijo reemplaza la paleta aleatoria.
    if (tech) {
        body.dataset.tech = tech; // Selecciona la identidad de la hoja consolidada.
        body.dataset.theme ||= tech; // Respeta una variante explícita existente.
    }

    const slides = Array.from(document.querySelectorAll('.presentation-wrapper .slide')); // Declara e inicializa variable local
    if (slides.length === 0) return; // Evalúa condición lógica

    // Extrae datos de la portada (Slide 1)
    const heroSlide = slides[0]; // Declara e inicializa variable local
    const heroTitle = heroSlide.querySelector('h1')?.textContent.trim() || topicFolder; // Declara e inicializa variable local
    const heroDesc = (fixedGitTheme
        ? (heroSlide.querySelector('.hero-subtitle, .lead-text') || [...heroSlide.querySelectorAll('p')].find(p => !p.closest('.course-learning-guide')))
        : heroSlide.querySelector('.hero-subtitle, .lead-text, p'))?.textContent.trim() || ''; // Prioriza la descripción real y evita duplicar los requisitos plegables. // Declara e inicializa variable local
    const heroBadgeText = document.querySelector('.brand-badge')?.textContent.trim() || meta.badge; // Declara e inicializa variable local

    // Separa diapositivas de teoría vs Lab y Quiz
    const labSlides = []; // Declara e inicializa variable local
    const quizSlides = []; // Declara e inicializa variable local
    const theorySlides = []; // Declara e inicializa variable local

    slides.slice(1).forEach(s => {
        const isLab = s.dataset.lab === 'true' || Boolean(s.querySelector('#labEditor, .lab-panel, #ckConsole, #screenConsole')); // Declara e inicializa variable local
        const isQuiz = Boolean(s.querySelector('.quiz-container, .quiz-box')); // Declara e inicializa variable local
        if (isLab) labSlides.push(s); // Evalúa condición lógica
        else if (isQuiz) quizSlides.push(s); // Evalúa condición alternativa
        else theorySlides.push(s); // Rama alternativa
    });

    // Construye el contenedor principal .jr-app-shell
    const shell = document.createElement('div'); // Declara e inicializa variable local
    shell.className = 'jr-app-shell';

    // 1. Barra superior
    const topNav = document.createElement('nav'); // Declara e inicializa variable local
    topNav.className = 'jr-top-nav';
    topNav.innerHTML = `
        <span class="jr-nav-badge">${meta.badge} · ${topicFolder}</span>
        <div class="jr-nav-right">
            <a class="jr-nav-link" href="${meta.portalHref}?filter=${meta.filter}" title="Volver a ${meta.levelLabel}">${meta.levelLabel}</a>
            <a class="jr-nav-link" href="${meta.docsHref}">📘 Apuntes</a>
            <a class="jr-nav-link" href="${meta.portalHref}?filter=proyectos">🚀 Proyectos</a>
            <a class="jr-nav-link primary" href="${meta.portalHref}">🏠 Portal Principal</a>
        </div>
    `;
    shell.appendChild(topNav);

    // 2. Cabecera .jr-hero (usa textContent para no interpretar etiquetas literales como <iframe> o <form>)
    const hero = document.createElement('header'); // Declara e inicializa variable local
    hero.className = 'jr-hero';
    const badgeEl = document.createElement('span'); // Declara e inicializa variable local
    badgeEl.className = 'jr-hero-badge';
    badgeEl.textContent = heroBadgeText; // Actualiza texto plano en el DOM
    const h1El = document.createElement('h1'); // Declara e inicializa variable local
    h1El.textContent = heroTitle; // Actualiza texto plano en el DOM
    const pEl = document.createElement('p'); // Declara e inicializa variable local
    pEl.textContent = heroDesc; // Actualiza texto plano en el DOM
    if (fixedGitTheme) pEl.className = 'jr-hero-description'; // Permite distinguir la introducción de los requisitos del módulo.
    hero.append(badgeEl, h1El, pEl);
    shell.appendChild(hero);
    if (fixedGitTheme) {
        // Conserva los requisitos de la portada dentro de la interfaz reconstruida.
        const readingGuide = heroSlide.querySelector('.course-learning-guide');
        if (readingGuide) hero.appendChild(readingGuide);
    }

    // 3. Carrusel de teoría (#jrDocSlides)
    if (theorySlides.length > 0) { // Evalúa condición lógica
        const docBox = document.createElement('section'); // Declara e inicializa variable local
        docBox.className = 'jr-doc-slides';
        docBox.innerHTML = `
            <div class="jr-slides-bar">
                <div>
                    <div class="jr-slides-kicker">📘 TEORÍA INTERACTIVA — ${topicFolder.toUpperCase()}</div>
                    <div class="jr-slides-ind" id="jrSlideInd">Diapositiva 1 / ${theorySlides.length}</div>
                </div>
                <div class="jr-slides-btns">
                    <button type="button" class="jr-slide-btn" id="jrPrevBtn">⬅ Anterior</button>
                    <button type="button" class="jr-slide-btn" id="jrNextBtn">Siguiente ➡</button>
                    <button type="button" class="jr-slide-btn" id="jrMdToggleBtn" title="Leer la guía teórica completa sin salir de las diapositivas">📖 Guía</button>
                    <a class="jr-slides-apuntes" href="${meta.docsHref}">Apuntes ↗</a>
                </div>
            </div>
            <div id="jrSlidesBody"></div>
            <div class="jr-md-panel" id="jrMdPanel" aria-live="polite">
                <div class="jr-md-toc" id="jrMdToc"></div>
                <div class="jr-md-body" id="jrMdBody"><p>Cargando guía teórica...</p></div>
            </div>
        `;

        const slidesBody = docBox.querySelector('#jrSlidesBody'); // Declara e inicializa variable local
        theorySlides.forEach((s, idx) => {
            const pane = document.createElement('div'); // Declara e inicializa variable local
            pane.className = 'jr-doc-slide' + (idx === 0 ? ' active' : '');
            const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
            while (content.firstChild) pane.appendChild(content.firstChild);
            // Sincroniza el número de DIAPOSITIVA N del kicker con la posición real en el carrusel (1..N)
            pane.querySelectorAll('.slide-kicker').forEach(k => {
                if (/DIAPOSITIVA\s+\d+/i.test(k.textContent)) {
                    k.textContent = k.textContent.replace(/DIAPOSITIVA\s+\d+/i, `DIAPOSITIVA ${idx + 1}`);
                }
            });
            slidesBody.appendChild(pane);
        });

        const panes = Array.from(slidesBody.querySelectorAll('.jr-doc-slide')); // Declara e inicializa variable local
        const ind = docBox.querySelector('#jrSlideInd'); // Declara e inicializa variable local
        const prevBtn = docBox.querySelector('#jrPrevBtn'); // Declara e inicializa variable local
        const nextBtn = docBox.querySelector('#jrNextBtn'); // Declara e inicializa variable local
        const gitFinish = fixedGitTheme ? document.createElement('button') : null;
        if (gitFinish) {
            // El final del carrusel ofrece registrar lectura, sin modificar el resultado de evaluación.
            gitFinish.type = 'button';
            gitFinish.className = 'jr-slide-btn';
            gitFinish.textContent = 'Completar lectura';
            nextBtn.after(gitFinish);
            gitFinish.addEventListener('click', () => {
                if (recordGitReading(true)) gitFinish.textContent = 'Lectura completada';
            });
        }
        let cur = 0; // Declara e inicializa variable local

        function showSlide(idx) { // Define función reutilizable
            cur = Math.max(0, Math.min(panes.length - 1, idx));
            panes.forEach((p, i) => p.classList.toggle('active', i === cur));
            ind.textContent = `Diapositiva ${cur + 1} / ${panes.length}`; // Actualiza contenido en el DOM
            prevBtn.disabled = cur === 0;
            nextBtn.disabled = cur === panes.length - 1;
            if (gitFinish) gitFinish.hidden = cur !== panes.length - 1;
        }
        /** Registra que el estudiante navegó por la teoría en el mismo historial que usa el cuestionario. */
        function recordGitReading(complete = false) {
            if (!fixedGitTheme) return false;
            try {
                // El motor anterior ya usa la ruta corta. Conservarla permite leer también el puntaje existente.
                const reports = JSON.parse(localStorage.getItem('curso_web_progress') || '{}');
                if (!reports || typeof reports !== 'object' || Array.isArray(reports)) return false;
                const key = rawFolder + '/index.html';
                reports[key] = { ...reports[key], readingVisited: true };
                if (complete) reports[key].readingCompleted = true;
                localStorage.setItem('curso_web_progress', JSON.stringify(reports));
                return true;
            } catch {
                // El bloqueo de almacenamiento deja disponibles los controles de lectura.
                return false;
            }
        }
        prevBtn.addEventListener('click', () => { showSlide(cur - 1); recordGitReading(); logConsole(`⬅ Diapositiva ${cur + 1}/${panes.length}`); });
        nextBtn.addEventListener('click', () => { showSlide(cur + 1); recordGitReading(); logConsole(`➡ Diapositiva ${cur + 1}/${panes.length}`); });
        showSlide(0);

        // Visor integrado de la guía Markdown (.md) del módulo dentro de las diapositivas
        const mdToggleBtn = docBox.querySelector('#jrMdToggleBtn'); // Botón "📖 Guía"
        const mdPanel = docBox.querySelector('#jrMdPanel');         // Panel colapsable del lector
        const mdToc = docBox.querySelector('#jrMdToc');             // Barra superior de saltos a secciones ##
        const mdBody = docBox.querySelector('#jrMdBody');           // Contenedor HTML renderizado del .md
        let mdLoaded = false;                                       // Evita recargar docs-data.js si ya se abrió antes

        // Normaliza textos (sin tildes, minúsculas, sin extensión .md) para emparejar carpeta -> archivo .md
        const normText = (s) => String(s || '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/\.md$/i, '')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();

        // Escapa caracteres HTML peligrosos antes de convertir sintaxis Markdown
        const escHtml = (s) => String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');

        // Convierte formato Markdown en línea (`código`, **negrita**, *cursiva*)
        const inlineMd = (s) => escHtml(s)
            .replace(/`([^`]+)`/g, '<code>$1</code>')
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');

        // Convierte texto Markdown completo (encabezados, tablas, bloques de código, listas y citas) a HTML seguro
        function renderMarkdownSimple(md) {
            const lines = md.replace(/\r\n/g, '\n').split('\n');
            const out = [];
            let inCode = false;
            let codeBuf = [];
            let inList = false;
            let inTable = false;
            let tableHeaderDone = false;

            const closeList = () => { if (inList) { out.push('</ul>'); inList = false; } };
            const closeTable = () => { if (inTable) { out.push('</tbody></table>'); inTable = false; tableHeaderDone = false; } };

            for (const line of lines) {
                if (line.trim().startsWith('```')) {
                    closeList(); closeTable();
                    if (!inCode) { inCode = true; codeBuf = []; }
                    else { out.push(`<pre><code>${escHtml(codeBuf.join('\n'))}</code></pre>`); inCode = false; }
                    continue;
                }
                if (inCode) { codeBuf.push(line); continue; }

                const t = line.trim(); // Declara e inicializa variable local
                if (!t) { closeList(); closeTable(); continue; }
                if (/^---+$/.test(t)) { closeList(); closeTable(); out.push('<hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:12px 0;">'); continue; }

                if (t.startsWith('|') && t.endsWith('|')) { // Evalúa condición lógica
                    closeList();
                    const cells = t.slice(1, -1).split('|').map(c => c.trim()); // Declara e inicializa variable local
                    if (cells.every(c => /^:?-{2,}:?$/.test(c))) { tableHeaderDone = true; continue; }
                    if (!inTable) { // Evalúa condición lógica
                        inTable = true;
                        out.push('<table><thead><tr>' + cells.map(c => `<th>${inlineMd(c)}</th>`).join('') + '</tr></thead><tbody>');
                        continue;
                    }
                    out.push('<tr>' + cells.map(c => `<td>${inlineMd(c)}</td>`).join('') + '</tr>');
                    continue;
                } else {
                    closeTable();
                }

                const hMatch = t.match(/^(#{1,3})\s+(.+)$/); // Declara e inicializa variable local
                if (hMatch) { // Evalúa condición lógica
                    closeList();
                    const lvl = hMatch[1].length; // Declara e inicializa variable local
                    const idAttr = lvl === 2 ? ` data-md-sec="${out.length}"` : ''; // Declara e inicializa variable local
                    out.push(`<h${lvl}${idAttr}>${inlineMd(hMatch[2])}</h${lvl}>`);
                    continue;
                }
                if (t.startsWith('> ')) { closeList(); out.push(`<blockquote>${inlineMd(t.slice(2))}</blockquote>`); continue; }
                if (/^[-*]\s+/.test(t) || /^\d+\.\s+/.test(t)) { // Evalúa condición lógica
                    if (!inList) { out.push('<ul>'); inList = true; }
                    out.push(`<li>${inlineMd(t.replace(/^([-*]|\d+\.)\s+/, ''))}</li>`);
                    continue;
                }
                closeList();
                out.push(`<p>${inlineMd(t)}</p>`);
            }
            closeList(); closeTable();
            return out.join('\n'); // Retorna el resultado de la función
        }

        function resolveDocKey(docsMap) { // Define función reutilizable
            const keys = Object.keys(docsMap || {}); // Declara e inicializa variable local
            if (keys.length === 0) return null; // Evalúa condición lógica
            if (docFile && docsMap[docFile]) return docFile; // Prioriza el identificador de Markdown declarado.
            const targets = [normText(topicFolder), normText(rawFolder), normText(fileBase)].filter(Boolean); // Declara e inicializa variable local
            for (const target of targets) { // Itera sobre elementos o rango
                const exact = keys.find(k => normText(k) === target); // Declara e inicializa variable local
                if (exact) return exact; // Evalúa condición lógica
            }
            for (const target of targets) { // Itera sobre elementos o rango
                const partial = keys.find(k => {
                    const nk = normText(k); // Declara e inicializa variable local
                    return nk.includes(target) || target.includes(nk); // Retorna el resultado de la función
                });
                if (partial) return partial; // Evalúa condición lógica
            }
            return keys[0]; // Retorna el resultado de la función
        }

        function loadDocsScript(src) { // Define función reutilizable
            return new Promise((resolve, reject) => {
                if (window.DOCS_CONTENT) return resolve(window.DOCS_CONTENT); // Evalúa condición lógica
                const s = document.createElement('script'); // Declara e inicializa variable local
                s.src = src;
                s.onload = () => resolve(window.DOCS_CONTENT || {});
                s.onerror = () => reject(new Error('No se pudo cargar docs-data.js'));
                document.head.appendChild(s);
            });
        }

        mdToggleBtn?.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
            const willOpen = !mdPanel.classList.contains('open'); // Declara e inicializa variable local
            mdPanel.classList.toggle('open', willOpen);
            mdToggleBtn.classList.toggle('active', willOpen);
            if (!willOpen || mdLoaded) return; // Evalúa condición lógica

            const docsDataSrc = body.dataset.courseDocsData
                ? new URL(body.dataset.courseDocsData, location.href).href
                : new URL('docs-data.js', meta.docsHref).href; // Declara e inicializa variable local
            try {
                const docsMap = await loadDocsScript(docsDataSrc); // Declara e inicializa variable local
                const key = resolveDocKey(docsMap); // Declara e inicializa variable local
                if (!key || !docsMap[key]) { // Evalúa condición lógica
                    mdBody.innerHTML = `<p>No se encontró una guía .md asociada. Puedes abrir <a href="${meta.docsHref}" style="color:#38bdf8;">Apuntes ↗</a>.</p>`; // Actualiza estructura HTML interna
                    return; // Retorna el resultado de la función
                }
                mdBody.innerHTML = renderMarkdownSimple(docsMap[key]); // Actualiza estructura HTML interna
                const h2s = Array.from(mdBody.querySelectorAll('h2')); // Declara e inicializa variable local
                mdToc.innerHTML = ''; // Actualiza estructura HTML interna
                h2s.forEach(h2 => {
                    const btn = document.createElement('button'); // Declara e inicializa variable local
                    btn.type = 'button';
                    btn.textContent = h2.textContent.slice(0, 34); // Actualiza texto plano en el DOM
                    btn.addEventListener('click', () => h2.scrollIntoView({ behavior: 'smooth', block: 'start' }));
                    mdToc.appendChild(btn);
                });
                mdLoaded = true;
                logConsole(`📖 Guía teórica "${key}" cargada dentro de las diapositivas`, 'ok');
            } catch {
                const link = document.createElement('a');
                link.href = meta.docsHref;
                link.textContent = 'Apuntes ↗';
                const message = document.createElement('p');
                message.append('No se pudo cargar la guía en línea. Abre ', link, '.');
                mdBody.replaceChildren(message);
            }
        });

        shell.appendChild(docBox);
    }

    // 4. Rejilla principal (.jr-main-grid): Lab + Reto Práctico + Quiz
    const mainGrid = document.createElement('main'); // Declara e inicializa variable local
    mainGrid.className = 'jr-main-grid';

    labSlides.forEach(s => {
        const card = document.createElement('section'); // Declara e inicializa variable local
        card.className = 'jr-card full-span';
        const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
        while (content.firstChild) card.appendChild(content.firstChild);
        card.querySelectorAll('.slide-kicker').forEach(k => {
            k.textContent = k.textContent.replace(/^DIAPOSITIVA\s+\d+\s*[·\-–]\s*/i, '');
        });
        mainGrid.appendChild(card);
    });

    // Cada módulo aporta su práctica declarativa y mantiene su propia lógica de validación.
    const practice = document.querySelector('[data-course-practice], [data-git-lesson]');
    if (practice) mainGrid.appendChild(practice); // Conserva la posición de la práctica entre laboratorio y evaluación.

    quizSlides.forEach(s => {
        const card = document.createElement('section'); // Declara e inicializa variable local
        card.className = 'jr-card';
        const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
        while (content.firstChild) card.appendChild(content.firstChild);
        card.querySelectorAll('.slide-kicker').forEach(k => {
            k.textContent = k.textContent.replace(/^DIAPOSITIVA\s+\d+\s*[·\-–]\s*/i, '');
        });
        mainGrid.appendChild(card);
    });

    shell.appendChild(mainGrid);

    // 5. Consola en Vivo (.jr-console-panel)
    const consolePanel = document.createElement('section'); // Declara e inicializa variable local
    consolePanel.className = 'jr-console-panel';
    consolePanel.innerHTML = `
        <div class="jr-console-header">
            <h2>Registro de Consola en Vivo (también en DevTools)</h2>
            <button type="button" class="jr-slide-btn" id="jrClearLog">Limpiar</button>
        </div>
        <div class="jr-console-log" id="jrConsoleLog"></div>
    `;
    shell.appendChild(consolePanel);

    const logBox = consolePanel.querySelector('#jrConsoleLog'); // Declara e inicializa variable local
    function logConsole(msg, type = '') { // Define función reutilizable
        if (!logBox) return; // Evalúa condición lógica
        const line = document.createElement('div'); // Declara e inicializa variable local
        line.className = `jr-log-line ${type}`.trim();
        const hora = new Date().toLocaleTimeString(); // Declara e inicializa variable local
        line.textContent = `[${hora}] ${msg}`; // Actualiza contenido en el DOM
        logBox.appendChild(line);
        logBox.scrollTop = logBox.scrollHeight;
    }
    consolePanel.querySelector('#jrClearLog').addEventListener('click', () => { // Registra escuchador de evento en el DOM
        logBox.innerHTML = ''; // Actualiza contenido en el DOM
    });

    // Cada vista registrada navega solo entre módulos del mismo curso.
    if (currentModule) {
        const sequence = registeredModules.filter(item => item.courseId === currentModule.courseId); // Conserva los cambios de nivel del mismo curso.
        const index = sequence.indexOf(currentModule); // Ubica el módulo dentro de su itinerario.
        const target = item => item ? { href: new URL(item.href, academyRoot).href, label: item.title } : null; // Resuelve destinos y omite extremos.
        const prevTarget = target(sequence[index - 1]); // En el primer módulo no hay anterior.
        const nextTarget = target(sequence[index + 1]); // En el último módulo no hay siguiente.

        // Helper reutilizable para crear enlaces de navegación uniformes en barra superior e inferior
        const makeNavLink = (href, text) => {
            const a = document.createElement('a'); // Crea elemento <a>
            a.className = 'jr-nav-link'; // Aplica clase unificada de navegación
            a.href = href; // Asigna URL de destino
            a.textContent = text; // Inserta texto seguro sin interpretar HTML
            return a; // Retorna el enlace construido
        };

        const navRightEl = topNav.querySelector('.jr-nav-right'); // Contenedor derecho de la barra superior
        const firstNavLink = navRightEl?.querySelector('.jr-nav-link') || null; // Punto de inserción antes de los botones globales
        if (prevTarget && navRightEl) navRightEl.insertBefore(makeNavLink(prevTarget.href, `⬅ ${prevTarget.label}`), navRightEl.querySelector('.jr-nav-link')); // Acceso al módulo anterior
        if (nextTarget && navRightEl) navRightEl.appendChild(makeNavLink(nextTarget.href, `${nextTarget.label} ➡`)); // Acceso al módulo siguiente
        // Creamos también una barra inferior cómoda al terminar la lección
        const bottomModNav = document.createElement('nav'); // Crea barra inferior de módulos
        bottomModNav.setAttribute('aria-label', 'Navegación entre módulos'); // Identifica la región para navegación asistida.
        bottomModNav.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:20px;padding:14px 18px;background:rgba(15,23,42,0.75);border:1px solid rgba(255,255,255,0.1);border-radius:14px;'; // Estilos en línea
        bottomModNav.innerHTML = `
            ${prevTarget ? `<a class="jr-nav-link" href="${prevTarget.href}">⬅ Anterior: ${prevTarget.label}</a>` : '<span></span>'}
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <a class="jr-nav-link" href="${meta.portalHref}?filter=${meta.filter}">${meta.levelLabel}</a>
                <a class="jr-nav-link" href="${meta.docsHref}">📘 Ver Apuntes</a>
            </div>
            ${nextTarget ? `<a class="jr-nav-link primary" href="${nextTarget.href}">Siguiente: ${nextTarget.label} ➡</a>` : '<span></span>'}
        `; // Inserta enlaces inferior anterior, nivel, apuntes y siguiente
        shell.appendChild(bottomModNav); // Añade la barra al final del contenedor principal
    }

    document.body.classList.add('jr-unified');
    document.body.prepend(shell);
    logConsole(`🚀 Módulo "${topicFolder}" cargado con estructura unificada Junior Level.`, 'ok');
})();

