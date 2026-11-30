/**
 * Propósito: Suite de pruebas unitarias para los validadores Node.js (`check-links.cjs`, `validate-catalog.cjs` y `check-frontend-syntax.cjs`).
 * Responsabilidades: Migrar las 9 pruebas equivalentes de `test_validators.py` y añadir pruebas adicionales
 * para rutas complejas, caracteres Unicode, enlaces codificados, comentarios HTML, atributos con distintas
 * comillas (dobles, simples y sin comillas) y archivos inválidos.
 * Dependencias: `node:test`, `node:assert/strict`, `node:fs`, `node:os`, `node:path` y los 3 validadores `.cjs`.
 */
'use strict';

// Runner de pruebas nativo de Node.js y módulo de aserciones estrictas.
const test = require('node:test');
const assert = require('node:assert/strict');
// Módulos nativos para crear y limpiar repositorios temporales desechables.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Carga los tres validadores Node.js implementados en paralelo a Python.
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
    const targetPath = `HTML y CSS/Documentacion/apuntes/${item}.md`;
    write(targetPath, `# ${item}\n`);
    return {
        id: item,
        title: item,
        level: 'HTML y CSS',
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
