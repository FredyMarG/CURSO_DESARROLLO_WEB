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

// M13: ejecuta los fragmentos literales de presentación y guía, no una copia de la lógica.
test('M13: HMAC y contraseña rechazan hexadecimal truncado, tipos y formatos inválidos', t => {
    const presentacion = leerLF(path.join(__dirname, '../NODE/Intermedio/13. CryptoSeguridad/index.html'));
    const guia = leerLF(path.join(apuntes, 'CRYPTO Y SEGURIDAD.md'));
    const fuentes = [bloques(presentacion), [...guia.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(m => m[1])];
    const dir = temporal(t);
    for (const [i, fragmentos] of fuentes.entries()) {
        const firma = fragmentos.find(b => b.includes('function firmaValida('));
        const verificar = fragmentos.find(b => b.includes('function verificarPassword('));
        assert.ok(firma); assert.ok(verificar);
        const archivo = 'crypto-' + i + '.mjs';
        const prueba = [firma.replace(/^import.*\n/m, ''), verificar.replace(/^import.*\n/m, '')].join('\n');
        fs.writeFileSync(path.join(dir, archivo), "import assert from 'node:assert/strict';\nimport {createHmac, scryptSync, timingSafeEqual} from 'node:crypto';\n" + prueba + "\n" +  
            "const clave='ficticio', cuerpo=Buffer.from('hola');\n" +  
            "const mac=createHmac('sha256',clave).update(cuerpo).digest('hex');\n" +  
            "assert.equal(firmaValida(cuerpo,mac,clave),true);\n" +  
            "for(const mal of [mac+'zz',mac+'0',null,42,mac.slice(2),'z'.repeat(64)]) assert.equal(firmaValida(cuerpo,mal,clave),false);\n" +  
            "assert.equal(firmaValida(Buffer.from('otro'),mac,clave),false);\n" +  
            "const sal='ab'.repeat(16), registro=sal+':'+scryptSync(clave,sal,64).toString('hex');\n" +  
            "assert.equal(verificarPassword(clave,registro),true);\n" +  
            "for(const mal of [registro+'zz',registro+':sobrante',null,42,':'+registro.split(':')[1], 'sin-separador']) assert.equal(verificarPassword(clave,mal),false);\n" +  
            "assert.equal(verificarPassword('otra',registro),false);\nassert.equal(verificarPassword(null,registro),false);\n");
        const resultado = ejecutar(archivo, dir);
        assert.equal(resultado.status, 0, resultado.stderr);
    }
});

// M12: ejecuta literalmente laboratorio y tres soluciones, en carpeta aislada.
test('M12: eventos, error capturado, copia, gzip y filas reconstruidas desde disco', t => {
    const guia = leerLF(path.join(apuntes, 'EVENTOS Y STREAMS.md'));
    const fuentes = [...guia.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(m => m[1]);
    const dir = temporal(t);
    function correr(nombre, marca, esperado) {
        const fuente = fuentes.find(b => b.includes(marca));
        assert.ok(fuente, marca);
        fs.writeFileSync(path.join(dir, nombre), fuente);
        const r = ejecutar(nombre, dir);
        assert.equal(r.status, 0, r.stderr);
        assert.equal(r.stdout.trim().replace(/\r\n/g, '\n'), esperado);
    }
    correr('eventos-demo.mjs', "const bus = new EventEmitter(); // Los oyentes", 'Copia lista\ncafé\nError: ENOENT');
    correr('basico.mjs', '// Emisor aislado.', 'inicio\nuno\ndos');
    correr('monitor.mjs', 'class Monitor extends EventEmitter', 'listo\nDato vacío');
    fs.writeFileSync(path.join(dir, 'notas.txt'), 'datos de práctica');
    correr('comprimir.mjs', "fs.createReadStream('notas.txt')", '');
    assert.equal(require('node:zlib').gunzipSync(fs.readFileSync(path.join(dir, 'notas.txt.gz'))).toString(), 'datos de práctica');
    fs.writeFileSync(path.join(dir, 'cantidades.txt'), '1\r\n3\r\ntexto\r\n');
    correr('cantidades.mjs', 'const lector = createInterface', 'Fila inválida: 3\nTotal: 14000');
});

// M14: lee las dos representaciones literales. Fuerza límites y cortes UTF-8 controlados;
// el mismo contrato debe funcionar en ambos materiales, sin sustituir los ejemplos.
test('M14: analizador de cuerpo JSON por bytes, caracteres partidos, límite y errores', async () => {
    const html = leerLF(path.join(__dirname, '../NODE/Intermedio/14. HttpApi/index.html'));
    const guia = leerLF(path.join(apuntes, 'HTTP Y APIS.md'));
    const grupos = [bloques(html), [...guia.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(m => m[1])];
    const { Readable } = require('node:stream');
    for (const grupo of grupos) {
        const fuente = grupo.find(b => b.includes('function leerBodyJson'));
        assert.ok(fuente);
        const leer = vm.runInNewContext(fuente+'\nleerBodyJson', {Buffer});
        const bytes = Buffer.from('{"dato":"café🎓"}');
        // Un byte por fragmento, incluyendo cortes dentro de é y 🎓.
        const exacto = await leer(Readable.from(Array.from(bytes,b=>Buffer.from([b]))), bytes.length);
        assert.equal(exacto.dato, 'café🎓');
        await assert.rejects(leer(Readable.from([bytes]), bytes.length-1), /Payload demasiado grande/);
        await assert.rejects(leer(Readable.from([Buffer.from('{"mal":')])), /JSON inválido/);
        assert.equal(JSON.stringify(await leer(Readable.from([]))), '{}');
        const falla = new Readable({read(){ this.destroy(Error('lectura fallida')); }});
        await assert.rejects(leer(falla), /lectura fallida/);
    }
});

// M14: cliente nativo publicado contra el servidor real del proyecto, sin red externa.
// Se usa puerto efímero en CI para no competir por el puerto didáctico 3001.
test('M14: cliente literal distingue 200, 404 y fallo de transporte sin complementos', async t => {
    const guia = leerLF(path.join(apuntes, 'HTTP Y APIS.md'));
    const fuente = [...guia.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(m => m[1]).find(b => b.includes('async function consultar(id)'));
    assert.ok(fuente);
    const {crearServidor} = require('../NODE/Proyectos/Intermedio/api-catalogo/servidor.cjs');
    const servidor = crearServidor();
    await new Promise((resolve,reject)=>{ servidor.once('error',reject); servidor.listen(0,'127.0.0.1',resolve); });
    const puerto = servidor.address().port;
    t.after(()=>{ if(servidor.listening) servidor.close(); });
    const salidas = [];
    const ejecutarCliente = () => vm.runInNewContext('(async()=>{'+fuente.replace('127.0.0.1:3001','127.0.0.1:'+puerto)+'\n})()', {
        fetch, AbortSignal, console:{log:v=>salidas.push(v)}
    });
    await ejecutarCliente();
    assert.deepEqual(salidas,['Encontrado: 1','No existe']);
    await new Promise((resolve,reject)=>servidor.close(err=>err?reject(err):resolve()));
    salidas.length=0;
    await ejecutarCliente();
    assert.deepEqual(salidas,['No se pudo consultar','No se pudo consultar']);
});

// M07: ejecuta el bloque Bash literal en un entorno aislado sin registro npm remoto.
test('M07: paquete local, lockfile reproducible offline y manifiesto booleano', t => {
    const guia = leerLF(path.join(apuntes, 'NPM.md'));
    const bash = [...guia.matchAll(/\x60\x60\x60bash\n([\s\S]*?)\x60\x60\x60/g)].map(m=>m[1]).find(b=>b.includes('# LAB NPM LOCAL'));
    assert.ok(bash);
    const dir = temporal(t);
    fs.writeFileSync(path.join(dir,'laboratorio.sh'),bash);
    const env = {...process.env, npm_config_cache:path.join(dir,'cache'), npm_config_userconfig:path.join(dir,'npmrc'), npm_config_globalconfig:path.join(dir,'npmrc-global'), npm_config_offline:'true', npm_config_audit:'false', npm_config_fund:'false'};
    // En Windows el shim de WSL no es la consola Git Bash requerida por la guía.
    let shell = 'bash';
    if (process.platform === 'win32') {
        const git = spawnSync('git', ['--exec-path'], {encoding:'utf8',timeout:10000});
        assert.ifError(git.error);
        assert.equal(git.status, 0, git.stderr);
        shell = path.resolve(git.stdout.trim(), '..', '..', '..', 'bin', 'bash.exe');
        assert.ok(fs.existsSync(shell), 'No se encontró Git Bash junto a Git for Windows');
    }
    const r=spawnSync(shell,['laboratorio.sh'],{cwd:dir,encoding:'utf8',env,timeout:90000});
    assert.ifError(r.error);
    assert.equal(r.status,0,r.stderr);
    assert.equal(r.stdout.split(/\r?\n/).filter(l=>l==='Hola local').length,2);
    assert.ok(r.stdout.split(/\r?\n/).includes('1.0.0'));
    const app=path.join(dir,'aplicacion');
    assert.equal(fs.readFileSync(path.join(app,'package-lock.json'),'utf8'),fs.readFileSync(path.join(app,'lock-previo.json'),'utf8'));
    const pkg=JSON.parse(fs.readFileSync(path.join(app,'package.json'),'utf8'));
    assert.equal(pkg.private,true);
    assert.equal(pkg.dependencies['saludo-local'],'file:../paquete/saludo-local-1.0.0.tgz');
    const fuente=[...guia.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(m=>m[1]).find(b=>b.includes("test('manifiesto privado"));
    assert.ok(fuente);
    pkg.scripts.test='node --test';
    fs.writeFileSync(path.join(app,'manifiesto.test.cjs'),fuente);
    fs.writeFileSync(path.join(app,'package.json'),JSON.stringify(pkg));
    let prueba=ejecutar('manifiesto.test.cjs',app);
    assert.equal(prueba.status,0,prueba.stderr);
    pkg.private='true'; // Mutación intencional del manifiesto temporal.
    fs.writeFileSync(path.join(app,'package.json'),JSON.stringify(pkg));
    prueba=ejecutar('manifiesto.test.cjs',app);
    assert.notEqual(prueba.status,0);
    assert.match(prueba.stdout,/AssertionError|strictEqual/);
});

// M02: ejecuta el solucionario de terminal y contrasta la presentación con el contrato.
test('M02: dos argumentos no vacíos, suma finita, cero, negativos y contador real', t => {
    const guia = leerLF(path.join(apuntes,'FUNDAMENTOS.md'));
    const ejercicios = [...guia.matchAll(/```javascript\n([\s\S]*?)```/g)].map(m=>m[1]);
    const dir=temporal(t);
    const html=fs.readFileSync(path.resolve(apuntes,'../../Principiante/02. Fundamentos/index.html'),'utf8');
    const cli=ejercicios.find(b=>b.includes('// Nivel 2: suma con process.argv'));
    const presentacion=bloques(html).find(b=>b.includes('// Leer argumentos recibidos por línea de comandos'));
    assert.ok(cli && presentacion);
    for(const fuente of [cli,presentacion]) {
        fs.writeFileSync(path.join(dir,'suma.cjs'),fuente);
        for(const [args,status,out] of [
            [['7','5'],0,'Resultado: 12'],[['0','-2'],0,'Resultado: -2'],[['1e2','2.5'],0,'Resultado: 102.5'],
            [['','5'],1,'Uso:'],[['   ','5'],1,'Uso:'],[['3'],1,'Uso:'],[['3','4','5'],1,'Uso:'],
            [['hola','5'],1,'Uso:'],[['Infinity','5'],1,'Uso:'],[['1e308','1e308'],1,'Uso:']
        ]) {
            const result=spawnSync(process.execPath,['suma.cjs',...args],{cwd:dir,encoding:'utf8',timeout:10000});
            assert.ifError(result.error);
            assert.equal(result.status,status,JSON.stringify(args));
            assert.ok((status===0?result.stdout:result.stderr).includes(out),JSON.stringify(args));
        }
    }
    const hello=ejercicios.find(b=>b.includes("const nombre = 'Ana';"));
    const contador=ejercicios.find(b=>b.includes('const totalModulos = 17;'));
    assert.ok(hello && contador);
    fs.writeFileSync(path.join(dir,'hola.cjs'),hello);
    fs.writeFileSync(path.join(dir,'contador.cjs'),contador);
    const saludo=ejecutar('hola.cjs',dir);
    assert.equal(saludo.status,0);
    assert.match(saludo.stdout,/Ana Módulo 02/);
    assert.ok(saludo.stdout.includes(process.version));
    assert.match(ejecutar('contador.cjs',dir).stdout,/17 módulos/);
});

test('M02: servidores publicados responden HTTP real sólo en loopback', async t => {
    const http = require('node:http');
    const {once} = require('node:events');
    const guia = leerLF(path.join(apuntes,'FUNDAMENTOS.md'));
    const ejercicios=[...guia.matchAll(/```javascript\n([\s\S]*?)```/g)].map(m=>m[1]);
    const html=fs.readFileSync(path.resolve(apuntes,'../../Principiante/02. Fundamentos/index.html'),'utf8');
    const ejemplos=[
        {fuente:ejercicios.find(b=>b.includes('¡Hola! Este mensaje')),puerto:3000,casos:[['GET','/',200,'¡Hola! Este mensaje',false]]},
        {fuente:ejercicios.find(b=>b.includes('const cursos = [')),puerto:3000,casos:[['GET','/api/bienvenida',200,'Bienvenido al curso',true],['GET','/api/cursos',200,'Node.js',true],['GET','/no-existe',404,'Ruta no encontrada',true],['POST','/api/bienvenida',404,'Ruta no encontrada',true]]},
        {fuente:ejercicios.find(b=>b.includes("mensaje: 'Hola, estudiante'")),puerto:3001,casos:[['GET','/',200,'Hola, estudiante',true]]},
        {fuente:ejercicios.find(b=>b.includes('// Nivel 3: servidor con rutas')),puerto:3002,casos:[['GET','/api/saludo',200,'Hola',true],['GET','/api/version',200,'1.0.0',true],['GET','/api/cursos?categoria=backend',200,'backend',true],['GET','/no-existe',404,'No encontrado',true]]},
        {fuente:bloques(html).find(b=>b.includes("mensaje: 'Bienvenido al curso de Node.js'")),puerto:3000,casos:[['GET','/api/bienvenida',200,'Bienvenido al curso de Node.js',true],['GET','/no-existe',404,'Ruta no encontrada',true]]}
    ];
    for(const {fuente,puerto,casos} of ejemplos) {
        assert.ok(fuente);
        let server;
        const entorno={ URL, console:{log(){}}, require(id) {
            assert.equal(id,'node:http');
            return {createServer(handler) {
                server=http.createServer(handler);
                const listen=server.listen.bind(server);
                // Única adaptación del entorno de prueba: puerto efímero en vez del puerto fijo de la guía.
                server.listen=(p,host,callback)=>{assert.equal(p,puerto);assert.equal(host,'127.0.0.1');return listen(0,host,callback)};
                return server;
            }};
        }};
        vm.runInNewContext(fuente,entorno);
        try {
            if(!server.listening)await once(server,'listening');
            assert.equal(server.address().address,'127.0.0.1');
            for(const [method,ruta,status,fragmento,json] of casos) {
                const respuesta=await fetch('http://127.0.0.1:'+server.address().port+ruta,{method});
                assert.equal(respuesta.status,status);
                assert.ok(respuesta.headers.get('content-type').includes(json?'application/json':'text/plain'));
                const texto=await respuesta.text();
                assert.ok(texto.includes(fragmento));
                if(json)assert.doesNotThrow(()=>JSON.parse(texto));
            }
        } finally {await new Promise(resolve=>server.close(resolve))}
    }
});

test('M02: el simulador distingue método y ruta en todas las opciones visibles', () => {
    const html=fs.readFileSync(path.resolve(apuntes,'../../Principiante/02. Fundamentos/index.html'),'utf8');
    const controles={};
    for(const id of ['nodeHttpMethod','nodeHttpRoute','nodeHttpQuery','nodeHttpStage','nodeHttpCode']) {
        controles[id]={value:'',addEventListener(event,fn){assert.equal(event,'input');this.update=fn}};
    }
    const metodo=controles.nodeHttpMethod,ruta=controles.nodeHttpRoute,query=controles.nodeHttpQuery;
    metodo.value='GET';
    ruta.value='/api/bienvenida';
    const script=[...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('nodeHttpMethod')"));
    assert.ok(script);
    vm.runInNewContext(script,{document:{getElementById:id=>controles[id]}});
    for(const m of ['GET','POST'])for(const r of ['/api/bienvenida','/api/cursos','/api/estado','/api/ruta-desconocida'])for(const q of ['','backend','frontend']) {
        metodo.value=m;ruta.value=r;query.value=q;query.update();
        const status=m==='GET'&&r!=='/api/ruta-desconocida'?200:m==='POST'&&r==='/api/cursos'?201:404;
        assert.ok(controles.nodeHttpStage.innerHTML.includes('HTTP '+status),JSON.stringify([m,r,q]));
        assert.ok(controles.nodeHttpCode.textContent.includes('writeHead('+status+','));
    }
});

// M08: ejecuta el código literal de guía y presentación con tipos, fechas y archivos reales.
function jsonFuentes() {
    const html = leerLF(path.resolve(apuntes, '../../Principiante/08. JSON/index.html'));
    const guia = leerLF(path.join(apuntes, 'JSON.md'));
    return { html, slides: bloques(html), guias: [...guia.matchAll(/\x60{3}js\n([\s\S]*?)\x60{3}/g)].map(m => m[1]) };
}

test('M08: configuración etiquetada, exclusión de campos y NDJSON conserva número de línea', () => {
    const {guias} = jsonFuentes();
    const fuente = guias.find(b => b.includes('function parseNdjson'));
    assert.ok(fuente);
    const {parsearConfig, salida, parseNdjson} = vm.runInNewContext(fuente+'\n;({parsearConfig,salida,parseNdjson})');
    for (const [entrada, valor] of [['{}',{}], ['{"error":true}',{error:true}], ['{"puerto":0}',{puerto:0}]]) {
        assert.deepEqual(JSON.parse(JSON.stringify(parsearConfig(entrada))), {ok:true,data:valor});
    }
    for (const entrada of [undefined,null,3,{},[],true]) assert.equal(parsearConfig(entrada).mensaje,'Se requiere texto');
    for (const entrada of ['null','[]','[1]','5','true','"texto"']) assert.equal(parsearConfig(entrada).mensaje,'Se requiere un objeto JSON');
    for (const entrada of ['','  ','{"x":}','{"x":1,}',"{'x':1}"]) assert.equal(parsearConfig(entrada).mensaje,'JSON inválido');
    assert.deepEqual(JSON.parse(salida), {id:7,email:'a@b.com'});
    assert.match(salida,/\n  "id": 7/);
    for (const nl of ['\n','\r\n']) {
        assert.deepEqual(JSON.parse(JSON.stringify(parseNdjson(['{"a":1}','  ','{"a":2}',''].join(nl)))),[{a:1},{a:2}]);
        for (const entrada of ['null','[]','{"a":}']) assert.throws(()=>parseNdjson(['{"a":1}','  ',entrada].join(nl)),/Línea 3:/);
    }
    assert.equal(parseNdjson(' \n\r\n').length,0);
    assert.throws(()=>parseNdjson(null),/Se requiere texto NDJSON/);
});

test('M08: reviver de presentación y guía restaura solo el campo acordado en fecha UTC canónica', () => {
    const {slides,guias} = jsonFuentes();
    const entradas = ['2026-11-23T22:00:00.000Z','2026-02-30T22:00:00.000Z','2026-13-01T00:00:00.000Z','2026-11-23','2026-11-23T22:00:00Z',null,42];
    for (const [fuentes,campo] of [[slides,'creado'],[guias,'fecha']]) {
        const fragmento=fuentes.find(b=>b.includes('const isoRegex')&&b.includes('const raw ='));
        assert.ok(fragmento,campo);
        for (const [i,fecha] of entradas.entries()) {
            const texto = JSON.stringify({[campo]:fecha,otro:entradas[0],nested:JSON.parse('{"__proto__":{"x":1},"constructor":7,"normal":1}')});
            const fuente=fragmento.replace(/const raw = [^;]+;/,()=> 'const raw = '+JSON.stringify(texto)+';');
            const logs=[];
            vm.runInNewContext(fuente,{console:{log:x=>logs.push(x),error:x=>assert.fail(x)}});
            assert.deepEqual(logs,[i===0],campo+' '+String(fecha));
            // Comprueba el resultado exacto sin copiar la función de reviver.
            const conResultado=fuente.replace(/console\.log\(data\.[a-z]+ instanceof Date\);/, 'globalThis.resultado = data;');
            const ctx={}; vm.runInNewContext(conResultado,ctx);
            assert.equal(ctx.resultado.otro,entradas[0]);
            assert.equal(Object.hasOwn(ctx.resultado.nested,'__proto__'),false);
            assert.equal(Object.hasOwn(ctx.resultado.nested,'constructor'),false);
            assert.equal(ctx.resultado.nested.normal,1);
            if(i===0) assert.equal(ctx.resultado[campo].toISOString(),fecha);
            else assert.equal(ctx.resultado[campo],fecha);
        }
    }
});

test('M08: archivos CJS y ESM separados, imports JSON y escritura sin sobrescribir la entrada', t => {
    const {slides,guias}=jsonFuentes();
    const dir=temporal(t);
    const write=(f,x)=>fs.writeFileSync(path.join(dir,f),x);
    const config='{"puerto":3000}';
    write('curso.json','{"nombre":"Node"}');
    write('package.json','{"name":"practica-json"}');
    write('datos.json','{"id":7}');
    write('config.json',config);
    const files=slides.find(b=>b.includes('// 1) Guarda como lector.cjs'));
    assert.ok(files);
    const [cjs,esm]=files.split('// 2) Guarda como lector.mjs');
    // El encabezado comentado pertenece al archivo ESM.
    write('lector.cjs',cjs);
    write('lector.mjs','// 2) Guarda como lector.mjs'+esm);
    const imports=slides.find(b=>b.includes('// Opción 1: Import Attributes'));
    assert.ok(imports);
    write('importar.mjs',imports);
    for (const [file,expected] of [['lector.cjs','Node'],['lector.mjs','practica-json 3000'],['importar.mjs','practica-json 7']]) {
        const r=ejecutar(file,dir);
        assert.equal(r.status,0,r.stderr);
        assert.equal(r.stdout.trim(),expected);
    }
    assert.equal(fs.readFileSync(path.join(dir,'config.json'),'utf8'),config);
    assert.equal(fs.readFileSync(path.join(dir,'config-formateado.json'),'utf8'),JSON.stringify({puerto:3000},null,2)+'\n');
    const auxiliares=guias.find(b=>b.includes('export async function leerJson'));
    const uso=guias.find(b=>b.includes("const config = await leerJson('./config.json')"));
    assert.ok(auxiliares&&uso);
    write('archivos.mjs',auxiliares+'\n'+uso);
    assert.equal(ejecutar('archivos.mjs',dir).stdout.trim(),'3000');
    for(const texto of ['{"puerto":"3000"}','{"puerto":}','null','[1]']){
        write('config.json',texto);
        const result=ejecutar('archivos.mjs',dir);
        assert.equal(result.status,1,result.stderr);
        assert.ok(result.stderr);
        assert.equal(fs.readFileSync(path.join(dir,'config.json'),'utf8'),texto);
    }
    assert.equal(ejecutar('lector.mjs',dir).status,1); // JSON válido no equivale a contrato de configuración.
    write('config.json','{"puerto":}');
    assert.equal(ejecutar('lector.mjs',dir).status,1);
    write('json.test.mjs',guias.find(b=>b.includes("test('replacer oculta campos sensibles")));
    const env={...process.env}; delete env.NODE_TEST_CONTEXT;
    const prueba=spawnSync(process.execPath,['--test','--test-reporter=tap','json.test.mjs'],{cwd:dir,env,encoding:'utf8',timeout:10000});
    assert.ifError(prueba.error);
    assert.equal(prueba.status,0,prueba.stderr);
    assert.match(prueba.stdout,/# fail 0/);
    const clon=guias.find(b=>b.includes('const copia = structuredClone(original)'));
    assert.ok(clon);
    write('clonar.cjs',clon);
    const r=ejecutar('clonar.cjs',dir);
    assert.equal(r.status,0,r.stderr);
    assert.deepEqual(r.stdout.trim().split(/\r?\n/),['true true true','0 1','TypeError','DataCloneError']);
});

test('M08: simulador de cinco escenarios y ejemplos del laboratorio conservan resultados', () => {
    const {html}=jsonFuentes();
    const mode={value:'strict',addEventListener(event,fn){assert.equal(event,'input');this.update=fn}};
    const stage={},code={};
    const elementos={jsonSimMode:mode,jsonSimStage:stage,jsonSimCode:code};
    const script=[...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('jsonSimMode')"));
    assert.ok(script);
    vm.runInNewContext(script,{document:{getElementById:id=>elementos[id]}});
    for(const [value,expected] of [['strict','JSON'],['replacer','replacer'],['reviver','fecha'],['traps','BigInt'],['ndjson','NDJSON']]){
        mode.value=value;mode.update();
        assert.ok(stage.innerHTML.includes(expected),value);
        assert.ok(code.textContent.trim(),value);
    }
    // Las demos del editor se ejecutan con sus literales propios, sin depender de una base de datos.
    const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const presets=[...html.matchAll(/data-code="([^"]*)"/g)].map(m=>decode(m[1]));
    assert.equal(presets.length,4);
    for(const [i,preset] of presets.entries()){
        const out={};
        const code=preset.match(/<script>([\s\S]*?)<\/script>/)[1];
        vm.runInNewContext(code,{document:{getElementById:id=>{assert.equal(id,'out');return out;}}});
        assert.match(out.innerHTML,[/JSON serializado/,/Trampas de JSON/,/registros NDJSON/,/typeof infoCursoJSON/][i]);
        if(i===0) {assert.match(out.innerHTML,/true/);assert.doesNotMatch(out.innerHTML,/scrypt\$9988/);}
        if(i===2) assert.match(out.innerHTML,/3 registros NDJSON/);
    }
});

// M04: REPL real y proyecto CommonJS literal, con sesiones e historial aislados.
function repl04(dir, lines) {
    const env = {...process.env, NODE_REPL_HISTORY:path.join(dir,'repl-history')};
    delete env.NODE_TEST_CONTEXT;
    const result=spawnSync(process.execPath,['-i'],{cwd:dir,env,input:lines.join('\n')+'\n',encoding:'utf8',timeout:15000});
    assert.ifError(result.error);
    assert.equal(result.status,0,result.stderr);
    return result.stdout.replace(/\r\n/g,'\n');
}
function replFuentes04() {
    const html=leerLF(path.resolve(apuntes,'../../Principiante/04. REPL/index.html'));
    const guia=leerLF(path.join(apuntes,'REPL.md'));
    const js=[...guia.matchAll(/\x60{3}js\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]);
    return {html,guia,js};
}

test('M04: REPL estándar no borra variables con .clear; guardar, cargar y reiniciar', t=>{
    const {guia}=replFuentes04();
    const dir=temporal(t);
    const transcript=[...guia.matchAll(/\x60{3}text\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]).find(b=>b.includes('> .save sesion-repl.js'));
    assert.ok(transcript);
    const inputs=transcript.split('\n').filter(s=>s.startsWith('> ')).map(s=>s.slice(2));
    const first=repl04(dir,inputs);
    assert.match(first,/> 10\n/);
    assert.match(first,/Identifier 'x' has already been declared/);
    assert.match(first,/Session saved to: sesion-repl\.js/);
    const saved=fs.readFileSync(path.join(dir,'sesion-repl.js'),'utf8').replace(/\r\n/g,'\n');
    assert.ok(saved.includes('const x = 10'));
    assert.doesNotMatch(saved,/Uncaught SyntaxError|const x = 20/);
    assert.match(repl04(dir,['.load sesion-repl.js','x','.exit']),/> 10\n/);
    assert.match(repl04(dir,['typeof x','.exit']),/undefined/);
    const more=repl04(dir,['15 + 27','_ * 2','function cancelada() {','.break','typeof cancelada','await Promise.resolve(42)','.exit']);
    assert.match(more,/> 42\n/);
    assert.match(more,/> 84\n/);
    assert.match(more,/'undefined'/);
});

test('M04: catálogo literal en dos procesos REPL, errores sin mutación y contrato JSON',t=>{
    const {html,js}=replFuentes04();
    const dir=temporal(t);
    // Extrae el archivo de la guía y la secuencia real de la diapositiva.
    const catalogo=js.find(b=>b.includes('function validarTexto(texto)')&&b.includes('module.exports'));
    assert.ok(catalogo);
    fs.writeFileSync(path.join(dir,'catalogo.cjs'),catalogo);
    const slide=bloques(html).find(b=>b.includes("const app = require('./catalogo.cjs')"));
    assert.ok(slide);
    const inputs=slide.split('\n').filter(s=>s.trim()&&!s.startsWith('//'));
    const out=repl04(dir,[...inputs.slice(0,-1),'console.log(JSON.stringify(app.estadisticas()))',inputs.at(-1)]);
    assert.match(out,/"cantidad":3,"cuposDisponibles":39,"precioPromedio":71666\.66666666667/);
    const archivo=path.join(dir,'cursos.json');
    const rows=JSON.parse(fs.readFileSync(archivo,'utf8'));
    assert.equal(rows.length,3);
    assert.equal(rows.find(c=>c.id===3).cupos,19);
    // El REPL con entrada canalizada no espera el await antes de consumir otra línea.
    // Encadena las comprobaciones a la carga; en una sesión interactiva se espera el prompt.
    const next=repl04(dir,["const app = require('./catalogo.cjs')",'await (async () => { await app.cargar(); console.log(JSON.stringify(app.estadisticas())); try { app.inscribir(999) } catch (e) { console.log(e.message) } try { app.agregar(" ", -1, 0) } catch (e) { console.log(e.message) } console.log(JSON.stringify(app.listar())) })()']);
    assert.match(next,/Curso no encontrado/);
    assert.match(next,/El nombre debe ser un texto no vacío/);
    assert.ok(next.includes(JSON.stringify(rows)),next+"\nEXPECTED: "+JSON.stringify(rows));
    // Contratos de error adicionales sobre la misma implementación, no una copia reescrita.
    const harness=`
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const app=require('./catalogo.cjs');
(async()=>{
  await app.cargar();
  const base=app.listar();
  assert.throws(()=>app.agregar('Seguro',10,Number.MAX_SAFE_INTEGER+1),/entero seguro/);
  const cero=app.agregar('Sin cupos',0,0);
  assert.throws(()=>app.inscribir(cero.id),/No quedan cupos/);
  assert.equal(app.buscar('sin CUPOS')[0].cupos,0);
  const copy=app.listar();copy[0].nombre='modificado';assert.equal(app.listar()[0].nombre,base[0].nombre);
  const previo=app.listar();
  await fs.writeFile('cursos.json',JSON.stringify([{id:1,nombre:'A',precio:0,cupos:0},{id:1,nombre:'B',precio:1,cupos:1}]));
  await assert.rejects(app.cargar(),/Formato de catálogo inválido/);
  assert.deepEqual(app.listar(),previo);
  await fs.writeFile('cursos.json',JSON.stringify([{id:Number.MAX_SAFE_INTEGER,nombre:' A ',precio:0,cupos:0,extra:{a:1}}]));
  await app.cargar();assert.deepEqual(app.listar(),[{id:Number.MAX_SAFE_INTEGER,nombre:'A',precio:0,cupos:0}]);
  assert.throws(()=>app.agregar('Nuevo',0,0),/identificadores seguros/);
  await fs.writeFile('cursos.json',JSON.stringify([{id:1,nombre:'A',precio:Number.MAX_VALUE,cupos:0},{id:2,nombre:'B',precio:Number.MAX_VALUE,cupos:0}]));
  await app.cargar();assert.throws(()=>app.estadisticas(),/Estadísticas fuera de rango/);
})().catch(error=>{console.error(error);process.exitCode=1});
`;
    fs.writeFileSync(path.join(dir,'verificar.cjs'),harness);
    const r=ejecutar('verificar.cjs',dir);assert.equal(r.status,0,r.stderr);
});

test('M04: simulación separada del REPL y demo de avance con contrato entero',()=>{
    const {html}=replFuentes04();
    const ids=['nodeReplCmd','nodeReplMult','nodeReplMultVal','nodeReplStage','nodeReplCode'];
    const elementos=Object.fromEntries(ids.map(id=>[id,{value:'',addEventListener(event,fn){assert.equal(event,'input');this.update=fn}}]));
    elementos.nodeReplCmd.value='math';elementos.nodeReplMult.value='2';
    const script=[...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('nodeReplCmd')"));
    assert.ok(script);
    vm.runInNewContext(script,{document:{getElementById:id=>elementos[id]}});
    for(const [mode,expected] of [['math','42'],['const','undefined'],['await','{ ok: true }'],['help','.clear'],['save','sesion-repl.js']]){
        elementos.nodeReplCmd.value=mode;elementos.nodeReplCmd.update();
        assert.ok(elementos.nodeReplStage.innerHTML.includes(expected));
        assert.ok(elementos.nodeReplStage.innerHTML.includes('Simulación REPL'));
    }
    for(let n=1;n<=10;n++){
        elementos.nodeReplCmd.value='prev';elementos.nodeReplMult.value=String(n);elementos.nodeReplMult.update();
        assert.ok(elementos.nodeReplCode.textContent.includes('Print: '+42*n));
    }
    const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const preset=decode(html.match(/data-code="([^"]*)"/)[1]);
    const source=preset.match(/<script>([\s\S]*?)<\/script>/)[1];
    const out={};const ctx={document:{getElementById:()=>out}};
    vm.runInNewContext(source,ctx);
    assert.match(out.innerHTML,/8\/17 \(47%\)/);
    assert.match(out.innerHTML,/60\/60 \(100%\)/);
    for(const expr of ["registrarAvance(1,1.5)","registrarAvance(1,NaN)","registrarAvance(1,'3')","registrarAvance(1,18)","agregarCurso(1,'Duplicado',2)","agregarCurso(3,'Vacío',0)"]){
        assert.throws(()=>vm.runInNewContext(expr,ctx),/inválido/);
    }
    assert.equal(vm.runInNewContext('catalogo[0].completadas',ctx),8);
});

test('M04: laboratorio guiado literal conserva cupos, suma y archivo JSON',t=>{
    const {guia}=replFuentes04();
    const lab=guia.split('## 15. Laboratorio guiado paso a paso')[1].split('## 16.')[0];
    const blocks=[...lab.matchAll(/\x60{3}js\n([\s\S]*?)\x60{3}/g)].map(m=>m[1].trim());
    assert.equal(blocks.length,7);
    const dir=temporal(t);
    // El laboratorio pide esperar el prompt tras cada await; emula esa espera encadenando las dos operaciones.
    const [req,write,read]=blocks[6].split('\n');
    const lines=[blocks[0],blocks[1].replace(/\n/g,' '),...blocks.slice(2,6).flatMap(b=>b.split('\n')),req,
        'await (async () => { '+write+'; console.log(JSON.stringify('+read+')) })()'];
    const result=repl04(dir,lines);
    assert.doesNotMatch(result,/Uncaught|SyntaxError/);
    assert.match(result,/> 250000\n/);
    const rows=JSON.parse(fs.readFileSync(path.join(dir,'catalogo.json'),'utf8'));
    assert.equal(rows.length,3);
    assert.equal(rows.find(c=>c.nombre==='Git').cupos,14);
    assert.equal(rows.reduce((sum,c)=>sum+c.precio,0),250000);
    assert.ok(result.includes(JSON.stringify(rows)));
});

// M05: ejercita el material publicado, sin depender de una implementación duplicada.
function fuentes05() {
    const html=leerLF(path.resolve(apuntes,'../../Principiante/05. JavaScriptModerno/index.html'));
    const guia=leerLF(path.join(apuntes,'JAVASCRIPT MODERNO.md'));
    const js=[...guia.matchAll(/\x60{3}js\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]);
    const porSeccion=(start,end)=>guia.split(start)[1].split(end)[0];
    const extraer=(s,lang='js')=>[...s.matchAll(new RegExp('\\x60{3}'+lang+'\\n([\\s\\S]*?)\\x60{3}','g'))].map(m=>m[1]);
    return {html,guia,js,porSeccion,extraer};
}
test('M05: ejemplos de presentación independientes, configuración real y errores distinguidos',t=>{
    const {html}=fuentes05(), dir=temporal(t);
    const examples=bloques(html);
    const arrays=examples.find(b=>b.includes('const etiquetas = disponibles.map'));
    const copy=examples.find(b=>b.includes('const copiaSegura = structuredClone'));
    const collections=examples.find(b=>b.includes('const etiquetasUnicas ='));
    assert.ok(arrays&&copy&&collections);
    for(const [file,code,re] of [
        ['arrays.cjs',arrays,/675[\s\S]*undefined/],
        ['copia.cjs',copy,/85 25[\s\S]*localhost 10\.0\.0\.5/],
        ['colecciones.cjs',collections,/cursoA: 16, cursoB: 40[\s\S]*12[\s\S]*false/]
    ]){
        fs.writeFileSync(path.join(dir,file),code);
        const r=ejecutar(file,dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,re);
    }
    const cfg=examples.find(b=>b.includes('async function cargarConfig'));
    assert.ok(cfg);
    fs.writeFileSync(path.join(dir,'cargar.mjs'),cfg);
    const run=()=>ejecutar('cargar.mjs',dir);
    let r=run();assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/puerto: 3000, origen: 'respaldo'/);
    for(const n of [0,3000,65535]){
        fs.writeFileSync(path.join(dir,'config.json'),JSON.stringify({puerto:n}));
        r=run();assert.equal(r.status,0,r.stderr);assert.match(r.stdout,new RegExp('puerto: '+n+", origen: 'archivo'"));
    }
    for(const [input,error] of [['{','SyntaxError'],['null','Puerto de configuración inválido'],['[]','Puerto de configuración inválido'],['{"puerto":"0"}','Puerto de configuración inválido'],['{"puerto":65536}','Puerto de configuración inválido'],['{"puerto":-1}','Puerto de configuración inválido'],['{"puerto":2.5}','Puerto de configuración inválido']]){
        fs.writeFileSync(path.join(dir,'config.json'),input);
        r=run();assert.equal(r.status,1);assert.match(r.stderr,new RegExp(error));assert.doesNotMatch(r.stdout,/respaldo/);
    }
    // En Linux una carpeta no es un fichero de configuración, y el error no es ENOENT.
    fs.rmSync(path.join(dir,'config.json'));fs.mkdirSync(path.join(dir,'config.json'));
    r=run();assert.equal(r.status,1);assert.doesNotMatch(r.stdout,/respaldo/);assert.ok(r.stderr);
});

test('M05: guía, laboratorio, módulos y catálogo literal con entradas inválidas y sin alias',t=>{
    const {porSeccion,extraer}=fuentes05(),dir=temporal(t);
    const mod=porSeccion('## 6. Módulos','## 7.');
    fs.mkdirSync(path.join(dir,'src'));
    fs.writeFileSync(path.join(dir,'package.json'),extraer(mod,'json')[0]);
    const [math,app]=extraer(mod);
    fs.writeFileSync(path.join(dir,'src','matematicas.js'),math);
    fs.writeFileSync(path.join(dir,'src','index.js'),app);
    let r=ejecutar('src/index.js',dir);assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),'5 8');
    const lab=extraer(porSeccion('## 9. Laboratorio','## 10.'))[0];
    fs.writeFileSync(path.join(dir,'laboratorio.cjs'),lab);
    r=ejecutar('laboratorio.cjs',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/JavaScript[\s\S]*Total de horas: 30/);
    fs.writeFileSync(path.join(dir,'laboratorio.cjs'),lab.replace('buscarPorId(2)','buscarPorId(99)')); 
    r=ejecutar('laboratorio.cjs',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/Curso no encontrado[\s\S]*Total de horas: 30/);
    const proj=porSeccion('## 10. Proyecto integrador','## 11.');
    fs.writeFileSync(path.join(dir,'package.json'),extraer(proj,'json')[0]);
    const [validaciones,catalogo,index,pruebas]=extraer(proj);
    const extension=extraer(porSeccion('### A3\n\nAgrega a','### Retos de la presentación'));
    assert.equal(extension.length,2);
    for(const [f,source] of [['validaciones.js',validaciones],['catalogo.js',catalogo+'\n'+extension[0]],['index.js',index],['catalogo.test.js',pruebas+'\n'+extension[1]]]) fs.writeFileSync(path.join(dir,'src',f),source);
    r=ejecutar('src/index.js',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/cantidad: 3, horasTotales: 36/);assert.match(r.stdout,/Validación correcta/);
    r=spawnSync(process.execPath,['--test','src/catalogo.test.js'],{cwd:dir,encoding:'utf8',timeout:15000});assert.ifError(r.error);assert.equal(r.status,0,r.stderr+r.stdout);
    const harness=`
import assert from 'node:assert/strict';
// Resolver desde el archivo temporal del harness, no desde scripts/ del repositorio.
const {agregarCurso,listarCursos,buscarCurso,filtrarPorCategoria,resumen,eliminarCurso}=await import(new URL('src/catalogo.js',import.meta.url));
const uno=agregarCurso({titulo:'  Curso  ',horas:4,categoria:null});
assert.deepEqual(uno,{id:1,titulo:'Curso',horas:4,categoria:'General'});
uno.titulo='Alterado'; uno.horas=999; assert.equal(buscarCurso(1).titulo,'Curso');
listarCursos()[0].categoria='Alterado';filtrarPorCategoria('General')[0].horas=-1;
assert.equal(resumen().horasTotales,4);assert.equal(buscarCurso(123),null);
for(const entrada of [null, [], 42, {titulo:'abc',horas:1,categoria:{}},{titulo:'abc',horas:1,categoria:'  '},{titulo:'abc',horas:'2'},{titulo:'abc',horas:Infinity},{titulo:'abc',horas:0}]){
  assert.throws(()=>agregarCurso(entrada));assert.deepEqual(resumen(),{cantidad:1,horasTotales:4});
}
const dos=agregarCurso({titulo:'Segundo',horas:2,categoria:' Backend '}); assert.equal(dos.id,2);
assert.equal(filtrarPorCategoria('Backend').length,1);assert.equal(eliminarCurso(2),true);assert.equal(eliminarCurso(2),false);
const grande=agregarCurso({titulo:'Magnitud',horas:Number.MAX_VALUE});assert.equal(grande.id,3);
assert.throws(()=>agregarCurso({titulo:'Exceso',horas:Number.MAX_VALUE}),/rango/);
assert.equal(resumen().cantidad,2);assert.ok(Number.isFinite(resumen().horasTotales));
`;
    fs.writeFileSync(path.join(dir,'verificar.mjs'),harness);
    r=ejecutar('verificar.mjs',dir);assert.equal(r.status,0,r.stderr);
});

test('M05: promedio denso y casos límite, actualización inmutable y retos con ausencia',t=>{
    const {js,porSeccion,extraer}=fuentes05(),dir=temporal(t);
    const porcentaje=js.find(b=>b.includes('function calcularPorcentaje(obtenido, total)'));
    fs.writeFileSync(path.join(dir,'porcentaje.cjs'),porcentaje+`
const assert=require('node:assert/strict');
assert.equal(calcularPorcentaje(0,10),0);assert.equal(calcularPorcentaje(10,10),100);
for (const [a,b] of [[0,0],['1',2],[3,2],[-1,2],[NaN,3],[1,Infinity]]) assert.throws(()=>calcularPorcentaje(a,b));
`);
    const p=ejecutar('porcentaje.cjs',dir);assert.equal(p.status,0,p.stderr);assert.match(p.stdout,/90[\s\S]*true/);
    const media=js.find(b=>b.includes('function promedio(notas)'));
    assert.ok(media);
    fs.writeFileSync(path.join(dir,'media.cjs'),media+`
const assert=require('node:assert/strict');
assert.equal(promedio([0,0]),0);assert.equal(promedio([-1,1]),0);
for(const x of [[],[,'x'],[,80],[NaN],[Infinity],['80'],null,{}]) assert.throws(()=>promedio(x));
assert.throws(()=>promedio([Number.MAX_VALUE,Number.MAX_VALUE]),RangeError);
`);
    let r=ejecutar('media.cjs',dir);assert.equal(r.status,0,r.stderr);assert.equal(r.stdout.trim(),'90');
    const update=js.find(b=>b.includes('function actualizarCurso(cursos, id, cambios)'));
    fs.writeFileSync(path.join(dir,'update.cjs'),update);r=ejecutar('update.cjs',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/HTML HTML5/);
    const retos=extraer(porSeccion('### Retos de la presentación','## 13.'))[0];
    fs.writeFileSync(path.join(dir,'retos.cjs'),retos);r=ejecutar('retos.cjs',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/85[\s\S]*0 5432[\s\S]*0 5432 5432/);
    fs.writeFileSync(path.join(dir,'retos.cjs'),retos.replace('[55, 70, 85, 100]','[10, 20]'));r=ejecutar('retos.cjs',dir);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/\[\] null/);
});

test('M05: cuatro simulaciones reproducibles y dos presets del navegador',()=>{
    const {html}=fuentes05();
    const ids=['jsSimMode','jsSimStage','jsSimCode'];
    const ctl=Object.fromEntries(ids.map(id=>[id,{value:'pipeline',addEventListener(type,fn){assert.equal(type,'input');this.update=fn}}]));
    vm.runInNewContext([...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('jsSimMode')")),{document:{getElementById:id=>ctl[id]}});
    for(const [mode,last] of [['pipeline',675],['destructuring',undefined],['nullish','auto-firmado'],['shallow','10.0.0.8']]){
        ctl.jsSimMode.value=mode;ctl.jsSimMode.update();
        const values=[];vm.runInNewContext(ctl.jsSimCode.textContent,{console:{log:(...args)=>values.push(args)},structuredClone});
        assert.equal(values.at(-1).at(-1),last);
        assert.ok(ctl.jsSimStage.innerHTML.length>0);
    }
    const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const presets=[...html.matchAll(/data-code="([^"]*)"/g)].map(m=>decode(m[1]));
    assert.equal(presets.length,2);
    for(const [i,source] of presets.entries()){
        const out={};vm.runInNewContext(source.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:()=>out}});
        if (i===0) {assert.match(out.innerHTML,/720/);assert.doesNotMatch(out.innerHTML,/Monitor 27/)}
        else {assert.match(out.innerHTML,/Puerto \(\?\?\):<\/strong> 0/);assert.match(out.innerHTML,/5000ms/);}
    }
});

// M01: extrae los archivos completos del material y ejecuta los mismos ejemplos en Node.
function introFuentes01() {
    const html = leerLF(path.resolve(apuntes,'../../Principiante/01. Introduccion/index.html'));
    const guia = leerLF(path.join(apuntes,'INTRODUCCION.md'));
    const js = [...guia.matchAll(/\x60{3}js\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]);
    return {html,guia,js};
}
function proyectoIntro01(t) {
    const {guia,js} = introFuentes01();
    const dir = temporal(t);
    const manifest = [...guia.matchAll(/\x60{3}json\n([\s\S]*?)\x60{3}/g)].map(m=>m[1]).find(b=>b.includes('curso-desarrollo-web-api'));
    assert.ok(manifest);
    for(const [file,source] of [
        ['package.json',manifest],['src/data/cursos.js',js.find(b=>b.includes('export const cursos = ['))],
        ['src/utils/responder.js',js.find(b=>b.includes('export function responderJSON'))],
        ['src/server.js',js.find(b=>b.includes('const puertoTexto = process.env.PORT'))]
    ]) {
        assert.ok(source,file);
        fs.mkdirSync(path.dirname(path.join(dir,file)),{recursive:true});
        fs.writeFileSync(path.join(dir,file),source);
    }
    return dir;
}
function envIntro01(port) {
    const env = {...process.env,PORT:String(port)};
    delete env.NODE_TEST_CONTEXT;
    return env;
}
async function servidorIntro01(t,dir,file,port=0) {
    const {spawn} = require('node:child_process');
    const child = spawn(process.execPath,[file],{cwd:dir,env:envIntro01(port),stdio:['ignore','pipe','pipe']});
    // Garantiza cierre incluso si una aserción falla: primero proceso, luego archivos de prueba.
    const closed = new Promise(resolve=>child.once('close',resolve));
    let output='',errors='';
    child.stderr.on('data',d=>{errors+=d});
    let actual;
    try {
        actual = await new Promise((resolve,reject)=>{
            const timer=setTimeout(()=>reject(Error('El servidor no inició: '+output+errors)),10000);
            child.once('error',e=>{clearTimeout(timer);reject(e)});
            child.once('close',code=>{clearTimeout(timer);reject(Error('Salida '+code+': '+output+errors))});
            child.stdout.on('data',d=>{
                output+=d;
                const match=output.match(/http:\/\/127\.0\.0\.1:(\d+)\r?\n/);
                if(match){clearTimeout(timer);resolve(Number(match[1]))}
            });
        });
        assert.ok(actual>0 && actual<=65535);
    } catch(e) {
        child.kill();
        await closed;
        throw e;
    }
    return {port:actual,base:'http://127.0.0.1:'+actual,child,async close(){
        if(child.exitCode===null) child.kill();
        await closed;
    }};
}
async function objetivoIntro01(port,target) {
    const net=require('node:net');
    return new Promise((resolve,reject)=>{
        const socket=net.createConnection({host:'127.0.0.1',port});
        let raw='';
        socket.setTimeout(5000,()=>socket.destroy(Error('Tiempo de espera agotado')));
        socket.on('error',reject);
        socket.on('connect',()=>socket.write('GET '+target+' HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n'));
        socket.on('data',d=>{raw+=d});
        socket.on('end',()=>resolve(raw));
    });
}
test('M01: proyecto ESM literal, puerto real y contrato HTTP sin caída ante objetivo inválido',async t=>{
    const dir=proyectoIntro01(t);
    // PORT inválido debe fallar con un diagnóstico propio y sin RangeError del runtime.
    for(const port of ['abc','',' ','-1','65536','1.2','1e3','0x10','Infinity']){
        const r=spawnSync(process.execPath,['src/server.js'],{cwd:dir,env:envIntro01(port),encoding:'utf8',timeout:10000});
        assert.ifError(r.error);
        assert.equal(r.status,1,port);
        assert.match(r.stderr,/PORT inválido/);
        assert.doesNotMatch(r.stderr,/RangeError|TypeError/);
        assert.equal(r.stdout,'');
    }
    const live=await servidorIntro01(t,dir,'src/server.js');
    try {
        for(const [method,route,status] of [['GET','/',200],['GET','/api/bienvenida',200],['GET','/api/bienvenida?nombre=Laura',200],
            ['GET','/api/cursos',200],['GET','/api/salud',200],['GET','/no-existe',404],['POST','/api/cursos',405],
            ['POST','/no-existe',405],['GET','/api/bienvenida?nombre=%20',400],['GET','/api/bienvenida?nombre='+'a'.repeat(61),400]]){
            const r=await fetch(live.base+route,{method,signal:AbortSignal.timeout(5000)});
            assert.equal(r.status,status,method+' '+route);
            assert.match(r.headers.get('content-type'),/application\/json/);
            assert.equal(r.headers.get('cache-control'),'no-store');
            const data=await r.json();
            if(status===405)assert.equal(r.headers.get('allow'),'GET');
            if(route==='/api/cursos'&&status===200)assert.equal(data.total,3);
            if(route==='/api/bienvenida'&&status===200)assert.match(data.mensaje,/estudiante/);
            if(route.includes('Laura'))assert.match(data.mensaje,/Laura/);
        }
        for(const raw of ['http://[','http://localhost/api/salud','//localhost/api/salud','/api/salud#fragmento','/\\api/salud']){
            const response=await objetivoIntro01(live.port,raw);
            assert.match(response,/^HTTP\/1\.[01] 400 /,raw);
            assert.equal((await fetch(live.base+'/api/salud',{signal:AbortSignal.timeout(5000)})).status,200);
        }
        const head=await fetch(live.base+'/api/salud',{method:'HEAD',signal:AbortSignal.timeout(5000)});
        assert.equal(head.status,405);assert.equal(head.headers.get('allow'),'GET');assert.equal(await head.text(),'');
        assert.equal(live.child.exitCode,null);
    } finally {await live.close()}
});
test('M01: laboratorio literal en Node real distingue GET, 404 y 405',async t=>{
    const {js}=introFuentes01();
    const dir=temporal(t);
    const source=js.find(b=>b.includes("'API funcionando'"));
    assert.ok(source);
    // Única adaptación: el puerto efímero evita ocupar el 3000 de otras pruebas.
    assert.equal(source.split("server.listen(3000, '127.0.0.1'").length,2);
    fs.writeFileSync(path.join(dir,'app.mjs'),source.replace("server.listen(3000, '127.0.0.1'","server.listen(0, '127.0.0.1'"));
    const live=await servidorIntro01(t,dir,'app.mjs');
    try {
        const ok=await fetch(live.base+'/salud?comprobar=1',{signal:AbortSignal.timeout(5000)});
        assert.equal(ok.status,200);assert.deepEqual(await ok.json(),{estado:'ok'});
        assert.equal((await fetch(live.base+'/',{signal:AbortSignal.timeout(5000)})).status,200);
        assert.equal((await fetch(live.base+'/inexistente',{signal:AbortSignal.timeout(5000)})).status,404);
        const post=await fetch(live.base+'/salud',{method:'POST',signal:AbortSignal.timeout(5000)});
        assert.equal(post.status,405);assert.equal(post.headers.get('allow'),'GET');
        assert.match(await objetivoIntro01(live.port,'http://['),/^HTTP\/1\.[01] 400 /);
        assert.equal((await fetch(live.base+'/salud',{signal:AbortSignal.timeout(5000)})).status,200);
    } finally {await live.close()}
});
test('M01: CLI y simulación reproducibles, ausencia frente a argumento vacío y los 17 módulos',t=>{
    const {html,js}=introFuentes01();
    const dir=temporal(t);
    const cli=bloques(html).find(code=>code.includes('const nombre = process.argv[2]'));
    assert.ok(cli);fs.writeFileSync(path.join(dir,'hola.cjs'),cli);
    const ids=['introMode','introArg','introStage','introCode'];
    const context=Object.fromEntries(ids.map(id=>[id,{value:'',addEventListener(event,fn){assert.equal(event,'input');this.update=fn}}]));
    context.introMode.value='env';
    const script=[...html.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(b=>b.includes("getElementById('introMode')"));
    assert.ok(script);
    vm.runInNewContext(script,{document:{getElementById:id=>context[id]}});
    assert.match(context.introStage.innerHTML,/NO tiene document/);
    for(const [choice,args,saludo] of [['Ana',['Ana'],'¡Hola, Ana!'],['Carlos',['Carlos'],'¡Hola, Carlos!'],['',[],'¡Hola, Estudiante!'],['empty',[''],'¡Hola, !']]){
        const r=spawnSync(process.execPath,['hola.cjs',...args],{cwd:dir,encoding:'utf8',timeout:10000});
        assert.ifError(r.error);assert.equal(r.status,0);
        assert.equal(r.stdout.trim(),saludo+' Ejecutando Node '+process.version);
        context.introMode.value='argv';context.introArg.value=choice;context.introArg.update();
        assert.ok(context.introStage.innerHTML.includes('Salida: '+saludo));
        if(choice==='empty')assert.match(context.introStage.innerHTML,/cadena vacía/);
        if(choice==='')assert.match(context.introStage.innerHTML,/undefined/);
    }
    const intro=bloques(html).find(b=>b.includes('const totalModulos ='));
    fs.writeFileSync(path.join(dir,'modulos.cjs'),intro);
    assert.match(ejecutar('modulos.cjs',dir).stdout,/17 módulos/);
    assert.match(html,/16\. Autenticación JWT · 17\. Despliegue/);
    const basic=js.find(b=>b.includes('function saludar(nombre)'));
    fs.writeFileSync(path.join(dir,'saludo.cjs'),basic);
    assert.equal(ejecutar('saludo.cjs',dir).stdout.trim(),'¡Hola, Ana!');
    const advanced=js.find(b=>b.includes("console.log('Carpeta:', process.cwd())"));
    fs.writeFileSync(path.join(dir,'entorno.cjs'),advanced);
    const out=ejecutar('entorno.cjs',dir).stdout;
    assert.ok(out.includes(process.version));assert.ok(out.includes(process.platform));assert.ok(out.includes(dir));
});

// M03: ejecuta el programa mostrado y los manifiestos que copia el estudiante.
function fuentesInstalacion03() {
    const page=leerLF(path.resolve(__dirname,'../NODE/Principiante/03. Instalacion/index.html'));
    const guide=leerLF(path.join(apuntes,'INSTALACION.md'));
    const code=bloques(page).find(b=>b.includes('const puertoTexto = process.argv[2]'));
    const guideCode=[...guide.matchAll(/^\x60{3}js\n([\s\S]*?)^\x60{3}$/gm)].map(m=>m[1].trimEnd()).find(b=>b.includes('const puertoTexto = process.argv[2]'));
    assert.equal(code.trimEnd(),guideCode);
    const manifest=bloques(page).find(b=>b.includes('"name": "entorno-node"'));
    const guideManifest=[...guide.matchAll(/^\x60{3}json\n([\s\S]*?)^\x60{3}$/gm)].map(m=>m[1]).find(b=>b.includes('"name": "mi-primer-proyecto"'));
    return {page,guide,code,manifest:JSON.parse(manifest),guideManifest:JSON.parse(guideManifest)};
}
function envInstalacion03(port) {
    const env=entornoAislado();
    for(const key of Object.keys(env)) if(key.toUpperCase()==='ACADEMIA_PORT') delete env[key];
    if(port!==undefined) env.ACADEMIA_PORT=port;
    return env;
}
test('M03: manifiestos JSON válidos, index.js literal, precedencia y errores reales',t=>{
    const {code,manifest,guideManifest,guide}=fuentesInstalacion03();
    for(const pkg of [manifest,guideManifest]){
        assert.equal(pkg.private,true);
        assert.deepEqual(pkg.scripts,{start:'node index.js',dev:'node --watch index.js'});
    }
    const dir=temporal(t);
    fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify(guideManifest));
    fs.writeFileSync(path.join(dir,'index.js'),code);
    fs.writeFileSync(path.join(dir,'.env'),'ACADEMIA_PORT=4000\n');
    const run=(args,port)=>{
        const r=spawnSync(process.execPath,args,{cwd:dir,env:envInstalacion03(port),encoding:'utf8',timeout:10000});
        assert.ifError(r.error);
        return r;
    };
    assert.equal(run(['--check','index.js']).status,0);
    for(const [args,env,expected] of [
        [['index.js'],undefined,3000],
        [['index.js'], '3500',3500],
        [['--env-file=.env','index.js'],undefined,4000],
        [['--env-file=.env','index.js'],'5000',5000],
        [['--env-file=.env','index.js','4500'],'5000',4500],
        [['index.js','1'],'invalid',1],
        [['index.js','65535'],undefined,65535],
    ]){
        const r=run(args,env);
        assert.equal(r.status,0,r.stderr);
        assert.equal(r.stderr,'');
        assert.deepEqual(r.stdout.trim().split(/\r?\n/),['Puerto de práctica: '+expected,'Node: '+process.version]);
    }
    for(const invalid of ['0','65536','2.5','','texto','1e3',' 1','-1']){
        const r=run(['index.js',invalid],'4000');
        assert.equal(r.status,1);
        assert.match(r.stderr,/Puerto inválido/);
        assert.equal(r.stdout,'');
    }
    assert.equal(run(['index.js'],'').status,1);
    const missing=run(['--env-file=ausente.env','index.js']);
    assert.notEqual(missing.status,0);
    assert.equal(missing.stdout,'');
    const reto=[...guide.matchAll(/^\x60{3}js\n([\s\S]*?)^\x60{3}$/gm)].map(m=>m[1]).find(b=>b.includes('function validarPuerto(texto)'));
    fs.writeFileSync(path.join(dir,'reto.js'),reto);
    assert.match(run(['reto.js','65535']).stdout,/Puerto de práctica: 65535/);
    assert.equal(run(['reto.js','65536']).status,1);
    assert.match(run(['--env-file=.env','reto.js']).stdout,/Puerto de práctica: 4000/);
    assert.match(run(['--env-file=.env','reto.js'],'5000').stdout,/Puerto de práctica: 5000/);
    assert.match(run(['--env-file=.env','reto.js','4500'],'5000').stdout,/Puerto de práctica: 4500/);
});
test('M03: simulador genera scripts portables y no afirma escuchar un servidor',t=>{
    const {page,code}=fuentesInstalacion03();
    const dir=temporal(t);
    fs.writeFileSync(path.join(dir,'index.js'),code);
    const ids=['nodeInstCmd','nodeInstType','nodeInstPort','nodeInstPortVal','nodeInstStage','nodeInstCode'];
    const controls=Object.fromEntries(ids.map(id=>[id,{value:'',addEventListener(event,fn){ assert.equal(event,'input');this.update=fn; }}]));
    controls.nodeInstCmd.value='watch';
    controls.nodeInstType.value='commonjs';
    controls.nodeInstPort.value='4500';
    const script=[...page.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('nodeInstCmd')"));
    vm.runInNewContext(script,{document:{getElementById:id=>controls[id]}});
    for(const type of ['commonjs','module']){
        controls.nodeInstType.value=type;
        for(const port of [3000,4500,8080]){
            controls.nodeInstPort.value=String(port);
            controls.nodeInstPort.update();
            const pkg=JSON.parse(controls.nodeInstCode.textContent);
            assert.equal(pkg.type,type);
            assert.equal(pkg.private,true);
            assert.equal(pkg.scripts.dev,'node --watch index.js '+port);
            assert.equal(controls.nodeInstPortVal.textContent,String(port));
            assert.match(controls.nodeInstStage.innerHTML,/simulación/);
            assert.match(controls.nodeInstStage.innerHTML,new RegExp('Puerto de práctica: '+port));
            assert.doesNotMatch(controls.nodeInstStage.innerHTML,/Servidor escuchando/);
            fs.writeFileSync(path.join(dir,'package.json'),JSON.stringify(pkg));
            // Ejecuta el mismo programa y argumento. El modo watch se verifica aparte en la terminal.
            const r=spawnSync(process.execPath,['index.js',String(port)],{cwd:dir,env:envInstalacion03(),encoding:'utf8',timeout:10000});
            assert.ifError(r.error);
            assert.equal(r.status,0,r.stderr);
            assert.match(r.stdout,new RegExp('Puerto de práctica: '+port));
        }
    }
    for(const cmd of ['version','where','nvm']){
        controls.nodeInstCmd.value=cmd;
        controls.nodeInstCmd.update();
        assert.ok(controls.nodeInstStage.innerHTML.length>0);
    }
    const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const preset=decode(page.match(/data-code="([^"]*)"/)[1]);
    const textarea=decode(page.match(/<textarea[^>]*>([\s\S]*?)<\/textarea>/)[1]);
    assert.equal(preset,textarea);
    const out={};
    vm.runInNewContext(preset.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:()=>out}});
    const pkg=JSON.parse(out.innerHTML.match(/<pre>([\s\S]*?)<\/pre>/)[1]);
    assert.equal(pkg.private,true);
    assert.deepEqual(pkg.scripts,{start:'node index.js',dev:'node --watch index.js'});
});

// M09: ejecuta el código publicado literalmente, sin servicios externos ni dependencias.
function fuentesAsincronia09() {
    const root = path.resolve(__dirname, '../NODE');
    const guide = leerLF(path.join(root, 'Documentacion/apuntes/ARQUITECTURA INTERNA ASINCRONIA.md'));
    const page = leerLF(path.join(root, 'Intermedio/09. Asincronia/index.html'));
    const js = [...guide.matchAll(/^\x60{3}js\n([\s\S]*?)^\x60{3}$/gm)].map(m => m[1].trimEnd());
    return {root, guide, page, js, slides: bloques(page).map(s => s.replace(/&#x27;/g, "'").trimEnd())};
}
test('M09: proyecto literal, errores por posición y ninguna promesa sin manejar', t => {
    const {guide, js} = fuentesAsincronia09();
    const dir = temporal(t);
    fs.mkdirSync(path.join(dir, 'src'));
    fs.mkdirSync(path.join(dir, 'test'));
    fs.writeFileSync(path.join(dir, 'package.json'), guide.match(/^\x60{3}json\n([\s\S]*?)^\x60{3}$/m)[1]);
    for (const [file, needle] of [
        ['src/simulador.js', 'export async function ejecutarTarea'],
        ['src/index.js', "import { ejecutarLote } from './simulador.js'"],
        ['test/simulador.test.js', "import test from 'node:test'"]
    ]) fs.writeFileSync(path.join(dir, file), js.find(s => s.includes(needle)));
    const run = (...args) => {
        const env = entornoAislado();
        delete env.NODE_TEST_CONTEXT; // Permite ejecutar el arnés hijo sin heredar el contexto de node:test.
        const r = spawnSync(process.execPath, ['--unhandled-rejections=strict', ...args], {cwd:dir, env, encoding:'utf8', timeout:10000});
        assert.ifError(r.error);
        assert.equal(r.status, 0, r.stderr);
        assert.equal(r.stderr, '');
        return r.stdout;
    };
    const report = JSON.parse(run('src/index.js'));
    assert.equal(report.exitos, 2);
    assert.equal(report.fallos, 1);
    assert.deepEqual(report.resultados.map(r => r.estado), ['fulfilled','fulfilled','rejected']);
    assert.match(run('--test', 'test/simulador.test.js'), /(?:# )?pass\s+5/);
    fs.writeFileSync(path.join(dir, 'contrato.mjs'), `
import assert from 'node:assert/strict';
const { ejecutarTarea, ejecutarLote } = await import(new URL('src/simulador.js', import.meta.url));
const good = { nombre: 'Curso', demoraMs: 0 };
const report = await ejecutarLote([{ nombre: '', demoraMs: 0 }, null, , good]);
assert.equal(report.exitos, 1); assert.equal(report.fallos, 3);
assert.deepEqual(report.resultados.map(r => r.estado), ['rejected','rejected','rejected','fulfilled']);
assert.ok(report.resultados.slice(0,3).every(r => typeof r.detalle === 'string'));
assert.deepEqual(report.resultados[3].detalle, { nombre: 'Curso', estado: 'completada' });
assert.deepEqual((await ejecutarLote([])).resultados, []);
await assert.rejects(ejecutarLote(null), TypeError);
await assert.rejects(ejecutarTarea(null), TypeError);
await assert.rejects(ejecutarTarea({...good, fallar: 'false'}), TypeError);
await assert.rejects(ejecutarTarea({...good, demoraMs: 10001}), RangeError);
`);
    run('contrato.mjs');
});
test('M09: callbacks, plazos nativos y escenarios del simulador reproducibles', t => {
    const {page, js, slides} = fuentesAsincronia09();
    const dir = temporal(t);
    const run = (file, source) => {
        fs.writeFileSync(path.join(dir, file), source);
        return ejecutar(file, dir);
    };
    const callback = js.find(s => s.includes("const fs = require('node:fs')"));
    const callbackSlide = slides.find(s => s.includes("import fs from 'node:fs'"));
    for (const [file, code] of [['leer.cjs', callback], ['leer.mjs', callbackSlide]]) {
        fs.writeFileSync(path.join(dir, 'curso.json'), '{"curso":"Node.js"}');
        const ok = run(file, code);
        assert.equal(ok.status, 0);
        assert.deepEqual(JSON.parse(ok.stdout), {curso:'Node.js'});
        fs.unlinkSync(path.join(dir, 'curso.json'));
        const fail = run(file, code);
        assert.equal(fail.status, 1);
        assert.match(fail.stderr, /ENOENT/);
        assert.equal(fail.stdout, '');
    }
    const cancelar = js.find(s => s.includes("from 'node:timers/promises'"));
    for (const source of [cancelar, slides.find(s => s.includes("from 'node:timers/promises'"))]) {
        const result = run('cancelar.mjs', source);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(result.stdout.trim().split(/\r?\n/), ['Cancelación explícita: AbortError','Plazo agotado: AbortError']);
    }
    const lote = run('lote.mjs', slides.find(s => s.includes('const ejecutarTarea = (nombre')));
    assert.equal(lote.status, 0, lote.stderr);
    assert.match(lote.stdout, /fulfilled.*rejected/);
    const controls = Object.fromEntries(['asyncSimMode','asyncSimStage','asyncSimCode'].map(id => [id, {value:'eventloop',addEventListener(event,fn){assert.equal(event,'input');this.update=fn;}}]));
    const script = [...page.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('asyncSimMode')"));
    vm.runInNewContext(script,{document:{getElementById:id=>controls[id]}});
    for (const [mode, expected] of [['eventloop',/A: inicio\r?\nB: fin síncrono\r?\nC: promesa\r?\nD: temporizador/],['concurrency',/Secuencial: \d+ ms\r?\nConcurrente: \d+ ms/],['settled',/fulfilled.*fulfilled.*rejected/]]) {
        controls.asyncSimMode.value = mode;
        controls.asyncSimMode.update();
        const r = run('escenario.mjs',controls.asyncSimCode.textContent);
        assert.equal(r.status,0,r.stderr);
        assert.match(r.stdout,expected);
    }
});
test('E02: código de solución publicado y demostrador coinciden en cuatro escenarios', async () => {
    const {root} = fuentesAsincronia09();
    const dir = path.join(root,'Ejercicios/Intermedio/02-resultados-asincronos');
    const page = leerLF(path.join(dir,'index.html'));
    assert.equal(bloques(page)[0].trimEnd(),leerLF(path.join(dir,'solucion.cjs')).trimEnd());
    const controls = {modo:{}, resultado:{}, ejecutar:{addEventListener(event,fn){assert.equal(event,'click');this.click=fn;}}};
    vm.runInNewContext(page.match(/<script>\s*([\s\S]*?)<\/script>/)[1],{document:{getElementById:id=>controls[id]}});
    const {resumir} = require(path.join(dir,'solucion.cjs'));
    for (const [mode, lista] of [
        ['error',[()=>Promise.resolve('inventario'),()=>Promise.reject(new Error('sin conexión'))]],
        ['ok',[()=>Promise.resolve('inventario'),()=>Promise.resolve('precios')]],
        ['vacio',[]],
        ['sincrono',[()=>Promise.resolve('inventario'),()=>{throw new Error('excepción síncrona');}]]
    ]) {
        controls.modo.value = mode;
        await controls.ejecutar.click();
        assert.deepEqual(JSON.parse(controls.resultado.textContent), await resumir(lista));
    }
});

// M10: prueba programas publicados realmente, en temporales desechables.
function fuentesArchivos10() {
    const root = path.resolve(__dirname, '../NODE');
    const module = path.join(root, 'Intermedio/10. ArchivosNativos');
    const page = leerLF(path.join(module, 'index.html'));
    const guide = leerLF(path.join(root, 'Documentacion/apuntes/ARCHIVOS NATIVOS.md'));
    const js = [...guide.matchAll(/^\x60{3}js\n([\s\S]*?)^\x60{3}$/gm)].map(m=>m[1].trimEnd());
    return {root, module, page, guide, js, slides:bloques(page).map(x=>x.trimEnd())};
}
test('M10: scripts nativos conservan archivos previos, limpian temporales y propagan ENOENT', t=>{
    const {module} = fuentesArchivos10();
    const dir=temporal(t);
    const scratch=path.join(dir,'temporales');
    fs.mkdirSync(scratch);
    for (const f of ['fs.js','fs.html','os.js','process.js','timers.js']) fs.copyFileSync(path.join(module,f),path.join(dir,f));
    const previous=['temporal.txt','renombrado.txt','sync-temp.txt','sync-final.txt'];
    for (const f of previous) fs.writeFileSync(path.join(dir,f),'No modificar: ñ','utf8');
    const env=entornoAislado(); // Windows puede heredar variantes de mayúsculas del entorno.
    for(const key of Object.keys(env)) if(['TMPDIR','TEMP','TMP'].includes(key.toUpperCase())) delete env[key];
    Object.assign(env,{TMPDIR:scratch,TEMP:scratch,TMP:scratch});
    const run=(file,...args)=>{
        const r=spawnSync(process.execPath,[path.join(dir,file),...args],{cwd:scratch,env,encoding:'utf8',timeout:12000});
        assert.ifError(r.error);
        return r;
    };
    const normal=run('fs.js');
    assert.equal(normal.status,0,normal.stderr);
    assert.equal(normal.stderr,'');
    assert.match(normal.stdout,/Primera línea\r?\nSegunda línea agregada/);
    assert.match(normal.stdout,/Línea 1 \(síncrona\)\r?\nLínea 2 \(appendFileSync\)/);
    for (const f of previous) assert.equal(fs.readFileSync(path.join(dir,f),'utf8'),'No modificar: ñ');
    assert.deepEqual(fs.readdirSync(scratch),[]);
    fs.unlinkSync(path.join(dir,'fs.html'));
    const missing=run('fs.js');
    assert.equal(missing.status,1);
    assert.match(missing.stderr,/ENOENT/);
    assert.deepEqual(fs.readdirSync(scratch),[]);
    const osResult=run('os.js');
    assert.equal(osResult.status,0,osResult.stderr);
    assert.match(osResult.stdout,/Memoria libre .*\d+ MiB/);
    assert.match(osResult.stdout,/Memoria total .*\d+ MiB/);
    const proc=run('process.js','Ana');
    assert.equal(proc.status,0,proc.stderr);
    assert.match(proc.stdout,/Ana/);
    const timers=run('timers.js');
    assert.equal(timers.status,0,timers.stderr);
    assert.match(timers.stdout,/Resultado de sumar\(2, 5\): 7/);
    assert.equal((timers.stdout.match(/Repetición [123]\/3/g)||[]).length,3);
    assert.doesNotMatch(timers.stdout,/Esto nunca se imprimirá/);
});
test('M10: laboratorio literal conserva el JSON alterado, detecta corrupción y funciona desde otra carpeta',t=>{
    const {js}=fuentesArchivos10();
    const dir=temporal(t);
    const standalone=js.find(c=>c.includes("'laboratorio.json'"));
    const script=path.join(dir,'laboratorio.mjs');
    fs.writeFileSync(script,standalone);
    const run=()=>ejecutar(script,os.tmpdir());
    const first=run();
    assert.equal(first.status,0,first.stderr);
    assert.match(first.stdout,/Mi primer apunte/);
    const file=path.join(dir,'datos','laboratorio.json');
    const data=JSON.parse(fs.readFileSync(file,'utf8'));
    data.titulo='Título cambiado';
    const text=JSON.stringify(data);
    fs.writeFileSync(file,text);
    const edited=run();
    assert.equal(edited.status,0,edited.stderr);
    assert.match(edited.stdout,/Título cambiado/);
    assert.equal(fs.readFileSync(file,'utf8'),text);
    for(const bad of ['{','null','{"titulo":""}']){
        fs.writeFileSync(file,bad);
        const failure=run();
        assert.equal(failure.status,1);
        assert.match(failure.stderr,/SyntaxError|TypeError/);
        assert.equal(fs.readFileSync(file,'utf8'),bad);
        assert.equal(failure.stdout,'');
    }
});
test('M10: gestor literal de guía, persistencia, corrupción y registros inválidos sin sobrescritura',t=>{
    const {guide,js}=fuentesArchivos10();
    const dir=temporal(t);
    fs.mkdirSync(path.join(dir,'src'));fs.mkdirSync(path.join(dir,'test'));
    const manifest=guide.match(/^\x60{3}json\n([\s\S]*?)^\x60{3}$/m)[1];
    fs.writeFileSync(path.join(dir,'package.json'),manifest);
    for(const [f,needle] of [['src/almacenamiento.js','export const archivoDatos'],['src/eventos.js','export const eventos'],['src/apuntes.js','export async function crearApunte'],['app.js','async function ejecutar()'],['test/apuntes.test.js','async function entornoPrueba']]){
        const exact=js.find(c=>c.includes(needle));
        assert.ok(exact,f);
        fs.writeFileSync(path.join(dir,f),exact);
    }
    const run=(...args)=>{
        const env=entornoAislado();delete env.NODE_TEST_CONTEXT;
        const r=spawnSync(process.execPath,args,{cwd:dir,env,encoding:'utf8',timeout:12000});
        assert.ifError(r.error);
        return r;
    };
    const tests=run('--test','test/apuntes.test.js');
    assert.equal(tests.status,0,tests.stderr+tests.stdout);
    assert.match(tests.stdout,/(?:# )?pass\s+5/);
    const create=run('app.js','crear','Node.js','Tema','Contenido');
    assert.equal(create.status,0,create.stderr);
    const file=path.join(dir,'datos','apuntes.json');
    const text=fs.readFileSync(file,'utf8');
    const data=JSON.parse(text);
    assert.equal(data.length,1);
    assert.match(run('app.js','listar').stdout,/Tema/);
    assert.match(run('app.js','ver',data[0].id).stdout,/Contenido/);
    assert.equal(run('app.js','ver').status,1);
    assert.equal(run('app.js','eliminar',' ').status,1);
    assert.equal(fs.readFileSync(file,'utf8'),text);
    for(const bad of ['{','[null]','[{}]',JSON.stringify([data[0],data[0]])]){
        fs.writeFileSync(file,bad);
        for(const args of [['listar'],['crear','Node.js','Otro','Texto'],['eliminar',data[0].id]]){
            const r=run('app.js',...args);
            assert.equal(r.status,1);
            assert.equal(fs.readFileSync(file,'utf8'),bad);
        }
    }
    fs.writeFileSync(file,text);
    assert.match(run('app.js','eliminar',data[0].id).stdout,/Eliminado/);
    assert.deepEqual(JSON.parse(fs.readFileSync(file,'utf8')),[]);
});
test('M10: programas literales de presentación y simulador nativo reproducibles',t=>{
    const {page,slides}=fuentesArchivos10();
    const dir=temporal(t);
    const run=(file,source)=>{
        fs.writeFileSync(path.join(dir,file),source);
        return ejecutar(file,dir);
    };
    for(const [file,needle,expected] of [
        ['archivos.mjs','// archivos.mjs:',/Línea 1\r?\nLínea 2/],
        ['archivos.cjs','// archivos.cjs:',/Hola\r?\nMundo/],
        ['explorar.mjs','const entradas = await readdir',/nota.txt 4 bytes/],
        ['rutas.mjs','const BASE = path.resolve',/nota.json\r?\nAcceso denegado/]
    ]){
        const result=run(file,slides.find(c=>c.includes(needle)));
        assert.equal(result.status,0,result.stderr);
        assert.match(result.stdout,expected);
    }
    const lista=slides.find(s=>s.includes('async function leerListaSegura'));
    const json=path.join(dir,'cursos.json');
    for(const [content,status,pattern] of [[null,0,/\[\]/],['[]',0,/\[\]/],['{',1,/SyntaxError/],['{}',1,/TypeError/]]){
        if(content!==null) fs.writeFileSync(json,content);
        const r=run('lista.mjs',lista);
        assert.equal(r.status,status);
        assert.match(status?r.stderr:r.stdout,pattern);
    }
    const controls=Object.fromEntries(['nativeSimMode','nativeSimStage','nativeSimCode'].map(id=>[id,{value:'fs',addEventListener(event,fn){assert.equal(event,'input');this.update=fn;}}]));
    const script=[...page.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('getElementById("nativeSimMode")'));
    vm.runInNewContext(script,{document:{getElementById:id=>controls[id]}});
    for(const [mode,expected] of [['fs',/Node.js[\s\S]*ENOENT/],['path',/cursos.json\r?\n.md/],['os',/RAM libre \(MiB\): \d+/],['process',/PID:[\s\S]*lote:/]]){
        controls.nativeSimMode.value=mode;controls.nativeSimMode.update();
        assert.ok(controls.nativeSimStage.textContent.length>20);
        const r=run('escenario.mjs',controls.nativeSimCode.textContent);
        assert.equal(r.status,0,r.stderr);
        assert.match(r.stdout,expected);
    }
});

// M15: contrasta los programas exactos de la presentación con el corredor real.
function fuentesTesting15() {
    const pagina = leerLF(path.join(__dirname, '../NODE/Avanzado/15. Testing/index.html'));
    const guia = leerLF(path.join(apuntes, 'TESTING.md'));
    const codigo = numero => {
        const seccion = pagina.match(new RegExp('<section[^>]*data-slide="' + numero + '"[\\s\\S]*?</section>'))?.[0];
        assert.ok(seccion, 'Diapositiva M15 ' + numero);
        const programa = bloques(seccion)[0];
        assert.ok(programa, 'Programa M15 ' + numero);
        return programa;
    };
    return { pagina, guia, codigo };
}
function corredorTesting15(dir, file, source) {
    fs.writeFileSync(path.join(dir, file), source);
    const env = entornoAislado();
    for (const key of Object.keys(env)) {
        if (key.toUpperCase() === 'NODE_TEST_CONTEXT') delete env[key];
    }
    const r = spawnSync(process.execPath, ['--test', file], { cwd: dir, env, encoding: 'utf8', timeout: 15000 });
    assert.ifError(r.error);
    return r;
}
test('M15: ejemplos nativos autocontenidos, sin dependencias ni supuestos de archivo', t => {
    const { codigo } = fuentesTesting15();
    const dir = temporal(t);
    for (const [numero, casos] of [[2, 1], [4, 2], [5, 2], [6, 1], [7, 1], [10, 1]]) {
        const result = corredorTesting15(dir, 'm15-' + numero + '.test.mjs', codigo(numero));
        assert.equal(result.status, 0, result.stdout + result.stderr);
        assert.match(result.stdout, new RegExp('(?:# |ℹ )pass ' + casos + '(?:\\r?\\n)'));
    }
    const mutante = corredorTesting15(dir, 'mutante.test.mjs', codigo(2).replace('assert.equal(total, 119)', 'assert.equal(total, 120)'));
    assert.equal(mutante.status, 1);
    assert.match(mutante.stdout, /AssertionError/);
});
test('M15: un fallo de aserción ejecuta la limpieza temporal real', t => {
    const { codigo } = fuentesTesting15();
    const dir = temporal(t);
    const fallo = codigo(6).replace('t.after(()', "console.log('M15-TMP:' + dir);\n  t.after(()")
        .replace("assert.equal(await readFile(ruta, 'utf8'), '[]')", "assert.equal(await readFile(ruta, 'utf8'), '[1]')");
    const r = corredorTesting15(dir, 'fallo.test.mjs', fallo);
    assert.equal(r.status, 1);
    const temporalReal = r.stdout.match(/M15-TMP:([^\r\n]+)/)?.[1];
    assert.ok(temporalReal, r.stdout);
    assert.equal(fs.existsSync(temporalReal), false, 'No se limpió el directorio exclusivo');
    assert.match(r.stdout, /AssertionError/);
});
test('M15: guía y diapositiva reproducen HTTP local; la mutación detecta el contrato', t => {
    const { guia, codigo } = fuentesTesting15();
    const dir = temporal(t);
    const literal = codigo(15).trim();
    assert.ok(guia.includes(literal), 'La guía debe compartir el programa literal');
    assert.ok(guia.includes(codigo(10).trim()), 'La guía debe compartir el reloj virtual literal');
    const r = corredorTesting15(dir, 'salud.test.mjs', literal);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /(?:# |ℹ )pass 2(?:\r?\n)/);
    const fallo = corredorTesting15(dir, 'salud-mutante.test.mjs', literal.replace('encontrado ? 200 : 404', 'encontrado ? 201 : 404'));
    assert.equal(fallo.status, 1);
    assert.match(fallo.stdout, /(?:# |ℹ )pass 1(?:\r?\n)/);
    assert.match(fallo.stdout, /(?:# |ℹ )fail 1(?:\r?\n)/);
    assert.match(fallo.stdout, /201 !== 200/);
});
test('M15: opciones del simulador muestran programas reales y el preset del navegador coincide', t => {
    const { pagina } = fuentesTesting15();
    const dir = temporal(t);
    const elementos = Object.fromEntries(['testSimMode','testSimStage','testSimCode'].map(id => [id,{
        value:'equal', addEventListener(event,fn){assert.equal(event,'input');this.update=fn;}
    }]));
    const script = [...pagina.matchAll(/<script>\s*([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes("getElementById('testSimMode')"));
    vm.runInNewContext(script,{document:{getElementById:id=>elementos[id]}});
    for (const modo of ['equal','rejects','mock']) {
        elementos.testSimMode.value=modo; elementos.testSimMode.update();
        assert.ok(elementos.testSimStage.textContent.length>30);
        const r = corredorTesting15(dir, modo+'.test.mjs', elementos.testSimCode.textContent);
        assert.equal(r.status,0,r.stdout+r.stderr);
        assert.match(r.stdout,/(?:# |ℹ )pass 1(?:\r?\n)/);
    }
    const decode = s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const preset = decode(pagina.match(/data-code="([\s\S]*?)">Mini Test Runner/)[1]);
    const editor = decode(pagina.match(/<textarea id="labEditor"[^>]*>([\s\S]*?)<\/textarea>/)[1]);
    assert.equal(preset,editor);
    const lines=[];
    const output={append(line){lines.push(line.textContent);}};
    const document={getElementById(){return output;},createElement(){return {};}};
    const source=preset.match(/<script>([\s\S]*?)<\/script>/)[1];
    vm.runInNewContext(source,{document});
    assert.equal(lines.length,2); assert.match(lines[0],/^✔/); assert.match(lines[1],/^✖/);
    lines.length=0;
    vm.runInNewContext(source.replace('equal(sumar(2, 2), 5)','equal(sumar(2, 2), 4)'),{document});
    assert.equal(lines.length,2); assert.ok(lines.every(line=>line.startsWith('✔')));
});

// M16: ejecuta el contenido publicado (no copias independientes de la guía).
function fuentesAuth16() {
    const pagina = leerLF(path.join(__dirname, '../NODE/Avanzado/16. AutenticacionJWT/index.html'));
    const guia = leerLF(path.join(apuntes, 'AUTENTICACION Y JWT.md'));
    const codigo = n => {
        const seccion = pagina.match(new RegExp('<section[^>]*data-slide="' + n + '"[\\s\\S]*?</section>'))?.[0];
        assert.ok(seccion, 'Diapositiva M16 ' + n);
        return bloques(seccion)[0];
    };
    const programas = [...guia.matchAll(/```js\n([\s\S]*?)\n```/g)].map(m => m[1]);
    return { pagina, guia, codigo, programas };
}
test('M16: contraseña literal, decisiones 401/403/200 y entradas inválidas', t => {
    const { codigo, programas } = fuentesAuth16();
    const dir = temporal(t);
    const credenciales = programas.find(p => p.includes('export async function hashPassword'));
    const identidad = programas.find(p => p.includes("'./credenciales.mjs'"));
    assert.ok(credenciales && identidad);
    assert.ok(codigo(3).includes(credenciales));
    fs.writeFileSync(path.join(dir, 'credenciales.mjs'), credenciales);
    fs.writeFileSync(path.join(dir, 'demo.mjs'), codigo(3));
    fs.writeFileSync(path.join(dir, 'permisos.mjs'), codigo(7));
    const demo = ejecutar('demo.mjs', dir);
    assert.equal(demo.status, 0, demo.stderr);
    assert.equal(demo.stdout.trim().replace(/\r/g, ''), 'true\nfalse');
    const permisos = ejecutar('permisos.mjs', dir);
    assert.equal(permisos.status, 0, permisos.stderr);
    assert.equal(permisos.stdout.trim().replace(/\r/g, ''), '401\n403\n200\n401');
    const r = corredorTesting15(dir, 'identidad.test.mjs', identidad);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /(?:# |ℹ )pass 4(?:\r?\n)/);
    const mutante = corredorTesting15(dir, 'identidad-mutante.test.mjs', identidad.replace('sesion.expira <= ahora', 'sesion.expira < ahora'));
    assert.equal(mutante.status, 1);
    assert.match(mutante.stdout, /200 !== 401/);
});
test('M16: JWS del contrato fijo rechaza firma, claims y formato inválidos', t => {
    const { codigo, programas } = fuentesAuth16();
    const dir = temporal(t);
    const source = codigo(6);
    assert.ok(programas.includes(source));
    const r = corredorTesting15(dir, 'jwt.test.mjs', source);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /(?:# |ℹ )pass 5(?:\r?\n)/);
    const fallo = corredorTesting15(dir, 'jwt-mutante.test.mjs', source.replace('c.exp <= ahora', 'c.exp < ahora'));
    assert.equal(fallo.status, 1);
    assert.match(fallo.stdout, /AssertionError/);
});
test('M16: ruta HTTP literal verifica cuerpo, desafío y revocación', t => {
    const { codigo, programas } = fuentesAuth16();
    const dir = temporal(t);
    const source = codigo(12);
    assert.ok(programas.includes(source));
    const r = corredorTesting15(dir, 'ruta-privada.test.mjs', source);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /(?:# |ℹ )pass 1(?:\r?\n)/);
    const fallo = corredorTesting15(dir, 'ruta-mutante.test.mjs', source.replace('sesiones.delete(ana);', '/* revocación omitida */'));
    assert.equal(fallo.status, 1);
    assert.match(fallo.stdout, /200 !== 401/);
});
test('M16: preset y editor iguales; inspección UTF-8 sin insertar HTML ni autenticar', () => {
    const { pagina } = fuentesAuth16();
    const decode = s => s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const preset = decode(pagina.match(/data-code="([\s\S]*?)">Ejemplo Práctico/)[1]);
    const editor = decode(pagina.match(/<textarea id="labEditor"[^>]*>([\s\S]*?)<\/textarea>/)[1]);
    assert.equal(preset, editor);
    const script = preset.match(/<script>([\s\S]*?)<\/script>/)[1];
    const out = { set innerHTML(_) { throw new Error('No insertar HTML'); } };
    const context = { TextEncoder, TextDecoder, Uint8Array, btoa, atob, document:{getElementById: () => out} };
    vm.runInNewContext(script, context);
    assert.match(out.textContent, /NO verificado.*Ana Gómez/);
    vm.runInNewContext(script.replace('Ana Gómez','李明 <img>'), {...context});
    assert.match(out.textContent, /NO verificado.*李明 <img>/);
});

// M17: conserva una única fuente pedagógica verificando guía, presentación y simulación.
function fuentesDespliegue17() {
    const pagina = leerLF(path.join(__dirname, '../NODE/Avanzado/17. DespliegueProduccion/index.html'));
    const guia = leerLF(path.join(apuntes, 'DESPLIEGUE Y PRODUCCION.md'));
    const codigo = n => {
        const seccion = pagina.match(new RegExp('<section[^>]*data-slide="' + n + '"[\\s\\S]*?</section>'))?.[0];
        assert.ok(seccion, 'Diapositiva M17 ' + n);
        return bloques(seccion)[0];
    };
    const programas = [...guia.matchAll(/```js\n([\s\S]*?)\n```/g)].map(m => m[1]);
    return { pagina, guia, codigo, programas };
}
function entornoDespliegue17() {
    const env = entornoAislado();
    for (const clave of Object.keys(env)) {
        if (['HOST', 'DATABASE_URL', 'JWT_SECRET', 'NODE_TEST_CONTEXT'].includes(clave.toUpperCase())) delete env[clave];
    }
    return env;
}
test('M17: configuración literal, ausencia de dependencias, límites y precedencia .env', t => {
    const { codigo, programas } = fuentesDespliegue17();
    const dir = temporal(t);
    assert.ok(programas.includes(codigo(3)));
    fs.writeFileSync(path.join(dir, 'config.mjs'), codigo(3));
    const base = entornoDespliegue17();
    const correr = (env = {}, args = []) => {
        const r = spawnSync(process.execPath, [...args, 'config.mjs'], {
            cwd: dir, env: { ...base, ...env }, encoding: 'utf8', timeout: 10000
        });
        assert.ifError(r.error);
        return r;
    };
    for (const [env, esperado] of [[{}, 3000], [{ PORT: '0' }, 0], [{ PORT: '65535' }, 65535]]) {
        const r = correr(env);
        assert.equal(r.status, 0, r.stderr);
        assert.match(r.stdout, new RegExp('puerto: ' + esperado + ','));
        assert.match(r.stdout, /host: '127\.0\.0\.1'/);
    }
    for (const env of [{ PORT: '' }, { PORT: 'abc' }, { PORT: '65536' }, { PORT: '1e3' },
        { PORT: '-1' }, { PORT: ' ' }, { HOST: '' }, { HOST: 'otro' }, { NODE_ENV: 'otro' }]) {
        const r = correr(env);
        assert.equal(r.status, 1, JSON.stringify(env));
        assert.match(r.stderr, /RangeError/);
        assert.equal(r.stdout, '');
    }
    const valores = correr({ PORT: '8080', HOST: '0.0.0.0', NODE_ENV: 'production',
        DATABASE_URL: 'valor-ficticio-no-publicar', JWT_SECRET: 'otro-valor-ficticio-no-publicar' });
    assert.equal(valores.status, 0, valores.stderr);
    assert.match(valores.stdout, /host: '0\.0\.0\.0'/);
    assert.doesNotMatch(valores.stdout + valores.stderr, /ficticio-no-publicar/);
    fs.writeFileSync(path.join(dir, '.env'), 'PORT=8080\nHOST=127.0.0.1\n');
    assert.match(correr({}, ['--env-file=.env']).stdout, /puerto: 8080,/);
    assert.match(correr({ PORT: '8081' }, ['--env-file=.env']).stdout, /puerto: 8081,/);
});
test('M17: preset/editor reproducen el validador nativo sin exponer credenciales', () => {
    const { pagina, codigo } = fuentesDespliegue17();
    const decode = s => s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&amp;/g,'&');
    const preset = decode(pagina.match(/data-code="([\s\S]*?)">Ejemplo Práctico/)[1]);
    const editor = decode(pagina.match(/<textarea id="labEditor"[^>]*>([\s\S]*?)<\/textarea>/)[1]);
    assert.equal(preset, editor);
    const script = preset.match(/<script>([\s\S]*?)<\/script>/)[1];
    const core = script.match(/function validarConfig\(env\) \{[\s\S]*?\n\}/)[0];
    assert.ok(codigo(3).includes(core));
    assert.ok(codigo(4).includes(core));
    const out = { set innerHTML(_) { throw new Error('No insertar HTML'); } };
    vm.runInNewContext(script, { document:{getElementById: () => out} });
    const escenarios = JSON.parse(out.textContent);
    assert.deepEqual(escenarios.map(e => e.resultado.ok), [true,true,false,false,false,true]);
    assert.deepEqual(escenarios.filter(e => e.resultado.ok).map(e => e.resultado.puerto), [3000,0,8080]);
    assert.doesNotMatch(out.textContent, /DATABASE_URL|JWT_SECRET/);
});
async function observarM17(condicion, descripcion) {
    // Plazo solo del corredor: no se usa como garantía operativa del servicio.
    const fin = Date.now() + 10000;
    while (!condicion()) {
        assert.ok(Date.now() < fin, descripcion);
        await new Promise(resolve => setTimeout(resolve, 20));
    }
}
test('M17: HTTP literal con 200/405/404 y cierre durante trabajo admitido', async t => {
    const { codigo, programas } = fuentesDespliegue17();
    const dir = temporal(t);
    const source = codigo(4);
    assert.ok(programas.includes(source));
    assert.ok(source.includes(codigo(5))); // La rutina explicada pertenece al programa reproducido.
    fs.writeFileSync(path.join(dir, 'servidor.mjs'), source);
    // En Windows no fingimos que process.kill(SIGTERM) entrega una señal POSIX.
    const windows = process.platform === 'win32';
    const wrapper = "import './servidor.mjs';\nprocess.on('message', m => { if (m === 'cerrar') { process.emit('SIGINT'); process.emit('SIGINT'); process.disconnect(); } });";
    if (windows) fs.writeFileSync(path.join(dir, 'wrapper.mjs'), wrapper);
    const { spawn } = require('node:child_process');
    const child = spawn(process.execPath, [windows ? 'wrapper.mjs' : 'servidor.mjs'], {
        cwd: dir, env: { ...entornoDespliegue17(), PORT: '0' },
        stdio: windows ? ['ignore', 'pipe', 'pipe', 'ipc'] : ['ignore', 'pipe', 'pipe']
    });
    let log = '', error = '', resultado, spawnError;
    child.stdout.on('data', d => log += d);
    child.stderr.on('data', d => error += d);
    child.on('error', e => { spawnError = e; });
    child.on('close', (code, signal) => { resultado = { code, signal }; });
    t.after(async () => {
        if (!resultado && !spawnError) {
            child.kill(); // Solo el proceso efímero creado por esta prueba.
            await observarM17(() => resultado || spawnError, 'El proceso temporal no terminó');
        }
    });
    await observarM17(() => /Escuchando en 127\.0\.0\.1:\d+/.test(log) || resultado || spawnError, 'No inició el servidor local');
    assert.ifError(spawnError);
    const puerto = log.match(/Escuchando en 127\.0\.0\.1:(\d+)/)?.[1];
    assert.ok(puerto, log + error);
    const url = 'http://127.0.0.1:' + puerto;
    const salud = await fetch(url + '/health?prueba=1', { signal: AbortSignal.timeout(5000) });
    assert.equal(salud.status, 200);
    assert.match(salud.headers.get('content-type'), /application\/json/);
    const datos = await salud.json();
    assert.equal(datos.ok, true);
    assert.ok(Number.isFinite(datos.uptime) && datos.uptime >= 0);
    const metodo = await fetch(url + '/health', { method:'POST', signal: AbortSignal.timeout(5000) });
    assert.equal(metodo.status, 405);
    assert.equal(metodo.headers.get('allow'), 'GET');
    await metodo.text();
    const desconocida = await fetch(url + '/no-existe', { signal: AbortSignal.timeout(5000) });
    assert.equal(desconocida.status, 404);
    await desconocida.text();
    const trabajo = fetch(url + '/', { signal: AbortSignal.timeout(7000) });
    await observarM17(() => log.includes('Trabajo en curso'), 'No se admitió la petición');
    if (windows) child.send('cerrar'); // Invocación del listener, no prueba de la consola Windows.
    else child.kill('SIGTERM'); // Señal real al proceso de esta prueba en POSIX.
    const res = await trabajo;
    assert.equal(res.status, 200);
    assert.equal(await res.text(), 'API activa');
    await observarM17(() => resultado || spawnError, 'No terminó después de responder');
    assert.deepEqual(resultado, { code: 0, signal: null }, log + error);
    assert.match(log, /Trabajo en curso[\s\S]*Recibida señal (?:SIGTERM|SIGINT)[\s\S]*Trabajo terminado[\s\S]*Servidor HTTP cerrado limpiamente/);
    assert.equal((log.match(/Recibida señal/g) || []).length, 1);
});
test('M17: arranque inválido y puerto ocupado no se confunden con éxito', async t => {
    const { codigo } = fuentesDespliegue17();
    const dir = temporal(t);
    fs.writeFileSync(path.join(dir, 'servidor.mjs'), codigo(4));
    const env = entornoDespliegue17();
    const correr = puerto => {
        const r = spawnSync(process.execPath, ['servidor.mjs'], {
            cwd: dir, env: { ...env, PORT: puerto }, encoding: 'utf8', timeout: 10000
        });
        assert.ifError(r.error);
        return r;
    };
    const invalido = correr('abc');
    assert.equal(invalido.status, 1);
    assert.match(invalido.stderr, /PORT debe contener dígitos/);
    assert.doesNotMatch(invalido.stdout, /Escuchando/);
    const reserva = require('node:http').createServer();
    await new Promise((resolve, reject) => {
        reserva.once('error', reject);
        reserva.listen(0, '127.0.0.1', resolve);
    });
    t.after(() => new Promise(resolve => reserva.close(resolve)));
    const ocupado = correr(String(reserva.address().port));
    assert.equal(ocupado.status, 1);
    assert.match(ocupado.stderr, /EADDRINUSE/);
    assert.doesNotMatch(ocupado.stdout, /Escuchando/);
});
