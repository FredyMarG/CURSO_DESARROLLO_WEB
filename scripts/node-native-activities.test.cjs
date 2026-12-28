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

// M11 Process: extract the published Markdown and slide, not a reimplementation of the lesson.
const apuntes = path.resolve(__dirname, '../NODE/Documentacion/apuntes');
const proceso = path.resolve(__dirname, '../NODE/Intermedio/11. Process/index.html');
// Git en Windows puede materializar CRLF: normaliza solo separadores de línea del checkout.
function leerLF(file) {
    return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
}
function programasProceso() {
    const source = leerLF(path.join(apuntes, 'PROCESS.md'));
    return [...source.matchAll(/^\x60{3}js\n([\s\S]*?)^\x60{3}$/gm)].map(m => m[1].trimEnd());
}
function entornoAislado() {
    // Windows treats inherited environment names case-insensitively.
    const env = { ...process.env };
    for (const clave of Object.keys(env)) {
        if (['PORT', 'NODE_ENV', 'NODE_OPTIONS'].includes(clave.toUpperCase())) delete env[clave];
    }
    return env;
}
test('M11: configuración literal, precedencia, errores y paridad de presentación/simulador', t => {
    const ejemplo = programasProceso().find(c => c.includes("process.loadEnvFile('.env')"));
    assert.ok(ejemplo);
    const page = leerLF(proceso);
    const slide = bloques(page).find(c => c.includes("process.loadEnvFile('.env')"));
    assert.ok(slide.endsWith(ejemplo), 'presentación y guía muestran el mismo programa ejecutable');
    const dir = temporal(t);
    fs.writeFileSync(path.join(dir, 'config.mjs'), ejemplo);
    const run = extra => {
        const r = spawnSync(process.execPath, ['config.mjs'], {
            cwd: dir, env: { ...entornoAislado(), ...extra }, encoding: 'utf8', timeout: 10000
        });
        assert.ifError(r.error);
        return r;
    };
    let r = run({});
    assert.equal(r.status, 0);
    assert.match(r.stdout, /PORT: 3000/);
    assert.match(r.stdout, /ENV: 'development'/);
    r = run({ PORT: '4000', NODE_ENV: 'production' });
    assert.equal(r.status, 0);
    assert.match(r.stdout, /PORT: 4000/);
    assert.match(r.stdout, /ENV: 'production'/);
    for (const PORT of ['abc', '', '0', '65536', '1.5', '2e3', ' 3000']) {
        r = run({ PORT });
        assert.notEqual(r.status, 0, PORT);
        assert.match(r.stderr, /PORT debe ser/);
        assert.equal(r.stdout, '');
    }
    for (const PORT of ['1', '65535']) {
        r = run({ PORT });
        assert.equal(r.status, 0);
        assert.ok(r.stdout.includes('PORT: ' + PORT));
    }
    fs.writeFileSync(path.join(dir, '.env'), 'PORT=5000\n');
    r = run({});
    assert.equal(r.status, 0);
    assert.match(r.stdout, /PORT: 5000/);
    r = run({ PORT: '4000' });
    assert.equal(r.status, 0);
    assert.match(r.stdout, /PORT: 4000/);
    // A directory in place of the optional file must not be silently ignored.
    fs.unlinkSync(path.join(dir, '.env'));
    fs.mkdirSync(path.join(dir, '.env'));
    r = run({});
    assert.notEqual(r.status, 0);
    assert.equal(r.stdout, '');

    // Exercise the exact inline simulator logic with minimal DOM ports.
    const stage = {}, code = {}, mode = { value: 'env', addEventListener(_event, callback) { this.update = callback; } };
    const script = [...page.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m => m[1])
        .find(c => c.includes("getElementById('procSimMode')"));
    assert.ok(script);
    vm.runInNewContext(script, { document: {
        getElementById: id => ({ procSimMode: mode, procSimStage: stage, procSimCode: code })[id],
        querySelector: selector => {
            assert.equal(selector, '[data-slide="2"] .code-block code');
            return { textContent: slide };
        }
    } });
    assert.equal(code.textContent, slide);
    assert.match(stage.innerHTML, /Ausente: undefined/);
    for (const escenario of ['argv', 'shutdown', 'exit']) {
        mode.value = escenario;
        mode.update();
        assert.ok(code.textContent.length > 20);
    }

    // El preset editable reproduce la regla con datos ficticios, no lee variables reales.
    const preset = [...page.matchAll(/data-code="([^"]*)"/g)].map(m => m[1]
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&'))
        .find(c => c.includes('Simulación de lectura segura'));
    assert.ok(preset);
    const js = preset.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
    for (const [literal, expected] of [["'8080'", '"port": 8080'], ["undefined", '"port": 3000'], ["''", 'PORT debe ser'], ["'65536'", 'PORT debe ser']]) {
        const out = {};
        vm.runInNewContext(js.replace("PORT: '8080'", 'PORT: ' + literal), { document: { getElementById: () => out } });
        assert.ok(out.innerHTML.includes(expected), literal);
    }
});

test('M11: monitor de excepción fatal no altera salida; rechazo y CLI separan diagnóstico', t => {
    const programas = programasProceso();
    const fallo = programas.find(c => c.includes("process.on('uncaughtExceptionMonitor'"));
    const cli = programas.find(c => c.includes("console.error('Cantidad inválida')"));
    assert.ok(fallo && cli);
    const page = leerLF(proceso);
    assert.ok(bloques(page).includes(fallo), 'monitor idéntico en presentación y guía');
    const dir = temporal(t);
    const run = (file, fuente, args = []) => {
        fs.writeFileSync(path.join(dir, file), fuente);
        const r = spawnSync(process.execPath, [file, ...args], { cwd: dir, env: entornoAislado(), encoding: 'utf8', timeout: 10000 });
        assert.ifError(r.error);
        return r;
    };
    for (const [fuente, origen] of [
        [fallo, 'uncaughtException'],
        [fallo.replace("setImmediate(() => { throw new Error('Fallo de práctica'); });", "Promise.reject(new Error('Fallo de práctica'));"), 'unhandledRejection']
    ]) {
        const r = run('fallo.mjs', fuente);
        assert.notEqual(r.status, 0);
        assert.equal(r.stdout, '');
        assert.ok(r.stderr.includes(origen));
        assert.match(r.stderr, /Fallo de práctica/);
    }
    const valido = run('leer.mjs', cli, ['3']);
    assert.equal(valido.status, 0);
    assert.equal(valido.stdout.trim(), '6');
    assert.equal(valido.stderr, '');
    for (const args of [[], ['-1'], ['abc'], ['9007199254740991']]) {
        const r = run('leer.mjs', cli, args);
        assert.equal(r.status, 1);
        assert.equal(r.stdout, '');
        assert.match(r.stderr, /Cantidad inválida/);
    }
});

test('Node: paridad exacta de las 17 guías en lector offline tras el ajuste M11', () => {
    const context = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(apuntes, '../docs-data.js'), 'utf8'), context);
    const files = fs.readdirSync(apuntes).filter(file => file.endsWith('.md')).sort();
    assert.equal(files.length, 17);
    assert.deepEqual(Object.keys(context.window.DOCS_CONTENT).sort(), files);
    for (const file of files) assert.equal(context.window.DOCS_CONTENT[file], leerLF(path.join(apuntes, file)), file);
});
