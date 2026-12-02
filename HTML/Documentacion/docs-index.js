/**
 * Propósito: Adapta el registro compartido (courses.js) al lector Markdown compartido (documentation.js) para HTML5.
 * Responsabilidades: Derivar `window.ACADEMY_DOCS` desde `ACADEMY_PORTAL_REGISTRY` filtrando `courseId === "html"`.
 * Dependencias: `RESOURCES COURSE/config/courses.js` cargado previamente como script clásico defer.
 */
(function () {
    "use strict";
    // Lee el registro centralizado de la academia cargado antes en HTML/Documentacion/index.html.
    const registry = window.ACADEMY_PORTAL_REGISTRY;
    // Calcula la raíz del repositorio sin depender de nombres de carpeta fijos.
    const academyRoot = new URL("../../", document.currentScript.src);
    // Construye la lista ordenada de guías y sus enlaces al módulo correspondiente.
    window.ACADEMY_DOCS = registry.resources
        .filter((item) => item.courseId === "html" && item.kind === "module" && item.docFile)
        .map((item) => ({
            file: item.docFile,
            title: item.docTitle || item.title,
            module: new URL(item.href, academyRoot).href,
        }));
})();
