'use strict';
// Infraestructura auxiliar: ejecuta literalmente las soluciones publicadas de los dos ejercicios iniciales.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const base = path.resolve(__dirname, '../NODE/Ejercicios/Fundamentos');
function leer(nombre) {
    return fs.readFileSync(path.join(base, nombre, 'index.html'), 'utf8');
}
function bloques(html) {
    return [...html.matchAll(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/g)].map(m =>
        m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
}
function ejecutar(file, dir) {
    const r = spawnSync(process.execPath, [file], { cwd: dir, encoding: 'utf8', timeout: 10000 });
    assert.ifError(r.error);
    return r;
}
function temporal(t) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'node-ejercicios-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
    return dir;
}
test('E01: solución literal ejecutable, nombres válidos, vacíos, Unicode y paridad del simulador', t => {
    const html = leer('01-primer-programa');
    const [solucion] = bloques(html);
    assert.ok(solucion.includes('const nombre = "estudiante";'));
    const dir = temporal(t);
    const controles = Object.fromEntries(['nodeNameInput', 'nodeSimOut', 'btnRunNode', 'btnResetNode'].map(id => [id, {}]));
    for (const id of ['btnRunNode', 'btnResetNode']) {
        controles[id].addEventListener = (event, callback) => {
            assert.equal(event, 'click');
            controles[id].click = callback;
        };
    }
    vm.runInNewContext(html.match(/<script>\s*([\s\S]*?)<\/script>/)[1], { document: { getElementById: id => controles[id] } });
    for (const [nombre, esperado] of [
        ['estudiante', 'Hola, estudiante'], ['  Ana  ', 'Hola, Ana'], ['', 'Ingresa un nombre válido.'],
        ['   ', 'Ingresa un nombre válido.'], ['Ángel 🎓', 'Hola, Ángel 🎓'], ['<b>Literal</b>', 'Hola, <b>Literal</b>']
    ]) {
        // Sustituye exclusivamente la constante de entrada, igual que el estudiante en su copia.
        fs.writeFileSync(path.join(dir, 'hola.js'), solucion.replace('"estudiante"', () => JSON.stringify(nombre)));
        const r = ejecutar('hola.js', dir);
        assert.equal(r.status, 0);
        assert.equal(r.stderr, '');
        assert.equal(r.stdout.trim(), esperado);
        controles.nodeNameInput.value = nombre;
        controles.btnRunNode.click();
        assert.equal(controles.nodeSimOut.textContent, '$ node hola.js -> ' + esperado);
    }
    controles.btnResetNode.click();
    assert.equal(controles.nodeNameInput.value, 'estudiante');
    assert.equal(controles.nodeSimOut.textContent, '$ node hola.js -> Hola, estudiante');
});

test('E01A: CJS y ESM literales; predicción de alias/ruta, límite cero y recuperación', t => {
    const html = leer('01A-modulos-y-exportaciones');
    const fuentes = bloques(html);
    const files = ['precios.cjs', 'app.cjs', 'precios.mjs', 'app.mjs'];
    assert.equal(fuentes.length, files.length);
    const dir = temporal(t);
    const escribir = (i, fuente = fuentes[i]) => fs.writeFileSync(path.join(dir, files[i]), fuente);
    files.forEach((_, i) => escribir(i));
    for (const i of [1, 3]) {
        const r = ejecutar(files[i], dir);
        assert.equal(r.status, 0);
        assert.equal(r.stdout.trim(), '3600');
        escribir(i, fuentes[i].replace('total(1200, 3)', 'total(1200, 0)'));
        assert.equal(ejecutar(files[i], dir).stdout.trim(), '0');
        escribir(i);
    }
    escribir(0, fuentes[0].replace('module.exports =', 'exports ='));
    const cjs = ejecutar('app.cjs', dir);
    assert.notEqual(cjs.status, 0);
    assert.match(cjs.stderr, /TypeError: total is not a function/);
    escribir(0);
    escribir(3, fuentes[3].replace("'./precios.mjs'", "'./precios'"));
    const esm = ejecutar('app.mjs', dir);
    assert.notEqual(esm.status, 0);
    assert.match(esm.stderr, /ERR_MODULE_NOT_FOUND/);
    escribir(3);
    // Alternativa válida sin duplicar la función: modificar la propiedad de exports.
    escribir(0, fuentes[0].replace('module.exports = { total }', 'exports.total = total'));
    assert.equal(ejecutar('app.cjs', dir).stdout.trim(), '3600');
    escribir(0);
    for (const file of ['app.cjs', 'app.mjs']) {
        const r = ejecutar(file, dir);
        assert.equal(r.status, 0);
        assert.equal(r.stdout.trim(), '3600');
    }
});
test('Lab 03: la solución mostrada en HTML coincide con el archivo descargable', () => {
    const dir = path.resolve(__dirname, '../NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad');
    const [,, codigo] = bloques(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'));
    assert.equal(codigo.trimEnd(), fs.readFileSync(path.join(dir, 'solucion.cjs'), 'utf8').trimEnd());
});
