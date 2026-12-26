/**
 * Propósito: Validador estático de sintaxis JavaScript (clásico, CommonJS y ES Module) y JSON en Node.js nativo.
 * Responsabilidades: Recorrer los archivos HTML, JSON, JS, MJS y CJS del repositorio, determinar el modo de cada
 * script (desde `<script type="...">`, el contexto de paquete Node o la heurística ES module), validar JSON (rechazando constantes no estándar)
 * y comprobar sintaxis JS usando `node --check` (para `module`/`commonjs`) y `node:vm` (para `classic`),
 * con ejecución concurrente acotada y reporte exacto de línea. `--include-node` amplía el alcance histórico a NODE/.
 * Dependencias: `./check-links.cjs` (`inventory`, `Page`, `ROOT`) y módulos nativos `node:fs`, `node:path`,
 * `node:vm`, `node:child_process`, `node:os` como herramienta de infraestructura (no constituyen requisito
 * para estudiar el curso de Git y GitHub).
 */
'use strict';

// Módulos nativos para lectura de archivos, rutas, validación sintáctica en VM, subprocesos `node --check` y núcleos CPU.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawn } = require('node:child_process');
const os = require('node:os');
// Reutiliza el inventario y el analizador HTML de `check-links.cjs`.
const links = require('./check-links.cjs');

// Tipos MIME de `<script>` considerados JavaScript ejecutable.
const JS_TYPES = new Set(['', 'module', 'text/javascript', 'application/javascript', 'text/ecmascript', 'application/ecmascript']);
// Heurística para detectar archivos `.js` que utilizan sintaxis ES Module cuando no se referencian en HTML.
const MODULE_RE = /^\s*(?:export\s|import\s*(?!\s*[.(])(?:[\w*{'" ]))|\bimport\.meta\b/m;
// Tipos MIME de `<script>` que contienen datos JSON incrustados.
const JSON_TYPES = new Set(['application/json', 'application/ld+json', 'importmap', 'speculationrules']);

/** Elimina un posible BOM UTF-8 al inicio del archivo. */
function stripBom(text) {
    return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

/**
 * Valida la sintaxis de un fragmento o archivo JavaScript según su modo (`classic`, `module`, `commonjs` o `node-file`).
 * @param {{filePath: string, offset: number, kind: string, code: string, nativePath?: string}} task Descriptor de validación.
 * @returns {Promise<string|null>} Mensaje de error formateado o `null` si la sintaxis es válida.
 */
function checkJs(task) {
    // nativePath identifica el archivo real de Node cuando importa su ámbito package.json.
    const { filePath, offset, kind, code, nativePath } = task;
    // Omite scripts vacíos o con solo espacios en blanco.
    if (!code.trim()) return Promise.resolve(null);

    // Para scripts `classic` de navegador, compila mediante `vm.Script` sin envoltorio CommonJS.
    if (kind === 'classic') {
        try {
            new vm.Script(code, { filename: '[stdin]' });
            return Promise.resolve(null);
        } catch (error) {
            // Extrae el número de línea desde la pila de error de V8 (`[stdin]:N`).
            const stackMatch = /^\[stdin\]:(\d+)/m.exec(error.stack || '');
            const line = offset + (stackMatch ? Number(stackMatch[1]) - 1 : 0);
            return Promise.resolve(`${filePath}:${line}: SyntaxError: ${error.message}`);
        }
    }

    // Usa el modo explícito por stdin para módulos del navegador y el archivo real para programas Node.
    return new Promise(resolve => {
        // `--check` no ejecuta el programa; pasar el archivo real conserva las reglas de extensión, package.json y detección del runtime.
        const args = nativePath
            ? ['--check', nativePath]
            : ['--no-experimental-detect-module', `--input-type=${kind}`, '--check'];
        // Los programas Node se leen de disco; los fragmentos y los modos explícitos se envían por stdin.
        const child = spawn(process.execPath, args, { stdio: [nativePath ? 'ignore' : 'pipe', 'ignore', 'pipe'] });
        // Una imposibilidad de arrancar el comprobador cuenta como error, no como validación satisfactoria.
        child.on('error', error => resolve(`${filePath}:${offset}: no se pudo comprobar sintaxis: ${error.message}`));
        // Acumulador de la salida de error estándar (`stderr`) emitida por Node.
        let stderr = '';
        // Configura decodificación UTF-8 para leer el mensaje de error sintáctico.
        child.stderr.setEncoding('utf8');
        // Concatena cada fragmento de `stderr` conforme llega del subproceso.
        child.stderr.on('data', chunk => { stderr += chunk; });
        // Al cerrar el subproceso, evalúa su código de salida (`0` = válido, distinto de `0` = error de sintaxis).
        child.on('close', exitCode => {
            if (exitCode === 0) {
                resolve(null);
                return;
            }
            // Extrae la línea de `[stdin]:N` o del archivo nativo (incluidas rutas Windows y espacios).
            const lineMatch = (nativePath ? /^.*\.[cm]?js:(\d+)\r?$/m : /^\[stdin\]:(\d+)/m).exec(stderr);
            const line = offset + (lineMatch ? Number(lineMatch[1]) - 1 : 0);
            // Selecciona la línea con `SyntaxError:` o, en su defecto, el texto recortado de `stderr`.
            const detail = stderr.split(/\r?\n/).find(s => s.includes('SyntaxError:')) || stderr.trim();
            resolve(`${filePath}:${line}: ${detail}`);
        });
        // Solo los modos por stdin necesitan enviar el código; el archivo nativo ya fue pasado por argumento.
        if (!nativePath) child.stdin.end(code);
    });
}

/**
 * Ejecuta un arreglo de tareas asíncronas con un límite máximo de concurrencia.
 * @param {Array} items Tareas a ejecutar.
 * @param {number} concurrency Número máximo de subprocesos simultáneos.
 * @param {Function} worker Función asíncrona por tarea.
 * @returns {Promise<Array>} Resultados en el mismo orden.
 */
async function mapConcurrent(items, concurrency, worker) {
    // Arreglo de resultados predimensionado para preservar el orden original de `items`.
    const results = new Array(items.length);
    // Índice compartido que avanza atómicamente en el bucle de cada trabajador cooperativo.
    let cursor = 0;
    /** Toma la siguiente tarea pendiente hasta agotar `items`. */
    async function runner() {
        while (cursor < items.length) {
            const idx = cursor;
            cursor += 1;
            results[idx] = await worker(items[idx]);
        }
    }
    // Crea a lo sumo `concurrency` trabajadores en paralelo (mínimo 1).
    const workers = Array.from({ length: Math.min(concurrency, Math.max(1, items.length)) }, () => runner());
    // Espera a que todos los trabajadores concluyan antes de devolver los resultados.
    await Promise.all(workers);
    return results;
}

/**
 * Valida todos los archivos JS/MJS/CJS, scripts embebidos en HTML y archivos/bloques JSON del repositorio.
 * @param {string} root Ruta raíz del repositorio a inspeccionar.
 * @param {{includeNode?: boolean}} [options] Amplía el alcance a Node sin cambiar el comportamiento histórico.
 * @returns {Promise<{jsCount: number, jsonCount: number, nodeJsCount?: number, nodeJsonCount?: number, errors: string[]}>} Totales y lista de errores.
 */
async function validate(root, { includeNode = false } = {}) {
    const resolvedRoot = path.resolve(root);
    // Reutiliza el mismo inventario seguro, con inclusión de NODE solo bajo solicitud expresa.
    const files = links.inventory(resolvedRoot, { includeNode });
    const tasks = [];
    const errors = [...(files.accessErrors || [])];
    let jsonCount = 0;
    // Cuenta los JSON de Node por separado para acreditar que el modo ampliado no los omite.
    let nodeJsonCount = 0;
    // Registra para cada `.js` qué modos (`classic` o `module`) declaran sus etiquetas `<script>` en HTML.
    const modes = new Map();

    /** Valida una cadena JSON calculando la línea exacta en caso de error de sintaxis. */
    function readJson(filePath, startLine, content) {
        // Incluye tanto los archivos JSON como los bloques JSON embebidos en HTML de Node.
        if (includeNode && filePath.startsWith('NODE/')) nodeJsonCount += 1;
        try {
            JSON.parse(content);
        } catch (error) {
            // Intenta extraer la posición del carácter erróneo del mensaje de V8 (`at position N` o `line N`).
            const posMatch = /position\s+(\d+)/i.exec(error.message);
            const lineOffset = posMatch ? content.slice(0, Number(posMatch[1])).split('\n').length - 1 : 0;
            errors.push(`${filePath}:${startLine + lineOffset}: JSON inválido: ${error.message}`);
        }
    }

    // Primera pasada: analiza archivos `.html` (scripts externos, scripts en línea y bloques JSON) y `.json`.
    for (const name of [...files.keys()].sort()) {
        const filePath = files.get(name);
        const suffix = path.posix.extname(name).toLowerCase();
        if (suffix === '.html') {
            const page = new links.Page(stripBom(fs.readFileSync(filePath, 'utf8')));
            // Registra el modo de carga de cada `<script src="...">` local.
            for (const { kind, src } of page.scripts) {
                const isExternalScheme = /^([A-Za-z][A-Za-z0-9+.-]*):/.test(src) || src.startsWith('//');
                const rawPath = src.split('#', 1)[0].split('?', 1)[0];
                if (JS_TYPES.has(kind) && !isExternalScheme && rawPath) {
                    let localPath;
                    try { localPath = decodeURIComponent(rawPath); } catch { localPath = rawPath; }
                    const dir = path.posix.dirname(name);
                    const target = localPath.startsWith('/')
                        ? path.posix.normalize(localPath.replace(/^\/+/, ''))
                        : path.posix.normalize(dir === '.' ? localPath : `${dir}/${localPath}`);
                    if (!modes.has(target)) modes.set(target, new Set());
                    modes.get(target).add(kind === 'module' ? 'module' : 'classic');
                }
            }
            // Encola `<script>` en línea y valida bloques `<script type="application/json">`.
            for (const block of page.code) {
                if (block.external) continue;
                const cleanKind = block.kind.split(';', 1)[0].trim();
                if (JS_TYPES.has(cleanKind) && block.code.trim()) {
                    tasks.push({
                        filePath: name,
                        offset: block.line,
                        kind: cleanKind === 'module' ? 'module' : 'classic',
                        code: block.code
                    });
                } else if (JSON_TYPES.has(cleanKind)) {
                    readJson(name, block.line, block.code);
                    jsonCount += 1;
                }
            }
        } else if (suffix === '.json') {
            readJson(name, 1, stripBom(fs.readFileSync(filePath, 'utf8')));
            jsonCount += 1;
        }
    }

    // Segunda pasada: encola todos los archivos `.js`, `.mjs` y `.cjs` con su(s) modo(s) de validación.
    for (const name of [...files.keys()].sort()) {
        const suffix = path.posix.extname(name).toLowerCase();
        if (!['.js', '.mjs', '.cjs'].includes(suffix)) continue;
        const code = stripBom(fs.readFileSync(files.get(name), 'utf8'));
        let kinds;
        // Los .js de Node con modo HTML declarado son scripts del navegador; el resto se comprueba con su contexto real de archivo.
        if (includeNode && name.startsWith('NODE/') && (suffix !== '.js' || !modes.has(name))) {
            tasks.push({ filePath: name, offset: 1, kind: 'node-file', code, nativePath: files.get(name) });
            continue;
        }
        if (suffix === '.mjs') {
            kinds = ['module'];
        } else if (suffix === '.cjs') {
            kinds = ['commonjs'];
        } else {
            const declared = modes.get(name);
            kinds = declared ? [...declared].sort() : [MODULE_RE.test(code) ? 'module' : 'classic'];
        }
        for (const kind of kinds) {
            tasks.push({ filePath: name, offset: 1, kind, code });
        }
    }

    // Ejecuta la validación de todas las tareas JS con concurrencia limitada a `min(8, CPUs)`.
    const concurrency = Math.min(8, os.cpus().length || 1);
    const taskResults = await mapConcurrent(tasks, concurrency, checkJs);
    for (const err of taskResults) {
        if (err) errors.push(err);
    }

    // Devuelve los contadores específicos únicamente cuando la ampliación fue solicitada.
    const nodeCounts = includeNode ? {
        nodeJsCount: tasks.filter(task => task.filePath.startsWith('NODE/')).length,
        nodeJsonCount
    } : {};
    return { jsCount: tasks.length, jsonCount, ...nodeCounts, errors };
}

/** Interpreta los argumentos opcionales `--root` y `--include-node` desde la línea de comandos. */
function parseArgs(argv) {
    let root = links.ROOT;
    // La invocación sin argumentos conserva el alcance previo.
    let includeNode = false;
    for (let i = 0; i < argv.length; i += 1) {
        if (argv[i] === '--root' && argv[i + 1]) {
            root = path.resolve(argv[i + 1]);
            i += 1;
        } else if (argv[i] === '--include-node') {
            // Activa la revisión de los recursos y programas del curso Node.
            includeNode = true;
        }
    }
    return { root, includeNode };
}

// Punto de entrada CLI cuando se ejecuta `node scripts/check-frontend-syntax.cjs`.
if (require.main === module) {
    const { root, includeNode } = parseArgs(process.argv.slice(2));
    validate(root, { includeNode }).then(({ jsCount, jsonCount, nodeJsCount, nodeJsonCount, errors }) => {
        for (const error of errors) console.log(error);
        console.log(`JavaScript: ${jsCount}; JSON: ${jsonCount}; errores: ${errors.length}.`);
        // Expone evidencia específica del alcance Node sin alterar la salida histórica.
        if (includeNode) console.log(`NODE: JavaScript ${nodeJsCount}; JSON ${nodeJsonCount}.`);
        process.exitCode = errors.length > 0 ? 1 : 0;
    });
}

module.exports = { JS_TYPES, JSON_TYPES, MODULE_RE, checkJs, validate };
