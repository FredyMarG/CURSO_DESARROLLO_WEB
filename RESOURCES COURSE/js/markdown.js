/**
 * Propósito: convertir los apuntes locales de la academia en HTML seguro.
 * Responsabilidades: compartir el reconocimiento de bloques y conservar el marcado de cada vista.
 * Dependencias: URL para los enlaces del lector. Los módulos solo representan texto y formato.
 */
function escapeAcademyMarkdownText(text) {
    return text // Escapa el contenido antes de insertar marcado propio.
        .replace(/&/g, '&amp;') // Conserva los ampersands de texto como caracteres literales.
        .replace(/</g, '&lt;') // Impide abrir etiquetas desde el apunte.
        .replace(/>/g, '&gt;'); // Impide cerrar etiquetas desde el apunte.
}

// Localiza solo pares de delimitadores del mismo tamaño, incluidos los dobles backticks.
function academyInlineCodeSpans(text) {
    const spans = []; // Las posiciones permiten proteger código antes de aplicar formato Markdown.
    for (let i = 0; i < text.length;) {
        if (text[i] !== '`') { i++; continue; } // El texto normal no abre un tramo.
        let openEnd = i + 1;
        while (text[openEnd] === '`') openEnd++; // Cuenta los delimitadores consecutivos.
        const width = openEnd - i;
        let closeStart = text.indexOf('`', openEnd); // Busca un cierre del mismo ancho.
        let closeEnd = -1;
        while (closeStart !== -1) {
            closeEnd = closeStart + 1;
            while (text[closeEnd] === '`') closeEnd++;
            if (closeEnd - closeStart === width) break; // Otros tamaños son texto dentro del código.
            closeStart = text.indexOf('`', closeEnd);
        }
        if (closeStart === -1) { i = openEnd; continue; } // Un delimitador sin pareja queda literal.
        let body = text.slice(openEnd, closeStart);
        if (body.startsWith(' ') && body.endsWith(' ') && body.trim()) body = body.slice(1, -1); // Admite escribir backticks literales.
        spans.push({ start: i, end: closeEnd, body });
        i = closeEnd; // No reinterpreta los delimitadores dentro del tramo.
    }
    return spans;
}

// Los operadores que contienen barras verticales son ejemplos, no columnas nuevas.
function academyMarkdownCells(row) {
    const text = row.slice(1, -1); // Retira únicamente los delimitadores exteriores.
    const spans = academyInlineCodeSpans(text);
    const cells = [];
    let cell = '';
    let index = 0;
    for (let i = 0; i < text.length; i++) {
        const span = spans[index];
        if (span?.start === i) {
            // En una tabla, \| representa una barra en texto o código; conserva otras barras inversas.
            cell += text.slice(span.start, span.end).replace(/\\\|/g, '|');
            i = span.end - 1;
            index++;
        } else if (text[i] === '\\' && text[i + 1] === '|') {
            cell += '|'; // No divide una barra explícitamente escapada.
            i++;
        } else if (text[i] === '|') {
            cells.push(cell.trim()); // Solo las barras fuera de código y no escapadas separan celdas.
            cell = '';
        } else {
            cell += text[i];
        }
    }
    cells.push(cell.trim());
    return cells;
}

function renderAcademyMarkdown(markdown, readerUrl = null) {
    const reader = readerUrl !== null; // La URL activa la presentación del lector completo.
    const notesBase = reader ? new URL('apuntes/', readerUrl) : null; // Resuelve enlaces desde el apunte original.
    const courseBase = reader ? new URL('../', readerUrl) : null; // Limita los destinos relativos al curso.
    const fragments = []; // Acumula el HTML en orden y conserva los índices del visor integrado.
    const toc = []; // Devuelve al lector sus entradas de navegación por separado.
    let codeLines = null; // Un array indica que hay una cerca de código abierta.
    let codeLanguage = ''; // Distingue los diagramas de los ejemplos copiables.
    let list = ''; // Identifica la lista abierta para cerrarla al cambiar de bloque.
    let table = false; // Distingue la primera fila de tabla de las filas de datos.
    let headingIndex = 0; // Conserva las anclas históricas s-N.
    let subheadingIndex = 0; // Numera por separado los encabezados de nivel 4 a 6.

    function format(text) {
        // Sustituye temporalmente el código por marcas que no aparecen en la entrada.
        // Así un literal **= no se convierte en negrita, ni un enlace dentro de código se activa.
        const spans = academyInlineCodeSpans(text);
        let prefix = '\uE000';
        while (text.includes(prefix)) prefix += '\uE000';
        const codes = [];
        let source = '';
        let cursor = 0;
        for (const span of spans) {
            source += escapeAcademyMarkdownText(text.slice(cursor, span.start));
            const token = prefix + codes.length + '\uE001';
            codes.push({ token, html: '<code>' + escapeAcademyMarkdownText(span.body) + '</code>' });
            source += token;
            cursor = span.end;
        }
        source += escapeAcademyMarkdownText(text.slice(cursor));
        let styled = source
            .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>') // Conserva énfasis fuera del código.
            .replace(/\*([^*]+)\*/g, '<em>$1</em>');
        const restoreCode = html => {
            for (const { token, html: code } of codes) html = html.replaceAll(token, () => code);
            return html;
        };
        if (!reader) return restoreCode(styled); // La guía integrada mantiene sus destinos como texto.
        styled = styled.replace(/\[([^\]]+)\]\(((?:https:\/\/|\.{1,2}\/)[^()\s<>"\\]+)\)/g, (match, label, target) => {
            try {
                const url = new URL(target.replace(/&amp;/g, '&'), notesBase); // Recupera la consulta antes de resolver la URL.
                const inside = url.protocol === courseBase.protocol && url.host === courseBase.host &&
                    url.pathname.startsWith(courseBase.pathname); // Los enlaces locales deben seguir dentro del curso.
                if (!target.startsWith('https://') && !inside) return match; // Conserva el texto de los destinos no admitidos.
                const href = escapeAcademyMarkdownText(url.href).replace(/"/g, '&quot;'); // Protege el límite del atributo href.
                return `<a href="${href}" rel="noopener noreferrer">${label}</a>`; // Evita que el destino conserve acceso a la ventana.
            } catch {
                return match; // Una URL mal formada queda visible como texto.
            }
        });
        return restoreCode(styled); // El contenido escapado de cada literal vuelve al HTML sin reinterpretarse.
    }

    function closeList() {
        if (!list) return; // Solo cierra listas abiertas.
        fragments.push(`</${list}>`); // Usa la etiqueta con la que abrió el bloque.
        list = ''; // Restablece el estado para la siguiente lista.
    }

    function closeTable() {
        if (!table) return; // Solo cierra tablas abiertas.
        fragments.push('</tbody></table>'); // Cierra el cuerpo y la tabla en ese orden.
        table = false; // La próxima fila iniciará una nueva cabecera.
    }

    function closeCode() {
        const code = escapeAcademyMarkdownText(codeLines.join('\n')); // Conserva espacios y saltos dentro del ejemplo.
        const source = codeLines.length ? code + '\n' : ''; // El lector conserva el salto tras la última línea.
        if (!reader) {
            fragments.push(`<pre><code>${code}</code></pre>`); // La guía usa su bloque compacto.
        } else if (codeLanguage === 'mermaid') {
            fragments.push(`<div class="mermaid">${source}</div>`); // Delega la vista del diagrama al lector.
        } else {
            fragments.push(`<div class="code-wrap"><button class="copy-btn">Copiar</button><pre><code>${source}</code></pre></div>`); // Expone el código al botón de copia.
        }
        codeLines = null; // Recupera la interpretación normal tras la cerca.
    }

    for (const line of markdown.replace(/\r\n/g, '\n').split('\n')) { // Normaliza CRLF sin perder espacios de código.
        const text = line.trim(); // Reconoce delimitadores aunque tengan espacios laterales.
        if (text.startsWith('```')) {
            closeList(); // Una cerca termina la lista previa.
            closeTable(); // Una cerca termina la tabla previa.
            if (codeLines) {
                closeCode(); // Una segunda cerca completa el bloque.
            } else {
                codeLines = []; // Inicia un bloque de líneas literales.
                codeLanguage = text.slice(3).trim().toLowerCase(); // Normaliza el identificador del lenguaje.
            }
            continue; // El delimitador no forma parte del contenido.
        }
        if (codeLines) {
            codeLines.push(line); // Conserva la sangría de la línea original.
            continue; // El código no contiene otros bloques Markdown.
        }
        if (!text) {
            closeList(); // Una línea vacía separa las listas.
            closeTable(); // Una línea vacía separa las tablas.
            continue; // No crea un párrafo vacío.
        }
        if (text.startsWith('|') && text.endsWith('|')) {
            closeList(); // Una tabla termina cualquier lista activa.
            const cells = academyMarkdownCells(text); // Respeta operadores y separadores escapados.
            if (cells.every(cell => /^:?-{2,}:?$/.test(cell))) continue; // Omite los separadores de cabecera.
            const cellTag = table ? 'td' : 'th'; // La primera fila identifica las columnas.
            const row = cells.map(cell => `<${cellTag}>${format(cell)}</${cellTag}>`).join(''); // Conserva el formato de cada celda.
            fragments.push(table ? `<tr>${row}</tr>` : `<table><thead><tr>${row}</tr></thead><tbody>`); // Abre o continúa la tabla.
            table = true; // Reserva encabezados para una futura tabla.
            continue; // La fila queda completamente representada.
        }
        if (!reader && /^---+$/.test(text)) {
            closeList(); // Conserva el orden de cierre de la guía integrada.
            closeTable(); // Termina la tabla antes de la línea.
            fragments.push('<hr style="border:none;border-top:1px solid rgba(255,255,255,0.1);margin:12px 0;">'); // Conserva el separador compacto.
            continue; // El separador no se trata como párrafo.
        }
        closeTable(); // Las demás líneas quedan fuera de la tabla.
        const heading = text.match(reader ? /^(#{1,6})\s+([\s\S]+)$/ : /^(#{1,3})\s+(.+)$/); // Aplica los niveles admitidos por cada vista.
        const item = text.match(/^([-*]|\d+\.)\s+([\s\S]+)$/); // Admite viñetas y pasos numerados.
        if (item) {
            const tag = reader && /^\d/.test(item[1]) ? 'ol' : 'ul'; // Conserva los pasos numerados en el lector.
            if (list !== tag) {
                closeList(); // Cierra la lista anterior antes de cambiar su tipo.
                fragments.push(`<${tag}>`); // Abre el contenedor del nuevo grupo.
                list = tag; // Las siguientes líneas pueden continuar el mismo grupo.
            }
            fragments.push(`<li>${format(item[2])}</li>`); // Coloca el texto como elemento de lista.
            continue; // La lista permanece abierta para la línea siguiente.
        }
        closeList(); // Los demás bloques se añaden fuera de la lista.
        if (heading) {
            const level = heading[1].length; // Cuenta los marcadores del encabezado.
            const title = format(heading[2]); // Conserva el énfasis y código del título.
            if (reader) {
                const id = level <= 3 ? 's-' + (++headingIndex) : 's-sub-' + (++subheadingIndex); // Mantiene las anclas por nivel.
                if (level <= 3 && headingIndex > 1) toc.push({ id, lvl: level, text: heading[2].replace(/`/g, '') }); // La primera cabecera ya identifica el apunte.
                const tag = 'h' + Math.max(2, level); // El h1 externo pertenece al lector.
                fragments.push(`<${tag} id="${id}">${title}</${tag}>`); // Enlaza el encabezado con su índice.
            } else {
                const section = level === 2 ? ` data-md-sec="${fragments.length}"` : ''; // Conserva los índices históricos de la guía.
                fragments.push(`<h${level}${section}>${title}</h${level}>`); // Conserva su jerarquía compacta.
            }
        } else if (/^---+$/.test(text)) {
            fragments.push('<hr>'); // El lector aplica su estilo de separador.
        } else if (reader ? text.startsWith('>') : text.startsWith('> ')) {
            fragments.push(`<blockquote>${format(reader ? text.replace(/^>\s*/, '') : text.slice(2))}</blockquote>`); // Conserva el tratamiento original de la cita.
        } else {
            fragments.push(`<p>${format(text)}</p>`); // Representa el texto sin delimitador como párrafo.
        }
    }
    closeList(); // Completa una lista situada al final del apunte.
    closeTable(); // Completa una tabla situada al final del apunte.
    if (reader && codeLines) closeCode(); // El lector conserva ejemplos cuya cerca final falta.
    return { html: fragments.join(reader ? '' : '\n'), toc }; // Mantiene el formato original de cada salida.
}
