/**
 * Propósito: Visor externo estilizado para las soluciones en HTML puro de los 4 proyectos del curso HTML5.
 * Responsabilidades:
 *   - Cargar dinámicamente la página seleccionada de cada proyecto sin alterar los archivos HTML puros en disco.
 *   - Inyectar una hoja de estilo de presentación dentro del iframe en modo estilizado y permitir alternar a HTML puro o código fuente.
 *   - Sincronizar pestañas activas cuando el estudiante navega entre páginas dentro del propio iframe.
 * Dependencias: HTML/Proyectos/visor-solucion.html y RESOURCES COURSE/css/academy.css.
 */
(function () {
    "use strict";

    // Catálogo oficial de los 4 proyectos HTML5 y sus páginas de solución navegables.
    const PROJECTS = {
        "Fundamentos/01-sitio-informativo-personal": {
            badge: "PROYECTO 01 · FUNDAMENTOS (M01–M05)",
            level: "fundamentos",
            title: "Solución 01 · Sitio informativo personal multipágina",
            description: "Sitio semántico de 3 páginas en HTML5 puro. Alterna entre la vista estilizada de la academia, HTML puro sin CSS o el código fuente.",
            projectHref: "Fundamentos/01-sitio-informativo-personal/index.html",
            evalHref: "../Evaluaciones/fundamentos.html",
            evalLabel: "✅ Evaluación Fundamentos",
            files: [
                { file: "index.html", label: "Inicio (index.html)" },
                { file: "trayectoria.html", label: "Trayectoria (trayectoria.html)" },
                { file: "contacto.html", label: "Contacto (contacto.html)" }
            ]
        },
        "Intermedio/02-portal-academico-multimedia-y-formularios": {
            badge: "PROYECTO 02 · INTERMEDIO (M06–M10)",
            level: "intermedio",
            title: "Solución 02 · Portal académico multimedia y formularios",
            description: "Galería con figure, reproductores multimedia con WebVTT, tablas con scope y formulario nativo. Explora cada página con o sin estilo.",
            projectHref: "Intermedio/02-portal-academico-multimedia-y-formularios/index.html",
            evalHref: "../Evaluaciones/intermedio.html",
            evalLabel: "✅ Evaluación Intermedio",
            files: [
                { file: "index.html", label: "Inicio (index.html)" },
                { file: "clases.html", label: "Clases (clases.html)" },
                { file: "inscripcion.html", label: "Inscripción (inscripcion.html)" }
            ]
        },
        "Avanzado/03-portal-documental-accesible-y-seo": {
            badge: "PROYECTO 03 · AVANZADO (M11–M14)",
            level: "avanzado",
            title: "Solución 03 · Portal documental accesible y SEO",
            description: "Portal documental con enlace de salto, acordeón exclusivo details, popover nativo, Open Graph y picture responsivo.",
            projectHref: "Avanzado/03-portal-documental-accesible-y-seo/index.html",
            evalHref: "../Evaluaciones/avanzado.html",
            evalLabel: "✅ Evaluación Avanzado",
            files: [
                { file: "index.html", label: "Inicio (index.html)" },
                { file: "faq.html", label: "FAQ (faq.html)" }
            ]
        },
        "Avanzado/04-proyecto-integrador-final-html": {
            badge: "PROYECTO 04 · INTEGRADOR FINAL (M01–M15)",
            level: "avanzado",
            title: "Solución 04 · Proyecto integrador final HTML5",
            description: "Sitio multipágina completo en HTML5 puro con catálogo tabular, multimedia accesible y formulario de inscripción validado sin JS.",
            projectHref: "Avanzado/04-proyecto-integrador-final-html/index.html",
            evalHref: "../Evaluaciones/avanzado.html",
            evalLabel: "✅ Evaluación Avanzado",
            files: [
                { file: "index.html", label: "Inicio (index.html)" },
                { file: "catalogo.html", label: "Catálogo (catalogo.html)" },
                { file: "multimedia.html", label: "Multimedia (multimedia.html)" },
                { file: "inscripcion.html", label: "Inscripción (inscripcion.html)" }
            ]
        }
    };

    // Construye dinámicamente la hoja de estilo de presentación leyendo los tokens de color de data-tech en academy.css.
    function buildPreviewCss() {
        const computed = window.getComputedStyle(document.body);
        const accent = computed.getPropertyValue("--tech-accent").trim() || "#f97316";
        const accent2 = computed.getPropertyValue("--tech-accent-2").trim() || accent;
        const accentSoft = computed.getPropertyValue("--tech-accent-soft").trim() || "rgba(249, 115, 22, 0.14)";
        const accentBorder = computed.getPropertyValue("--tech-accent-border").trim() || "rgba(249, 115, 22, 0.35)";

        return `
        :root { color-scheme: dark; }
        * { box-sizing: border-box; }
        body {
            margin: 0 auto;
            max-width: 960px;
            padding: 24px 20px 40px;
            font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
            line-height: 1.65;
            background: #0b1120;
            color: #e2e8f0;
        }
        body > a[href^="#"] {
            display: inline-block;
            margin-bottom: 12px;
            padding: 6px 12px;
            border-radius: 8px;
            border: 1px solid ${accentBorder};
            background: ${accentSoft};
            color: ${accent};
            font-size: 0.86rem;
            font-weight: 600;
            text-decoration: none;
        }
        header, nav, main, article, section, aside, footer {
            border-radius: 14px;
        }
        header {
            padding: 18px 20px;
            margin-bottom: 20px;
            background: rgba(17, 25, 40, 0.88);
            border: 1px solid ${accentBorder};
        }
        header > p {
            margin: 0 0 10px;
            font-weight: 700;
            font-size: 1.05rem;
            color: #ffffff;
        }
        nav ul {
            list-style: none;
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 0;
            padding: 0;
        }
        nav a {
            display: inline-block;
            padding: 7px 13px;
            border-radius: 9px;
            border: 1px solid rgba(255, 255, 255, 0.16);
            background: rgba(255, 255, 255, 0.05);
            color: #f8fafc;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
        }
        nav a[aria-current="page"] {
            background: linear-gradient(135deg, ${accent}, ${accent2});
            color: #070a13;
            border-color: transparent;
        }
        main {
            display: grid;
            gap: 18px;
        }
        article, section, aside {
            padding: 18px 20px;
            background: rgba(17, 25, 40, 0.72);
            border: 1px solid rgba(255, 255, 255, 0.12);
        }
        aside {
            border-left: 3px solid ${accent};
        }
        footer {
            margin-top: 22px;
            padding: 14px 18px;
            background: rgba(17, 25, 40, 0.65);
            border: 1px solid rgba(255, 255, 255, 0.1);
            color: #94a3b8;
            font-size: 0.9rem;
        }
        h1, h2, h3 { color: #ffffff; line-height: 1.25; margin-top: 0; }
        h1 { font-size: clamp(1.5rem, 3vw, 2rem); }
        h2 { font-size: 1.25rem; color: ${accent}; }
        a { color: ${accent}; }
        code {
            padding: 2px 6px;
            border-radius: 6px;
            background: ${accentSoft};
            color: #f8fafc;
            font-family: ui-monospace, monospace;
            font-size: 0.9em;
        }
        img, video, audio, picture, iframe {
            max-width: 100%;
            border-radius: 10px;
        }
        figure {
            margin: 12px 0;
            padding: 12px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            background: rgba(7, 10, 19, 0.55);
        }
        figcaption {
            margin-top: 8px;
            color: #cbd5e1;
            font-size: 0.9rem;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 12px 0;
            background: rgba(7, 10, 19, 0.6);
            border-radius: 10px;
            overflow: hidden;
        }
        caption {
            text-align: left;
            font-weight: 700;
            color: ${accent};
            margin-bottom: 8px;
        }
        th, td {
            padding: 10px 12px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            text-align: left;
        }
        thead th {
            background: ${accentSoft};
            color: #ffffff;
        }
        fieldset {
            margin: 0 0 14px;
            padding: 14px 16px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.18);
        }
        legend {
            padding: 0 8px;
            font-weight: 700;
            color: ${accent};
        }
        label {
            display: block;
            margin: 10px 0 4px;
            font-weight: 600;
            color: #f1f5f9;
        }
        input, select, textarea {
            width: 100%;
            max-width: 480px;
            padding: 9px 12px;
            border-radius: 9px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            background: rgba(7, 10, 19, 0.9);
            color: #f8fafc;
            font: inherit;
        }
        input[type="checkbox"], input[type="radio"] {
            width: auto;
            margin-right: 6px;
        }
        button, input[type="submit"] {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 10px;
            padding: 9px 16px;
            border-radius: 10px;
            border: 1px solid transparent;
            background: linear-gradient(135deg, ${accent}, ${accent2});
            color: #070a13;
            font: inherit;
            font-weight: 700;
            cursor: pointer;
        }
        details {
            margin: 10px 0;
            padding: 10px 14px;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.14);
            background: rgba(7, 10, 19, 0.55);
        }
        summary {
            cursor: pointer;
            font-weight: 700;
            color: ${accent};
        }
        dialog {
            border-radius: 14px;
            border: 1px solid ${accentBorder};
            background: #0f172a;
            color: #f8fafc;
            padding: 20px;
            max-width: 460px;
        }
        dialog::backdrop {
            background: rgba(2, 6, 23, 0.72);
        }
    `;
    }

    // Referencias a los elementos de la interfaz del visor.
    const badgeEl = document.getElementById("solutionBadge");
    const titleEl = document.getElementById("solutionTitle");
    const descEl = document.getElementById("solutionDescription");
    const backLinkEl = document.getElementById("backToProjectLink");
    const evalLinkEl = document.getElementById("evalLink");
    const fileTabsEl = document.getElementById("solutionFileTabs");
    const frameEl = document.getElementById("solutionFrame");
    const sourceWrapEl = document.getElementById("solutionSourceWrap");
    const sourceLabelEl = document.getElementById("solutionSourceLabel");
    const sourceCodeEl = document.getElementById("solutionSourceCode");
    const noticeEl = document.getElementById("solutionNotice");
    const openRawLinkEl = document.getElementById("openRawLink");
    const modeStyledBtn = document.getElementById("modeStyledBtn");
    const modeRawBtn = document.getElementById("modeRawBtn");
    const modeSourceBtn = document.getElementById("modeSourceBtn");
    const copySourceBtn = document.getElementById("copySourceBtn");

    if (!frameEl || !fileTabsEl) {
        return;
    }

    // Lee los parámetros de URL para identificar qué proyecto y qué archivo mostrar.
    const params = new URLSearchParams(window.location.search);
    const requestedProject = params.get("proyecto") || "";
    const projectKey = Object.prototype.hasOwnProperty.call(PROJECTS, requestedProject)
        ? requestedProject
        : "Fundamentos/01-sitio-informativo-personal";
    const project = PROJECTS[projectKey];

    // Estado actual del visor: archivo activo y modo ('styled' | 'raw' | 'source').
    const requestedFile = params.get("archivo") || "index.html";
    let activeFile = project.files.some((item) => item.file === requestedFile)
        ? requestedFile
        : project.files[0].file;
    let activeMode = "styled";

    // Actualiza la cabecera y los enlaces contextuales del proyecto seleccionado.
    document.title = `${project.title} | Visor de solución`;
    badgeEl.textContent = project.badge;
    badgeEl.setAttribute("data-level", project.level);
    titleEl.textContent = project.title;
    descEl.textContent = project.description;
    backLinkEl.href = project.projectHref;
    evalLinkEl.href = project.evalHref;
    evalLinkEl.textContent = project.evalLabel;

    // Construye la ruta relativa hacia la carpeta solucion/ del proyecto activo.
    function getSolutionUrl(fileName) {
        return `${projectKey}/solucion/${fileName}`;
    }

    // Muestra u oculta avisos informativos cuando una función requiere servidor HTTP.
    function setNotice(message) {
        if (!message) {
            noticeEl.hidden = true;
            noticeEl.textContent = "";
            return;
        }
        noticeEl.hidden = false;
        noticeEl.textContent = message;
    }

    // Actualiza el estado visual de los botones de modo y alterna entre iframe y código fuente.
    function updateModeButtons() {
        const modes = [
            [modeStyledBtn, "styled"],
            [modeRawBtn, "raw"],
            [modeSourceBtn, "source"]
        ];
        modes.forEach(([button, mode]) => {
            const isSelected = activeMode === mode;
            button.setAttribute("aria-pressed", String(isSelected));
            button.classList.toggle("academy-btn-primary", isSelected);
        });

        const showSource = activeMode === "source";
        frameEl.hidden = showSource;
        sourceWrapEl.hidden = !showSource;
        frameEl.classList.toggle("is-styled", activeMode === "styled");
    }

    // Dibuja las pestañas de páginas disponibles dentro de la solución del proyecto.
    function renderFileTabs() {
        fileTabsEl.innerHTML = "";
        project.files.forEach((item) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "academy-btn";
            btn.textContent = item.label;
            const isActive = item.file === activeFile;
            btn.setAttribute("aria-pressed", String(isActive));
            if (isActive) {
                btn.classList.add("academy-btn-primary");
            }
            btn.addEventListener("click", () => {
                loadFile(item.file);
            });
            fileTabsEl.appendChild(btn);
        });
    }

    // Inyecta o retira el CSS de presentación dentro del iframe según el modo elegido.
    function applyIframePresentation() {
        setNotice("");
        try {
            const doc = frameEl.contentDocument;
            if (!doc || !doc.head) {
                return;
            }
            const existing = doc.getElementById("academy-solution-preview-css");
            if (activeMode === "styled") {
                if (!existing) {
                    const styleEl = doc.createElement("style");
                    styleEl.id = "academy-solution-preview-css";
                    styleEl.textContent = buildPreviewCss();
                    doc.head.appendChild(styleEl);
                }
            } else if (existing) {
                existing.remove();
            }

            // Ajusta la altura del iframe al contenido renderizado para evitar doble scroll incómodo.
            const contentHeight = Math.max(
                540,
                doc.documentElement ? doc.documentElement.scrollHeight + 24 : 540
            );
            frameEl.style.height = `${Math.min(contentHeight, 1200)}px`;
        } catch (err) {
            if (activeMode === "styled") {
                setNotice("En apertura local file:// el navegador bloquea inyectar estilos dentro del iframe; usa Live Server o GitHub Pages para la vista estilizada.");
            }
        }
    }

    // Carga el código fuente del archivo HTML activo en el bloque de código.
    async function loadSourceCode() {
        const url = getSolutionUrl(activeFile);
        sourceLabelEl.textContent = activeFile;
        sourceLabelEl.setAttribute("data-level", project.level);
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const htmlText = await response.text();
            sourceCodeEl.textContent = htmlText;
            setNotice("");
        } catch (err) {
            sourceCodeEl.textContent = "No se pudo leer el código fuente desde file://. Ábrelo con Live Server o GitHub Pages, o usa el botón «Abrir archivo».";
        }
    }

    // Carga un archivo de la solución en el iframe y actualiza el estado del visor.
    function loadFile(fileName) {
        activeFile = fileName;
        const url = getSolutionUrl(fileName);
        openRawLinkEl.href = url;
        renderFileTabs();
        if (frameEl.getAttribute("src") !== url) {
            frameEl.setAttribute("src", url);
        } else {
            applyIframePresentation();
        }
        if (activeMode === "source") {
            loadSourceCode();
        }
    }

    // Sincroniza pestaña y estilos cuando el estudiante hace clic en enlaces internos dentro del iframe.
    frameEl.addEventListener("load", () => {
        try {
            const currentPath = frameEl.contentWindow.location.pathname;
            const fileName = currentPath.split("/").pop();
            if (fileName && project.files.some((item) => item.file === fileName) && fileName !== activeFile) {
                activeFile = fileName;
                openRawLinkEl.href = getSolutionUrl(fileName);
                renderFileTabs();
            }
        } catch (err) {
            // Ignora lectura de ubicación cuando el navegador bloquea file:// cross-origin.
        }
        applyIframePresentation();
    });

    // Conecta los botones de cambio de modo.
    modeStyledBtn.addEventListener("click", () => {
        activeMode = "styled";
        updateModeButtons();
        applyIframePresentation();
    });

    modeRawBtn.addEventListener("click", () => {
        activeMode = "raw";
        updateModeButtons();
        applyIframePresentation();
    });

    modeSourceBtn.addEventListener("click", () => {
        activeMode = "source";
        updateModeButtons();
        loadSourceCode();
    });

    // Permite copiar al portapapeles el código HTML puro mostrado en la vista de código.
    copySourceBtn.addEventListener("click", async () => {
        if (!navigator.clipboard) {
            return;
        }
        try {
            await navigator.clipboard.writeText(sourceCodeEl.textContent || "");
            copySourceBtn.textContent = "✅ Código copiado";
            window.setTimeout(() => {
                copySourceBtn.textContent = "📋 Copiar código";
            }, 1800);
        } catch (err) {
            copySourceBtn.textContent = "⚠️ Copia manual";
        }
    });

    // Inicializa la barra de modos y carga la página inicial de la solución.
    updateModeButtons();
    loadFile(activeFile);
})();
