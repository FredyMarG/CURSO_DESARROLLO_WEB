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


// M05–M08: ejecuta los ejemplos publicados y las soluciones, no solo su inventario.
test('M05–M08: cuatro guías corregidas y sincronizadas literalmente con el lector offline', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js') + '\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length, 70);
    for (const name of ['MODO ESTRICTO','CONDICIONALES','SWITCH','OPERADOR TERNARIO']) {
        const raw = read(docs + name + '.md');
        assert.equal(packaged[name + '.md'].replace(/\r\n/g,'\n'), raw);
        assert.match(raw, /\*\*Prerrequisitos/);
        assert.match(raw, /[Ll]aboratorio/);
        assert.match(raw, /[Ss]oluci[oó]n/);
    }
    assert.doesNotMatch(read(docs+'MODO ESTRICTO.md'), /instantánea inmutable|sandbox de eval/);
    assert.doesNotMatch(read(modulePath+'01. Modo Estricto/index.html'), /Motor Más Rápido|optimizar el código al máximo/);
});

test('M05: directiva en prólogo, argumentos independientes pero mutables y eval directo sin sandbox', () => {
    const guide = read(docs+'MODO ESTRICTO.md');
    const prologue = fences(guide).find(b => b.includes('"curso de JavaScript"'));
    const args = fences(guide).find(b => b.includes('function compararArgumentos'));
    assert.ok(prologue && args);
    assert.deepEqual(execute(prologue).output, [[1]]);
    assert.throws(() => execute(prologue, 'noDeclarada = 1;'), /not defined/);
    assert.deepEqual(execute(args).output, [[200,100],[200,300]]);
    // Contrasta aislamiento de declaraciones con modificación de un binding exterior.
    assert.equal(execute('"use strict"; let visible = 1; eval("var temporal = 2; visible = 3");', 'JSON.stringify([visible, typeof temporal])').result, '[3,"undefined"]');
});

test('M06: ejemplo de guardas completo y no admite monto NaN, infinito o texto', () => {
    const guide = fences(read(docs+'CONDICIONALES.md')).find(b => b.includes('function procesarPagoLimpio'));
    const slide = blocks(read(modulePath+'04. Condicionales/index.html')).find(b => b.includes('function procesarPagoLimpio'));
    for (const source of [guide, slide]) {
        assert.ok(source);
        assert.match(execute(source, 'procesarPagoLimpio({activo:true}, 20)').result, /20 procesado/);
        for (const value of ['NaN','Infinity','"20"','0','-1']) {
            assert.match(execute(source, 'procesarPagoLimpio({activo:true}, '+value+')').result, /número finito/);
        }
    }
    const age = fences(read(docs+'CONDICIONALES.md')).find(b => b.includes('const textoEdad = "18"'));
    for (const [value, expected] of [['17','Acceso denegado'],['18','Acceso permitido'],['19','Acceso permitido'],['','Edad inválida'],['18x','Edad inválida'],['18.5','Edad inválida']]) {
        assert.deepEqual(execute(age.replace('"18"', JSON.stringify(value))).output, [[expected]]);
    }
});

test('M07: las cinco soluciones publicadas se ejecutan y el trimestre rechaza tipos incorrectos', () => {
    const solution = read(docs+'SWITCH.md').split('### Solucionario independiente de los cinco ejercicios')[1];
    assert.ok(solution);
    const snippets = fences(solution);
    assert.equal(snippets.length, 5);
    const outputs = snippets.map(b => execute(b).output[0][0]);
    assert.deepEqual(outputs, ['Eliminar','Lectura','Precaución','Izquierda','T4']);
    for (const [value, expected] of [['1','T1'],['3','T1'],['4','T2'],['12','T4'],['13','Mes inválido'],['"12"','Mes inválido'],['2.5','Mes inválido']]) {
        assert.deepEqual(execute(snippets[4].replace('const mes = 12;', 'const mes = '+value+';')).output, [[expected]]);
    }
    const roles = fences(read(docs+'SWITCH.md')).find(b => b.includes('const rol = "constructor"'));
    assert.deepEqual(execute(roles).output, [['Acceso denegado']]);
    const html = read(modulePath+'07. Switch/index.html');
    assert.match(html, /<label for="swVal">/); assert.match(html, /<label for="swBreak">/);
    assert.match(html, /id="simStage" aria-live="polite"/);
});

test('M08: respuestas reales de paridad, acceso y envío coinciden con enunciados y límites', () => {
    const guide = fences(read(docs+'OPERADOR TERNARIO.md'));
    const parity = guide.find(b => b.includes('const resultado = numero % 2'));
    const role = guide.find(b => b.includes('const acceso = rol === "admin" ? true : false'));
    const shipping = guide.find(b => b.includes('const obtenerMensajeEnvio ='));
    assert.ok(parity && role && shipping);
    for (const [n, result] of [[0,'Par'],[2,'Par'],[-3,'Impar']]) assert.deepEqual(execute(parity.replace('numero = 7','numero = '+n)).output, [[result]]);
    assert.deepEqual(execute(role).output, [[true]]);
    assert.deepEqual(execute(role.replace('rol = "admin"','rol = "lector"')).output, [[false]]);
    assert.deepEqual(execute(shipping).output, [['Costo de envío: $5'],['Envío Gratis'],['Envío Gratis']]);
    const slide = blocks(read(modulePath+'02. Operador Ternario/index.html')).find(b => b.includes('const obtenerMensajeEnvio ='));
    assert.equal(execute(slide,'obtenerMensajeEnvio(50, false)').result,'Envío Gratis');
    assert.equal(execute(slide,'obtenerMensajeEnvio(49, false)').result,'Costo de envío: $5');
});

test('Fiesta: datos completos, horario inclusivo/exclusivo, pase único y solución idéntica', () => {
    const base = 'JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/';
    const source = read(base+'main.js');
    const solution = blocks(read(base+'index.html')).find(b => b.includes('function evaluarEntradaFiesta'));
    assert.equal(solution.trim(), source.trim());
    const module = {exports:{}};
    vm.runInNewContext(source, {module});
    const {evaluarEntradaFiesta: evalEntry, parseNumeroFiesta: parse} = module.exports;
    assert.equal(parse(' 2.5 '),2.5);
    for (const x of ['',' ','18abc','2.5h',null,'0x12','Infinity']) assert.ok(Number.isNaN(parse(x)));
    assert.equal(evalEntry(17,2,false).permitido,false);
    assert.equal(evalEntry(18.5,2,false).permitido,false);
    assert.equal(evalEntry(18,0.49,false).permitido,false);
    assert.equal(evalEntry(18,0.5,false).horaTexto,'Son las 00:30');
    assert.equal(evalEntry(18,0.5,false).gratis,false);
    const first=evalEntry(18,2,false);
    assert.equal(first.gratis,true); assert.equal(first.nuevoFree,true);
    const second=evalEntry(19,2.5,first.nuevoFree);
    assert.equal(second.horaTexto,'Son las 02:30'); assert.equal(second.gratis,false);
    assert.equal(evalEntry(18,7,false).permitido,false);
    assert.equal(evalEntry(18,24,false).permitido,false);
    assert.equal(evalEntry(18,NaN,false).nuevoFree,false);
});

test('Lab02: solución literal autónoma acepta notas válidas y rechaza conjunto inválido completo', () => {
    const html=read('JAVASCRIPT/Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html');
    const solution=blocks(html).find(b=>b.includes('function resumirNotas'));
    assert.ok(solution);
    const valid=execute(solution,'JSON.stringify(resumirNotas([4,2,5,3]))');
    assert.deepEqual(JSON.parse(valid.result),{ok:true,aprobadas:[4,5,3],promedio:4});
    assert.deepEqual(JSON.parse(execute(solution,'JSON.stringify(resumirNotas([]))').result),{ok:true,aprobadas:[],promedio:0});
    for(const x of ['[3, "4"]','[6]','[-1]','[NaN]','null']) assert.equal(JSON.parse(execute(solution,'JSON.stringify(resumirNotas('+x+'))').result).ok,false);
});
