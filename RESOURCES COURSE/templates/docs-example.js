/**
 * Datos de ejemplo para abrir el lector Markdown localmente. Al instanciar la
 * plantilla, el curso aporta su índice y sus apuntes generados con su Markdown.
 */
"use strict"; // Mantiene la validación estricta al ejecutar el script clásico.
window.ACADEMY_DOCS = [{
    file: "LECTURA LOCAL.md", // Clave que enlaza la ficha con el contenido Markdown.
    title: "01. Lectura local", // Título anunciado y mostrado en el selector.
    module: "modulo-template.html", // Destino relativo al centro de documentación.
}];
window.DOCS_CONTENT = {
    // La guía breve permite comprobar la tabla de contenidos y la copia de un ejemplo.
    "LECTURA LOCAL.md": [
        "# Lectura local",
        "## Objetivo",
        "Comprueba que puedes abrir una guía y localizar sus secciones sin conectar el navegador a Internet.",
        "## Ejemplo",
        "El encabezado Markdown comienza con un signo numeral y un espacio.",
        "```markdown",
        "# Encabezado de una guía",
        "```",
        "## Verificación",
        "Abre el ejemplo, navega por el índice y copia el encabezado.",
    ].join("\n"), // Mantiene los saltos de línea que interpreta el lector.
};
