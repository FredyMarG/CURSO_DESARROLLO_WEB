/**
 * Adapta el registro del curso al lector Markdown. La navegación aporta las
 * rutas, los títulos y los nombres de archivo. El curso aporta sus diagramas.
 */
(function () {
    "use strict"; // Aísla el adaptador del resto de scripts clásicos.
    const registry = window.ACADEMY_PORTAL_REGISTRY; // Se carga antes en el centro de documentación.
    const academyRoot = new URL("../../", document.currentScript.src); // Resuelve rutas desde la raíz sin inferir la carpeta del curso.
    window.ACADEMY_DOCS = registry.resources
        .filter(item => item.courseId === "git" && item.kind === "module" && item.docFile) // Selecciona las guías en orden pedagógico.
        .map(item => ({
            file: item.docFile, // Coincide con la clave del paquete Markdown local.
            title: item.docTitle || item.title, // Permite un rótulo más específico en el lector.
            module: new URL(item.href, academyRoot).href, // Destino canónico del módulo asociado.
        }));
    window.ACADEMY_DOCS_RENDER_DIAGRAMS = window.CursoGitDiagrams; // Registra el renderizador específico del curso.
})();
