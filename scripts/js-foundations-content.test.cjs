'use strict';
// Regresión de contenido real, no un conteo de módulos ni una certificación del estudiante.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
// Normaliza únicamente finales de línea de checkout (Git en Windows puede convertir LF a CRLF).
const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const docs = 'JAVASCRIPT/Documentacion/apuntes/Fundamentos/';
const modulePath = 'JAVASCRIPT/Fundamentos/';
const decode = source => source.replace(/&quot;|&#x27;|&lt;|&gt;|&amp;/g, entity => ({
    '&quot;':'"', '&#x27;':"'", '&lt;':'<', '&gt;':'>', '&amp;':'&'
})[entity]);
const fences = source => [...source.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)].map(m => m[1]);
const blocks = html => [...html.matchAll(/<pre[^>]*><code>([\s\S]*?)<\/code><\/pre>/g)].map(m => decode(m[1]));
const execute = (source, tail = '') => {
    const output = [];
    const context = vm.createContext({console: {log: (...values) => output.push(values), assert: (condition, ...values) => { if (!condition) output.push(values); }}});
    // Ejecuta literalmente el bloque publicado, sin process, require, red ni DOM falso.
    const result = vm.runInContext(source + '\n' + tail, context);
    return { output: JSON.parse(JSON.stringify(output)), result };
};
const render = vm.runInNewContext(read('RESOURCES COURSE/js/markdown.js') + '\nrenderAcademyMarkdown;', {URL});

test('lector integrado y offline conservan barras, exponentes, código y escape', () => {
    const source = ['# Ejemplo', '| Operador | Código |', '| --- | --- |',
        '| \x60||\x60 | \x60x ||= y\x60 |', '| \x60**=\x60 | \x60x **= 2\x60 |',
        '| \x60\\|\\|\x60 | texto \\| literal |', '', '**Usa \x60**=\x60** y \x60\x60 \x60 \x60\x60.',
        '\x60<img onerror=x>\x60 y \x60[enlace](https://example.com)\x60'].join('\n');
    for (const result of [render(source), render(source, 'file:///curso/Documentacion/index.html')]) {
        assert.match(result.html, /<td><code>\|\|<\/code><\/td><td><code>x \|\|= y<\/code><\/td>/);
        assert.match(result.html, /<td><code>\*\*=<\/code><\/td><td><code>x \*\*= 2<\/code><\/td>/);
        assert.match(result.html, /<td><code>\|\|<\/code><\/td><td>texto \| literal<\/td>/);
        assert.match(result.html, /<strong>Usa <code>\*\*=<\/code><\/strong> y <code>\x60<\/code>/);
        assert.match(result.html, /<code>&lt;img onerror=x&gt;<\/code>/);
        assert.doesNotMatch(result.html, /<img|<a href=/);
    }
});

test('los cuatro apuntes actualizados coinciden con su copia offline; M02 conserva columnas', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js') + '\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length, 70);
    for (const name of ['VARIABLES','OPERADORES','CONCATENACION','CONSOLE.LOG']) {
        const raw = read(docs + name + '.md');
        assert.equal(packaged[name + '.md'].replace(/\r\n/g, '\n'), raw);
        assert.match(raw, /\*\*Objetivos:\*\*/);
        assert.match(raw, /\*\*Prerrequisitos/);
        assert.match(raw, /## Práctica de diagnóstico/);
        assert.match(raw, /### .*Soluci[oó]n|### .*soluci[oó]n/i);
    }
    const op = read(modulePath + '02. Operadores/index.html');
    // Comprueba cada fila contra el número de celdas de su cabecera.
    for (const table of op.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)) {
        const count = (table[1].match(/<th>/g) || []).length;
        for (const row of table[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)) {
            const cells = (row[1].match(/<td>/g) || []).length;
            if (cells) assert.equal(cells, count, row[1]);
        }
    }
    assert.match(op, /<td><code>\*\*=<\/code><\/td>/);
    assert.match(op, /<td><code>x \|\|= y<\/code><\/td>/);
    assert.doesNotMatch(op, /process\.env/);
});

test('M01: el ejemplo de la guía y el de la presentación rechazan ausencia, desbordamiento y texto', () => {
    const guide = fences(read(docs + 'VARIABLES.md')).find(b => b.includes('function calcularCuadrado'));
    const slide = blocks(read(modulePath + '01. Variables/index.html')).find(b => b.includes('function calcularCuadrado'));
    for (const source of [guide, slide]) {
        assert.ok(source);
        const {result} = execute(source, 'JSON.stringify(["8", "0", "", " ", "abc", "1e200", null, undefined, 7].map(calcularCuadrado))');
        const values = JSON.parse(result);
        assert.deepEqual(values.map(v => v.ok), [true, true, false, false, false, false, false, false, false]);
        assert.equal(values[0].resultado, 64);
        assert.equal(values[1].resultado, 0);
        assert.match(values[5].error, /rango/);
    }
});

test('M02: ejecuta el ejemplo de cortocircuito en contexto sin process y diagnóstico completo', () => {
    const guide = read(docs + 'OPERADORES.md');
    const example = fences(guide).find(b => b.includes('estaLogueado'));
    const slide = blocks(read(modulePath + '02. Operadores/index.html')).find(b => b.includes('estaLogueado'));
    for (const snippet of [example,slide]) {
        assert.ok(snippet);
        assert.deepEqual(execute(snippet).output, [['Acceso concedido'], ['Sin nombre']]);
    }
    const diagnostic = fences(guide).find(b => b.includes('Diagnóstico M02'));
    assert.deepEqual(execute(diagnostic).output, [[10,0],[true,false],[10,10],[true,false]]);
});

test('Lab04: código y solución literales respetan cero, ausencia y límites de descuento/cupón', () => {
    const html = read('JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html');
    const code = blocks(html).find(b => b.includes('function calcularTotal'));
    const solution = blocks(html).find(b => b.includes('function totalConCupon'));
    assert.ok(code && solution);
    const context = vm.createContext({console:{log(){}}});
    vm.runInContext(code + '\n' + solution, context);
    const run = expression => vm.runInContext(expression, context);
    assert.equal(run('calcularTotal("100", 0)'), 100);
    assert.equal(run('calcularTotal("200", null)'), 180);
    assert.equal(run('calcularTotal("0", 100)'), 0);
    for (const input of ['""','"  "','undefined','null','false','[]','"-5"','"abc"','"Infinity"']) {
        assert.throws(() => run('calcularTotal(' + input + ', 0)'), /Precio inválido/);
    }
    for (const discount of ['-1','101','"10"','NaN']) {
        assert.throws(() => run('calcularTotal("100", ' + discount + ')'), /Descuento fuera de rango/);
    }
    assert.equal(run('totalConCupon("100",0,true)'), 95);
    assert.equal(run('totalConCupon("3",0,true)'), 0);
    assert.equal(run('totalConCupon("100",0)'), 100);
    assert.throws(() => run('totalConCupon("100",0,"true")'), /Cupón inválido/);
});

test('M03 y M04: ejemplos de concatenación y aserción se ejecutan sin datos externos', () => {
    const cat = fences(read(docs + 'CONCATENACION.md')).find(b => b.includes('const resumen ='));
    assert.match(execute(cat).output[0][0], /Sofía.*87\.00/);
    const guide = read(docs + 'CONSOLE.LOG.md');
    const slide = read(modulePath + '12. Console.log/index.html');
    for (const snippet of [fences(guide).find(b => b.includes('console.assert(edad')), blocks(slide).find(b => b.includes('console.assert(edad'))]) {
        assert.ok(snippet);
        assert.equal(execute(snippet).output.at(-1)[0], 'La ejecución continúa');
        assert.equal(execute(snippet).output.length, 2);
    }
});
