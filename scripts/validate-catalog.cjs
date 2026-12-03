/**
 * Propósito: Validador del catálogo educativo (`RESOURCES COURSE/config/catalog.json`) y su grafo de prerrequisitos en Node.js nativo.
 * Responsabilidades: Verificar la validez JSON del catálogo, tipos de esquema, unicidad de `id` y `path`,
 * correspondencia entre nivel/tipo/extensión/carpeta y archivos reales en disco, detección de dependencias
 * circulares/autodependencias/prerrequisitos inexistentes, advertencias de metadatos y recursos no registrados.
 * Dependencias: `./check-links.cjs` (`inventory`, `isInsideRoot`, `ROOT`) y módulos nativos `node:fs`, `node:path`
 * como herramienta de infraestructura (no constituyen requisito para estudiar el curso de Git y GitHub).
 */
'use strict';

// Módulo nativo del sistema de archivos para leer `catalog.json`.
const fs = require('node:fs');
// Módulo nativo de rutas para resolver rutas POSIX y del sistema operativo.
const path = require('node:path');
// Reutiliza el inventario, validación de límites de raíz y raíz por defecto de `check-links.cjs`.
const links = require('./check-links.cjs');

// Ruta relativa POSIX del catálogo oficial dentro del repositorio.
const CATALOG = 'RESOURCES COURSE/config/catalog.json';

// Prefijos de carpeta exigidos para cada nivel educativo del catálogo.
const LEVELS = {
    'Git y GitHub': 'GIT y GITHUB/',
    'HTML': 'HTML/',
    'CSS': 'CSS/',
    'JavaScript Junior': 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/',
    'JavaScript Mid': 'JAVASCRIPT/JAVASCRIPT MID LEVEL/',
    'JavaScript Master': 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/',
    'JavaScript Proyectos': 'JAVASCRIPT/Proyectos/'
};

// Extensiones esperadas según el tipo de recurso del catálogo.
const TYPES = { 'documentación': '.md', ejercicio: '.html', proyecto: '.html' };

// Carpetas válidas (en minúsculas) que deben aparecer en la ruta según el tipo de recurso.
const SECTIONS = {
    'documentación': new Set(['apuntes']),
    ejercicio: new Set(['ejercicios', 'evaluaciones']),
    proyecto: new Set(['proyectos', 'laboratorios'])
};

// Esquema obligatorio de campos y su tipo primitivo esperado (`string`, `array`, `boolean`).
const SCHEMA = {
    id: 'string', title: 'string', level: 'string', type: 'string', path: 'string',
    topics: 'array', prerequisites: 'array', difficulty: 'string',
    duration: 'string', offline: 'boolean', version: 'string'
};

/**
 * Elimina el BOM UTF-8 inicial si existe en el texto leído desde disco.
 * @param {string} text Texto del archivo JSON.
 * @returns {string} Texto sin BOM.
 */
function stripBom(text) {
    return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

/**
 * Valida la estructura, rutas, tipos y grafo de prerrequisitos del catálogo `catalogPath`.
 * @param {string} catalogPath Ruta absoluta al archivo `catalog.json`.
 * @param {string} root Ruta absoluta de la raíz del repositorio.
 * @returns {{errors: string[], warnings: string[], counts: Record<string, number>}} Errores, advertencias y conteos por tipo.
 */
function validate(catalogPath, root) {
    // Resuelve la ruta absoluta de la raíz para comparaciones seguras.
    const resolvedRoot = path.resolve(root);
    let rows;
    try {
        // Lee y parsea el catálogo eliminando un posible BOM UTF-8.
        rows = JSON.parse(stripBom(fs.readFileSync(catalogPath, 'utf8')));
    } catch (error) {
        return { errors: [`${catalogPath}: ${error.message}`], warnings: [], counts: {} };
    }
    // Exige que la raíz del JSON sea un arreglo de registros.
    if (!Array.isArray(rows)) {
        return { errors: ['El catálogo debe ser una lista.'], warnings: [], counts: {} };
    }

    // Inventario físico actual del repositorio para comprobar que cada ruta exista.
    const files = links.inventory(resolvedRoot);
    const errors = [...(files.accessErrors || [])];
    const warnings = [];
    const counts = {};
    const ids = new Set();
    const paths = new Set();
    const graph = new Map();

    // Recorre cada registro del catálogo (indexado desde 1 para mensajes claros).
    for (let index = 0; index < rows.length; index += 1) {
        const row = rows[index];
        const rowNum = index + 1;
        // Verifica que el registro sea un objeto plano y no null ni arreglo.
        if (!row || typeof row !== 'object' || Array.isArray(row)) {
            errors.push(`Registro ${rowNum}: se esperaba un objeto.`);
            continue;
        }
        const label = `Registro ${rowNum} (${row.id})`;
        // Comprueba cada campo obligatorio del esquema según su tipo esperado y no vacío en cadenas.
        const invalid = [];
        for (const [key, kind] of Object.entries(SCHEMA)) {
            const val = row[key];
            const ok = kind === 'array' ? Array.isArray(val)
                : kind === 'string' ? (typeof val === 'string' && val.trim().length > 0)
                    : typeof val === kind;
            if (!ok) invalid.push(key);
        }
        if (invalid.length > 0) {
            errors.push(`${label}: campos ausentes o con tipo inválido: ${invalid.join(', ')}.`);
            continue;
        }

        const { id: item, path: target, level, type: kind } = row;
        // Detecta identificadores duplicados.
        if (ids.has(item)) errors.push(`${label}: identificador duplicado.`);
        ids.add(item);

        // Los registros pertenecientes a `NODE/` se omiten de las validaciones activas por regla del curso.
        if (target.startsWith('NODE/')) continue;

        // Suma al contador de su tipo (`documentación`, `ejercicio`, `proyecto`).
        counts[kind] = (counts[kind] || 0) + 1;

        // Detecta rutas repetidas entre distintas entradas del catálogo.
        if (paths.has(target)) errors.push(`${label}: ruta duplicada: ${target}.`);
        paths.add(target);

        // Verifica coherencia entre `level` y el prefijo de carpeta de `path`.
        if (!Object.hasOwn(LEVELS, level) || !target.startsWith(LEVELS[level])) {
            errors.push(`${label}: nivel desconocido o incompatible con la ruta: ${level}.`);
        }

        // Verifica extensión (`.md`/`.html`) y sección de carpeta padre (`apuntes`, `ejercicios`, `proyectos`, etc.).
        const suffix = path.posix.extname(target).toLowerCase();
        const parentParts = path.posix.dirname(target).split('/').map(part => part.toLowerCase());
        const allowedSections = SECTIONS[kind];
        // Conserva las dos rutas históricas de proyectos CSS registradas en el itinerario.
        const historicalCssProject = kind === 'proyecto' && level === 'CSS' && [
            'CSS/Fundamentos/11. Ejercicios/Tarjeta de presentacion/index.html',
            'CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html'
        ].includes(target); // No amplía la excepción a otras rutas educativas.
        const hasSection = historicalCssProject || (allowedSections ? parentParts.some(part => allowedSections.has(part)) : false);
        if (!Object.hasOwn(TYPES, kind) || suffix !== TYPES[kind] || !hasSection) {
            errors.push(`${label}: tipo desconocido o incompatible con la ruta: ${kind}.`);
        }

        // Comprueba que el archivo exista físicamente y no escape fuera de la raíz del repositorio.
        if (!files.has(target) || !links.isInsideRoot(files.get(target), resolvedRoot)) {
            errors.push(`${label}: ruta inexistente o fuera del repositorio: ${target}.`);
        }

        // Exige que `topics` tenga al menos un tema textual no vacío.
        if (row.topics.length === 0 || row.topics.some(topic => typeof topic !== 'string' || !topic.trim())) {
            errors.push(`${label}: temas inválidos.`);
        }

        // Valida que todos los elementos de `prerequisites` sean cadenas no vacías.
        const prerequisites = row.prerequisites;
        if (prerequisites.some(dep => typeof dep !== 'string' || !dep.trim())) {
            errors.push(`${label}: prerrequisitos inválidos.`);
            continue;
        }
        graph.set(item, prerequisites);

        // Advierte sobre prerrequisitos duplicados o formatos inesperados de versión, duración o dificultad.
        if (new Set(prerequisites).size !== prerequisites.length) {
            warnings.push(`${label}: prerrequisitos repetidos.`);
        }
        // Verifica el formato semántico de versión `MAJOR.MINOR.PATCH` con sufijo opcional (`-alpha`, `+build`).
        if (!/^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/.test(row.version)) {
            warnings.push(`${label}: versión con formato inesperado.`);
        }
        // Verifica que la duración siga el patrón `<entero positivo> min`.
        if (!/^[1-9]\d*\s+min$/.test(row.duration)) {
            warnings.push(`${label}: duración con formato inesperado.`);
        }
        // Verifica que cada segmento de dificultad pertenezca a la escala oficial (`Básico`, `Intermedio`, `Avanzado`).
        if (row.difficulty.split(' / ').some(part => !['Básico', 'Intermedio', 'Avanzado'].includes(part))) {
            warnings.push(`${label}: dificultad desconocida.`);
        }
    }

    // Conjuntos para recorrido DFS: `visited` (nodos cerrados sin ciclos) y `active` (pila de recursión actual).
    const visited = new Set();
    const active = new Set();

    /** Visita recursivamente un nodo `item` registrando la cadena actual para reportar ciclos claros. */
    function visit(item, chain) {
        // Si el nodo ya está en la pila activa, se ha encontrado una dependencia circular.
        if (active.has(item)) {
            errors.push(`Dependencia circular: ${[...chain, item].join(' → ')}.`);
            return;
        }
        // Si ya fue completamente validado en un camino anterior, evita reprocesarlo.
        if (visited.has(item)) return;
        // Marca el nodo como activo en el camino actual antes de explorar sus prerrequisitos.
        active.add(item);
        for (const dep of graph.get(item) || []) {
            if (dep === item) {
                errors.push(`${item}: autodependencia.`);
            } else if (!ids.has(dep)) {
                errors.push(`${item}: prerrequisito inexistente: ${dep}.`);
            } else {
                visit(dep, [...chain, item]);
            }
        }
        // Retira el nodo de la pila activa y lo sella como visitado.
        active.delete(item);
        visited.add(item);
    }

    // Ejecuta el recorrido sobre cada nodo registrado en el grafo.
    for (const item of graph.keys()) {
        visit(item, []);
    }

    // Advierte sobre guías `.md` o ejercicios/proyectos `index.html` físicos que no estén registrados en el catálogo.
    for (const target of [...files.keys()].sort()) {
        if (paths.has(target)) continue;
        const parts = target.split('/');
        const isUnregisteredDoc = parts.includes('apuntes') && target.endsWith('.md');
        const isUnregisteredActivity = parts.length > 3 && parts[parts.length - 1] === 'index.html'
            && ['ejercicios', 'proyectos'].includes(parts[parts.length - 3].toLowerCase());
        if (isUnregisteredDoc || isUnregisteredActivity) {
            warnings.push(`Recurso sin registrar: ${target}.`);
        }
    }

    return { errors, warnings, counts };
}

/** Interpreta el argumento opcional `--root` desde la terminal. */
function parseArgs(argv) {
    let root = links.ROOT;
    for (let i = 0; i < argv.length; i += 1) {
        if (argv[i] === '--root' && argv[i + 1]) {
            root = path.resolve(argv[i + 1]);
            i += 1;
        }
    }
    return { root };
}

// Punto de entrada CLI cuando se ejecuta `node scripts/validate-catalog.cjs`.
if (require.main === module) {
    const { root } = parseArgs(process.argv.slice(2));
    const { errors, warnings, counts } = validate(path.join(root, CATALOG), root);
    for (const warning of warnings) console.log('ADVERTENCIA:', warning);
    for (const error of errors) console.log('ERROR:', error);
    console.log(`Catálogo: ${JSON.stringify(counts)}; ${errors.length} errores y ${warnings.length} advertencias.`);
    process.exitCode = errors.length > 0 ? 1 : 0;
}

module.exports = { CATALOG, LEVELS, TYPES, SECTIONS, SCHEMA, validate };
