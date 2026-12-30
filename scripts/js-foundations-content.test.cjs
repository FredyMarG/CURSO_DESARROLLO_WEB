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

test('M09–M12: cinco guías y sus copias del lector offline son iguales, con práctica y solución', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js') + '\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length, 70);
    for (const name of ['ARRAYS','ARRAYS_METHODS','BUCLES','FOR','FUNCIONES']) {
        const raw = read(docs + name + '.md');
        assert.equal(packaged[name + '.md'].replace(/\r\n/g, '\n'), raw);
        assert.match(raw, /\*\*Objetivos:\*\*/);
        assert.match(raw, /\*\*Prerrequisitos:\*\*/);
        assert.match(raw, /## Laboratorio paso a paso/);
        assert.match(raw, /### Solución razonada/);
    }
});

test('M09: las soluciones publicadas distinguen mutación, copia superficial y vacíos', () => {
    const guide = fences(read(docs+'ARRAYS.md')).find(b => b.includes('const cesta ='));
    assert.deepEqual(execute(guide).output, [[4],['uva'],['pan','pera'],[[1,2,10],[10,2,1]],['Luz']]);
    const methods = fences(read(docs+'ARRAYS_METHODS.md')).find(b => b.includes('const seleccionados'));
    assert.deepEqual(execute(methods).output, [[[180,270]],[450],[0],[false,true]]);
    const html = read(modulePath+'05. Arrays/index.html');
    assert.match(html, /no la lista de eliminados/);
    assert.doesNotMatch(html, /\+10% desc/);
});

test('M10: ejecuta las tres soluciones con salida exacta y comprueba la distinción del rendimiento', () => {
    const solution = fences(read(docs+'BUCLES.md')).find(b => b.includes('const numero of [1, 4, 6]'));
    assert.deepEqual(execute(solution).output, [[3],[2],[1],[2],[4],[6],[1],[4]]);
    for (const file of ['06. Bucles','07. For']) {
        assert.doesNotMatch(read(modulePath+file+'/index.html'), /son los más rápidos en motores/);
    }
});

test('M11: ambos ejemplos publicados se pueden ejecutar de manera independiente y la presentación explica recorrido inverso', () => {
    const guide = fences(read(docs+'FOR.md'));
    assert.deepEqual(execute(guide[0]).output, [['Índice 0: 3'],['Índice 1: 4'],['Índice 2: 5']]);
    assert.deepEqual(execute(guide[1]).output, [['Suma total:',12]]);
    const inverse = blocks(read(modulePath+'07. For/index.html')).find(b => b.includes('let i = notas.length - 1'));
    assert.deepEqual(execute(inverse).output, [[5],[4],[3]]);
    const solution = guide.find(b => b.includes('let total = 0'));
    assert.deepEqual(execute(solution).output, [[5],[4],[3],[12]]);
});

test('M12: división publicada tiene el mismo contrato de finitud en apunte y presentación; closure independiente', () => {
    const guide = fences(read(docs+'FUNCIONES.md')).find(b => b.includes('function dividir(a, b)'));
    const slide = blocks(read(modulePath+'08. Funciones/index.html')).find(b => b.includes('function dividir(a, b)'));
    for (const source of [guide,slide]) {
        const output = execute(source, 'console.log(dividir(8,2), dividir(0,2), dividir(8,0), dividir(NaN,2), dividir(Infinity,2), dividir(1e308,1e-308));').output;
        assert.deepEqual(output, [[4,0,null,null,null,null]]);
        assert.equal(execute(source, 'dividir(1,0)').result, null);
    }
    const solution = fences(read(docs+'FUNCIONES.md')).find(b => b.includes('crearContadorConsultable'));
    assert.deepEqual(execute(solution).output, [[4],[null],[9],[11,11,0]]); // JSON normaliza undefined de consola a null.
    assert.equal(execute(solution, 'imprime()').result, undefined);
});

test('Asistencia: solución íntegra coincide con script y la regla rechaza cantidades inválidas sin inventar faltas', () => {
    const base = 'JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/';
    const source = read(base+'main.js');
    const solution = blocks(read(base+'index.html')).find(b => b.includes('function evaluarAsistencia'));
    assert.equal(solution.trim(), source.trim());
    const { evaluarAsistencia } = require(path.join(root,base,'main.js'));
    for (const [count, absences, failed] of [[30,0,false],[28,2,false],[27,3,false],[26,4,true],[0,30,true]]) {
        const r = evaluarAsistencia(count);
        assert.equal(r.ausencias, absences);
        assert.equal(r.reprobado, failed);
    }
    for (const count of [-1,31,2.5,NaN,Infinity,'27']) assert.throws(()=>evaluarAsistencia(count),RangeError);
    for (const total of [0,-1,2.5,Infinity]) assert.throws(()=>evaluarAsistencia(0,total),RangeError);
    assert.equal(evaluarAsistencia(9,10).reprobado,false);
    assert.equal(evaluarAsistencia(8,10).reprobado,true);
});

test('Calculadora: código de solución íntegro y cálculo independiente, operación inválida, cero y desbordamiento', () => {
    const base = 'JAVASCRIPT/Ejercicios/Fundamentos/04 Calculadora Básica/';
    const source = read(base+'main.js');
    const solution = blocks(read(base+'index.html')).find(b => b.includes('function calcularOperacion'));
    assert.equal(solution.trim(), source.trim());
    const { calcularOperacion } = require(path.join(root,base,'main.js'));
    for (const [op,a,b,expected] of [['1',12,8,'20'],['2',12,8,'4'],['3',3,4,'12'],['4',10,2,'5'],['1',0,8,'8']]) {
        const result = calcularOperacion(op,a,b);
        assert.equal(result.esError,false);
        assert.ok(result.texto.endsWith(' '+expected));
    }
    for (const [op,a,b] of [['4',10,0],['5',2,2],['3',1e308,1e308],['1',Infinity,1],['1','2',3]]) {
        assert.equal(calcularOperacion(op,a,b).esError,true);
    }
});

test('M11 Ordenar Tareas: catorce días, cuatro cupos, límite diario y solucionarios coincidentes', () => {
    const base='JAVASCRIPT/Ejercicios/Fundamentos/11 Ordenar Tareas/';
    const source=read(base+'main.js');
    const html=read(base+'index.html');
    const solution=blocks(html).find(b=>b.includes('function crearPlan'));
    assert.equal(solution.trim(),source.trim());
    const simple=blocks(html).find(b=>b.includes('let totalEstudio'));
    const expected=execute(simple).output;
    assert.equal(expected.length,15);
    assert.deepEqual(expected.at(-1),[24,24,56,8]);
    const plan=JSON.parse(JSON.stringify(execute(source.split('const tareas =')[0],'crearPlan()').result));
    assert.equal(plan.length,14);
    for(const [i,day] of plan.entries()){
        const hours=Object.values(day);
        assert.ok(hours.every(h=>h>=0 && h<=4));
        assert.equal(hours.reduce((a,b)=>a+b,0),8);
        assert.deepEqual(expected[i],[i+1,...hours]);
    }
});


test('M13–M16: seis guías alineadas con la copia offline y laboratorio razonado', () => {
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['FUNCIONES FLECHA','CADENAS','METODOS DE CADENA','MATH','POO','OBJETOS Y DESESTRUCTURACION']){
        const raw=read(docs+name+'.md');
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),raw);
        assert.match(raw,/\*\*Objetivos:\*\*/);
        assert.match(raw,/\*\*Prerrequisitos:\*\*/);
        assert.match(raw,/## Laboratorio paso a paso/);
        assert.match(raw,/soluci[oó]n/i);
    }
});

test('M13: preset literal de objetos ejecutable, soluciones de cierre y this verificables', () => {
    const app=read(modulePath+'03. Funciones Flecha/app.js');
    const presets=vm.runInNewContext(app.split('// --- CONTROLADOR PRINCIPAL')[0]+'\nCodePresets;');
    const obj=execute(presets['preset-arrow-2']).output;
    assert.equal(obj[0][1],null); // JSON normaliza undefined.
    assert.equal(obj[1][1].id,101);
    assert.equal(obj[1][1].nombre,'Fredy');
    const guide=fences(read(docs+'FUNCIONES FLECHA.md'));
    const cart=guide.find(x=>x.includes('const otro = crearCarrito()'));
    assert.deepEqual(execute(cart).output,[[true],[true],[false],[20,0]]);
    const context=guide.find(x=>x.includes('function crearServicio()'));
    assert.deepEqual(execute(context).output,[[['original','/api']],['TypeError']]);
    assert.deepEqual(execute(presets['preset-ex-arrow3']).output,execute(context).output);
    const strict=guide.find(x=>x.includes('function fabrica()'));
    assert.deepEqual(execute(strict).output,[[true],[true]]);
    const recursive=guide.find(x=>x.includes('factorial(-1)'));
    assert.equal(execute(recursive,'factorial(0)').result,1);
    for(const n of [-1,2.5,19])assert.equal(execute(recursive,'factorial('+n+')').result,null);
});

test('M14: cadenas, Unicode y limpieza con ejemplos reales del apunte', () => {
    const guide=fences(read(docs+'CADENAS.md'));
    const normalize=guide.find(x=>x.includes('function normalizarBusqueda'));
    assert.equal(execute(normalize,'normalizarBusqueda("  Ana ")').result,'ana');
    assert.equal(execute(normalize,'normalizarBusqueda(null)').result,'');
    const solution=fences(read(docs+'METODOS DE CADENA.md')).find(x=>x.includes('const codigo = "JS-2025-PRO"'));
    const logs=execute(solution).output;
    assert.deepEqual(logs.slice(0,3),[['PRO'],[true,7],[2,1]]);
});

test('M15: Math entero inclusivo, cero, extremos y contrato de rango', () => {
    const guide=fences(read(docs+'MATH.md')).find(x=>x.includes('function aleatorioEntre'));
    const slide=blocks(read(modulePath+'11. Math/index.html')).find(x=>x.includes('function aleatorioEntre'));
    const src=read(modulePath+'11. Math/math.js');
    const shim=src.slice(src.indexOf('function aleatorioEntre'),src.indexOf('document.getElementById("btn-random")'));
    for(const code of [guide,slide,shim]){
        assert.equal(execute(code,'aleatorioEntre(0,0)').result,0);
        for(const args of ['2,1','1.5,2','NaN,0','-Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER']) assert.equal(execute(code,'aleatorioEntre('+args+')').result,null);
        for(let i=0;i<100;i++){
            const x=execute(shim,'aleatorioEntre(-3,3)').result;
            assert.ok(Number.isInteger(x)&&x>=-3&&x<=3);
        }
    }
});

test('M16: saldo privado finito, instancias independientes y sin mutar ante errores', () => {
    const source=read(modulePath+'09. POO/poo.js');
    const cls=source.slice(source.indexOf('class CuentaBancaria'),source.indexOf('// Prepara cuenta'));
    const check=execute(cls,`const a=new CuentaBancaria(), b=new CuentaBancaria();
    a.depositar(50); a.retirar(20);
    for(const x of [Infinity, NaN, -1, 0, "5", 999]) { try{a.retirar(x)}catch{console.log(a.saldo)} }
    for(const x of [Infinity, NaN, -1, 0, "5"]) { try{a.depositar(x)}catch{console.log(a.saldo)} }
    console.log(a.saldo,b.saldo);
    a.depositar(Number.MAX_VALUE); try{a.depositar(Number.MAX_VALUE)}catch{console.log(Number.isFinite(a.saldo))}
    `).output;
    assert.deepEqual(check.slice(0,11),Array(11).fill([130]));
    assert.deepEqual(check.slice(11),[[130,100],[true]]);
    const guide=fences(read(docs+'OBJETOS Y DESESTRUCTURACION.md')).find(x=>x.includes('const pedido = { detalle: { cantidad: 2 }, descuento: null }'));
    assert.deepEqual(execute(guide).output[0],[2,4,null]);
});

test('M16 actividades: tres soluciones literales coinciden y estados de teléfono y app son reproducibles', () => {
    for(const name of ['05 Celular Nuevo','06 Apps Celular Nuevo','08 Materias y Profesores']){
        const base='JAVASCRIPT/Ejercicios/Fundamentos/'+name+'/';
        const source=read(base+'main.js');
        assert.equal(blocks(read(base+'index.html'))[0].trim(),source.trim());
        if(name.startsWith('05')){
            const cls=source.slice(source.indexOf('class Celular'),source.indexOf('const celular ='));
            assert.deepEqual(execute(cls,`const c=new Celular("rojo","150g","5'","HD","1GB","720 × 1280"); console.log(c.tomarFoto()); console.log(c.presionarBotonEncendido(),c.reiniciar(),c.tomarFoto(),c.grabarVideo(),c.presionarBotonEncendido(),c.encendido);`).output,[['El celular está apagado'],['Celular Encendido','Reiniciando el Celular','Foto tomada en una resolución de HD','Grabando video en HD','Celular Apagado',false]]);
        }else if(name.startsWith('06')){
            const cls=source.slice(source.indexOf('class App'),source.indexOf('/**\n * Crea varias instancias'));
            assert.deepEqual(execute(cls,`const app=new App("1","5","1MB");console.log(app.abrir(),app.instalar(),app.instalar(),app.abrir(),app.desinstalar(),app.instalada,app.iniciada);`).output,[['Instala la app primero.','App Instalada Correctamente','La app ya está instalada.','App Iniciada','App Desinstalada Correctamente',false,false]]);
        }else{
            assert.match(source,/Object\.hasOwn\(materias, materia\)/);
        }
    }
});


test('M13: el marco serializa programas con delimitadores de marcado y captura salida sin insertarla en HTML', () => {
    const source=read(modulePath+'03. Funciones Flecha/app.js');
    const setup=source.slice(source.indexOf('const encodedCode ='),source.indexOf('document.body.append(frame);'));
    const codeToRun='console.log("</script><b>literal</b>"); throw new Error("prueba")';
    const frame={};
    vm.runInNewContext(setup,{codeToRun,frame});
    assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
    assert.doesNotMatch(frame.srcdoc,/<b>literal<\/b>/);
    const script=frame.srcdoc.match(/<script>([\s\S]*)<\/script>/)[1];
    const messages=[];
    vm.runInNewContext(script,{parent:{postMessage(data){messages.push(data)}},console:{},addEventListener(){}});
    assert.deepEqual(messages.map(x=>[x.type,x.text]),[['info','</script><b>literal</b>'],['error','Error: prueba'],['done','error']]);
});


test('M17–M18: siete guías y copias offline con nivel, objetivos, requisitos y solución', () => {
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['PESTAÑA CONSOLA','PESTAÑA ELEMENTS','PESTAÑA APPLICATION','PESTAÑA NETWORK','PESTAÑA SOURCES','PESTAÑA TIMELINE','DOM']){
        const raw=read(docs+name+'.md');
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),raw);
        assert.match(raw,/\*\*Prerrequisitos:\*\*/);
        assert.match(raw,/\*\*Objetivos:\*\*/);
        assert.match(raw,/## Laboratorio paso a paso/);
        assert.match(raw,/### Solución razonada/);
    }
});

test('M17: almacenamiento real acotado al prefijo, incluso claves constructor y __proto__', () => {
    const base=modulePath+'20. Pestañas DevTools/Application/';
    const source=read(base+'application.js');
    const storage = initial => {
        const data=new Map(Object.entries(initial));
        return {get length(){return data.size},key:i=>[...data.keys()][i]??null,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),clear:()=>{throw Error('No limpiar el origen')}};
    };
    const local=storage({js_progress:'preservar','academy_devtools_demo:constructor':'a','academy_devtools_demo:__proto__':'b'});
    const session=storage({otra:'preservar','academy_devtools_demo:tema':'oscuro'});
    const elements=new Map();
    const document={getElementById(id){if(!elements.has(id))elements.set(id,{value:'',textContent:'',addEventListener(_,cb){this.click=cb},focus(){this.focused=true}});return elements.get(id)}};
    vm.runInNewContext(source,{document,localStorage:local,sessionStorage:session});
    assert.match(elements.get('storageView').textContent,/"__proto__": "b"/);
    assert.doesNotMatch(elements.get('storageView').textContent,/js_progress|otra/);
    elements.get('keyInput').value='js_progress';elements.get('valInput').value='<b>literal</b>';
    elements.get('btnSaveLocal').click();
    assert.equal(local.getItem('js_progress'),'preservar');
    assert.equal(local.getItem('academy_devtools_demo:js_progress'),'<b>literal</b>');
    elements.get('keyInput').value=' ';elements.get('btnSaveSession').click();
    assert.match(elements.get('storageStatus').textContent,/clave no vacía/);
    elements.get('btnClearStorage').click();
    assert.equal(local.length,1);assert.equal(session.length,1);
    assert.equal(local.getItem('js_progress'),'preservar');assert.equal(session.getItem('otra'),'preservar');
    for(const html of ['Application/index.html','Consola/consola.html','Elements/elements.html','Networks/networks.html','Resources/resources.html','Timeline-Performance/timeline.html']){
        assert.match(read(modulePath+'20. Pestañas DevTools/'+html),/<iframe id="labPreview"[^>]*sandbox="allow-scripts"/);
    }
});

test('M17 Application: los ejemplos literales de la guía preservan las claves ajenas', () => {
    const raw = read(docs + 'PESTAÑA APPLICATION.md');
    const packed = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js') + '\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(packed['PESTAÑA APPLICATION.md'].replace(/\r\n/g, '\n'), raw);
    // El modelo Storage detecta escrituras o borrados fuera de la práctica; no representa cuotas ni ciclo de vida real.
    const prefix = 'academy_devtools_demo:';
    const aliases = {theme:'tema ajeno', usuario:'usuario ajeno', modo:'preferencia ajena', test:'otra prueba', temp:'otra sesión', js_progress:'progreso'};
    const local = new Map(Object.entries(aliases)), session = new Map(Object.entries(aliases));
    const operations = [];
    const storage = (map, scope) => ({
        setItem(key, value) {
            assert.ok(key.startsWith(prefix), 'escritura no acotada: ' + key);
            map.set(key, String(value)); operations.push([scope, 'set', key]);
        },
        getItem(key) {
            assert.ok(key.startsWith(prefix), 'lectura no acotada: ' + key);
            return map.get(key) ?? null;
        },
        removeItem(key) {
            assert.ok(key.startsWith(prefix), 'borrado no acotado: ' + key);
            map.delete(key); operations.push([scope, 'remove', key]);
        },
        clear() { assert.fail('limpieza global no permitida'); }
    });
    const logs = [];
    const context = vm.createContext({localStorage:storage(local,'local'), sessionStorage:storage(session,'session'), console:{log:value=>logs.push(value)}});
    const examples = fences(raw);
    assert.equal(examples.length, 6);
    for (const example of examples) vm.runInContext(example, context);
    assert.deepEqual(Object.fromEntries(local), {...aliases,
        [prefix+'theme']:'dark', [prefix+'usuario']:'Estudiante', [prefix+'modo']:'dark', [prefix+'test']:'123'});
    assert.deepEqual(Object.fromEntries(session), aliases);
    assert.deepEqual(operations, [
        ['local','set',prefix+'theme'], ['local','set',prefix+'usuario'], ['session','set',prefix+'temp'],
        ['local','set',prefix+'modo'], ['session','remove',prefix+'temp'], ['local','set',prefix+'test']
    ]);
    assert.deepEqual(logs,['123']);
    assert.match(raw, /Chromium 119/);
    assert.match(raw, /Chrome 124/);
    assert.match(raw, /autorización real debe verificarse en el servidor/);
    assert.doesNotMatch(raw, /Entra a cualquier página|Borra Session Storage|Borrar Cache Storage/);
    const html = read(modulePath + '20. Pestañas DevTools/Application/index.html');
    assert.doesNotMatch(html, /\sstyle="/);
    assert.equal((html.match(/class="academy-leading-165"/g)||[]).length, 4);
    assert.match(html, /No guardes credenciales ni tokens en Web Storage/);
    assert.match(html, /sandbox="allow-scripts"/);
});

test('M19–M22: cuatro guías exactas en el lector offline, sin secciones de eventos vacías', () => {
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['EVENTOS','PROTOTIPOS','OBJETO DATE','TRY-CATCH']){
        const raw=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/'+name+'.md');
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),raw);
        assert.match(raw,/\*\*Prerrequisitos:\*\*/);
        assert.match(raw,/\*\*Objetivos:\*\*/);
        assert.match(raw,/## Laboratorio paso a paso/);
        assert.match(raw,/### Solución razonada/);
    }
    const eventos=packaged['EVENTOS.md'];
    const section=eventos.slice(eventos.indexOf('# 10. EVENTOS DE TECLADO'),eventos.indexOf('# 24. DELEGACIÓN'));
    for(const sectionBody of section.split(/^## /m).slice(1)){
        const text=sectionBody.split('\n').slice(1).join('\n').split(/^#/m)[0].trim();
        assert.ok(text.length>35,sectionBody.split('\n')[0]);
    }
    for(const dir of ['Event Flow','Eventos de Interfaz','Eventos de Mouse','Eventos de Teclado','Handlers']){
        const p='JAVASCRIPT/Intermedio/06. Eventos/'+dir+'/index.html';
        assert.match(read(p),/<iframe id="labPreview"[^>]*sandbox="allow-scripts"/);
    }
});

test('M20: verifica el bloque literal de sombreado, identidad, null y sustitución del prototipo', () => {
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/PROTOTIPOS.md');
    const code=fences(guide).find(x=>x.includes('const diccionario = Object.create(null)'));
    assert.ok(code);
    const logs=execute(code).output;
    assert.deepEqual(logs,[[true,false,true],[true,null,2],[2,true],[3,3],[null,true,false],[true,true]]);
    const source=read('JAVASCRIPT/Intermedio/04. Prototipos/main.js');
    assert.match(source,/Object\.setPrototypeOf\(arr, objeto\)/);
    assert.deepEqual(execute(source,'console.log(Array.isArray(arr),typeof arr.map,typeof arr.hablar)').output.slice(-1),[[true,'undefined','function']]);
    assert.doesNotMatch(read('JAVASCRIPT/Intermedio/04. Prototipos/app.js'),/memoryKbs|count \* 280/);
});

test('M21: fecha civil real, bisiestos, normalización, formato y equivalencia UTC', () => {
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO DATE.md');
    const code=fences(guide).find(x=>x.includes('function formatearFechaCivil'));
    assert.ok(code);
    assert.deepEqual(execute(code).output,[['09/02/2024'],['29/02/2024'],[null],[null],[true],[0,true]]);
    assert.equal(execute(code,'formatearFechaCivil(2025,13,1)').result,null);
    const preset=read('JAVASCRIPT/Intermedio/06. Objeto Date/app.js');
    const src=preset.slice(preset.indexOf('const CodePresets ='),preset.indexOf('class AppController'));
    const codePreset=vm.runInNewContext(src+'\nCodePresets["preset-ex-date1"];');
    assert.match(codePreset,/padStart\(2, "0"\)/);
    assert.deepEqual(execute(codePreset.replace('new Date()','new Date(2024,1,9)')).output,[['Fecha actual (DD/MM/YYYY):','09/02/2024']]);
});

test('M20 y M21: código serializado en marco opaco, conserva salida literal incluso si falla', () => {
    for(const dir of ['04. Prototipos','06. Objeto Date']){
        const source=read('JAVASCRIPT/Intermedio/'+dir+'/app.js');
        const setup=source.slice(source.indexOf('const encodedCode ='),source.indexOf('document.body.append(frame);'));
        const frame={};const codeToRun='console.log("</script><b>literal</b>"); throw new Error("prueba")';
        vm.runInNewContext(setup,{frame,codeToRun});
        assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
        assert.doesNotMatch(frame.srcdoc,/<b>literal<\/b>/);
        const messages=[];
        vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*)<\/script>/)[1],{parent:{postMessage(data){messages.push(data)}},console:{},addEventListener(){}});
        assert.deepEqual(messages.map(x=>[x.type,x.text]),[['info','</script><b>literal</b>'],['error','Error: prueba'],['done','error']]);
        assert.match(source,/setAttribute\("sandbox", "allow-scripts"\)/);
        assert.match(source,/event.source !== frame.contentWindow/);
    }
});

test('M22: solución de excepciones, saldo sin mutación, causa y cierre; promedio y casos de frontera', () => {
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/TRY-CATCH.md');
    const solution=fences(guide).find(x=>x.includes('let saldo = 100;')&&x.includes('let cargando'));
    assert.deepEqual(execute(solution).output,[[18],['RangeError'],['TypeError'],['TypeError'],['ReferenceError','string'],['RangeError',100],[60],['No se pudo leer la respuesta ficticia','SyntaxError'],[false]]);
    const src=read('JAVASCRIPT/Intermedio/08. Try-Catch/main.js');
    const cls=src.slice(src.indexOf('class ValidationError'),src.indexOf('const jsonInput'));
    const fn=src.slice(src.indexOf('function validarEdad'),src.indexOf('document.getElementById("btnBreakJson")'));
    assert.deepEqual(execute(cls+fn,'for(const raw of ["18","17","", "0", "18.5","Infinity","NaN"]){try{console.log(validarEdad(raw))}catch(e){console.log(e.name)}}').output,[[18],['ValidationError'],['TypeError'],['ValidationError'],['TypeError'],['TypeError'],['TypeError']]);
    const base='JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/';
    const ex=read(base+'main.js'), calculation=ex.slice(ex.indexOf('function calcularPromedio'),ex.indexOf('const notaForm'));
    assert.equal(blocks(read(base+'index.html'))[0].trim(),ex.trim());
    assert.deepEqual(execute(calculation,'for(const raw of ["7","0","4.5","","-1","11","Infinity"]){try{console.log(calcularPromedio(8,9,raw).promedio)}catch(e){console.log(e.name)}}').output,[[8],[17/3],[21.5/3],['RangeError'],['RangeError'],['RangeError'],['RangeError']]);
});

test('M19: solucionario literal de delegación, identidad de tarea y retorno de foco', () => {
    const source=read('JAVASCRIPT/Ejercicios/Intermedio/09 Delegacion de Eventos y Closest/index.html');
    const script=source.match(/<script>\s*(\/\* Demostración[\s\S]*?)<\/script>/)[1].trim();
    const solution=blocks(source).find(b=>b.includes('Demostración de delegación'));
    assert.equal(solution.trim(),script);
    assert.match(script,/row.contains\(document.activeElement\)/);
    assert.match(script,/board.contains\(btn\)/);
});

test('M23–M27: cinco guías completas y copias offline idénticas', () => {
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['EXPRESIONES REGULARES','WINDOW','LOCATION','SCREEN Y SCROLL','OBJETO SCREEN']){
        const source=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/'+name+'.md');
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),source);
        for(const part of ['Prerrequisitos','Objetivos verificables','Laboratorio','Ayudas progresivas','Solución razonada','Referencias:']) assert.ok(source.includes(part),name+' '+part);
    }
});
test('M23: ejecuta ejemplos de anclas, Unicode y lastIndex y las tres soluciones', () => {
    const source=fences(read('JAVASCRIPT/Documentacion/apuntes/Intermedio/EXPRESIONES REGULARES.md'));
    assert.deepEqual(execute(source.find(x=>x.includes('re.lastIndex'))).output,[[false],[true],[false],[true],[true,2],[true,5],[false,0]]);
    const result=execute(source.find(x=>x.includes('const postal ='))).output;
    assert.deepEqual(result,[[true,false,false],[{user:'ana',dom:'curso.dev'},null],['curso-js','']]);
    const html=read('JAVASCRIPT/Intermedio/14. Expresiones Regulares/index.html');
    assert.match(html,/for="rxSimText"/);assert.match(html,/sandbox="allow-scripts"/);
});
test('M24: solución distingue cancelar, vacío, inválido y cero; restablece valor del modal', () => {
    const f=fences(read('JAVASCRIPT/Documentacion/apuntes/Intermedio/WINDOW.md')).find(x=>x.includes('function leerCantidad'));
    assert.deepEqual(execute(f).output,[[['cancelado','vacío','inválido',0,12]]]);
    const script=read('JAVASCRIPT/Intermedio/01. Window/Window.js');
    assert.match(script,/returnValue = ""/);assert.match(script,/addEventListener\("cancel"/);
    assert.match(script,/if \(!ventanaHija\)/);assert.doesNotMatch(script,/\.innerHTML\s*=/);
});
test('M25: URL real, host/hostname, repetidos, vacío, fragmento y ausencia de navegación', () => {
    const blocks=fences(read('JAVASCRIPT/Documentacion/apuntes/Intermedio/LOCATION.md'));
    const code=blocks.find(x=>x.includes('function inspeccionarURL'));
    const out=[];
    vm.runInNewContext(code,{URL,console:{log:v=>out.push(v)}});
    assert.deepEqual(JSON.parse(JSON.stringify(out)),[
        {protocol:'https:',host:'curso.dev:8080',pathname:'/',search:'?q=uno&q=dos',hash:'#final',params:[['q','uno'],['q','dos']]},
        {protocol:'file:',host:'',pathname:'/curso/index.html',search:'',hash:'',params:[]},null
    ]);
    const u=new URL('https://curso.dev/?q=1&q=2&promo=old&promo=old2&x=#final');
    u.searchParams.set('promo','2026');
    assert.deepEqual([...u.searchParams],[['q','1'],['q','2'],['promo','2026'],['x','']]);
    assert.equal(u.hash,'#final');
    assert.doesNotMatch(read('JAVASCRIPT/Intermedio/03. Location/index.html'),/st\.innerHTML|stage\.innerHTML/);
});
test('M26: umbral de observador y reducción de movimiento, sin dependencia de la ampliación', () => {
    const script=read('JAVASCRIPT/Intermedio/04. Screen y Scroll/Screen y Scroll.js');
    let callback,options,scroll,visible;
    const nodes=new Map(),node=()=>({textContent:'',className:'',append(){},appendChild(){},events:{},addEventListener(k,fn){this.events[k]=fn;},scrollIntoView(v){scroll=v;},classList:{toggle:(k,v)=>visible=v}});
    const document={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id);},createElement:node};
    const window={innerWidth:375,innerHeight:667,scrollX:0,scrollY:0,addEventListener(){},matchMedia:()=>({matches:true}),scrollTo:v=>scroll=v};
    const screen={width:1920,height:1080,availWidth:1920,availHeight:1040,colorDepth:24};
    vm.runInNewContext(script,{document,window,screen,IntersectionObserver:function(cb,o){callback=cb;options=o;this.observe=()=>{};}});
    assert.equal(options.threshold,0.4);assert.equal(options.root,nodes.get('scrollContainer'));
    callback([{isIntersecting:true,intersectionRatio:0.1}]);assert.equal(visible,false);
    callback([{isIntersecting:true,intersectionRatio:0.4}]);assert.equal(visible,true);
    nodes.get('btnScrollBottom').events.click();assert.equal(scroll.behavior,'instant');
    vm.runInNewContext(script,{document,window,screen});
    assert.match(nodes.get('observerStatus').textContent,/no disponible/);
});
test('M27: datos simulados identificados y producto con DPR no se presenta como hardware', () => {
    const source=fences(read('JAVASCRIPT/Documentacion/apuntes/Intermedio/OBJETO SCREEN.md')).find(x=>x.includes('function resumen('));
    assert.deepEqual(execute(source).output,[[{pantallaCSS:[1920,1080],viewportCSS:[375,667],disponibleCSS:[1920,1040],diferenciasCSS:[0,40],productoOrientativo:[2400,1350],orientacion:'no disponible'}]]);
    const cli=require('node:child_process').execFileSync(process.execPath,[path.join(root,'JAVASCRIPT/Intermedio/07. Objeto Screen/main.js')],{encoding:'utf8'});
    assert.match(cli,/datos simulados en Node/);assert.match(cli,/no prueba hardware/);
});
test('M25/M27: solución literal de ejercicios y propiedades sin afirmar hardware físico', () => {
    for(const name of ['01 Comprar Computador','02 Mostrar Datos Web']){
        const base='JAVASCRIPT/Ejercicios/Intermedio/'+name+'/';
        assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
    }
    const code=read('JAVASCRIPT/Ejercicios/Intermedio/02 Mostrar Datos Web/main.js');
    for(const token of ['location.host','location.search','location.hash','innerWidth','screen.width','scrollY','textContent']) assert.ok(code.includes(token));
});

test('M28–M32: guías, prerrequisitos, soluciones, referencias y lector offline real', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for (const name of ['OBJETO NAVIGATOR','OBJETOS BARPROP','RESIZE Y MOVE','TEMPORIZADORES','CALLBACKS']) {
        const source = read('JAVASCRIPT/Documentacion/apuntes/Intermedio/'+name+'.md');
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),source);
        for (const part of ['Prerrequisitos','Objetivos verificables','Laboratorio','Ayudas progresivas','Evaluación','Referencias:']) assert.ok(source.includes(part),name+' '+part);
        assert.ok(render(source).html.length>1000);
    }
});
test('M28–M32: soluciones publicadas ejecutan estados, dimensiones, plazos y callbacks',()=>{
    const from = (name,token) => fences(read('JAVASCRIPT/Documentacion/apuntes/Intermedio/'+name+'.md')).find(s=>s.includes(token));
    assert.deepEqual(execute(from('OBJETO NAVIGATOR','function booleanoReportado')).output,[[['true','false','N/D']]]);
    assert.deepEqual(execute(from('OBJETOS BARPROP','function resumenBarra')).output,[[{indicador:false,ancho:375}],[{indicador:null,ancho:800}]]);
    const s=from('RESIZE Y MOVE','function llegoAlFinal');
    const out=[],listeners={};
    const win={innerWidth:375,innerHeight:667,addEventListener:(k,fn)=>listeners[k]=fn};
    const doc={getElementById:()=>({addEventListener(){}})};
    vm.runInNewContext(s+'\nconsole.log(llegoAlFinal({scrollHeight:1000,clientHeight:500,scrollTop:498}),llegoAlFinal({scrollHeight:1000,clientHeight:500,scrollTop:499}));',{document:doc,window:win,console:{log:(...v)=>out.push(v)}});
    assert.deepEqual(out,[[375,667],[false,true]]);
    assert.deepEqual(execute(from('TEMPORIZADORES','function restante')).output,[[[5,4,3,0,0]]]);
    assert.deepEqual(execute(from('CALLBACKS','function saludar(nombre, callback)')).output,[['Hola Juan'],['Bienvenido'],[12],['Encender computador'],['Abrir navegador'],['Abrir página web']]);
});
function lessonHarness(extra={}) {
    // DOM y reloj de prueba explícitos: no reemplazan el recorrido en Chrome.
    const nodes=new Map(), events={}, pending=new Map();
    let now=0,seq=0;
    const slide={classList:{contains:()=>true}};
    const element=()=>({
        value:'', get valueAsNumber(){return this.value===''?NaN:Number(this.value);},
        get textContent(){return this.children.length?this.children.map(c=>c.textContent).join(' '):this.text;},
        set textContent(v){this.text=String(v);this.children=[];},text:'',children:[],events:{},attrs:{},
        get childElementCount(){return this.children.length;},
        append(...v){this.children.push(...v);},appendChild(v){this.children.push(v);},
        replaceChildren(){this.children=[];this.text='';},
        addEventListener(k,fn){this.events[k]=fn;},
        setAttribute(k,v){this.attrs[k]=v;},removeAttribute(k){delete this.attrs[k];},
        closest(){return slide;},classList:{contains:()=>true}
    });
    const get=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id);};
    const op=['doble','cuadrado','filtrar'].map(x=>Object.assign(element(),{dataset:{op:x}}));
    const document={getElementById:get,createElement:element,querySelectorAll:()=>op,readyState:'complete',addEventListener:(k,fn)=>events[k]=fn,hidden:false};
    const window={addEventListener:(k,fn)=>events[k]=fn,matchMedia:()=>({matches:false,addEventListener(){}}),open:()=>null,
        innerWidth:375,innerHeight:667,outerWidth:800,outerHeight:700,screenX:0,screenY:0};
    const set=(fn,delay,repeat)=>{const key=++seq;pending.set(key,{fn,delay,repeat});return key;};
    const fire=key=>{const task=pending.get(key);assert.ok(task);if(!task.repeat)pending.delete(key);task.fn();};
    const context={document,window,performance:{now:()=>now},setTimeout:(fn,d)=>set(fn,d,false),setInterval:(fn,d)=>set(fn,d,true),
        clearTimeout:id=>pending.delete(id),clearInterval:id=>pending.delete(id),MutationObserver:function(fn){this.observe=()=>{};this.callback=fn;},...extra};
    return {get,op,events,pending,fire,context,time:v=>{now=v;},click:id=>get(id).events.click(),
        run:p=>vm.runInNewContext(read(p),context)};
}
test('M28: resultados opcionales, rechazo, texto literal y copia manual',async ()=>{
    const h=lessonHarness({navigator:{onLine:true,language:'es-CO',languages:['es-CO'],hardwareConcurrency:8,cookieEnabled:false,
        clipboard:{writeText:()=>Promise.reject(new Error('<img>'))},storage:{estimate:async()=>({usage:1048576})}}});
    h.run('JAVASCRIPT/Intermedio/08. Navigator/app.js');
    assert.match(h.get('nvOnlineBadge').textContent,/según el navegador/);
    assert.equal(h.get('nvPdf').textContent,'No disponible');
    assert.match(h.get('nvCookies').textContent,/false/);
    await h.click('btnEstimateStorage');
    assert.equal(h.get('nvStorage').textContent,'1.00 MiB / N/D');
    h.context.navigator.storage.estimate=()=>Promise.reject(new Error('no'));
    await h.click('btnEstimateStorage');
    assert.equal(h.get('nvStorage').textContent,'No se pudo estimar');
    await h.click('btnCopyNavReport');
    assert.match(h.get('nvLogTerminal').textContent,/<img>.*manualmente/);
    assert.doesNotMatch(read('JAVASCRIPT/Intermedio/08. Navigator/app.js'),/\.innerHTML\s*=/);
});
test('M29 y M30: indicador ausente, popup bloqueado y API opcional ausente',()=>{
    const h=lessonHarness();
    h.context.window.locationbar={visible:false};
    h.run('JAVASCRIPT/Intermedio/02. Objetos Barprop/objetos.js');
    assert.match(h.get('barpropGrid').textContent,/locationbar.visible false/);
    assert.match(h.get('barpropGrid').textContent,/menubar.visible N\/D/);
    h.run('JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.js');
    assert.match(h.get('boxSizeLabel').textContent,/no disponible/);
    h.click('btnTryPopup');
    assert.match(h.get('popupStatus').textContent,/bloqueó/);
});
test('M31: reinicio, plazo medido, retardo cero, cancelación y cambio de periodo',()=>{
    const h=lessonHarness();h.get('tmMs').value='500';h.get('delayInput').value='0';
    h.get('simStage').closest=()=>null; // La tarjeta reconstruida no desciende de .slide.
    h.run('JAVASCRIPT/Intermedio/09. Temporizadores/main.js');
    h.click('tmStart');h.click('tmStart');assert.equal(h.pending.size,1);
    h.time(1700);h.fire([...h.pending.keys()][0]);assert.match(h.get('simStage').textContent,/Ticks: 1.*1\.70 s/);
    h.get('tmMs').value='700';h.get('tmMs').events.input();assert.equal(h.pending.size,0);
    h.click('btnStartTimeout');assert.equal([...h.pending.values()][0].delay,0);
    h.click('btnCancelTimeout');assert.equal(h.pending.size,0);
    h.click('btnStartTimeout');h.time(2000);h.fire([...h.pending.keys()][0]);
    assert.match(h.get('timeoutOutput').textContent,/solicitado 0 ms, tiempo medido 300 ms/);
    h.get('delayInput').value='';h.click('btnStartTimeout');assert.equal(h.pending.size,0);
    assert.equal(h.get('delayInput').attrs['aria-invalid'],'true');
    h.click('tmStart');h.context.document.hidden=true;h.events.visibilitychange();assert.equal(h.pending.size,0);
    h.click('tmStart');h.events.pagehide();assert.equal(h.pending.size,0);
    assert.doesNotMatch(read('JAVASCRIPT/Intermedio/09. Temporizadores/index.html'),/DOCUMENTACIÓN OFICIAL · WINDOW.md/);
});
test('M32: callback síncrono/asíncrono, texto literal, error-first y cancelación',()=>{
    const h=lessonHarness();h.get('cbName').value='<b>Ana</b>';h.get('cbMode').value='sync';
    h.get('simStage').closest=()=>null; // Mismo montaje continuo que academy.js.
    h.run('JAVASCRIPT/Intermedio/10. Callbacks/main.js');h.click('cbRun');
    assert.equal(h.get('simStage').textContent,'Inicio Callback: Hola <b>Ana</b> Fin del código síncrono');
    h.get('cbMode').value='async';h.click('cbRun');h.get('cbName').value='Carlos';h.click('cbRun');
    assert.equal(h.pending.size,1);h.fire([...h.pending.keys()][0]);
    assert.equal(h.get('simStage').textContent,'Inicio Fin del código síncrono Callback: Hola Carlos');
    h.get('numerosInput').value='1,,2';h.op[0].events.click();assert.match(h.get('syncOutput').textContent,/Error/);
    h.get('numerosInput').value='2,5,8';h.op[0].events.click();assert.equal(h.get('syncOutput').textContent,'Resultado: [4, 10, 16]');
    h.get('userIdInput').value='99';h.click('btnFetchUser');h.fire([...h.pending.keys()][0]);assert.match(h.get('asyncOutput').textContent,/no encontrado/);
    h.get('userIdInput').value='1';h.click('btnCallbackHell');h.fire([...h.pending.keys()][0]);h.click('btnClearLog');assert.equal(h.pending.size,0);
    h.get('userIdInput').value='2';h.click('btnFetchUser');h.fire([...h.pending.keys()][0]);assert.match(h.get('asyncOutput').textContent,/Carlos Ruiz/);
});
test('22B: reloj monotónico y cancelación de reinicio inválido, solución literal',()=>{
    const path='JAVASCRIPT/Ejercicios/Intermedio/12 Temporizadores Seguros/';
    assert.equal(blocks(read(path+'index.html'))[0].trim(),read(path+'app.js').trim());
    const h=lessonHarness();h.get('ex22b-sec').value='5';h.run(path+'app.js');h.click('ex22b-start');
    h.time(2500);h.fire([...h.pending.keys()][0]);assert.equal(h.get('ex22b-out').textContent,'Restante: 3s');
    h.get('ex22b-sec').value='';h.click('ex22b-start');assert.match(h.get('ex22b-out').textContent,/Error/);assert.equal(h.pending.size,0);
    h.get('ex22b-sec').value='1';h.click('ex22b-start');h.time(4100);h.fire([...h.pending.keys()][0]);assert.equal(h.get('ex22b-out').textContent,'Completado (0s).');assert.equal(h.pending.size,0);
});



const asyncGuide = name => read('JAVASCRIPT/Documentacion/apuntes/Intermedio/'+name+'.md');
const lessonInline = route => [...read('JAVASCRIPT/Intermedio/'+route+'/index.html').matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].at(-1)[1];
const settle = () => new Promise(setImmediate);
test('M33–M35: guías y lector offline con 70 textos, objetivos, ayudas y soluciones', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for (const name of ['PROMESAS','ASYNC Y AWAIT','DATOS ESTRUCTURADOS (JSON)']) {
        const source=asyncGuide(name);
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),source);
        for(const token of ['Prerrequisitos','Objetivos verificables','Laboratorio reproducible','Ayudas progresivas','Soluciones razonadas','Evaluación','Referencias:']) assert.ok(source.includes(token),name+' '+token);
        assert.ok(render(source).html.length>1000);
    }
});
test('M33: ejecución deliberada, última promesa vigente y rechazo manejado',async ()=>{
    const h=lessonHarness();h.get('prRes').value='ok';h.get('prMs').value='400';
    vm.runInNewContext(lessonInline('11. Promesas'),h.context);
    assert.equal(h.pending.size,0);
    h.click('prRun');assert.match(h.get('simStage').textContent,/PENDING/);
    h.get('prRes').value='err';h.get('prRes').events.input();
    assert.equal(h.pending.size,0);
    h.click('prRun');h.click('prRun');assert.equal(h.pending.size,1);
    h.fire([...h.pending.keys()][0]);await settle();
    assert.match(h.get('simStage').textContent,/REJECTED.*finally/);
    h.get('prRes').value='ok';h.get('prRes').events.input();h.click('prRun');
    h.fire([...h.pending.keys()][0]);await settle();
    assert.match(h.get('simStage').textContent,/FULFILLED.*finally/);
    h.click('prRun');h.context.document.hidden=true;h.events.visibilitychange();await settle();
    assert.equal(h.pending.size,0);assert.match(h.get('simStage').textContent,/Pulsa/);
});
test('M34: await no sobrescribe la ejecución nueva y finally limpia los dos caminos',async ()=>{
    const h=lessonHarness();h.get('aaRes').value='ok';
    vm.runInNewContext(lessonInline('12. Async y Await'),h.context);
    assert.equal(h.pending.size,0);
    h.click('aaRun');assert.equal(h.get('simStage').attrs['aria-busy'],'true');
    h.get('aaRes').value='err';h.get('aaRes').events.input();
    assert.equal(h.get('simStage').attrs['aria-busy'],'false');
    h.click('aaRun');h.click('aaRun');assert.equal(h.pending.size,1);
    h.fire([...h.pending.keys()][0]);await settle();
    assert.match(h.get('simStage').textContent,/Capturado en catch.*finally/);
    assert.equal(h.get('simStage').attrs['aria-busy'],'false');
    h.get('aaRes').value='ok';h.get('aaRes').events.input();h.click('aaRun');
    h.fire([...h.pending.keys()][0]);await settle();
    assert.match(h.get('simStage').textContent,/Resuelto.*finally/);
    assert.equal(h.get('simStage').attrs['aria-busy'],'false');
});
test('M35: entrada editable, null válido, contrato, texto literal y recuperación de SyntaxError',()=>{
    const h=lessonHarness(),op=h.get('jsOp'),input=h.get('jsonText'),status=h.get('jsonStatus'),out=h.get('jsonOutput');
    op.value='stringify';h.get('jsSp').value='2';
    vm.runInNewContext(lessonInline('13. Datos Estructurados (JSON)'),h.context);
    assert.equal(input.disabled,true);assert.equal(JSON.parse(out.textContent).id,1);
    op.value='parse';op.events.input();assert.equal(input.disabled,false);
    for(const [sample,expected] of [['null','tipo: null'],['[]','tipo: array'],['{}','no cumple contrato'],['{"id":1,"curso":"JS","activo":true,"temas":[]}','contrato curso válido'],['"<b>literal</b>"','tipo: string']]){
        input.value=sample;input.events.input();assert.ok(status.textContent.includes(expected));assert.deepEqual(JSON.parse(out.textContent),JSON.parse(sample));
    }
    input.value='{"id":';input.events.input();assert.match(status.textContent,/JSON inválido/);assert.equal(out.textContent,'');assert.equal(input.attrs['aria-invalid'],'true');
    input.value='42';input.events.input();assert.match(status.textContent,/tipo: number/);assert.equal(input.attrs['aria-invalid'],undefined);
});
test('M33–M35: ejecuta las soluciones publicadas, incluidos rechazo parcial, compra fallida y sintaxis',async ()=>{
    const from=(name,token)=>fences(asyncGuide(name)).find(s=>s.includes(token));
    const out=[],context={console:{log:(...v)=>out.push(v),error:e=>{throw e;}},setTimeout:fn=>setImmediate(fn)};
    vm.runInNewContext(from('PROMESAS','function descargar(nombre'),context);
    await settle();await settle();
    const normalized=JSON.parse(JSON.stringify(out));
    for(const expected of [['Acceso permitido'],['Acceso denegado'],['Edad inválida'],[['A','B']],[['fulfilled','rejected']]]) assert.ok(normalized.some(v=>JSON.stringify(v)===JSON.stringify(expected)));
    out.length=0;await vm.runInNewContext(from('ASYNC Y AWAIT','async function comprar(falla'),context);
    assert.deepEqual(JSON.parse(JSON.stringify(out)),[['Listo'],['Ana'],[3],['Cargando',true],[{total:25,estado:'confirmado'}],['Cargando',false],['Cargando',true],['Pago simulado rechazado'],['Cargando',false]]);
    const result=execute(from('DATOS ESTRUCTURADOS (JSON)','function leerCurso(texto)'));
    assert.deepEqual(result.output,[[2,3],['contrato'],['contrato'],['contrato'],['curso'],['sintaxis']]);
});
test('M33–M34: Notas de Cofla conserva paridad de solución y permite recuperar un rechazo',async ()=>{
    const h=lessonHarness(),base='JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/';
    h.context.document.querySelector=s=>h.get(s);
    assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
    h.run(base+'main.js');const selector=h.get('coflaEscenario'),button=h.get('#aceptar'),out=h.get('.materias');
    selector.value='error';await button.events.click();
    assert.match(out.textContent,/La materia no existe/);assert.equal(button.disabled,false);assert.equal(selector.disabled,false);
    selector.value='ok';const promise=button.events.click();
    for(let i=0;i<5;i++){assert.equal(h.pending.size,1);h.fire([...h.pending.keys()][0]);await settle();}
    await promise;assert.match(out.textContent,/Promedio General 7.80/);assert.equal(button.disabled,false);
});
test('M35–M37: solución literal del laboratorio distingue HTTP, JSON, contrato y vacío',async ()=>{
    const code=blocks(read('JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html')).find(b=>b.includes('const boton = document.querySelector')&&!b.includes('const cancelar ='));
    let response;const nodes={};
    const document={querySelector(id){return nodes[id]??=( {disabled:false,attrs:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,fn){this.run=fn;}} );}};
    vm.runInNewContext(code,{document,fetch:async()=>response,SyntaxError});
    const button=nodes['#cargar'],out=nodes['#salida'];
    for(const [r,expected] of [[{ok:false,status:404},'HTTP 404'],[{ok:true,json:async()=>{throw new SyntaxError('x');}},'JSON inválido'],[{ok:true,json:async()=>[{}]},'Contrato inválido'],[{ok:true,json:async()=>[]},'Sin cursos'],[{ok:true,json:async()=>[{nombre:'HTML'},{nombre:'CSS'}]},'HTML\nCSS']]){
        response=r;await button.run();assert.ok(out.textContent.includes(expected));assert.equal(button.disabled,false);assert.equal(out.attrs['aria-busy'],'false');
    }
});


test('M36–M38: guías con objetivos, laboratorio, soluciones y lector offline sincronizado',()=>{
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['PETICIONES HTTP','FETCH','AJAX']){
        const source=asyncGuide(name);assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),source);
        for(const token of ['Prerrequisitos','Objetivos verificables','Laboratorio reproducible','Ayudas progresivas','Soluciones razonadas','Evaluación','Referencias:']) assert.ok(source.includes(token),name+' '+token);
        assert.ok(render(source).html.length>1000);
    }
});
test('M36: método, estado, cabeceras y cuerpos sin respuesta ficticia contradictoria',()=>{
    const h=lessonHarness(),m=h.get('htMeth'),s=h.get('htCode'),stage=h.get('simStage'),code=h.get('simCode');
    m.value='GET';s.value='200';vm.runInNewContext(lessonInline('15. Peticiones HTTP'),h.context);
    assert.match(code.textContent,/Host: example.test/);assert.match(code.textContent,/"status":200/);
    m.value='HEAD';m.events.input();assert.match(stage.textContent,/Sin cuerpo/);assert.doesNotMatch(code.textContent,/"status":200/);
    m.value='DELETE';s.value='204';s.events.input();assert.match(stage.textContent,/Sin cuerpo/);assert.doesNotMatch(code.textContent,/Content-Type/);
    m.value='POST';s.value='201';s.events.input();assert.match(code.textContent,/Content-Type: application\/json/);assert.match(code.textContent,/Location: \/api\/recurso\/1/);
    s.value='304';s.events.input();assert.match(code.textContent,/no corresponde/);
    m.value='GET';m.events.input();assert.match(code.textContent,/If-None-Match/);assert.match(stage.textContent,/3xx/);assert.doesNotMatch(code.textContent,/"status":304/);
    s.value='503';s.events.input();assert.match(stage.textContent,/5xx/);
    const source=fences(asyncGuide('PETICIONES HTTP')).find(x=>x.includes('function clasificarHttp'));
    const output=execute(source).output;assert.deepEqual(output.slice(0,4).map(x=>x[2].sinCuerpo),[false,true,true,true]);
});
test('M37: Response real local, 404 JSON/HTML, 204, sintaxis y red simulada',async ()=>{
    const h=lessonHarness({Response,SyntaxError,TypeError}),url=h.get('ftUrl'),check=h.get('ftCheck'),stage=h.get('simStage');
    url.value='/api/usuarios';check.value='yes';vm.runInNewContext(lessonInline('17. Fetch'),h.context);await settle();
    assert.match(stage.textContent,/200.*JSON válido/);
    for(const [path,guard,pattern] of [['/api/404','yes',/Error HTTP.*404/],['/api/404','no',/no lo convierte en éxito/],['/api/404-html','no',/404.*SyntaxError/],['/api/204','yes',/204.*sin cuerpo/],['/api/205','yes',/205.*sin cuerpo/],['/api/invalido','yes',/200.*SyntaxError/],['/sin-red','yes',/no hay respuesta HTTP/]]){
        url.value=path;check.value=guard;url.events.input();await settle();assert.match(stage.textContent,pattern);
    }
    url.value='/api/404';url.events.input();url.value='/api/usuarios';url.events.input();await settle();
    assert.match(stage.textContent,/200.*JSON válido/);
    const source=fences(asyncGuide('FETCH')).find(x=>x.includes('async function leerTexto(url'));
    const output=[];await vm.runInNewContext(source+'\nprobarFetch();',{Response,fetch,console:{log:(...v)=>output.push(v)}});
    assert.ok(output.some(x=>x[0]==='HTTP 403'));assert.ok(output.some(x=>x[0]==='Tarea 1'));
});
test('M38: readyState no implica HTTP exitoso, status 0, 204 y 500',()=>{
    const h=lessonHarness(),state=h.get('axState'),status=h.get('axStatus'),stage=h.get('simStage');
    state.value='0';status.value='500';vm.runInNewContext(lessonInline('16. Ajax'),h.context);
    assert.match(stage.textContent,/status: 0.*no hay cabeceras/);
    state.value='2';state.events.input();assert.match(stage.textContent,/status: 500/);
    state.value='4';state.events.input();assert.match(stage.textContent,/500.*load puede ocurrir/);
    status.value='0';status.events.input();assert.match(stage.textContent,/posible error de red/);
    status.value='204';status.events.input();assert.match(stage.textContent,/éxito sin cuerpo/);
});
test('M38: solución XHR publicada usa callback, no confunde HTTP ni error de sintaxis',()=>{
    const source=fences(asyncGuide('AJAX')).find(x=>x.includes('function hacerPeticion(url'));
    let xhr;class XHR {constructor(){xhr=this;}open(...v){this.args=v;}send(){this.sent=true;}}
    const out=[],ctx={XMLHttpRequest:XHR,console};vm.runInNewContext(source+'\nwindow.hacerPeticion=hacerPeticion;',{...ctx,window:ctx});
    for(const [status,body,expected] of [[200,'{"curso":"JS"}','JS'],[204,'','null'],[500,'{}','HTTP 500'],[200,'{','SyntaxError']]){
        ctx.hacerPeticion('/local',(e,v)=>out.push(e?e.name==='SyntaxError'?e.name:e.message:v===null?'null':v.curso));
        assert.equal(xhr.sent,true);xhr.status=status;xhr.responseText=body;xhr.onload();assert.equal(out.at(-1),expected);
    }
    ctx.hacerPeticion('/local',(e)=>out.push(e.message));xhr.onerror();assert.equal(out.at(-1),'Fallo de red');
    const editor=read('JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/main.js');
    assert.doesNotMatch(editor,/linea\.innerHTML|nuevaFila\.innerHTML/);assert.match(editor,/const formData = new FormData\(\)/);
});
test('M36–M38: Lab 08 solución literal consulta HTTP real local, 204, 404, sintaxis y plazo',async ()=>{
    const http=require('node:http'),server=http.createServer((req,res)=>{
        if(req.url==='/vacio'){res.writeHead(204);return res.end();}
        if(req.url==='/falta'){res.writeHead(404);return res.end();}
        if(req.url==='/invalido'){res.writeHead(200);return res.end('{');}
        if(req.url==='/lento'){res.writeHead(200);res.flushHeaders();const id=setTimeout(()=>res.end('{}'),500);res.on('close',()=>clearTimeout(id));return;}
        res.writeHead(200,{'Content-Type':'application/json'});res.end('{"curso":"JS"}');
    });
    await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
    try{
        const base='http://127.0.0.1:'+server.address().port,code=blocks(read('JAVASCRIPT/Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html'))[2];
        const nodes={},document={querySelector(id){return nodes[id]??={setAttribute(){},addEventListener(){}};}};
        const context={document,fetch,AbortController,DOMException,setTimeout,clearTimeout};
        vm.runInNewContext(code+'\nthis.consultar=obtenerJsonConTimeout;',context);
        const get=(p,ms=3000,sig=new AbortController().signal)=>context.consultar(base+p,ms,sig);
        assert.equal((await get('/ok')).curso,'JS');assert.equal(await get('/vacio'),null);
        await assert.rejects(get('/falta'),/HTTP 404/);await assert.rejects(get('/invalido'),{name:'SyntaxError'});
        await assert.rejects(get('/lento',30),{name:'TimeoutError'});
        const controller=new AbortController();const pending=get('/lento',3000,controller.signal);controller.abort();
        await assert.rejects(pending,{name:'AbortError'});
    } finally {server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}
});

test('M39–M40: guías completas, referencias específicas y 70 entradas offline idénticas en las dos guías',()=>{
    const packaged=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length,70);
    for(const name of ['AXIOS','CODIGO OBSOLETO']){
        const source=asyncGuide(name);assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'),source);
        for(const token of ['Prerrequisitos','objetivos','Laboratorio reproducible','Ayudas progresivas','Soluciones razonadas','Referencias:']) assert.ok(source.toLowerCase().includes(token.toLowerCase()),name+' '+token);
        assert.ok(render(source).html.length>1000);
    }
});
test('M39: simulador local ejecuta política predeterminada/personalizada, formato, cancelación, sin red y revisión vigente',async ()=>{
    const h=lessonHarness({URLSearchParams}),m=h.get('axMeth'),s=h.get('axSt'),policy=h.get('axPolicy'),stage=h.get('simStage'),code=h.get('simCode');
    m.value='get';s.value='200';policy.value='default';vm.runInNewContext(lessonInline('18. Libreria Axios'),h.context);await settle();
    assert.match(stage.textContent,/resuelta.*200.*object/);assert.match(code.textContent,/Dise%C3%B1o\+%26\+JS/);
    for(const [state,p,expected] of [['404','default',/rechazada.*error.response.status = 404/],['404','below500',/resuelta.*404.*no convierte.*string/],['204','default',/resuelta.*204.*sin cuerpo/],['500','below500',/rechazada.*500/],['network','default',/Sin respuesta HTTP.*sin error.response/],['cancel','default',/Cancelación esperada.*sin error.response/]]){
        s.value=state;policy.value=p;s.events.input();await settle();assert.match(stage.textContent,expected);
    }
    s.value='404';s.events.input();s.value='201';m.value='post';m.events.input();await settle();
    assert.match(stage.textContent,/resuelta.*201/);assert.match(code.textContent,/axios.post/);
});
test('M39: soluciones publicadas prueban status, cuerpo, política y contrato de filtros sin dependencia externa',async ()=>{
    const source=fences(asyncGuide('AXIOS')).find(x=>x.includes('async function resolverModelo'));
    const out=[];await vm.runInNewContext(source+'\nprobarModelo();',{console:{log:(...v)=>out.push(v)}});
    assert.deepEqual(out,[['resuelta',200,'object'],['resuelta',204,'string'],['rechazada',404],['resuelta',404,'string'],['rechazada',500],['rechazada','sin estado']]);
    const buscar=fences(asyncGuide('AXIOS')).find(x=>x.includes('async function buscarPelicula'));
    const res=await vm.runInNewContext(buscar+'\nbuscarPelicula(clientePrueba," drama ","2024");',{});
    assert.equal(res[0].genero,'drama');assert.equal(res[0].anio,'2024');
    await assert.rejects(vm.runInNewContext(buscar+'\nbuscarPelicula(clientePrueba," ","xxxx");',{}),/Filtros inválidos/);
});
test('M39: funciones del editor conservan respuesta y error literales y no inventan códigos',()=>{
    const source=read('JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/main.js');
    assert.doesNotMatch(source,/\.innerHTML\s*=|insertAdjacentHTML/);
    const document={createElement:()=>({textContent:''}),addEventListener(){}},ctx={document,window:{axios:{isCancel:e=>e.code==='ERR_CANCELED'}}};
    vm.runInNewContext(source+'\nthis.render=renderResult;this.describe=describeAxiosError;',ctx);
    const container={replaceChildren(...c){this.children=c;}};
    ctx.render(container,'Respuesta','<b>literal</b>');assert.equal(container.children[1].textContent,'<b>literal</b>');
    assert.match(ctx.describe({response:{status:403},message:'<b>literal</b>'}),/HTTP 403.*<b>literal<\/b>/);
    assert.match(ctx.describe({code:'ERR_CANCELED',message:'cancelada'}),/Cancelación/);
    assert.match(ctx.describe({code:'ETIMEDOUT',message:'timeout'}),/Tiempo agotado/);
    assert.match(ctx.describe({message:'configuración'}),/configuración/);
});
test('M40: solución literal y simulador distinguen patrones vigentes de legados, coerción y alcance',()=>{
    const guide=fences(asyncGuide('CODIGO OBSOLETO')).find(x=>x.includes('function compararMigracion'));
    const out=execute(guide).output[0][0];assert.deepEqual(out,{alcance:['number','undefined'],igualdad:[true,false],concatenacion:true,segmento:'Script',uri:'Diseño & JS 🚀'});
    const h=lessonHarness({URLSearchParams}),pat=h.get('obPat'),stage=h.get('simStage');pat.value='var';
    vm.runInNewContext(lessonInline('19. Codigo Obsoleto'),h.context);assert.match(stage.textContent,/vigente|válido/);assert.match(stage.textContent,/number.*undefined/);
    for(const [v,re] of [['concat',/mismo resultado: true/],['equal',/coerción: true.*tipo: false/],['uri',/Dise%C3%B1o%20%26%20JS/],['slice',/Script/]]){pat.value=v;pat.events.input();assert.match(stage.textContent,re);}
});

test('M41: guía y lector, benchmark literal por número de cálculos, capacidad FIFO y claves con contrato',()=>{
    const source=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/MEMOIZATION.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(packed['MEMOIZATION.md'].replace(/\r\n/g,'\n'),source);
    const bench=fences(source).find(b=>b.includes('function compararFib'));
    assert.deepEqual(execute(bench).output[0][0],{a:55,b:55,llamadas:177,calculos:11,repetido:55,entradas:11});
    const fifo=fences(source).find(b=>b.includes('const crearMemoizer'));
    const res=execute(fifo,'const f=crearMemoizer(n=>1/n,{maxSize:2}); console.log(f(0),f(-0),f.getStats().size,Object.is(f(-0),-Infinity));').output[0];
    assert.deepEqual(res,[null,null,2,true]); // JSON serializa infinidades como null; el último booleano prueba -Infinity.
    const context={};vm.runInNewContext(fifo+'\nthis.make=crearMemoizer;',context);
    assert.throws(()=>context.make(x=>x,{maxSize:0}),/Capacidad inválida/);
    const m=context.make(x=>x,{maxSize:2});m('A');m('B');m('A');m('C');m('A');
    assert.equal(m.getStats().misses,4);assert.equal(m.getStats().hits,1);assert.equal(m.getStats().size,2);
    assert.throws(()=>m(undefined),/Argumento inválido/);
});
test('M41: Lab 10 LRU literal limita capacidad, conserva valor, distingue -0 y rechaza claves ambiguas',()=>{
    const code=blocks(read('JAVASCRIPT/Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html')).find(x=>x.includes('function memoizar'));
    const out={},ctx={document:{querySelector:()=>out},console:{log(){}}};
    vm.runInNewContext(code+'\nthis.make=memoizar;',ctx);
    assert.equal(out.textContent,'false, false, true, false, true, false');
    assert.throws(()=>ctx.make(x=>x,0),/Capacidad inválida/);
    const m=ctx.make(n=>1/n,2);
    assert.equal(m(0).valor,Infinity);assert.equal(m(-0).valor,-Infinity);assert.equal(m(-0).hit,true);
    for(const bad of [undefined,null,NaN,Infinity,'0',{},[]])assert.throws(()=>m(bad),/Argumento inválido/);
});
test('M41: controles conservan cero, registran hit base y rechazan comparación no equivalente',()=>{
    const h=lessonHarness({Date}),input=h.get('mmInputN'),status=h.get('mmStatusText'),result=h.get('mmResult');
    h.run('JAVASCRIPT/Avanzado/05. Memoization/app.js');
    input.value='0';h.click('btnCalcMemo');assert.equal(result.textContent,'0');assert.equal(h.get('mmMisses').textContent,'1');
    h.click('btnCalcMemo');assert.equal(h.get('mmHits').textContent,'1');assert.match(status.textContent,/devuelto desde Map/);
    input.value='42';h.click('btnCalcNoMemo');assert.match(status.textContent,/No se calculó/);assert.equal(input.value,'42');
    input.value='1.5';h.click('btnCalcMemo');assert.equal(input.attrs['aria-invalid'],'true');assert.equal(h.get('mmHits').textContent,'1');
    input.value='10';h.click('btnCalcMemo');assert.equal(result.textContent,'55');assert.equal(input.attrs['aria-invalid'],undefined);
    h.click('btnCalcNoMemo');assert.equal(result.textContent,'55');assert.equal(input.value,'10');
    h.click('btnClearCache');assert.equal(h.get('mmHits').textContent,'0');assert.equal(h.get('mmMisses').textContent,'0');
});

// M42–43: sensores nativos contrastados con escenarios deterministas, sin confundirlos con el navegador.
test('M42: transición modelada, contadores nativos independientes y regreso a lectura real',()=>{
    const h=lessonHarness(),queries=[];
    h.context.window.matchMedia=rule=>{
        const q={rule,matches:rule.includes('width < 600px'),addEventListener(k,fn){this.change=fn;}};
        queries.push(q);return q;
    };
    // Añade operaciones DOM usadas por el monitor sin afirmar que sea un navegador.
    const get=h.context.document.getElementById;
    h.context.document.getElementById=id=>{
        const node=get(id);node.style??={};node.classList.toggle??=()=>{};return node;
    };
    h.run('JAVASCRIPT/Avanzado/09. Matchmedia/app.js');
    assert.equal(h.get('badgeMqMobile').textContent,'matches: true');
    h.click('btnSimTablet');
    assert.equal(h.get('badgeMqMobile').textContent,'modelo: false');
    assert.match(h.get('countMqMobile').textContent,/1 cambios modelo · 0 reales/);
    h.click('btnSimTablet');assert.match(h.get('countMqMobile').textContent,/1 cambios modelo/);
    h.click('btnSimDesktop');assert.match(h.get('countMqTablet').textContent,/2 cambios modelo/);
    queries[0].matches=false;queries[0].change({matches:false});
    assert.match(h.get('countMqMobile').textContent,/1 cambios modelo · 1 reales/);
    queries[0].matches=true;queries[0].change({matches:true});
    assert.equal(h.get('badgeMqMobile').textContent,'modelo: false');
    assert.match(h.get('countMqMobile').textContent,/1 cambios modelo · 2 reales/);
    h.click('btnSimReal');
    assert.equal(h.get('badgeMqMobile').textContent,'matches: true');
    assert.match(h.get('countMqMobile').textContent,/2 eventos reales/);
    assert.equal(h.get('btnSimReal').attrs['aria-pressed'],'true');
    assert.equal(h.get('mqResWidth').textContent,'375');
    assert.doesNotMatch(read('JAVASCRIPT/Avanzado/09. Matchmedia/app.js'),/dispatchEvent\(|\.innerHTML\s*=/);
});
test('M43: reloj por tramos, estado inicial oculto, modo independiente y pausa manual',()=>{
    const h=lessonHarness();
    h.run('JAVASCRIPT/Avanzado/10. Visibility Change/app.js');
    assert.equal(h.pending.size,1);assert.match(h.get('vcStateText').textContent,/visible/);
    h.time(1500);h.context.document.hidden=true;h.events.visibilitychange();
    assert.equal(h.pending.size,0);assert.equal(h.get('vcActiveSeconds').textContent,'1s');
    h.time(5000);h.context.document.hidden=false;h.events.visibilitychange();
    assert.equal(h.pending.size,1);assert.equal(h.get('vcHiddenSeconds').textContent,'3s');
    h.time(6200);h.fire([...h.pending.keys()][0]);assert.equal(h.get('vcActiveSeconds').textContent,'2s');
    h.click('btnSimHide');assert.equal(h.get('vcSwitchCount').textContent,'1');
    h.click('btnSimHide');assert.equal(h.get('vcSwitchCount').textContent,'1');
    h.click('btnTogglePlayer');assert.match(h.get('vcPlayerTitle').textContent,/pausa manual/);
    h.context.document.hidden=true;h.events.visibilitychange();assert.equal(h.pending.size,0);
    h.context.document.hidden=false;h.events.visibilitychange();assert.equal(h.pending.size,1);
    assert.equal(h.get('vcStateText').textContent,'Modelo: hidden');
    h.click('btnSimShow');assert.match(h.get('vcPlayerTitle').textContent,/pausa manual/);
    h.click('btnTogglePlayer');assert.match(h.get('vcPlayerTitle').textContent,/reproduciendo/);
    h.click('btnSimReal');assert.match(h.get('vcModeStatus').textContent,/Sensor real/);
    assert.equal(h.get('vcSwitchCount').textContent,'0');assert.equal(h.pending.size,1);
    h.events.pagehide();assert.equal(h.pending.size,0);
    h.events.pageshow();h.events.pageshow();assert.equal(h.pending.size,1);
    const hidden=lessonHarness();hidden.context.document.hidden=true;
    hidden.run('JAVASCRIPT/Avanzado/10. Visibility Change/app.js');
    assert.equal(hidden.pending.size,0);assert.match(hidden.get('vcPlayerTitle').textContent,/pausa automática/);
    let shown=false,observe;
    const slideHarness=lessonHarness({MutationObserver:function(fn){observe=fn;this.observe=()=>{};}});
    slideHarness.get('vcStatusBanner').closest=()=>({classList:{contains:()=>shown}});
    slideHarness.run('JAVASCRIPT/Avanzado/10. Visibility Change/app.js');
    assert.equal(slideHarness.pending.size,0);
    shown=true;observe();assert.equal(slideHarness.pending.size,1);
    shown=false;observe();assert.equal(slideHarness.pending.size,0);
});
test('M42–43: guías offline, solución literal de escucha/limpieza y medición de tramos',()=>{
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    const names=['MATCHMEDIA.md','VISIBILITY CHANGE.md'];
    for(const name of names){
        const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/'+name);
        assert.equal(packed[name].replace(/\r\n/g,'\n'),guide);
        assert.match(guide,/\*\*Prerrequisitos:/);assert.match(guide,/Laboratorio paso a paso/);assert.match(guide,/Referencias oficiales/);
    }
    const observer=fences(packed[names[0]]).find(b=>b.includes('function observarConsulta'));
    const values=execute(observer,`
        const q={matches:true, addEventListener(k,f){this.f=f;},removeEventListener(k,f){if(this.f===f)this.f=null;}};
        const cancelar=observarConsulta(q,v=>console.log(v));
        q.f({matches:false});cancelar();console.log(q.f===null);`).output;
    assert.deepEqual(values,[[true],[false],[true]]);
    const meter=fences(packed[names[1]]).find(b=>b.includes('function crearMedidor')).split('// Ejemplo de uso')[0];
    const time=execute(meter,`
        let now=0;const m=crearMedidor(()=>now,"visible");now=1500;m.cambio("hidden");
        now=5000;m.cambio("visible");now=6200;console.log(m.leer());`).output;
    assert.deepEqual(time,[[{visible:2700,hidden:3500}]]);
    const demo=execute(read('JAVASCRIPT/Avanzado/09. Matchmedia/main.js'));
    assert.match(demo.output[0][0],/MODELO DIDÁCTICO/);
    const vis=execute(read('JAVASCRIPT/Avanzado/10. Visibility Change/main.js'));
    assert.match(vis.output[0][0],/MODELO DIDÁCTICO/);
});
test('M43: solución de video literal respeta pausa manual y rechazo de play',async()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/VISIBILITY CHANGE.md');
    const code=fences(guide).find(b=>b.includes('let quiereReproducir'));
    const html=read('JAVASCRIPT/Avanzado/10. Visibility Change/index.html');
    assert.ok(blocks(html).includes(code.trim()));
    const h=lessonHarness(),video=h.get('video-principal');
    let attempts=0;
    video.pause=()=>{video.paused=true;};
    video.play=()=>{attempts++;return Promise.reject(new Error('bloqueado'));};
    vm.runInNewContext(code,h.context);
    await h.click('reproducir');await Promise.resolve();await Promise.resolve();
    assert.match(h.get('estado-reproductor').textContent,/No se pudo reproducir/);
    assert.equal(attempts,1);
    h.click('pausar');h.context.document.hidden=true;h.events.visibilitychange();
    h.context.document.hidden=false;h.events.visibilitychange();
    assert.equal(attempts,1);assert.equal(h.get('estado-reproductor').textContent,'Pausa');
});
test('31A Medios y Visibilidad: el código de práctica y solución literal separan consulta y transición',()=>{
    const path='JAVASCRIPT/Ejercicios/Avanzado/Medios y Visibilidad/';
    const code=read(path+'app.js');
    assert.ok(blocks(read(path+'index.html')).includes(code.trim()));
    const h=lessonHarness(),q=[];
    h.context.document.visibilityState='visible';
    h.context.window.matchMedia=()=>{const item={matches:false,addEventListener(k,f){this.change=f;}};q.push(item);return item;};
    h.run(path+'app.js');h.click('ex31a-check');h.click('ex31a-check');
    assert.match(h.get('ex31a-out').textContent,/ancho 0, movimiento 0, visibilidad 0/);
    q[0].matches=true;q[0].change();q[0].change();
    assert.match(h.get('ex31a-out').textContent,/ancho 1, movimiento 0, visibilidad 0/);
    h.context.document.visibilityState='hidden';h.events.visibilitychange();h.click('ex31a-check');
    assert.match(h.get('ex31a-out').textContent,/Visibilidad: hidden.*ancho 1, movimiento 0, visibilidad 1/);
    assert.equal(h.pending.size,0);
});

// M44: contraste del modelo, aislamiento del editor y actividad nativa.
test('M44: estado clonable, origen, truncamiento atómico y eventos del modelo',()=>{
    const {SimuladorHistory}=require('../JAVASCRIPT/Avanzado/11. Historial/main.js');
    assert.equal(typeof globalThis.window,'undefined'); // Importar no instala un window global.
    const h=new SimuladorHistory();let eventos=0;
    const marcar=()=>eventos++;
    h.addEventListener('popstate',marcar);h.addEventListener('popstate',marcar);
    h.pushState(false,'','?vista=1');h.pushState(0,'','?vista=2');
    assert.equal(h.state,0);assert.equal(h.length,3);assert.equal(eventos,0);
    h.back();assert.equal(h.state,false);assert.equal(eventos,1);
    for(const url of ['//otro.test/x','javascript:alert(1)','https://otro.test/x','https://usuario@ejemplo.curso.dev/x']){
        assert.throws(()=>h.pushState({},'',url),{name:'SecurityError'});
        assert.throws(()=>h.replaceState({},'',url),{name:'SecurityError'});
        assert.equal(h.length,3);assert.equal(h.state,false);
    }
    assert.throws(()=>h.pushState(()=>{},'','?bad=1'),{name:'DataCloneError'});
    assert.equal(h.length,3);h.forward();assert.equal(h.state,0);
    h.back();h.back();const estado={fecha:new Date(0)};estado.self=estado;
    h.pushState(estado,'','?vista=3');assert.equal(h.length,2);
    assert.equal(h.state.fecha.getTime(),0);const copia=h.state;assert.equal(copia.self,copia);
    h.replaceState(null,'','?vista=4');assert.equal(h.length,2);assert.equal(h.state,null);
    assert.equal(eventos,4);h.removeEventListener('popstate',marcar);h.back();assert.equal(eventos,4);
});
test('M44: genera marco opaco, serializa cierre de script y mantiene salida asíncrona en el modelo',()=>{
    const dir='JAVASCRIPT/Avanzado/11. Historial/';
    const doc={addEventListener(){},createElement(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v;},remove(){this.removed=true;}};},body:{append(f){this.frame=f;}}};
    const ctx=vm.createContext({document:doc,URL,URLSearchParams,structuredClone,DOMException,console});
    vm.runInContext(read(dir+'main.js'),ctx);
    // Obtiene el controlador sin simular todos los elementos de la página.
    const source=read(dir+'app.js').replace('// Inicialización al cargar el DOM','globalThis.TestController=AppController;globalThis.presets=CodePresets;\n    // Inicialización al cargar el DOM');
    vm.runInContext(source,ctx);
    const controller=Object.create(ctx.TestController.prototype);
    controller.dom={liveCodeEditor:{value:'console.log("</script><b>texto</b>");window.history.pushState(false,"","?vista=1");console.log(window.history.state);setTimeout(()=>console.log("async"),10);'},consoleLogsContainer:{replaceChildren(){}}};
    controller.runPlaygroundCode();const frame=doc.body.frame;
    assert.equal(frame.attrs.sandbox,'allow-scripts');assert.match(frame.srcdoc,/connect-src 'none'/);
    assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
    assert.ok(!frame.srcdoc.includes('</script><b>'));
    const messages=[],pending=[];
    const child={URL,URLSearchParams,structuredClone,DOMException,console:{},parent:{postMessage:data=>messages.push(data)},addEventListener(){},setTimeout:fn=>pending.push(fn)};
    vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],child);
    assert.ok(messages.some(x=>x.texto==='</script><b>texto</b>'));assert.ok(messages.some(x=>x.texto==='false'));
    pending[0]();assert.ok(messages.some(x=>x.texto==='async'));
    assert.ok(messages.every(x=>x.token===controller.playgroundToken));
    controller.clearConsole();assert.equal(frame.removed,true);assert.equal(controller.playgroundToken,null);
    assert.doesNotMatch(source,/line\.innerHTML|historyStateResult\.innerHTML/);
    // Ejecuta literalmente los seis ejemplos y tres retos del selector, sin navegador simulado implícito.
    for(const [preset,expected] of [['preset-hist-1','?vista=detalle'],['preset-hist-2','?pagina=3'],
        ['preset-hist-3','?seccion=catalogo'],['preset-hist-4','?filtro=laptops-gaming'],
        ['preset-hist-5','POPSTATE DISPARADO'],['preset-hist-6','Renderizando Inicio'],
        ['preset-ex-hist1','?page=3'],['preset-ex-hist2','Filtro aplicado: javascript'],['preset-ex-hist3','Restaurando Checkout al Paso: 2']]){
        controller.dom.liveCodeEditor.value=ctx.presets[preset];controller.runPlaygroundCode();
        const logs=[],timers=new Map();let seq=0;
        const child={URL,URLSearchParams,structuredClone,DOMException,console:{},parent:{postMessage:data=>logs.push(data)},
            addEventListener(){},setTimeout:fn=>{timers.set(++seq,fn);return seq;},clearTimeout:id=>timers.delete(id)};
        vm.runInNewContext(doc.body.frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],child);
        for(const fn of timers.values())fn();
        assert.ok(logs.some(x=>x.texto.includes(expected)),preset+': '+JSON.stringify(logs));
        assert.ok(!logs.some(x=>x.clase==='error-line'),preset);
        controller.clearConsole();
    }

});
test('31B: solución literal y vista por URL, replace sin alta, fallo explícito',()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/';
    const code=read(dir+'app.js');assert.ok(blocks(read(dir+'index.html')).includes(code.trimEnd()));
    const h=lessonHarness({URL,URLSearchParams});
    const botones=['resumen','detalle','ajustes'].map(v=>Object.assign(h.get(v),{dataset:{ex31bView:v}}));
    h.context.document.querySelectorAll=()=>botones;
    const win=h.context.window;
    win.location=new URL('file:///C:/Curso/index.html?extra=1#marcador');
    let pushes=0,replaces=0,fail=false;
    h.context.history={length:1,pushState(state,unused,url){if(fail)throw new DOMException('bloqueado','SecurityErrr');this.length++;pushes++;win.location=new URL(url);},
        replaceState(state,unused,url){replaces++;win.location=new URL(url);}};
    h.run(dir+'app.js');
    h.click('resumen');assert.equal(pushes,1);assert.equal(win.location.pathname,'/C:/Curso/index.html');
    assert.equal(win.location.searchParams.get('extra'),'1');assert.equal(win.location.hash,'#marcador');
    h.click('resumen');assert.equal(pushes,1);h.click('ex31b-replace');assert.equal(replaces,1);
    assert.equal(h.context.history.length,2);
    win.location=new URL('file:///C:/Curso/index.html?vista=ajustes');h.events.popstate({state:{vista:'detalle'}});
    assert.match(h.get('ex31b-out').textContent,/Vista activa: ajustes/);assert.equal(h.get('ajustes').attrs['aria-pressed'],'true');
    fail=true;h.click('detalle');assert.match(h.get('ex31b-out').textContent,/No se actualizó.*HTTP local/);assert.equal(pushes,1);
});
test('M44: guía offline coincide con fuente y mantiene 70 entradas',()=>{
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);
    assert.equal(packed['HISTORIAL.md'].replace(/\r\n/g,'\n'),read('JAVASCRIPT/Documentacion/apuntes/Avanzado/HISTORIAL.md'));
});

// M45: proveedor real sustituido explícitamente en prueba; datos del editor ficticios.
test('M45: evita repetir seguimiento, invalida callbacks antiguos y separa datos reales y simulados',()=>{
    const pending=[],watches=[],clear=[];
    const geo={getCurrentPosition(ok,err){pending.push({ok,err});},
        watchPosition(ok,err){watches.push({ok,err});return watches.length-1;},clearWatch(id){clear.push(id);}};
    const h=lessonHarness({navigator:{geolocation:geo}});
    const get=h.get;
    for(const id of ['btnTestGeoLive','btnTestWatchLive','btnStopWatchLive','trackerMapLink'])Object.assign(get(id),{style:{},focus(){}});
    h.context.window.isSecureContext=true;
    const source=read('JAVASCRIPT/Avanzado/12. Geolocalization/app.js')+'\nAppController.bindGeoLiveDemos();';
    vm.runInNewContext(source,h.context);
    const pos={coords:{latitude:1,longitude:2,accuracy:3}};
    h.click('btnTestWatchLive');h.click('btnTestWatchLive');
    assert.equal(watches.length,1);
    watches[0].ok(pos);assert.match(get('metricLat').textContent,/1.000000/);
    h.click('btnStopWatchLive');assert.deepEqual(clear,[0]);
    watches[0].ok({coords:{latitude:99,longitude:2,accuracy:3}});
    assert.match(get('geoLiveStatusText').textContent,/detenido/);
    h.click('btnTestGeoLive');h.click('btnTestGeoLive');
    pending[1].ok(pos);pending[0].err({code:1,message:'<img>'});
    assert.equal(get('geoLiveStatusText').textContent,'Posición obtenida.');
    h.click('btnRunTrackerDemo');pending[2].err({code:1,message:'denegado'});
    assert.match(get('trackerBannerText').textContent,/No se obtuvo ubicación/);
    assert.equal(get('trackerMapLink').style.display,'none');
    h.click('btnSimulateTrackerDemo');
    assert.match(get('trackerBannerText').textContent,/ficticios/);
    assert.match(get('trackerMapLink').href,/openstreetmap/);
    h.click('btnTestWatchLive');h.events.pagehide();assert.deepEqual(clear,[0,1]);
    watches[1].ok(pos);assert.equal(get('metricLat').textContent,'--.------°');
    assert.equal(get('trackerMapLink').style.display,'none');
});
test('M45: marco de origen opaco con datos ficticios, cuatro escenarios y nueve presets reproducibles',()=>{
    const dir='JAVASCRIPT/Avanzado/12. Geolocalization/';
    const elements={liveCodeEditor:{value:''},geoSimulationScenario:{value:'success'},consoleLogsContainer:{replaceChildren(){}}};
    const doc={getElementById:id=>elements[id],addEventListener(){},createElement(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v;},remove(){this.removed=true;}};},
        body:{append(frame){this.frame=frame;}}};
    const ctx=vm.createContext({document:doc,console});
    vm.runInContext(read(dir+'app.js')+'\nglobalThis.Controller=AppController;globalThis.presets=CodePresets;',ctx);
    const controller=ctx.Controller;
    function execute(code,scenario){
        elements.liveCodeEditor.value=code;elements.geoSimulationScenario.value=scenario;
        controller.runPlaygroundCode();const frame=doc.body.frame;
        assert.equal(frame.attrs.sandbox,'allow-scripts');assert.match(frame.srcdoc,/connect-src 'none'/);
        assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
        const logs=[],timers=[];
        vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],{
            console:{},parent:{postMessage:data=>logs.push(data)},addEventListener(){},
            setTimeout:fn=>timers.push(fn),setInterval:fn=>timers.push(fn),clearInterval(){}});
        for(const f of timers)f();
        assert.ok(logs.every(l=>l.token===controller.playgroundToken));
        controller.clearPlayground();assert.equal(frame.removed,true);
        return logs;
    }
    for(const [preset,code] of Object.entries(ctx.presets)){
        const denied=preset==='preset-geo-3'||preset==='preset-ex-geo2';
        const logs=execute(code,denied?'denied':'success');
        assert.ok(logs.length>=2,preset);
        assert.ok(logs.some(l=>l.texto.includes('Simulación')));
        if(denied)assert.ok(logs.some(l=>/deneg/i.test(l.texto)));
        else assert.ok(!logs.some(l=>l.clase==='error'),preset);
    }
    for(const [scenario,code] of [['success','4.710989'],['denied','1'],['unavailable','2'],['timeout','3']]){
        const logs=execute('navigator.geolocation.getCurrentPosition(p=>console.log(p.coords.latitude),e=>console.log(e.code));console.log("</script><b>literal</b>");',scenario);
        assert.ok(logs.some(l=>l.texto===code));assert.ok(logs.some(l=>l.texto==='</script><b>literal</b>'));
    }
});
test('M45: guía offline igual a fuente y 70 entradas',()=>{
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);
    assert.equal(packed['GEOLOCALIZACIÓN.md'].replace(/\r\n/g,'\n'),read('JAVASCRIPT/Documentacion/apuntes/Avanzado/GEOLOCALIZACIÓN.md'));
});

test('M46: simulador reproduce fases de lectura/escritura y rechaza escritura fuera de dragstart',()=>{
    const source=read('JAVASCRIPT/Avanzado/13. Drag & Drop/main.js');
    const ctx=vm.createContext({console:{log(){}}});
    vm.runInContext(source+'\nglobalThis.Dato=DataTransferSimulado;',ctx);
    const dato=new ctx.Dato();
    dato.setData('text/plain','ficha');
    dato._faseActual='dragover';assert.equal(dato.getData('text/plain'),'');
    dato.setData('text/plain','fuera');dato._faseActual='drop';
    assert.equal(dato.getData('text/plain'),'ficha');
    dato.setData('text/plain','fuera');assert.equal(dato.getData('text/plain'),'ficha');
});
test('M46: nueve presets ejecutables, consola aislada y guía offline íntegra',()=>{
    const dir='JAVASCRIPT/Avanzado/13. Drag & Drop/';
    const elements={liveCodeEditor:{value:''},consoleLogsContainer:{replaceChildren(){}}};
    const doc={getElementById:id=>elements[id],addEventListener(){},createElement(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v;},remove(){this.removed=true;}};},
        body:{append(frame){this.frame=frame;}}};
    const ctx=vm.createContext({document:doc,console});
    vm.runInContext(read(dir+'app.js')+'\nglobalThis.Controller=AppController;globalThis.presets=CodePresets;',ctx);
    const controller=ctx.Controller;
    const run=code=>{
        elements.liveCodeEditor.value=code;controller.runPlaygroundCode();
        const frame=doc.body.frame;assert.equal(frame.attrs.sandbox,'allow-scripts');
        assert.match(frame.srcdoc,/connect-src 'none'/);
        assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
        const messages=[];
        vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],{
            console:{},parent:{postMessage:data=>messages.push(data)},addEventListener(){}});
        assert.ok(messages.every(l=>l.token===controller.playgroundToken&&l.tipo==='drag-demo'));
        controller.clearPlayground();assert.equal(frame.removed,true);
        return messages;
    };
    assert.equal(Object.keys(ctx.presets).length,9);
    for(const [key,code] of Object.entries(ctx.presets)){
        const logs=run(code);
        assert.ok(logs.length>=2,key);assert.ok(!logs.some(l=>l.clase==='error'),key);
        assert.ok(logs.some(l=>l.texto.includes('Simulación:')),key);
    }
    assert.ok(run('console.log("</script><b>literal</b>")').some(l=>l.texto==='</script><b>literal</b>'));
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);
    assert.equal(packed['DRAG & DROP.md'].replace(/\r\n/g,'\n'),read('JAVASCRIPT/Documentacion/apuntes/Avanzado/DRAG & DROP.md'));
});
test('M46: solución publicada del lector coincide exactamente con la práctica',()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/';
    assert.ok(blocks(read(dir+'index.html')).some(code=>code.trim()===read(dir+'main.js').trim()));
});

test('M47: modelo FileReader mantiene estado, bytes, aborto y lectura nueva sin resultados tardíos',async()=>{
    const source=read('JAVASCRIPT/Avanzado/14. File Reader/main.js');
    const code=source.slice(source.indexOf('class SimuladorBlob'),source.indexOf('// Determinamos la clase de FileReader'));
    const ctx=vm.createContext({Buffer,DOMException,TextEncoder,TextDecoder,setInterval,clearInterval});
    vm.runInContext(code+'\nglobalThis.Reader=SimuladorFileReader;globalThis.BlobModel=SimuladorBlob;',ctx);
    const reader=new ctx.Reader(),events=[];
    const first=new Blob(['anterior']),last=new Blob(['último']);
    const firstStart=()=>{reader.removeEventListener('loadstart',firstStart);reader.abort();};
    reader.addEventListener('loadstart',firstStart);
    reader.addEventListener('abort',()=>{events.push('abort');reader.readAsText(last);});
    const done=new Promise(resolve=>reader.addEventListener('loadend',resolve));
    reader.readAsText(first);
    assert.throws(()=>reader.readAsText(last),{name:'InvalidStateError'});
    await done;
    assert.equal(reader.result,'último');assert.equal(reader.readyState,reader.DONE);assert.deepEqual(events,['abort']);
    const bytes=new ctx.Reader(), blob=new ctx.BlobModel(['é']);
    const byteDone=new Promise(resolve=>bytes.addEventListener('loadend',resolve));
    bytes.readAsArrayBuffer(blob);await byteDone;
    assert.equal(bytes.result.byteLength,2);assert.equal(new TextDecoder().decode(bytes.result),'é');
});
test('M47: guía y lector offline coinciden y el ejemplo del editor protege su origen',()=>{
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);
    assert.equal(packed['FILE READER.md'].replace(/\r\n/g,'\n'),read('JAVASCRIPT/Documentacion/apuntes/Avanzado/FILE READER.md'));
    const app=read('JAVASCRIPT/Avanzado/14. File Reader/app.js');
    const code=app.slice(app.indexOf('    class AppController'),app.lastIndexOf('    // Inicialización al cargar el DOM'));
    const editor={value:'console.log("</script><b>literal</b>")'};
    const elements={liveCodeEditor:editor,consoleLogsContainer:{replaceChildren(){}}};
    const doc={getElementById:id=>elements[id],createElement(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v;},remove(){this.removed=true;}};},body:{append(frame){this.frame=frame;}}};
    const context=vm.createContext({document:doc,console});
    vm.runInContext(code+'\nglobalThis.Controller=AppController;',context);
    const controller=Object.create(context.Controller.prototype);controller.dom=elements;
    controller.runPlaygroundCode();const frame=doc.body.frame;
    assert.equal(frame.attrs.sandbox,'allow-scripts');assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
    const messages=[];
    vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],{console:{},parent:{postMessage:v=>messages.push(v)},addEventListener(){}});
    assert.ok(messages.some(v=>v.texto==='</script><b>literal</b>'&&v.tipo==='file-demo'));
    controller.clearConsole();assert.equal(frame.removed,true);
});


test('M47: la solución autónoma no permite que una promesa anterior sustituya la vista',async()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/FILE READER.md');
    const source=fences(guide).find(code=>code.includes('async function mostrarTexto'));
    assert.ok(source);
    const show=vm.runInNewContext(source+'\nmostrarTexto;');
    let finishOld,finishNew;
    const old={text:()=>new Promise(resolve=>{finishOld=resolve;})};
    const newer={text:()=>new Promise(resolve=>{finishNew=resolve;})};
    const out={textContent:''};
    const first=show(old,out),last=show(newer,out);
    finishNew('<b>nuevo</b>');await last;finishOld('antiguo');await first;
    assert.equal(out.textContent,'<b>nuevo</b>');
    const html=read('JAVASCRIPT/Avanzado/14. File Reader/index.html');
    assert.match(html,/id="inputLocalText"[^>]* hidden/);
    assert.match(html,/id="multiFilePreviewBox"[^>]* hidden/);
    assert.match(html,/id="galleryCountStatus" role="status"/);
});

test('M48: mapeo CSS a bitmap, bordes, límites y dimensiones ocultas',()=>{
    const source=read('JAVASCRIPT/Avanzado/15. Canvas/main.js');
    const code=source.slice(source.indexOf('    function bitmapPoint'),source.indexOf('    function obtenerCoords'));
    const point=vm.runInNewContext(code+'\nbitmapPoint;');
    const rect={left:10,top:20,width:382,height:142},inset={left:1,right:1,top:1,bottom:1};
    const norm=p=>p&&JSON.parse(JSON.stringify(p));
    assert.deepEqual(norm(point(201,91,rect,inset,760,280)),{x:380,y:140});
    assert.deepEqual(norm(point(-20,999,rect,inset,760,280)),{x:0,y:279});
    assert.equal(point(0,0,{left:0,top:0,width:0,height:0},inset,760,280),null);
});
test('M48: ejemplo de animación del apunte mantiene velocidad y copia offline',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/CANVAS.md');
    const runnable=fences(guide).find(code=>code.includes('function avanzar('));
    assert.ok(runnable);
    const advance=vm.runInNewContext(runnable+'\navanzar;');
    assert.equal(advance(30,180,1/60,760),advance(advance(30,180,1/120,760),180,1/120,760));
    assert.equal(advance(759,180,1/60,760),2);
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);
    assert.equal(packed['CANVAS.md'].replace(/\r\n/g,'\n'),guide);
});

test('M49: abrir presentación no toca Storage real; modelo independiente y prefijo nativo',()=>{
    const dir='JAVASCRIPT/Avanzado/16. Local Storage/';
    const window={};let reads=0;
    Object.defineProperties(window,{
        localStorage:{get(){reads++;throw new DOMException('denegado','SecurityError');}},
        sessionStorage:{get(){reads++;throw new DOMException('denegado','SecurityError');}}
    });
    const context=vm.createContext({window,console:{log(){},warn(){},error(){}},document:{addEventListener(){}}});
    vm.runInContext(read(dir+'main.js'),context);
    assert.equal(reads,0,'abrir la presentación no accede a Storage');
    const model=window.AcademyStorageModel;
    const local=model(),session=model();
    local.setItem('__proto__','literal');local.setItem('vacio','');local.setItem('falso',false);
    assert.equal(local.getItem('__proto__'),'literal');assert.equal(local.getItem('vacio'),'');
    assert.equal(local.getItem('falso'),'false');assert.equal(local.getItem('ausente'),null);
    assert.equal(local.length,3);assert.equal(local.key(0),'__proto__');assert.equal(local.key(3),null);
    session.setItem('otra','conservada');local.clear();
    assert.equal(local.length,0);assert.equal(session.getItem('otra'),'conservada');
    vm.runInContext(read(dir+'app.js')+'\nglobalThis.usar=usarStorageDemo;',context);
    const output={textContent:''};
    assert.equal(context.usar('localStorage',()=>assert.fail('no ejecutar'),output),false);
    assert.match(output.textContent,/SecurityError/);assert.equal(reads,1);
    const real=model();real.setItem('progreso','no tocar');
    const ctx2={window:{localStorage:real},console,document:{addEventListener(){}}};
    vm.runInNewContext(read(dir+'app.js')+'\nglobalThis.usar=usarStorageDemo;',ctx2);
    assert.equal(ctx2.usar('localStorage',demo=>{demo.setItem('progreso','prueba');assert.equal(demo.getItem('progreso'),'prueba');demo.removeItem('progreso');assert.equal(demo.clear,undefined);},output),true);
    assert.equal(real.getItem('progreso'),'no tocar');assert.equal(real.length,1);
    assert.equal(ctx2.usar('localStorage',()=>{throw new DOMException('cuota','QuotaExceededError');},output),false);
    assert.match(output.textContent,/QuotaExceededError/);
});

test('M49: los nueve presets se ejecutan aislados y conservan literal, clave ausente y tipo',()=>{
    const dir='JAVASCRIPT/Avanzado/16. Local Storage/';
    const editor={value:''},output={replaceChildren(){}};
    const doc={getElementById:id=>({liveCodeEditor:editor,consoleLogsContainer:output})[id],
        addEventListener(){},createElement(){return {attrs:{},setAttribute(k,v){this.attrs[k]=v;},remove(){this.removed=true;}};},
        body:{append(frame){this.frame=frame;}}};
    const context=vm.createContext({window:{},document:doc,console});
    vm.runInContext(read(dir+'main.js'),context);
    vm.runInContext(read(dir+'app.js')+'\nglobalThis.Controller=AppController;globalThis.presets=CodePresets;',context);
    const run=code=>{
        editor.value=code;context.Controller.runPlaygroundCode();const frame=doc.body.frame;
        assert.equal(frame.attrs.sandbox,'allow-scripts');
        assert.match(frame.srcdoc,/connect-src 'none'/);
        assert.equal((frame.srcdoc.match(/<\/script>/g)||[]).length,1);
        const logs=[];
        vm.runInNewContext(frame.srcdoc.match(/<script>([\s\S]*?)<\/script>/)[1],{
            console:{},parent:{postMessage:msg=>logs.push(msg)},addEventListener(){}});
        assert.ok(logs.every(log=>log.tipo==='storage-demo'&&log.token===context.Controller.playgroundToken));
        context.Controller.clearPlayground();assert.equal(frame.removed,true);
        return logs;
    };
    assert.equal(Object.keys(context.presets).length,9);
    for(const [key,code] of Object.entries(context.presets)){
        const logs=run(code);
        assert.ok(logs.length>=2,key);
        assert.ok(!logs.some(l=>l.clase==='error'),key);
        assert.match(logs[0].texto,/Simulación/);
    }
    assert.ok(run('localStorage.setItem("a","b");sessionStorage.setItem("a","c");localStorage.clear();console.log(localStorage.length,sessionStorage.getItem("a"),"</script><b>literal</b>")').some(l=>l.texto==='0 c </script><b>literal</b>'));
    assert.ok(run('console.log(localStorage.getItem("a"))').some(l=>l.texto==='null'));
});

test('M49: reto versionado, tipos incorrectos, fallo de cuota y solución offline íntegra',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/LOCALSTORAGE.md');
    const snippet=fences(guide).find(b=>b.includes('function crearHistorial'));
    assert.ok(snippet);
    const factory=vm.runInNewContext(snippet+'\ncrearHistorial;');
    const map=new Map([['otro','conservar']]);let fail=false;
    const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(fail)throw new Error('cuota');map.set(k,v);},removeItem:k=>{if(fail)throw new Error('acceso');map.delete(k);}};
    const hist=factory(storage,'lista');
    assert.equal(hist.cargar().estado,'leído');assert.equal(hist.agregar('uno').estado,'persistido');
    assert.deepEqual(Array.from(factory(storage,'lista').cargar().items),['uno']);
    map.set('lista','{"version":1,"items":[1]}');assert.equal(hist.cargar().estado,'respaldo');
    assert.equal(map.get('lista'),'{"version":1,"items":[1]}');
    fail=true;assert.equal(hist.agregar('dos').estado,'temporal');assert.deepEqual(Array.from(hist.borrar().items),['dos']);
    fail=false;assert.equal(hist.borrar().estado,'eliminado');assert.equal(map.get('otro'),'conservar');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);assert.equal(packed['LOCALSTORAGE.md'].replace(/\r\n/g,'\n'),guide);
});

test('M49: solucionario del ejercicio 27 y laboratorio 09 mantienen claves y errores individuales',()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Local Storage/';
    assert.ok(blocks(read(dir+'index.html')).some(code=>code.trim()===read(dir+'main.js').trim()));
    const lab=blocks(read('JAVASCRIPT/Laboratorios/Avanzado/09-persistencia-local/index.html')).find(b=>b.includes('const clave'));
    assert.ok(lab);
    const events={},output={textContent:''},map=new Map([['ajena','conservar']]);let deny=false;
    const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(deny)throw new Error('cuota');map.set(k,v);},removeItem:k=>{if(deny)throw new Error('denegado');map.delete(k);}};
    vm.runInNewContext(lab,{localStorage:storage,document:{querySelector:id=>id==='#salida'?output:{addEventListener:(_,cb)=>events[id]=cb}}});
    events['#guardar']();assert.equal(output.textContent,'Guardado');
    events['#cargar']();assert.equal(output.textContent,'Leer\nPracticar');
    map.set('academia_lab06_tareas','[1]');events['#cargar']();assert.equal(output.textContent,'Formato incorrecto');
    deny=true;events['#guardar']();assert.match(output.textContent,/No guardado/);
    events['#borrar']();assert.match(output.textContent,/No eliminado/);
    deny=false;events['#borrar']();events['#cargar']();assert.equal(output.textContent,'Sin tareas');assert.equal(map.get('ajena'),'conservar');
});

test('M50: modelo de cookies con caducidad, codificación, atributos, errores y clave ajena',()=>{
    const {crearLaboratorioCookies}=require('../JAVASCRIPT/Avanzado/17. Cookies/app.js');
    let now=1000,acceso=0;
    const fake={get cookie(){acceso++;throw new Error('no debe acceder');}};
    const modelo=crearLaboratorioCookies(fake,{protocol:'file:',pathname:'/curso/index.html'},()=>now);
    assert.equal(modelo.modo,'modelo');
    assert.equal(modelo.escribir('perfil','María; demo=x',5,'Lax',false,false).ok,false);
    assert.equal(modelo.escribir('a;b','valor',5,'Lax',false,true).ok,false);
    assert.equal(modelo.escribir('perfil','María; demo=x',5,'Lax',false,true).ok,true);
    assert.equal(modelo.leer('perfil',true).valor,'María; demo=x');
    assert.equal(modelo.escribir('tema','claro',5,'None',false,true).ok,false);
    assert.equal(modelo.escribir('tema','claro','1.5','Lax',false,true).ok,false);
    assert.equal(modelo.escribir('tema','',5,'Strict',false,true).ok,true);
    assert.equal(modelo.leer('tema',true).valor,'');
    now+=5000;assert.equal(modelo.leer('tema',true).valor,null);assert.equal(acceso,0);
    const real={get cookie(){return 'otra=privada';},set cookie(_){}};
    const nativo=crearLaboratorioCookies(real,{protocol:'http:',pathname:'/curso/index.html'});
    assert.equal(nativo.escribir('tema','claro',5,'Lax',false,true).ok,false);
    assert.doesNotMatch(nativo.listar(),/privada/);
    const main=read('JAVASCRIPT/Avanzado/17. Cookies/main.js');
    vm.runInNewContext(main,{window:{},document:fake,console});assert.equal(acceso,0);
});
test('M50: guía offline, lector puro y solucionario de la demo de consentimiento',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/COOKIES.md');
    const snippet=fences(guide).find(x=>x.includes('function leerCookieDeTexto'));
    const leer=vm.runInNewContext(snippet+'\nleerCookieDeTexto;');
    assert.equal(leer('a=1; b=x=y; c=','b').valor,'x=y');assert.equal(leer('c=','c').valor,'');
    assert.equal(leer('c=','d').estado,'ausente');assert.equal(leer('c=%ZZ','c').estado,'codificación inválida');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(packed['COOKIES.md'].replace(/\r\n/g,'\n'),guide);assert.equal(Object.keys(packed).length,70);
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/';
    assert.ok(blocks(read(dir+'index.html')).some(code=>code.trim()===read(dir+'main.js').trim()));
});

test('M50 ejercicio 30: lectura de retorno, rechazo de escritura y respaldo file:// conservan claves ajenas',()=>{
    const code=read('JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/main.js');
    function entorno(protocol){
        const map=new Map([['ajena','conservar']]),storage=new Map([['otro','conservar']]);
        const controls={};let denied=false,readDenied=false,fileDenied=false,writes=0;
        const document={
            activeElement:null,
            get cookie(){if(readDenied)throw new Error('lectura denegada');return [...map].map(([k,v])=>k+'='+v).join('; ');},
            set cookie(c){
                writes++;
                const [pair,...attrs]=c.split(';').map(x=>x.trim()),sep=pair.indexOf('='),k=pair.slice(0,sep);
                if(denied&&k==='acceptedCookies')return;
                if(attrs.includes('Max-Age=0'))map.delete(k);else map.set(k,pair.slice(sep+1));
            },
            getElementById(id){
                if(!controls[id]) controls[id]={dataset:{},handlers:{},textContent:'',checked:false,
                    addEventListener(event,cb){this.handlers[event]=cb;},removeAttribute(){this.inert=false;},setAttribute(){this.inert=true;},
                    focus(){document.activeElement=this;},querySelectorAll(){return [controls.chkAnalytics,controls.chkPrefs,controls.accept,controls.deny];}};
                return controls[id];
            }
        };
        const localStorage={getItem:k=>{if(fileDenied)throw new Error('bloqueado');return storage.get(k)??null;},
            setItem(k,v){if(fileDenied)throw new Error('cuota');storage.set(k,v);},removeItem(k){if(fileDenied)throw new Error('denegado');storage.delete(k);}};
        const timers=[];
        const context=vm.createContext({document,location:{protocol},localStorage,console,
            setTimeout(fn){timers.push(fn);return timers.length;},clearTimeout(){}});
        vm.runInContext(code+'\nglobalThis.readPreference=leerPreferencia;',context);
        return {document,controls,map,storage,timers,context,denyWrite(){denied=true;},denyRead(){readDenied=true;},denyFile(){fileDenied=true;},writes:()=>writes};
    }
    const native=entorno('http:');
    assert.equal(native.writes(),0);assert.doesNotMatch(native.controls.cookieRaw.textContent,/conservar/);
    native.timers[0]();assert.equal(native.document.activeElement,native.controls.accept);
    native.controls.chkPrefs.checked=true;native.controls.accept.handlers.click();
    assert.equal(native.map.get('acceptedCookies'),'si');assert.equal(native.map.get('cookiePrefs'),'1');assert.equal(native.map.get('cookieAnalytics'),'0');
    assert.match(native.controls.cookieStatus.textContent,/aceptadas/);
    native.controls.btnReopenModal.handlers.click();assert.equal(native.controls.chkPrefs.checked,true);
    native.controls.deny.handlers.click();assert.equal(native.map.get('acceptedCookies'),'no');assert.equal(native.map.get('cookiePrefs'),'0');
    native.denyWrite();native.controls.accept.handlers.click();
    assert.match(native.controls.cookieStatus.textContent,/No se confirmó/);assert.equal(native.map.get('acceptedCookies'),'no');
    native.map.set('acceptedCookies','%ZZ');
    assert.equal(native.context.readPreference('acceptedCookies').disponible,false);
    native.denyRead();assert.equal(native.context.readPreference('acceptedCookies').disponible,false);
    const offline=entorno('file:');offline.controls.accept.handlers.click();
    assert.equal(offline.writes(),0);assert.equal(JSON.parse(offline.storage.get('cookie_demo_acceptedCookies')).valor,'si');
    assert.match(offline.controls.cookieRaw.textContent,/Respaldo local \(no cookie\)/);
    offline.controls.btnClearCookie.handlers.click();
    assert.equal(offline.storage.has('cookie_demo_acceptedCookies'),false);assert.equal(offline.storage.get('otro'),'conservar');
    offline.denyFile();offline.controls.accept.handlers.click();assert.match(offline.controls.cookieStatus.textContent,/No se confirmó/);
    assert.equal(native.map.get('ajena'),'conservar');
});

test('M51: confirmar solo complete, rechazar aborto y recorrer cursor conservando clave',async()=>{
    const {transaccion,listar,abrir}=require('../JAVASCRIPT/Avanzado/18. IndexedDB/app.js');
    let tx,req={result:7};
    const db={transaction(nombre,modo){
        assert.equal(nombre,'usuarios');assert.equal(modo,'readwrite');
        tx={objectStore(){return {add(){return req;}}},abort(){this.onabort();}};
        return tx;
    }};
    let confirmado=false;
    const escritura=transaccion(db,'readwrite',s=>s.add({nombre:'demo'})).then(k=>{confirmado=true;return k;});
    await Promise.resolve();assert.equal(confirmado,false);
    tx.oncomplete();assert.equal(await escritura,7);
    const rechazo=transaccion(db,'readwrite',s=>s.add({nombre:'abortar'}));
    tx.error=new Error('rollback');tx.onabort();await assert.rejects(rechazo,/rollback/);
    const readDb={transaction(nombre,modo){assert.equal(modo,'readonly');tx={objectStore(){return {openCursor(){return req;}}}};return tx;}};
    req={};const lectura=listar(readDb);
    req.result={key:'texto',value:{nombre:'<b>literal</b>'},continue(){}};
    req.onsuccess();req.result=null;req.onsuccess();tx.oncomplete();
    assert.deepEqual(await lectura,[{key:'texto',val:{nombre:'<b>literal</b>'}}]);
    const logs=[];let cerrada=0,cambio=0,creado=0;
    let apertura={};
    const fake={open(nombre,v){assert.equal(nombre,'LaboratorioMasterDB');assert.equal(v,1);return apertura;}};
    const conexion=abrir(fake,msg=>logs.push(msg),()=>cambio++);
    apertura.result={objectStoreNames:{contains(){return creado===1;}},createObjectStore(){creado++;},close(){cerrada++;}};
    apertura.onblocked();apertura.onupgradeneeded();apertura.onsuccess();
    assert.equal(await conexion,apertura.result);apertura.result.onversionchange();
    assert.equal(cerrada,1);assert.equal(cambio,1);assert.match(logs[0],/bloqueada/);
});

test('M51: terminal no accede a DB del ejercicio al visitar, guía offline y solución exacta',()=>{
    const dir='JAVASCRIPT/Avanzado/18. IndexedDB/';
    let native=0;
    const ctx={window:{},console};
    Object.defineProperty(ctx,'indexedDB',{get(){native++;throw new Error('no acceder');}});
    vm.runInNewContext(read(dir+'main.js'),ctx);assert.equal(native,0);
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/INDEXEDDB.md');
    const snippet=fences(guide).find(x=>x.includes('async function pruebaIndexedDB'));
    assert.ok(snippet);new vm.Script(snippet);
    assert.match(snippet,/req\.onsuccess = \(\) => tx\.abort\(\)/);
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);assert.equal(packed['INDEXEDDB.md'].replace(/\r\n/g,'\n'),guide);
    const ex='JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/';
    assert.ok(blocks(read(ex+'index.html')).some(code=>code.trim()===read(ex+'main.js').trim()));
    assert.doesNotMatch(read(dir+'app.js'),/innerHTML/);assert.doesNotMatch(read(ex+'main.js'),/innerHTML\s*=/);
});

test('M52: modelo distingue contacto, umbral, inicio, salida y retirada', () => {
    const {IntersectionObserverSimulado}=require('../JAVASCRIPT/Avanzado/19. Intersection Observer/main.js');
    const entradas=[], objetivo={_simVisible:false};
    const io=new IntersectionObserverSimulado(e=>entradas.push([e[0].isIntersecting,e[0].intersectionRatio]),{threshold:[1,0.5,0]});
    assert.deepEqual(io.thresholds,[0,0.5,1]);
    io.observe(objetivo);io.observe(objetivo);
    io._simularCruce(objetivo,true,0);io._simularCruce(objetivo,true,0.2);
    io._simularCruce(objetivo,true,0.7);io._simularCruce(objetivo,true,1);
    io._simularCruce(objetivo,false,0);
    assert.deepEqual(entradas,[[false,0],[true,0],[true,0.7],[true,1],[false,0]]);
    io.unobserve(objetivo);io._simularCruce(objetivo,true,1);assert.equal(entradas.length,5);
    io.observe(objetivo);io.disconnect();io._simularCruce(objetivo,true,1);assert.equal(entradas.length,6);
    assert.throws(()=>new IntersectionObserverSimulado(()=>{},{threshold:1.1}),RangeError);
    let accesos=0;const ctx={console};
    Object.defineProperty(ctx,'window',{get(){accesos++;throw Error('no acceder');}});
    vm.runInNewContext(read('JAVASCRIPT/Avanzado/19. Intersection Observer/main.js'),ctx);
    assert.equal(accesos,0);
});

test('M52: lotes exactos y paridad del lector y solucionario del ejercicio 26',()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/';
    const {siguienteLote}=require('../'+dir+'main.js');
    const datos=JSON.parse(read(dir+'informacion.txt')).content;
    let resultado=siguienteLote(datos,0,5), total=[...resultado.registros], bloques=1;
    while(!resultado.fin){resultado=siguienteLote(datos,resultado.siguiente,4);total.push(...resultado.registros);bloques++;}
    assert.deepEqual(total,datos);assert.equal(resultado.siguiente,45);assert.equal(bloques,11);
    assert.deepEqual(siguienteLote([],0,5),{registros:[],siguiente:0,fin:true});
    assert.throws(()=>siguienteLote(datos,-1,4),TypeError);
    assert.throws(()=>siguienteLote(datos,0,0),TypeError);
    assert.ok(blocks(read(dir+'index.html')).some(code=>code.trim()===read(dir+'main.js').trim()));
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/INTERSECTION OBSERVER.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);assert.equal(packed['INTERSECTION OBSERVER.md'],guide);
    assert.match(guide,/intersectionRatio < 0\.2/);
    const app=read('JAVASCRIPT/Avanzado/19. Intersection Observer/app.js');
    assert.match(app,/MUESTRA INICIAL/);assert.doesNotMatch(app,/innerHTML/);
});

test('M52 ejercicio 26: fallback sin observador, fallo y reintento sin duplicar petición',async()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/';
    const datos=JSON.parse(read(dir+'informacion.txt')).content;
    const handlers={};
    function el(tag){
        return {tag,children:[],handlers:{},classList:{toggle(){}},textContent:'',checked:false,disabled:false,
            append(...nodes){for(const n of nodes)if(n.tag==='fragment')this.children.push(...n.children);else this.children.push(n);},
            addEventListener(ev,cb){this.handlers[ev]=cb;},setAttribute(){},removeAttribute(){},focus(){}};
    }
    const lista=el('lista'),hud=el('hud'),btn=el('button'),auto=el('checkbox');auto.checked=true;
    const document={querySelector(){return lista;},getElementById(id){return {lazyHud:hud,lazyLoadMore:btn,lazyAuto:auto}[id];},
        createElement:el,createDocumentFragment(){return el('fragment');}};
    let requests=0,resolver;
    const window={addEventListener(ev,cb){handlers[ev]=cb;}};
    function fetch(){
        requests++;
        if(requests===1)return Promise.resolve({ok:false,status:503});
        return new Promise(resolve=>{resolver=resolve;});
    }
    vm.runInNewContext(read(dir+'main.js'),{document,window,fetch,location:{protocol:'http:'}});
    await new Promise(resolve=>setImmediate(resolve));
    assert.equal(auto.disabled,true);assert.equal(auto.checked,false);
    assert.match(hud.textContent,/No se pudo cargar: HTTP 503.*Lotes: 0.*Publicaciones: 0/);
    assert.equal(btn.disabled,false);btn.handlers.click();btn.handlers.click();
    assert.equal(requests,2);
    resolver({ok:true,json:async()=>({content:datos})});
    await new Promise(resolve=>setImmediate(resolve));
    assert.match(hud.textContent,/Carga manual.*Lotes: 1.*Publicaciones: 5/);
    assert.equal(lista.children.length,5);
    btn.handlers.click();
    assert.equal(requests,2);assert.equal(lista.children.length,9);
    assert.match(hud.textContent,/Lotes: 2.*Publicaciones: 9/);
    for(let i=0;i<9;i++)btn.handlers.click();
    assert.equal(lista.children.filter(x=>x.tag==='article').length,45);
    assert.equal(lista.children.filter(x=>x.textContent==='No hay más publicaciones').length,1);
    assert.equal(btn.disabled,true);assert.match(hud.textContent,/Lotes: 11.*Publicaciones: 45/);
});



test('M52 ejercicio 26: tamaños de frontera, centinela único y fin inmediato con observador',async()=>{
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/';
    const source=read(dir+'main.js');
    for(const size of [0,1,5,6,9,12,13]){
        const observers=[];
        class IntersectionObserver {
            constructor(callback){this.callback=callback;this.targets=new Set();observers.push(this);}
            observe(node){this.targets.add(node);}
            unobserve(node){this.targets.delete(node);}
            disconnect(){this.targets.clear();}
        }
        function el(tag){
            return {tag,children:[],handlers:{},classList:{toggle(){},add(){}},textContent:'',checked:false,disabled:false,
                append(...nodes){for(const n of nodes)if(n.tag==='fragment')this.children.push(...n.children);else this.children.push(n);},
                addEventListener(ev,cb){this.handlers[ev]=cb;},setAttribute(){},removeAttribute(){},focus(){}};
        }
        const lista=el('lista'),hud=el('hud'),btn=el('button'),auto=el('checkbox');auto.checked=true;
        const document={querySelector(){return lista;},getElementById(id){return {lazyHud:hud,lazyLoadMore:btn,lazyAuto:auto}[id];},
            createElement:el,createDocumentFragment(){return el('fragment');}};
        const window={IntersectionObserver,addEventListener(){}};
        let requests=0;
        const fetch=async()=>{requests++;return {ok:true,json:async()=>({content:Array.from({length:size},(_,i)=>({nombre:'A'+i,contenido:'B'}))})};};
        vm.runInNewContext(source,{document,window,IntersectionObserver,fetch,location:{protocol:'http:'}});
        await new Promise(resolve=>setImmediate(resolve));
        const [loader]=observers;
        for(let total=Math.min(5,size),batch=size?1:0;;total=Math.min(total+4,size),batch++){
            assert.match(hud.textContent,new RegExp('Lotes: '+batch+' · Publicaciones: '+total+'$'));
            const cards=lista.children.filter(n=>n.tag==='article');
            assert.equal(cards.length,total);
            assert.deepEqual(cards.map(n=>n.children[0].textContent),Array.from({length:total},(_,i)=>'A'+i));
            if(total===size){
                assert.equal(lista.children.filter(x=>x.textContent==='No hay más publicaciones').length,1);
                assert.equal(loader.targets.size,0);assert.equal(btn.disabled,true);
                break;
            }
            assert.deepEqual([...loader.targets],[cards.at(-1)]);
            loader.callback([{target:cards.at(-1),isIntersecting:false}],loader);
            assert.equal(lista.children.length,total);
            loader.callback([{target:cards.at(-1),isIntersecting:true}],loader);
            // Entrega tardía del centinela retirado: no puede sumar otro lote.
            loader.callback([{target:cards.at(-1),isIntersecting:true}],loader);
            assert.equal(lista.children.filter(n=>n.tag==='article').length,Math.min(total+4,size));
        }
        assert.equal(requests,1);
    }
});


test('M53: contrato HTTP local usa Response nativa y diferencia estado, cuerpo y cancelación',async()=>{
    const {fetchSimulado:fetch}=require('../JAVASCRIPT/Avanzado/20. Apis/modelo-api.js');
    const base='https://api.ejemplo.com/v1/';
    let r=await fetch(base+'usuarios/42');
    assert.ok(r instanceof Response);assert.equal(r.status,200);assert.equal(r.ok,true);
    assert.equal((await r.json()).nombre,'Ana López');assert.equal(r.bodyUsed,true);
    await assert.rejects(r.json(),TypeError);
    r=await fetch(base+'no-existe');assert.equal(r.status,404);assert.equal(r.ok,false);
    r=await fetch('https://otro.invalid/v1/usuarios/42');assert.equal(r.status,404);
    r=await fetch(base+'usuarios/42',{method:'POST'});assert.equal(r.status,405);assert.equal(r.headers.get('Allow'),'GET');
    r=await fetch(base+'sin-cuerpo');assert.equal(r.status,204);assert.equal(r.ok,true);assert.equal(await r.text(),'');
    r=await fetch(base+'json-invalido');assert.equal(r.ok,true);await assert.rejects(r.json(),SyntaxError);
    const controller=new AbortController();controller.abort();
    await assert.rejects(fetch(base+'usuarios/42',{signal:controller.signal}),{name:'AbortError'});
});

test('M53: POST distingue 415, 400, 422 y 201 sin reflejar secretos ni persistir',async()=>{
    const {fetchSimulado:fetch}=require('../JAVASCRIPT/Avanzado/20. Apis/modelo-api.js');
    const url='https://api.ficticia.com/productos';
    const post=(body,headers={ 'Content-Type':'application/json','Authorization':'Bearer secreto-de-prueba' })=>fetch(url,{method:'POST',headers,body});
    assert.equal((await post('{}',{})).status,415);
    assert.equal((await post('{')).status,400);
    for(const body of ['null','[]','{}','{"nombre":"A","precio":-1}','{"nombre":"A","precio":"85"}'])assert.equal((await post(body)).status,422);
    const r=await post('{"nombre":"Teclado","precio":85,"id":8}');
    assert.equal(r.status,201);assert.equal(r.headers.get('Location'),'/productos/101');
    assert.equal(r.headers.has('Authorization'),false);
    assert.deepEqual((await r.json()).recursoCreado,{nombre:'Teclado',precio:85,id:101});
    assert.equal((await fetch(url+'/101')).status,404);
    const books=await fetch('https://api.bibliotecaescolar.edu/v1/libros');
    assert.equal((await books.json()).length,2);
});

test('M53: los diez presets ejecutan las operaciones antes de resolver y el marco recibe código como dato',async()=>{
    const dir='JAVASCRIPT/Avanzado/20. Apis/';
    const {fetchSimulado}=require('../'+dir+'modelo-api.js');
    const source=read(dir+'app.js'),html=read(dir+'index.html');
    const presets=vm.runInNewContext(source+'\nCodePresets;',{document:{addEventListener(){}}});
    assert.equal(Object.keys(presets).length,10);
    for(const [name,code] of Object.entries(presets)){
        const logs=[];
        const out=Object.fromEntries(['log','warn','error','info'].map(type=>[type,(...args)=>logs.push(args.join(' '))]));
        await new Function('console','fetch','"use strict"; return (async()=>{\n'+code+'\n})();')(out,fetchSimulado);
        assert.ok(logs.length,name);
        if(name==='preset-api-1')assert.ok(logs.some(l=>l.includes('Datos JSON recibidos')));
        if(name==='preset-api-7')assert.ok(logs.some(l=>l.includes('AbortError')));
    }
    assert.match(source,/setAttribute\("sandbox", "allow-scripts"\)/);
    assert.doesNotMatch(source,/allow-same-origin/);
    assert.match(source,/connect-src 'none'/);
    assert.match(source,/event.source !== frame.contentWindow/);
    assert.match(source,/event.origin !== "null"/);
    assert.match(source,/row.textContent = value/);
    assert.match(html,/src="modelo-api\.js" defer/);
    const main=read(dir+'main.js');
    assert.doesNotMatch(main,/process\.env\.REACT_APP|console\.log\([^\n]*apiKeySegura/);
});

test('M53: solución literal de diagnóstico, paridad de dos guías y referencias del laboratorio',async()=>{
    const docs='JAVASCRIPT/Documentacion/apuntes/Avanzado/';
    const guide=read(docs+'APIs.md'),aux=read(docs+'APIS MODERNAS Y SEGURIDAD.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packed).length,70);assert.equal(packed['APIs.md'],guide);assert.equal(packed['APIS MODERNAS Y SEGURIDAD.md'],aux);
    const exercise=fences(guide).find(code=>code.includes('async function leerContrato(response)'));
    assert.ok(exercise);
    const logs=[];
    await vm.runInNewContext(exercise,{Response,AbortController,fetch,console:{log:val=>logs.push(val)}});
    assert.deepEqual(JSON.parse(JSON.stringify(logs)),[
        {estado:200,resultado:'Ana'},{estado:404,resultado:'HTTP'},{estado:204,resultado:'sin cuerpo'},
        {estado:200,resultado:'JSON inválido'},{estado:200,resultado:'datos inválidos'},'AbortError'
    ]);
    assert.match(guide,/CORS/);assert.match(guide,/no-cors/);assert.match(aux,/Material complementario/);
});


test('M54: la demostración inicial jamás toca Notification real aunque haya permiso concedido',async()=>{
    const source=read('JAVASCRIPT/Avanzado/22. Notifications/main.js');
    let accesos=0;
    const window={get Notification(){accesos++;throw Error('No debe acceder a API nativa');}};
    await vm.runInNewContext(source,{window,console:{log(){},error(){}}});
    assert.equal(accesos,0);
});

test('M54: flujo de permisos, solicitud única, fallo del constructor y texto literal',async()=>{
    const elements=new Map();let focus=null,request=0,created=0,resolve;
    function element(){
        return {children:[],events:{},classList:{add(){}},textContent:'',value:'',disabled:false,
            addEventListener(k,f){this.events[k]=f;},append(...nodes){this.children.push(...nodes);},
            replaceChildren(){this.children=[];},focus(){focus=this;}};
    }
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    class Fake {
        static permission='default';static requestPermission(){request++;return new Promise(r=>{resolve=r;});}
        constructor(){created++;throw TypeError('constructor rechazado');}
    }
    const listeners={};
    const window={isSecureContext:true,Notification:Fake,addEventListener(k,v){listeners[k]=v;}};
    const document={readyState:'complete',getElementById:by,createElement:element,addEventListener(){}};
    vm.runInNewContext(read('JAVASCRIPT/Avanzado/22. Notifications/app.js'),{window,document});
    assert.equal(request,0);assert.equal(created,0);
    assert.equal(by('btnSendNotif').disabled,true);
    const pending=by('btnRequestPerm').events.click();
    const second=by('btnRequestPerm').events.click();await second;assert.equal(request,1);
    Fake.permission='denied';resolve('denied');await pending;
    assert.equal(by('btnRequestPerm').disabled,true);assert.equal(by('btnSendNotif').disabled,true);
    assert.equal(focus,by('btnSimNotif'));assert.match(by('ntLabStatus').textContent,/denegado/);
    by('ntTitleInput').value='<img src=x onerror=alert(1)>';
    by('btnSimNotif').events.click();
    assert.match(by('ntLabStatus').textContent,/<img src=x onerror=alert\(1\)>/);
    const last=by('ntLogTerminal').children.at(-1);
    assert.match(last.children.at(-1).textContent,/<img/);assert.equal(last.innerHTML,undefined);
    Fake.permission='granted';listeners.focus();assert.equal(by('btnSendNotif').disabled,false);
    by('btnSendNotif').events.click();assert.equal(created,1);assert.match(by('ntLabStatus').textContent,/constructor rechazado/);
    window.isSecureContext=false;listeners.focus();assert.equal(by('btnRequestPerm').disabled,true);assert.equal(by('btnSendNotif').disabled,true);
    by('btnClearNtLogs').events.click();assert.equal(by('ntLogTerminal').children.length,1);
});

test('M54: laboratorio literal y paridad del lector offline',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/NOTIFICATIONS.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['NOTIFICATIONS.md'],guide);assert.equal(Object.keys(packed).length,70);
    const code=fences(guide).find(c=>c.includes('function decidirAviso('));
    const output=[];vm.runInNewContext(code,{console:{log:v=>output.push(v)}});
    assert.deepEqual(output,['intentar nativo','interno','interno','interno','interno','interno']);
    assert.match(guide,/Service Worker es ampliación posterior/);
});


test('M55: protocolo real, validación, límites, precisión y receptor del Worker',()=>{
    const dir='JAVASCRIPT/Avanzado/23. Web Workers/';
    const {calcularSumaMensaje}=require('../'+dir+'worker.js');
    for(const n of [0,1,5,1000,10_000_000]){
        const data=calcularSumaMensaje({iteraciones:n});
        assert.deepEqual(data,{ok:true,iteraciones:n,suma:n*(n-1)/2 || 0});
    }
    for(const data of [null,{}, {iteraciones:'3'}, {iteraciones:-1}, {iteraciones:1.5},{iteraciones:10_000_001},{iteraciones:Infinity}])assert.equal(calcularSumaMensaje(data).ok,false);
    const replies=[];
    class WorkerGlobalScope {postMessage(v){replies.push(v);}}
    const self=new WorkerGlobalScope();
    vm.runInNewContext(read(dir+'worker.js'),{self,WorkerGlobalScope});
    self.onmessage({data:{iteraciones:1000}});
    self.onmessage({data:{}});
    assert.equal(replies[0].suma,499500);
    assert.equal(replies[1].ok,false);
    const plainWindow={};vm.runInNewContext(read(dir+'worker.js'),{self:plainWindow});
    assert.equal(plainWindow.onmessage,undefined);
});

test('M55: controlador Blob local, errores síncronos, recepción, cancelación y descarte tardío',()=>{
    const dir='JAVASCRIPT/Avanzado/23. Web Workers/';
    const elements=new Map(),revoke=[],created=[],listeners={};let current=null,throwConstructor=false;
    function element(){
        return {events:{},children:[],textContent:'',disabled:false,valueAsNumber:1000,
            addEventListener(k,f){this.events[k]=f;},append(...nodes){this.children.push(...nodes);},
            replaceChildren(){this.children=[];},focus(){current=this;}};
    }
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    class FakeWorker {
        constructor(url){if(throwConstructor)throw Error('<b>fallo</b>');this.url=url;created.push(this);}
        postMessage(data){this.data=data;}
        terminate(){this.dead=true;}
    }
    let blob,urls=0;
    const URL={createObjectURL(value){blob=value;return 'blob:'+ ++urls;},revokeObjectURL(value){revoke.push(value);}};
    const window={Worker:FakeWorker,location:{protocol:'file:'},addEventListener(k,v){listeners[k]=v;}};
    const document={readyState:'complete',getElementById:by,createElement:element,get activeElement(){return current;}};
    const context={window,document,URL,Blob,performance,setTimeout:()=>123,clearTimeout(){}};
    vm.runInNewContext(read(dir+'worker.js')+'\n'+read(dir+'app.js'),context);
    const start=by('btnStartWorker'),cancel=by('btnTerminateWorker'),status=by('wwStatusText');
    start.focus();start.events.click();
    assert.equal(start.disabled,true);assert.equal(current,cancel);
    assert.equal(created[0].data.iteraciones,1000);
    const late=created[0].onmessage;
    cancel.events.click();assert.equal(created[0].dead,true);
    assert.equal(current,start);assert.equal(by('wwWorkerResult').textContent,'Abortado');
    late({data:{ok:true,iteraciones:1000,suma:499500}});assert.equal(by('wwWorkerResult').textContent,'Abortado');
    start.events.click();created[1].onmessage({data:{ok:true,iteraciones:1000,suma:499500}});
    assert.equal(by('wwWorkerResult').textContent,'499500');assert.match(status.textContent,/Blob local/);
    start.events.click();created[2].onmessageerror();assert.match(status.textContent,/deserializar/);
    start.events.click();listeners.pagehide();assert.equal(start.disabled,false);
    throwConstructor=true;start.events.click();assert.match(status.textContent,/<b>fallo<\/b>/);
    assert.equal(by('wwLogTerminal').children.at(-1).children.at(-1).textContent,'No se pudo iniciar: <b>fallo</b>');
    assert.equal(start.disabled,false);assert.equal(cancel.disabled,true);
    assert.deepEqual(revoke,['blob:1','blob:2','blob:3','blob:4','blob:5']);
    assert.ok(blob instanceof Blob);
    by('wwIterations').valueAsNumber=NaN;start.events.click();assert.equal(created.length,4);
    assert.equal(current,by('wwIterations'));
});

test('M55: solución literal 31C y paridad offline del diagnóstico de copia y transferencia',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/WEB WORKERS.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['WEB WORKERS.md'],guide);assert.equal(Object.keys(packed).length,70);
    const code=fences(guide).find(c=>c.includes('const original = { datos:'));
    const out=[];vm.runInNewContext(code,{structuredClone,ArrayBuffer,console:{log:(...v)=>out.push(v)}});
    assert.deepEqual(out,[[2,3,0,4],['DataCloneError']]);
    const dir='JAVASCRIPT/Ejercicios/Avanzado/Workers y XSS/';
    assert.equal(blocks(read(dir+'index.html')).at(-1),read(dir+'app.js').trim());
    assert.match(read(dir+'app.js'),/Respaldo síncrono/);
});


test('M56: modelo y almacén acotado distinguen ausencia, copia, reemplazo y borrado propio',async()=>{
    const dir='JAVASCRIPT/Avanzado/21. Cache/';
    const {NOMBRE_CACHE_M56,crearModeloCacheM56,crearAlmacenM56}=require('../'+dir+'main.js');
    const storage=crearModeloCacheM56(),base='https://m56.invalid/leccion/';
    const other=await storage.open('ajena');
    const saludo=new URL('./__cache_m56__/saludo',base).href;
    await other.put(saludo,new Response('Ajena'));
    const lab=crearAlmacenM56(storage,base);
    assert.equal(await lab.consultar(),undefined);
    assert.deepEqual(await lab.listar(),[]);
    assert.equal(await lab.borrarSaludo(),false);
    assert.equal(await lab.borrarAlmacen(),false);
    assert.deepEqual(await storage.keys(),['ajena']);
    await lab.guardar();await lab.guardar();
    assert.equal((await lab.listar()).length,2);
    assert.equal(await lab.consultar(),'Hola desde Cache M56');
    assert.equal(await lab.consultar(),'Hola desde Cache M56');
    assert.equal(await lab.borrarSaludo(),true);
    assert.equal(await lab.borrarSaludo(),false);
    assert.equal(await lab.consultar(),undefined);
    assert.equal((await lab.listar()).length,1);
    assert.equal(await lab.borrarAlmacen(),true);
    assert.deepEqual(await lab.listar(),[]);
    assert.equal(await storage.has(NOMBRE_CACHE_M56),false);
    assert.equal(await (await other.match(saludo)).text(),'Ajena');
});

test('M56: visita sin acceso nativo, error visible, serialización y modelo explícito',async()=>{
    const dir='JAVASCRIPT/Avanzado/21. Cache/';
    const elements=new Map();let focus,reads=0;
    function element(){
        return {events:{},children:[],textContent:'',disabled:false,value:'',classList:{toggle(){}},
            querySelector(){return {disabled:false};},addEventListener(k,f){this.events[k]=f;},append(...nodes){this.children.push(...nodes);},
            replaceChildren(){this.children=[];},focus(){focus=this;}};
    }
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    const window={isSecureContext:true,location:{protocol:'https:',href:'https://m56.invalid/leccion/'},
        get caches(){reads++;throw new Error('<b>denegado</b>');}};
    const document={readyState:'complete',getElementById:by,createElement:element,get activeElement(){return focus;},body:{}};
    const context={window,document,URL,Response,console};
    vm.runInNewContext(read(dir+'main.js')+'\n'+read(dir+'app.js'),context);
    assert.equal(reads,0);assert.equal(by('caCount').textContent,'—');
    const click=id=>by(id).events.click();
    by('btnCaPut').focus();await click('btnCaPut');assert.equal(reads,1);
    assert.match(by('caLabStatus').textContent,/<b>denegado<\/b>/);assert.equal(by('caCount').textContent,'—');
    assert.equal(by('btnCaPut').disabled,false);
    const log=by('caLogTerminal').children.at(-1).children.at(-1);
    assert.match(log.textContent,/<b>denegado<\/b>/);assert.equal(log.innerHTML,undefined);
    by('caModeSelect').value='model';by('caModeSelect').events.change();
    const pending=click('btnCaPut');assert.equal(by('caModeSelect').disabled,true);await click('btnCaDeleteAll');await pending;
    assert.equal(by('caCount').textContent,'2');await click('btnCaMatch');
    assert.equal(by('caHits').textContent,'1');await click('btnCaDeleteAll');await click('btnCaMatch');
    assert.equal(by('caCount').textContent,'0');assert.equal(by('caMisses').textContent,'1');assert.equal(reads,1);
});

test('M56: diagnóstico literal y paridad offline, sin limpieza global',async()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/CACHE.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['CACHE.md'],guide);assert.equal(Object.keys(packed).length,70);
    const code=fences(guide).find(c=>c.includes('const modelo = new Map();'));
    const out=[];await vm.runInNewContext(code,{Response,console:{log:(...v)=>out.push(v)}});
    assert.deepEqual(out,[['Hola'],['Hola'],[false],[true,false]]);
    const html=read('JAVASCRIPT/Avanzado/21. Cache/index.html');
    assert.doesNotMatch(html,/n !== "v2"|k !== actual \? caches\.delete/);
    assert.match(guide,/propiasAntiguas\.includes\(nombre\)/);
});

test('M56: Lab 12 no enseña eliminación global de versiones ajenas',()=>{
    const html=read('JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html');
    const code=blocks(html).find(c=>c.includes('function cachésObsoletas'));
    const context={window:{},navigator:{},document:{querySelector(){return {};}}};
    const selection=vm.runInNewContext(code+'\ncachésObsoletas;',context);
    assert.deepEqual([...selection(['app-v1','app-v2','ajena'],'app-v2',['app-v1','app-v2'])],['app-v1']);
    assert.deepEqual([...selection(['ajena'],'app-v2',[])],[]);
    assert.deepEqual([...selection(['app-v1'],'app-v2',null)],[]);
});

test('M57: worker real, precarga y control vinculados a waitUntil, alcance y caché exactos',async()=>{
    const scope='https://m57.invalid/repo/JAVASCRIPT/Avanzado/24.%20Service%20Workers/';
    const name='curso-desarrollo-web-js-m57-v1', probe=scope+'__m57_probe__';
    const events={},stores=new Map(),fetches=[];let claims=0,failInstall=false,failNetwork=false;
    const self={registration:{scope},clients:{async claim(){claims++;}},addEventListener(type,fn){events[type]=fn;}};
    const store=new Map();
    const caches={
        async open(key){assert.equal(key,name);stores.set(key,store);return {
            async addAll(urls){if(failInstall)throw Error('recurso ausente');for(const url of urls)store.set(url,new Response('precargado'));},
            async put(url,response){store.set(url,response);}
        };},
        async match(request,options){assert.equal(options.cacheName,name);return stores.get(name)?.get(request.url||request)?.clone();}
    };
    const fetch=async(request)=>{fetches.push(request.url);if(failNetwork)throw Error('sin red');return new Response('red',{status:404});};
    vm.runInNewContext(read('JAVASCRIPT/Avanzado/24. Service Workers/sw.js'),{self,caches,fetch,URL,Response});
    let pending;const waitUntil=p=>{pending=p;};
    failInstall=true;events.install({waitUntil});await assert.rejects(pending,/recurso ausente/);
    failInstall=false;events.install({waitUntil});await pending;
    assert.equal(await store.get(probe).clone().text(),'Sonda M57 desde CacheStorage');
    assert.ok(store.has(scope+'index.html'));assert.ok([...store.keys()].every(v=>v.startsWith('https://m57.invalid/repo/')));
    events.activate({waitUntil});await pending;assert.equal(claims,1);
    const ask=(url,method='GET',mode='cors')=>{
        let response;
        events.fetch({request:{url,method,mode},respondWith(p){response=p;}});
        return response;
    };
    assert.equal(ask(probe,'POST'),undefined);
    assert.equal(ask('https://other.invalid/index.html'),undefined);
    assert.equal(ask(scope+'api/private'),undefined);
    assert.equal(ask(scope+'index.html?different=1'),undefined);
    const found=await ask(probe);assert.equal(found.headers.get('X-Academy-Cache'),name);assert.equal(fetches.length,0);
    store.delete(probe);assert.equal((await ask(probe)).status,503);assert.equal(fetches.length,0);
    assert.equal((await ask(scope+'index.html')).status,404);assert.equal(fetches.length,1);
    failNetwork=true;assert.equal(await (await ask(scope+'index.html','GET','navigate')).text(),'precargado');
    assert.equal((await ask(scope+'ausente','GET','navigate')).status,503);
    assert.equal(ask('https://m57.invalid/otro/','GET','navigate'),undefined);
    let message;const port={postMessage(v){message=v;}};
    events.message({data:{tipo:'OTRO'},ports:[port]});assert.equal(message,undefined);
    events.message({data:{tipo:'PING'},ports:[port]});assert.equal(message.respuesta,'PONG');assert.equal(message.version,name);
});

test('M57: controlador no registra al visitar, distingue control, errores y modelo explícito',async()=>{
    const dir='JAVASCRIPT/Avanzado/24. Service Workers/';
    const scope='https://m57.invalid/leccion/',script=scope+'sw.js';
    const elements=new Map();let focus,reads=0,registraciones=0,borrados=0,unregistered=0;
    let reg=null,controller=null;
    function element(){
        return {events:{},children:[],textContent:'',disabled:false,value:'',classList:{toggle(){}},
            addEventListener(k,f){this.events[k]=f;},append(...nodes){this.children.push(...nodes);},
            replaceChildren(){this.children=[];},focus(){focus=this;}};
    }
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    const container={
        async getRegistration(){return reg;},
        async register(){registraciones++;throw Error('<b>rechazado</b>');},
        get controller(){return controller;}
    };
    const navigator={get serviceWorker(){reads++;return container;}};
    const window={isSecureContext:true,location:{protocol:'https:',href:scope+'index.html'},
        caches:{async delete(key){assert.equal(key,'curso-desarrollo-web-js-m57-v1');borrados++;return true;}}};
    const document={readyState:'complete',getElementById:by,createElement:element,get activeElement(){return focus;},body:{}};
    vm.runInNewContext(read(dir+'main.js')+'\n'+read(dir+'app.js'),{window,document,navigator,URL,console,setTimeout,clearTimeout});
    assert.equal(reads,0);assert.equal(registraciones,0);
    const click=id=>by(id).events.click();
    by('btnSwRegister').focus();await click('btnSwRegister');
    assert.equal(registraciones,1);assert.equal(focus,by('btnSwRegister'));
    assert.match(by('swStateText').textContent,/<b>rechazado<\/b>/);
    assert.equal(by('swLogTerminal').children.at(-1).children.at(-1).innerHTML,undefined);
    reg={scope:'https://m57.invalid/',active:{scriptURL:'https://m57.invalid/sw.js'}};
    await click('btnSwUnregister');assert.equal(borrados,0);
    assert.match(by('swStateText').textContent,/alcance superior/);
    reg={scope,active:{scriptURL:script,state:'activated'},async unregister(){unregistered++;reg=null;return true;}};
    await click('btnSwStatus');assert.match(by('swStateText').textContent,/controlador de esta página: no/);
    controller={scriptURL:script,state:'activated'};
    await click('btnSwStatus');assert.match(by('swStateText').textContent,/controlador de esta página: sí/);
    await click('btnSwUnregister');assert.equal(unregistered,1);assert.equal(borrados,1);
    const antes=reads;
    by('swModeSelect').value='model';by('swModeSelect').events.change();
    await click('btnSwMessage');assert.match(by('swStateText').textContent,/registra primero/);
    await click('btnSwRegister');await click('btnSwMessage');assert.match(by('swStateText').textContent,/PONG \(simulado\)/);
    await click('btnSwFetch');assert.match(by('swStateText').textContent,/HIT \(simulado\)/);
    await click('btnSwUnregister');assert.equal(reads,antes);assert.equal(borrados,1);
});

test('M57: guía literal y lector offline, proyecto acotado y diagnóstico de estados',()=>{
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/SERVICE WORKERS.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['SERVICE WORKERS.md'],guide);assert.equal(Object.keys(packed).length,70);
    const code=fences(guide).find(c=>c.includes('function diagnosticar('));
    assert.deepEqual(execute(code).output,[['sin registro'],['registrado sin control'],['control sin HIT'],['control + HIT']]);
    const source=read('JAVASCRIPT/Avanzado/24. Service Workers/index.html');
    assert.doesNotMatch(source,/k !== .*caches\.|caches\.match\(event\.request\)\.then/);
    assert.match(guide,/propiasAntiguas\.map\(n => caches\.delete\(n\)\)/);
    assert.match(source,/<script src="main.js" defer><\/script><script src="app.js" defer>/);
});

test('M58: salidas reales, identidades por rama y paridad offline',()=>{
    const html=read('JAVASCRIPT/Avanzado/58. Copias y referencias/index.html');
    const guide=read(docs+'OBJETOS Y DESESTRUCTURACION.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['OBJETOS Y DESESTRUCTURACION.md'],guide);assert.equal(Object.keys(packed).length,70);
    const original=blocks(html).find(c=>c.includes('const salida = [envio.ciudad'));
    assert.deepEqual(JSON.parse(execute(original,'JSON.stringify(salida)').result),['Cali','Bogotá',8,false]);
    const reto=fences(guide).find(c=>c.includes('const pedidoM58 ='));
    assert.ok(blocks(html).includes(reto.trimEnd()));
    assert.deepEqual(execute(reto).output,[[8,0,7],[false,false,true]]);
    assert.equal(execute(reto,'actualizado.auditoria.fecha="otra"; pedidoM58.auditoria.fecha').result,'otra');
    assert.equal(execute(original.replace('{ ...resto, envio: { ...envio, ciudad: "Bogotá" } }','{ ...pedido }; nuevo.envio.ciudad="Bogotá"'),'envio.ciudad').result,'Bogotá');
});

test('M59: módulo real, enlaces vivos, fábrica y solución literal',async()=>{
    const html=read('JAVASCRIPT/Avanzado/59. Modulos y cierres/index.html');
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/MODULOS ES Y ESTADO.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['MODULOS ES Y ESTADO.md'],guide);
    const {mkdtempSync,writeFileSync,rmSync}=fs;
    const temp=mkdtempSync(path.join(require('node:os').tmpdir(),'curso-m59-'));
    const {spawnSync}=require('node:child_process');
    try {
        const mod=fences(guide).find(c=>c.includes('export let llamadas = 0;'));
        const app=fences(guide).find(c=>c.includes('import { crearContador, llamadas }'));
        assert.ok(blocks(html).includes(mod.trimEnd())&&blocks(html).includes(app.trimEnd()));
        writeFileSync(path.join(temp,'contador.mjs'),mod);
        writeFileSync(path.join(temp,'app.mjs'),app);
        const run=spawnSync(process.execPath,[path.join(temp,'app.mjs')],{encoding:'utf8'});
        assert.equal(run.status,0,run.stderr);assert.equal(run.stdout.replace(/\r\n/g,'\n').trim(),'0\n1 2 11 3\n4');
        // Ejecuta el código exacto de la presentación como módulo, incluida su importación data fija.
        const original=blocks(html).find(c=>c.includes('const fuente = '));
        writeFileSync(path.join(temp,'editor.mjs'),original+'\nconsole.log(salida.join(" | "));');
        const editor=spawnSync(process.execPath,[path.join(temp,'editor.mjs')],{encoding:'utf8'});
        assert.equal(editor.status,0,editor.stderr);assert.equal(editor.stdout.trim(),'1 | 2 | 11 | 3');
    } finally {rmSync(temp,{recursive:true,force:true});}
    const reto=fences(guide).find(c=>c.includes('function crearCarrito'));
    assert.ok(blocks(html).includes(reto.trimEnd()));
    assert.deepEqual(execute(reto).output,[[1,11,0,12]]);
});

test('M60: contrato y pruebas literales detectan regresiones, conservan el error y cero',()=>{
    const html=read('JAVASCRIPT/Avanzado/60. Pruebas de comportamiento/index.html');
    const guide=read('JAVASCRIPT/Documentacion/apuntes/Intermedio/TESTING Y ARQUITECTURA.md');
    const packed=vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js')+'\nwindow.DOCS_CONTENT;',{window:{}});
    assert.equal(packed['TESTING Y ARQUITECTURA.md'],guide);
    const code=blocks(html).find(c=>c.includes('const fijo = () => 500;'));
    assert.deepEqual(JSON.parse(execute(code,'JSON.stringify(salida)').result),[true,true,true]);
    const literal=fences(guide).find(c=>c.includes('function total(n, precio)'));
    assert.ok(code.startsWith(literal.split('\n\n// El proveedor fijo')[0]));
    const reto=fences(guide).find(c=>c.includes('const fallo = new Error("Proveedor desconectado")'));
    assert.deepEqual(execute(literal+'\n'+reto).output,[[1000,0,21],[true,true,true,0]]);
    const suite=fences(guide).find(c=>c.includes("test('normal, cero y promoción'"));
    const temp=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'curso-m60-'));
    const {spawnSync}=require('node:child_process');
    try {
        fs.writeFileSync(path.join(temp,'total.test.cjs'),suite);
        const original=literal.split('\n\n// El proveedor fijo')[0];
        const run=source=>{
            fs.writeFileSync(path.join(temp,'total.cjs'),source+'\nmodule.exports = { total };');
            // Evita heredar el contexto interno del corredor padre al lanzar otro corredor.
            const env={...process.env};delete env.NODE_TEST_CONTEXT;
            return spawnSync(process.execPath,['--test','--test-reporter=tap',path.join(temp,'total.test.cjs')],{encoding:'utf8',env});
        };
        const good=run(original);assert.equal(good.status,0,good.stdout+good.stderr);
        assert.match(good.stdout,/# pass 4/);
        const zero=run(original.replace('n < 0','n <= 0'));assert.equal(zero.status,1);assert.match(zero.stdout,/not ok .*normal, cero y promoción/);
        const suma=run(original.replace('n * unitario','n + unitario'));assert.equal(suma.status,1);assert.match(suma.stdout,/not ok .*normal, cero y promoción/);
        assert.equal(run(original).status,0);
    } finally {fs.rmSync(temp,{recursive:true,force:true});}
});

test('Chrome: recorrido JS serializable dentro del script HTML sin cierre prematuro',()=>{
    // browser-smoke incorpora el código del recorrido en una etiqueta script; HTML la cierra
    // aunque el cierre literal aparente formar parte de una cadena JS.
    const source=read('scripts/js-browser-cases.cjs');
    assert.doesNotMatch(source,/<\/script\s*>/i);
    assert.doesNotThrow(()=>new vm.Script(source));
});

test('Lab 12: worker literal precarga, espera y sirve solo su caché y rutas exactas',async()=>{
    const dir='JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/';
    const scope='https://lab12.invalid/curso/'+dir;
    const name='curso-desarrollo-web-js-lab12-v2',probe=scope+'__lab12_probe__';
    const events={},store=new Map(),net=[];let claimed=0,shouldFail=false;
    const self={registration:{scope},clients:{async claim(){claimed++;}},addEventListener(type,fn){events[type]=fn;}};
    const caches={
      async open(key){assert.equal(key,name);return {
        async addAll(urls){if(shouldFail)throw Error('ausente');for(const url of urls)store.set(url,new Response('precarga'));},
        async put(url,value){store.set(url,value);}
      };},
      async match(req,opts){assert.equal(opts.cacheName,name);return store.get(req.url)?.clone();}
    };
    const fetch=async req=>{net.push(req.url);throw Error('sin red');};
    vm.runInNewContext(read(dir+'sw.js'),{URL,Response,self,caches,fetch});
    let pending;const waitUntil=p=>{pending=p;};
    shouldFail=true;events.install({waitUntil});await assert.rejects(pending,/ausente/);
    shouldFail=false;events.install({waitUntil});await pending;
    assert.equal(await store.get(probe).clone().text(),'Lab 12 desde caché propia');
    const rootURL='https://lab12.invalid/curso/';
    for(const uri of store.keys()){
      assert.ok(uri.startsWith(rootURL));
      if(uri===probe)continue;
      let relative=decodeURIComponent(uri.slice(rootURL.length));if(relative.endsWith('/'))relative+='index.html';
      assert.ok(fs.existsSync(path.join(root,relative)),uri);
    }
    events.activate({waitUntil});await pending;assert.equal(claimed,1);
    const ask=(url,method='GET')=>{let pending;events.fetch({request:{url,method},respondWith(p){pending=p;}});return pending;};
    assert.equal(ask(probe,'POST'),undefined);assert.equal(ask(scope+'arbitrario'),undefined);
    assert.equal(ask('https://ajena.invalid/index.html'),undefined);
    assert.equal((await ask(probe)).headers.get('X-Lab12-Cache'),name);
    assert.equal(await (await ask(scope+'index.html')).text(),'precarga');assert.equal(net.length,0);
    store.delete(probe);assert.equal((await ask(probe)).status,503);assert.equal(net.length,0);
    store.delete(scope+'index.html');assert.equal((await ask(scope+'index.html')).status,503);assert.equal(net.length,1);
});

test('Lab 12: controlador espera commit, protege alcance y usa feedback literal',async()=>{
    const dir='JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/';
    const scope='https://lab12.invalid/curso/'+dir,script=scope+'sw.js';
    const elements=new Map(),actions=['guardar','leer','borrar','registrar','consultar','sonda','retirar'];let focus,opens=0,reads=0,reg,regCalls=0,deletes=0,close=0,tx,record,req;
    function element(){return {events:{},dataset:{},value:'',textContent:'',disabled:false,addEventListener(k,f){this.events[k]=f;},focus(){focus=this;}};}
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    const buttons=actions.map(a=>{const b=by(a);b.dataset.lab12Action=a;return b;});
    const db={createObjectStore(){},close(){close++;},transaction(store,mode){
      assert.equal(store,'notas');
      tx={objectStore(){return {
        put(v,k){assert.equal(mode,'readwrite');assert.equal(k,'nota');record=v;return req={result:k};},
        get(k){assert.equal(mode,'readonly');assert.equal(k,'nota');return req={result:record};},
        delete(k){assert.equal(k,'nota');record=undefined;return req={};}
      };}};return tx;
    }};
    const indexedDB={open(name,version){opens++;assert.equal(name,'curso-desarrollo-web-js-lab12-v1');assert.equal(version,1);const r={result:db};queueMicrotask(()=>r.onsuccess());return r;}};
    const sw={async getRegistration(){return reg;},async register(){regCalls++;return {scope,active:{scriptURL:script}};},get controller(){return null;}};
    const navigator={get serviceWorker(){reads++;return sw;}};
    const caches={async has(){return false;},async delete(key){assert.ok(['curso-desarrollo-web-js-lab12-v1','curso-desarrollo-web-js-lab12-v2'].includes(key));deletes++;return true;}};
    const document={getElementById:by,querySelectorAll(){return buttons;}};
    vm.runInNewContext(read(dir+'lab12.js'),{document,navigator,indexedDB,caches,window:{isSecureContext:true},location:{href:scope+'index.html'},URL});
    assert.equal(opens,0);assert.equal(reads,0);
    const click=id=>by(id).events.click();
    await click('guardar');assert.match(by('lab12Status').textContent,/1 a 120/);assert.equal(opens,0);
    by('lab12Nota').value='<b>literal</b>';let done=click('guardar');
    // La solicitud de escritura se ha creado pero la transacción todavía no finaliza.
    await new Promise(resolve=>setImmediate(resolve));assert.ok(tx);assert.match(by('lab12Status').textContent,/curso/);
    assert.ok(buttons.every(b=>b.disabled));tx.oncomplete();await done;
    assert.match(by('lab12Status').textContent,/guardada/);assert.equal(close,1);assert.equal(focus,by('guardar'));
    done=click('leer');await new Promise(resolve=>setImmediate(resolve));tx.oncomplete();await done;
    assert.equal(by('lab12Status').textContent,'Nota: <b>literal</b>');assert.equal(by('lab12Status').innerHTML,undefined);
    done=click('borrar');await new Promise(resolve=>setImmediate(resolve));tx.oncomplete();await done;assert.equal(record,undefined);
    await click('sonda');assert.match(by('lab12Status').textContent,/Sin controlador propio/);
    reg={scope:'https://lab12.invalid/',active:{scriptURL:'https://lab12.invalid/sw.js'}};
    await click('retirar');assert.equal(deletes,0);assert.match(by('lab12Status').textContent,/registro superior/);
    reg={scope,installing:{scriptURL:script}};
    await click('retirar');assert.equal(deletes,0);assert.match(by('lab12Status').textContent,/termine la instalación/);
    reg=undefined;await click('registrar');assert.equal(regCalls,1);assert.match(by('lab12Status').textContent,/espera activación/);
    await click('retirar');assert.equal(deletes,2);assert.ok(buttons.every(b=>!b.disabled));
});


// Ejecuta los archivos literales del proyecto con dobles de las API; Chrome verifica el entorno real por separado.
test('PWA 16: worker espera precarga completa, versiona e intercepta únicamente URLs propias',async()=>{
    const dir='JAVASCRIPT/Proyectos/Offline Productivity PWA/',base='https://pwa.invalid/curso/',scope=base+dir.replaceAll(' ','%20');
    const name='curso-pwa-v2',old='curso-pwa-v1',probe=scope+'__pwa_probe__';
    const handlers={},cache=new Map(),deleted=[],network=[];let claims=0,fail=false;
    const self={registration:{scope},clients:{async claim(){claims++;}},addEventListener(k,fn){handlers[k]=fn;}};
    const caches={async open(n){assert.equal(n,name);return {async addAll(urls){if(fail)throw Error('recurso ausente');for(const u of urls)cache.set(u,new Response('precarga'));},async put(u,v){cache.set(u,v);}};},async delete(n){deleted.push(n);return true;},async match(req,opts){assert.equal(opts.cacheName,name);return cache.get(req.url)?.clone();}};
    vm.runInNewContext(read(dir+'sw.js'),{URL,Response,self,caches,fetch:async req=>{network.push(req.url);throw Error('sin origen');}});
    let pending;const waitUntil=p=>{pending=p;};
    fail=true;handlers.install({waitUntil});await assert.rejects(pending,/ausente/);
    assert.equal(claims,0);assert.deepEqual(deleted,[]);fail=false;handlers.install({waitUntil});await pending;
    for(const uri of cache.keys()){
        assert.ok(uri.startsWith(base));
        if(uri===probe)continue;
        let relative=decodeURIComponent(uri.slice(base.length));if(relative.endsWith('/'))relative+='index.html';
        assert.ok(fs.existsSync(path.join(root,relative)),uri);
    }
    for(const icon of ['git','html5','css3','js','node'])assert.ok(cache.has(base+'RESOURCES%20COURSE/assets/icons/'+icon+'.svg'));
    const manifest=JSON.parse(read(dir+'manifest.json'));assert.equal(manifest.start_url,'./index.html');assert.equal(manifest.scope,'./');
    for(const size of [192,512]){
        const icon=manifest.icons.find(i=>i.sizes===size+'x'+size);assert.ok(icon);
        const png=fs.readFileSync(path.join(root,dir,icon.src));assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
        assert.equal(png.readUInt32BE(16),size);assert.equal(png.readUInt32BE(20),size);
        assert.ok(cache.has(new URL(icon.src,scope).href));
    }
    handlers.activate({waitUntil});await pending;assert.deepEqual(deleted,[old]);assert.equal(claims,1);
    function ask(url,method='GET'){let p;handlers.fetch({request:{url,method},respondWith(v){p=v;}});return p;}
    assert.equal(ask(probe,'POST'),undefined);assert.equal(ask(base+'index.html'),undefined);assert.equal(ask(scope+'index.html?q=ajeno'),undefined);
    const hit=await ask(probe);assert.equal(hit.headers.get('X-PWA-Cache'),name);assert.match(await hit.text(),/caché propia/);assert.equal(network.length,0);
    assert.equal(await (await ask(scope+'app.js')).text(),'precarga');
    cache.delete(probe);assert.equal((await ask(probe)).status,503);assert.equal(network.length,0);
    cache.delete(scope+'app.js');assert.equal((await ask(scope+'app.js')).status,503);assert.deepEqual(network,[scope+'app.js']);
});
test('PWA 16: estado persistente, fallos de JSON/escritura, DOM literal y fecha límite',async()=>{
    const dir='JAVASCRIPT/Proyectos/Offline Productivity PWA/',KEY='curso_pwa_tasks_v1';
    const scope='https://pwa.invalid/curso/'+dir.replaceAll(' ','%20'),script=scope+'sw.js';
    let raw='["previa"]',wrote=0,blocked=false,now=10000,interval=null,cleared=0,registered=0,deleted=[],focused,reg,updateCalls=0;
    const elements=new Map(),workerNames=['register','status','probe','remove'];
    function element(tag=''){return {tag,dataset:{},listeners:{},children:[],value:'',textContent:'',disabled:false,attrs:{},addEventListener(k,f){this.listeners[k]=f;},focus(){focused=this;},setAttribute(k,v){this.attrs[k]=v;},append(...cs){this.children.push(...cs);},replaceChildren(){this.children=[];},querySelectorAll(sel){assert.equal(sel,'button');return this.children.flatMap(c=>c.children.filter(x=>x.tag==='button'));}};}
    const by=id=>{if(!elements.has(id))elements.set(id,element());return elements.get(id);};
    by('pwaTaskForm').reset=()=>{by('pwaTaskInput').value='';};
    const workerButtons=workerNames.map(id=>{const b=by(id);b.dataset.pwaWorker=id;return b;});
    const sw={async getRegistration(){return reg;},async register(){registered++;return reg={scope,active:{scriptURL:script},async update(){updateCalls++;return this;},async unregister(){reg=undefined;return true;}};},get controller(){return null;}};
    const window={isSecureContext:true,caches:{},addEventListener(){}};
    const caches={async has(){return false;},async delete(name){deleted.push(name);return true;}};
    const storage={getItem(k){assert.equal(k,KEY);return raw;},setItem(k,v){assert.equal(k,KEY);if(blocked)throw Error('quota');raw=v;wrote++;}};
    const context={URL,document:{getElementById:by,querySelectorAll(){return workerButtons;},createElement:element},navigator:{onLine:true,serviceWorker:sw},localStorage:storage,location:{href:scope+'index.html'},window,caches,Date:{now:()=>now},setInterval(fn,delay){assert.equal(delay,250);assert.equal(interval,null);interval=fn;return 1;},clearInterval(){cleared++;interval=null;}};
    vm.runInNewContext(read(dir+'app.js'),context);
    assert.equal(wrote,0);assert.equal(registered,0);assert.equal(by('pwaTaskList').children[0].children[0].textContent,'previa');
    const submit=task=>{by('pwaTaskInput').value=task;by('pwaTaskForm').listeners.submit({preventDefault(){}});};
    submit('   ');assert.equal(wrote,0);assert.match(by('pwaTaskStatus').textContent,/1 a 160/);
    submit('<b>literal</b>');assert.deepEqual(JSON.parse(raw),['previa','<b>literal</b>']);assert.equal(focused,by('pwaTaskInput'));
    assert.equal(by('pwaTaskList').children[1].children[0].textContent,'<b>literal</b>');assert.equal(by('pwaTaskList').children[1].children[0].innerHTML,undefined);
    blocked=true;submit('no escrita');assert.deepEqual(JSON.parse(raw),['previa','<b>literal</b>']);assert.equal(by('pwaTaskInput').value,'no escrita');assert.match(by('pwaTaskStatus').textContent,/Error al guardar/);
    blocked=false;submit('<b>literal</b>');assert.equal(JSON.parse(raw).length,3);
    by('pwaTaskList').children[1].children[1].listeners.click();assert.equal(JSON.parse(raw).length,2);assert.equal(focused,by('pwaTaskList').children[1].children[1]);
    raw='["cambio ajeno"]';submit('no sobrescribir');assert.equal(raw,'["cambio ajeno"]');assert.match(by('pwaTaskStatus').textContent,/otra pestaña/);
    by('btnPomoStart').listeners.click();assert.equal(by('btnPomoStart').textContent,'Pausar');now+=11000;interval();assert.equal(by('pomoDisplay').textContent,'24:49');
    by('btnPomoStart').listeners.click();assert.equal(interval,null);assert.equal(by('btnPomoStart').textContent,'Iniciar');
    by('btnPomoStart').listeners.click();now+=1500000;interval();assert.equal(by('pomoDisplay').textContent,'00:00');assert.equal(interval,null);assert.match(by('pomoStatus').textContent,/completada/);
    by('btnPomoReset').listeners.click();assert.equal(by('pomoDisplay').textContent,'25:00');assert.ok(cleared>=2);
    await by('probe').listeners.click();assert.match(by('swBadge').textContent,/Sin controlador propio/);
    reg={scope:'https://pwa.invalid/',active:{scriptURL:'https://pwa.invalid/sw.js'}};
    await by('remove').listeners.click();assert.deepEqual(deleted,[]);assert.match(by('swBadge').textContent,/ajeno/);
    reg=undefined;await by('register').listeners.click();assert.equal(registered,1);await by('register').listeners.click();assert.equal(updateCalls,1);
    await by('remove').listeners.click();assert.deepEqual(deleted,['curso-pwa-v2','curso-pwa-v1']);assert.equal(focused,by('remove'));
    // Nuevo documento con dato inválido: no se habilitan escrituras ni se sustituye el dato.
    raw='{"mal":true}';const count=wrote;elements.clear();
    by('pwaTaskForm').reset=()=>{by('pwaTaskInput').value='';};
    vm.runInNewContext(read(dir+'app.js'),context);
    assert.equal(by('pwaTaskInput').disabled,true);assert.equal(by('pwaTaskAdd').disabled,true);
    by('pwaTaskInput').value='nuevo';by('pwaTaskForm').listeners.submit({preventDefault(){}});
    assert.equal(raw,'{"mal":true}');assert.equal(wrote,count);assert.match(by('pwaTaskStatus').textContent,/no se pueden recuperar/i);
});

test('Proyecto 01: Calculator Pro valida conversión, operadores, desbordamiento y estado de sesión',()=>{
    const source=read('JAVASCRIPT/Proyectos/Calculator Pro/logic.js');
    const module={exports:{}};vm.runInNewContext(source,{module});
    const {operar,crearCalculadora}=module.exports;
    for(const value of ['', '  ',null,true,[],{},'abc','0x10',NaN,Infinity])assert.throws(()=>operar(value,'+',2),/Entrada numérica/);
    assert.equal(operar('2','+',3),5);assert.equal(operar(5.5,'%',2),1.5);assert.equal(operar(.1,'+',.2),.3);
    assert.throws(()=>operar(1,'/',0),/cero/);assert.throws(()=>operar(1,'%',0),/cero/);assert.throws(()=>operar(Number.MAX_VALUE,'*',2),/rango/);
    assert.throws(()=>operar(1,'^',2),/no soportado/);
    const c=crearCalculadora(),a=(action,value)=>c.action(action,value);
    a('digit','2');a('operator','+');a('digit','3');a('operator','*');a('digit','4');assert.equal(a('equal').current,'20');assert.equal(c.snapshot().history.length,2);
    a('sign');assert.equal(c.snapshot().current,'-20');a('digit','2');assert.equal(c.snapshot().current,'2');a('operator','+');a('operator','-');assert.match(a('equal').error,/segundo/);a('digit','3');assert.equal(a('equal').current,'-1');
    a('clear');a('digit','1');a('operator','/');a('digit','0');let error=a('equal');assert.match(error.error,/cero/);assert.equal(error.history.length,3);
    a('digit','5');a('memoryAdd');a('clear');assert.equal(a('memoryRecall').current,'5');a('memoryClear');assert.equal(c.snapshot().memory,0);
    a('clear');for(const d of ['1','.','2','.','3'])a('digit',d);assert.equal(c.snapshot().current,'1.23');
    a('clear');a('digit','5');a('operator','+');a('sign');a('digit','2');assert.equal(a('equal').current,'3');
    const exported=c.snapshot();exported.history.length=0;assert.equal(c.snapshot().history.length,4);
    assert.equal(crearCalculadora().snapshot().memory,0);
    const separate=crearCalculadora();separate.action('digit','5');separate.action('memoryAdd');separate.action('clear');
    separate.action('digit','3');separate.action('operator','+');separate.action('memoryRecall');assert.equal(separate.action('equal').current,'8');
    separate.action('clear');separate.action('digit','4');separate.action('operator','+');separate.action('memoryClear');separate.action('memoryRecall');separate.action('sign');separate.action('digit','2');assert.equal(separate.action('equal').current,'2');
});
test('Proyecto 02: RPG conserva invariantes, cambio de vida efectivo, instancias y fin de combate',()=>{
    const source=read('JAVASCRIPT/Proyectos/Object-Oriented RPG/logic.js');
    const module={exports:{}};vm.runInNewContext(source,{module});const {Personaje}=module.exports;
    for(const args of [[' ',10,2],[{},10,2],[42,10,2],['A',0,2],['A',10,-1],['A',Infinity,2]])assert.throws(()=>new Personaje(...args));
    const a=new Personaje('A',100,22),b=new Personaje('B',30,16);
    assert.throws(()=>a.atacar({}),/personaje/);assert.throws(()=>a.atacar(a),/otro personaje/);
    assert.throws(()=>b.recibirDanio(-1),/daño/);assert.equal(b.vida,30);
    assert.match(a.atacar(b),/22 de daño/);assert.equal(b.vida,8);assert.match(a.atacar(b),/8 de daño/);assert.equal(b.vida,0);
    assert.equal(b.estaVivo(),false);assert.throws(()=>a.atacar(b),/terminó/);assert.throws(()=>b.curar(),/derrotado/);
    a.recibirDanio(5);assert.match(a.curar(),/\+5 HP/);assert.equal(a.vida,100);assert.match(a.curar(),/\+0 HP/);
    assert.throws(()=>a.curar(),/pociones/);assert.equal(a.pociones,0);
    const h=new Personaje('Heroína',100,22),e=new Personaje('Bug',90,16);
    let turns=0;
    while(h.estaVivo()&&e.estaVivo()){h.atacar(e);if(e.estaVivo())e.atacar(h);turns++;}
    assert.equal(turns,5);assert.equal(e.vida,0);assert.equal(h.vida,36);assert.equal(h.pociones,2);
    const strong=new Personaje('Fuerte',100,100),weak=new Personaje('Débil',10,1);
    weak.atacar(strong);strong.atacar(weak);assert.equal(weak.vida,0);assert.throws(()=>weak.atacar(strong),/terminó/);
});
test('Proyectos 01 y 02: los ejemplos literales de cada guía ejecutan el modelo publicado',()=>{
    for(const [name,expected] of [
        ['Calculator Pro',['9','1.5','0.3','No se puede dividir por cero.','20']],
        ['Object-Oriented RPG',['A golpea a B por 22 de daño.','A golpea a B por 8 de daño.','false','Un personaje derrotado no puede curarse.','A usa poción (+5 HP).','A usa poción (+0 HP).']]
    ]){
        const dir='JAVASCRIPT/Proyectos/'+name+'/',out=[];
        const ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
        const md=read(dir+'documentacion/01-guia-construccion.md');
        const snippets=[...md.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];
        assert.equal(snippets.length,1);
        vm.runInContext(read(dir+'logic.js'),ctx);vm.runInContext(snippets[0][1],ctx);
        assert.deepEqual(out,expected);
    }
});


// Proyectos 03/04: contrastar los modelos publicados sin dependencias de navegador.
test('Proyecto 03: Student Manager distingue ausencia y cero; conserva arreglo y fronteras',()=>{
    const ctx=vm.createContext({});
    vm.runInContext(read('JAVASCRIPT/Proyectos/Student Manager/logic.js'),ctx);
    const S=ctx.StudentLogic, plain=value=>JSON.parse(JSON.stringify(value));
    assert.deepEqual(plain(S.parsearNotas(' 0, 8.5,10 ')),[0,8.5,10]);
    for(const texto of ['', '  ', '8,,9','8,',' , ', '0xA','1e1','-1','11','NaN','Infinity',null])assert.throws(()=>S.parsearNotas(texto));
    assert.equal(S.calcularPromedio([]),0);
    for(const notas of [null,{},[undefined],[,],[NaN],['9'],[12]])assert.throws(()=>S.calcularPromedio(notas));
    assert.equal(S.calcularPromedio([8,9,10]),9);
    for(const [nota,estado] of [[0,'Requiere refuerzo'],[6.99,'Requiere refuerzo'],[7,'Aprobado'],[8.99,'Aprobado'],[9,'Sobresaliente'],[10,'Sobresaliente']])assert.equal(S.clasificarEstudiante(nota),estado);
    for(const n of [-1,NaN,Infinity,11,'9'])assert.throws(()=>S.clasificarEstudiante(n));
    const notas=[7,8],base=[{id:'1'}];
    const result=S.agregarEstudiante(base,{nombre:' A ',materia:' B ',notas});
    assert.equal(result[1].id,'2');assert.equal(result[1].nombre,'A');assert.equal(result[1].promedio,7.5);
    notas[0]=0;assert.equal(result[1].notas[0],7);assert.equal(base.length,1);
    assert.throws(()=>S.agregarEstudiante(base,{nombre:'A',materia:'B',notas:[]}),/nota/);
    assert.throws(()=>S.agregarEstudiante(base,{nombre:{},materia:'B',notas:[7]}),/obligatorios/);
});
test('Proyecto 04: Inventory Manager valida SKU, unidades seguras y resultado finito sin mutar',()=>{
    const ctx=vm.createContext({});
    vm.runInContext(read('JAVASCRIPT/Proyectos/Inventory Manager/logic.js'),ctx);
    const I=ctx.InventoryLogic, plain=value=>JSON.parse(JSON.stringify(value));
    const base=Object.freeze([]),items=I.crearProducto(base,{sku:' a ',nombre:' X ',precio:12.5,stock:2});
    assert.deepEqual(plain(items),[{sku:'A',nombre:'X',precio:12.5,stock:2}]);
    assert.equal(base.length,0);assert.equal(I.valorTotalInventario(items),25);
    assert.throws(()=>I.crearProducto(items,{sku:'A',nombre:'duplicado',precio:1,stock:0}),/duplicado/);
    const next=I.ajustarStock(items,' a ',-1);assert.equal(next[0].stock,1);assert.equal(items[0].stock,2);
    assert.equal(I.valorTotalInventario(next),12.5);
    for(const args of [['A',-3],['X',1],['A',0],['A',1.1],['A',Number.MAX_SAFE_INTEGER]])assert.throws(()=>I.ajustarStock(items,...args));
    for(const datos of [{sku:null,nombre:'X',precio:1,stock:0},{sku:'B',nombre:'X',precio:NaN,stock:0},{sku:'B',nombre:'X',precio:1,stock:NaN},{sku:'B',nombre:'X',precio:0,stock:Number.MAX_SAFE_INTEGER+1},{sku:'B',nombre:'X',precio:Number.MAX_VALUE,stock:2}])assert.throws(()=>I.crearProducto(items,datos));
    assert.throws(()=>I.valorTotalInventario([{sku:'A',nombre:'A',precio:Number.MAX_VALUE,stock:2}]),/rango/);
});
test('Proyectos 03/04: ejemplos publicados de las guías reproducidos literalmente',()=>{
    const expected=[
        ['Student Manager','01-GUIA-CONSTRUCCION.md',['9','0','7.5 Aprobado 7 0','Cada nota debe ser un número decimal; no dejes posiciones vacías.']],
        ['Inventory Manager','01-guia-construccion.md',['A 2 1 0','12.5','Stock insuficiente para Producto.','SKU duplicado: A']]
    ];
    for(const [name,file,results] of expected){
        const root='JAVASCRIPT/Proyectos/'+name+'/',out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
        vm.runInContext(read(root+'logic.js'),ctx);
        const md=read(root+'documentacion/'+file).replace(/\r\n/g,'\n');
        const samples=[...md.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];
        assert.equal(samples.length,1);
        vm.runInContext(samples[0][1],ctx);
        assert.deepEqual(out,results);
    }
});


// Proyectos 05/06: fronteras, integridad del modelo y ejecución literal de guías.
test('Proyecto 05: Finanzas valida montos y totales enteros, conserva estado ante rechazo',()=>{
    const ctx=vm.createContext({});
    vm.runInContext(read('JAVASCRIPT/Proyectos/Finanzas APP/logic.js'),ctx);
    const F=ctx.FinanzasLogic,plain=x=>JSON.parse(JSON.stringify(x));
    for(const texto of ['50000','50.000',' 50.000 '])assert.equal(F.parsearMonto(texto),50000);
    for(const texto of ['-12','1.2','12abc','','0','1,000','9007199254740992',null])assert.throws(()=>F.parsearMonto(texto));
    const base=Object.freeze([]),a=F.agregar(base,{id:'a',concepto:'Ingreso',monto:50000,tipo:'ingreso'}),b=F.agregar(a,{id:'b',concepto:'Gasto',monto:20000,tipo:'gasto'});
    assert.equal(base.length,0);assert.equal(a.length,1);
    assert.deepEqual(plain(F.totales(b)),{ingresos:50000,gastos:20000,balance:30000,ahorro:60});
    assert.deepEqual(plain(F.totales([b[0]])),{ingresos:0,gastos:20000,balance:-20000,ahorro:0});
    assert.throws(()=>F.agregar(b,{id:'a',concepto:'Duplicado',monto:1,tipo:'gasto'}),/duplicado/);
    assert.throws(()=>F.agregar(b,{id:'c',concepto:'Fuera de rango',monto:Number.MAX_SAFE_INTEGER,tipo:'gasto'}),/rango/);
    assert.equal(b.length,2);
});
test('Proyecto 05: Finanzas recupera filas individualmente y escapa celdas CSV',()=>{
    const ctx=vm.createContext({});vm.runInContext(read('JAVASCRIPT/Proyectos/Finanzas APP/logic.js'),ctx);
    const F=ctx.FinanzasLogic;
    const row={id:1,concepto:'=1+1,"texto"',monto:12000,tipo:'ingreso',categoria:'Otros',fecha:'2026-12-28'};
    const raw=JSON.stringify([row,null,{...row,id:2,monto:'12'},{...row}]);
    const restored=F.recuperar(raw);
    assert.equal(restored.rechazados,3);assert.equal(restored.lista.length,1);assert.equal(restored.lista[0].id,'1');
    assert.equal(F.recuperar('{').error,true);assert.equal(F.recuperar('{}').error,true);assert.equal(F.recuperar(null).error,false);
    assert.equal(F.crearCSV(restored.lista),'Fecha,Concepto,Categoria,Tipo,Monto\n"2026-12-28","\'=1+1,""texto""","Otros","ingreso",12000');
});
test('Proyecto 06: Scheduler valida calendario gregoriano e intervalos semiabiertos sin mutar',()=>{
    const ctx=vm.createContext({});vm.runInContext(read('JAVASCRIPT/Proyectos/Appointment Scheduler/logic.js'),ctx);
    const S=ctx.SchedulerLogic;
    for(const fecha of ['2028-02-29','2000-02-29','2026-04-30'])assert.equal(S.fechaValida(fecha),true);
    for(const fecha of ['2026-02-29','1900-02-29','2026-04-31','0000-01-01','2026-13-01',null])assert.equal(S.fechaValida(fecha),false);
    for(const hora of ['24:00','09:60','9:00','aa'])assert.equal(S.horaValida(hora),false);
    const base=Object.freeze([]),data={titulo:'Estudio',fecha:'2028-02-29',inicio:'09:00',fin:'10:00'};
    const a=S.crearCita(base,data),b=S.crearCita(a,{...data,inicio:'10:00',fin:'11:00'});
    assert.equal(base.length,0);assert.equal(a.length,1);assert.equal(b.length,2);assert.notEqual(b[0].id,b[1].id);
    assert.throws(()=>S.crearCita(b,{...data,inicio:'09:30',fin:'10:30'}),/solapamiento/);
    assert.throws(()=>S.crearCita(b,{...data,inicio:'10:00',fin:'09:00'}),/mayor/);
    assert.throws(()=>S.crearCita(b,{...data,titulo:{}}),/título/);
    assert.equal(S.crearCita(b,{...data,fecha:'2028-03-01'}).length,3);
});
test('Proyecto 06: Scheduler distingue ausencia, JSON roto, duplicados y citas solapadas',()=>{
    const ctx=vm.createContext({});vm.runInContext(read('JAVASCRIPT/Proyectos/Appointment Scheduler/logic.js'),ctx);
    const S=ctx.SchedulerLogic;
    const row={id:'a',titulo:'Estudio',fecha:'2028-02-29',inicio:'09:00',fin:'10:00'};
    const recovered=S.recuperarCitas(JSON.stringify([row,null,{...row,id:'b',inicio:'09:30',fin:'10:30'},{...row},{...row,id:'c',inicio:'10:00',fin:'11:00'}]));
    assert.equal(recovered.rechazadas,3);assert.equal(recovered.citas.length,2);
    assert.equal(recovered.citas[0].id,'a');assert.equal(recovered.citas[1].id,'c');
    assert.equal(S.recuperarCitas('{}').error,true);assert.equal(S.recuperarCitas('{').error,true);assert.equal(S.recuperarCitas(null).error,false);
});
test('Proyectos 05/06: ejemplos literales de las guías reproducen los resultados previstos',()=>{
    for(const [name,file,expected] of [
        ['Finanzas APP','01-guia-construccion.md',['0 1 2 {"ingresos":50000,"gastos":20000,"balance":30000,"ahorro":60}','Usa dígitos o grupos de miles con punto, sin decimales.']],
        ['Appointment Scheduler','01-GUIA-CONSTRUCCION.md',['0 1 2 false','Existe un solapamiento horario el 2028-02-29 entre 09:30 y 10:30.','09:00,10:00']]
    ]){
        const dir='JAVASCRIPT/Proyectos/'+name+'/',out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
        vm.runInContext(read(dir+'logic.js'),ctx);
        const md=read(dir+'documentacion/'+file).replace(/\r\n/g,'\n');
        const snippets=[...md.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];
        assert.equal(snippets.length,1);vm.runInContext(snippets[0][1],ctx);assert.deepEqual(out,expected);
    }
});


// Doble de DOM y reloj controlado para reproducir carreras sin temporización real.
function project07and08Fixture(){
 const els=new Map(),timeouts=[],intervals=[],store=new Map();let now=0,active=null;
 function el(id=''){
  const e={id,value:'',textContent:'',children:[],hidden:false,disabled:false,dataset:{},attrs:{},style:{setProperty(){}},classList:{add(){},toggle(){}},
   replaceChildren(...rows){this.children=rows},appendChild(x){this.children.push(x)},setAttribute(key,value){this.attrs[key]=value},
   contains(node){return this.children.includes(node)},querySelectorAll(){return this.children},addEventListener(type,fn){this[type]=fn},focus(){active=this},closest(){return this}};
  return e;
 }
 const by=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const modeButtons=['exam','study','review'].map(mode=>{const e=el();e.dataset.mode=mode;return e});
 const document={getElementById:by,createElement:()=>el(),querySelectorAll:()=>modeButtons,get activeElement(){return active}};
 const context={document,performance:{now:()=>now},setTimeout:fn=>{timeouts.push(fn);return timeouts.length},setInterval:fn=>{intervals.push(fn);return intervals.length},clearInterval(){},localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}};
 context.window=context;
 return {by,context,timeouts,intervals,store,modeButtons,advance:ms=>{now+=ms}};
}
test('Proyecto 08 Algorithm: modelos y búsqueda',()=>{
 const A=require(path.join(root,'JAVASCRIPT/Proyectos/Algorithm Visualizer/logic.js'));
 for(const algo of ['bubble','selection','insertion','quick'])for(const values of [[],[1],[3,1,2,1],[-2,0,-2],[3,2,1]]){
  const original=[...values],r=A.trace(values,algo);
  assert.deepEqual(r.values,[...values].sort((a,b)=>a-b));assert.deepEqual(values,original);assert.deepEqual(r.steps.at(-1).values,r.values);
 }
 assert.equal(A.trace([8,2,5],'linear',5).found,2);const r=A.trace([8,2,5],'binary',5);assert.equal(r.found,1);assert.equal(r.prepared,true);
 assert.equal(A.trace([8,2,5],'binary',0).found,-1);assert.throws(()=>A.targetValue(''));
});
test('Proyecto 08 Algorithm: reinicio entre callback y continuación conserva datos y estado',async()=>{
 const f=project07and08Fixture(),ctx=vm.createContext(f.context);f.by('algoSelect').value='bubble';f.by('speedRange').value='140';
 for(const p of ['logic.js','app.js'])vm.runInContext(read('JAVASCRIPT/Proyectos/Algorithm Visualizer/'+p),ctx);
 const initial=f.by('algoValues').textContent;
 const run=f.by('btnStart').click();assert.equal(f.timeouts.length,1);
 f.by('btnReset').click();assert.equal(f.by('algoValues').textContent,initial);
 f.timeouts.shift()();await run;assert.equal(f.by('algoValues').textContent,initial);assert.equal(f.by('algoStatus').textContent,'Dataset inicial restaurado.');
 f.by('algoSelect').value='binary';f.by('algoSelect').change();f.by('targetVal').value='';await f.by('btnStart').click();assert.equal(f.by('algoStatus').textContent,'Escribe un valor de búsqueda.');
});
test('Proyecto 07 Quiz: puntuación, recuperación y ranking',()=>{
 const Q=require(path.join(root,'JAVASCRIPT/Proyectos/Quiz Tecnico/logic.js'));let state=Q.empty();
 for(const c of [1,1,1,0,-1])state=Q.evaluate(state,c,1,4).state;
 assert.deepEqual(state,{score:35,streak:0,correct:3,answered:5});
 assert.equal(Q.recover('null','missed',['a']).error,true);
 assert.deepEqual(Q.recover('["a","a","x"]','missed',['a']),{value:['a'],rejected:2,error:false});
 assert.equal(Q.recover('[{"name":"A","score":20},null]','rank').rejected,1);
 assert.deepEqual(Q.top5(Array.from({length:6},(_,i)=>({name:'N'+i,score:i}))).map(x=>x.score),[5,4,3,2,1]);
 assert.equal(Q.pool([{id:'a',topic:'X'}],'X','review',[]).fallback,true);assert.deepEqual(Q.updateMissed(['a'],'a',true),[]);
});
test('Proyecto 07 Quiz: tiempo absoluto, callback obsoleto y recuperación sin sobrescribir',()=>{
 const f=project07and08Fixture(),ctx=vm.createContext(f.context);
 f.by('topicFilter').value='ALL';f.store.set('curso_quiz_tecnico_missed_v1','null');
 for(const p of ['logic.js','app.js'])vm.runInContext(read('JAVASCRIPT/Proyectos/Quiz Tecnico/'+p),ctx);
 assert.match(f.by('qStorage').textContent,/refuerzo/);assert.equal(f.store.get('curso_quiz_tecnico_missed_v1'),'null');
 const old=f.intervals[0];f.advance(16000);
 f.by('optionsGrid').click({target:f.by('optionsGrid').children[1]});
 assert.match(f.by('qFeedback').textContent,/Tiempo agotado/);assert.equal(f.by('qScore').textContent,'Puntos: 0');
 f.modeButtons[1].click();assert.equal(f.by('qTimer').textContent,'📖 Sin límite');old();assert.equal(f.by('qTimer').textContent,'📖 Sin límite');
 f.by('optionsGrid').click({target:f.by('optionsGrid').children[1]});assert.match(f.by('qFeedback').textContent,/Correcto/);assert.equal(f.by('qScore').textContent,'Puntos: 10');
 f.by('optionsGrid').click({target:f.by('optionsGrid').children[1]});assert.equal(f.by('qScore').textContent,'Puntos: 10');
 assert.equal(f.store.get('curso_quiz_tecnico_missed_v1'),'null');
});
test('Proyectos 07/08: ejemplos literales reproducibles',()=>{
 for(const [dir,expected] of [
  ['Quiz Tecnico',['{"score":35,"streak":0,"correct":3,"answered":5}','a 2','true']],
  ['Algorithm Visualizer',['3,1,2,1 1,1,2,3','2 1 true','Escribe un valor de búsqueda.']]
 ]){
  const out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
  vm.runInContext(read('JAVASCRIPT/Proyectos/'+dir+'/logic.js'),ctx);
  const guide=read('JAVASCRIPT/Proyectos/'+dir+'/documentacion/01-guia-construccion.md');
  const blocks=[...guide.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];assert.equal(blocks.length,1);vm.runInContext(blocks[0][1],ctx);assert.deepEqual(out,expected);
 }
});

// Regresiones de datos no confiables y de operaciones obsoletas en proyectos 09/10.
function project09Fixture(raw, blocked = false) {
 const node={textContent:'',addEventListener(){},querySelectorAll(){return[];},classList:{toggle(){}}};
 let stored=raw,writes=0;
 const source=read('JAVASCRIPT/Proyectos/Mini Ecommerce/app.js').replace(/    renderCart\(\);\n\}\)\(\);\s*$/, '    globalThis.inspect = {cart, loadCart, saveCart, getRemainingStock, PRODUCTS, writable:()=>storageWritable};\n})();');
 const ctx={document:{getElementById:()=>node},localStorage:{getItem:()=>stored,setItem(k,v){if(blocked)throw Error('denegado');stored=v;writes++;}}};
 vm.runInNewContext(source,ctx);
 return {api:ctx.inspect,node,stored:()=>stored,writes:()=>writes};
}
function project10Fixture(initial={},blocked=false){
 const nodes=new Map(),requests=[],store=new Map(Object.entries(initial));
 function el(){return {open:false,value:'',textContent:'',innerHTML:'',children:[],addEventListener(type,fn){if(type==='close')this.closeEvent=fn;else this[type]=fn;},setAttribute(){},classList:{toggle(){}},append(...children){this.children.push(...children);},replaceChildren(...children){this.children=children;},showModal(){this.open=true;},close(){this.open=false;this.closeEvent?.();},querySelectorAll(){return[];}};}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id);};
 const ctx={console,document:{getElementById:get,querySelectorAll:()=>[],createElement:el},localStorage:{getItem:k=>store.get(k)??null,setItem(k,v){if(blocked)throw Error('denegado');store.set(k,v);}},URL,URLSearchParams,AbortController,setTimeout,clearTimeout,fetch:(url,opts)=>new Promise(resolve=>requests.push({url,signal:opts?.signal,deliver:data=>resolve({ok:true,json:async()=>data})}))};
 const source=read('JAVASCRIPT/Proyectos/Buscador de Peliculas/app.js').replace(/\/\/ Carga inicial del catálogo destacado[\s\S]*$/, 'globalThis.inspect = {readList,saveList,verDetalles,generarPosterSVG,normalizeTvmaze,LS_FAV,LS_WATCH};');
 vm.runInNewContext(source,ctx);return {api:ctx.inspect,requests,get,store};
}
test('Proyecto 09 Ecommerce: recupera por catálogo, acota y conserva copia incompatible',()=>{
 const raw=JSON.stringify([null,{id:3,qty:2,price:-100,name:'<img src=x onerror=alert(1)>'},{id:3,qty:99},{id:99,qty:3},{id:1,qty:'4'},{id:5,qty:1}]);
 const f=project09Fixture(raw);
 assert.deepEqual(JSON.parse(JSON.stringify(f.api.cart.map(({id,qty,price,name})=>({id,qty,price,name})))),[{id:3,qty:3,price:279,name:'Monitor IPS 27" QHD'},{id:5,qty:1,price:95,name:'SSD NVMe 1 TB Gen4'}]);
 assert.equal(f.api.getRemainingStock(f.api.PRODUCTS[2]),0);assert.equal(f.api.writable(),false);
 f.api.saveCart();assert.equal(f.writes(),0);assert.equal(f.stored(),raw);assert.match(f.node.textContent,/solo en esta sesión/);
 for(const invalid of ['null','{}','"texto"','{']){const bad=project09Fixture(invalid);assert.equal(bad.api.cart.length,0);assert.equal(bad.api.writable(),false);bad.api.saveCart();assert.equal(bad.stored(),invalid);}
});
test('Proyecto 09 Ecommerce: almacenamiento saludable y escritura denegada',()=>{
 const f=project09Fixture(null);assert.equal(f.writes(),0);assert.equal(f.api.writable(),true);
 f.api.cart.push({...f.api.PRODUCTS[0],qty:2});f.api.saveCart();assert.equal(f.writes(),1);assert.equal(JSON.parse(f.stored())[0].qty,2);
 const denied=project09Fixture(null,true);denied.api.cart.push({...denied.api.PRODUCTS[0],qty:1});denied.api.saveCart();assert.equal(denied.api.cart.length,1);assert.equal(denied.api.writable(),false);assert.equal(denied.stored(),null);
});
test('Proyecto 10 CineSearch: listas independientes protegen copias y releen cambios sanos',()=>{
 const raw=JSON.stringify([null,{imdbID:'tt123',Title:'Uno'},{imdbID:'tt123',Title:'Duplicado'}]);
 const f=project10Fixture({cinesearch_favorites_v1:raw});
 const {LS_FAV,LS_WATCH,readList,saveList}=f.api;
 assert.equal(readList(LS_FAV).length,1);saveList(LS_FAV,[]);assert.equal(readList(LS_FAV).length,0);assert.equal(f.store.get(LS_FAV),raw);
 saveList(LS_WATCH,[{imdbID:'tt123',Title:'Uno'}]);assert.equal(JSON.parse(f.store.get(LS_WATCH)).length,1);
 f.store.set(LS_WATCH,JSON.stringify([{imdbID:'tt456',Title:'Otra pestaña'}]));assert.equal(readList(LS_WATCH)[0].Title,'Otra pestaña');
 const denied=project10Fixture({},true);denied.api.saveList(LS_FAV,[{imdbID:'tt789',Title:'Sesión'}]);assert.equal(denied.api.readList(LS_FAV)[0].Title,'Sesión');assert.equal(denied.store.has(LS_FAV),false);
});
test('Proyecto 10 CineSearch: normalización parcial TVmaze y escape SVG',()=>{
 const f=project10Fixture(),{normalizeTvmaze,generarPosterSVG}=f.api;
 const list=normalizeTvmaze([null,{show:{id:1,name:'Serie',premiered:8,genres:['Drama',42],network:{name:'Canal'},summary:'<p>Texto</p>',rating:{average:7.5}}},{show:{id:2,name:12}}]);
 assert.equal(list.length,1);assert.equal(list[0].Network,'Canal');assert.equal(list[0].Director,undefined);assert.equal(list[0].Genre,'Drama');assert.equal(list[0].Year,'N/A');assert.equal(list[0].Plot,'Texto');assert.equal(list[0].imdbRating,'7.5');
 assert.throws(()=>normalizeTvmaze([null]));assert.throws(()=>normalizeTvmaze({}));assert.equal(normalizeTvmaze([]).length,0);
 assert.match(decodeURIComponent(generarPosterSVG('A&B','"><x>','movie')),/&quot;&gt;&lt;x&gt;/);
});
test('Proyecto 10 CineSearch: cierre y reemplazo invalidan incluso entregas que ignoran abort',async()=>{
 const f=project10Fixture();f.get('omdb-key').value='fixture';
 const first=f.api.verDetalles('tt123');assert.equal(f.get('modal-detalle').open,true);
 f.get('btn-cerrar-modal').click();assert.equal(f.requests[0].signal.aborted,true);
 f.requests[0].deliver({Response:'True',imdbID:'tt123',Title:'Tardía',Year:'2001',Plot:'X'});
 await first;assert.equal(f.get('modal-detalle').open,false);
 const previous=f.api.verDetalles('tt123'),next=f.api.verDetalles('tt456');assert.equal(f.requests[1].signal.aborted,true);
 f.requests[2].deliver({Response:'True',imdbID:'tt456',Title:'Vigente',Year:'2002',Plot:'Y'});await next;
 const modal=f.get('modal-contenido'),before=modal.children.map(x=>x.textContent);
 f.requests[1].deliver({Response:'True',imdbID:'tt123',Title:'Tardía',Year:'2001',Plot:'X'});await previous;
 assert.deepEqual(modal.children.map(x=>x.textContent),before);assert.ok(before.some(x=>x.includes('Vigente')));
});
test('Proyectos 09/10: ejemplos literales reproducibles',()=>{
 for(const [dir,expected] of [['Mini Ecommerce',['232 23 40 249']],['Buscador de Peliculas',['The Matrix','false true']]]){
  const out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
  const guide=read('JAVASCRIPT/Proyectos/'+dir+'/documentacion/01-guia-construccion.md');
  const blocks=[...guide.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];assert.equal(blocks.length,1);vm.runInContext(blocks[0][1],ctx);assert.deepEqual(out,expected);
 }
});

// Proyectos 11/12: respuestas obsoletas y CSV con identidad de registro.
function project11Fixture(){
 const nodes=new Map(),requests=[];
 function el(){return {value:'',textContent:'',innerHTML:'',children:[],addEventListener(type,fn){this[type]=fn},append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)},replaceChildren(...x){this.children=x}};}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
 const source=read('JAVASCRIPT/Proyectos/GitHub Profile Explorer/app.js').replace('  // Se puede aprender en modo offline','  globalThis.inspect={searchUser, cache};\n  // Se puede aprender en modo offline');
 const ctx={document:{getElementById:get,createElement:el},AbortController,fetch:(url,{signal})=>new Promise(resolve=>requests.push({url,signal,deliver:(data,status=200)=>resolve({ok:status>=200&&status<300,status,json:async()=>data})}))};
 vm.runInNewContext(source,ctx);return {api:ctx.inspect,get,requests};
}
function project11Deliver(f,key,partial=false){
 const repo=f.requests.find(r=>r.url.includes('/'+key+'/repos'));
 const user=f.requests.find(r=>r.url.endsWith('/'+key));
 repo.deliver([{name:'repo',stargazers_count:3}],partial?403:200);
 user.deliver({login:key,name:key,public_repos:2,followers:3});
}
test('Proyecto 11 GitHub: consulta posterior en caché invalida anterior aunque el fetch ignore abort',async()=>{
 const f=project11Fixture(),b=f.api.searchUser('bob');project11Deliver(f,'bob');await b;
 const a=f.api.searchUser('alice');await f.api.searchUser('bob');
 assert.ok(f.requests.filter(r=>r.url.includes('alice')).every(r=>r.signal.aborted));
 project11Deliver(f,'alice');await a;
 assert.match(f.get('ghProfile').children[0].textContent,/bob/);assert.equal(f.api.cache.has('alice'),false);
});
test('Proyecto 11 GitHub: fallo parcial no es lista vacía ni queda en caché',async()=>{
 const f=project11Fixture(),a=f.api.searchUser('alice');project11Deliver(f,'alice',true);await a;
 assert.match(f.get('ghStatus').textContent,/repositorios no disponibles/);assert.equal(f.api.cache.has('alice'),false);
 await f.api.searchUser('not a user');assert.match(f.get('ghStatus').textContent,/usuario válido/);assert.equal(f.requests.length,2);
});
test('Proyecto 11 GitHub: edición invalida trabajo y error de identidad muestra demo explícita',async()=>{
 const f=project11Fixture(),a=f.api.searchUser('alice');f.get('ghUser').input();project11Deliver(f,'alice');await a;
 assert.equal(f.get('ghProfile').children.length,0);
 const b=f.api.searchUser('bob');f.requests.find(r=>r.url.endsWith('/bob')).deliver({login:'otra'});f.requests.find(r=>r.url.includes('/bob/repos')).deliver([]);await b;
 assert.match(f.get('ghStatus').textContent,/DEMO local, no esa cuenta/);assert.equal(f.api.cache.has('bob'),false);
});
test('Proyecto 12 Analytics: CSV conserva pares, vacíos, comillas y negativos',()=>{
 const A=require(path.join(root,'JAVASCRIPT/Proyectos/Data Analytics Studio/logic.js'));
 const r=A.analyzeCSV('categoria,ventas\n"Primera, región",10\nMal,abc\nVacía,\n"Con ""comilla""", -5\nCero,0\n');
 assert.deepEqual(r.pairs,[{label:'Primera, región',value:10},{label:'Con "comilla"',value:-5},{label:'Cero',value:0}]);
 assert.deepEqual(r.rejected,[3,4]);assert.deepEqual(r.summary,{count:3,sum:5,avg:1.67,min:-5,max:10});
 assert.deepEqual(A.parseCSV('a,b\r\n"  uno\r\ndos  ",2'),[['a','b'],['  uno\ndos  ','2']]);
 assert.throws(()=>A.analyzeCSV('a,b\n"mal,2'),/sin cerrar/);assert.throws(()=>A.analyzeCSV('a,b\n"x"z,2'),/después/);
 assert.deepEqual(A.analyzeCSV('a,b\nSin valor,').pairs,[]);
 assert.throws(()=>A.analyzeCSV('una-columna'),/encabezado/);
 assert.throws(()=>A.analyzeCSV('a,b\nA,1e308\nB,1e308'),/rango/);
});
test('Proyecto 12 Analytics: una lectura tardía no reemplaza edición ni análisis posterior',async()=>{
 const nodes=new Map();
 function el(){return {value:'',textContent:'',children:[],disabled:false,addEventListener(type,fn){this[type]=fn},append(...rows){this.children.push(...rows)},appendChild(row){this.children.push(row)},replaceChildren(...rows){this.children=rows},getContext(){return null},focus(){}};}
 const by=id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id)};
 by('csvInput').value='a,b\nA,2';
 const context=vm.createContext({document:{getElementById:by,createElement:el},window:{MasterDataLogic:require(path.join(root,'JAVASCRIPT/Proyectos/Data Analytics Studio/logic.js'))}});
 vm.runInContext(read('JAVASCRIPT/Proyectos/Data Analytics Studio/app.js'),context);
 let resolve;by('csvFile').files=[{size:20,text:()=>new Promise(r=>{resolve=r})}];
 const old=by('csvFile').change();by('csvInput').value='a,b\nB,5';by('csvInput').input();by('btnAnalyze').click();
 resolve('a,b\nViejo,99');await old;assert.equal(by('csvInput').value,'a,b\nB,5');assert.equal(by('csvRows').children[0].children[0].textContent,'B');
 by('csvInput').value='a,b\n"mal,2';by('btnAnalyze').click();assert.equal(by('statsGrid').children.length,0);assert.equal(by('csvRows').children.length,0);assert.match(by('csvStatus').textContent,/sin cerrar/);
});
test('Proyectos 11/12: ejemplos literales reproducibles',()=>{
 for(const [dir,expected] of [['GitHub Profile Explorer',['false true','false']],['Data Analytics Studio',['A, norte|B|C','3 5 1.67','3']]]){
  const out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
  if(dir==='Data Analytics Studio')vm.runInContext(read('JAVASCRIPT/Proyectos/'+dir+'/logic.js'),ctx);
  const guide=read('JAVASCRIPT/Proyectos/'+dir+'/documentacion/01-guia-construccion.md');
  const blocks=[...guide.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];assert.equal(blocks.length,1);vm.runInContext(blocks[0][1],ctx);assert.deepEqual(out,expected);
 }
});


// Proyectos 13/14: regresión de persistencia, identidad y edición.
const project13and14Json=x=>JSON.parse(JSON.stringify(x));
function project13Fixture(raw,blocked=false){
 let saved=raw,writes=0,active=null;
 const nodes=new Map();
 function el(id=''){return {id,value:'',textContent:'',dataset:{},children:[],classList:{add(){},remove(){}},addEventListener(type,fn){this[type]=fn},setAttribute(){},querySelectorAll(){return[]},focus(){active=this}};}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el(id));return nodes.get(id)};
 const board=el();
 const ctx={structuredClone,Date:{now:()=>123},document:{getElementById:get,querySelector:()=>board,get activeElement(){return active}},localStorage:{getItem:()=>saved,setItem(k,v){if(blocked)throw Error('denegado');saved=v;writes++;}}};
 let code=read('JAVASCRIPT/Proyectos/Tablero Kanban/app.js')+'\nglobalThis.inspect={recoverBoard,moverTarea,eliminarTarea,uniqueId,get:()=>estadoKanban,writable:()=>storageWritable};';
 vm.runInNewContext(code,ctx);return {api:ctx.inspect,get,stored:()=>saved,writes:()=>writes};
}
test('Kanban protege copia parcial, recupera identidad única, mueve sin perder datos',()=>{
 const raw=JSON.stringify({pendiente:[null,{id:'1',texto:'A',prioridad:'alta'},{id:'2',texto:55}],progreso:[{id:'1',texto:'Duplicado'},{id:'3',texto:'B',prioridad:'x'}],completado:[]});
 const f=project13Fixture(raw);assert.deepEqual(project13and14Json(f.api.get()),{pendiente:[{id:'1',texto:'A',prioridad:'alta'}],progreso:[{id:'3',texto:'B',prioridad:'media'}],completado:[]});
 assert.equal(f.api.writable(),false);assert.equal(f.api.moverTarea('1','pendiente','progreso'),true);assert.equal(f.api.moverTarea('1','pendiente','completado'),false);
 assert.equal(f.api.get().progreso[1].id,'1');assert.equal(f.stored(),raw);assert.equal(f.writes(),0);
 assert.equal(f.api.moverTarea('1','__proto__','progreso'),false);
});
test('Kanban IDs tiempo repetido, persistencia sana y edición denegada',()=>{
 const f=project13Fixture(null);assert.equal(f.writes(),0);
 f.get('texto-tarea').value='Una';f.get('form-tarea').submit({preventDefault(){}});
 f.get('texto-tarea').value='Dos';f.get('form-tarea').submit({preventDefault(){}});
 assert.deepEqual(project13and14Json(f.api.get().pendiente.map(n=>n.id)),['1','123','123-1']);assert.equal(f.writes(),2);
 f.api.eliminarTarea('123','pendiente');assert.equal(JSON.parse(f.stored()).pendiente.length,2);
 const broken=project13Fixture('null');assert.equal(broken.api.writable(),false);assert.equal(broken.stored(),'null');
 const denied=project13Fixture(null,true);denied.get('texto-tarea').value='Sesión';denied.get('form-tarea').submit({preventDefault(){}});
 assert.equal(denied.api.get().pendiente.at(-1).texto,'Sesión');assert.match(denied.get('kanban-storage').textContent,/solo en esta sesión/);
});
function project14Fixture({raw=null,idb=false,rows=[],existing=true,denyWrite=false}={}){
 let saved=raw,writes=0,active,dbRows=new Map(rows.map(x=>[x.id,x])),aborts=false;
 const nodes=new Map();
 function el(id=''){return {id,value:'',textContent:'',children:[],dataset:{},attrs:{},hidden:false,disabled:false,addEventListener(type,fn){this[type]=fn},setAttribute(k,v){this.attrs[k]=v},append(...x){this.children.push(...x)},appendChild(x){this.children.push(x)},replaceChildren(...x){this.children=x},querySelectorAll(){return this.children.filter(x=>x.dataset?.id)},focus(){active=this}};}
 const get=id=>{if(!nodes.has(id))nodes.set(id,el(id));return nodes.get(id)};
 const connection={objectStoreNames:{contains:()=>existing},createObjectStore(){},close(){},transaction(store,mode){
  let tx={objectStore(){return {getAll(){return op(()=>[...dbRows.values()])},put(v){return op(()=>{dbRows.set(v.id,project13and14Json(v));return v.id})},delete(id){return op(()=>dbRows.delete(id))}}}};
  function op(fn){const req={};queueMicrotask(()=>{if(aborts&&mode==='readwrite'){tx.error=Error('abortado');tx.onabort?.();return;}req.result=fn();tx.oncomplete?.();});return req;}
  return tx;
 }};
 const indexedDB={open(){if(!idb)throw Error('bloqueado');let req={result:connection};queueMicrotask(()=>{if(!existing)req.onupgradeneeded?.({oldVersion:0});req.onsuccess?.();});return req;}};
 const context={document:{getElementById:get,createElement:el,get activeElement(){return active}},localStorage:{getItem:()=>saved,setItem(k,v){if(denyWrite)throw Error('denegado');saved=v;writes++;}},indexedDB,Date};
 const code=read('JAVASCRIPT/Proyectos/Notes Workspace/app.js').replace('setBusy(true);initialize();','setBusy(true);globalThis.ready=initialize();globalThis.inspect={get:()=>({notes,activeId,backend,dirty,busy}),normalize};');
 vm.runInNewContext(code,context);
 return {api:context.inspect,get,ready:context.ready,stored:()=>saved,writes:()=>writes,dbRows,abortWrites:()=>{aborts=true}};
}
const project14Note={id:'base',title:'Base',tag:'guia',body:'Contenido',fav:false,updatedAt:'2026-01-01T00:00:00.000Z'};
test('Notes fallback guarda, elimina y preserva vacío al recargar',async()=>{
 const f=project14Fixture({raw:JSON.stringify([project14Note])});await f.ready;
 assert.equal(f.api.get().backend,'localStorage');assert.equal(f.get('noteTitle').value,'Base');
 f.get('noteTitle').value='Editada';f.get('noteTitle').input();await f.get('btnNewNote').click();assert.equal(f.api.get().notes.length,1);assert.match(f.get('noteStatus').textContent,/Guarda o descarta/);
 await f.get('btnSaveNote').click();assert.equal(JSON.parse(f.stored())[0].title,'Editada');assert.match(f.get('noteStatus').textContent,/localStorage/);
 await f.get('btnDelNote').click();assert.equal(f.stored(),'[]');assert.equal(f.api.get().notes.length,0);
 const again=project14Fixture({raw:f.stored()});await again.ready;assert.equal(again.api.get().notes.length,0);
});
test('Notes respaldo dañado protegido y escritura fallida no promete persistencia',async()=>{
 const raw=JSON.stringify([null,project14Note]);const f=project14Fixture({raw});await f.ready;assert.equal(f.api.get().backend,'memoria');assert.equal(f.api.get().notes.length,1);await f.get('btnDelNote').click();assert.equal(f.stored(),raw);assert.equal(f.writes(),0);
 const denied=project14Fixture({raw:JSON.stringify([project14Note]),denyWrite:true});await denied.ready;await denied.get('btnFavNote').click();assert.equal(denied.api.get().backend,'memoria');assert.match(denied.get('noteStatus').textContent,/memoria/);assert.equal(JSON.parse(denied.stored())[0].fav,false);
});
test('Notes doble IndexedDB: no recrea vacía existente; si aborta, modo sesión explícito',async()=>{
 const empty=project14Fixture({idb:true});await empty.ready;assert.equal(empty.api.get().notes.length,0);
 const fresh=project14Fixture({idb:true,existing:false});await fresh.ready;assert.equal(fresh.dbRows.has('welcome'),true);
 const f=project14Fixture({idb:true,rows:[project14Note]});await f.ready;assert.equal(f.api.get().backend,'IndexedDB');f.abortWrites();await f.get('btnDelNote').click();
 assert.equal(f.dbRows.has('base'),true);assert.equal(f.api.get().notes.length,0);assert.equal(f.api.get().backend,'memoria');assert.match(f.get('noteStorage').textContent,/solo en esta sesión/);
});

test('Proyectos 13/14: ejemplos literales reproducibles',()=>{
 for(const [dir,expected] of [['Tablero Kanban',['0 1 1','0 1']],['Notes Workspace',['Inicial Editada','[]']]]){
  const out=[],ctx=vm.createContext({console:{log:(...args)=>out.push(args.join(' '))}});
  const guide=read('JAVASCRIPT/Proyectos/'+dir+'/documentacion/01-guia-construccion.md');
  const blocks=[...guide.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];assert.equal(blocks.length,1);vm.runInContext(blocks[0][1],ctx);assert.deepEqual(out,expected);
 }
});


// Proyecto 15: parser acotado, copia protegida y edición estable.
function project15Logic(){
  const ctx=vm.createContext({});
  vm.runInContext(read('JAVASCRIPT/Proyectos/Data Analytics Studio/logic.js'),ctx);
  return ctx.MasterDataLogic;
}
test('Spreadsheet: referencias, rangos invertidos y números negativos sin coerción',()=>{
  const api=project15Logic();
  const cells={A1:'10',A2:'25',A3:'15',A4:'=SUM(A3:A1)',B1:'=A4*2',B2:'=A2+A2',B3:'=4+-3',B4:'=2E-2*10',C1:'=A4',C2:'texto',C3:'=COUNT(C1:C2)',C4:'=AVERAGE(A1:A3)',D1:'=MIN(A1:A3)',D2:'=MAX(A1:A3)'};
  const expected={A4:50,B1:100,B2:50,B3:1,B4:.2,C1:50,C3:1,C4:16.67,D1:10,D2:25};
  for(const [id,value] of Object.entries(expected))assert.equal(api.evalCell(id,cells),value,id);
  assert.equal(api.evalCell('D3',{D3:'=SUM(B2:A1)',A1:'1',A2:'2',B1:'3',B2:'4'}),10);
  assert.equal(api.evalCell('D3',{D3:'=A1+2'}),2);
  assert.equal(api.evalCell('D3',{D3:'=COUNT(A1:A2)',A1:'0',A2:'texto'}),1);
});
test('Spreadsheet: propagación de ciclo, división, referencia y desbordamiento',()=>{
  const api=project15Logic();
  for(const [cells,expected] of [
    [{A1:'=B1',B1:'=A1',D1:'=A1+1'},'#CICLO!'],
    [{A1:'=1/0',D1:'=COUNT(A1:A2)'},'#DIV/0!'],
    [{D1:'=A1+E1'},'#REF!'],
    [{D1:'=SUM(E1:A1)'},'#REF!'],
    [{D1:'=Z9'},'#REF!'],
    [{A1:'1e308',D1:'=A1*2'},'#ERROR!'],
    [{A1:'1e308',A2:'1e308',D1:'=SUM(A1:A2)'},'#ERROR!'],
    [{A1:'texto',D1:'=A1+1'},'#ERROR!'],
    [{D1:'=alert(1)'},'#ERROR!'],
    [{D1:'=1+2*3'},'#ERROR!']])assert.equal(api.evalCell('D1',cells),expected);
  assert.equal(api.evalCell('A1',Object.create({A1:'99'})),'');
  assert.equal(api.evalCell('A1',{A1:'<img src=x>'}),'<img src=x>');
  // El parser CSV compartido mantiene intactas las parejas de categorías y números.
  const csv=api.analyzeCSV('Categoria,Valor\nA,10\nB,x\nC,-5\nD,');
  assert.equal(JSON.stringify(csv.pairs),JSON.stringify([{label:'A',value:10},{label:'C',value:-5}]));
  assert.equal(csv.summary.sum,5);
});
function project15Fixture(raw=null,deny=false){
  const nodes=new Map();let stored=raw,writes=0,active=null;
  function element(tag){return {tag,value:'',children:[],dataset:{},attrs:{},addEventListener(type,fn){this[type]=fn},setAttribute(k,v){this.attrs[k]=v},appendChild(child){this.children.push(child)},focusNow(){if(active!==this){const prev=active;active=this;prev?.blur?.();this.focus?.();}}};}
  const get=id=>{if(!nodes.has(id))nodes.set(id,element(id));return nodes.get(id)};
  const api=project15Logic(), ctx={window:{MasterDataLogic:api},document:{getElementById:get,createElement:element},localStorage:{getItem:()=>stored,setItem(k,v){if(deny)throw Error('denegado');stored=v;writes++;}}};
  vm.runInNewContext(read('JAVASCRIPT/Proyectos/Spreadsheet Lite/app.js'),ctx);
  const input=id=>get('sheetBody').children.flatMap(row=>row.children.slice(1).map(td=>td.children[0])).find(n=>n.dataset.cell===id);
  return {get,input,stored:()=>stored,writes:()=>writes,active:()=>active};
}
test('Spreadsheet: recálculo sin destruir elementos ni guardar al visitar, Enter y Escape',()=>{
  const fixture=project15Fixture(), a2=fixture.input('A2'), a4=fixture.input('A4'), b2=fixture.input('B2');
  assert.equal(a4.value,'50');assert.equal(fixture.input('B1').value,'100');assert.equal(fixture.writes(),0);
  a4.focusNow();assert.equal(a4.value,'=SUM(A1:A3)');a2.focusNow();assert.equal(a4.value,'50');assert.equal(fixture.writes(),0);
  a2.value='5';a2.keydown({key:'Enter',preventDefault(){}});
  assert.equal(fixture.active(),a2);assert.equal(a4.value,'30');assert.equal(fixture.input('B1').value,'60');assert.equal(fixture.writes(),1);
  a2.value='999';a2.keydown({key:'Escape',preventDefault(){}});assert.equal(a2.value,'5');b2.focusNow();
  assert.equal(fixture.active(),b2);assert.equal(fixture.input('A2'),a2);assert.equal(fixture.input('B2'),b2);assert.equal(fixture.writes(),1);
  const reloaded=project15Fixture(fixture.stored());assert.equal(reloaded.input('A4').value,'30');
  reloaded.input('A4').focusNow();assert.equal(reloaded.input('A4').value,'=SUM(A1:A3)');
});
test('Spreadsheet: copia original incompatible y escritura denegada protegidas',()=>{
  for(const raw of ['null','[1]','{','{"A1":"10","Z9":"histórica","B2":null}']){
    const fixture=project15Fixture(raw);const input=fixture.input('A1');input.focusNow();input.value='5';input.keydown({key:'Enter',preventDefault(){}});
    assert.equal(fixture.stored(),raw);assert.equal(fixture.writes(),0);assert.match(fixture.get('sheetStorage').textContent,/solo en esta sesión/);
  }
  const fixture=project15Fixture('{"A1":"10"}',true), input=fixture.input('A1');input.focusNow();input.value='9';input.keydown({key:'Enter',preventDefault(){}});
  assert.equal(fixture.stored(),'{"A1":"10"}');assert.match(fixture.get('sheetStatus').textContent,/Cambio de sesión/);
  const empty=project15Fixture('{}');assert.equal(empty.input('A1').value,'');
});
test('Spreadsheet: ejemplo literal de guía reproducible',()=>{
  const guide=read('JAVASCRIPT/Proyectos/Spreadsheet Lite/documentacion/01-GUIA-CONSTRUCCION.md');
  const blocks=[...guide.matchAll(/^\x60{3}javascript\n([\s\S]*?)^\x60{3}$/gm)];
  const out=[];assert.equal(blocks.length,1);vm.runInNewContext(blocks[0][1],{console:{log:(...args)=>out.push(args.join(' '))}});
  assert.deepEqual(out,['=SUM(A1:A3) 50','30']);
});


// Las soluciones mostradas han de coincidir con el comportamiento ejecutado en
// cada ejercicio, no solo con un inventario de 37 páginas.
test('JavaScript: 37 códigos de solucionario reproducen el script activo',()=>{
  const catalog=JSON.parse(read('RESOURCES COURSE/config/catalog.json'));
  const exercises=catalog.filter(entry=>entry.path.startsWith('JAVASCRIPT/Ejercicios/')&&entry.path.endsWith('/index.html'));
  assert.equal(exercises.length,37);
  for(const entry of exercises){
    const html=read(entry.path);
    const base=entry.path.slice(0,-'index.html'.length);
    const external=['main.js','app.js'].filter(name=>fs.existsSync(path.join(root,base+name)));
    const inline=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(match=>match[1].trim()).filter(Boolean);
    const actual=external.length?external.map(name=>read(base+name).trim()):inline;
    const solutions=[...html.matchAll(/<pre[^>]*>\s*<code[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/g)].map(match=>decode(match[1]).trim());
    assert.equal(actual.length,1,entry.path+' debe identificar un script de actividad');
    assert.ok(solutions.includes(actual[0]),entry.path+' muestra código desactualizado');
  }
});


// Ejercicio 10: comprobar el estado durante la edición y al confirmar números.
function gradeExerciseFixture(){
 const rows=[],output=[];
 function element(){
  const classes=new Set(),attrs={},listeners={};let value='';
  return {classes,attrs,listeners,validity:{badInput:false},
   get value(){return value},set value(v){value=String(v)},
   get valueAsNumber(){return value.trim()===''?NaN:Number(value)},
   classList:{add(k){classes.add(k)},toggle(k,flag){if(flag)classes.add(k);else classes.delete(k)}},
   setAttribute(k,v){attrs[k]=String(v)},removeAttribute(k){delete attrs[k]},
   addEventListener(type,fn){listeners[type]=fn},
   dispatch(type){listeners[type]?.({target:this,currentTarget:this})},
   textContent:'',className:''
  };
 }
 function createRow(){
  const row=element(),inputs=Array.from({length:3},element),status=element();
  row.querySelectorAll=()=>inputs;row.querySelector=()=>status;row.inputs=inputs;row.status=status;
  return row;
 }
 const doc={getElementById:()=>({appendChild(row){rows.push(row)}}),createElement:createRow};
 const consoleDouble={clear(){output.length=0},log(...args){output.push(args)},group(...args){output.push(args)},groupEnd(){},table(data){output.push(JSON.parse(JSON.stringify(data)))}};
 vm.runInNewContext(read('JAVASCRIPT/Ejercicios/Fundamentos/10 Nota Final Consola/main.js'),{document:doc,console:consoleDouble});
 return {rows,output};
}
function enterGrade(input,v){input.value=v;input.dispatch('input')}
test('Nota final: nueve materias, límites exactos y motivos independientes',()=>{
 const f=gradeExerciseFixture(),row=f.rows[0];
 assert.equal(f.rows.length,9);
 for(const input of row.inputs)assert.equal(input.value,'0');
 for(const [values,expected] of [[[92,8,3],'Aprobado'],[[90,7,3],'Aprobado'],[[89.99,10,4],'Reprobado: asistencia'],[[100,6.99,4],'Reprobado: promedio'],[[100,10,2],'Reprobado: trabajos']]){
   values.forEach((v,i)=>enterGrade(row.inputs[i],v));
   assert.ok(row.status.textContent.includes(expected),row.status.textContent);
 }
 assert.match(f.rows[1].status.textContent,/Reprobado: asistencia, promedio, trabajos/);
});
test('Nota final: permite edición vacía y decimal sin alterar otros campos',()=>{
 const f=gradeExerciseFixture(),row=f.rows[0],[a,p,t]=row.inputs;
 enterGrade(a,90);enterGrade(p,7);enterGrade(t,3);assert.match(row.status.textContent,/Aprobado/);
 enterGrade(p,'');assert.equal(p.value,'');assert.equal(a.value,'90');assert.equal(t.value,'3');
 assert.equal(row.status.textContent,'Pendiente: promedio');assert.equal(p.classes.has('academy-field-fail'),false);
 assert.equal(f.output.at(-1).fisica.promedio,null);
 p.dispatch('blur');assert.equal(p.value,'');assert.equal(row.status.textContent,'Pendiente: promedio');
 enterGrade(p,7.25);assert.equal(p.value,'7.25');assert.match(row.status.textContent,/Aprobado/);
 p.validity.badInput=true;enterGrade(p,'');assert.equal(p.attrs['aria-invalid'],'true');assert.equal(row.status.textContent,'Pendiente: promedio');
});
test('Nota final: normaliza solo al salir, conserva reglas de escala y texto',()=>{
 const f=gradeExerciseFixture(),row=f.rows[0],[a,p,t]=row.inputs;
 enterGrade(a,120);enterGrade(p,10.123);enterGrade(t,3.8);
 assert.equal(a.value,'120');assert.equal(p.value,'10.123');assert.equal(t.value,'3.8');
 assert.equal(row.status.textContent,'Pendiente: asistencia, promedio, trabajos');
 assert.equal(a.attrs['aria-invalid'],'true');
 a.dispatch('blur');assert.equal(a.value,'100');assert.equal(p.value,'10.123');assert.equal(t.value,'3.8');
 p.dispatch('blur');assert.equal(p.value,'10');t.dispatch('blur');assert.equal(t.value,'3');
 assert.match(row.status.textContent,/Aprobado/);assert.equal(a.attrs['aria-invalid'],undefined);
 enterGrade(a,-1);a.dispatch('blur');assert.equal(a.value,'0');assert.match(row.status.textContent,/Reprobado: asistencia/);
 enterGrade(p,7.256);p.dispatch('blur');assert.equal(p.value,'7.26');
 assert.equal(f.output.at(-1).fisica.promedio,7.26);
});


// Ejercicio 07: ejecutar la clase y el controlador reales con entradas controladas.
function calculateAdvancedExercise(op,values){
 const source=read('JAVASCRIPT/Ejercicios/Fundamentos/07 Calculadora Avanzada/main.js');
 const response={className:'',textContent:''},sol={style:{}},input={value:String(op)},pending=[...values];
 const doc={getElementById:id=>({respuesta:response,'main-sol':sol,operacion:input})[id]};
 const ctx=vm.createContext({document:doc,prompt:()=>pending.shift()??null});
 vm.runInContext(source,ctx);vm.runInContext('calculo()',ctx);
 return {text:response.textContent,classes:response.className,visible:sol.style.display,pending};
}
test('Calculadora avanzada: siete operaciones válidas, incluida raíz cúbica negativa',()=>{
 for(const [op,values,expected] of [[1,['2','3'],'2 + 3 = 5'],[2,['2','3'],'2 - 3 = -1'],[3,['2','3'],'2 × 3 = 6'],[4,['10','2'],'10 ÷ 2 = 5'],[5,['2','5'],'2 ^ 5 = 32'],[6,['81'],'La raíz cuadrada de 81 es 9'],[7,['-27'],'La raíz cúbica de -27 es -3']]){
  const r=calculateAdvancedExercise(op,values);assert.equal(r.text,expected);assert.match(r.classes,/academy-feedback-success/);assert.equal(r.visible,'block');
 }
});
test('Calculadora avanzada: operaciones indefinidas y no finitas no son éxitos',()=>{
 for(const [op,values] of [[3,['1e308','2']],[1,['1e308','1e308']],[4,['1','1e-320']],[5,['-2','0.5']],[5,['0','-1']],[5,['10','1000']],[4,['5','0']],[6,['-9']]]){
  const r=calculateAdvancedExercise(op,values);assert.match(r.classes,/academy-feedback-error/);assert.match(r.text,/Error/);assert.doesNotMatch(r.text,/(?:NaN|Infinity)/);assert.equal(r.visible,'block');
 }
});
test('Calculadora avanzada: cancelaciones, vacío, límites y cero válido',()=>{
 for(const [op,values] of [[8,[]],['',[]],[1,[null]],[4,['1','']],[5,['abc','2']],[6,['Infinity']],[7,[null]]]){
  const r=calculateAdvancedExercise(op,values);assert.match(r.classes,/academy-feedback-error/);
 }
 assert.equal(calculateAdvancedExercise(1,['0','0']).text,'0 + 0 = 0');
 assert.equal(calculateAdvancedExercise(5,['2','0']).text,'2 ^ 0 = 1');
});

// Ejercicios de configuración y HTTP: se ejecutan sus scripts reales con entradas y transporte controlados.
function focusedExercisesHarness(extra={}){
    const nodes=new Map();
    const get=id=>{
        if(!nodes.has(id))nodes.set(id,{value:'',checked:false,disabled:false,hidden:true,textContent:'',className:'',attrs:{},events:{},
            setAttribute(k,v){this.attrs[k]=String(v)},removeAttribute(k){delete this.attrs[k]},
            addEventListener(k,f){this.events[k]=f},replaceChildren(v){this.textContent=v},append(v){this.textContent+=v.textContent}});
        return nodes.get(id);
    };
    const context={document:{getElementById:get,querySelector:get,createElement:()=>({textContent:''})},...extra};
    return {get,context,run:p=>vm.runInNewContext(read(p),context)};
}
const secureConfigPath='JAVASCRIPT/Ejercicios/Fundamentos/13 Configuracion Segura/';
const coflasHttpPath='JAVASCRIPT/Ejercicios/Intermedio/08 Compañeros de Cofla Htdocs/';
test('Configuración segura: conserva cero, aplica ausencia de campo y de perfil',()=>{
    const h=focusedExercisesHarness();h.run(secureConfigPath+'app.js');
    const a=h.get('ex12a-intentos'),c=h.get('ex12a-ciudad'),p=h.get('ex12a-sin-perfil'),run=h.get('ex12a-run').events.click,out=h.get('ex12a-out');
    a.value='0';c.value='';run();assert.match(out.textContent,/Con \?\?: 0 \| Con \|\| \(error en 0\): 3.*Sin registrar/);
    a.value='2';c.value='<b>Bogotá</b>';run();assert.match(out.textContent,/Con \?\?: 2.*Ciudad: <b>Bogotá<\/b>/);
    p.checked=true;p.events.change();assert.equal(a.disabled,true);assert.equal(c.disabled,true);run();assert.match(out.textContent,/Con \?\?: 3.*Sin registrar/);
    p.checked=false;p.events.change();assert.equal(a.disabled,false);assert.equal(c.disabled,false);run();assert.match(out.textContent,/Ciudad: <b>Bogotá<\/b>/);
    a.value='';run();assert.match(out.textContent,/Con \?\?: 3/);
});
test('Configuración segura: rechaza cantidades inválidas y recupera el campo',()=>{
    const h=focusedExercisesHarness();h.run(secureConfigPath+'app.js');
    const a=h.get('ex12a-intentos'),run=h.get('ex12a-run').events.click,out=h.get('ex12a-out');
    for(const raw of ['-1','1.5','Infinity','abc','9007199254740992','0x10']){
        a.value=raw;run();assert.match(out.className,/academy-feedback-error/);assert.equal(a.attrs['aria-invalid'],'true');
    }
    a.value='9007199254740991';run();assert.match(out.className,/academy-feedback-success/);assert.equal(a.attrs['aria-invalid'],undefined);
});
test('Compañeros de Cofla: Fetch distingue HTTP, sintaxis, contrato y red; recupera datos',async ()=>{
    let response;const h=focusedExercisesHarness({fetch:async()=>typeof response==='function'?response():response});
    h.run(coflasHttpPath+'main.js');
    const btn=h.get('#getInfo'),out=h.get('.error-msg');
    for(const [fixture,pattern] of [
        [{ok:false,status:404},/HTTP 404/],[{ok:true,json:async()=>{throw new SyntaxError('x')}},/JSON inválido/],
        [{ok:true,json:async()=>({aprobados:9007199254740992,desaprobados:0})},/Datos inválidos/],
        [{ok:true,json:async()=>({aprobados:-1,desaprobados:0})},/Datos inválidos/],
        [()=>{throw new Error('red')},/No se recibió respuesta HTTP/]
    ]){
        response=fixture;await btn.events.click();assert.match(out.textContent,pattern);assert.match(out.textContent,/datos ficticios/);
        assert.equal(h.get('.aprobados').textContent,'Aprobados: 1456');assert.equal(h.get('.desaprobados').textContent,'Desaprobados: 34');
        assert.equal(btn.disabled,false);assert.equal(out.attrs['aria-busy'],'false');
    }
    response={ok:true,json:async()=>({aprobados:0,desaprobados:2})};await btn.events.click();
    assert.match(out.textContent,/correctamente mediante Fetch/);assert.equal(h.get('.aprobados').textContent,'Aprobados: 0');assert.equal(h.get('.desaprobados').textContent,'Desaprobados: 2');
});
test('Compañeros de Cofla: Axios opcional, concurrencia y recuperación',async ()=>{
    let resolve,requests=0;
    const h=focusedExercisesHarness({axios:{get:()=>{requests++;return new Promise(r=>resolve=r)}}});
    h.run(coflasHttpPath+'main.js');const btn=h.get('#getInfo'),out=h.get('.error-msg');
    const pending=btn.events.click();assert.equal(btn.disabled,true);assert.equal(out.attrs['aria-busy'],'true');
    await btn.events.click();assert.equal(requests,1);
    resolve({data:'{"aprobados":1,"desaprobados":0}'});await pending;
    assert.match(out.textContent,/correctamente mediante Axios/);assert.equal(h.get('.aprobados').textContent,'Aprobados: 1');
    h.context.axios.get=async()=>{throw {response:{status:503}}};await btn.events.click();assert.match(out.textContent,/HTTP 503.*respaldo/);
    h.context.axios.get=async()=>({data:'{'});await btn.events.click();assert.match(out.textContent,/JSON inválido.*respaldo/);
    assert.equal(btn.disabled,false);assert.equal(out.attrs['aria-busy'],'false');
});


// Regresiones de clases, estados y consultas de materias.
function phoneSubjectsFixture(name){
 const nodes=new Map(),get=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',style:{},get textContent(){return this.innerHTML},set textContent(v){this.innerHTML=v}});return nodes.get(id)};
 const context=vm.createContext({document:{getElementById:get}});vm.runInContext(read('JAVASCRIPT/Ejercicios/Fundamentos/'+name+'/main.js'),context);return {get,context,exec:js=>vm.runInContext(js,context)};
}
test('Gama alta: capacidades apagado/encendido, herencia y estado independiente',()=>{
 const h=phoneSubjectsFixture('05 Celular Nuevo');
 const out=h.exec(`const x=new CelularAltaGama("rojo","130g","5","4K","3GB","HD","720 × 1280");
 const y=new CelularAltaGama("negro","140g","5","4K","3GB","HD","720 × 1280");
 [x.grabarVideoLento(),x.reconocimientoFacial(),x.presionarBotonEncendido(),x.grabarVideoLento(),x.reconocimientoFacial(),y.grabarVideoLento(),x.presionarBotonEncendido(),x.grabarVideoLento()]`);
 assert.deepEqual(Array.from(out),['El celular está apagado','El celular está apagado','Celular Encendido','Grabando video en cámara lenta (simulación)','Reconocimiento facial simulado','El celular está apagado','Celular Apagado','El celular está apagado']);
});
test('Gama alta: tres filas en cada tabla, resultados y repetición sin duplicados',()=>{
 const h=phoneSubjectsFixture('05 Celular Nuevo');
 for(let i=0;i<2;i++){h.exec('mostrar()');for(const table of ['mobile','func','altag'])assert.equal([...h.get(table).innerHTML.matchAll(/<tr>/g)].length,3);
 assert.equal([...h.get('altag').innerHTML.matchAll(/Grabando video en cámara lenta/g)].length,3);
 assert.match(h.get('estado-premium').textContent,/apagado/);assert.equal(h.exec('celag.every(c=>!c.encendido)'),true);}
});
test('Apps: acciones inválidas sin mutación y dos instancias independientes',()=>{
 const h=phoneSubjectsFixture('06 Apps Celular Nuevo');
 const out=h.exec(`const a=new App("1","5","1MB"),b=new App("2","4","2MB"); [
 a.abrir(),a.cerrar(),a.desinstalar(),a.instalar(),a.instalar(),a.abrir(),a.abrir(),b.abrir(),a.cerrar(),a.cerrar(),a.desinstalar(),a.instalada,a.iniciada,b.instalada]`);
 assert.deepEqual(Array.from(out),['Instala la app primero.','Instala la app primero.','La app no está instalada.','App Instalada Correctamente','La app ya está instalada.','App Iniciada','La app ya está abierta.','Instala la app primero.','App Cerrada','La app ya está cerrada.','App Desinstalada Correctamente',false,false,false]);
});
test('Apps: siete identificadores, resultado y repetición',()=>{
 const h=phoneSubjectsFixture('06 Apps Celular Nuevo');
 for(let i=0;i<2;i++){h.exec('mostrar()');const table=h.get('mobile').innerHTML;assert.equal([...table.matchAll(/<tr>/g)].length,7);assert.equal([...table.matchAll(/App [1-7] ·/g)].length,7);assert.match(h.get('estado-app').textContent,/Instala la app primero/);assert.doesNotMatch(table,/academy-feedback-warning/);}
});
test('Materias: genera 12 filas, conteo coherente y no solicita desplazamiento forzado',()=>{
 const h=phoneSubjectsFixture('08 Materias y Profesores');
 for(let i=0;i<2;i++){
   h.exec('solucion()');const table=h.get('tabla-contenido').innerHTML;
   assert.equal([...table.matchAll(/<tr>/g)].length,12);
   assert.match(table,/fisica[\s\S]*Laura[\s\S]*Pedro/);
   const summary=h.get('info-alumno').innerHTML,detail=h.get('info-complete').innerHTML;
   const rows=[...summary.matchAll(/<tr>/g)].length;
   assert.match(h.get('estado-materias').textContent,new RegExp('12 materias y '+rows+' alumnos distintos'));
   assert.equal([...detail.matchAll(/<tr>/g)].length,96);
   assert.doesNotMatch(read('JAVASCRIPT/Ejercicios/Fundamentos/08 Materias y Profesores/main.js'),/scrollIntoView/);
 }
});


// Actividades de recuperación y promedio: foco tras confirmación y umbral sin redondear.
function teacherGradeFixture(source){
 let focused=null;
 function make(tag='div'){
  const attrs=new Map(),handlers=new Map(),classes=new Set();
  return {tag,children:[],hidden:false,value:'',className:'',parentElement:null,
   classList:{add(c){classes.add(c)},remove(c){classes.delete(c)},toggle(c,on){on?classes.add(c):classes.delete(c)},contains(c){return classes.has(c)}},
   setAttribute(k,v){attrs.set(k,v)},getAttribute(k){return attrs.get(k)??null},
   addEventListener(k,fn){handlers.set(k,fn)},trigger(k,e={}){handlers.get(k)?.(e)},
   append(child){child.parentElement=this;this.children.push(child)},add(option){this.children.push(option)},
   get textContent(){return this.text??''},set textContent(v){this.text=String(v);this.children=[]},
   focus(){if(!this.hidden)focused=this},querySelectorAll(tag){return this.children.flatMap(c=>(c.tag===tag?[c]:[]).concat(c.querySelectorAll?c.querySelectorAll(tag):[]))},
   open:false,showModal(){this.open=true},close(){this.open=false;this.trigger('close')}
  };
 }
 const nodes=new Map(),get=k=>{if(!nodes.has(k))nodes.set(k,make());return nodes.get(k)};
 const math=Object.create(Math);math.random=()=>0.61; // 7 en ambas notas previas.
 const ctx=vm.createContext({document:{getElementById:get,querySelector:get,createElement:make},Option:function(label,value){this.label=label;this.value=value},Math:math,console:{log(){}}});
 vm.runInContext(source,ctx);
 return {get,exec:tail=>vm.runInContext(tail,ctx),focused:()=>focused};
}
test('Recuperación docente: valida, confirma una sola vez y enfoca el resultado visible',()=>{
 const base='JAVASCRIPT/Ejercicios/Intermedio/04 Recuperacion de Materia por Docente/';
 const src=read(base+'main.js'),h=teacherGradeFixture(src),open=h.get('aceptar'),confirm=h.get('confirmar'),result=h.get('resultado'),grid=h.get('.grid-container');
 open.trigger('click');open.trigger('click');assert.equal(grid.children.length,12);
 const selects=grid.querySelectorAll('select');assert.equal(selects.length,3);
 confirm.focus();confirm.trigger('click');
 assert.equal(h.focused(),selects[0]);assert.equal(selects[0].getAttribute('aria-invalid'),'true');
 selects.forEach((s,i)=>s.value=i===1?'Semana 2':'Semana 1');
 confirm.focus();confirm.trigger('click');assert.equal(confirm.hidden,true);assert.equal(h.focused(),result);
 assert.equal(grid.querySelectorAll('select').length,0);assert.match(result.textContent,/Semanas asignadas/);
 assert.deepEqual(Array.from(h.exec('alumnos.map(a=>a.semana)')),['Semana 1','Semana 2','Semana 1']);
 open.trigger('click');confirm.trigger('click');assert.equal(grid.children.length,12);
 const html=read(base+'index.html');assert.match(html,/id="resultado" role="status" tabindex="-1"/);assert.equal(blocks(html)[0].trim(),src.trim());
});
test('Promedio docente: 7 redondeado no altera el veredicto ni oculta el valor calculado',()=>{
 const base='JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/';
 const src=read(base+'main.js'),h=teacherGradeFixture(src),input=h.get('nota'),form=h.get('.nota-form'),dialog=h.get('.modal-bg');
 for(const [raw,status,side] of [['6.997','Desaprobado','inferior'],['7','Aprobado',''],['7.003','Aprobado','superior']]){
  input.value=raw;form.trigger('submit',{preventDefault(){}});assert.equal(dialog.open,true);
  assert.equal(h.get('.resultado').textContent,status);
  const output=h.get('.promedio').textContent;assert.match(output,/Promedio: 7\.00/);
  if(side){assert.ok(output.includes(side+' a 7'));assert.ok(output.includes('sin redondear:'))}else assert.equal(output,'Promedio: 7.00');
  dialog.close();assert.equal(h.focused(),h.get('guardar'));
 }
 input.value='';form.trigger('submit',{preventDefault(){}});assert.equal(h.get('.resultado').textContent,'Error');assert.equal(h.get('.promedio').textContent,'');dialog.close();assert.equal(h.focused(),input);
 assert.equal(blocks(read(base+'index.html'))[0].trim(),src.trim());
});
test('Notas de Cofla: solo índices enteros válidos y foco respetuoso con el usuario',async ()=>{
 const base='JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/',h=lessonHarness(),d=h.context.document;
 d.querySelector=s=>h.get(s);d.body={};h.run(base+'main.js');
 const button=h.get('#aceptar'),selector=h.get('coflaEscenario'),out=h.get('.materias');
 button.focus=()=>{d.activeElement=button};
 for(const expression of ['"length"','"0"','1.5','-1','99','"constructor"']){
  const result=vm.runInNewContext('obtenerMateria('+expression+')',h.context);
  const rejected=assert.rejects(result,/La materia no existe/);
  if(h.pending.size)h.fire([...h.pending.keys()][0]); // Permite terminar también si la regresión programa un temporizador.
  await rejected;assert.equal(h.pending.size,0);
 }
 selector.value='error';d.activeElement=button;
 const failure=button.events.click();d.activeElement=d.body;await failure;
 assert.equal(d.activeElement,button);assert.equal(button.disabled,false);
 selector.value='ok';d.activeElement=button;
 const first=button.events.click();await button.events.click();assert.equal(h.pending.size,1);
 // El usuario cambia de control durante el trabajo: no se debe devolver el foco al botón.
 d.activeElement=selector;
 for(let i=0;i<5;i++){assert.equal(h.pending.size,1);h.fire([...h.pending.keys()][0]);await settle();}
 await first;assert.equal(d.activeElement,selector);assert.match(out.textContent,/Promedio General 7.80/);
 assert.equal(button.disabled,false);assert.equal(selector.disabled,false);
 // Si nadie movió el foco después de que se deshabilitó, recupera el botón.
 selector.value='ok';d.activeElement=button;
 const second=button.events.click();d.activeElement=d.body;
 for(let i=0;i<5;i++){h.fire([...h.pending.keys()][0]);await settle();}
 await second;assert.equal(d.activeElement,button);assert.match(out.textContent,/Promedio General 7.80/);
 assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
});
test('Materia pendiente: reglas, estados y diagnóstico corresponden a la solución literal',()=>{
 const base='JAVASCRIPT/Ejercicios/Intermedio/03 Materia Pendiente/',src=read(base+'main.js'),h=teacherGradeFixture(src);
 const name=h.get('nombre'),mail=h.get('mail'),subject=h.get('materia'),form=h.get('.ask form');
 name.id='nombre';mail.id='mail';subject.id='materia';
 name.value='Ana Pérez';mail.value='ana@';mail.validity={valid:false};subject.value='Física';
 form.trigger('submit',{preventDefault(){}});
 assert.equal(h.focused(),mail);assert.equal(mail.getAttribute('aria-invalid'),'true');assert.match(h.get('mail-error').textContent,/correo/);
 mail.value='ana@example.com';mail.validity.valid=true;form.trigger('submit',{preventDefault(){}});
 assert.equal(mail.getAttribute('aria-invalid'),'false');assert.equal(h.get('mail-error').textContent,'');assert.match(h.get('respuesta').textContent,/Solicitud simulada correctamente para Ana Pérez/);
 assert.equal(blocks(read(base+'index.html'))[0].trim(),src.trim());
});


// Actividades avanzadas: estados de transferencia, reloj y lienzo.
function advancedActivityHarness(htmlPath, initialDraft = null) {
 const nodes=new Map(),timers=new Map(),images=[],storage=new Map(),winEvents={},strokes=[],fills=[],draws=[],captures=new Set();
 let focused=null,time=0,serial=0,pixel='initial';
 function node(id=''){
   const attrs=new Map(),classes=new Set(),handlers=new Map();
   const n={id,children:[],attrs,handlers,style:{},dataset:{},value:'',textContent:'',classList:{
     add(...cs){cs.forEach(c=>classes.add(c))},remove(...cs){cs.forEach(c=>classes.delete(c))},contains(c){return classes.has(c)},toggle(c,v){if(v===undefined)v=!classes.has(c);v?classes.add(c):classes.delete(c);return v}
   },setAttribute(k,v){attrs.set(k,String(v))},getAttribute(k){return attrs.get(k)??null},
   addEventListener(k,fn){handlers.set(k,fn)},trigger(k,e={}){return handlers.get(k)?.({currentTarget:n,target:n,preventDefault(){},...e})},
   focus(){focused=n},click(){n.trigger('click')},closest(s){return s==='.editor'?get('.editor'):s==='.swatch'?n:null},
   matches(){return false},contains(other){return other===n||[...nodes.values()].includes(other)&&other!==get('external')},
   querySelectorAll(s){return s==='.swatch'?get('colorSwatches').children:[]}};
   return n;
 }
 const get=id=>{if(!nodes.has(id))nodes.set(id,node(id));return nodes.get(id)};
 const textures=Array.from({length:8},(_,i)=>get('.textura'+(i+1)));get('.texturas').children=textures;
 const swatchColors=['#facc15','#38bdf8','#f97316','#10b981','#fb7185','#ffffff'];
 get('colorSwatches').children=swatchColors.map((color,i)=>{const n=get('swatch'+i);n.dataset.color=color;return n});
 get('color').value='#facc15';get('lw').value='4';get('alphaRange').value='100';get('zonaHoraria').value='local';
 const canvas=get('canvas');canvas.width=760;canvas.height=440;
 const stateStack=[];
 const ctx={globalAlpha:1,fillStyle:'',strokeStyle:'',lineWidth:0,save(){stateStack.push([this.globalAlpha,this.fillStyle])},restore(){[this.globalAlpha,this.fillStyle]=stateStack.pop()},
  fillRect(){pixel=this.fillStyle;fills.push([pixel,this.globalAlpha])},getImageData(){return {pixel}},putImageData(data){pixel=data.pixel},
  beginPath(){},moveTo(){},lineTo(){},stroke(){pixel=this.strokeStyle;strokes.push(pixel)},closePath(){},drawImage(img){pixel='loaded';draws.push([img.src,this.globalAlpha])}};
 Object.assign(canvas,{getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:760,height:440}),setPointerCapture:id=>captures.add(id),hasPointerCapture:id=>captures.has(id),releasePointerCapture:id=>captures.delete(id),toDataURL:()=>'data:image/png;base64,AAAA'});
 if(initialDraft!==null)storage.set('webpaint_draft_v1',initialDraft);
 const doc={querySelector:get,getElementById:get,createElement:id=>node(id)};
 const window={addEventListener(k,fn){winEvents[k]=fn}};
 class TestDate extends Date{constructor(...args){super(...(args.length?args:['2026-12-29T00:00:00Z']))}}
 const context=vm.createContext({document:doc,window,Date:TestDate,Intl,performance:{now:()=>time},setInterval(fn,delay){const id=++serial;timers.set(id,{fn,delay});return id},clearInterval(id){timers.delete(id)},console:{log(){}},
  localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},Image:class{constructor(){this.naturalWidth=760;this.naturalHeight=440;images.push(this)}}});
 vm.runInContext(read(htmlPath+'main.js'),context);
 return {get,ctx,canvas,strokes,fills,draws,images,storage,timers,winEvents,captures,focused:()=>focused,setTime:v=>time=v,exec:expr=>vm.runInContext(expr,context),pixel:()=>pixel};
}
test('Texturizador: clic y teclado no fingen drop; selección, rechazo y cancelación',()=>{
 const base='JAVASCRIPT/Ejercicios/Avanzado/Texturizador/',h=advancedActivityHarness(base),zona=h.get('.zona'),status=h.get('estadoTransfer'),mini=h.get('.textura4');
 mini.trigger('click');assert.match(zona.style.backgroundImage,/textura4.svg/);assert.match(status.textContent,/clic; sin dataTransfer/);assert.equal(mini.getAttribute('aria-pressed'),'true');
 h.get('.textura2').trigger('keydown',{key:' '});assert.match(status.textContent,/teclado; sin dataTransfer/);assert.equal(mini.getAttribute('aria-pressed'),'false');
 const payload=new Map(),transfer={setData:(k,v)=>payload.set(k,v),getData:k=>payload.get(k)||''};
 mini.trigger('dragstart',{dataTransfer:transfer});zona.trigger('dragenter');zona.trigger('drop',{dataTransfer:transfer});mini.trigger('dragend');
 assert.match(status.textContent,/drop.*"4"/);assert.match(zona.style.backgroundImage,/textura4.svg/);assert.equal(zona.classList.contains('zona-activa'),false);
 for(const token of ['','99','1e0','https://example.org/']){
  payload.set('textura',token);zona.trigger('dragenter');zona.trigger('drop',{dataTransfer:transfer});
  assert.match(status.textContent,/no válida/);assert.match(zona.style.backgroundImage,/textura4.svg/);assert.equal(zona.classList.contains('zona-activa'),false);
 }
 mini.trigger('dragstart',{dataTransfer:transfer});zona.trigger('dragenter');mini.trigger('dragend');assert.match(status.textContent,/cancelado/);assert.equal(zona.classList.contains('zona-activa'),false);
 h.get('btnResetZona').trigger('click');assert.equal(zona.style.backgroundImage,'none');assert.equal(mini.getAttribute('aria-pressed'),'false');
 assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
});
test('Web Paint: un puntero, cancelación reversible, feedback de herramienta y atajos locales',()=>{
 const base='JAVASCRIPT/Ejercicios/Avanzado/Web Paint/',h=advancedActivityHarness(base),c=h.canvas,brush=h.get('btnBrush'),eraser=h.get('btnEraser');
 const down=(id,button=0,isPrimary=true)=>c.trigger('pointerdown',{pointerId:id,button,isPrimary,clientX:10,clientY:10});
 const move=id=>c.trigger('pointermove',{pointerId:id,clientX:20,clientY:20});
 down(1,2);assert.equal(h.strokes.length,0);down(1);move(1);move(2);down(2);assert.equal(h.strokes.length,2);
 h.winEvents.pointercancel({pointerId:2});assert.equal(h.exec('painting'),true);
 h.winEvents.pointercancel({pointerId:1});assert.equal(h.exec('painting'),false);assert.equal(h.captures.size,0);
 move(1);assert.equal(h.strokes.length,2);assert.equal(h.exec('history.length'),2);
 h.winEvents.pointerup({pointerId:1});assert.equal(h.exec('history.length'),2);
 eraser.trigger('click');assert.equal(eraser.getAttribute('aria-pressed'),'true');h.get('colorSwatches').trigger('click',{target:h.get('swatch1')});
 assert.equal(brush.getAttribute('aria-pressed'),'true');assert.equal(eraser.getAttribute('aria-pressed'),'false');assert.match(h.get('paintMode').textContent,/Modo: Pincel/);
 let prevented=false;h.winEvents.keydown({target:h.get('external'),ctrlKey:true,key:'z',preventDefault(){prevented=true}});
 assert.equal(prevented,false);assert.equal(h.exec('history.length'),2);
 h.winEvents.keydown({target:c,ctrlKey:true,key:'z',preventDefault(){prevented=true}});assert.equal(prevented,true);assert.equal(h.exec('history.length'),1);
 h.get('btnRedo').trigger('click');assert.equal(h.exec('history.length'),2);
 assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
});
test('Web Paint: fondo guardado, compatibilidad PNG, rechazo de URL y restauración tardía',()=>{
 const base='JAVASCRIPT/Ejercicios/Avanzado/Web Paint/',key='webpaint_draft_v1',png='data:image/png;base64,AAAA',h=advancedActivityHarness(base);
 h.get('color').value='#ff0000';h.get('btnFill').trigger('click');h.get('btnSaveDraft').trigger('click');
 assert.deepEqual(JSON.parse(h.storage.get(key)),{version:1,png,fondo:'#ff0000'});
 const r=advancedActivityHarness(base,h.storage.get(key));r.get('alphaRange').value='20';r.get('alphaRange').trigger('input');r.images[0].onload();
 assert.equal(r.exec('canvasBg'),'#ff0000');assert.deepEqual(r.draws,[[png,1]]);assert.equal(r.ctx.globalAlpha,0.2);
 r.get('btnEraser').trigger('click');r.canvas.trigger('pointerdown',{pointerId:1,button:0,isPrimary:true,clientX:10,clientY:10});assert.equal(r.strokes.at(-1),'#ff0000');
 const legacy=advancedActivityHarness(base,png);legacy.images[0].onload();assert.equal(legacy.exec('canvasBg'),'#0b0904');assert.match(legacy.get('paintMode').textContent,/histórico/);
 const bad=advancedActivityHarness(base,'https://example.org/image.png');assert.equal(bad.images.length,0);assert.match(bad.get('paintMode').textContent,/No se pudo leer/);
 const late=advancedActivityHarness(base,h.storage.get(key));late.get('btnClear').trigger('click');late.images[0].onload();assert.equal(late.draws.length,0);assert.equal(late.exec('canvasBg'),'#0b0904');
 const wrong=advancedActivityHarness(base,h.storage.get(key));wrong.images[0].naturalWidth=10;wrong.images[0].onload();assert.equal(wrong.draws.length,0);assert.match(wrong.get('paintMode').textContent,/incompatible/);
});
test('Reloj: UTC y Bogotá, medianoche, intervalos únicos y pausa no acumulada',()=>{
 const base='JAVASCRIPT/Ejercicios/Avanzado/Reloj/',h=advancedActivityHarness(base),zone=h.get('zonaHoraria'),format=h.get('btnFormato'),toggle=h.get('btnCronoToggle'),out=h.get('cronoDisplay');
 zone.value='UTC';zone.trigger('change');assert.equal(h.get('.hora').textContent,'00');format.trigger('click');assert.equal(h.get('.hora').textContent,'12');assert.match(h.get('.seg').textContent,/AM/);
 zone.value='America/Bogota';zone.trigger('change');assert.equal(h.get('.hora').textContent,'07');assert.match(h.get('.seg').textContent,/PM/);assert.match(h.get('relojFecha').textContent,/28/);
 assert.equal(h.timers.size,1);toggle.trigger('click');assert.equal(h.timers.size,2);
 h.setTime(1250);h.exec('renderCrono()');assert.equal(out.textContent,'00:01.2');toggle.trigger('click');assert.equal(h.timers.size,1);
 h.setTime(9000);h.exec('renderCrono()');assert.equal(out.textContent,'00:01.2');toggle.trigger('click');h.setTime(9750);h.exec('renderCrono()');assert.equal(out.textContent,'00:02.0');
 h.get('btnCronoReset').trigger('click');assert.equal(out.textContent,'00:00.0');assert.equal(h.timers.size,1);
 assert.match(read(base+'index.html'),/role="timer" aria-label="Cronómetro" aria-live="off"/);assert.equal(blocks(read(base+'index.html'))[0].trim(),read(base+'main.js').trim());
});

// Tres prácticas de Fundamentos: presupuestos decimales, inscripción y catálogo offline.
function basicsActivityHarness(folder) {
 const prefix='JAVASCRIPT/Ejercicios/Fundamentos/'+folder+'/',nodes=new Map(),all=[],queue=[];
 let focused=null;
 function make(tag='',id=''){
  const attrs=new Map(),handlers=new Map(),classes=new Set();
  const n={tag,id,attrs,handlers,children:[],style:{},value:'',textContent:'',className:'',innerHTML:'',options:[],selectedIndex:0,
   classList:{add(...cs){cs.forEach(c=>classes.add(c))},remove(...cs){cs.forEach(c=>classes.delete(c))},contains(c){return classes.has(c)}},
   setAttribute(k,v){attrs.set(k,String(v))},getAttribute:k=>attrs.get(k)??null,removeAttribute:k=>attrs.delete(k),
   addEventListener(k,fn){handlers.set(k,fn)},trigger(k,e={}){return handlers.get(k)?.({target:n,currentTarget:n,preventDefault(){},...e})},
   appendChild(el){if(el.tag==='fragment')n.children.push(...el.children);else n.children.push(el);return el},
   replaceChildren(...cs){n.children=[...cs]},focus(){focused=n},reset(){get('nombre').value='';get('materia').value=''},
   querySelector(s){return s==='.flex-item'?n.children.find(c=>c.classList.contains('flex-item')):null}};
  all.push(n);return n;
 }
 const get=id=>{if(!nodes.has(id))nodes.set(id,make('',id));return nodes.get(id)};
 get('materia').options=[{textContent:'Matemáticas'}];get('.send-button').value='Confirmar selección';
 const doc={getElementById:get,querySelector:get,createElement:tag=>make(tag),createDocumentFragment:()=>make('fragment'),
  querySelectorAll:s=>s==='.flex-item.selected'?all.filter(n=>n.classList.contains('flex-item')&&n.classList.contains('selected')):[]};
 const context=vm.createContext({document:doc,prompt:()=>queue.shift()});
 vm.runInContext(read(prefix+'main.js'),context);
 return {get,queue,focused:()=>focused,exec:s=>vm.runInContext(s,context),prefix};
}

test('Helados: presupuesto decimal completo, empate, límites y vuelto en centavos',()=>{
 const h=basicsActivityHarness('01 Helados y Precios');
 const valid=[['0',0],['0.59',59],['.6',60],['0,60',60],['1',100],['1.60',160],['1.70',170],['1.80',180],['2.90',290],['3.01',301],['90071992547409.91',9007199254740991]];
 for(const [input,amount] of valid)assert.equal(h.exec('leerPresupuesto('+JSON.stringify(input)+')'),amount,input);
 for(const input of [null,'',' ','-1','1e3','0x10','1.234','1 USD','90071992547409.92','Infinity'])assert.equal(h.exec('leerPresupuesto('+JSON.stringify(input)+')'),null,input);
 assert.equal(h.exec('mostrarUSD(9007199254740991)'),'90071992547409.91');
 for(const [c,name] of [[59,'ningún'],[60,'agua'],[100,'crema'],[160,'heladix'],[170,'heladovich'],[180,'helardo'],[290,'confites o el pote']])assert.ok(h.exec('recomendarHelado("Cofla",'+c+')').includes(name),String(c));
 h.queue.push('0.59','1e3','3,01');h.exec('solucion()');
 assert.match(h.get('roberto_helado').className,/warning/);assert.match(h.get('pedro_helado').className,/error/);assert.match(h.get('cofla_helado').textContent,/0\.11 USD/);
 assert.equal(blocks(read(h.prefix+'index.html'))[0].trim(),read(h.prefix+'main.js').trim());
});

test('Inscripción: errores enfocados, normalización, cupo y estado anterior/posterior',()=>{
 const h=basicsActivityHarness('09 Inscripción de Materias'),n=h.get('nombre'),m=h.get('materia'),r=h.get('resultado'),form=h.get('inscripcion-form');
 function enroll(name,subject){n.value=name;m.value=subject;form.trigger('submit')}
 enroll('','');assert.equal(h.focused(),n);assert.equal(n.getAttribute('aria-invalid'),'true');assert.equal(m.getAttribute('aria-invalid'),'true');
 n.trigger('input');assert.equal(n.getAttribute('aria-invalid'),null);
 enroll('Ana','constructor');assert.equal(h.focused(),m);assert.match(r.textContent,/materia válida/);assert.equal(h.exec('materias.matematicas.length'),9);
 enroll(' JUAN ','matematicas');assert.match(r.className,/warning/);assert.equal(h.exec('materias.matematicas.length'),9);
 enroll('José','matematicas');assert.match(r.className,/success/);
 enroll('Jose\u0301','matematicas');assert.match(r.className,/warning/);assert.equal(h.exec('materias.matematicas.length'),10);
 for(let i=0;i<11;i++){enroll('Alumno '+i,'matematicas');assert.match(r.className,/success/)}
 assert.equal(h.exec('materias.matematicas.length'),21);assert.equal(h.exec('materias.matematicas[0]'),'Carlos');
 enroll('Rechazado','matematicas');assert.match(r.textContent,/Cupo lleno/);assert.equal(h.exec('materias.matematicas.length'),21);
 assert.equal(h.get('after').children.length,0);
 assert.equal(blocks(read(h.prefix+'index.html'))[0].trim(),read(h.prefix+'main.js').trim());
});

test('Llaves: veinte identificadores válidos, teclado, selección única y envío simulado',()=>{
 const h=basicsActivityHarness('12 La LLave Correcta'),cards=h.get('.flex-container').children,form=h.get('keyForm');
 assert.equal(cards.length,20);
 const ids=cards.map(c=>c.innerHTML.match(/<h3 id="([^"]+)"/)?.[1]);assert.equal(new Set(ids).size,20);assert.ok(ids.every(id=>/^modelo-\d+$/.test(id)));
 assert.ok(cards.every(c=>c.innerHTML.includes('data:image/svg+xml;utf8,')));
 form.trigger('submit');assert.equal(h.focused(),cards[0]);assert.match(h.get('resultBox').textContent,/Enter o Espacio/);
 cards[0].trigger('keydown',{key:'Enter'});cards[19].trigger('keydown',{key:' '});
 assert.equal(cards[0].getAttribute('aria-pressed'),'false');assert.equal(cards[19].getAttribute('aria-pressed'),'true');assert.equal(h.get('.key-data').value,'Modelo 1020');
 form.trigger('submit');assert.match(h.get('resultBox').textContent,/Simulación local.*Modelo 1020/);
 assert.equal(blocks(read(h.prefix+'index.html'))[0].trim(),read(h.prefix+'main.js').trim());
});

// Regresión individual: visor y carga de archivos de la actividad Galería.
const galleryPath = "JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/";
function galleryHarness(){
 const source = read(galleryPath + "main.js");
 const nodes=new Map(),reads=[],decodes=[],timers=[];
 let active=null;
 function emitter(){const events=new Map();return {addEventListener(name,fn){const prev=events.get(name)||[];events.set(name,[...prev,fn])},fire(name,extra={}){const evt={target:this,currentTarget:this,preventDefault(){},stopPropagation(){},...extra};for(const fn of events.get(name)||[])fn(evt)}}}
 function make(tag,id=''){
  const attrs=new Map();
  const el={...emitter(),tag,id,className:'',dataset:{},children:[],parent:null,textContent:'',value:'',hidden:false,open:false,
   appendChild(child){child.parent=this;this.children.push(child);return child},replaceChildren(){this.children.forEach(c=>c.parent=null);this.children=[]},
   remove(){if(this.parent)this.parent.children=this.parent.children.filter(c=>c!==this);this.parent=null},
   contains(child){return this===child||this.children.some(c=>c.contains(child))},querySelector(sel){return this.children.find(c=>c.classList.contains(sel.slice(1)))||this.children.map(c=>c.querySelector(sel)).find(Boolean)},
   setAttribute(k,v){attrs.set(k,String(v))},getAttribute(k){return attrs.get(k)||null},removeAttribute(k){attrs.delete(k);delete this[k]},
   focus(){active=this},showModal(){this.open=true},close(){this.open=false},click(){this.fire('click')}};
  Object.defineProperty(el,'isConnected',{get(){return Boolean(el.parent)||!!el.id}});
  el.classList={contains:s=>el.className.split(/\s+/).includes(s),add:s=>{if(!el.classList.contains(s))el.className+=' '+s},remove:s=>{el.className=el.className.split(/\s+/).filter(c=>c!==s).join(' ')}};
  return el;
 }
 function get(id){if(!nodes.has(id))nodes.set(id,make('div',id));return nodes.get(id)}
 const doc={getElementById:get,querySelector:get,createElement:tag=>make(tag),get activeElement(){return active}};
 class Reader {constructor(){Object.assign(this,emitter());reads.push(this)}readAsDataURL(file){this.file=file}}
 class Image {constructor(){Object.assign(this,emitter());decodes.push(this)}}
 vm.runInNewContext(source,{document:doc,window:emitter(),FileReader:Reader,Image,Blob,console:{log(){},warn(){},error(){}},setTimeout(fn){timers.push(fn)}});
 const file=(name,type='image/png',size=4,lastModified=1)=>({name,type,size,lastModified});
 const choose=(...files)=>get('archivo').fire('change',{target:{files}});
 const resolveRead=(i,result='data:image/png;base64,iVBORw0KGgo=')=>{reads[i].result=result;reads[i].fire('load')};
 return {get,doc,reads,decodes,timers,file,choose,read:resolveRead,cards:()=>get('.resultado').children,count:()=>Number(get('contadorFotos').textContent),status:()=>get('avisoGaleria').textContent};
}
test('Galería: MIME declarado, decodificación, reserva, duplicados y generación',()=>{
 const h=galleryHarness(),a=h.file('a.png');
 h.choose(h.file('texto.txt','text/plain'),h.file('empty.png','image/png',0));assert.equal(h.reads.length,0);
 h.choose(a,a);assert.equal(h.reads.length,1);assert.match(h.status(),/duplicada/);
 h.read(0);assert.equal(h.count(),0);h.choose(a);assert.equal(h.reads.length,1);
 h.decodes[0].fire('error');assert.match(h.status(),/No se pudo interpretar/);assert.equal(h.count(),0);
 h.choose(a);h.read(1);h.decodes[1].fire('load');assert.equal(h.count(),1);
 h.choose(h.file('copia.png'));h.read(2);h.decodes[2].fire('load');assert.equal(h.count(),1);assert.match(h.status(),/duplicada/);
 h.choose(h.file('pendiente.png'));h.read(3,'data:image/png;base64,AAAA');h.get('btnLimpiar').click();h.decodes[3].fire('load');assert.equal(h.count(),0);assert.match(h.status(),/Galería limpia/);
 h.choose(a);h.get('btnLimpiar').click();h.read(4);assert.equal(h.decodes.length,4);assert.equal(h.count(),0);
});
test('Galería: demo con bytes reales, diálogo nativo y restitución de foco',()=>{
 const h=galleryHarness(),demo=h.get('btnCargarDemo');
 demo.click();assert.equal(h.count(),6);assert.match(h.status(),/nuevas: 6/);
 const cards=h.cards(),expected=cards.reduce((sum,card)=>sum+new Blob([decodeURIComponent(card.querySelector('.academy-gallery-open').children[0].src.split(',').slice(1).join(','))]).size,0);
 assert.equal(h.get('tamanoTotal').textContent,expected<1024?expected+' B':(expected/1024).toFixed(1)+' KB');
 demo.click();assert.equal(h.count(),6);assert.match(h.status(),/nuevas: 0; duplicadas omitidas: 6/);
 const first=cards[0],open=first.querySelector('.academy-gallery-open'),del=first.querySelector('.btn-eliminar-foto');
 assert.equal(open.tag,'button');assert.match(del.getAttribute('aria-label'),/Eliminar imagen paisaje/);
 open.focus();open.click();assert.equal(h.get('modalLightbox').open,true);assert.equal(h.doc.activeElement,h.get('btnCerrarModal'));
 h.get('modalLightbox').fire('cancel');assert.equal(h.get('modalLightbox').open,false);assert.equal(h.doc.activeElement,open);
 del.focus();del.click();del.click();assert.equal(h.timers.length,1);h.timers.shift()();assert.equal(h.count(),5);assert.equal(h.doc.activeElement,h.cards()[0].querySelector('.academy-gallery-open'));
 demo.click();assert.equal(h.count(),6);assert.match(h.status(),/nuevas: 1/);
 const embedded=blocks(read(galleryPath + 'index.html'))[0];
 assert.equal(embedded.trim(),read(galleryPath + 'main.js').trim());
});

test('Laboratorio 11: metadatos, contexto Canvas y solución de lectura reproducible', () => {
    const html = read('JAVASCRIPT/Laboratorios/Avanzado/11-canvas-y-archivos/index.html');
    const parts = blocks(html);
    assert.equal(parts.length,5);
    assert.match(parts[3],/<label for="archivo">/);
    const fill=[],estado={textContent:''};
    const doc={querySelector:s=>s==='#lienzo'?{getContext:()=>({fillRect:(...args)=>fill.push(args)})}:estado};
    const validar=vm.runInNewContext(parts[2]+'\nvalidarArchivo;',{document:doc});
    assert.deepEqual(fill,[[20,20,120,60]]);
    assert.equal(estado.textContent,'Metadatos admitidos');
    const meta=(type,size)=>validar({type,size}).motivo;
    assert.equal(validar(null).motivo,'Sin archivo');
    assert.equal(meta('text/plain',0),'Archivo vacío');
    assert.equal(meta('image/png',1048576),'Metadatos admitidos');
    assert.equal(meta('image/jpeg',1048577),'Supera 1 MiB');
    assert.equal(meta('application/x-msdownload',20),'Tipo no permitido');
    vm.runInNewContext(parts[2],{document:{querySelector:s=>s==='#lienzo'?{getContext:()=>null}:estado}});
    assert.equal(estado.textContent,'Canvas 2D no disponible');
    // Modelo dirigido: la decodificación y los píxeles reales se prueban en Chrome.
    const lectores=[],imagenes=[],draw=[];
    function eventos(){const listeners={};return {addEventListener:(n,f)=>listeners[n]=f,fire:n=>listeners[n]()}}
    class Lector{constructor(){Object.assign(this,eventos());lectores.push(this)}readAsDataURL(f){this.result='data:'+f.name}}
    class Imagen{constructor(){Object.assign(this,eventos());imagenes.push(this);this.naturalWidth=100;this.naturalHeight=60}}
    const input={...eventos(),files:[],value:''},lienzo={width:240,height:120,getContext:()=>({clearRect(){},drawImage:(...args)=>draw.push(args.slice(1))})};
    vm.runInNewContext(parts[4],{document:{querySelector:s=>({'#archivo':input,'#lienzo':lienzo,'#estado':estado})[s]},FileReader:Lector,Image:Imagen});
    const seleccionar=(type,size,name='prueba.png')=>{input.files=[{type,size,name}];input.fire('change')};
    seleccionar('text/plain',4);assert.equal(estado.textContent,'Tipo no permitido');
    seleccionar('image/png',0);assert.equal(estado.textContent,'Tamaño no permitido');
    seleccionar('image/jpeg',1048577);assert.equal(lectores.length,0);
    seleccionar('image/png',1048576,'anterior.png');lectores[0].fire('load');
    seleccionar('image/png',42,'nuevo.png');lectores[1].fire('load');imagenes[0].fire('load');assert.equal(draw.length,0);
    imagenes[1].fire('load');assert.deepEqual(draw,[[70,30,100,60]]);assert.equal(estado.textContent,'Vista previa: nuevo.png');
    seleccionar('image/png',2,'falso.png');lectores[2].fire('load');imagenes[2].fire('error');assert.equal(estado.textContent,'Contenido de imagen inválido');
    seleccionar('image/png',42,'grande.png');lectores[3].fire('load');imagenes[3].naturalWidth=4097;imagenes[3].fire('load');assert.equal(estado.textContent,'Dimensiones no permitidas');
    seleccionar('image/png',42);lectores[4].fire('error');assert.equal(estado.textContent,'No se pudo leer el archivo');
});


// Las soluciones se extraen de la página; no se duplican en los oráculos.
const labsSoluciones = ['Fundamentos/01-variables-y-tipos','Fundamentos/03-dom-y-seleccion','Intermedio/05-eventos-y-formularios','Intermedio/07-regex-y-validacion'];
for (const ruta of labsSoluciones) {
    test('Solución literal Lab '+ruta.split('/')[1]+': preparación Bash, sintaxis y comportamiento',()=>{
        const html=read('JAVASCRIPT/Laboratorios/'+ruta+'/index.html');
        const partes=blocks(html);
        assert.match(partes[0],/^mkdir lab-0[1357]-[a-z]+ && cd lab-0[1357]-[a-z]+\ntouch index\.html app\.js$/);
        assert.match(partes[1],/<!doctype html>/i);
        assert.match(partes[1],/name="viewport"/);
        assert.doesNotThrow(()=>new vm.Script(partes[2]));
        const detalle=html.match(/<details data-lab-solution>[\s\S]*?<\/details>/)[0];
        const solucion=blocks(detalle);
        assert.doesNotThrow(()=>new vm.Script(solucion.at(-1)));
        if(ruta.includes('01-')){
            assert.deepEqual(execute(partes[2]).output,[['string','number'],[6500],[2],[7000]]);
            assert.deepEqual(execute(partes[2].replace('precio = 6500','precio = 6800')).output,[['string','number'],[6800],[2],[7000]]);
            assert.throws(()=>execute(partes[2].replace('// console.log(cantidad);','console.log(cantidad);')), {name:'ReferenceError'});
            assert.throws(()=>execute(partes[2].replace('// producto = {};','producto = {};')), {name:'TypeError'});
            assert.deepEqual(execute(solucion[0]).output,[['Ana',true],['boolean']]);
        }
        if(ruta.includes('03-')){
            assert.match(solucion[0],/item\.textContent = tarea/);
            assert.doesNotMatch(solucion[0],/\.innerHTML\s*=/);
            // Modelo mínimo de los métodos empleados; Chrome verifica el DOM real.
            const items=[],logs=[];
            const lista={children:items,append:nodo=>items.push(nodo)};
            vm.runInNewContext(solucion[0],{console:{log:n=>logs.push(n)},document:{
                querySelector:id=>{assert.equal(id,'#lista');return lista;},
                createElement:tag=>({tag,textContent:''})
            }});
            assert.deepEqual(items.map(n=>[n.tag,n.textContent]),[
                ['li','Estudiar'],['li','Practicar'],['li','<b>Texto literal</b>'],['li','Revisar']
            ]);
            assert.deepEqual(logs,[4]);
        }
        if(ruta.includes('05-')){
            assert.match(solucion[0],/for="ciudad"/);
            assert.match(solucion[1],/evento\.preventDefault\(\)/);
            assert.doesNotMatch(solucion[1],/\.innerHTML\s*=/);
            // Modelo de valores y eventos; required, foco y etiquetas se verifican en Chrome.
            let submit,ultimoFoco=null;
            const campo=id=>({value:'',attrs:{},setAttribute(k,v){this.attrs[k]=v;},focus(){ultimoFoco=id;}});
            const nombre=campo('nombre'),ciudad=campo('ciudad'),salida={textContent:''};
            const form={addEventListener(tipo,fn){assert.equal(tipo,'submit');submit=fn;}};
            vm.runInNewContext(solucion[1],{document:{querySelector:id=>({'#formulario':form,'#nombre':nombre,'#ciudad':ciudad,'#salida':salida})[id]}});
            let cancelado=false;
            const enviar=()=>{cancelado=false;submit({preventDefault(){cancelado=true;}});assert.equal(cancelado,true);};
            nombre.value=' Ana ';ciudad.value='   ';enviar();
            assert.equal(salida.textContent,'Escribe una ciudad válida.');
            assert.equal(ciudad.attrs['aria-invalid'],'true');assert.equal(ultimoFoco,'ciudad');
            ciudad.value=' Bogotá ';enviar();
            assert.equal(salida.textContent,'Registro: Ana · Bogotá');
            assert.equal(nombre.attrs['aria-invalid'],'false');assert.equal(ciudad.attrs['aria-invalid'],'false');
        }
        if(ruta.includes('07-')){
            const expresiones=solucion[1].slice(0,solucion[1].indexOf('const codigo ='));
            const patrones=vm.runInNewContext(expresiones+'\n({patronCodigo,patronCorreo})');
            assert.equal(patrones.patronCodigo.test('JS-2026'),true);
            for(const code of ['js-26','XXX-JS-2026-ZZZ','ABC-123',''])assert.equal(patrones.patronCodigo.test(code),false,code);
            assert.equal(patrones.patronCorreo.test('ana.perez+curso@ejemplo.com'),true);
            for(const mail of ['ana@.ejemplo.com','ana..a@ejemplo.com','ana@ejemplo..com','ana@-ejemplo.com',''])assert.equal(patrones.patronCorreo.test(mail),false,mail);
        }
    });
}


// Laboratorios restantes: ejecuta los fragmentos publicados y distingue modelo de navegador real.
const labRestantes = ['Fundamentos/02-condiciones-y-colecciones','Fundamentos/04-operadores-coercion-funciones','Intermedio/06-promesas-json-fetch','Intermedio/08-temporizadores-xhr-fetch','Avanzado/09-persistencia-local','Avanzado/10-memoizacion-y-rendimiento'];
function fragmentosLab(ruta) {
    const html=read('JAVASCRIPT/Laboratorios/'+ruta+'/index.html');
    const p=blocks(html), ix=p.findIndex(b=>b.startsWith('<!doctype html>'));
    const detalle=html.match(/<details data-lab-solution>[\s\S]*?<\/details>/)[0];
    const sol=blocks(detalle);
    assert.match(p[0],/^mkdir lab-0?[24689]-|^mkdir lab-10-/);
    assert.match(p[0],/touch index\.html app\.js/);
    assert.match(p[ix],/name="viewport"/);
    new vm.Script(p[ix+1]);new vm.Script(sol.at(-1));
    return {html:p[ix],guiado:p[ix+1],sol};
}
for (const ruta of labRestantes) {
    test('Solución literal Lab '+ruta.split('/')[1]+': preparación y sintaxis',()=>{
        const {guiado,sol}=fragmentosLab(ruta);
        if(ruta.includes('02-')){
            const r=execute(sol[0], 'JSON.stringify(resumirNotas([0,3,5]))');
            assert.deepEqual(JSON.parse(r.result),{ok:true,aprobadas:[3,5],promedio:4});
        }
        if(ruta.includes('04-')){
            assert.deepEqual(execute(guiado+'\n'+sol[0]).output.slice(-3),[[95],[0],[100]]);
        }
        if(ruta.includes('10-')){
            const out={},logs=[];
            const c={document:{querySelector:()=>out},console:{log:(...args)=>logs.push(args)},performance};
            vm.runInNewContext(guiado+'\n'+sol[0],c);
            assert.deepEqual(logs[2],['Resultado',317811,317811]);
            assert.deepEqual(logs[3],['Cálculos',1028457,29,true]);
            assert.ok(logs[4].slice(1).every(n=>Number.isFinite(n)&&n>=0));
            assert.equal(out.textContent,'false, false, true, false, true, false');
        }
    });
}
const campoLab=()=>({value:'',disabled:false,attrs:{},handlers:{},setAttribute(k,v){this.attrs[k]=v;},addEventListener(k,fn){this.handlers[k]=fn;},focus(){this.enfocado=true;}});
const controlesLab=()=>{const nodes={};return {nodes,document:{querySelector:id=>nodes[id]??=(campoLab())}};};
test('Solución literal Lab 06: abortar, repetir y descartar respuesta anterior',async()=>{
    const {sol}=fragmentosLab(labRestantes[2]),{nodes,document}=controlesLab(),peticiones=[];
    const fetch=(_url,{signal})=>new Promise(resolve=>peticiones.push({signal,resolve}));
    vm.runInNewContext(sol[1],{document,fetch,AbortController,SyntaxError});
    const boton=nodes['#cargar'],cancelar=nodes['#cancelar'],out=nodes['#salida'];
    const a=boton.handlers.click();assert.equal(boton.disabled,true);
    cancelar.handlers.click();assert.equal(peticiones[0].signal.aborted,true);assert.equal(out.textContent,'Cancelada');assert.equal(boton.enfocado,true);
    const b=boton.handlers.click();
    peticiones[1].resolve({ok:true,json:async()=>[{nombre:'Nuevo'}]});await b;
    peticiones[0].resolve({ok:true,json:async()=>[{nombre:'Antiguo'}]});await a;
    assert.equal(out.textContent,'Nuevo');assert.equal(boton.disabled,false);assert.equal(cancelar.disabled,true);assert.equal(out.attrs['aria-busy'],'false');
    for(const [res,msg] of [[{ok:false,status:404},'HTTP 404'],[{ok:true,json:async()=>[]},'Sin cursos'],[{ok:true,json:async()=>{throw new SyntaxError('x')}},'JSON inválido'],[{ok:true,json:async()=>({})},'Contrato inválido: se esperaba un array de cursos con nombre']]){
        const p=boton.handlers.click();peticiones.at(-1).resolve(res);await p;
        assert.equal(out.textContent,msg);assert.equal(boton.disabled,false);assert.equal(cancelar.disabled,true);
    }
});
test('Solución literal Lab 08: valida plazo, conserva consulta vigente y transmite el valor',async()=>{
    const {guiado,sol}=fragmentosLab(labRestantes[3]),{nodes,document}=controlesLab();
    const inicio=guiado.indexOf('async function cargar(cliente)'),fin=guiado.indexOf('document.querySelector("#cargarXHR")',inicio);
    assert.ok(inicio>=0&&fin>inicio);
    const c={document,AbortController,DOMException,setTimeout,clearTimeout};
    vm.runInNewContext(guiado.slice(0,inicio)+sol[1]+'\n'+guiado.slice(fin)+'\nthis.cargarLab=cargar;',c);
    const campo=document.querySelector('#plazo'),aviso=document.querySelector('#estadoPlazo'),out=nodes['#salida'],llamadas=[];
    const cliente=(url,ms,signal)=>new Promise(resolve=>llamadas.push({url,ms,signal,resolve}));
    campo.valueAsNumber=3000;const a=c.cargarLab(cliente);
    for(const n of [NaN,0,1.5,60001]){
        campo.valueAsNumber=n;await c.cargarLab(cliente);
        assert.equal(aviso.textContent,'Escribe un entero de 1 a 60000 ms');
        assert.equal(llamadas.length,1);assert.equal(llamadas[0].signal.aborted,false);
        assert.equal(out.attrs['aria-busy'],'true');
    }
    campo.valueAsNumber=1;const b=c.cargarLab(cliente);
    assert.equal(llamadas[0].signal.aborted,true);assert.equal(llamadas[1].ms,1);
    llamadas[1].resolve({nuevo:true});await b;llamadas[0].resolve({antiguo:true});await a;
    assert.equal(out.textContent,'{"nuevo":true}');assert.equal(out.attrs['aria-busy'],'false');assert.equal(campo.attrs['aria-invalid'],'false');
});
test('Solución literal Lab 09: persistencia, corrupción, cuota y clave ajena',()=>{
    const {sol}=fragmentosLab(labRestantes[4]),{nodes,document}=controlesLab(),map=new Map([['ajena','conservar']]);
    let denegado=false;
    const storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>{if(denegado)throw Error('cuota');map.set(k,v);},removeItem:k=>{if(denegado)throw Error('denegado');map.delete(k);}};
    vm.runInNewContext(sol[1],{document,localStorage:storage});
    const campo=nodes['#tarea'],out=nodes['#salida'],key='academia_lab06_tareas';
    const enviar=v=>{campo.value=v;nodes['#formularioTarea'].handlers.submit({preventDefault(){}});};
    enviar(' Leer ');enviar('Practicar');assert.deepEqual(JSON.parse(map.get(key)),['Leer','Practicar']);
    enviar('   ');assert.equal(out.textContent,'Escribe una tarea válida');
    denegado=true;enviar('Nueva');assert.match(out.textContent,/cuota/);assert.equal(campo.value,'Nueva');
    denegado=false;map.set(key,'{}');enviar('Nueva');assert.match(out.textContent,/Formato incorrecto/);assert.equal(map.get(key),'{}');
    map.set(key,'{');enviar('Nueva');assert.equal(map.get(key),'{');
    nodes['#borrar'].handlers.click();assert.equal(out.textContent,'Sin tareas');assert.equal(map.has(key),false);assert.equal(map.get('ajena'),'conservar');
});

// Contrasta la evidencia práctica separada del cuestionario: los archivos se extraen de la solución publicada.
function evalSolution(nivel) {
    const html = read('JAVASCRIPT/Evaluaciones/' + nivel + '.html');
    return Object.fromEntries([...html.matchAll(/<code data-solution-file="([^"]+)">([\s\S]*?)<\/code>/g)].map(m => [m[1], decode(m[2])]));
}
function evalNodes() {
    const nodes = new Map();
    const make = () => ({ value:'', textContent:'', children:[], disabled:false, addEventListener(type,fn){this[type]=fn;}, append(...items){this.children.push(...items);}, replaceChildren(){this.children=[];}, focus(){this.focused=true;}, setAttribute(){},querySelector(){return get('agregar');} });
    const get = id => { if (!nodes.has(id)) nodes.set(id,make()); return nodes.get(id); };
    return {get,document:{getElementById:get,createElement:make}};
}
test('Evidencia práctica JS Fundamentos: solución literal acepta cero y valida cada nota', () => {
    const f=evalSolution('fundamentos'), dom=evalNodes();
    assert.deepEqual(Object.keys(f),['index.html','app.js']);
    const ctx=vm.createContext({document:dom.document});
    vm.runInContext(f['app.js'],ctx);
    for(const [entrada,salida] of [['0,3.5,5','Promedio: 2.83'],['0','Promedio: 0.00'],['5,5','Promedio: 5.00'],['','Introduce notas válidas de 0 a 5.'],['2,,4','Introduce notas válidas de 0 a 5.'],['texto','Introduce notas válidas de 0 a 5.'],['5.1','Introduce notas válidas de 0 a 5.']]){
        dom.get('notas').value=entrada;
        dom.get('calcular').click();
        assert.equal(dom.get('resultado').textContent,salida);
    }
    assert.equal(dom.get('notas').focused,true);
});
test('Evidencia práctica JS Intermedio: solución literal distingue carga, vacío, HTTP y contrato', async () => {
    const f=evalSolution('intermedio'), dom=evalNodes(), pedidos=[];
    assert.deepEqual(Object.keys(f),['index.html','app.js','registros.json']);
    const datos=JSON.parse(f['registros.json']);
    const ctx=vm.createContext({document:dom.document,AbortController,fetch:(url,opts)=>new Promise(resolve=>pedidos.push({url,signal:opts.signal,resolve}))});
    vm.runInContext(f['app.js'],ctx);
    let primero=dom.get('cargar').click();
    assert.equal(dom.get('estado').textContent,'Cargando…');
    assert.equal(pedidos[0].url,'./registros.json');
    pedidos[0].resolve({ok:true,json:async()=>datos});
    await primero;
    assert.equal(dom.get('estado').textContent,'Resultados: 3');
    assert.equal(dom.get('resultados').children[2].textContent,'<b>Texto literal</b>');
    dom.get('consulta').value='ana';
    dom.get('buscar').submit({preventDefault(){}});
    assert.equal(dom.get('resultados').children[0].textContent,'Ana');
    dom.get('consulta').value='zz';
    dom.get('buscar').submit({preventDefault(){}});
    assert.equal(dom.get('estado').textContent,'Sin resultados');
    primero=dom.get('cargar').click();
    const segundo=dom.get('cargar').click();
    assert.equal(pedidos[1].signal.aborted,true);
    pedidos[2].resolve({ok:false,status:404});
    await segundo;
    assert.match(dom.get('estado').textContent,/HTTP 404/);
    pedidos[1].resolve({ok:true,json:async()=>datos});
    await primero;
    assert.match(dom.get('estado').textContent,/HTTP 404/);
    const tercero=dom.get('cargar').click();
    pedidos[3].resolve({ok:true,json:async()=>({nombre:'no array'})});
    await tercero;
    assert.match(dom.get('estado').textContent,/Formato de registros inválido/);
    assert.equal(dom.get('resultados').children.length,0);
});
test('Evidencia práctica JS Avanzado: worker literal precarga y retira solo caché propia (modelo)', async () => {
    const f=evalSolution('avanzado');
    assert.deepEqual(Object.keys(f),['index.html','app.js','sw.js']);
    new vm.Script(f['app.js']);
    const scope='http://localhost:5501/practica/',handlers={},borradas=[],precarga=[];
    const prefijo='evaluacion-js-tareas-shell:'+scope+':';
    const cache={addAll(reqs){precarga.push(...reqs);return Promise.resolve();},match:async req=>req.url.includes('index.html')?'copia':undefined};
    let claimed=false;
    const ctx={self:{registration:{scope},addEventListener:(tipo,fn)=>{handlers[tipo]=fn;},clients:{claim:async()=>{claimed=true;}}},URL,Request,caches:{open:async nombre=>{assert.equal(nombre,prefijo+'v1');return cache;},keys:async()=>[prefijo+'v0',prefijo+'v1','ajena'],delete:async nombre=>borradas.push(nombre)},fetch:async()=> 'red'};
    vm.runInNewContext(f['sw.js'],ctx);
    let tarea;
    handlers.install({waitUntil:value=>{tarea=value;}});
    await tarea;
    assert.deepEqual(precarga.map(r=>r.url),[scope+'index.html',scope+'app.js']);
    assert(precarga.every(r=>r.cache==='reload'));
    handlers.activate({waitUntil:value=>{tarea=value;}});
    await tarea;
    assert.deepEqual(borradas,[prefijo+'v0']);assert.equal(claimed,true);
    let respuesta;
    handlers.fetch({request:new Request(scope+'index.html'),respondWith:value=>{respuesta=value;}});
    assert.equal(await respuesta,'copia');
    handlers.fetch({request:new Request(scope+'app.js'),respondWith:value=>{respuesta=value;}});
    assert.equal(await respuesta,'red');
    respuesta=null;
    handlers.fetch({request:new Request(scope+'ajena.js'),respondWith:value=>{respuesta=value;}});
    assert.equal(respuesta,null);
    handlers.fetch({request:new Request(scope+'index.html',{method:'POST'}),respondWith:value=>{respuesta=value;}});
    assert.equal(respuesta,null);
});
test('Evidencia práctica JS Intermedio: HTTP real en localhost para la solución publicada', async t => {
    const http=require('node:http'), f=evalSolution('intermedio'), dom=evalNodes();
    let modo='normal';
    const server=http.createServer((req,res)=>{
        if(req.url!=='/registros.json'||modo==='ausente'){res.writeHead(404);res.end();return;}
        res.writeHead(200,{'Content-Type':'application/json'});
        res.end(modo==='invalido'?'{':f['registros.json']);
    });
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
    t.after(()=>new Promise(resolve=>server.close(resolve)));
    const origen='http://127.0.0.1:'+server.address().port;
    const ctx=vm.createContext({document:dom.document,AbortController,fetch:(ruta,opts)=>fetch(new URL(ruta,origen),opts)});
    vm.runInContext(f['app.js'],ctx);
    await dom.get('cargar').click();
    assert.equal(dom.get('estado').textContent,'Resultados: 3');
    modo='ausente';await dom.get('cargar').click();
    assert.match(dom.get('estado').textContent,/HTTP 404/);
    modo='invalido';await dom.get('cargar').click();
    assert.match(dom.get('estado').textContent,/No se pudo cargar/);
    assert.equal(dom.get('resultados').children.length,0);
    modo='normal';await dom.get('cargar').click();
    assert.equal(dom.get('estado').textContent,'Resultados: 3');
});

// M22: complementos activos, además de la presentación y guía principal TRY-CATCH.
// Las identidades id de las cercas históricas se conservan; los errores deliberados
// tienen salida esperada por tipo, no por el texto variable de un motor concreto.
const m22supplement = name => read('JAVASCRIPT/Documentacion/apuntes/Intermedio/' + name + '.md');
const m22examples = source => [...source.matchAll(/^\x60{3}javascript(?: id="([^"]+)")?\n([\s\S]*?)^\x60{3}$/gm)];
const m22run = async (code, expectedError = null, tail = '') => {
    const output = [];
    const context = vm.createContext({console:{log:(...args)=>output.push(args)}});
    let failure;
    try {
        await vm.runInContext(code + '\n' + tail, context, {timeout:1000});
    } catch (error) {
        failure = error;
    }
    if (expectedError) assert.equal(failure?.name, expectedError);
    else assert.equal(failure, undefined, failure?.stack);
    return {output:JSON.parse(JSON.stringify(output)), context};
};

test('M22 complementos: las 70 entradas offline se conservan y las guías se renderizan', () => {
    const packaged = vm.runInNewContext(read('JAVASCRIPT/Documentacion/docs-data.js') + '\nwindow.DOCS_CONTENT;', {window:{}});
    assert.equal(Object.keys(packaged).length, 70);
    for (const name of ['CONTROL DE FLUJO','EXCEPCIONES']) {
        const raw = m22supplement(name);
        assert.equal(packaged[name+'.md'].replace(/\r\n/g,'\n'), raw);
        for (const pattern of [/\*\*Nivel:/, /\*\*Prerrequisitos:/, /\*\*Objetivos:/, /## Laboratorio paso a paso/, /### Ayudas progresivas/, /### Solución razonada/, /### .*evaluación/i, /### Referencias/i]) {
            assert.match(raw, pattern);
        }
        for (const origin of ['file:///curso/Documentacion/index.html','https://example.com/curso/Documentacion/index.html']) {
            const result = render(raw, origin);
            assert.match(result.html, /Laboratorio paso a paso/);
            assert.match(result.html, /Solución razonada/);
            assert.equal((result.html.match(/<pre\b/g)||[]).length, (raw.match(/^\x60{3}\w+/gm)||[]).length);
        }
    }
});

test('M22 complementos: control de flujo ejecuta cada bloque y verifica límites sin mutación', async () => {
    const examples = m22examples(m22supplement('CONTROL DE FLUJO'));
    const expected = [
        [['Paso 1'],['Paso 2'],['Paso 3']], [['A'],['B'],['C']], [['Fredy'],['Ana']],
        [['Hola']], [[20]], [], [['Puede ingresar']], [['Retiro rechazado']], [['Menor']], [['Excelente']],
        [[1],[2],[3],[4],[5]], [['Ana'],['Luis']], [[1],[2],[3],[4],[5]], [[10]], [[1],[2],[3],[4]], [[1],[2],[4],[5]], [],
        [['ausente','pendiente','preparado']], [['""'],['oscuro']],
        [['{"restante":0,"estados":["invalida","invalida","aceptada","insuficiente"]}'],['{"restante":5,"estados":[]}']]
    ];
    assert.equal(examples.length, expected.length);
    for (const [index, match] of examples.entries()) {
        const r = await m22run(match[2], index===5?'ReferenceError':null);
        assert.deepEqual(r.output, expected[index], 'bloque ' + (index+1));
    }
    const bank = examples.find(m=>m[2].includes('const retiro = 120'))[2];
    for (const [amount, output] of [[100,[['Retiro permitido en la simulación',0]]],[0,[['Retiro rechazado']]],[-1,[['Retiro rechazado']]]]) {
        assert.deepEqual((await m22run(bank.replace('const retiro = 120','const retiro = '+amount))).output,output);
    }
    const lab = examples.find(m=>m[2].includes('function procesarSolicitudes'))[2];
    const r = await m22run(lab, null, 'const entradas = [2,4,3]; console.log(JSON.stringify(procesarSolicitudes(5, entradas)), JSON.stringify(entradas));');
    assert.deepEqual(r.output.at(-1), ['{"restante":0,"estados":["aceptada","insuficiente","aceptada"]}','[2,4,3]']);
    assert.throws(()=>vm.runInContext('procesarSolicitudes(-1,[])',r.context),{name:'RangeError'});
    const invalid = vm.runInContext('JSON.stringify(procesarSolicitudes(5, ["2",NaN,Infinity,1.2]))',r.context);
    assert.equal(invalid,'{"restante":5,"estados":["invalida","invalida","invalida","invalida"]}');
});

test('M22 complementos: excepciones deliberadas, causa, rechazo agrupado y finally', async () => {
    const examples = m22examples(m22supplement('EXCEPCIONES'));
    const errors = {g5dnwl:'ReferenceError','8f2mkv':'Error',pw6nnl:'RangeError',zw6sk0:'RangeError','31gptw':'ReferenceError','3dxs5n':'ReferenceError',v9bwec:'SyntaxError','2mjlwm':'TypeError','8wkl8s':'TypeError',lrzwvj:'TypeError',c40iqc:'TypeError',mblgdr:'URIError',m3j53p:'Error',jlwm5i:'Error',f9xtxn:'Error',jlwm8p:'Error'};
    assert.equal(examples.length,21);
    const expectedLab = [['saldo',70],['fin del intento'],...Array.from({length:3},()=>[['RetiroInvalido','Importe o saldo inválido'],['fin del intento']]).flat()];
    for (const [, id, code] of examples) {
        const r = await m22run(code, errors[id] || null);
        const expected = id==='g5dnwl'?[['Inicio']]:
            id==='xti53s'?[['AggregateError',2]]:
            id==='nqfjtb'?[['Error controlado']]:
            code.includes('JSON.parse')?[['SyntaxError']]:
            code.includes('class HttpError')?[[404,'Usuario no encontrado','Registro de prueba ausente']]:
            code.includes('class RetiroInvalido')?expectedLab:[];
        assert.deepEqual(r.output,expected,id||code.slice(0,40));
    }
    const lab = examples.find(m=>m[2].includes('class RetiroInvalido'))[2];
    const r = await m22run(lab,null,'intentarRetiro(100,100);');
    assert.deepEqual(r.output.slice(-2),[['saldo',0],['fin del intento']]);
    assert.throws(()=>vm.runInContext('retirar(100,"30")',r.context),{name:'RetiroInvalido'});
    // Inyectar un error ajeno al dominio confirma que el catch no lo oculta.
    const unexpected = await m22run(lab,'RangeError','retirar = () => { throw new RangeError("fallo ajeno"); }; intentarRetiro(100,20);');
    assert.deepEqual(unexpected.output.at(-1),['fin del intento']);
});

// M53 material complementario: usa los archivos literales; DOM/Clipboard son dobles explícitos,
// el digest usa la implementación WebCrypto de Node. La prueba del navegador queda separada.
test('M53 complemento: solución literal, límites CSV, observadores, permisos y huella', async()=>{
    const raw=read('JAVASCRIPT/Documentacion/apuntes/Avanzado/APIS MODERNAS Y SEGURIDAD.md');
    const parts=[...raw.matchAll(/^\x60{3}(html|css|javascript)\n([\s\S]*?)^\x60{3}$/gm)];
    assert.deepEqual(parts.map(p=>p[1]),['html','css','javascript']);
    const [html,css,script]=parts.map(p=>p[2]);
    assert.match(html,/href="estilos.css"/);assert.match(html,/src="app.js" defer/);
    assert.match(html,/label for="texto"/);assert.match(css,/overflow-wrap: anywhere/);
    const refs=[...script.matchAll(/querySelector\("#([^"]+)"\)/g)].map(m=>m[1]);
    for(const id of refs)assert.ok(html.includes('id="'+id+'"'),id);
    const entries=new Map(),observers=[];let clipboardCalls=[],denied=false,active=null,resolveDigest;
    function element(){
        const classes=new Set();
        return {textContent:'',value:'abc',handlers:{},children:[],dataset:{},selected:false,
            classList:{toggle(name,on){if(on)classes.add(name);else classes.delete(name);},contains:name=>classes.has(name)},
            addEventListener(kind,cb){this.handlers[kind]=cb;},setPointerCapture(id){this.captured=id;},
            focus(){active=this;},select(){this.selected=true;},append(child){this.children.push(child);}};
    }
    const document={querySelector(selector){if(!entries.has(selector))entries.set(selector,element());return entries.get(selector);},createElement:element};
    const by=id=>document.querySelector('#'+id);
    const click=async(id,event={detail:0})=>by(id).handlers.click(event);
    class Observer{constructor(callback){this.callback=callback;observers.push(this);}observe(node,options){this.node=node;this.options=options;this.active=true;}disconnect(){this.active=false;}}
    const nativeCrypto=require('node:crypto').webcrypto;
    const crypto={subtle:{digest:(...args)=>resolveDigest===null?nativeCrypto.subtle.digest(...args):new Promise(resolve=>{resolveDigest=resolve;})}};
    resolveDigest=null;
    const window={ResizeObserver:Observer,MutationObserver:Observer};
    const clipboard={writeText:async value=>{clipboardCalls.push(value);if(denied)throw Error('denegado');}};
    const context=vm.createContext({document,window,ResizeObserver:Observer,MutationObserver:Observer,crypto,navigator:{clipboard},TextEncoder,Uint8Array,console:{log(){}}});
    vm.runInContext(script,context);
    assert.equal(clipboardCalls.length,0);
    by('lienzo').handlers.pointerdown({pointerId:4,pointerType:'pen',clientX:100,pressure:.5});
    assert.equal(by('lienzo').captured,4);assert.equal(by('puntero').textContent,'Puntero: pen');
    by('lienzo').handlers.pointercancel();assert.equal(by('puntero').textContent,'Puntero cancelado');
    await click('lienzo');assert.equal(by('puntero').textContent,'Activación sin puntero');
    observers[0].callback([{contentRect:{width:419.6}}]);assert.equal(by('medida').textContent,'420 px');assert.equal(by('medida').dataset.compacto,'false');
    observers[0].callback([{contentRect:{width:419}}]);assert.equal(by('medida').dataset.compacto,'true');
    observers[1].callback([{},{}]);assert.equal(by('cambio').textContent,'Registros: 2');
    await click('ancho');assert.ok(document.querySelector('.panel-observado').classList.contains('compacto'));
    await click('agregar');assert.equal(document.querySelector('.panel-observado').children[0].textContent,'Elemento añadido');
    await click('desmontar');assert.ok(observers.every(o=>!o.active));
    const field=by('texto'),output=by('resultado'),status=by('estado');
    field.value='<b>literal</b>';await click('mostrar');assert.equal(by('vista').textContent,field.value);
    for(const value of ['=1+2','  +1','＝1+2','\ttexto','-1','@dato','a\nb','\u200b=1']){
        field.value=value;await click('csv');assert.match(status.textContent,/Texto no admitido/);assert.equal(output.textContent,'');assert.equal(field.value,value);
    }
    field.value='Ana,"Luis"';await click('csv');assert.equal(output.textContent,'"Ana,""Luis"""');
    field.value='abc';await click('hash');assert.equal(output.textContent,'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    await click('copiar');assert.deepEqual(clipboardCalls,['abc']);assert.equal(status.textContent,'Texto copiado');
    denied=true;await click('copiar');assert.equal(active,field);assert.equal(field.selected,true);assert.match(status.textContent,/Ctrl\+C/);
    // El digest lento no puede sobrescribir el último resultado, incluso si acaba después.
    resolveDigest=undefined;
    const pending=click('hash');
    field.value='literal';await click('csv');
    resolveDigest(new Uint8Array(32).buffer);await pending;
    assert.equal(output.textContent,'"literal"');
    assert.equal(status.textContent,'Celda preparada');
    // Ausencia de ambas capacidades y de Clipboard/SubtleCrypto: alternativas visibles.
    vm.runInNewContext(script,{document,window:{},navigator:{},crypto:{},TextEncoder,Uint8Array,console:{log(){}}});
    assert.match(by('medida').textContent,/no disponible/);assert.match(by('cambio').textContent,/no disponible/);
    await click('copiar');assert.match(status.textContent,/Ctrl\+C/);
    await click('hash');assert.equal(status.textContent,'No se pudo calcular la huella');
});
