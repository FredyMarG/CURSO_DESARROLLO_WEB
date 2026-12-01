/**
 * ==========================================================================
 * HUD DE NAVEGACIÓN PROGRESIVA PARA HTML Y CSS (hc-hud.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Monta la barra inferior de navegación progresiva (`.hc-hud`) en los
 *   módulos nuevos, ejercicios, laboratorios, evaluaciones y proyectos de
 *   `HTML y CSS`, utilizando una única lista centralizada de rutas.
 *
 * Responsabilidades:
 *   1. Calcular rutas relativas seguras hacia la raíz del curso y el portal.
 *   2. Renderizar los enlaces Anterior / Siguiente, Índice de ejercicios y
 *      Portal HTML y CSS con iconos SVG locales.
 *
 * Dependencias y relación con otros archivos:
 *   - CSS: `HTML y CSS/Recursos/CSS/hc-practice.css` (`.hc-hud`, `.hc-hud-btn`).
 *   - Iconos locales: `RESOURCES COURSE/assets/icons/html5.svg` y `css3.svg`.
 * ==========================================================================
 */

"use strict";

(function () {
    // Ruta declarada en <body data-hc-route="..."> relativa a la carpeta "HTML y CSS/".
    const currentRoute = document.body?.dataset?.hcRoute || "";
    if (!currentRoute) return; // Solo actúa en vistas que declaran su ruta en la secuencia.

    // Secuencia progresiva centralizada para Etapa A + M01 (ampliable en módulos M02–M18).
    const HC_SEQUENCE = [
        { route: "Fundamentos/01-introduccion-al-desarrollo-web/index.html", label: "M01 · Introducción al desarrollo web", icon: "html5.svg" },
        { route: "Laboratorios/index.html", label: "Laboratorios M01 · Web, URL, HTTP y DevTools", icon: "html5.svg" },
        { route: "Ejercicios/Fundamentos/01-introduccion-web/index.html", label: "Ejercicio 01 · Internet, Web, URL y Roles", icon: "html5.svg" },
        { route: "Ejercicios/Fundamentos/02-url-http-y-devtools/index.html", label: "Ejercicio 02 · HTTP, HTTPS, DevTools y Local vs Servidor", icon: "html5.svg" },
        { route: "PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html", label: "Proyecto 01 · Portafolio (Entorno M01)", icon: "html5.svg" },
        { route: "Evaluaciones/fundamentos.html", label: "Evaluación · M01 Introducción Web", icon: "html5.svg" },
    ];

    const idx = HC_SEQUENCE.findIndex((item) => item.route === currentRoute);
    if (idx === -1) return; // No monta HUD si la ruta no figura en la secuencia registrada.

    // Calcula el prefijo relativo hacia "HTML y CSS/" según la profundidad de currentRoute.
    const depth = currentRoute.split("/").length - 1;
    const toCourseRoot = "../".repeat(depth);
    const toPortalRoot = "../".repeat(depth + 1);

    const nav = document.createElement("nav"); // Región semántica de navegación inferior.
    nav.className = "hc-hud"; // Aplica estilos definidos en hc-practice.css.
    nav.setAttribute("aria-label", "Navegación progresiva de HTML y CSS");

    // Identificador de la actividad actual con icono tecnológico local.
    const titleEl = document.createElement("span");
    titleEl.className = "hc-hud-title";
    const icon = document.createElement("img");
    icon.src = encodeURI(`${toPortalRoot}RESOURCES COURSE/assets/icons/${HC_SEQUENCE[idx].icon}`);
    icon.alt = ""; // Decorativo: el texto contiguo identifica la actividad.
    icon.width = 16;
    icon.height = 16;
    const labelSpan = document.createElement("span");
    labelSpan.textContent = HC_SEQUENCE[idx].label;
    titleEl.append(icon, labelSpan);
    nav.appendChild(titleEl);

    // Helper local para construir cada enlace del HUD sin duplicar atributos.
    const addLink = (href, text) => {
        const a = document.createElement("a");
        a.className = "hc-hud-btn";
        a.href = href;
        a.textContent = text;
        nav.appendChild(a);
    };

    if (idx > 0) addLink(toCourseRoot + HC_SEQUENCE[idx - 1].route, "← Anterior");
    addLink(`${toCourseRoot}index.html`, "📘 Curso HTML y CSS");
    if (idx < HC_SEQUENCE.length - 1) addLink(toCourseRoot + HC_SEQUENCE[idx + 1].route, "Siguiente →");

    document.body.appendChild(nav); // Inserta al final del cuerpo para mantener flujo de lectura natural.
})();
