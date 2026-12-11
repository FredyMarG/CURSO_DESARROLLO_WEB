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

    // La presentación de los resultados reside en una hoja global, separada del HTML educativo.
    const previewCssUrl = new URL("../../RESOURCES%20COURSE/css/project-preview.css", document.baseURI).href;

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
                if (activeMode === "styled") setNotice("Usa Live Server o GitHub Pages para visualizar la presentación.");
                return;
            }
            const existing = doc.getElementById("academy-solution-preview-css"); // Busca la presentación externa.
            if (activeMode === "styled") {
                doc.documentElement.dataset.projectPreview = projectKey.split("/").pop(); // Selecciona la identidad de cada proyecto.
                if (!existing) {
                    const sheet = doc.createElement("link"); // Carga CSS sin editar el archivo de solución.
                    sheet.id = "academy-solution-preview-css"; // Permite retirarlo al volver a HTML puro.
                    sheet.rel = "stylesheet"; // Declara una hoja de estilos.
                    sheet.href = previewCssUrl; // Resuelve la ruta desde el visor.
                    sheet.addEventListener("load", () => { if (activeMode === "styled") applyIframePresentation(); }, { once: true }); // Recalcula la altura después de cargar.
                    doc.head.appendChild(sheet); // Activa la presentación.
                }
            } else {
                if (existing) existing.remove(); // Retira el CSS de presentación.
                delete doc.documentElement.dataset.projectPreview; // Recupera el documento sin atributos de estilo.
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
