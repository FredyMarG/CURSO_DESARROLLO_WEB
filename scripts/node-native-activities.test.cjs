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
