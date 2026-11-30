/*
 * Módulo compartido: git-diagramas.js
 * Propósito: interpretar bloques Mermaid (flowchart LR/TD) dentro de los apuntes y convertirlos
 *   en listas accesibles de relaciones legibles sin depender de red ni librerías externas.
 * Responsabilidades:
 *   1. Extraer etiquetas de nodos [texto] y {pregunta} junto con flechas con condición opcional.
 *   2. Devolver el arreglo de relaciones en texto plano (o vacío si el bloque usa otra sintaxis).
 *   3. Reemplazar los elementos .mermaid del DOM por listas <ul> con aria-label descriptivo.
 * Dependencias: elementos .mermaid dentro del contenedor pasado a CursoGitDiagrams(container).
 */
(function (root) {
    // Activa el modo estricto para prevenir errores silenciosos o variables globales accidentales.
    'use strict';

    // Las dos alternativas capturan identificador y etiqueta en grupos distintos; la bandera g permite recorrer todas las declaraciones con matchAll.
    const nodeToken = /\b([A-Za-z][A-Za-z0-9]*)\[(.*?)\]|\b([A-Za-z][A-Za-z0-9]*)\{(.*?)\}/g;

    // Expresión regular que analiza cada línea de transición: origen, condición opcional y destino.
    const edgeToken = /^([A-Za-z][A-Za-z0-9]*)(?:\[.*?\]|\{.*?\})?\s*(?:--\s*(.*?)\s*)?-->\s*([A-Za-z][A-Za-z0-9]*)(?:\[.*?\]|\{.*?\})?$/;

    /**
     * Extrae relaciones de un bloque de flujo. Una relación conserva el texto de su condición.
     * @param {string} source Texto del bloque Markdown.
     * @returns {string[]} Relaciones listas para leer. Vacío si el bloque usa otra sintaxis.
     */
    function describe(source) {
        // trim elimina espacios exteriores; split admite saltos LF y CRLF. La desestructuración separa la cabecera y reúne las demás líneas con ...lines.
        const [kind, ...lines] = source.trim().split(/\r?\n/);
        // Solo procesa diagramas de flujo horizontales (LR) o verticales (TD); otros formatos quedan intactos.
        if (!/^flowchart\s+(?:LR|TD)$/.test(kind)) return [];

        // matchAll entrega grupos de captura; Array.from convierte cada coincidencia en un par [identificador, etiqueta] que Map permite consultar por clave.
        const labels = new Map(Array.from(source.matchAll(nodeToken), match => [match[1] || match[3], match[2] || match[4]]));
        // Filtra líneas vacías y evalúa cada línea contra el patrón de arista esperado.
        const edges = lines.filter(line => line.trim()).map(line => edgeToken.exec(line.trim()));
        // exec devuelve null al no coincidir; some detecta cualquier línea incompatible y evita representar parcialmente un flujo desconocido.
        if (edges.some(edge => !edge)) return [];

        // Construye frases "Origen · condición → Destino" comprensibles para lectores de pantalla y sin colores.
        return edges.map(([, from, condition, to]) =>
            (labels.get(from) || from) + (condition ? ' · ' + condition + ' → ' : ' → ') + (labels.get(to) || to));
    }

    // Exporta describe en entornos Node.js/CommonJS para permitir pruebas unitarias automatizadas.
    if (typeof module === 'object' && module.exports) module.exports = describe;
    // Si no existe document (ejecución fuera del navegador), finaliza después de exportar la función pura.
    if (!root.document) return;

    // Registra la función pública que transforma todos los bloques .mermaid dentro de un contenedor dado.
    root.CursoGitDiagrams = container => {
        // Recorre cada bloque .mermaid renderizado desde Markdown.
        for (const block of container.querySelectorAll('.mermaid')) {
            // Calcula las relaciones textuales del bloque actual.
            const relations = describe(block.textContent);
            // Si la guía usa otra sintaxis no soportada, deja visible el texto original como respaldo.
            if (!relations.length) continue;
            // Crea una lista semántica accesible para anunciar las relaciones del flujo.
            const list = root.document.createElement('ul');
            // Asigna una etiqueta ARIA descriptiva para lectores de pantalla.
            list.setAttribute('aria-label', 'Relaciones del diagrama');
            // Inserta cada relación como un elemento <li> usando textContent (evita inyección HTML).
            for (const relation of relations) {
                // Crea un elemento de lista por relación para que el lector pueda contar y recorrer las conexiones.
                const row = root.document.createElement('li');
                // Inserta la descripción como texto literal, sin interpretar etiquetas procedentes del diagrama.
                row.textContent = relation;
                // Añade la relación al final de la lista para conservar el orden del flujo.
                list.append(row);
            }
            // Sustituye el bloque de texto plano por la lista accesible generada.
            block.replaceChildren(list);
        }
    };
})(globalThis);
