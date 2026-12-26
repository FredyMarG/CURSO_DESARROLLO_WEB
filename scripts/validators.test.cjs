/**
 * Propósito: Suite de pruebas unitarias para los validadores Node.js (`check-links.cjs`, `validate-catalog.cjs` y `check-frontend-syntax.cjs`).
 * Responsabilidades: Cubrir casos de regresión y escenarios adicionales
 * para rutas complejas, caracteres Unicode, enlaces codificados, comentarios HTML, atributos con distintas
 * comillas, recorrido seguro de directorios/junctions/ciclos (`H-060`), decodificación segura de entidades
 * y HTML mal formado (`H-061`), y archivos JS/JSON inválidos.
 * Dependencias: `node:test`, `node:assert/strict`, `node:fs`, `node:os`, `node:path` y los 3 validadores `.cjs`
 * como infraestructura de verificación (no constituyen requisito para estudiar el curso de Git y GitHub).
 */
'use strict';

// Runner de pruebas nativo de Node.js y módulo de aserciones estrictas.
const test = require('node:test');
const assert = require('node:assert/strict');
// Módulos nativos para crear y limpiar repositorios temporales desechables.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Carga los tres validadores Node.js compartidos por el repositorio.
const links = require('./check-links.cjs');
const catalog = require('./validate-catalog.cjs');
const syntax = require('./check-frontend-syntax.cjs');

/**
 * Crea un directorio temporal aislado y proporciona helpers `write` y limpieza automática.
 * @param {object} t Contexto del test de `node:test`.
 * @returns {{root: string, write: (relPath: string, content?: string) => string}} Fixture temporal.
 */
function createFixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'curso-validators-'));
    // Registra la eliminación recursiva del directorio temporal al finalizar la prueba.
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    /** Escribe un archivo UTF-8 creando previamente sus carpetas padre. */
    function write(relPath, content = '') {
        const fullPath = path.join(root, relPath);
        fs.mkdirSync(path.dirname(fullPath), { recursive: true });
        fs.writeFileSync(fullPath, content, 'utf8');
        return fullPath;
    }
    return { root, write };
}

/** Construye un registro válido de catálogo creando también el archivo físico correspondiente. */
function makeCatalogRow(write, item, changes = {}) {
    const targetPath = `GIT y GITHUB/Documentacion/apuntes/${item}.md`;
    write(targetPath, `# ${item}\n`);
    return {
        id: item,
        title: item,
        level: 'Git y GitHub',
        type: 'documentación',
        path: targetPath,
        topics: ['css'],
        prerequisites: [],
        duration: '20 min',
        offline: true,
        version: '1.0.0',
        difficulty: 'Básico',
        ...changes
    };
}

// --- 1-2. Pruebas migradas de LinkTests ---
test('LinkTests: valida referencias correctas, Unicode, codificadas, srcset, Markdown y omisiones', t => {
    const { root, write } = createFixture(t);
    write('guía útil.html', '<h1 id="aquí">Bienvenida</h1>');
    write('carpeta/index.html');
    write('foto.png');
    write('estilo.css', 'body { background: url("foto.png"); }');
    write('guia.md', '# Guía práctica\n[Curso](carpeta/index.html)\n    [ejemplo](no.md)\n');
    write('index.html', `
        <a href="guía útil.html">Guía</a>
        <a href="gu%C3%ADa%20%C3%BAtil.html#aqu%C3%AD">Guía</a>
        <a href="/curso/carpeta/">Inicio</a>
        <a href="guia.md#guía-práctica">Apuntes</a>
        <link href="estilo.css" rel="stylesheet">
        <img srcset="foto.png 1x, foto.png 2x">
        <a href="https://example.org">Fuera</a>
        <pre><code>&lt;a href="demo.html"&gt;</code></pre>
        <a href="{{ page }}">Plantilla</a>
    `);
    const { counts, errors, warnings } = links.check(root, '/curso/');
    assert.deepEqual(errors, []);
    assert.equal(counts.comprobadas, 9);
    assert.equal(counts['omitidas: URL externa o esquema especial'], 1);
    assert.equal(warnings.length, 1);
});

test('LinkTests: detecta enlaces rotos, mayúsculas/minúsculas, anclas, fuera del repo y CSS/MD/MJS', t => {
    const { root, write } = createFixture(t);
    write('Página.html', '<h1 id="bien">Título</h1>');
    write('carpeta/foto.png');
    write('index.html', `<a href="ausente.html"></a>
<script src="ausente.js"></script>
<img src="ausente.png">
<link rel="stylesheet" href="ausente.css">
<a href="página.html"></a>
<a href="Página.html#mal"></a>
<a href="carpeta/"></a>
<a href="../fuera.html"></a>
<video poster="poster.png"><source src="video.mp4"></video>
<iframe src="marco.html"></iframe>
<audio src="audio.mp3"></audio>`);
    write('estilo.css', '@import "base.css";');
    write('guia.md', '~~~html\n[Ejemplo](demostracion.html)\n~~~\n[Real](faltante.md)');
    write('modulo.mjs', 'export { value } from "./dependencia.mjs";');

    const { errors } = links.check(root);
    const expected = [
        'index.html:1: ausente.html', 'index.html:2: ausente.js',
        'index.html:3: ausente.png', 'index.html:4: ausente.css',
        'mayúsculas/minúsculas', 'ancla inexistente', 'carpeta/index.html',
        'fuera del repositorio', 'poster.png', 'video.mp4', 'marco.html',
        'audio.mp3', 'base.css', 'guia.md:4: faltante.md', 'modulo.mjs:1: ./dependencia.mjs'
    ];
    assert.equal(errors.length, expected.length);
    for (const item of expected) {
        assert.equal(errors.some(err => err.includes(item)), true, `Falta error esperado: ${item}`);
    }
});

// --- 3-7. Pruebas migradas de CatalogTests ---
test('CatalogTests: acepta grafo de prerrequisitos válido', t => {
    const { root, write } = createFixture(t);
    const rows = [
        makeCatalogRow(write, 'a'),
        makeCatalogRow(write, 'b', { prerequisites: ['a'] })
    ];
    const catPath = write('catalog.json', JSON.stringify(rows));
    const { errors, warnings, counts } = catalog.validate(catPath, root);
    assert.deepEqual(errors, []);
    assert.deepEqual(warnings, []);
    assert.equal(counts['documentación'], 2);
});

test('CatalogTests: rechaza JSON inválido', t => {
    const { root, write } = createFixture(t);
    const catPath = write('catalog.json', '{');
    const { errors } = catalog.validate(catPath, root);
    assert.equal(errors.length, 1);
});

test('CatalogTests: detecta ciclos, autodependencias, duplicados, rutas ausentes y tipos inválidos', t => {
    const { root, write } = createFixture(t);
    const a = makeCatalogRow(write, 'a', { prerequisites: ['b', 'a', 'no-existe'] });
    const f = makeCatalogRow(write, 'f');
    delete f.topics;
    const rows = [
        a,
        makeCatalogRow(write, 'b', { prerequisites: ['a'] }),
        { ...a },
        makeCatalogRow(write, 'c', { level: 'Otro', type: 'Otro', path: 'ausente.html' }),
        makeCatalogRow(write, 'd', { offline: 'sí' }),
        makeCatalogRow(write, 'e', { prerequisites: [42] }),
        f
    ];
    const catPath = write('catalog.json', JSON.stringify(rows));
    const { errors } = catalog.validate(catPath, root);
    for (const msg of [
        'circular', 'autodependencia', 'prerrequisito inexistente',
        'identificador duplicado', 'ruta duplicada', 'ruta inexistente',
        'nivel desconocido', 'tipo desconocido', 'offline', 'prerrequisitos inválidos', 'topics'
    ]) {
        assert.equal(errors.some(err => err.includes(msg)), true, `Falta error esperado: ${msg}`);
    }
});

test('CatalogTests: emite advertencias por formato de versión, duración y dificultad', t => {
    const { root, write } = createFixture(t);
    const rows = [makeCatalogRow(write, 'a', { version: 'uno', duration: 'mucho', difficulty: 'Otro' })];
    const catPath = write('catalog.json', JSON.stringify(rows));
    const { warnings } = catalog.validate(catPath, root);
    assert.equal(warnings.length, 3);
});

test('CatalogTests: advierte sobre recursos físicos no registrados en el catálogo', t => {
    const { root, write } = createFixture(t);
    makeCatalogRow(write, 'no-registrado');
    const catPath = write('catalog.json', '[]');
    const { errors, warnings } = catalog.validate(catPath, root);
    assert.deepEqual(errors, []);
    assert.equal(warnings.some(w => w.includes('Recurso sin registrar')), true);
});

// --- 8-9. Pruebas migradas de SyntaxTests ---
test('SyntaxTests: valida scripts inline classic/module, JSON embebido y excluye NODE/', async t => {
    const { root, write } = createFixture(t);
    write('module.mjs', 'export const n = 1;');
    write('legacy.cjs', 'module.exports = 1;');
    write('index.html', `<script type="module">export const ok = true;</script>
<script>const = 1;</script>
<script type="application/json">{"bad":}</script>
<pre><code>&lt;script&gt;const = 2;&lt;/script&gt;</code></pre>`);
    write('NODE/mal.js', 'const = 2;');
    const { jsCount, jsonCount, errors } = await syntax.validate(root);
    assert.deepEqual([jsCount, jsonCount, errors.length], [4, 1, 2]);
    assert.equal(errors.some(err => err.includes('index.html:2:')), true);
    assert.equal(errors.some(err => err.includes('index.html:3:')), true);
});

test('SyntaxTests: un script clásico no puede usar sintaxis de ES module (export)', async t => {
    const { root, write } = createFixture(t);
    write('classic.js', 'export const value = 1;');
    write('index.html', '<script src="classic.js"></script>');
    const { errors } = await syntax.validate(root);
    assert.equal(errors.length, 1);
    assert.equal(errors[0].includes('classic.js:1:'), true);
});

test('SyntaxTests: modo ampliado respeta los ámbitos de paquete Node y los modos declarados en HTML', async t => {
    const { root, write } = createFixture(t);
    // Los package.json declaran modos opuestos; las extensiones explícitas prevalecen sobre ellos.
    write('NODE/comun/package.json', '{"type":"commonjs"}');
    write('NODE/modulo/package.json', '{"type":"module"}');
    write('NODE/comun/valido.js', 'return 1;');
    write('NODE/modulo/valido.js', 'await Promise.resolve();');
    write('NODE/comun/moderno.mjs', 'export const n = 1;');
    write('NODE/modulo/legacy.cjs', 'return 1;');
    // Comprueba que el modo del navegador prevalece y que nunca se ejecutan los fragmentos.
    write('NODE/comun/navegador.js', 'export const n = 1;');
    write('NODE/comun/clasico.js', 'throw new Error("no ejecutar");');
    write('NODE/comun/index.html', '<script type="module" src="navegador.js"></script><script src="clasico.js"></script><script>throw new Error("no ejecutar");</script><script type="application/json">{"ok":true}</script>');

    // El modo histórico sigue omitiendo todas las fuentes del curso Node.
    const historical = await syntax.validate(root);
    assert.deepEqual([historical.jsCount, historical.jsonCount, historical.errors.length], [0, 0, 0]);
    const valid = await syntax.validate(root, { includeNode: true });
    assert.deepEqual(valid.errors, []);
    assert.deepEqual([valid.jsCount, valid.jsonCount, valid.nodeJsCount, valid.nodeJsonCount], [7, 3, 7, 3]);

    // La extensión .js debe respetar el tipo del paquete; el modo clásico del navegador rechaza return de nivel superior.
    write('NODE/comun/valido.js', '// línea uno\nexport const n = 1;');
    write('NODE/modulo/valido.js', '// línea uno\nreturn 1;');
    write('NODE/comun/clasico.js', '// línea uno\nreturn 1;');
    write('NODE/comun/datos.json', '{"roto":}');
    const invalid = await syntax.validate(root, { includeNode: true });
    assert.equal(invalid.errors.length, 4);
    // Comprueba los diagnósticos de ruta y línea, también cuando Node valida el archivo en disco.
    assert.ok(invalid.errors.some(error => error.includes('NODE/comun/valido.js:2:')));
    assert.ok(invalid.errors.some(error => error.includes('NODE/modulo/valido.js:2:')));
    assert.ok(invalid.errors.some(error => error.includes('NODE/comun/clasico.js:2:')));
    assert.ok(invalid.errors.some(error => error.includes('NODE/comun/datos.json:1: JSON inválido')));
    assert.deepEqual((await syntax.validate(root)).errors, []);
});

// --- 10-12. Pruebas adicionales solicitadas en Auditoría 16 ---
test('Extra: ignora comentarios HTML, soporta comillas dobles, simples y atributos sin comillas', t => {
    const { root, write } = createFixture(t);
    write('uno.html', '<h1 id="sección-ñ">Uno</h1>');
    write('sub/dos.html', '<p>Dos</p>');
    write('img/logo.png');
    write('index.html', `
        <!-- <a href="inexistente-en-comentario.html">Ignorado</a>
             <img src="roto-en-comentario.png"> -->
        <a href="uno.html#secci%C3%B3n-%C3%B1">Dobles</a>
        <a href='sub/dos.html'>Simples</a>
        <img src=img/logo.png alt=Logo>
        <script>// Comentario JS con <a>falso</a></script>
    `);
    const { counts, errors } = links.check(root);
    assert.deepEqual(errors, []);
    assert.equal(counts.comprobadas, 3);
});

test('Extra: resuelve rutas complejas con retrocesos ../, espacios, Unicode y exclusión NODE/', t => {
    const { root, write } = createFixture(t);
    write('nivel1/nivel2/destino con ñ.html', '<h2 id="ancla-á">Ok</h2>');
    write('nivel1/nivel2/otra/pagina.html', `
        <a href="../destino%20con%20%C3%B1.html#ancla-%C3%A1">Válido</a>
        <a href="../../../NODE/ignorado.html">Excluido NODE</a>
    `);
    const { counts, errors } = links.check(root);
    assert.deepEqual(errors, []);
    assert.equal(counts.comprobadas, 1);
    assert.equal(counts['omitidas: NODE excluido'], 1);
});

test('LinkTests: modo ampliado comprueba orígenes y destinos Node sin alterar el modo histórico', t => {
    // Crea destinos reales con ancla, recurso, guía Markdown y módulo nativo.
    const { root, write } = createFixture(t);
    write('index.html', '<a href="NODE/tema/index.html#inicio">Node</a>');
    write('NODE/tema/index.html', '<h1 id="inicio">Node</h1><a href="../../index.html">Portal</a><link rel="stylesheet" href="estilo.css">');
    write('NODE/tema/estilo.css', 'div { background: url("icono.svg"); }');
    write('NODE/tema/icono.svg', '<svg/>');
    write('NODE/tema/guia.md', '# Guía\n[Ver tema](index.html#inicio)');
    write('NODE/tema/app.mjs', 'import "./util.mjs";');
    write('NODE/tema/util.mjs', 'export const dato = 1;');

    // La ejecución histórica omite el curso; la ampliada incluye sus cinco fuentes y seis referencias.
    const legacy = links.check(root);
    assert.deepEqual(legacy.errors, []);
    assert.equal(legacy.counts['omitidas: NODE excluido'], 1);
    const expanded = links.check(root, '/', { includeNode: true });
    assert.deepEqual(expanded.errors, []);
    assert.equal(expanded.counts['archivos NODE'], 5);
    assert.equal(expanded.counts['comprobadas: origen o destino NODE'], 6);

    // Comprueba fallos reales en entradas al curso, recursos, imports y anclas internas.
    write('index.html', '<a href="NODE/tema/ausente.html">Roto</a>');
    write('NODE/tema/index.html', '<a href="Index.html">Mayúsculas</a><a href="index.html#ausente">Ancla</a>');
    write('NODE/tema/estilo.css', 'div { background: url("ausente.svg"); }');
    write('NODE/tema/app.mjs', 'import "./ausente.mjs";');
    const invalid = links.check(root, '/', { includeNode: true });
    assert.equal(invalid.errors.length, 6);
    assert.ok(invalid.errors.some(error => error.includes('mayúsculas/minúsculas')));
    assert.ok(invalid.errors.some(error => error.includes('ancla inexistente')));
    assert.ok(invalid.errors.some(error => error.includes('ausente.svg')));
    assert.ok(invalid.errors.some(error => error.includes('ausente.mjs')));
    assert.ok(invalid.errors.some(error => error.startsWith('index.html:')));
    assert.deepEqual(links.check(root).errors, []);
});

test('Extra: detecta archivos .js, .mjs, .cjs y .json inválidos con línea exacta', async t => {
    const { root, write } = createFixture(t);
    write('roto.js', 'const x = 1;\nfunction mal( {');
    write('roto.mjs', 'import { a } from\n123;');
    write('roto.cjs', 'const a = ;\nmodule.exports = a;');
    write('roto.json', '{\n  "a": [1, 2,]\n}');
    const { jsCount, jsonCount, errors } = await syntax.validate(root);
    assert.equal(jsCount, 3);
    assert.equal(jsonCount, 1);
    assert.equal(errors.length, 4);
    assert.equal(errors.some(e => e.includes('roto.js:2:')), true);
    assert.equal(errors.some(e => e.includes('roto.mjs:2:')), true);
    assert.equal(errors.some(e => e.includes('roto.cjs:1:')), true);
    assert.equal(errors.some(e => e.includes('roto.json:')), true);
});

// --- 13-15. Pruebas de robustez solicitadas en Auditoría 17 (H-060 y H-061) ---
test('H-060: inventory() controla enlaces circulares, junctions de Windows y directorios externos', t => {
    const { root, write } = createFixture(t);
    // Crea un directorio hermano externo al repositorio temporal para probar fronteras.
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'curso-outside-'));
    t.after(() => fs.rmSync(outside, { recursive: true, force: true }));
    const outsideFile = path.join(outside, 'secreto.html');
    fs.writeFileSync(outsideFile, '<h1>Externo</h1>', 'utf8');
    write('z-real/ok.html', '<h1>Ok</h1>');

    // En Windows usa `'junction'` (no requiere privilegios de administrador); en Linux/macOS usa `'dir'`.
    const dirLinkType = process.platform === 'win32' ? 'junction' : 'dir';
    // Crea un alias alfabéticamente anterior (`a-alias` -> `z-real`), un ciclo (`z-real/ciclo` -> `z-real`) y un enlace externo (`externo` -> `outside`).
    fs.symlinkSync(path.join(root, 'z-real'), path.join(root, 'a-alias'), dirLinkType);
    fs.symlinkSync(path.join(root, 'z-real'), path.join(root, 'z-real', 'ciclo'), dirLinkType);
    fs.symlinkSync(outside, path.join(root, 'externo'), dirLinkType);

    // Si el sistema permite symlinks de archivo (Linux o Windows habilitado), verifica bloqueo de lectura externa.
    let fileSymlinkCreated = false;
    try {
        fs.symlinkSync(outsideFile, path.join(root, 'fuga.html'), 'file');
        fileSymlinkCreated = true;
    } catch {
        // En Windows sin privilegios de symlink de archivo, la prueba continúa con junctions.
    }

    // Ejecuta el inventario verificando terminación finita, prioridad de la ruta real sobre el alias y exclusión externa.
    const files = links.inventory(root);
    assert.equal(files.has('z-real/ok.html'), true);
    assert.equal(files.has('a-alias/ok.html'), false);
    assert.equal(files.has('externo/secreto.html'), false);
    assert.equal([...files.keys()].some(k => k.includes('ciclo/ciclo')), false);
    if (fileSymlinkCreated) {
        assert.equal(files.has('fuga.html'), false);
        assert.equal(files.accessErrors.some(e => e.includes('fuga.html')), true);
    }
});

test('H-060 / H-064: diferencia raíz vacía de inexistente/inaccesible y no devuelve éxito si hay errores de acceso', t => {
    const emptyRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'curso-empty-'));
    t.after(() => fs.rmSync(emptyRoot, { recursive: true, force: true }));
    // Un repositorio vacío es accesible (`rootAccessible === true`) y devuelve 0 errores.
    const emptyFiles = links.inventory(emptyRoot);
    assert.equal(emptyFiles.size, 0);
    assert.equal(emptyFiles.rootAccessible, true);
    assert.deepEqual(emptyFiles.accessErrors, []);
    assert.deepEqual(links.check(emptyRoot).errors, []);

    // Una raíz inexistente registra error de acceso y hace fallar `check()` (nunca éxito silencioso).
    const missingPath = path.join(emptyRoot, 'carpeta-inexistente');
    const missingFiles = links.inventory(missingPath);
    assert.equal(missingFiles.rootAccessible, false);
    assert.equal(missingFiles.accessErrors.length > 0, true);
    assert.equal(links.check(missingPath).errors.length > 0, true);
    // Un objetivo inexistente nunca se considera dentro del repositorio.
    assert.equal(links.isInsideRoot(path.join(emptyRoot, 'no-existe.html'), emptyRoot), false);

    // En sistemas POSIX prueba un directorio sin permisos de lectura (`0o000`) verificando el registro del error.
    // Se omite con `root` (uid 0), porque el superusuario ignora los permisos y el directorio seguiría siendo legible.
    const isPosixNonRoot = process.platform !== 'win32' && typeof process.getuid === 'function' && process.getuid() !== 0;
    if (isPosixNonRoot) {
        const { root, write } = createFixture(t);
        write('visible.html', '<h1>Visible</h1>');
        const locked = path.join(root, 'bloqueada');
        fs.mkdirSync(locked);
        fs.chmodSync(locked, 0o000);
        // Restaura los permisos en `finally` (no en `t.after`): los hooks `after` se ejecutan en orden de registro,
        // y el `rmSync` del fixture (registrado antes) fallaría con `EACCES` si el directorio siguiera bloqueado.
        try {
            const files = links.inventory(root);
            assert.equal(files.has('visible.html'), true);
            assert.equal(files.accessErrors.some(e => e.includes('bloqueada')), true);
            assert.equal(links.check(root).errors.some(e => e.includes('bloqueada')), true);
        } finally {
            fs.chmodSync(locked, 0o755);
        }
    }
});

test('H-061 / H-065: decodeHtmlEntities() y Page toleran entidades inválidas, X mayúscula, sin punto y coma y HTML mal formado', t => {
    // Verifica entidades numéricas inválidas (`0`, fuera de rango `> 0x10FFFF`, sustituto `0xD800`) sin lanzar `RangeError`.
    assert.equal(links.decodeHtmlEntities('&#0;&#x0;&#9999999;&#x110000;&#xD800;&#57343;'), '\uFFFD'.repeat(6));
    // Verifica entidades hexadecimales con `X` mayúscula, numéricas sin `;`, nombradas heredadas y preservación en query strings.
    assert.equal(
        links.decodeHtmlEntities('&#X41;&#65 &#x41 &amp=1 &amp &copy &#x42;&desconocida;'),
        'AA A &amp=1 & \u00A9 B&desconocida;'
    );
    // Verifica entidades nombradas habituales y tolerancia ante valores no textuales.
    assert.equal(
        links.decodeHtmlEntities('&#65;&#x42;&amp;&lt;&gt;&quot;&apos;&nbsp;&copy;'),
        'AB&<>"\'\u00A0\u00A9'
    );
    assert.equal(links.decodeHtmlEntities(null), '');

    // Verifica que un HTML mal formado no detiene el validador y continúa reportando el resto del sitio.
    const { root, write } = createFixture(t);
    write('destino.html', '<h1 id="ok">Destino</h1>');
    write('roto.html', '<a href="destino.html#&#9999999;">Fuera rango</a><a href="destino.html" <script>sin cerrar');
    write('index.html', '<a href="destino.html?a=1&amp;b=2#ok">Correcto</a>');
    const { counts, errors } = links.check(root);
    assert.equal(counts.archivos, 3);
    // El enlace válido en `index.html` se comprueba y el enlace mal formado de `roto.html` reporta ancla inexistente sin abortar.
    assert.equal(errors.some(e => e.includes('roto.html:1:')), true);
});


test('CatalogTests: incluye NODE y rechaza rutas Node inexistentes', t => {
    const { root, write } = createFixture(t);
    const target = 'NODE/Ejercicios/Intermedio/asincronia/index.html';
    write(target, '<h1>Asincronía</h1>');
    const row = makeCatalogRow(write, 'node-ex', { level: 'Node.js', type: 'ejercicio', path: target });
    const catPath = write('catalog.json', JSON.stringify([row]));
    assert.equal(links.inventory(root).has(target), false); // Conserva alcance de enlaces histórico.
    assert.equal(links.inventory(root, { includeNode: true }).has(target), true);
    assert.deepEqual(catalog.validate(catPath, root).errors, []);
    fs.unlinkSync(path.join(root, target));
    assert.ok(catalog.validate(catPath, root).errors.some(error => error.includes('ruta inexistente')));
});
