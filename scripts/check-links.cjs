/**
 * Propósito: Validador de referencias locales del repositorio (HTML, CSS, Markdown y módulos JS/MJS/CJS) en Node.js nativo.
 * Responsabilidades: Inventariar archivos excluyendo carpetas ocultas y, salvo `--include-node`, `NODE/` (controlando enlaces simbólicos,
 * junctions de Windows, ciclos, rutas externas y errores de acceso), analizar HTML mediante un tokenizador con estado
 * y decodificación segura de entidades, extraer referencias de CSS (`url()`, `@import`), Markdown y ES modules,
 * comprobar existencia física, sensibilidad a mayúsculas/minúsculas y anclas `#id`, y devolver un resumen de enlaces, errores y advertencias.
 * Dependencias: Únicamente módulos nativos de Node.js (`node:fs`, `node:path`) como herramienta de infraestructura
 * del repositorio (no constituyen requisito de aprendizaje para estudiar el curso de Git y GitHub).
 */
'use strict';

// Módulo nativo del sistema de archivos para leer directorios, archivos y resolver rutas reales.
const fs = require('node:fs');
// Módulo nativo de rutas para operar en formato POSIX (`/`) y resolver rutas del sistema operativo.
const path = require('node:path');

// Directorio raíz del repositorio (un nivel por encima de `scripts/`).
const ROOT = path.resolve(__dirname, '..');
// Carpetas de primer nivel o intermedias excluidas del inventario y validación.
const EXCLUDED = new Set(['NODE', 'node_modules', '__pycache__', 'PLAN_MAESTRO']);
// Expresión regular para omitir comentarios CSS o capturar URLs en `url(...)` e `@import "..."`.
const CSS_RE = /\/\*[\s\S]*?\*\/|url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)|@import\s+["']([^"']+)["']/gi;
// Expresión regular para capturar destinos en imágenes, enlaces en línea y definiciones de referencia Markdown.
const MARKDOWN_RE = /!\[.*?\]\(\s*(<[^>]+>|(?:\\.|[^()\s]|\([^()]*\))+)|\[.*?\]\(\s*(<[^>]+>|(?:\\.|[^()\s]|\([^()]*\))+)|^\s{0,3}\[[^\]]+\]:\s*(<[^>]+>|\S+)/gm;
// Expresión regular para neutralizar bloques de código cercados, código en línea y bloques indentados en Markdown.
const CODE_RE = /^( {0,3})(?:([~]{3,}|[`]{3,}))[^\n]*\n[\s\S]*?^\1\2[~`]*[ \t]*$|(`+)[^\n]*?\3|^(?: {4}|\t).*$/gm;
// Expresión regular para detectar rutas relativas en sentencias `import` y `export ... from` de JavaScript.
const IMPORT_RE = /^[ \t]*(?:import\s*\(\s*|import\s*(?:[^;\n"'()]+?\s+from\s*)?|export\s+[^;\n"']+?\s+from\s*)["']((?:\.{1,2})?\/[^"']+)["']/gm;
// Archivos JS que contienen tablas de navegación cuyas rutas se resuelven respecto a `index.html`.
const NAVIGATION_TABLES = {
    'RESOURCES COURSE/config/courses.js': 'href'
};
// Rutas de ejemplo esperadas en la plantilla de documentación que solo generan advertencia y no error.
const TEMPLATE_EXAMPLES = new Set([
    'RESOURCES COURSE/templates/documentacion-template.html|docs-data.js',
    'RESOURCES COURSE/templates/documentacion-template.html|../Modulo01/index.html'
]);

/**
 * Elimina el BOM UTF-8 inicial si existe en el texto leído desde disco.
 * @param {string} text Contenido del archivo leído en UTF-8.
 * @returns {string} Contenido sin BOM inicial.
 */
function stripBom(text) {
    // El carácter U+FEFF aparece al inicio de archivos UTF-8 con BOM (p. ej. guardados por PowerShell).
    return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

// Tabla de entidades HTML nombradas frecuentes (sin dependencias externas) para decodificar atributos de forma segura.
const NAMED_HTML_ENTITIES = Object.freeze({
    amp: '&',
    AMP: '&',
    lt: '<',
    LT: '<',
    gt: '>',
    GT: '>',
    quot: '"',
    QUOT: '"',
    apos: "'",
    nbsp: '\u00A0',
    copy: '\u00A9',
    reg: '\u00AE',
    trade: '\u2122',
    ndash: '\u2013',
    mdash: '\u2014',
    hellip: '\u2026',
    laquo: '\u00AB',
    raquo: '\u00BB',
    lsquo: '\u2018',
    rsquo: '\u2019',
    ldquo: '\u201C',
    rdquo: '\u201D',
    bull: '\u2022',
    middot: '\u00B7',
    times: '\u00D7',
    divide: '\u00F7',
    plusmn: '\u00B1',
    deg: '\u00B0',
    euro: '\u20AC',
    pound: '\u00A3',
    yen: '\u00A5',
    cent: '\u00A2',
    sect: '\u00A7',
    para: '\u00B6',
    aacute: '\u00E1',
    eacute: '\u00E9',
    iacute: '\u00ED',
    oacute: '\u00F3',
    uacute: '\u00FA',
    ntilde: '\u00F1',
    uuml: '\u00FC'
});

// Subconjunto de entidades HTML5 heredadas que pueden aparecer sin punto y coma cuando no van seguidas de `[A-Za-z0-9=]`.
const LEGACY_UNTERMINATED_ENTITIES = Object.freeze({
    amp: '&',
    AMP: '&',
    lt: '<',
    LT: '<',
    gt: '>',
    GT: '>',
    quot: '"',
    QUOT: '"',
    nbsp: '\u00A0',
    copy: '\u00A9',
    reg: '\u00AE',
    aacute: '\u00E1',
    eacute: '\u00E9',
    iacute: '\u00ED',
    oacute: '\u00F3',
    uacute: '\u00FA',
    ntilde: '\u00F1',
    uuml: '\u00FC'
});

/**
 * Decodifica entidades HTML nombradas y numéricas (`&#...;`, `&#x...;`, `&#X...;`, y heredadas sin `;`).
 * Controla valores numéricos inválidos, nulos (`0`), sustitutos UTF-16 (`0xD800`–`0xDFFF`) y puntos Unicode
 * fuera de rango (`> 0x10FFFF`) devolviendo `U+FFFD` (`\uFFFD`) igual que `html.unescape` / `HTMLParser` en Python.
 * @param {string} value Valor crudo extraído de un atributo HTML.
 * @returns {string} Valor decodificado de forma segura.
 */
function decodeHtmlEntities(value) {
    // Si el valor no es texto (p. ej. atributo mal formado), devuelve cadena vacía sin fallar.
    if (typeof value !== 'string') return '';
    // Captura entidades numéricas (`#x...`, `#X...`, `#...`) o nombradas con `;` opcional (`;?`).
    return value.replace(/&(#x[0-9a-fA-F]+|#X[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*)(;?)/g, (full, entity, semi, offset, source) => {
        // Rama para entidades numéricas (hexadecimales con `x`/`X` o decimales, con o sin `;`).
        if (entity.startsWith('#')) {
            // Determina si la base numérica es hexadecimal (`16`) o decimal (`10`).
            const isHex = entity[1] === 'x' || entity[1] === 'X';
            // Extrae únicamente los dígitos posteriores al prefijo `#x`/`#X` o `#`.
            const digits = isHex ? entity.slice(2) : entity.slice(1);
            // Convierte la cadena numérica a entero en la base correspondiente.
            const codePoint = Number.parseInt(digits, isHex ? 16 : 10);
            // Sustituye por `U+FFFD` si hay desbordamiento, valor `0`, fuera de rango Unicode (`> 0x10FFFF`) o sustituto UTF-16.
            if (!Number.isSafeInteger(codePoint) || codePoint <= 0 || codePoint > 0x10ffff || (codePoint >= 0xd800 && codePoint <= 0xdfff)) {
                return '\uFFFD';
            }
            // Convierte el punto de código válido a su carácter UTF-16 correspondiente.
            return String.fromCodePoint(codePoint);
        }
        // Si la entidad nombrada no termina en `;`, aplica la regla HTML5: no decodificar ante `[A-Za-z0-9=]` (protege `?a=1&copy=2`).
        if (!semi) {
            const nextChar = source[offset + full.length] || '';
            if (/[A-Za-z0-9=]/.test(nextChar) || !Object.hasOwn(LEGACY_UNTERMINATED_ENTITIES, entity)) {
                return full;
            }
            return LEGACY_UNTERMINATED_ENTITIES[entity];
        }
        // Si la entidad nombrada con `;` existe en la tabla segura, devuelve su carácter; si no, conserva el texto original.
        return Object.hasOwn(NAMED_HTML_ENTITIES, entity) ? NAMED_HTML_ENTITIES[entity] : full;
    });
}

/**
 * Construye el inventario recursivo y seguro de archivos válidos del repositorio usando rutas POSIX relativas.
 * Controla enlaces simbólicos (bloqueando lectura de archivos externos), junctions de Windows, ciclos,
 * evita que alias de directorios oculten rutas legítimas, diferencia raíz vacía de inexistente/inaccesible
 * y registra errores de acceso en `files.accessErrors` sin abortar el proceso.
 * @param {string} root Ruta absoluta de la raíz a inventariar.
 * @param {{includeNode?: boolean}} options Permite incluir NODE sin cambiar el alcance histórico de enlaces.
 * @returns {Map<string, string>} Mapa `{ rutaPosixRelativa: rutaAbsolutaSistema }` con propiedades `accessErrors` y `rootAccessible`.
 */
function inventory(root, { includeNode = false } = {}) {
    // Resuelve la raíz absoluta solicitada.
    const resolvedRoot = path.resolve(root);
    // Mapa ordenado que almacenará cada archivo físico elegible.
    const files = new Map();
    // Lista de errores de acceso o enlaces simbólicos externos detectados durante el inventario.
    const accessErrors = [];
    // Expone diagnósticos de acceso sobre el propio objeto `Map` manteniendo compatibilidad con sus consumidores.
    files.accessErrors = accessErrors;
    files.rootAccessible = false;

    // Verifica que la raíz exista, sea un directorio legible y pueda resolverse canónicamente.
    let realRoot;
    try {
        const rootStat = fs.statSync(resolvedRoot);
        if (!rootStat.isDirectory()) {
            accessErrors.push(`La raíz del repositorio no es un directorio válido: ${resolvedRoot}`);
            return files;
        }
        // Comprueba lectura inicial de la raíz para diferenciar carpeta vacía de raíz inaccesible.
        fs.readdirSync(resolvedRoot);
        realRoot = fs.realpathSync(resolvedRoot);
        files.rootAccessible = true;
    } catch (error) {
        accessErrors.push(`No se pudo acceder a la raíz del repositorio (${resolvedRoot}): ${error.message}`);
        return files;
    }
    // Conjunto de rutas canónicas de directorios ya visitados para evitar ciclos infinitos y recorridos duplicados.
    const visitedDirs = new Set([realRoot]);

    /**
     * Recorre recursivamente un directorio priorizando entradas reales sobre enlaces/alias para que ningún alias
     * oculte rutas legítimas, y omitiendo carpetas ocultas, excluidas, ciclos, rutas externas y errores de acceso.
     * @param {string} currentDir Directorio actual en el recorrido.
     * @param {string} relPrefix Prefijo relativo POSIX acumulado hasta `currentDir`.
     */
    function walk(currentDir, relPrefix) {
        // Lee las entradas del directorio protegiendo contra errores de permisos (`EACCES`/`EPERM`) o borrados concurrentes.
        let entries;
        try {
            entries = fs.readdirSync(currentDir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
        } catch (error) {
            const label = relPrefix || '.';
            accessErrors.push(`${label}: no se pudo leer el directorio (${error.message})`);
            return;
        }

        // Clasifica las entradas en reales primero y enlaces simbólicos/junctions después para que un alias no oculte rutas legítimas.
        const inspected = [];
        for (const entry of entries) {
            const relPosix = relPrefix ? `${relPrefix}/${entry.name}` : entry.name;
            const fullPath = path.join(currentDir, entry.name);
            let lstat;
            try {
                lstat = fs.lstatSync(fullPath);
            } catch (error) {
                accessErrors.push(`${relPosix}: no se pudo inspeccionar la entrada (${error.message})`);
                continue;
            }
            inspected.push({ entry, relPosix, fullPath, lstat, isSymlink: lstat.isSymbolicLink() });
        }
        inspected.sort((a, b) => Number(a.isSymlink) - Number(b.isSymlink));

        // Recorre primero entradas físicas y luego enlaces simbólicos/junctions.
        for (const { entry, relPosix, fullPath, lstat, isSymlink } of inspected) {
            let stat;
            try {
                stat = fs.statSync(fullPath);
            } catch (error) {
                // Registra enlaces simbólicos rotos o entradas inaccesibles sin detener el recorrido.
                accessErrors.push(`${relPosix}: entrada o enlace inaccesible (${error.message})`);
                continue;
            }
            // Si el destino es un directorio, aplica controles de exclusión, frontera del repo y ciclos antes de descender.
            if (stat.isDirectory()) {
                // Omite directorios ocultos (`.git`, `.github`, etc.) y carpetas excluidas (`NODE`, `node_modules`).
                if (entry.name.startsWith('.') || (EXCLUDED.has(entry.name) && !(includeNode && entry.name === 'NODE'))) {
                    continue;
                }
                // Resuelve la ruta canónica real del directorio (sigue symlinks y junctions de Windows).
                let realDir;
                try {
                    realDir = fs.realpathSync(fullPath);
                } catch (error) {
                    accessErrors.push(`${relPosix}: no se pudo resolver el directorio (${error.message})`);
                    continue;
                }
                // Verifica que el directorio real permanezca dentro de `realRoot` y no haya sido visitado previamente.
                if (!isInsideRoot(realDir, realRoot) || visitedDirs.has(realDir)) {
                    continue;
                }
                // Marca el directorio canónico como visitado antes de descender recursivamente.
                visitedDirs.add(realDir);
                walk(fullPath, relPosix);
            // Si es archivo regular, impide incorporar enlaces simbólicos que apunten fuera de `realRoot`.
            } else if (stat.isFile() && (lstat.isFile() || isSymlink)) {
                if (isSymlink && !isInsideRoot(fullPath, realRoot)) {
                    accessErrors.push(`${relPosix}: enlace simbólico externo rechazado (fuera del repositorio)`);
                    continue;
                }
                files.set(relPosix, fullPath);
            }
        }
    }

    // Inicia el recorrido desde la raíz solicitada.
    walk(resolvedRoot, '');
    // Devuelve el mapa completo de archivos inventariados con sus diagnósticos de acceso.
    return files;
}

/**
 * Extrae referencias `url(...)` y `@import` de un fragmento CSS junto con su número de línea relativo.
 * @param {string} content Código fuente CSS a inspeccionar.
 * @returns {Array<{line: number, value: string}>} Lista de referencias encontradas.
 */
function cssRefs(content) {
    // Arreglo acumulador de coincidencias `{ line, value }`.
    const refs = [];
    // Reinicia el cursor global de la expresión regular antes de iterar.
    CSS_RE.lastIndex = 0;
    let match;
    // Itera sobre comentarios (ignorados) y directivas `url(...)` / `@import`.
    while ((match = CSS_RE.exec(content)) !== null) {
        // Toma el primer grupo de captura definido (comillas dobles, simples, sin comillas o `@import`).
        const value = match[1] ?? match[2] ?? match[3] ?? match[4] ?? null;
        // Si la coincidencia correspondió a un comentario `/* ... */`, `value` es `null` y se omite.
        if (value !== null) {
            // Cuenta los saltos de línea previos al inicio de la coincidencia para obtener la línea 1-based.
            const line = content.slice(0, match.index).split('\n').length;
            // Guarda la línea y la ruta recortada de espacios extremos.
            refs.push({ line, value: value.trim() });
        }
    }
    // Devuelve todas las referencias extraídas del CSS.
    return refs;
}

/**
 * Divide un atributo `srcset` en sus URLs candidatas respetando comas internas (como en URIs `data:`).
 * @param {string} value Valor completo del atributo `srcset`.
 * @returns {string[]} Lista de URLs extraídas.
 */
function parseSrcset(value) {
    // Arreglo donde se almacenarán las URLs candidatas.
    const urls = [];
    // Copia mutable del texto restante del atributo.
    let rest = value;
    // Avanza mientras queden caracteres no separadores tras limpiar comas y espacios iniciales.
    while (true) {
        // Elimina espacios, tabuladores, retornos y comas líderes.
        rest = rest.replace(/^[ ,\t\r\n]+/, '');
        // Si ya no queda contenido, finaliza el bucle.
        if (!rest) break;
        // Captura el primer token sin espacios (correspondiente a la URL candidata).
        const candidateMatch = /^\S+/.exec(rest);
        if (!candidateMatch) break;
        const candidate = candidateMatch[0];
        // Retira una coma final pegada a la URL y la guarda.
        urls.push(candidate.replace(/,+$/, ''));
        // Avanza el cursor más allá del token capturado.
        rest = rest.slice(candidate.length);
        // Si el token no terminaba en coma, salta el descriptor (`1x`, `800w`, etc.) hasta la siguiente coma.
        if (!candidate.endsWith(',')) {
            const commaIdx = rest.indexOf(',');
            rest = commaIdx === -1 ? '' : rest.slice(commaIdx + 1);
        }
    }
    // Devuelve todas las URLs del atributo `srcset`.
    return urls;
}

/**
 * Tokenizador HTML con estado (equivalente a `html.parser.HTMLParser`) que procesa comentarios,
 * etiquetas de apertura/cierre/autocierre, atributos con cualquier tipo de comilla y bloques raw `<script>`/`<style>`.
 * @param {string} content Documento HTML completo.
 * @param {object} handler Objeto receptor con métodos `onStartTag`, `onEndTag`, `onStartEndTag` y `onData`.
 */
function parseHtml(content, handler) {
    // Longitud total del documento HTML.
    const len = content.length;
    // Índice actual del escáner sobre `content`.
    let i = 0;
    // Número de línea actual (1-based) para reportar errores con precisión.
    let line = 1;
    // Nombre de la etiqueta raw activa (`script` o `style`), o `null` en modo HTML normal.
    let rawTag = null;

    /** Cuenta los saltos de línea `\n` dentro de un segmento consumido y actualiza `line`. */
    function advanceLine(from, to) {
        for (let k = from; k < to; k += 1) {
            if (content.charCodeAt(k) === 10) line += 1;
        }
    }

    // Recorre todo el documento HTML carácter a carácter.
    while (i < len) {
        // Si estamos dentro de `<script>` o `<style>`, busca únicamente el cierre `</script>` o `</style>` insensible a mayúsculas.
        if (rawTag) {
            const closeRe = new RegExp(`</${rawTag}\\s*>`, 'i');
            const rest = content.slice(i);
            const closeMatch = closeRe.exec(rest);
            // Si no hay cierre explícito, entrega todo el resto como datos y finaliza.
            if (!closeMatch) {
                if (rest) handler.onData(rest, line);
                advanceLine(i, len);
                break;
            }
            // Entrega el contenido previo al cierre como datos de texto.
            const dataEnd = i + closeMatch.index;
            if (dataEnd > i) {
                handler.onData(content.slice(i, dataEnd), line);
                advanceLine(i, dataEnd);
            }
            // Cierra la etiqueta raw y avanza el cursor después del `>`.
            const closedName = rawTag;
            rawTag = null;
            const afterClose = dataEnd + closeMatch[0].length;
            advanceLine(dataEnd, afterClose);
            i = afterClose;
            handler.onEndTag(closedName, line);
            continue;
        }

        // Busca la siguiente apertura de etiqueta `<`.
        const lt = content.indexOf('<', i);
        // Si no hay más `<`, todo lo restante es texto plano.
        if (lt === -1) {
            if (i < len) handler.onData(content.slice(i), line);
            advanceLine(i, len);
            break;
        }
        // Emite el texto previo al `<` si existe.
        if (lt > i) {
            handler.onData(content.slice(i, lt), line);
            advanceLine(i, lt);
        }
        // Sitúa el cursor en el carácter `<`.
        i = lt;

        // Comentario HTML `<!-- ... -->`: se consume íntegro hasta `-->` sin interpretar etiquetas internas.
        if (content.startsWith('<!--', i)) {
            const endComment = content.indexOf('-->', i + 4);
            const targetEnd = endComment === -1 ? len : endComment + 3;
            advanceLine(i, targetEnd);
            i = targetEnd;
            continue;
        }

        // Declaraciones `<!DOCTYPE ...>` o instrucciones `<?...?>`: se consumen hasta `>`.
        if (content.startsWith('<!', i) || content.startsWith('<?', i)) {
            const gt = content.indexOf('>', i + 2);
            const targetEnd = gt === -1 ? len : gt + 1;
            advanceLine(i, targetEnd);
            i = targetEnd;
            continue;
        }

        // Etiqueta de cierre `</tag>`: extrae el nombre y avanza hasta `>`.
        if (content.startsWith('</', i)) {
            const endMatch = /^<\/([A-Za-z][A-Za-z0-9:-]*)\s*>/i.exec(content.slice(i));
            if (endMatch) {
                const tagName = endMatch[1].toLowerCase();
                const targetEnd = i + endMatch[0].length;
                advanceLine(i, targetEnd);
                i = targetEnd;
                handler.onEndTag(tagName, line);
                continue;
            }
            // Si `<` no forma una etiqueta válida, avanza un carácter como texto.
            i += 1;
            continue;
        }

        // Etiqueta de apertura `<tag ...>`: valida que empiece por un nombre de etiqueta HTML.
        const startNameMatch = /^<([A-Za-z][A-Za-z0-9:-]*)/.exec(content.slice(i));
        if (!startNameMatch) {
            i += 1;
            continue;
        }

        // Guarda la línea exacta donde comienza la etiqueta de apertura.
        const tagStartLine = line;
        const tagName = startNameMatch[1].toLowerCase();
        let cursor = i + startNameMatch[0].length;
        advanceLine(i, cursor);

        // Objeto acumulador de atributos `{ nombreEnMinusculas: valorDecodificado }`.
        const attrs = {};
        let selfClosing = false;

        // Parsea cada atributo hasta encontrar `>` o `/>` o fin de archivo.
        while (cursor < len) {
            // Salta espacios en blanco actualizando el contador de línea.
            while (cursor < len && /\s/.test(content[cursor])) {
                if (content.charCodeAt(cursor) === 10) line += 1;
                cursor += 1;
            }
            // Detecta autocierre `/>`.
            if (content.startsWith('/>', cursor)) {
                selfClosing = true;
                cursor += 2;
                break;
            }
            // Detecta cierre normal `>`.
            if (content[cursor] === '>') {
                cursor += 1;
                break;
            }
            // Lee el nombre del atributo hasta `=`, espacio, `/` o `>`.
            const attrStart = cursor;
            while (cursor < len && !/[\s=/>]/.test(content[cursor])) {
                cursor += 1;
            }
            // Si no avanzó (carácter inesperado), salta un carácter para evitar bucle infinito.
            if (cursor === attrStart) {
                if (content.charCodeAt(cursor) === 10) line += 1;
                cursor += 1;
                continue;
            }
            const attrName = content.slice(attrStart, cursor).toLowerCase();
            // Salta espacios opcionales antes de `=`.
            while (cursor < len && /\s/.test(content[cursor])) {
                if (content.charCodeAt(cursor) === 10) line += 1;
                cursor += 1;
            }
            // Si el atributo tiene `=`, lee su valor (comillas dobles, simples o sin comillas).
            let attrValue = '';
            if (content[cursor] === '=') {
                cursor += 1;
                while (cursor < len && /\s/.test(content[cursor])) {
                    if (content.charCodeAt(cursor) === 10) line += 1;
                    cursor += 1;
                }
                const quote = content[cursor];
                if (quote === '"' || quote === "'") {
                    // Valor entrecomillado (`"..."` o `'...'`).
                    cursor += 1;
                    const valStart = cursor;
                    const closeQuote = content.indexOf(quote, cursor);
                    const valEnd = closeQuote === -1 ? len : closeQuote;
                    attrValue = decodeHtmlEntities(content.slice(valStart, valEnd));
                    advanceLine(valStart, valEnd);
                    cursor = closeQuote === -1 ? len : valEnd + 1;
                } else {
                    // Valor sin comillas hasta el siguiente espacio o `>`.
                    const valStart = cursor;
                    while (cursor < len && !/[\s>]/.test(content[cursor])) {
                        cursor += 1;
                    }
                    attrValue = decodeHtmlEntities(content.slice(valStart, cursor));
                }
            }
            // Conserva la primera aparición del atributo, igual que `dict(attrs)` en atributos no duplicados.
            if (!Object.hasOwn(attrs, attrName)) {
                attrs[attrName] = attrValue;
            }
        }

        // Actualiza el puntero principal después del cierre de la etiqueta.
        i = cursor;
        // Emite evento de autocierre o apertura según corresponda.
        if (selfClosing) {
            handler.onStartEndTag(tagName, attrs, tagStartLine);
        } else {
            handler.onStartTag(tagName, attrs, tagStartLine);
            // Si la etiqueta es `script` o `style`, entra en modo raw hasta su etiqueta de cierre.
            if (tagName === 'script' || tagName === 'style') {
                rawTag = tagName;
            }
        }
    }
}

/**
 * Analiza una página HTML extrayendo referencias de recursos, anclas `#id`/`a[name]` y bloques `<script>`/`<style>`.
 * Registra los identificadores y las referencias locales de una página.
 */
class Page {
    /**
     * Construye y ejecuta el análisis del documento HTML recibido.
     * @param {string} content Contenido HTML del archivo.
     */
    constructor(content) {
        // Lista de referencias `{ line, raw }` detectadas en atributos o `<style>`.
        this.refs = [];
        // Conjunto de identificadores de ancla (`id` y `a[name]`) presentes en la página.
        this.anchors = new Set();
        // Bloques `<script>` encontrados `{ line, kind, external, code }` para validación sintáctica e imports.
        this.code = [];
        // Scripts externos `{ kind, src }` para inferir modo `module` vs `classic` en archivos `.js`.
        this.scripts = [];
        // Bloque raw activo (`'script'` o `'style'` o `null`).
        this.block = null;
        // Pila de etiquetas literales (`pre`, `code`, `textarea`) cuyo contenido no debe evaluarse como enlaces.
        this.literal = [];

        // Ejecuta el tokenizador HTML conectando sus callbacks a los métodos de esta instancia.
        parseHtml(content, {
            onStartTag: (tag, attrs, line) => this.handleStartTag(tag, attrs, line),
            onEndTag: (tag) => this.handleEndTag(tag),
            onStartEndTag: (tag, attrs, line) => this.handleStartEndTag(tag, attrs, line),
            onData: (data, line) => this.handleData(data, line)
        });
    }

    /** Procesa una etiqueta de apertura recolectando anclas, referencias y scripts/estilos. */
    handleStartTag(tag, attrs, line) {
        // Si entra a `pre`, `code` o `textarea`, apila el tag para ignorar su contenido HTML interno.
        if (tag === 'pre' || tag === 'code' || tag === 'textarea') {
            this.literal.push(tag);
        }
        // Mientras haya una etiqueta literal abierta en la pila, no procesa referencias ni scripts internos.
        if (this.literal.length > 0) return;

        // Si abre `<script>` o `<style>`, activa el seguimiento de bloque raw correspondiente.
        if (tag === 'script' || tag === 'style') {
            this.block = tag;
            if (tag === 'script') {
                const kind = (attrs.type || '').trim().toLowerCase();
                const external = Object.hasOwn(attrs, 'src');
                this.code.push({ line, kind, external, code: '' });
                if (attrs.src) {
                    this.scripts.push({ kind, src: attrs.src });
                }
            }
        }

        // Registra el atributo `id` (en cualquier elemento) y `name` (en enlaces `<a>`) como anclas válidas.
        if (attrs.id) this.anchors.add(attrs.id);
        if (tag === 'a' && attrs.name) this.anchors.add(attrs.name);

        // Recolecta atributos de referencia estándar (`href`, `src`, `poster`, `data-href`).
        for (const key of ['href', 'src', 'poster', 'data-href']) {
            if (attrs[key]) {
                this.refs.push({ line, raw: attrs[key] });
            }
        }
        // Divide atributos `srcset` en sus URLs candidatas.
        if (attrs.srcset) {
            for (const value of parseSrcset(attrs.srcset)) {
                this.refs.push({ line, raw: value });
            }
        }
        // Extrae posibles `url(...)` en atributos `style="..."` en línea.
        if (attrs.style) {
            for (const item of cssRefs(attrs.style)) {
                this.refs.push({ line, raw: item.value });
            }
        }
    }

    /** Cierra etiquetas literales (`pre`, `code`, `textarea`) y bloques raw (`script`, `style`). */
    handleEndTag(tag) {
        if (this.literal.length > 0 && tag === this.literal[this.literal.length - 1]) {
            this.literal.pop();
        }
        if (tag === this.block) {
            this.block = null;
        }
    }

    /** Acumula contenido textual dentro de `<style>` (extrayendo `url()`) o `<script>`. */
    handleData(data, startLine) {
        if (this.block === 'style') {
            for (const item of cssRefs(data)) {
                this.refs.push({ line: startLine + item.line - 1, raw: item.value });
            }
        } else if (this.block === 'script' && this.code.length > 0) {
            this.code[this.code.length - 1].code += data;
        }
    }

    /** Procesa etiquetas autocerradas (`<img ... />`, `<link ... />`) como apertura seguida de cierre. */
    handleStartEndTag(tag, attrs, line) {
        this.handleStartTag(tag, attrs, line);
        this.handleEndTag(tag);
    }
}

/**
 * Extrae enlaces e imágenes desde Markdown ya limpiado de bloques de código.
 * @param {string} cleaned Contenido Markdown con bloques de código sustituidos por espacios.
 * @returns {Array<{line: number, value: string}>} Referencias encontradas con su línea.
 */
function markdownRefs(cleaned) {
    const refs = [];
    MARKDOWN_RE.lastIndex = 0;
    let match;
    while ((match = MARKDOWN_RE.exec(cleaned)) !== null) {
        const raw = match[1] ?? match[2] ?? match[3] ?? null;
        if (raw !== null) {
            const line = cleaned.slice(0, match.index).split('\n').length;
            refs.push({ line, value: raw.replace(/^<|>$/g, '') });
        }
    }
    return refs;
}

/**
 * Genera los identificadores de ancla estilo GitHub/Markdown a partir de los encabezados `#`..`######`.
 * @param {string} content Contenido Markdown limpio de bloques de código.
 * @returns {Set<string>} Conjunto de anclas válidas del documento.
 */
function markdownAnchors(content) {
    // Conjunto de anclas generadas y contador para desambiguar encabezados repetidos (`-1`, `-2`).
    const anchors = new Set();
    const counts = new Map();
    const headingRe = /^[ ]{0,3}#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$/gm;
    let match;
    while ((match = headingRe.exec(content)) !== null) {
        // Conserva letras/dígitos Unicode (`\p{L}\p{N}_`), espacios y guiones en minúsculas, equivalente a `[^\w -]` de Python.
        const heading = match[1].trim().toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu, '');
        const anchor = heading.replace(/ /g, '-');
        if (anchor) {
            const seen = counts.get(anchor) || 0;
            anchors.add(seen ? `${anchor}-${seen}` : anchor);
            counts.set(anchor, seen + 1);
        }
    }
    return anchors;
}

/**
 * Verifica que una ruta resuelta no escape fuera del directorio raíz del repositorio.
 * @param {string} absTarget Ruta absoluta del archivo objetivo.
 * @param {string} absRoot Ruta absoluta de la raíz del repositorio.
 * @returns {boolean} `true` si el objetivo permanece dentro de `absRoot`.
 */
function isInsideRoot(absTarget, absRoot) {
    // Resuelve ambas rutas de forma canónica protegiendo contra enlaces rotos o errores de acceso.
    try {
        const realTarget = fs.realpathSync(absTarget);
        const realRoot = fs.realpathSync(absRoot);
        const rel = path.relative(realRoot, realTarget);
        return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
    } catch {
        return false;
    }
}

/**
 * Ejecuta la validación integral de enlaces y recursos locales sobre el repositorio `root`.
 * @param {string} [root=ROOT] Ruta raíz del repositorio a comprobar.
 * @param {string} [basePath='/'] Prefijo de publicación para rutas absolutas de sitio (ej. `/curso/`).
 * @param {{includeNode?: boolean}} [options] Incluye orígenes y destinos Node sin modificar el modo histórico.
 * @returns {{counts: Record<string, number>, errors: string[], warnings: string[]}} Métricas, errores y advertencias.
 */
function check(root = ROOT, basePath = '/', { includeNode = false } = {}) {
    // Normaliza la raíz absoluta y obtiene el inventario físico de archivos.
    const resolvedRoot = path.resolve(root);
    const files = inventory(resolvedRoot, { includeNode });
    // Construye el conjunto de todos los directorios padre existentes en formato POSIX.
    const directories = new Set();
    for (const key of files.keys()) {
        let dir = path.posix.dirname(key);
        while (dir && dir !== '.') {
            directories.add(dir);
            dir = path.posix.dirname(dir);
        }
    }

    // Estructuras para almacenar anclas por archivo, referencias pendientes, contadores, errores y advertencias.
    const anchors = new Map();
    const refs = [];
    const counts = { archivos: 0 };
    // Incorpora cualquier error de acceso a la raíz, directorios o enlaces simbólicos externos detectado por `inventory()`.
    const errors = [...(files.accessErrors || [])];
    const warnings = [];
    const inc = name => { counts[name] = (counts[name] || 0) + 1; };

    // Recorre todos los archivos ordenados determinísticamente para recolectar sus referencias.
    for (const source of [...files.keys()].sort()) {
        const filePath = files.get(source);
        const suffix = path.posix.extname(source).toLowerCase();
        if (!['.html', '.css', '.md', '.js', '.mjs', '.cjs'].includes(suffix)) continue;
        inc('archivos');
        // Distingue los archivos fuente de Node en el informe ampliado.
        if (includeNode && source.startsWith('NODE/')) inc('archivos NODE');
        // Protege la lectura y el análisis para que un archivo mal formado o sin permisos no detenga todo el validador.
        let content;
        try {
            content = stripBom(fs.readFileSync(filePath, 'utf8'));
        } catch (error) {
            errors.push(`${source}:1: no se pudo leer el archivo (${error.message})`);
            continue;
        }

        try {
            if (suffix === '.html') {
                const page = new Page(content);
                anchors.set(source, page.anchors);
                for (const item of page.refs) refs.push({ source, line: item.line, raw: item.raw, context: source });
                // Busca `import` relativos dentro de `<script type="module">` embebidos.
                for (const block of page.code) {
                    if (block.kind === 'module' && !block.external) {
                        IMPORT_RE.lastIndex = 0;
                        let m;
                        while ((m = IMPORT_RE.exec(block.code)) !== null) {
                            const relLine = block.code.slice(0, m.index).split('\n').length - 1;
                            refs.push({ source, line: block.line + relLine, raw: m[1], context: source });
                        }
                    }
                }
            } else if (suffix === '.css') {
                for (const item of cssRefs(content)) refs.push({ source, line: item.line, raw: item.value, context: source });
            } else if (suffix === '.md') {
                // Reemplaza bloques de código por espacios manteniendo intactos los saltos de línea para no desfasar números de línea.
                const cleaned = content.replace(CODE_RE, m => m.replace(/[^\n]/g, ' '));
                anchors.set(source, markdownAnchors(cleaned));
                for (const item of markdownRefs(cleaned)) refs.push({ source, line: item.line, raw: item.value, context: source });
            } else {
                IMPORT_RE.lastIndex = 0;
                let m;
                while ((m = IMPORT_RE.exec(content)) !== null) {
                    const line = content.slice(0, m.index).split('\n').length;
                    refs.push({ source, line, raw: m[1], context: source });
                }
            }
        } catch (error) {
            errors.push(`${source}:1: error al analizar el documento (${error.message})`);
            continue;
        }

        // Si el archivo JS es una tabla de navegación del portal/ejercicios, extrae sus rutas `href`/`path`.
        const navKey = NAVIGATION_TABLES[source];
        if (navKey) {
            const navRe = new RegExp(`\\b${navKey}:\\s*["']([^"']+)`, 'g');
            let m;
            while ((m = navRe.exec(content)) !== null) {
                const line = content.slice(0, m.index).split('\n').length;
                refs.push({ source, line, raw: m[1], context: 'index.html' });
            }
        }
    }

    // Mapa en minúsculas (`toLowerCase`) para detectar colisiones de mayúsculas/minúsculas como en sistemas Linux.
    const folded = new Map();
    for (const name of files.keys()) folded.set(name.toLowerCase(), name);

    // Normaliza el prefijo de publicación (`/` por defecto o `/subruta/`).
    const trimmedBase = basePath.replace(/^\/+|\/+$/g, '');
    const prefix = trimmedBase ? `/${trimmedBase}/` : '/';

    // Evalúa cada referencia recolectada contra el inventario de archivos y anclas.
    for (const { source, line, raw, context } of refs) {
        const label = `${source}:${line}: ${raw}`;
        // Omite destinos dinámicos de plantillas (`${...}`, `{{...}}`, `<%...%>`, `<tag>`).
        if (/\$\{|\{\{|<%|^\s*<[^>]+>/.test(raw)) {
            inc('omitidas: destino dinámico');
            warnings.push(`${label} — destino dinámico`);
            continue;
        }

        // Detecta esquemas externos (`https:`, `mailto:`, `data:`, `javascript:`, `//host`) antes de resolver rutas.
        const schemeMatch = /^([A-Za-z][A-Za-z0-9+.-]*):/.exec(raw);
        if (schemeMatch || raw.startsWith('//')) {
            inc('omitidas: URL externa o esquema especial');
            continue;
        }

        // Separa path, query y fragmento tolerando rutas locales con `#` o `?`.
        let rawWithoutHash = raw;
        let rawFragment = '';
        const hashIdx = raw.indexOf('#');
        if (hashIdx !== -1) {
            rawWithoutHash = raw.slice(0, hashIdx);
            rawFragment = raw.slice(hashIdx + 1);
        }
        const queryIdx = rawWithoutHash.indexOf('?');
        const rawPath = queryIdx === -1 ? rawWithoutHash : rawWithoutHash.slice(0, queryIdx);

        // Decodifica secuencias `%XX` y normaliza separadores Windows `\` a `/`.
        let decodedPath;
        try {
            decodedPath = decodeURIComponent(rawPath).replace(/\\/g, '/');
        } catch (error) {
            errors.push(`${label} (URL inválida: ${error.message})`);
            continue;
        }

        // Si es ruta absoluta del sitio y no coincide con el prefijo de publicación, emite advertencia y omite.
        if (decodedPath.startsWith('/') && prefix !== '/' && !decodedPath.startsWith(prefix)) {
            inc('omitidas: fuera de la base de publicación');
            warnings.push(`${label} — fuera de ${prefix}`);
            continue;
        }

        // Resuelve la ruta destino relativa al repositorio en formato POSIX normalizado.
        const contextDir = path.posix.dirname(context);
        let target;
        if (decodedPath.startsWith('/')) {
            target = path.posix.normalize(decodedPath.slice(prefix.length) || '.');
        } else if (decodedPath) {
            target = path.posix.normalize(contextDir === '.' ? decodedPath : `${contextDir}/${decodedPath}`);
        } else {
            target = context;
        }
        // Elimina barras finales tras `normalize` (Node las conserva, a diferencia de `posixpath.normpath` en Python).
        if (target.length > 1) target = target.replace(/\/+$/, '');

        // En modo histórico conserva la exclusión de destinos Node; el modo ampliado también valida esa ruta.
        if (!includeNode && (target === 'NODE' || target.startsWith('NODE/'))) {
            inc('omitidas: NODE excluido');
            continue;
        }
        // Emite advertencia controlada para los ejemplos de la plantilla sin contarlos como error.
        if (TEMPLATE_EXAMPLES.has(`${source}|${raw}`) && !files.has(target)) {
            inc('omitidas: ruta de ejemplo en plantilla');
            warnings.push(`${label} — ejemplo a sustituir al instanciar la plantilla (${target})`);
            continue;
        }

        inc('comprobadas');
        // Identifica referencias locales de Node y entradas desde otros cursos, incluso si el destino tiene mayúsculas incorrectas.
        if (includeNode && (source.startsWith('NODE/') || /^node(?:\/|$)/i.test(target))) {
            inc('comprobadas: origen o destino NODE');
        }
        // Rechaza rutas que escapen fuera de la raíz del repositorio (`..` o enlaces simbólicos externos).
        if (target === '..' || target.startsWith('../') || (files.has(target) && !isInsideRoot(files.get(target), resolvedRoot))) {
            errors.push(`${label} → ${target} (fuera del repositorio)`);
            continue;
        }

        // Resuelve directorios hacia su `index.html` interno.
        if (target === '.') {
            target = 'index.html';
        } else if (decodedPath.endsWith('/') || directories.has(target) || folded.has(`${target}/index.html`.toLowerCase())) {
            target += '/index.html';
        }

        // Comprueba existencia exacta en el inventario (sensible a mayúsculas/minúsculas).
        if (!files.has(target)) {
            const correct = folded.get(target.toLowerCase());
            const reason = correct ? `mayúsculas/minúsculas: se esperaba ${correct}` : 'destino inexistente';
            errors.push(`${label} → ${target} (${reason})`);
            continue;
        }

        // Si existe fragmento `#id` (ignorando directivas `:~:text=`), valida que el ancla exista en el archivo destino.
        if (rawFragment) {
            let fragment;
            try {
                fragment = decodeURIComponent(rawFragment).split(':~:text=', 1)[0];
            } catch {
                fragment = rawFragment.split(':~:text=', 1)[0];
            }
            if (fragment && anchors.has(target) && !anchors.get(target).has(fragment) && fragment !== 'top') {
                errors.push(`${label} → ${target}#${fragment} (ancla inexistente)`);
            }
        }
    }

    // Devuelve el resumen numérico, los errores y las advertencias para la interfaz de línea de comandos.
    return { counts, errors, warnings };
}

/** Interpreta `--root`, `--base-path` y `--include-node` desde la línea de comandos. */
function parseArgs(argv) {
    let root = ROOT;
    let basePath = '/';
    // Por defecto se mantiene el alcance histórico del comando.
    let includeNode = false;
    for (let i = 0; i < argv.length; i += 1) {
        if (argv[i] === '--root' && argv[i + 1]) {
            root = path.resolve(argv[i + 1]);
            i += 1;
        } else if (argv[i] === '--base-path' && argv[i + 1]) {
            basePath = argv[i + 1];
            i += 1;
        } else if (argv[i] === '--include-node') {
            // Activa la validación también para los archivos y destinos de Node.
            includeNode = true;
        }
    }
    return { root, basePath, includeNode };
}

// Punto de entrada CLI cuando el archivo se ejecuta directamente con `node scripts/check-links.cjs`.
if (require.main === module) {
    const { root, basePath, includeNode } = parseArgs(process.argv.slice(2));
    const { counts, errors, warnings } = check(root, basePath, { includeNode });
    for (const warning of warnings) console.log('ADVERTENCIA:', warning);
    for (const error of errors) console.log('ERROR:', error);
    for (const [name, total] of Object.entries(counts)) console.log(`${name}: ${total}`);
    console.log(`Resumen: ${errors.length} errores, ${warnings.length} advertencias.`);
    process.exitCode = errors.length > 0 ? 1 : 0;
}

// Exporta las funciones y utilidades para reutilizarlas desde `validate-catalog.cjs`, `check-frontend-syntax.cjs` y `validators.test.cjs`.
module.exports = { ROOT, EXCLUDED, Page, inventory, cssRefs, parseSrcset, markdownAnchors, decodeHtmlEntities, isInsideRoot, check };
