/**
 * Verifica la migración histórica de Node sin retirar contenido pedagógico.
 * La base inmutable contiene las presentaciones previas al traslado de sus rutas.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const ROOT = path.resolve(__dirname, '..');
const BASE = '609a631690f818c673513ae08b2484189994746b';
const NAMES = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
const level = n => n <= 8 ? 'Principiante' : n <= 14 ? 'Intermedio' : 'Avanzado';
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const original = p => execFileSync('git', ['show', BASE + ':' + p], {cwd: ROOT, encoding: 'utf8'});
const blocks = source => [...source.matchAll(/<(p|li|pre|h[1-6]|textarea)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).filter(text => text.length > 30);
const scripts = source => [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1].trim()).filter(Boolean);
// Excepciones explícitas, limitadas a la migración autorizada a Git Bash del módulo Instalación.
// Cada bloque histórico reemplazado exige su equivalente concreto; los demás conservan igualdad literal.
const installationBlocks = new Map([
    [
        "Prepara tu entorno profesional en Windows: elige la versión LTS correcta, instala con el instalador oficial o nvm-windows, resuelve errores de PATH y PowerShell, y configura VS Code.",
        "Prepara tu entorno profesional en Windows: elige la versión LTS correcta, instala con el instalador oficial o nvm-windows, resuelve errores de PATH en Git Bash, y configura VS Code."
    ],
    [
        "Opción 2 (PowerShell con winget): instala Node.js LTS con un solo comando:",
        "Opción 2 (Git Bash con winget.exe): instala Node.js LTS con un solo comando:"
    ],
    [
        "# Instalar Node.js LTS usando winget winget install OpenJS.NodeJS.LTS",
        "# Instalar Node.js LTS usando winget winget.exe install OpenJS.NodeJS.LTS"
    ],
    [
        "# Comprobar versiones instaladas y ruta exacta del binario node -v npm -v where.exe node",
        "# Comprobar versiones instaladas y ruta exacta del binario node -v npm -v command -v node"
    ],
    [
        "Si aparece \"'node' no se reconoce como un comando...\", cierra y vuelve a abrir VS Code o PowerShell.",
        "Si aparece \"'node' no se reconoce como un comando...\", cierra y vuelve a abrir VS Code o Git Bash."
    ],
    [
        "Solucionar Bloqueo de Scripts en PowerShell",
        "Diagnosticar el entorno de Git Bash"
    ],
    [
        "Si PowerShell muestra \"la ejecución de scripts está deshabilitada en este sistema\" al ejecutar npm, habilita scripts firmados localmente para tu usuario actual:",
        "Selecciona Git Bash como perfil de terminal en VS Code. Si npm o node no se encuentran, comprueba qué ejecutables reconoce Bash y vuelve a abrir la terminal después de modificar el PATH de Windows. No necesitas cambiar políticas de ejecución del sistema."
    ],
    [
        "# Consultar la política actual Get-ExecutionPolicy -Scope CurrentUser # Permitir scripts locales y paquetes npm de forma segura Set-ExecutionPolicy -Scope CurrentUser RemoteSigned",
        "# Identifica los ejecutables que Bash puede localizar. command -v node command -v npm # Descarta rutas de comandos almacenadas en caché y verifica npm. hash -r npm -v"
    ],
    [
        "La mayoría de bloqueos al empezar en Windows no son fallos de tu código JavaScript, sino de PATH o políticas de PowerShell. Identifícalos en segundos:",
        "La mayoría de bloqueos al empezar en Windows no son fallos de tu código JavaScript, sino de PATH o configuración del perfil de terminal. Identifícalos en segundos:"
    ]
]);
// Equivalentes exactos de M11: precisión de configuración, fallos y progresión.
// Cada clave corresponde al bloque histórico íntegro; cualquier otro bloque sigue siendo literal.
const processBlocks = new Map([
    [
        "Prueba flags CLI, señales y memoria en vivo.",
        "Explora ejemplos simulados de flags CLI, señales y memoria; ejecuta la guía en Node para comprobarlos."
    ],
    [
        "process es una instancia de EventEmitter que conecta tu código JavaScript con el sistema operativo. Con process.env lees puertos, modos y secretos (siempre llegan como string), y desde Node 20.6+ cargas .env sin instalar dotenv:",
        "process es una instancia de EventEmitter que conecta tu código JavaScript con el sistema operativo. Con process.env lees puertos, modos y secretos (una variable presente es string; una ausente devuelve undefined). El flag --env-file llegó en Node 20.6 y process.loadEnvFile() en 20.12/21.7; usa una rama LTS con soporte vigente:"
    ],
    [
        "// Opción 1 (CLI): node --env-file=.env src/server.js // Opción 2 (código, Node 21.7+ / 22+): import process from 'node:process'; process.loadEnvFile(); const PORT = Number(process.env.PORT) || 3000; const MODO = process.env.NODE_ENV ?? 'development';",
        "// Opción 1 (CLI, archivo existente): node --env-file=.env config.mjs // Opción 2 (código; archivo opcional y validación): import process from 'node:process'; // El archivo local es opcional; cualquier error distinto de ausencia se propaga. try { process.loadEnvFile('.env'); } catch (error) { if (error.code !== 'ENOENT') throw error; } // Usa el valor por defecto solo si la variable no existe; texto vacío no es ausencia. const puertoTexto = process.env.PORT ?? '3000'; // Convierte el texto una vez; rechaza abajo las formas y los valores no admitidos. const PORT = Number(puertoTexto); // Exige dígitos y un entero de 1 a 65535 para esta configuración de puerto fijo. if (!/^\\d+$/.test(puertoTexto) || !Number.isInteger(PORT) || PORT &lt; 1 || PORT &gt; 65535) { throw new Error('PORT debe ser un entero de 1 a 65535.'); } // Selecciona el modo solo por ausencia; no se interpreta como booleano. const ENV = process.env.NODE_ENV ?? 'development'; // Muestra únicamente configuración no secreta en este ejemplo local. console.log({ PORT, ENV });"
    ],
    [
        "Al pulsar Ctrl + C llega SIGINT; cuando Docker o la nube detienen tu servidor llega SIGTERM. Escuchar ambas permite cerrar el servidor HTTP sin cortar peticiones activas:",
        "Al pulsar Ctrl + C llega SIGINT; cuando Docker o la nube detienen tu servidor llega SIGTERM. En sistemas compatibles, escuchar ambas permite iniciar el cierre del servidor HTTP y esperar las peticiones activas; Windows no ofrece las mismas señales POSIX. Este servidor preparado adelanta M14: aún no debes construir HTTP por tu cuenta."
    ],
    [
        "Si un error escapa a todos los try/catch, estos eventos permiten registrarlo antes de morir. Regla crítica: tras un uncaughtException no sigas operando normalmente porque la memoria puede estar inconsistente; registra el fallo y cierra el proceso.",
        "Los eventos uncaughtException y unhandledRejection pueden cambiar la terminación predeterminada si instalas sus listeners. Regla crítica: no continúes después de un fallo fatal. exitCode = 1 no detiene trabajo activo. Para observar un fallo sin sustituir la terminación predeterminada usa uncaughtExceptionMonitor. Guarda como fallo.mjs y ejecuta node fallo.mjs: debe terminar con error."
    ],
    [
        "process.on('unhandledRejection', (razon) => { console.error('Promesa sin catch:', razon); process.exitCode = 1; }); process.on('uncaughtException', (err) => { console.error('Fallo crítico no capturado:', err); process.exit(1); // Aquí sí conviene reiniciar mediante PM2/Docker });",
        "import process from 'node:process'; // Observa el fallo sin sustituir el manejo fatal predeterminado. process.on('uncaughtExceptionMonitor', (error, origen) =&gt; { // Registra solo el diagnóstico de este ejemplo, no datos del entorno. console.error(origen, error.message); }); // Provoca un error sin manejar en una iteración posterior del Event Loop. setImmediate(() => { throw new Error('Fallo de práctica'); });"
    ],
    [
        "Como process.stdin es un Readable Stream, puedes iterarlo con for await...of tanto para preguntar datos en terminal como para recibir datos encadenados desde Bash (cat datos.txt | node app.js):",
        "Como process.stdin es un Readable Stream, puedes iterarlo con for await...of tanto para preguntar datos en terminal como para recibir datos encadenados desde Bash (cat datos.txt | node app.js). Un chunk puede contener más o menos de una línea: este ejemplo solo lee el primer fragmento, no sirve como parser de archivos completos."
    ]
]);
const installationScriptReplacements = [
    [
        "                    where: `PS C:\\\\Proyecto> where.exe node\\nC:\\\\Program Files\\\\nodejs\\\\node.exe`,",
        "                    where: `$ command -v node\\n/c/Program Files/nodejs/node`,"
    ],
    [
        "                    nvm: `PS C:\\\\> nvm list\\n  * 22.14.0 (Currently using 64-bit executable)\\n    20.18.1`",
        "                    nvm: `$ nvm list\\n  * 22.14.0 (Currently using 64-bit executable)\\n    20.18.1`"
    ]
];
const correctedScriptHashes = new Map([
    // Huellas SHA-256 de la IIFE histórica y del reemplazo exacto: no se exceptúa el módulo completo.
    ['06. Modulos', ['78bfac363bf6fe1f21eabb4f97809012e393b802d837bf823a8fcfae765b464c', 'e8de7fcc0bb17390f8b696031e3d18e6349219292494311de32ca52b9f122947']],
    ['10. ArchivosNativos', ['7fc905c8d0bbef22ddc260c67275adf91cc5f22e5aeb7a2510660d905e34416d', '3a7348e3e5081314d3fda249b16c607829d86b1e78f1cebbc459f2078df35869']],
    ['11. Process', ['c460f9fb94743b95ffcdeb21588ad5e4d4ec6bd53c9973600e0224c040d0e4b1', '02376057b7a58606aa5ec5ff23519a1c4e55a33e5f18430e4c50ead6897f2bb9']],
    ['15. Testing', ['4b898b85ed87c68d63d421785d45f6b3991a731567a573216a587d1ac5529782', '3bd5a91696ebeb7638977c4bc95435ff5b0534615fbecf0bd4db997940dfe479']]
]);
const digest = source => require('node:crypto').createHash('sha256').update(source).digest('hex');
// Solo se sustituyen los conceptos incorrectos identificados, conservando los bloques restantes.
function correctHistoricalBlock(name, text) {
    if (name === '11. Process') return processBlocks.get(text) || text;
    if (name === '10. ArchivosNativos') return text.replace('RAM libre / total (MB):', 'RAM libre / total (MiB):');
    if (name === '15. Testing' && text === 'Pruebas nativas y aserciones estrictas (===).') return 'Pruebas nativas y aserciones estrictas (Object.is para equal).';
    return text;
}

for (const [i, name] of NAMES.entries()) {
    test('Ruta histórica Node: ' + name, () => {
        const oldPath = 'NODE/' + name + '/index.html';
        const newPath = 'NODE/' + level(i + 1) + '/' + name + '/index.html';
        const old = original(oldPath);
        const canonical = read(newPath);
        assert.ok(!fs.existsSync(path.join(ROOT, path.posix.dirname(oldPath))), 'No conservar carpetas históricas físicas');
        const alias = require('./node-legacy-routes.cjs').render(oldPath);
        const href = alias.match(/data-legacy-destination href="([^"]+)"/)?.[1];
        assert.ok(href, 'Falta enlace accesible de compatibilidad');
        assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(oldPath), decodeURIComponent(href))), newPath);
        assert.match(alias, /RESOURCES%20COURSE\/js\/legacy-route\.js/);
        assert.doesNotMatch(alias, /plantilla\/|fonts\.googleapis/);
        assert.match(canonical, /data-course-progress-key=/);
        const available = new Set(blocks(canonical));
        const installation = name === '03. Instalacion'; // Solo esta ruta admite cambios de consola autorizados.
        for (const text of blocks(old)) {
            const expected = correctHistoricalBlock(name, installation ? installationBlocks.get(text) || text : text).replace('NODE/Fundamentos/', 'NODE/Principiante/');
            assert.ok(available.has(expected), 'Bloque educativo ausente: ' + expected.slice(0, 100));
        }
        for (const script of scripts(old)) {
            const expected = installation ? installationScriptReplacements.reduce((source, [from,to]) => source.replace(from,to), script) : script;
            const hashes = correctedScriptHashes.get(name);
            if (hashes && digest(expected) === hashes[0]) {
                assert.ok(scripts(canonical).some(source => digest(source) === hashes[1]), 'Falta la corrección exacta del simulador histórico');
            } else {
                assert.ok(scripts(canonical).includes(expected), 'Simulador histórico no conservado íntegramente');
            }
        }
        if (name === '11. Process') {
            // No permitir que una equivalencia obsoleta o inventada oculte una pérdida de contenido.
            for (const [from,to] of processBlocks) {
                assert.ok(blocks(old).includes(from), 'Excepción M11 sin bloque histórico correspondiente');
                assert.ok(available.has(to), 'Falta equivalente corregido M11');
            }
            assert.equal(processBlocks.size, 7);
            assert.match(canonical, /Módulo 11 · node:process/);
        }
        if (installation) {
            for (const [from,to] of installationBlocks) {
                assert.ok(blocks(old).includes(from), 'Excepción sin bloque histórico correspondiente');
                assert.ok(available.has(to), 'Falta equivalente Git Bash');
            }
            assert.doesNotMatch(canonical, /PowerShell|Get-ExecutionPolicy|Set-ExecutionPolicy|where\.exe/i);
            assert.match(canonical, /command -v npm/);
            assert.match(canonical, /hash -r/);
        }
    });
}

// La distribución canónica y las claves guardadas sobreviven al cambio de nombre del nivel.
test('Node: niveles 8/6/3, catálogo de navegación y progreso histórico', () => {
    const vm = require('node:vm'); // Evalúa el registro de datos sin navegador.
    const context = {window:{}}; // Proporciona únicamente el destino del registro global.
    vm.runInNewContext(read('RESOURCES COURSE/config/courses.js'), context);
    const modules = context.window.ACADEMY_PORTAL_REGISTRY.resources.filter(item=>item.courseId==='node' && item.kind==='module');
    assert.equal(modules.length,17);
    assert.deepEqual(['Principiante','Intermedio','Avanzado'].map(dir=>fs.readdirSync(path.join(ROOT,'NODE',dir),{withFileTypes:true}).filter(entry=>entry.isDirectory()).length),[8,6,3]);
    assert.deepEqual(fs.readdirSync(path.join(ROOT,'NODE')).sort(), ['Avanzado','Documentacion','Ejercicios','Evaluaciones','Intermedio','Laboratorios','Principiante','Proyectos','index.html'].sort());
    const portal = read('NODE/index.html');
    for (const [i,name] of NAMES.entries()) {
        const canonical = 'NODE/'+level(i+1)+'/'+name+'/index.html';
        const key = canonical.replace('NODE/Principiante/','NODE/Fundamentos/');
        const item = modules.find(entry=>entry.href===canonical);
        assert.ok(item,'Módulo ausente en registro: '+canonical);
        assert.equal(item.progressKey,key);
        assert.ok(read(canonical).includes('data-course-progress-key="'+key+'"'));
        assert.ok(portal.includes('data-course-progress="'+key+'"'));
        assert.ok(portal.includes('href="'+canonical.slice(5).replaceAll(' ','%20')+'"'));
        if(i<8) {
            const alias = require('./node-legacy-routes.cjs').render(key);
            const href = alias.match(/data-legacy-destination href="([^"]+)"/)?.[1];
            assert.ok(href);
            assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(key),decodeURIComponent(href))),canonical);
            assert.ok(!fs.existsSync(path.join(ROOT,path.posix.dirname(key))), 'No conservar copias locales');
        }
    }
});

// La extensión avanzada no constituye un requisito implícito del núcleo Node.
test('Node: evaluación nativa y ampliación avanzada no calificable', () => {
    const evaluation = read('NODE/Evaluaciones/avanzado.html');
    const form = evaluation.match(/<form\b[^>]*data-academy-quiz="avanzado"[\s\S]*?<\/form>/)?.[0];
    assert.ok(form, 'Se conserva el identificador de la evaluación');
    // El motor mantiene los 18 identificadores, nombres y claves de respuesta de la evaluación.
    const fields = [...form.matchAll(/<fieldset\b[^>]*data-question="(\d+)"[^>]*data-answer="([abc])"[\s\S]*?<\/fieldset>/g)];
    assert.deepEqual(fields.map(field => Number(field[1])), Array.from({length: 18}, (_, i) => i + 1));
    assert.equal(fields.map(field => field[2]).join(''), 'abcabcbcabcabacbac', 'Claves de respuesta históricas');
    for (const field of fields) {
        const options = [...field[0].matchAll(/<input\b[^>]*name="q(\d+)"[^>]*value="([abc])"/g)];
        assert.deepEqual(options.map(option => option[1]), [field[1], field[1], field[1]]);
        assert.deepEqual(options.map(option => option[2]), ['a', 'b', 'c']);
    }
    // El contenido complementario permanece accesible, pero sin campos que entren al motor de calificación.
    const optional = evaluation.match(/<section\b[^>]*aria-labelledby="ampliacion-node"[\s\S]*?<\/section>/)?.[0];
    assert.ok(optional && !form.includes('ampliacion-node'));
    assert.ok(!/data-question=|<input\b/.test(optional));
    for (const concept of ['PostgreSQL', 'TypeScript', '409', '9000', '503']) assert.ok(optional.includes(concept));
    assert.equal((optional.match(/<summary>Consultar solución<\/summary>/g) || []).length, 5);
    assert.ok(!/PostgreSQL|Prisma|Mongoose|MongoDB|TypeScript|Jest|Express/.test(form));
    // La portada practica HTTP y testing nativos antes de la ampliación explícitamente opcional.
    const portal = read('NODE/index.html');
    const nativeHttp = portal.indexOf('node "NODE/Proyectos/Intermedio/api-catalogo/servidor.cjs"');
    const laterAdapter = portal.indexOf('Después, práctica de adaptadores de terceros');
    const nativeTest = portal.indexOf('node --test "NODE/Ejercicios/Avanzado/03-pruebas-validacion/solucion.test.cjs"');
    const extension = portal.indexOf('Ampliación opcional · Extensión de pedidos');
    const extensionTest = portal.indexOf('En la extensión de pedidos ejecuta npm ci y npm test');
    assert.ok(nativeHttp >= 0 && nativeHttp < laterAdapter);
    assert.ok(nativeTest >= 0 && nativeTest < extension && extension < extensionTest);
});

// Verifica el paquete real que publica Pages y su igualdad con las redirecciones anteriores.
test('Node: Pages genera exactamente los 25 accesos históricos sin sobrescribir módulos', () => {
    const generator = require('./node-legacy-routes.cjs');
    const folder = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'node-pages-'));
    const previousDelivery = 'e0f953b07bc7e2452d770e6c2a3425c18cb8ff7b';
    try {
        const aliases = [];
        for (const [i, name] of NAMES.entries()) {
            const canonical = 'NODE/' + level(i+1) + '/' + name + '/index.html';
            const target = path.join(folder,canonical);
            fs.mkdirSync(path.dirname(target), {recursive:true});
            fs.copyFileSync(path.join(ROOT,canonical),target);
            aliases.push('NODE/'+name+'/index.html');
            if (i<8) aliases.push('NODE/Fundamentos/'+name+'/index.html');
        }
        assert.equal(generator.generate(folder),25);
        for(const alias of aliases) {
            const before = execFileSync('git',['show',previousDelivery+':'+alias],{cwd:ROOT});
            assert.deepEqual(fs.readFileSync(path.join(folder,alias)),before);
            const canonical = generator.destination(alias);
            assert.deepEqual(fs.readFileSync(path.join(folder,canonical)),fs.readFileSync(path.join(ROOT,canonical)));
        }
        assert.throws(()=>generator.generate(folder),/Ruta histórica ocupada/);
        assert.equal(generator.render('NODE/desconocido/index.html'),null);
    } finally {
        fs.rmSync(folder,{recursive:true,force:true}); // Solo elimina el paquete temporal desechable.
    }
});

/** Asegura los nombres accesibles en el código que se traslada al carrusel de Node. */
test('Node: los controles de simulación y editores tienen nombre accesible', () => {
    let editors = 0; // Módulos con laboratorio embebido.
    let controls = 0; // Controles de simulación con etiqueta explícita.
    for (const [i, name] of NAMES.entries()) {
        const source = read('NODE/' + level(i + 1) + '/' + name + '/index.html');
        const editor = source.match(/<textarea id="labEditor"[^>]*>/);
        if (editor) {
            assert.match(editor[0], /aria-label="Editor de código del laboratorio"/, name);
            editors++;
        }
        const simulation = source.match(/<div class="sim-controls">[\s\S]*?<div class="sim-stage-wrap">/)?.[0] || '';
        for (const [, id] of simulation.matchAll(/<(?:select|input)\b[^>]*\bid="([^"]+)"/g)) {
            assert.ok(simulation.includes('<label for="' + id + '">'), name + ': ' + id);
            controls++;
        }
    }
    assert.equal(editors, 17); // Incluye el editor ya accesible del módulo 01.
    assert.equal(controls, 23); // Incluye los dos controles ya asociados del módulo 01.
});

// Demuestra la diferencia exacta entre la aserción estricta de Node y el operador ===.
test('Node: aserción estricta distingue ceros con signo y acepta NaN', () => {
    assert.equal(NaN, NaN);
    assert.notEqual(+0, -0);
    assert.throws(() => assert.equal(+0, -0), {code: 'ERR_ASSERTION'});
    assert.deepEqual({ok: true}, {ok: true});
});

/** Comprueba el lector offline y la reproducibilidad del nuevo laboratorio nativo. */
test('Node: las 17 guías offline son idénticas a sus Markdown', () => {
    const vm = require('node:vm'); // El registro generado solo necesita una ventana vacía.
    const context = {window: {}};
    vm.runInNewContext(read('NODE/Documentacion/docs-data.js'), context);
    const map = context.window.DOCS_CONTENT;
    const files = fs.readdirSync(path.join(ROOT, 'NODE/Documentacion/apuntes')).filter(file => file.endsWith('.md')).sort();
    assert.equal(files.length, 17);
    assert.deepEqual(Object.keys(map).sort(), files);
    for (const file of files) assert.equal(map[file], read('NODE/Documentacion/apuntes/' + file), file);
});

test('Node: laboratorio de identidad nativa reproducible y sensible a expiración', () => {
    const source = read('NODE/Documentacion/apuntes/AUTENTICACION Y JWT.md');
    const examples = [...source.matchAll(/\x60\x60\x60js\n([\s\S]*?)\x60\x60\x60/g)].map(match => match[1]);
    const credentials = examples.find(example => example.includes('export async function hashPassword'));
    const verification = examples.find(example => example.includes("test('sal independiente"));
    assert.ok(credentials && verification, 'El laboratorio mantiene sus dos archivos ejecutables');
    const folder = fs.mkdtempSync(path.join(require('node:os').tmpdir(), 'node-auth-guide-'));
    try {
        fs.writeFileSync(path.join(folder, 'credenciales.mjs'), credentials);
        const identityTest = path.join(folder, 'identidad.test.mjs');
        fs.writeFileSync(identityTest, verification);
        const env = {...process.env}; // Arranca un ejecutor autónomo, no un hijo de la sesión de node:test.
        delete env.NODE_TEST_CONTEXT;
        const run = () => execFileSync(process.execPath, ['--test', '--test-reporter=tap', identityTest], {cwd: folder, stdio: 'pipe', encoding: 'utf8', env});
        assert.match(run(), /^# pass 4$/m);
        const mutation = verification.replace('sesion.expira <= ahora', 'sesion.expira < ahora');
        assert.notEqual(mutation, verification, 'Deben existir la condición y el caso de mutación');
        fs.writeFileSync(identityTest, mutation);
        assert.throws(run, error => error.status === 1 && /^# fail 1$/m.test(error.stdout));
        fs.writeFileSync(identityTest, verification);
        assert.match(run(), /^# pass 4$/m);
    } finally {
        fs.rmSync(folder, {recursive:true, force:true}); // Solo la carpeta temporal del laboratorio.
    }
});


// El número de la portada y metadatos identifica el módulo actual, no una referencia intercurricular.
test('Node: numeración canónica coherente en las 17 presentaciones', () => {
    for (const [i,name] of NAMES.entries()) {
        const actual = String(i + 1).padStart(2, '0');
        const p = 'NODE/' + level(i + 1) + '/' + name + '/index.html';
        const html = read(p);
        const meta = html.match(/<meta name="description"\s+content="Módulo (\d+):/);
        assert.equal(meta?.[1], actual, p + ' metadato');
        const badge = html.match(/class="brand-badge">NODE\.JS · [^·]+ · (\d+)</);
        assert.equal(badge?.[1], actual, p + ' encabezado');
        const portada = html.match(/<span class="badge badge-emerald">Módulo (\d+) ·/);
        if (portada) assert.equal(portada[1], actual, p + ' insignia');
        const comment = html.match(/<!-- Módulo (\d+) de Node\.js:/);
        if (comment) assert.equal(comment[1], actual, p + ' comentario de cabecera');
    }
});
