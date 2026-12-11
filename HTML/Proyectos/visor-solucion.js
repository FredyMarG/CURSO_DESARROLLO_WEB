/**
 * Propósito: Visor externo estilizado para las soluciones en HTML puro de los 9 proyectos del curso HTML5.
 * Responsabilidades:
 *   - Cargar dinámicamente la página seleccionada de cada proyecto sin alterar los archivos HTML puros en disco.
 *   - Cargar resultados autónomos con CSS y alternar a HTML puro o código fuente.
 *   - Sincronizar pestañas activas cuando el estudiante navega entre páginas dentro del propio iframe.
 * Dependencias: HTML/Proyectos/visor-solucion.html y RESOURCES COURSE/css/academy.css.
 */
(function () {
    "use strict";

    // Catálogo oficial de los 9 proyectos HTML5 y sus páginas de solución navegables.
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
        "Fundamentos/05-restaurante": {
        "badge": "PROYECTO 02 · FUNDAMENTOS",
        "level": "fundamentos",
        "title": "Solución 02 · Restaurante multipágina",
        "description": "Carta, horarios y ubicación mediante listas, enlaces y estructura semántica.",
        "projectHref": "Fundamentos/05-restaurante/index.html",
        "evalHref": "../Evaluaciones/fundamentos.html",
        "evalLabel": "Evaluación Fundamentos",
        "files": [
                {
                        "file": "index.html",
                        "label": "Inicio"
                },
                {
                        "file": "carta.html",
                        "label": "Nuestra carta"
                },
                {
                        "file": "contacto.html",
                        "label": "Visítanos"
                }
        ]
},
        "Intermedio/06-portafolio-fotografico": {
        "badge": "PROYECTO 03 · INTERMEDIO",
        "level": "intermedio",
        "title": "Solución 03 · Portafolio fotográfico",
        "description": "Galería accesible con figuras, descripciones alternativas y navegación.",
        "projectHref": "Intermedio/06-portafolio-fotografico/index.html",
        "evalHref": "../Evaluaciones/intermedio.html",
        "evalLabel": "Evaluación Intermedio",
        "files": [
                {
                        "file": "index.html",
                        "label": "Inicio"
                },
                {
                        "file": "galeria.html",
                        "label": "Galería de composiciones"
                }
        ]
},
        "Intermedio/07-portal-noticias": {
        "badge": "PROYECTO 04 · INTERMEDIO",
        "level": "intermedio",
        "title": "Solución 04 · Portal de noticias",
        "description": "Artículos, titulares, figuras, fechas y navegación editorial.",
        "projectHref": "Intermedio/07-portal-noticias/index.html",
        "evalHref": "../Evaluaciones/intermedio.html",
        "evalLabel": "Evaluación Intermedio",
        "files": [
                {
                        "file": "index.html",
                        "label": "Inicio"
                },
                {
                        "file": "articulo.html",
                        "label": "Un parque para aprender al aire libre"
                }
        ]
},
        "Intermedio/02-portal-academico-multimedia-y-formularios": {
            badge: "PROYECTO 05 · INTERMEDIO (M06–M10)",
            level: "intermedio",
            title: "Solución 05 · Portal académico multimedia y formularios",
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
        "Intermedio/08-portal-eventos": {
        "badge": "PROYECTO 06 · INTERMEDIO",
        "level": "intermedio",
        "title": "Solución 06 · Portal de eventos y reservas",
        "description": "Agenda de eventos, tabla semántica y solicitud con validación nativa.",
        "projectHref": "Intermedio/08-portal-eventos/index.html",
        "evalHref": "../Evaluaciones/intermedio.html",
        "evalLabel": "Evaluación Intermedio",
        "files": [
                {
                        "file": "index.html",
                        "label": "Inicio"
                },
                {
                        "file": "reserva.html",
                        "label": "Solicitar plaza"
                }
        ]
},
        "Avanzado/03-portal-documental-accesible-y-seo": {
            badge: "PROYECTO 07 · AVANZADO (M11–M14)",
            level: "avanzado",
            title: "Solución 07 · Portal documental accesible y SEO",
            description: "Portal documental con enlace de salto, acordeón exclusivo details, popover nativo, Open Graph y picture responsivo.",
            projectHref: "Avanzado/03-portal-documental-accesible-y-seo/index.html",
            evalHref: "../Evaluaciones/avanzado.html",
            evalLabel: "✅ Evaluación Avanzado",
            files: [
                { file: "index.html", label: "Inicio (index.html)" },
                { file: "faq.html", label: "FAQ (faq.html)" }
            ]
        },
        "Avanzado/09-biblioteca-digital": {
        "badge": "PROYECTO 08 · AVANZADO",
        "level": "avanzado",
        "title": "Solución 08 · Biblioteca digital accesible",
        "description": "Catálogo documental, navegación por teclado, metadatos y FAQ nativo.",
        "projectHref": "Avanzado/09-biblioteca-digital/index.html",
        "evalHref": "../Evaluaciones/avanzado.html",
        "evalLabel": "Evaluación Avanzado",
        "files": [
                {
                        "file": "index.html",
                        "label": "Inicio"
                },
                {
                        "file": "ficha.html",
                        "label": "Guía de estructura web"
                },
                {
                        "file": "faq.html",
                        "label": "Preguntas frecuentes"
                }
        ]
},
        "Avanzado/04-proyecto-integrador-final-html": {
            badge: "PROYECTO 09 · INTEGRADOR FINAL (M01–M15)",
            level: "avanzado",
            title: "Solución 09 · Proyecto integrador final HTML5",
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
    let activeMode = ["styled", "raw", "source"].includes(params.get("modo")) ? params.get("modo") : "styled"; // Conserva el modo al avanzar.

    // Actualiza la cabecera y los enlaces contextuales del proyecto seleccionado.
    document.title = `${project.title} | Visor de solución`;
    badgeEl.textContent = project.badge;
    badgeEl.setAttribute("data-level", project.level);
    titleEl.textContent = project.title;
    descEl.textContent = project.description;
    backLinkEl.href = project.projectHref;
    evalLinkEl.href = project.evalHref;
    evalLinkEl.textContent = project.evalLabel;

    // La secuencia sigue el catálogo del visor, no las páginas internas del resultado.
    function actualizarSecuencia() {
        const claves = Object.keys(PROJECTS); // Orden pedagógico de los proyectos.
        const posicion = claves.indexOf(projectKey); // Índice del proyecto activo.
        const destino = clave => "visor-solucion.html?" + new URLSearchParams({ proyecto: clave, modo: activeMode }).toString(); // Abre el siguiente visor en el mismo modo.
        document.querySelectorAll("[data-project-position]").forEach(el => {
            el.textContent = "Proyecto " + (posicion + 1) + " de " + claves.length; // Indica el avance.
        });
        document.querySelectorAll("[data-project-prev]").forEach(el => {
            el.hidden = posicion === 0; // El primero no tiene proyecto anterior.
            if (posicion > 0) {
                el.href = destino(claves[posicion - 1]); // Navegación real mediante enlace.
                el.textContent = "← " + PROJECTS[claves[posicion - 1]].title.replace("Solución ", "Proyecto ");
            }
        });
        document.querySelectorAll("[data-project-next]").forEach(el => {
            const siguiente = claves[posicion + 1]; // Recupera el proyecto siguiente si existe.
            el.href = siguiente ? destino(siguiente) : "index.html"; // Al finalizar vuelve a la exhibición.
            el.textContent = siguiente ? PROJECTS[siguiente].title.replace("Solución ", "Proyecto ") + " →" : "Volver a la exhibición de proyectos →";
        });
    }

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
        actualizarSecuencia(); // Actualiza los destinos según el modo de visualización.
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
        openRawLinkEl.href = activeMode === "source" ? getSolutionUrl(activeFile) : getPreviewUrl(activeFile); // Abre la versión visible.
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

    // Selecciona documentos independientes; no necesita acceder al DOM del iframe.
    function getPreviewUrl(fileName) {
        const folder = activeMode === "styled" ? "resultado" : "solucion"; // El modo determina la carpeta.
        return `${projectKey}/${folder}/${fileName}`; // Conserva la navegación relativa.
    }

    // Ajuste opcional de altura cuando el navegador permite acceso al documento.
    function applyIframePresentation() {
        try {
            const doc = frameEl.contentDocument; // Puede ser null en file://.
            if (!doc || !doc.body) return; // El resultado sigue siendo visible sin acceso al DOM.
            const height = Math.max(540, doc.body.scrollHeight + 24); // Mide el contenido real.
            frameEl.style.height = `${Math.min(height, 1600)}px`; // Limita el desplazamiento exterior.
        } catch (_) { /* La presentación directa funciona incluso sin acceso al iframe. */ }
    }

    // Carga el código fuente del archivo HTML activo en el bloque de código.
    async function loadSourceCode() {
        const file = activeFile; // Captura el archivo para evitar respuestas obsoletas.
        const url = getSolutionUrl(file);
        sourceLabelEl.textContent = file;
        sourceLabelEl.setAttribute("data-level", project.level);
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const htmlText = await response.text();
            if (activeFile !== file || activeMode !== "source") return; // Descarta resultados anteriores.
            sourceCodeEl.textContent = htmlText;
            setNotice("");
        } catch (err) {
            sourceCodeEl.textContent = "No se pudo leer el código fuente desde file://. Ábrelo con Live Server o GitHub Pages, o usa el botón «Abrir archivo».";
        }
    }

    // Carga un archivo de la solución en el iframe y actualiza el estado del visor.
    function loadFile(fileName) {
        activeFile = fileName;
        const url = getPreviewUrl(fileName);
        openRawLinkEl.href = activeMode === "source" ? getSolutionUrl(fileName) : url;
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
                openRawLinkEl.href = getPreviewUrl(fileName);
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
        loadFile(activeFile);
    });

    modeRawBtn.addEventListener("click", () => {
        activeMode = "raw";
        updateModeButtons();
        loadFile(activeFile);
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
