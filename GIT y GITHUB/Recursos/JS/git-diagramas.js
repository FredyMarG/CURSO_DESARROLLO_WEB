/* Presenta los diagramas de flujo de los apuntes como relaciones legibles sin red. */
(function (root) {
    'use strict';

    // El visor admite el subconjunto de los apuntes: A[texto], B{pregunta} y flechas con condición.
    const nodeToken = /\b([A-Za-z][A-Za-z0-9]*)\[(.*?)\]|\b([A-Za-z][A-Za-z0-9]*)\{(.*?)\}/g;
    const edgeToken = /^([A-Za-z][A-Za-z0-9]*)(?:\[.*?\]|\{.*?\})?\s*(?:--\s*(.*?)\s*)?-->\s*([A-Za-z][A-Za-z0-9]*)(?:\[.*?\]|\{.*?\})?$/;

    /**
     * Extrae relaciones de un bloque de flujo. Una relación conserva el texto de su condición.
     * @param {string} source Texto del bloque Markdown.
     * @returns {string[]} Relaciones listas para leer. Vacío si el bloque usa otra sintaxis.
     */
    function describe(source) {
        const [kind, ...lines] = source.trim().split(/\r?\n/);
        if (!/^flowchart\s+(?:LR|TD)$/.test(kind)) return [];

        // Primero se recopilan las etiquetas, que luego pueden aparecer solo por identificador.
        const labels = new Map(Array.from(source.matchAll(nodeToken), match => [match[1] || match[3], match[2] || match[4]]));
        const edges = lines.filter(line => line.trim()).map(line => edgeToken.exec(line.trim()));
        if (edges.some(edge => !edge)) return [];

        // Los extremos explican la relación aunque el lector no pueda distinguir colores ni formas.
        return edges.map(([, from, condition, to]) =>
            (labels.get(from) || from) + (condition ? ' · ' + condition + ' → ' : ' → ') + (labels.get(to) || to));
    }

    if (typeof module === 'object' && module.exports) module.exports = describe;
    if (!root.document) return;
    root.CursoGitDiagrams = container => {
        for (const block of container.querySelectorAll('.mermaid')) {
            const relations = describe(block.textContent);
            // Si una guía agrega sintaxis nueva, su fuente sigue visible.
            if (!relations.length) continue;
            const list = root.document.createElement('ul');
            list.setAttribute('aria-label', 'Relaciones del diagrama');
            for (const relation of relations) {
                const row = root.document.createElement('li');
                row.textContent = relation;
                list.append(row);
            }
            block.replaceChildren(list);
        }
    };
})(globalThis);
