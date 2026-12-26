'use strict';
// Infraestructura de verificación: ejecuta los solucionarios mostrados en las evaluaciones.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '../NODE/Evaluaciones');
function leer(nivel) {
    return fs.readFileSync(path.join(root, nivel + '.html'), 'utf8');
}
function soluciones(html) {
    return Object.fromEntries([...html.matchAll(/<code data-solution-file="([^"]+)">([\s\S]*?)<\/code>/g)].map(m => [m[1], m[2].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&')]));
}
function temporal(t, fuentes) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'node-evaluacion-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }));
    for (const [archivo, texto] of Object.entries(fuentes)) fs.writeFileSync(path.join(dir, archivo), texto);
    return dir;
}
function ejecutar(dir, args) {
    const env = { ...process.env }; // Inicia una ejecución independiente, no un subproceso del arnés padre.
    delete env.NODE_TEST_CONTEXT; // Node usa esta variable para la comunicación interna de node:test.
    const r = spawnSync(process.execPath, args, { cwd: dir, env, encoding: 'utf8', timeout: 15000 });
    assert.ifError(r.error);
    assert.equal(r.status, 0, r.stderr + r.stdout);
    return r;
}
test('Nivel inicial: los dos módulos publicados reproducen JSON numérico, textual e inválido', t => {
    const fuentes = soluciones(leer('fundamentos'));
    assert.deepEqual(Object.keys(fuentes).sort(), ['app.cjs', 'conversion.cjs']);
    const dir = temporal(t, fuentes);
    const casos = [
        ['{"cantidad":3}', '{"cantidad":3}', ''],
        ['{"cantidad":"3"}', '{"cantidad":"3"}', ''],
        ['{', '', 'JSON inválido: SyntaxError']
    ];
    for (const [input, out, err] of casos) {
        fs.writeFileSync(path.join(dir, 'app.cjs'), fuentes['app.cjs'].replace("'{\"cantidad\":3}'", () => JSON.stringify(input)));
        const r = ejecutar(dir, ['app.cjs']);
        assert.equal(r.stdout.trim(), out);
        assert.equal(r.stderr.trim(), err);
    }
});
test('Nivel avanzado: la referencia HTTP protegida ejecuta sus pruebas sin motores externos', t => {
    const fuentes = soluciones(leer('avanzado'));
    assert.deepEqual(Object.keys(fuentes).sort(), ['sesion.cjs', 'sesion.test.cjs']);
    const dir = temporal(t, fuentes);
    const r = ejecutar(dir, ['--test', '--test-reporter=tap', 'sesion.test.cjs']);
    assert.match(r.stdout, /^# pass 1\s*$/m);
    assert.match(r.stdout, /^# fail 0\s*$/m);
});
test('Las cuatro soluciones y evidencias están separadas de las 38 preguntas y de la nota automática', () => {
    for (const [nivel, total] of [['fundamentos', 11], ['intermedio', 9], ['avanzado', 18]]) {
        const html = leer(nivel);
        const form = html.match(/<form\b[\s\S]*?<\/form>/)[0];
        const preguntas = [...form.matchAll(/<fieldset[^>]*data-question="(\d+)"[^>]*data-answer="([^"]+)"[^>]*data-rationale="([^"]+)"[^>]*>[\s\S]*?<\/fieldset>/g)];
        assert.equal(preguntas.length, total);
        assert.deepEqual(preguntas.map(m => +m[1]), Array.from({length: total}, (_, i) => i + 1));
        for (const m of preguntas) {
            assert.equal([...m[0].matchAll(new RegExp('name="q' + m[1] + '" value="' + m[2] + '"', 'g'))].length, 1);
            assert.ok(m[3].trim());
        }
        assert.match(html.slice(html.indexOf('</form>')), /id="solucion-practica"/);
        assert.ok(!form.includes('id="solucion-practica"'));
        assert.equal((html.match(/data-question="/g) || []).length, total);
    }
});
