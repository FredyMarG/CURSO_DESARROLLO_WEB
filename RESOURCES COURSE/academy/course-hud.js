/**
 * ==========================================================================
 * HUD PROGRESIVO REUTILIZABLE DE ACADEMIA (RESOURCES COURSE/academy/course-hud.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Genera una barra flotante de navegación secuencial (Anterior / Índice /
 *   Siguiente) para cualquier curso que declare `data-hc-route` o
 *   `data-course-route` en `<body>`, centralizando el controlador fuera de
 *   carpetas particulares de cursos.
 *
 * Responsabilidades:
 *   1. Leer la secuencia de rutas desde `window.ACADEMY_HUD_SEQUENCE` o usar
 *      la secuencia activa del curso HTML y CSS.
 *   2. Calcular rutas relativas exactas según la profundidad del documento.
 *   3. Renderizar `<nav class="hc-hud">` con iconos locales SVG compartidos.
 *
 * Dependencias:
 *   - CSS: `RESOURCES COURSE/plantilla/academy-practice.css` (`.hc-hud`).
 *   - Iconos: `RESOURCES COURSE/assets/icons/*.svg`.
 * ==========================================================================
 */

"use strict";

(function () {
    const body = document.body; // Obtiene el elemento raíz visible del documento actual.
    const currentRoute = body?.dataset?.courseRoute || body?.dataset?.hcRoute || ""; // Lee la ruta declarada.
    if (!currentRoute) return; // Sale limpiamente si la página no participa en la secuencia progresiva.

    // Permite que un curso nuevo inyecte su propia secuencia sin duplicar este controlador JS.
    const DEFAULT_SEQUENCE = [
        { route: "Fundamentos/01-introduccion-al-desarrollo-web/index.html", label: "01. Introducción al desarrollo web", icon: "html5.svg" },
        { route: "Laboratorios/index.html", label: "Laboratorios · Web, URL, HTTP y DevTools", icon: "html5.svg" },
        { route: "Ejercicios/Fundamentos/01-introduccion-web/index.html", label: "Ejercicio 01 · Internet, Web, URL y Roles", icon: "html5.svg" },
        { route: "Ejercicios/Fundamentos/02-url-http-y-devtools/index.html", label: "Ejercicio 02 · HTTP, HTTPS, DevTools y Local vs Servidor", icon: "html5.svg" },
        { route: "PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html", label: "Proyecto 01 · Portafolio inicial", icon: "html5.svg" },
        { route: "Evaluaciones/fundamentos.html", label: "Evaluación · Fundamentos", icon: "html5.svg" },
    ];
    const sequence = Array.isArray(window.ACADEMY_HUD_SEQUENCE) ? window.ACADEMY_HUD_SEQUENCE : DEFAULT_SEQUENCE; // Fuente activa.

    const idx = sequence.findIndex((item) => item.route === currentRoute); // Localiza el paso actual en la ruta.
    if (idx === -1) return; // No monta el HUD si la ruta actual no está registrada.

    const depth = currentRoute.split("/").length - 1; // Calcula niveles de subcarpeta hasta la raíz del curso.
    const coursePrefix = "../".repeat(depth); // Prefijo relativo hacia la carpeta raíz del curso actual.
    const repoPrefix = "../".repeat(depth + 1); // Prefijo relativo hacia la raíz del repositorio (`RESOURCES COURSE/`).

    const prev = idx > 0 ? sequence[idx - 1] : null; // Paso inmediatamente anterior en el itinerario.
    const next = idx < sequence.length - 1 ? sequence[idx + 1] : null; // Paso inmediatamente siguiente.

    const nav = document.createElement("nav"); // Crea el contenedor semántico de navegación progresiva.
    nav.className = "hc-hud academy-hud"; // Reutiliza los estilos homologados definidos en academy-practice.css.
    nav.setAttribute("aria-label", "Navegación progresiva del módulo"); // Etiqueta accesible para lectores.

    // Crea un enlace HTML con icono SVG local opcional y etiqueta legible.
    const makeLink = (href, text, iconName) => {
        const a = document.createElement("a"); // Crea el enlace de navegación.
        a.href = href; // Asigna el destino relativo seguro para http:// y file://.
        if (iconName) {
            const img = document.createElement("img"); // Crea la marca SVG decorativa.
            img.src = `${repoPrefix}RESOURCES%20COURSE/assets/icons/${iconName}`; // Ruta centralizada en RESOURCES COURSE.
            img.alt = ""; // Decorativa: el texto adyacente describe el enlace.
            img.width = 16; // Anchura fija para evitar saltos de diseño.
            img.height = 16; // Altura fija proporcional 1:1.
            img.className = "hc-card-icon"; // Aplica tamaño y alineación uniforme.
            a.appendChild(img); // Inserta el icono antes del texto.
        }
        a.appendChild(document.createTextNode(text)); // Añade texto plano seguro sin innerHTML.
        return a; // Devuelve el elemento <a> listo para montar.
    };

    if (prev) nav.appendChild(makeLink(`${coursePrefix}${prev.route}`, `← Anterior: ${prev.label}`)); // Botón previo.
    nav.appendChild(makeLink(`${coursePrefix}index.html`, "Índice del curso", sequence[idx].icon)); // Acceso al índice.
    if (next) nav.appendChild(makeLink(`${coursePrefix}${next.route}`, `Siguiente: ${next.label} →`)); // Botón siguiente.

    body.appendChild(nav); // Inserta el HUD al final del cuerpo del documento.
})();
