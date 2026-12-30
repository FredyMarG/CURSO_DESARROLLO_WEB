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
    ["# Listar versiones disponibles para descargar nvm list available # Instalar la última versión LTS nvm install lts # Activar una versión específica nvm use 22.14.0 # Ver versiones instaladas y cuál está activa (*) nvm list", "# Listar versiones disponibles para descargar nvm list available # Instalar la última versión LTS nvm install lts # Activar una LTS instalada nvm use lts # Ver versiones instaladas y cuál está activa (*) nvm list"],
    ["// package.json con recarga automática nativa (--watch) { \"name\": \"entorno-node\", \"version\": \"1.0.0\", \"private\": true, \"scripts\": { \"start\": \"node index.js\", \"dev\": \"node --watch index.js\" } }", "{ \"name\": \"entorno-node\", \"version\": \"1.0.0\", \"private\": true, \"scripts\": { \"start\": \"node index.js\", \"dev\": \"node --watch index.js\" } }"],
    ["Crea un archivo .gitignore con node_modules/ y .env para proteger dependencias y secretos.", "Crea un archivo .gitignore con node_modules/ y .env para evitar añadirlos por accidente a Git; no elimina archivos ya registrados ni cifra datos."],
    ["Prueba los comandos clave de verificación y configura el modo de módulos y recarga automática.", "Simulación: muestra versiones y rutas de ejemplo, no las de tu equipo. Configura el modo de módulos y el argumento del script dev; copia el JSON y el programa de la guía para probarlos en la terminal."],
    ["Trabajar desde la terminal integrada de VS Code (Ctrl + ñ) dentro de la carpeta exacta de tu proyecto evita errores de rutas. Además, desde Node.js 18.11+ puedes usar --watch para reiniciar automáticamente al guardar:", "Trabaja desde la terminal integrada de VS Code (Ctrl + ñ), dentro de la carpeta del proyecto. Guarda este ejemplo como index.js; configura un puerto de práctica sin abrir un servidor. --watch reinicia al guardar:"],
    ["# Reinicia tu servidor o script cada vez que guardas cambios node --watch src/index.js # Carga variables de entorno desde .env de forma nativa (Node 20.6+ / 22+) node --env-file=.env src/index.js # Verificar sintaxis rápida sin ejecutar el programa node --check src/index.js", "# Verifica sintaxis sin ejecutar. node --check index.js # Ejecuta con el valor por defecto si no hay variable heredada. npm start # Reinicia automáticamente; Ctrl+C detiene la vigilancia. npm run dev -- 4500 # Carga configuración; con entorno limpio imprime 4000. node --env-file=.env index.js"],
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
// Equivalencias exactas de M02, M07 y M12–M14, verificadas contra BASE; no se omiten bloques ni simuladores.
const nativeBlocks = new Map([
    ["10. ArchivosNativos", new Map([
        [
                "Prueba rutas seguras, sistema operativo, process y timers en vivo.",
                "Explora una simulación del navegador y reproduce los programas nativos en Git Bash."
        ],
        [
                "El módulo nativo node:fs permite crear, leer, modificar, renombrar y eliminar archivos y carpetas. En servidores y aplicaciones Node.js usa la variante basada en promesas (node:fs/promises) para no bloquear el Event Loop mientras el disco responde.",
                "El módulo nativo node:fs permite crear, leer, modificar, renombrar y eliminar archivos y carpetas. En aplicaciones Node.js, la variante basada en promesas (node:fs/promises) permite esperar E/S sin bloquear el hilo principal. Crea una carpeta nueva fuera del repositorio y guarda los dos programas por separado: archivos.mjs y archivos.cjs. Ejecuta node archivos.mjs y node archivos.cjs; cada uno usa un directorio temporal exclusivo."
        ],
        [
                "// 1. Asíncrono recomendado (node:fs/promises) — no bloquea el hilo import { writeFile, appendFile, readFile, rename, unlink } from 'node:fs/promises'; await writeFile('nota.txt', 'Línea 1\\n', 'utf8'); await appendFile('nota.txt', 'Línea 2\\n', 'utf8'); // Añade sin sobrescribir await rename('nota.txt', 'nota-final.txt'); console.log(await readFile('nota-final.txt', 'utf8')); await unlink('nota-final.txt'); // 2. Síncrono (*Sync) — bloquea hasta terminar (solo scripts CLI o arranque) const fs = require('node:fs'); fs.writeFileSync('sync.txt', 'Hola\\n', 'utf8'); fs.appendFileSync('sync.txt', 'Mundo\\n', 'utf8'); console.log(fs.readFileSync('sync.txt', 'utf8')); fs.unlinkSync('sync.txt');",
                "// archivos.mjs: ESM, E/S asíncrona. import { mkdtemp, writeFile, appendFile, readFile, rename, unlink, rm } from 'node:fs/promises'; import path from 'node:path'; import os from 'node:os'; const dir = await mkdtemp(path.join(os.tmpdir(), 'archivos-')); // Temporal nuevo. try { const nota = path.join(dir, 'nota.txt'); const final = path.join(dir, 'nota-final.txt'); await writeFile(nota, 'Línea 1\\n', 'utf8'); await appendFile(nota, 'Línea 2\\n', 'utf8'); // Conserva las dos líneas. await rename(nota, final); console.log(await readFile(final, 'utf8')); await unlink(final); // Solo borra el archivo de prueba. } finally { await rm(dir, { recursive: true, force: true }); // Limpia solo el temporal propio. }"
        ],
        [
                "Windows usa \\ y Linux/macOS usan /. Concatenar rutas a mano rompe tu app entre sistemas; node:path construye rutas portables automáticamente, y en ES Modules import.meta.url te da la ubicación exacta del archivo actual.",
                "Windows usa habitualmente \\ y Linux/macOS /. node:path sigue las convenciones del anfitrión; no interpreta automáticamente una ruta de otro sistema. Usa path.win32 o path.posix si corresponde. Guarda el ejemplo como ubicacion.mjs y ejecútalo con node ubicacion.mjs, también desde otra carpeta."
        ],
        [
                "const os = require('node:os'); // También válido con import os from 'node:os' console.log('SO y versión:', os.type(), os.release(), os.version()); console.log('Plataforma / Equipo:', os.platform(), os.hostname()); console.log('Usuario / Temporal:', os.homedir(), os.tmpdir()); console.log('RAM libre / total (MB):', Math.round(os.freemem() / 1024 ** 2), '/', Math.round(os.totalmem() / 1024 ** 2)); console.log('CPUs lógicas:', os.cpus().length);",
                "const os = require('node:os'); // Guarda como sistema.cjs; ejecuta node sistema.cjs. console.log('SO y versión:', os.type(), os.release(), os.version()); console.log('Plataforma / Equipo:', os.platform(), os.hostname()); console.log('Usuario / Temporal:', os.homedir(), os.tmpdir()); console.log('RAM libre / total (MiB):', Math.round(os.freemem() / 1024 ** 2), '/', Math.round(os.totalmem() / 1024 ** 2)); console.log('CPUs lógicas:', os.cpus().length);"
        ],
        [
                "const process = require('node:process'); const { setTimeout, setImmediate } = require('node:timers'); console.log('PID / PPID:', process.pid, process.ppid, '| Título:', process.title); console.table([{ modulo: 'process', ok: true }, { modulo: 'timers', ok: true }]); // Pasar múltiples argumentos (2, 5) tras el retardo en milisegundos const sumar = (a, b) => console.log('Suma diferida:', a + b); setImmediate(() => console.log('Se ejecuta antes que el temporizador')); setTimeout(sumar, 5000, 2, 5);",
                "// Guarda como diagnostico.cjs y ejecuta node diagnostico.cjs. const process = require('node:process'); const { setTimeout, setImmediate } = require('node:timers'); console.log('PID / PPID:', process.pid, process.ppid, '| Título:', process.title); console.table([{ modulo: 'process', ok: true }, { modulo: 'timers', ok: true }]); // Pasar múltiples argumentos (2, 5) tras el retardo en milisegundos const sumar = (a, b) => console.log('Suma diferida:', a + b); setImmediate(() => console.log('Callback de la fase check')); setTimeout(sumar, 5000, 2, 5); // Imprime 7; no garantiza un plazo exacto."
        ],
        [
                "import { readFile } from 'node:fs/promises'; export async function leerListaSegura(ruta) { try { return JSON.parse(await readFile(ruta, 'utf8')); } catch (err) { if (err.code === 'ENOENT') return []; // Solo si aún no existe throw err; // Si es SyntaxError o EACCES, propaga el error } }",
                "import { readFile } from 'node:fs/promises'; async function leerListaSegura(ruta) { try { const datos = JSON.parse(await readFile(ruta, 'utf8')); if (!Array.isArray(datos)) throw new TypeError('Se requiere un arreglo'); return datos; // Aún falta validar los campos exigidos por cada aplicación. } catch (err) { if (err.code === 'ENOENT') return []; // Solo si aún no existe throw err; // Incluye SyntaxError, TypeError y EACCES. } } try { console.log(await leerListaSegura('cursos.json')); } catch (error) { console.error(error.code ?? error.name, error.message); process.exitCode = 1; }"
        ],
        [
                "Si un servidor lee archivos usando un nombre que viene del usuario sin validarlo, alguien podría enviar ../../etc/passwd o ../../.env. Resuelve la ruta base y verifica con startsWith():",
                "Si un servidor lee archivos usando un nombre que viene del usuario sin validarlo, alguien podría enviar ../../etc/passwd o ../../.env. Resuelve la ruta base y comprueba componentes con path.relative(); este filtro es solamente léxico:"
        ],
        [
                "import path from 'node:path'; const BASE = path.resolve('public'); function rutaSegura(archivoUsuario) { const destino = path.resolve(BASE, archivoUsuario); if (!destino.startsWith(BASE + path.sep)) { throw new Error('Acceso denegado fuera de public/'); } return destino; }",
                "import path from 'node:path'; const BASE = path.resolve('public'); function rutaSegura(archivoUsuario) { if (typeof archivoUsuario !== 'string' || !archivoUsuario.trim() || archivoUsuario.includes('\\0') || path.isAbsolute(archivoUsuario) || path.win32.parse(archivoUsuario).root) throw new Error('Nombre no permitido'); const destino = path.resolve(BASE, archivoUsuario); const relativa = path.relative(BASE, destino); if (!relativa || relativa === '..' || relativa.startsWith('..' + path.sep) || path.isAbsolute(relativa)) throw new Error('Acceso denegado fuera de public/'); return destino; } for (const nombre of ['nota.json', '../public-extra/nota.json']) { try { console.log(rutaSegura(nombre)); } catch (error) { console.log(error.message); } }"
        ],
        [
                "Con readdir(ruta, { withFileTypes: true }) sabes al instante qué elementos son archivos o subcarpetas sin hacer llamadas extra, y con stat() consultas su tamaño en bytes y fecha de modificación:",
                "readdir(ruta, { withFileTypes: true }) devuelve objetos Dirent para distinguir tipos de entrada; stat() consulta metadatos de un destino existente. Guarda como explorar.mjs y ejecútalo con node explorar.mjs. El ejemplo prepara un temporal propio y muestra 4 bytes para el texto hola:"
        ],
        [
                "import { readdir, stat } from 'node:fs/promises'; const entradas = await readdir('./data', { withFileTypes: true }); for (const e of entradas) { if (e.isFile()) { const info = await stat('./data/' + e.name); console.log(e.name, info.size, 'bytes'); } }",
                "import { mkdtemp, writeFile, readdir, stat, rm } from 'node:fs/promises'; import os from 'node:os'; import path from 'node:path'; const carpeta = await mkdtemp(path.join(os.tmpdir(), 'explorar-')); try { await writeFile(path.join(carpeta, 'nota.txt'), 'hola', 'utf8'); const entradas = await readdir(carpeta, { withFileTypes: true }); for (const e of entradas) { if (e.isFile()) { const info = await stat(path.join(carpeta, e.name)); console.log(e.name, info.size, 'bytes'); } } } finally { await rm(carpeta, { recursive: true, force: true }); }"
        ],
        [
                "Explora qué devuelve cada módulo nativo (fs, path, os, process, console y timers) en Node.js.",
                "Simulación ilustrativa del navegador; no lee el disco ni consulta Node. Copia cada programa como escenario.mjs y ejecútalo con node escenario.mjs en Git Bash. Explora cada módulo nativo (fs, path, os, process, console y timers) en Node.js."
        ],
        [
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.7&quot;&gt;&lt;/div&gt; &lt;script&gt; const cursos = [{ id: 1, titulo: &#x27;Node.js&#x27; }, { id: 2, titulo: &#x27;Archivos Nativos&#x27; }]; const json = JSON.stringify(cursos, null, 2); document.getElementById(&#x27;out&#x27;).innerHTML = `&lt;div&gt;&lt;strong&gt;📦 JSON serializado (writeFile):&lt;/strong&gt;&lt;/div&gt;&lt;pre&gt;${json}&lt;/pre&gt;`; &lt;/script&gt;",
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.7&quot;&gt;&lt;/div&gt; &lt;script&gt; const cursos = [{ id: 1, titulo: &#x27;Node.js&#x27; }, { id: 2, titulo: &#x27;Archivos Nativos&#x27; }]; const json = JSON.stringify(cursos, null, 2); document.getElementById(&#x27;out&#x27;).innerHTML = `&lt;div&gt;&lt;strong&gt;📦 JSON serializado (sin writeFile):&lt;/strong&gt;&lt;/div&gt;&lt;pre&gt;${json}&lt;/pre&gt;`; &lt;/script&gt;"
        ]
])],
    [
        "09. Asincronia",
        [
            [
                "Event Loop: ejecuta JavaScript en un hilo principal y delega E/S al sistema operativo o a libuv.",
                "Event Loop: coordina callbacks y operaciones listas; V8 ejecuta JavaScript. La E/S puede delegarse al sistema operativo o al grupo de hilos de libuv."
            ],
            [
                "Orden estricto: primero código síncrono, luego microtareas (Promise.then) y después temporizadores (setTimeout).",
                "En este ejemplo: primero código síncrono, luego su microtarea (Promise.then) y después el temporizador (setTimeout)."
            ],
            [
                "import fs from 'node:fs'; // Patrón habitual de Node.js: (error, resultado) fs.readFile('curso.json', 'utf8', (error, contenido) => { if (error) { console.error('No se pudo leer:', error.code); // Ej: ENOENT return; } console.log(contenido); });",
                "import fs from 'node:fs'; // API nativa de archivos. // Patrón habitual de Node.js: (error, resultado) fs.readFile('curso.json', 'utf8', (error, contenido) => { if (error) { console.error('No se pudo leer:', error.code); // Ej: ENOENT process.exitCode = 1; // Señala el fallo a la terminal. return; // No usa contenido cuando la lectura falla. } console.log(contenido); // Texto leído del archivo. });"
            ],
            [
                "const resultados = await Promise.allSettled([ ejecutarTarea('Cargar cursos', 300), ejecutarTarea('Generar reporte', 200, true) ]); // Ningún fallo oculta el resultado de las demás tareas",
                "// Simula tareas sin red; cada promesa registra su propio resultado. const ejecutarTarea = (nombre, demora, fallar = false) =&gt; new Promise((res, rej) =&gt; { setTimeout(() =&gt; fallar ? rej(new Error(nombre)) : res(nombre), demora); }); const resultados = await Promise.allSettled([ ejecutarTarea('Cargar cursos', 300), ejecutarTarea('Generar reporte', 200, true) ]); console.log(resultados.map(r =&gt; r.status)); // [ 'fulfilled', 'rejected' ]"
            ],
            [
                "const esperar = ms => new Promise(resolve => setTimeout(resolve, ms)); async function comparar() { // ❌ Secuencial innecesario (~200 ms) await esperar(100); await esperar(100); // ✅ Concurrente (~100 ms): esperas independientes se superponen await Promise.all([esperar(100), esperar(100)]); }",
                "const esperar = ms =&gt; new Promise(resolve =&gt; setTimeout(resolve, ms)); // Modela una espera sin bloqueo activo. async function ejemplo() { let inicio = Date.now(); // Inicio de las dos esperas secuenciales. await esperar(100); // La segunda no comienza hasta que esta finaliza. await esperar(100); console.log('Secuencial:', Date.now() - inicio, 'ms'); // Aproximadamente 200 ms. inicio = Date.now(); // Mide el segundo escenario por separado. await Promise.all([esperar(100), esperar(100)]); // Ambas se programan antes de esperar. console.log('Concurrente:', Date.now() - inicio, 'ms'); // Aproximadamente 100 ms. } ejemplo().catch(error =&gt; { console.error(error.message); process.exitCode = 1; });"
            ],
            [
                "El Event Loop no vacía todas las colas por igual: primero termina el código síncrono, luego vacía toda la cola de microtasks (promesas y queueMicrotask), y recién después pasa al siguiente temporizador o E/S:",
                "En este programa, el bloque síncrono acaba y luego se ejecuta su microtarea de promesa antes de su temporizador. Promise.then y queueMicrotask programan microtareas. Node también tiene una cola nextTick y distintas fases de E/S: no es una única cola de macrotareas. Una cadena de microtareas que se reprograma sin fin puede retrasar los callbacks:"
            ],
            [
                "En producción nunca debes dejar una petición externa esperando indefinidamente. Con AbortController o AbortSignal.timeout(ms) cancelas la operación automáticamente si tarda demasiado:",
                "Controla plazos sin depender de Internet. AbortController permite solicitar cancelación de forma explícita; AbortSignal.timeout establece un plazo. Solo una API compatible puede cooperar con la señal. Guarda como cancelar.mjs y ejecuta node cancelar.mjs:"
            ],
            [
                "try { const res = await fetch('https://api.ejemplo.dev/datos', { signal: AbortSignal.timeout(2500) // Aborta tras 2.5 segundos }); console.log(await res.json()); } catch (err) { console.error('Cancelado o fallido:', err.name); }",
                "import { setTimeout as esperar } from 'node:timers/promises'; // Temporizador que devuelve una promesa. const control = new AbortController(); // Permite solicitar cancelación. const tarea = esperar(1000, 'terminada', { signal: control.signal }); // Espera cooperativa. control.abort(); // Solicita cancelar antes de esperar el resultado. try { console.log(await tarea); // Si no hubiera cancelación, imprimiría terminada. } catch (error) { if (error.name !== 'AbortError') throw error; // No oculta otros errores. console.log('Cancelación explícita:', error.name); } try { await esperar(200, 'lista', { signal: AbortSignal.timeout(20) }); // Plazo menor que la espera. console.log('lista'); } catch (error) { if (error.name !== 'AbortError') throw error; console.log('Plazo agotado:', error.name); }"
            ],
            [
                "Pon a prueba tu comprensión del Event Loop, promesas y concurrencia:",
                "Pon a prueba tu comprensión del Event Loop, promesas y concurrencia. En la guía encontrarás ayudas progresivas y soluciones: retos 4–5, variación del 6 con tres esperas y reto 7. No uses tiempos exactos como criterio."
            ],
            [
                "Explora el orden de ejecución del Event Loop y compara estrategias de espera asíncrona.",
                "Simulación de salidas y tiempos aproximados: no ejecuta un proceso de Node. Copia los ejemplos completos en la terminal para verificar el orden y los resultados."
            ]
        ]
    ],
    [
        "01. Introduccion",
        [
            [
                "Da tus primeros pasos en el desarrollo backend: comprende qué es Node.js (y qué no es), en qué se diferencia del navegador, sus casos de uso reales y cómo ejecutar tu primer programa por consola.",
                "Da tus primeros pasos en el desarrollo backend: comprende qué es Node.js (y qué no es), en qué se diferencia del navegador, sus casos de uso reales y cómo ejecutar tu primer programa por consola. Si todavía no instalaste Node, predice los resultados y realiza los pasos en M03."
            ],
            [
                "Dónde brilla Node.js y el recorrido completo de los 8 módulos.",
                "Dónde brilla Node.js y el recorrido completo de los 17 módulos (8 principiantes, 6 intermedios y 3 avanzados)."
            ],
            [
                "Todo archivo JavaScript puede ejecutarse directamente con node archivo.js. Los argumentos que pasas por terminal llegan en el arreglo process.argv.",
                "Un archivo JavaScript compatible con el runtime y sus módulos puede ejecutarse con node archivo.js. Si depende del DOM, necesita un navegador o una adaptación. Los argumentos que pasas por terminal llegan en el arreglo process.argv."
            ],
            [
                "// archivo: hola.js // process.argv[0] = ruta de node.exe // process.argv[1] = ruta de hola.js // process.argv[2] = primer argumento escrito por el usuario const nombre = process.argv[2] ?? 'Estudiante'; console.log(`¡Hola, ${nombre}! Ejecutando Node ${process.version}`); // En terminal: // node hola.js Ana -> ¡Hola, Ana! // node hola.js -> ¡Hola, Estudiante!",
                "// archivo: hola.js // process.argv[0] = ruta absoluta del ejecutable Node // process.argv[1] = ruta absoluta de hola.js // process.argv[2] = primer argumento escrito por el usuario const nombre = process.argv[2] ?? 'Estudiante'; console.log(`¡Hola, ${nombre}! Ejecutando Node ${process.version}`); // En terminal: // node hola.js Ana -> ¡Hola, Ana! Ejecutando Node v... // node hola.js -> ¡Hola, Estudiante! Ejecutando Node v... // node hola.js \"\" -> ¡Hola, ! Ejecutando Node v... // v... representa la versión instalada. La cadena vacía no activa ??."
            ],
            [
                "const nombreCurso = 'Introducción a Node.js'; const totalModulos = 8; function presentarCurso(nombre, cantidad) { return `Bienvenido a ${nombre}. Tiene ${cantidad} módulos.`; } console.log(presentarCurso(nombreCurso, totalModulos)); // Salida: Bienvenido a Introducción a Node.js. Tiene 8 módulos.",
                "const nombreCurso = 'Introducción a Node.js'; const totalModulos = 17; // Total del curso, en tres niveles. function presentarCurso(nombre, cantidad) { return `Bienvenido a ${nombre}. Tiene ${cantidad} módulos.`; } console.log(presentarCurso(nombreCurso, totalModulos)); // Salida: Bienvenido a Introducción a Node.js. Tiene 17 módulos."
            ],
            [
                "Antes de pasar al Módulo 02 (Fundamentos y HTTP), pon a prueba lo aprendido ejecutando estos tres ejercicios sencillos en tu terminal:",
                "Antes de pasar al Módulo 02 (Fundamentos y HTTP), predice las salidas de estos tres retos. Tras instalar Node en M03, ejecútalos en Git Bash. La guía incluye ayudas y soluciones de los tres:"
            ],
            [
                "Comprueba qué APIs existen en el Navegador vs Node.js e inspecciona cómo se llena process.argv al ejecutar un comando.",
                "Compara los entornos y observa una simulación de process.argv. No ejecuta Node ni consulta el sistema real. Para comprobarlo, usa Git Bash con los comandos de la guía (tras M03)."
            ]
        ]
    ],
    [
        "05. JavaScriptModerno",
        [
            [
                "Domina la sintaxis ES6+ que impulsa proyectos reales en Node.js: variables con alcance de bloque, arrow functions, métodos funcionales de arrays, destructuring, spread/rest, optional chaining y módulos ESM.",
                "Aplica la sintaxis ES6+ en Node.js: variables, funciones, colecciones, copias, destructuring, operadores y una receta de módulos ESM. Requisitos: JavaScript básico, entorno M03 y REPL M04. ESM, npm, JSON, asincronía y archivos se profundizan en M06–M10. No necesitas frameworks ni bases de datos."
            ],
            [
                "const por defecto, let para reasignar, nunca var",
                "const por defecto, let para reasignar; evita var en código nuevo"
            ],
            [
                "var (obsoleto): tiene alcance de función (ignora bloques if o for), permite redeclaración silenciosa y sufre de hoisting en undefined.",
                "var (también válido en JS): dentro de una función tiene alcance de función, no de bloque; permite redeclaraciones compatibles y antes de su inicialización su valor suele ser undefined. Prefiere let y const por su alcance más preciso."
            ],
            [
                "// ⚠️ Para retornar un objeto literal implícito, envuelve entre paréntesis () const crearItem = (nombre, precio) => ({ nombre, precio }); // Parámetro por defecto (solo aplica si el argumento es undefined) const calcularIVA = (subtotal, tasa = 0.19) => Number((subtotal * (1 + tasa)).toFixed(2));",
                "// ⚠️ Para retornar un objeto literal implícito, envuelve entre paréntesis () const crearItem = (nombre, precio) => ({ nombre, precio }); // Parámetro por defecto (solo aplica si el argumento es undefined) const calcularIVA = (subtotal, tasa = 0.19) => Number((subtotal * (1 + tasa)).toFixed(2)); console.log(crearItem('Libro', 10), calcularIVA(100)); // {nombre:'Libro',precio:10}, 119"
            ],
            [
                "const disponibles = productos.filter(p => p.stock > 0); const etiquetas = disponibles.map(p => `${p.nombre} ($${p.precio})`); const total = productos.reduce((acc, p) => acc + p.precio * p.stock, 0);",
                "const productos = [ { nombre: 'Mouse', precio: 25, stock: 10 }, { nombre: 'Monitor', precio: 320, stock: 0 }, { nombre: 'Teclado', precio: 85, stock: 5 } ]; const disponibles = productos.filter(p => p.stock > 0); // Selección sin cambiar el array. const etiquetas = disponibles.map(p => `${p.nombre} ($${p.precio})`); const total = productos.reduce((acc, p) => acc + p.precio * p.stock, 0); console.log(etiquetas, total); // ['Mouse ($25)', 'Teclado ($85)'], 675 console.log(productos.find(p => p.nombre === 'Otro')); // undefined"
            ],
            [
                "const base = { app: 'API', db: { host: 'localhost' } }; // Copia profunda (Node.js 17+): no comparte referencias anidadas const copiaSegura = structuredClone(base); copiaSegura.db.host = '10.0.0.5'; // base.db.host sigue siendo 'localhost' // Ordenar sin mutar el array original const ordenados = [...productos].sort((a, b) => a.precio - b.precio);",
                "const base = { app: 'API', db: { host: 'localhost' } }; // Copia profunda (Node.js 17+): no comparte referencias anidadas const copiaSegura = structuredClone(base); copiaSegura.db.host = '10.0.0.5'; // base.db.host sigue siendo 'localhost' // Ordenar sin mutar: copia el array, no sus objetos internos. const productos = [{ precio: 85 }, { precio: 25 }]; const ordenados = [...productos].sort((a, b) => a.precio - b.precio); console.log(productos[0].precio, ordenados[0].precio); // 85 25 console.log(base.db.host, copiaSegura.db.host); // localhost 10.0.0.5"
            ],
            [
                "En Node.js casi todo (leer archivos, consultar bases de datos o llamar APIs) es asíncrono. Con async/await escribes código secuencial fácil de leer, y en ES Modules puedes usar await directo en la raíz del archivo:",
                "Muchas operaciones de E/S de Node.js ofrecen APIs asíncronas; también hay operaciones síncronas y trabajo de CPU. Con async/await puedes expresar orden sin bloquear por la espera de E/S. Es una anticipación guiada de ESM (M06), JSON (M08), asincronía (M09) y archivos (M10). En un directorio de práctica, crea config.json con {\"puerto\":0}; guarda el código en cargar.mjs para habilitar await a nivel superior:"
            ],
            [
                "import { readFile } from 'node:fs/promises'; async function cargarConfig(ruta) { try { const raw = await readFile(ruta, 'utf8'); return JSON.parse(raw); } catch (err) { return { puerto: 3000, error: err.code }; } }",
                "import { readFile } from 'node:fs/promises'; // Módulo nativo. async function cargarConfig(ruta) { let raw; // Texto obtenido del archivo. try { raw = await readFile(ruta, 'utf8'); // Espera la lectura. } catch (err) { if (err.code === 'ENOENT') return { puerto: 3000, origen: 'respaldo' }; throw err; // No oculta un permiso denegado u otro fallo de E/S. } const datos = JSON.parse(raw); // SyntaxError si el texto no es JSON válido. if (!datos || !Number.isInteger(datos.puerto) || datos.puerto &lt; 0 || datos.puerto &gt; 65535) { throw new Error('Puerto de configuración inválido'); // 0 se admite. } return { puerto: datos.puerto, origen: 'archivo' }; // Valida forma además de sintaxis. } try { console.log(await cargarConfig('config.json')); // Espera el resultado real. } catch (err) { console.error(err.name, err.message); process.exitCode = 1; // Diagnóstico y salida no exitosa. }"
            ],
            [
                "Set elimina duplicados al instante en O(1) promedio, Map admite cualquier tipo de clave, y Object.entries() junto a Object.fromEntries() permiten transformar objetos con map y filter sin mutarlos:",
                "Set conserva valores únicos en orden de inserción; deduplicar n elementos requiere recorrerlos (no O(1) para toda la colección). Map admite cualquier tipo de clave, con identidad para objetos, y Object.entries() junto a Object.fromEntries() permiten transformar objetos con map y filter sin mutarlos:"
            ],
            [
                "const etiquetasUnicas = [...new Set(['node', 'js', 'node'])]; // ['node', 'js'] const precios = { cursoA: 20, cursoB: 50 }; const conDescuento = Object.fromEntries( Object.entries(precios).map(([k, v]) => [k, v * 0.8]) ); // { cursoA: 16, cursoB: 40 }",
                "const etiquetasUnicas = [...new Set(['node', 'js', 'node'])]; // ['node', 'js'] const precios = { cursoA: 20, cursoB: 50 }; const conDescuento = Object.fromEntries( Object.entries(precios).map(([k, v]) => [k, v * 0.8]) ); // { cursoA: 16, cursoB: 40 } const horas = new Map([['Node', 12], ['JS', 8]]); // Clave y valor. console.log(etiquetasUnicas, conDescuento, horas.get('Node')); // ['node','js'], descuentos, 12 console.log(horas.has('CSS')); // false"
            ],
            [
                "Aplica los operadores y métodos modernos en estos tres escenarios reales de backend:",
                "Resuelve en Node con un archivo por reto. Datos: notas [55,70,85,100], aprobación desde 70; configuración { db: { port: 0 } }. Predice resultados y prueba ausencia de db, puerto null y ningún aprobado."
            ],
            [
                "Selecciona un escenario para observar paso a paso cómo Node.js evalúa arrays, destructuring, operadores seguros y copias superficiales.",
                "Selecciona un escenario ilustrativo para observar arrays, destructuring, operadores seguros y copias superficiales. Las salidas son ejemplos del navegador; copia el código mostrado en un archivo local para ejecutar Node real."
            ]
        ]
    ],
    [
        "04. REPL",
        [
            [
                "# 1. En PowerShell o terminal integrada de VS Code, escribe: node # 2. Aparece el indicador interactivo (>): &gt; 2 + 3 5 &gt; \"Hola desde Node.js\" 'Hola desde Node.js' # 3. Para salir del REPL: &gt; .exit # (También puedes pulsar Ctrl+C dos veces o Ctrl+D)",
                "# 1. En Git Bash (también en VS Code con perfil Bash), escribe: node # 2. Aparece el indicador interactivo (>): &gt; 2 + 3 5 &gt; \"Hola desde Node.js\" 'Hola desde Node.js' # 3. Para salir del REPL: &gt; .exit # (También puedes pulsar Ctrl+C dos veces o Ctrl+D)"
            ],
            [
                "// Errores frecuentes en el REPL: variableQueNoExiste // ReferenceError: la variable no existe (123).toUpperCase() // TypeError: 123 no tiene toUpperCase() Number('no-es-numero') // NaN: conversión numérica inválida // Si ves \"Identifier 'x' has already been declared\", usa .clear o cambia el nombre",
                "// Errores frecuentes en el REPL: variableQueNoExiste // ReferenceError: la variable no existe (123).toUpperCase() // TypeError: 123 no tiene toUpperCase() Number('no-es-numero') // NaN: conversión numérica inválida // Si ves \"Identifier 'x' has already been declared\", cambia el nombre o sal y reinicia node"
            ],
            [
                "Prototipo de Catálogo (catalogo.js)",
                "Prototipo de Catálogo (catalogo.cjs)"
            ],
            [
                "Antes de crear una API REST, probamos la lógica completa (listar, agregar, buscar, inscribir, estadisticas y persistencia JSON) cargando el módulo en el REPL:",
                "Antes de crear una API REST, probamos la lógica completa (listar, agregar, buscar, inscribir, estadisticas y persistencia JSON) cargando el módulo preparado catalogo.cjs de la guía REPL (sección 16) en una carpeta de práctica. CommonJS, JSON y archivos se profundizan en M06, M08 y M10; concéntrate ahora en explorar y verificar resultados. No necesitas SQL ni una base de datos:"
            ],
            [
                "// En sesión REPL dentro de la carpeta del proyecto: const app = require('./catalogo.js') app.listar() // Lista los cursos iniciales app.agregar('Bases de datos SQL', 75000, 20) app.buscar('sql') // Búsqueda sin distinguir mayúsculas app.inscribir(3) // Descuenta 1 cupo (19 disponibles) app.estadisticas() // { cantidad, cuposDisponibles, precioPromedio } await app.guardar() // Persiste en cursos.json con node:fs/promises",
                "// En sesión REPL dentro de la carpeta del proyecto: const app = require('./catalogo.cjs') app.listar() // Lista los cursos iniciales app.agregar('Bases de datos SQL', 75000, 20) app.buscar('sql') // Búsqueda sin distinguir mayúsculas app.inscribir(3) // Descuenta 1 cupo (19 disponibles) app.estadisticas() // { cantidad, cuposDisponibles, precioPromedio } await app.guardar() // Persiste en cursos.json con node:fs/promises"
            ],
            [
                "Selecciona una expresión o comando especial para observar el ciclo Read → Eval → Print → Loop y la variable _.",
                "Selecciona una expresión o comando especial para observar el ciclo Read → Eval → Print → Loop y la variable _. Es una simulación de resultados independientes: no ejecuta Node ni guarda archivos."
            ],
            [
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.65&quot;&gt;&lt;/div&gt; &lt;script&gt; const catalogo = []; function agregarCurso(id, nombre, lecciones) { const curso = { id, nombre, lecciones, completadas: 0 }; catalogo.push(curso); return curso; } function registrarAvance(id, completadas) { const c = catalogo.find(x =&gt; x.id === id); if (!c || completadas &lt; 0 || completadas &gt; c.lecciones) throw new Error(&#x27;Avance inválido&#x27;); c.completadas = completadas; return c; } const calcularProgreso = c =&gt; Math.round((c.completadas / c.lecciones) * 100); agregarCurso(1, &#x27;Node.js&#x27;, 26); agregarCurso(2, &#x27;JavaScript&#x27;, 20); registrarAvance(1, 13); registrarAvance(2, 20); document.getElementById(&#x27;out&#x27;).innerHTML = catalogo.map(c =&gt; `&lt;div&gt;&gt; ${c.nombre}: ${c.completadas}/${c.lecciones} (${calcularProgreso(c)}%)&lt;/div&gt;` ).join(&#x27;&#x27;); &lt;/script&gt;",
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.65&quot;&gt;&lt;/div&gt; &lt;script&gt; const catalogo = []; function agregarCurso(id, nombre, lecciones) { if (!Number.isSafeInteger(id) || id &lt; 1 || catalogo.some(c =&gt; c.id === id) || typeof nombre !== &#x27;string&#x27; || !nombre.trim() || !Number.isSafeInteger(lecciones) || lecciones &lt; 1) throw new Error(&#x27;Curso inválido&#x27;); const curso = { id, nombre: nombre.trim(), lecciones, completadas: 0 }; catalogo.push(curso); return curso; } function registrarAvance(id, completadas) { const c = catalogo.find(x =&gt; x.id === id); if (!c || !Number.isSafeInteger(completadas) || completadas &lt; 0 || completadas &gt; c.lecciones) throw new Error(&#x27;Avance inválido&#x27;); c.completadas = completadas; return c; } const calcularProgreso = c =&gt; Math.round((c.completadas / c.lecciones) * 100); agregarCurso(1, &#x27;Node.js&#x27;, 17); agregarCurso(2, &#x27;JavaScript&#x27;, 60); registrarAvance(1, 8); registrarAvance(2, 60); document.getElementById(&#x27;out&#x27;).innerHTML = catalogo.map(c =&gt; `&lt;div&gt;&gt; ${c.nombre}: ${c.completadas}/${c.lecciones} (${calcularProgreso(c)}%)&lt;/div&gt;` ).join(&#x27;&#x27;); &lt;/script&gt;"
            ]
        ]
    ],
    [
        "08. JSON",
        [
            [
                "JSON.parse(texto, reviver?) transforma texto JSON en valores JS. Como lanza SyntaxError ante texto corrupto, siempre debe ir dentro de try/catch:",
                "JSON.parse(texto, reviver?) transforma texto JSON en valores JS. Ante entradas externas, captura SyntaxError o propaga el fallo al límite que pueda gestionarlo. Después valida la estructura de los datos:"
            ],
            [
                "const raw = '{\"servicio\":\"api\",\"creado\":\"2026-11-23T22:00:00.000Z\"}'; const isoRegex = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$/; try { // reviver transforma fechas ISO en instancias Date reales y bloquea __proto__ const data = JSON.parse(raw, (clave, valor) =&gt; { if (clave === '__proto__') return undefined; return typeof valor === 'string' &amp;&amp; isoRegex.test(valor) ? new Date(valor) : valor; }); console.log(data.creado instanceof Date); // true } catch (err) { console.error('JSON inválido:', err.message); }",
                "const raw = '{\"servicio\":\"api\",\"creado\":\"2026-11-23T22:00:00.000Z\"}'; const isoRegex = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$/; try { // Reviver reconstruye solo el campo pactado; excluir claves no sustituye validar el esquema. const data = JSON.parse(raw, (clave, valor) =&gt; { if (clave === '__proto__' || clave === 'constructor') return undefined; if (clave === 'creado' &amp;&amp; typeof valor === 'string' &amp;&amp; isoRegex.test(valor)) { const fecha = new Date(valor); // Comprueba que la fecha exista sin normalizarla. if (Number.isFinite(fecha.getTime()) &amp;&amp; fecha.toISOString() === valor) return fecha; } return valor; // Otros campos y fechas no canónicas se conservan. }); console.log(data.creado instanceof Date); // true } catch (err) { console.error('JSON inválido:', err.message); }"
            ],
            [
                "const usuario = { id: 1, nombre: 'Ana', passwordHash: 'secreto' }; // 1) Lista blanca (arreglo) + indentación de 2 espacios JSON.stringify(usuario, ['id', 'nombre'], 2); // 2) Filtro con función replacer (omitir retornando undefined) JSON.stringify(usuario, (k, v) =&gt; (k === 'passwordHash' ? undefined : v), 2); // 3) Método .toJSON() propio en objetos o clases const cuenta = { titular: 'Ana', tokenPrivado: 'xyz', toJSON() { return { titular: this.titular }; } }; JSON.stringify(cuenta); // '{\"titular\":\"Ana\"}'",
                "const usuario = { id: 1, nombre: 'Ana', passwordHash: 'secreto' }; // 1) Lista blanca (arreglo) + indentación de 2 espacios console.log(JSON.stringify(usuario, ['id', 'nombre'], 2)); // 2) Filtro con función replacer (omitir retornando undefined) console.log(JSON.stringify(usuario, (k, v) =&gt; (k === 'passwordHash' ? undefined : v), 2)); // 3) Método .toJSON() propio en objetos o clases const cuenta = { titular: 'Ana', tokenPrivado: 'xyz', toJSON() { return { titular: this.titular }; } }; console.log(JSON.stringify(cuenta)); // '{\"titular\":\"Ana\"}'"
            ],
            [
                "// 1) CommonJS: importar JSON directamente y convertir ida/vuelta (curso.json) const curso = require('./curso.json'); // Node.js lo parsea automáticamente const textoJSON = JSON.stringify(curso); // Objeto JS -&gt; string JSON const objetoJS = JSON.parse(textoJSON); // string JSON -&gt; Objeto JS (usar try/catch) // 2) ESM + fs/promises (Node 20.10+ / 22+) import { readFile, writeFile } from 'node:fs/promises'; import pkg from './package.json' with { type: 'json' }; const cfg = JSON.parse(await readFile('./config.json', 'utf8')); await writeFile('./config.json', JSON.stringify(cfg, null, 2) + '\\n', 'utf8');",
                "// 1) Guarda como lector.cjs (CommonJS). const curso = require('./curso.json'); // Node.js lo parsea automáticamente. const textoJSON = JSON.stringify(curso); // Valor JS -&gt; texto JSON. const objetoJS = JSON.parse(textoJSON); // Texto generado aquí -&gt; valor JS. console.log(objetoJS.nombre); // 2) Guarda como lector.mjs (ESM; usa una LTS actual con atributos de importación). import { readFile, writeFile } from 'node:fs/promises'; import pkg from './package.json' with { type: 'json' }; try { const cfg = JSON.parse(await readFile('./config.json', 'utf8')); if (cfg === null || typeof cfg !== 'object' || Array.isArray(cfg) || !Number.isInteger(cfg.puerto)) { throw new TypeError('Puerto inválido'); // Valida el contrato antes de guardar. } await writeFile('./config-formateado.json', JSON.stringify(cfg, null, 2) + '\\n', 'utf8'); console.log(pkg.name, cfg.puerto); } catch (error) { console.error(error.message); // Distingue el fallo observado al leer, analizar o escribir. process.exitCode = 1; }"
            ],
            [
                "Durante años se usó JSON.parse(JSON.stringify(obj)) como truco para clonar objetos, pero destruye Date (pasa a string), Map/Set (pasan a {}) y falla con referencias circulares. En Node.js moderno usa siempre structuredClone():",
                "Durante años se usó JSON.parse(JSON.stringify(obj)) como truco para clonar objetos, pero destruye Date (pasa a string), Map/Set (pasan a {}) y falla con referencias circulares. En Node.js moderno, usa structuredClone() si los valores son compatibles:"
            ],
            [
                "En CommonJS basta con require('./datos.json'). En ES Modules (\"type\": \"module\"), necesitas atributos de importación (Node 20.10+) o usar createRequire / fs/promises para máxima compatibilidad:",
                "En CommonJS basta con require('./datos.json'). En ES Modules (\"type\": \"module\"), usa atributos de importación en una LTS actual compatible, o createRequire / fs/promises según el caso. Guarda el bloque como importar.mjs con el package.json anterior y datos.json con {\"id\":7}. Ejecuta node importar.mjs; espera practica-json 7:"
            ],
            [
                "// Opción 1: Import Attributes (ESM moderno) import pkg from './package.json' with { type: 'json' }; // Opción 2: createRequire (funciona en cualquier versión LTS) import { createRequire } from 'node:module'; const require = createRequire(import.meta.url); const datos = require('./datos.json');",
                "// Opción 1: Import Attributes (ESM moderno) import pkg from './package.json' with { type: 'json' }; // Opción 2: createRequire (disponible en las ramas LTS actuales). import { createRequire } from 'node:module'; const require = createRequire(import.meta.url); const datos = require('./datos.json'); console.log(pkg.name, datos.id);"
            ],
            [
                "Refuerza el manejo de serialización, limpieza de campos y logs estructurados:",
                "Refuerza el manejo de serialización, limpieza de campos y logs estructurados. Resuelve los retos antes de consultar las pistas y el solucionario de la guía JSON (lector de documentación). En el reto 1 espera un id y nombre sin passwordHash; en 2 prueba una fecha UTC válida y una inexistente; en 3 usa dos objetos separados por una línea en blanco y prueba una línea malformada."
            ],
            [
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.7&quot;&gt;&lt;/div&gt; &lt;script&gt; // Prueba JSON.stringify con replacer (oculta secretos) y JSON.parse con reviver (restaura Date) const payload = { id: 42, usuario: &#x27;Lucía&#x27;, passwordHash: &#x27;scrypt$9988&#x27;, creado: new Date(&#x27;2026-11-23T22:00:00.000Z&#x27;) }; const jsonText = JSON.stringify( payload, (clave, valor) =&gt; (clave === &#x27;passwordHash&#x27; ? undefined : valor), 2 ); const isoRe = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$/; const restaurado = JSON.parse(jsonText, (k, v) =&gt; typeof v === &#x27;string&#x27; &amp;&amp; isoRe.test(v) ? new Date(v) : v ); document.getElementById(&#x27;out&#x27;).innerHTML = `&lt;strong&gt;📄 JSON serializado (sin passwordHash):&lt;/strong&gt;&lt;pre&gt;${jsonText}&lt;/pre&gt;` + `&lt;div&gt;✅ restaurado.creado instanceof Date: &lt;strong&gt;${restaurado.creado instanceof Date}&lt;/strong&gt;&lt;/div&gt;`; &lt;/script&gt;",
                "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.7&quot;&gt;&lt;/div&gt; &lt;script&gt; // Prueba JSON.stringify con replacer (oculta secretos) y JSON.parse con reviver (restaura Date) const payload = { id: 42, usuario: &#x27;Lucía&#x27;, passwordHash: &#x27;scrypt$9988&#x27;, creado: new Date(&#x27;2026-11-23T22:00:00.000Z&#x27;) }; const jsonText = JSON.stringify( payload, (clave, valor) =&gt; (clave === &#x27;passwordHash&#x27; ? undefined : valor), 2 ); const isoRe = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}Z$/; const restaurado = JSON.parse(jsonText, (k, v) =&gt; { if (k !== &#x27;creado&#x27; || typeof v !== &#x27;string&#x27; || !isoRe.test(v)) return v; const fecha = new Date(v); return Number.isFinite(fecha.getTime()) &amp;&amp; fecha.toISOString() === v ? fecha : v; }); document.getElementById(&#x27;out&#x27;).innerHTML = `&lt;strong&gt;📄 JSON serializado (sin passwordHash):&lt;/strong&gt;&lt;pre&gt;${jsonText}&lt;/pre&gt;` + `&lt;div&gt;✅ restaurado.creado instanceof Date: &lt;strong&gt;${restaurado.creado instanceof Date}&lt;/strong&gt;&lt;/div&gt;`; &lt;/script&gt;"
            ]
        ]
    ],
    [
        "02. Fundamentos",
        [
            [
                "// Leer argumentos recibidos por línea de comandos: node suma.js 7 5 const [aTexto, bTexto] = process.argv.slice(2); const a = Number(aTexto), b = Number(bTexto); if (!Number.isFinite(a) || !Number.isFinite(b)) { console.error('Uso: node suma.js NUM1 NUM2'); process.exitCode = 1; } else { console.log(`Resultado: ${a + b}`); }",
                "// Leer argumentos recibidos por línea de comandos: node suma.js 7 5 const argumentos = process.argv.slice(2); // Excluye ejecutable y nombre del archivo. const [aTexto, bTexto] = argumentos; // Extrae los dos argumentos de texto. const a = Number(aTexto), b = Number(bTexto); // Convierte explícitamente ambos. const suma = a + b; // Calcula una vez; puede exceder el rango finito. if (argumentos.length !== 2 || !aTexto?.trim() || !bTexto?.trim() || !Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(suma)) { console.error('Uso: node suma.js NUM1 NUM2'); // Explica cómo corregir la entrada. process.exitCode = 1; // Indica error sin terminar abruptamente el proceso. } else { console.log(`Resultado: ${suma}`); // Presenta la suma válida. }"
            ],
            [
                "const nombreCurso = 'Fundamentos de Node.js'; const totalModulos = 26; function presentarCurso(nombre, cantidad) { return `Bienvenido a ${nombre}. El programa tiene ${cantidad} módulos.`; } function saludar(nombre) { return `hola ${nombre}`; } console.log(presentarCurso(nombreCurso, totalModulos)); console.log('Node.js:', process.version); console.log(saludar('Fredy'));",
                "const nombreCurso = 'Fundamentos de Node.js'; const totalModulos = 17; // Cantidad real de módulos Node en esta academia. function presentarCurso(nombre, cantidad) { return `Bienvenido a ${nombre}. El programa tiene ${cantidad} módulos.`; } function saludar(nombre) { return `hola ${nombre}`; } console.log(presentarCurso(nombreCurso, totalModulos)); console.log('Node.js:', process.version); console.log(saludar('Fredy'));"
            ],
            [
                "Ejecuta en terminal con node index.js dentro de NODE/Fundamentos/.",
                "Guarda como index.js en una carpeta de práctica fuera del repositorio y ejecuta allí node index.js."
            ],
            [
                "const http = require('node:http'); const PUERTO = 3000; const servidor = http.createServer((req, res) => { const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`); res.setHeader('Content-Type', 'application/json; charset=utf-8'); if (req.method === 'GET' && url.pathname === '/api/bienvenida') { res.writeHead(200); return res.end(JSON.stringify({ mensaje: 'Bienvenido al curso de Node.js', moduloActual: 'Fundamentos de Node.js' })); } res.writeHead(404); res.end(JSON.stringify({ error: 'Ruta no encontrada' })); }); servidor.listen(PUERTO, () => console.log(`API en http://localhost:${PUERTO}`));",
                "const http = require('node:http'); const PUERTO = 3000; const servidor = http.createServer((req, res) => { const url = new URL(req.url, 'http://127.0.0.1'); // Base fija para interpretar la ruta. res.setHeader('Content-Type', 'application/json; charset=utf-8'); if (req.method === 'GET' && url.pathname === '/api/bienvenida') { res.writeHead(200); return res.end(JSON.stringify({ mensaje: 'Bienvenido al curso de Node.js', moduloActual: 'Fundamentos de Node.js' })); } res.writeHead(404); res.end(JSON.stringify({ error: 'Ruta no encontrada' })); }); servidor.listen(PUERTO, '127.0.0.1', () => console.log(`API en http://127.0.0.1:${PUERTO}`));"
            ],
            [
                "Elige el método, la ruta y los parámetros para ver cómo responde node:http en tiempo real.",
                "Elige método, ruta y parámetros para observar una simulación de HTTP en el navegador; no ejecuta node:http ni el servidor de la guía. Las rutas adicionales ilustran conceptos de M14."
            ]
        ]
    ],
    [
        "07. NPM",
        [
            [
                "Domina el gestor de paquetes de Node.js: comprende el versionado semántico (SemVer), organiza dependencies y devDependencies, garantiza instalaciones reproducibles con package-lock.json + npm ci y automatiza tareas con npx y scripts.",
                "Domina el gestor de paquetes de Node.js: comprende el versionado semántico (SemVer), organiza dependencies y devDependencies, favorece instalaciones reproducibles con package-lock.json + npm ci y automatiza tareas con npx y scripts."
            ],
            [
                "npm administra dependencias externas, versiones y scripts de automatización. Su corazón es package.json:",
                "npm administra dependencias externas, versiones y scripts de automatización. Su corazón es package.json. El manifiesto de ejemplo muestra sintaxis de dependencias externas; no las instales para aprender Node nativo. Express es un framework que se estudia después de HTTP (M14); ESLint una herramienta auxiliar."
            ],
            [
                "# 0) Iniciar proyecto (crea package.json si aún no existe) npm init -y # 1) Instalar dependencia de producción (se guarda en \"dependencies\") npm install express # atajo: npm i express npm i zod cors # instalar varios paquetes en un solo comando # 2) Instalar una versión específica o exacta npm i express@4.21.0 # versión concreta (con ^ por defecto) npm i express@4.21.0 -E # --save-exact: fija \"4.21.0\" sin ^ ni ~ # 3) Instalar dependencia solo de desarrollo (\"devDependencies\") npm i -D eslint prettier # -D equivale a --save-dev # 4) Restaurar todas las dependencias al clonar un repositorio npm install # lee package.json / package-lock.json y crea node_modules/",
                "# 0) Iniciar proyecto (crea package.json si aún no existe) npm init -y # 1) Referencia complementaria: estos paquetes requieren red/caché y no son requisitos # Instalar dependencia de producción (se guarda en \"dependencies\") npm install express # atajo: npm i express npm i zod cors # instalar varios paquetes en un solo comando # 2) Instalar una versión específica o exacta npm i express@4.21.0 # versión concreta (con ^ por defecto) npm i express@4.21.0 -E # --save-exact: fija \"4.21.0\" sin ^ ni ~ # 3) Instalar dependencia solo de desarrollo (\"devDependencies\") npm i -D eslint prettier # -D equivale a --save-dev # 4) Restaurar todas las dependencias al clonar un repositorio npm install # lee package.json / package-lock.json y crea node_modules/"
            ]
        ]
    ],
    [
        "12. EventosStreams",
        [
            [
                "Leer un archivo de 2 GB con fs.readFile() intentaría cargarlo entero en RAM y bloquearía o saturaría el proceso. Los Streams procesan la información por trozos pequeños (chunks, controlados por highWaterMark) manteniendo un consumo de memoria constante.",
                "Leer un archivo de 2 GB con fs.readFile() intentaría cargarlo entero en RAM y podría agotar la memoria. Los Streams procesan fragmentos; highWaterMark es un umbral de contrapresión, no un límite rígido de memoria. No acumules todos los fragmentos."
            ],
            [
                "const lectura = fs.createReadStream('entrada.txt', { encoding: 'utf8', highWaterMark: 1024 }); lectura.on('data', (chunk) => console.log('Chunk:', chunk.length)); lectura.on('end', () => console.log('Lectura completada'));",
                "const lectura = fs.createReadStream('entrada.txt', { encoding: 'utf8', highWaterMark: 1024 }); lectura.on('data', (chunk) => console.log('Chunk:', chunk.length)); lectura.on('end', () => console.log('Lectura completada')); lectura.on('error', err => console.error('Error:', err.message));"
            ],
            [
                "Si un origen lee muy rápido (ej. disco SSD o red) y el destino escribe lento, la memoria se llena: a eso se le llama backpressure. En lugar del antiguo .pipe(), usa siempre pipeline() de node:stream/promises para encadenar streams de forma segura.",
                "Si el destino no puede consumir al ritmo del origen aparece backpressure. Tanto .pipe() como pipeline() regulan el flujo; pipeline() además coordina errores y cierres de la cadena."
            ]
        ]
    ],
    [
        "13. CryptoSeguridad",
        [
            [
                "import { randomUUID, randomBytes } from 'node:crypto'; const idPedido = randomUUID(); const tokenSesion = randomBytes(32).toString('hex'); // 64 caracteres hex console.log({ idPedido, tokenSesion });",
                "import { randomUUID, randomBytes } from 'node:crypto'; const idPedido = randomUUID(); const tokenSesion = randomBytes(32).toString('hex'); // 64 caracteres hex console.log({ idPedido, longitudToken: tokenSesion.length }); // No se registra el token secreto."
            ],
            [
                "Un hash como SHA-256 siempre produce la misma huella para un texto y solo sirve para verificar que un archivo no cambió. Para autenticar mensajes o webhooks necesitas HMAC (hash + clave secreta compartida).",
                "Un hash como SHA-256 siempre produce la misma huella para un texto y permite comprobar integridad frente a una huella obtenida por un canal confiable; no demuestra por sí solo el origen. Para autenticar mensajes o webhooks necesitas HMAC (hash + clave secreta compartida)."
            ],
            [
                "A diferencia de SHA-256 (diseñado para ser rapidísimo), las contraseñas requieren funciones lentas y costosas en memoria/CPU como scrypt combinadas con una sal aleatoria única por usuario, evitando ataques de fuerza bruta y tablas arcoíris.",
                "A diferencia de SHA-256 (diseñado para ser rapidísimo), las contraseñas requieren funciones lentas y costosas en memoria/CPU como scrypt combinadas con una sal aleatoria única por usuario, dificultando ataques de fuerza bruta y tablas arcoíris. El ejemplo síncrono es para una práctica de terminal: en un servidor usa la variante asíncrona (M16) para no bloquear el Event Loop al derivar claves."
            ],
            [
                "El operador === se detiene en el primer byte distinto, lo que permite filtrar secretos midiendo tiempos. Usa timingSafeEqual() con dos Buffer de igual longitud:",
                "La comparación ordinaria === no garantiza tiempo constante. Usa timingSafeEqual() con dos Buffer de igual longitud; eso no garantiza que el flujo completo sea resistente a canales laterales. Valida primero el formato:"
            ],
            [
                "import { scryptSync, timingSafeEqual } from 'node:crypto'; function verificarPassword(password, guardado) { const [sal, hashHex] = guardado.split(':'); const hashOriginal = Buffer.from(hashHex, 'hex'); const hashIntento = scryptSync(password, sal, 64); if (hashOriginal.length !== hashIntento.length) return false; return timingSafeEqual(hashOriginal, hashIntento); }",
                "import { scryptSync, timingSafeEqual } from 'node:crypto'; function verificarPassword(password, guardado) { // El registro se valida antes de convertirlo: Buffer puede truncar hexadecimal inválido. if (typeof password !== 'string' || typeof guardado !== 'string') return false; const partes = guardado.split(':'); // Formato sal:derivado generado en el ejemplo anterior. if (partes.length !== 2) return false; // Rechaza datos incompletos o separadores adicionales. const [sal, hashHex] = partes; if (!/^[a-f0-9]{32}$/i.test(sal) || !/^[a-f0-9]{128}$/i.test(hashHex)) return false; const hashOriginal = Buffer.from(hashHex, 'hex'); // Exactamente 64 bytes. const hashIntento = scryptSync(password, sal, 64); // Misma sal y longitud que al crear el registro. return timingSafeEqual(hashOriginal, hashIntento); // Solo se comparan buffers de igual tamaño. }"
            ],
            [
                "Servicios como Stripe o GitHub firman sus peticiones con HMAC-SHA256. Tu servidor recalcula la firma sobre el cuerpo crudo (raw body) usando el secreto compartido y la compara en tiempo constante:",
                "Ejemplo local con HMAC-SHA256 de 64 caracteres hexadecimales sin prefijos. El servidor recalcula el MAC sobre el cuerpo crudo (raw body) con el secreto compartido. Cada proveedor define su propio encabezado, formato, bytes firmados y controles de repetición: este ejemplo no implementa esas integraciones."
            ],
            [
                "import { createHmac, timingSafeEqual } from 'node:crypto'; function firmaValida(rawBody, firmaRecibidaHex, secreto) { const esperada = createHmac('sha256', secreto).update(rawBody).digest(); const recibida = Buffer.from(firmaRecibidaHex, 'hex'); return esperada.length === recibida.length && timingSafeEqual(esperada, recibida); }",
                "import { createHmac, timingSafeEqual } from 'node:crypto'; function firmaValida(rawBody, firmaRecibidaHex, secreto) { // SHA-256 produce 32 bytes: exige primero una representación hexadecimal completa. if (typeof firmaRecibidaHex !== 'string' || !/^[a-f0-9]{64}$/i.test(firmaRecibidaHex)) return false; const esperada = createHmac('sha256', secreto).update(rawBody).digest(); // Bytes crudos recibidos. const recibida = Buffer.from(firmaRecibidaHex, 'hex'); // 32 bytes tras validar. return timingSafeEqual(esperada, recibida); // Compara los dos MAC, no cadenas. }"
            ]
        ]
    ],
    [
        "14. HttpApi",
        [
            [
                "Todo framework como Express o Fastify se apoya sobre node:http. En cada petición recibes req (un Readable Stream con método, URL y cabeceras) y res (un Writable Stream para responder):",
                "Express y otros frameworks web utilizan las APIs HTTP de Node.js; no son el runtime ni se necesitan para esta práctica. En cada petición recibes req (un Readable Stream con método, URL y cabeceras) y res (un Writable Stream para responder):"
            ],
            [
                "import http from 'node:http'; const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ metodo: req.method, url: req.url })); }); server.listen(3000, () => console.log('API lista en :3000'));",
                "import http from 'node:http'; const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify({ metodo: req.method, url: req.url })); }); server.listen(3000, '127.0.0.1', () => console.log('API lista en :3000'));"
            ],
            [
                "const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`); const { pathname, searchParams } = url; // Ej: GET /api/cursos?nivel=node&amp;limite=5 const nivel = searchParams.get('nivel'); // \"node\" const limite = Number(searchParams.get('limite')) || 10;",
                "const url = new URL(req.url || '/', 'http://localhost'); // Base fija, no hace red. const { pathname, searchParams } = url; // Ej: GET /api/cursos?nivel=node&amp;limite=5 const nivel = searchParams.get('nivel'); // \"node\" const valor = searchParams.get('limite'); const limite = valor === null ? 10 : Number(valor); // Validar entero/rango antes de usar."
            ],
            [
                "function leerBodyJson(req, maxBytes = 1e6) { return new Promise((resolve, reject) => { let raw = ''; req.on('data', (chunk) => { raw += chunk; if (raw.length > maxBytes) { req.destroy(); reject(new Error('Payload > 1MB')); } }); req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('JSON inválido')); } }); }); }",
                "function leerBodyJson(req, maxBytes = 1e6) { return new Promise((resolve, reject) =&gt; { const chunks = []; // Acumula buffers, no cadenas separadas. let bytes = 0; let excedido = false; req.on('data', (chunk) =&gt; { if (excedido) return; bytes += chunk.length; // Cuenta bytes de Buffer; no unidades UTF-16. if (bytes &gt; maxBytes) { excedido = true; req.destroy(); // Cierra la entrada: puede no llegar una respuesta HTTP. reject(new Error('Payload demasiado grande')); return; } chunks.push(chunk); }); req.on('end', () =&gt; { if (excedido) return; try { const raw = Buffer.concat(chunks).toString('utf8'); // Decodifica tras juntar bytes. resolve(raw ? JSON.parse(raw) : {}); } catch { reject(new Error('JSON inválido en el body')); } }); req.on('error', reject); // Propaga errores de lectura. }); }"
            ],
            [
                "Si tu frontend corre en otro puerto (ej. :5500) y llama a tu API Node.js (:3000), el navegador exige cabeceras Access-Control-Allow-* y envía antes una petición de permiso OPTIONS:",
                "Si tu frontend corre en otro puerto (ej. :5500) y llama a tu API Node.js (:3000), el navegador exige cabeceras Access-Control-Allow-*; algunas peticiones requieren antes un preflight OPTIONS. Las cabeceras pertinentes también van en la respuesta real:"
            ]
        ]
    ]
].map(([name, pairs]) => [name, new Map(pairs)]));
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
    ["09. Asincronia", ["fa23af7ef93e61724b43814a821652aae25e4e8441e7e13e75147517bdc5fa05", "605fd82ff01981d831aa8ff865197c6aae31672b89ceef726d0ed3d587d6e51c"]],
    ["03. Instalacion", ["bccb9498b6da0dedeeac5c7a1d361e9e6424570e9af02f049051af458f152d81", "416a36aaea5d0422c649bacf2360eb1221def27baca3db5ab9d2fb7c3bc2da2c"]],
    ["01. Introduccion", ["330864e4091e22fbb6258a38e6799447522221d48f2ceaba0a27d37cb144216f", "464238ba13e3ec0c003fbeb6770501e79e10ec9f473be6886615e335169f825f"]],
    ["05. JavaScriptModerno", ["8a730a3bcaca24289682a40aeee0adce0ae02c5bd55375a5a9624a864489f2cd", "8a7cbedde1135ccae7066384c1cc95b2358f08c7faa8430f89990a87f2dab0ec"]],
    ["04. REPL", ["f2df25be466f1999aca176318616981df0e0a1968ff2e9d5d0d46c6b7b19323d", "88544fb01891afc9d39d26db7e28f53c9e4a1fdfe78ae8e7ecb78fb9c6059900"]],
    ["08. JSON", ["86f726bbb6c5da4ccc85103c9f6993fa95a3794f158781b71305b041ddc8e673", "79f74b09b47075f2451deb0dc34eada17f88c2dddb1de15d78ee28ec5c0954c0"]],
    ["02. Fundamentos",["7d713c1107f42cd93a925cad1f445cc2e728b10093f311adbea418f73281618b","12b7474898c0901314656b578eeb0a6e9498fff5f04d3469d13775d28442624f"]],
    ["07. NPM",["7d356235cf38b3c3bc4beeade2e634561c1c5f9d8922fe34214883f54452ba62","3d7cbf0b7a6e0f3a7f14f83466ba1d20e8000ac0f731f0a6ad797ab45b87b4a8"]],
    // Huellas SHA-256 de la IIFE histórica y del reemplazo exacto: no se exceptúa el módulo completo.
    ['06. Modulos', ['78bfac363bf6fe1f21eabb4f97809012e393b802d837bf823a8fcfae765b464c', 'e8de7fcc0bb17390f8b696031e3d18e6349219292494311de32ca52b9f122947']],
    ['10. ArchivosNativos', ['7fc905c8d0bbef22ddc260c67275adf91cc5f22e5aeb7a2510660d905e34416d', 'a49fdae02a717a7e13551afa10fa86cd46e1393cda9dc3ce297ed7eb10aee5ca']],
    ['11. Process', ['c460f9fb94743b95ffcdeb21588ad5e4d4ec6bd53c9973600e0224c040d0e4b1', '02376057b7a58606aa5ec5ff23519a1c4e55a33e5f18430e4c50ead6897f2bb9']],
    ["12. EventosStreams",["b9380edca438e0ad05329be11ad0c62829aeb82d6875a31b0b8e3fd778cd5fdf","9b25bd3035bc10b9e3a826f0133bf168f25e3d798fce1716f6b7f437304b36da"]],
    ['15. Testing', ['4b898b85ed87c68d63d421785d45f6b3991a731567a573216a587d1ac5529782', '4bd60f6f7ad45a01ca2afd63166734cf5ed81d3b341a02419b746ae42638abf5']]
]);
// Correcciones concretas del módulo 15; los restantes bloques históricos no se exceptúan.
const testingBlocks = new Map([
    [
        "import test from 'node:test'; import assert from 'node:assert/strict'; test('calcula el total con IVA incluido', () => { const total = 100 * 1.19; assert.equal(total, 119); }); // En consola: node --test | Modo continuo: node --test --watch",
        "// Propósito: verificar una suma con IVA de ejemplo usando solo Node. import test from 'node:test'; // Registra una prueba. import assert from 'node:assert/strict'; // Compara valores sin coerción. test('calcula el total con IVA incluido', () =&gt; { const total = 100 * 1.19; // Act: calcula el importe de ejemplo. assert.equal(total, 119); // Assert: exige exactamente 119. }); // En consola: node --test | Modo continuo: node --test --watch"
    ],
    [
        "// 1) Síncrono: pasa una función envolvente () => ... assert.throws(() => validarEdad(-5), RangeError); // 2) Asíncrono: espera la promesa con await await assert.rejects( () => crearTarea(' '), (err) => err.code === 'validation' );",
        "// Propósito: comprobar errores síncronos y rechazos de promesas. import test from 'node:test'; import assert from 'node:assert/strict'; function validarEdad(edad) { if (edad &lt; 0) throw new RangeError('Edad negativa'); // Regla síncrona. return edad; // Devuelve el dato válido. } async function crearTarea(titulo) { if (!titulo.trim()) throw Object.assign(new TypeError('Título obligatorio'), { code: 'validation' }); return { titulo }; // Una función async devuelve una promesa. } test('rechaza una edad negativa', () =&gt; { assert.throws(() =&gt; validarEdad(-5), RangeError); // Entrega una función, no su resultado. assert.equal(validarEdad(0), 0); // El límite sí es válido. }); test('rechaza título vacío', async () =&gt; { await assert.rejects(() =&gt; crearTarea(' '), { name: 'TypeError', code: 'validation' }); assert.deepEqual(await crearTarea('Estudiar'), { titulo: 'Estudiar' }); });"
    ],
    [
        "import { describe, it, beforeEach } from 'node:test'; import assert from 'node:assert/strict'; describe('Repositorio en memoria', () => { let db; beforeEach(() => { db = []; }); it('inicia vacío y agrega 1 elemento', () => { db.push({ id: 1 }); assert.equal(db.length, 1); }); });",
        "// Propósito: comprobar el estado inicial de un repositorio simulado. import { describe, it, beforeEach } from 'node:test'; // Suite, caso y preparación. import assert from 'node:assert/strict'; describe('Repositorio en memoria', () =&gt; { let db; // Cada caso recibe un arreglo nuevo. beforeEach(() =&gt; { db = []; }); // Arrange: reinicia el estado. it('inicia vacío y agrega 1 elemento', () =&gt; { db.push({ id: 1 }); // Act: agrega un registro. assert.equal(db.length, 1); // Assert: verifica efecto. }); it('no conserva el registro del caso anterior', () =&gt; { assert.deepEqual(db, []); // Detecta estado compartido accidental. }); });"
    ],
    [
        "test('escribe sin tocar data/ real', async (t) => { const dir = await mkdtemp(path.join(os.tmpdir(), 'app-test-')); t.after(() => rm(dir, { recursive: true, force: true })); const ruta = path.join(dir, 'tareas.json'); await writeFile(ruta, '[]', 'utf8'); assert.equal(await readFile(ruta, 'utf8'), '[]'); });",
        "// Propósito: comprobar persistencia JSON en un directorio exclusivo. import test from 'node:test'; import assert from 'node:assert/strict'; import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises'; import os from 'node:os'; import path from 'node:path'; test('escribe sin tocar data/ real', async (t) =&gt; { const dir = await mkdtemp(path.join(os.tmpdir(), 'app-test-')); // Crea una carpeta única. t.after(() =&gt; rm(dir, { recursive: true, force: true })); // Devuelve la promesa de limpieza. const ruta = path.join(dir, 'tareas.json'); // Archivo dentro del temporal propio. await writeFile(ruta, '[]', 'utf8'); // Escribe datos de prueba. assert.equal(await readFile(ruta, 'utf8'), '[]'); // Lee y contrasta el contenido. });"
    ],
    [
        "test('envía bienvenida 1 vez', (t) => { const enviarEmail = t.mock.fn((to) => `OK:${to}`); registrarUsuario('ana@dev.io', enviarEmail); assert.equal(enviarEmail.mock.callCount(), 1); assert.deepEqual(enviarEmail.mock.calls[0].arguments, ['ana@dev.io']); });",
        "// Propósito: comprobar el contrato con una dependencia inyectada, sin enviar correo. import test from 'node:test'; import assert from 'node:assert/strict'; function registrarUsuario(email, notificar) { notificar(email); // El servicio llega como argumento, no se crea aquí. return { email }; // Resultado observable del registro. } test('envía bienvenida 1 vez', (t) =&gt; { const enviarEmail = t.mock.fn((to) =&gt; `OK:${to}`); // Sustituto que registra las llamadas. const usuario = registrarUsuario('ana@dev.io', enviarEmail); assert.deepEqual(usuario, { email: 'ana@dev.io' }); assert.equal(enviarEmail.mock.callCount(), 1); // Detecta una notificación duplicada. assert.deepEqual(enviarEmail.mock.calls[0].arguments, ['ana@dev.io']); // Destino exacto. });"
    ],
    [
        "test('expira el token tras 60s al instante', (t) => { t.mock.timers.enable({ apis: ['setTimeout'] }); let expirado = false; setTimeout(() => { expirado = true; }, 60_000); t.mock.timers.tick(60_000); // Avanza 60s virtuales en 0 ms assert.equal(expirado, true); });",
        "// Propósito: verificar el instante de expiración sin esperar un minuto real. import test from 'node:test'; import assert from 'node:assert/strict'; test('expira el token tras 60s al instante', (t) =&gt; { t.mock.timers.enable({ apis: ['setTimeout'] }); // Solo simula este temporizador. let expirado = false; // Estado antes del vencimiento. setTimeout(() =&gt; { expirado = true; }, 60_000); // Programa la transición. t.mock.timers.tick(59_999); // Avanza hasta justo antes del límite. assert.equal(expirado, false); // Todavía no debe cambiar. t.mock.timers.tick(1); // Alcanza 60 segundos virtuales; no mide latencia real. assert.equal(expirado, true); // Verifica la transición. });"
    ],
    [
        "Node.js incluye su propio corredor de pruebas nativo. Ejecuta archivos *.test.js en paralelo, soporta ES Modules y async/await sin configurar Babel ni instalar cientos de paquetes:",
        "Node.js incluye su propio corredor de pruebas nativo. Puede ejecutar archivos de pruebas en procesos separados con concurrencia configurable; no implica que todos los casos de un archivo se ejecuten a la vez. Admite ES Modules y async/await sin dependencias. Usaremos .test.mjs para identificar módulos ES sin un package.json."
    ],
    [
        "Nunca ensucies tus archivos reales en data/ al correr tests. Crea una carpeta temporal única en os.tmpdir() y bórrala automáticamente al terminar la prueba con t.after():",
        "No escribas sobre tus archivos reales en data/ al correr tests. Crea una carpeta temporal única en os.tmpdir() y registra su limpieza con t.after(); se ejecuta al terminar la prueba, incluso si falla, pero no garantiza limpieza si se interrumpe el proceso forzosamente:"
    ],
    [
        "Toda prueba clara sigue tres pasos: Arrange (preparar datos), Act (ejecutar) y Assert (comprobar). Además, Node.js mide qué porcentaje de tu código cubren los tests:",
        "Toda prueba clara sigue tres pasos: Arrange (preparar datos), Act (ejecutar) y Assert (comprobar). Además, Node.js puede reportar cobertura de líneas, ramas y funciones. Una línea ejecutada no implica una aserción útil ni dominio del contenido; los archivos de pruebas se excluyen normalmente del informe. El indicador de cobertura es experimental en Node 24:"
    ],
    [
        "Si una función expira un token tras 60 segundos, no quieres que tu test tarde 60 segundos reales. Con t.mock.timers adelantas el reloj virtual al instante:",
        "Si una función expira un token tras 60 segundos, no necesitas esperar 60 segundos reales. Con t.mock.timers adelantas los temporizadores virtuales. No sustituyas el global por una importación desestructurada de setTimeout de node:timers, que esta API no simula correctamente:"
    ],
    [
        "Practica pruebas unitarias y de integración sin dependencias externas:",
        "Practica pruebas unitarias y de integración sin dependencias externas. Una prueba unitaria comprueba una regla aislada; una de integración prueba la cooperación de componentes reales, por ejemplo HTTP y JSON. Para el tercer reto consulta la práctica local de la diapositiva 15:"
    ],
    [
        "Compara qué aserción elegir para valores simples, objetos, errores síncronos, promesas y mocks.",
        "Simulación del navegador: no ejecuta node:test. Compara aserciones, errores y mocks; copia el escenario mostrado como escenario.test.mjs y ejecuta node --test escenario.test.mjs en Git Bash."
    ],
    [
        "&lt;div id=&quot;out&quot; style=&quot;font-family:monospace;padding:14px;line-height:1.7&quot;&gt;&lt;/div&gt; &lt;script&gt; // Mini corredor estilo node:test + assert/strict en el navegador const results = []; function test(nombre, fn) { try { fn(); results.push(`✔ ${nombre}`); } catch (e) { results.push(`✖ ${nombre} -> ${e.message}`); } } const equal = (a, b) =&gt; { if (!Object.is(a, b)) throw new Error(`${a} !== ${b}`); }; const sumar = (a, b) =&gt; a + b; test(&#x27;sumar(2, 3) === 5&#x27;, () =&gt; equal(sumar(2, 3), 5)); test(&#x27;detecta fallo intencional&#x27;, () =&gt; equal(sumar(2, 2), 5)); document.getElementById(&#x27;out&#x27;).innerHTML = results.map(r =&gt; `&lt;div&gt;${r}&lt;/div&gt;`).join(&#x27;&#x27;); &lt;/script&gt;",
        "&lt;div id=&quot;out&quot;&gt;&lt;/div&gt; &lt;script&gt; // Mini corredor síncrono para visualizar AAA; no importa APIs de Node. const results = []; // Acumula el resultado observable de cada caso. function test(nombre, fn) { try { fn(); results.push(`✔ ${nombre}`); } // Ejecuta y registra el éxito. catch (e) { results.push(`✖ ${nombre} -&gt; ${e.message}`); } // Registra el fallo. } const equal = (a, b) =&gt; { if (!Object.is(a, b)) throw new Error(`${a} !== ${b}`); }; const sumar = (a, b) =&gt; a + b; // Regla que se prueba. test(&#x27;sumar(2, 3) === 5&#x27;, () =&gt; equal(sumar(2, 3), 5)); test(&#x27;detecta fallo intencional&#x27;, () =&gt; equal(sumar(2, 2), 5)); const out = document.getElementById(&#x27;out&#x27;); // Destino visible de los resultados. for (const result of results) { const line = document.createElement(&#x27;p&#x27;); // Cada caso ocupa su propio párrafo. line.textContent = result; // Inserta datos como texto, no markup. out.append(line); } &lt;/script&gt;"
    ]
]);

// Equivalencias específicas M16: reproducibilidad, identidad y precisión de seguridad.
const authBlocks = new Map([
    [
        "Inspecciona un JWT y valida rutas protegidas.",
        "Inspecciona un JWT ficticio y prueba rutas protegidas con HTTP nativo."
    ],
    [
        "import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'; import { promisify } from 'node:util'; const scryptAsync = promisify(scrypt); const salt = randomBytes(16).toString('hex'); const hash = (await scryptAsync(password, salt, 64)).toString('hex'); // Guarda `${salt}:${hash}` en la base de datos",
        "import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto'; import { promisify } from 'node:util'; const scryptAsync = promisify(scrypt); // Permite esperar la derivación sin bloquear el hilo JS. // Límite de entrada del laboratorio, no una política universal de contraseñas. const entradaValida = p =&gt; typeof p === 'string' &amp;&amp; p.length &gt; 0 &amp;&amp; Buffer.byteLength(p) &lt;= 1024; export async function hashPassword(password) { if (!entradaValida(password)) throw new TypeError('Contraseña de práctica inválida'); const salt = randomBytes(16).toString('hex'); // Sal aleatoria; no es secreta. const derived = await scryptAsync(password, salt, 64); // Usa la sal hex como texto. return `${salt}:${derived.toString('hex')}`; // Formato de este ejemplo, no imprimir. } export async function verifyPassword(password, storedHash) { if (!entradaValida(password) || typeof storedHash !== 'string') return false; const parts = storedHash.split(':'); // Valida formato antes de derivar. if (parts.length !== 2) return false; const [salt, keyHex] = parts; if (!/^[a-f0-9]{32}$/i.test(salt) || !/^[a-f0-9]{128}$/i.test(keyHex)) return false; const keyBuf = Buffer.from(keyHex, 'hex'); // 64 bytes. const derived = await scryptAsync(password, salt, 64); // Misma sal y longitud. return timingSafeEqual(keyBuf, derived); // Compara buffers del mismo tamaño. } // Comprobación local, no imprime datos sensibles. const guardado = await hashPassword('secreto-ficticio'); console.log(await verifyPassword('secreto-ficticio', guardado)); console.log(await verifyPassword('otra', guardado));"
    ],
    [
        "Un JWT tiene 3 partes en Base64URL separadas por puntos. ¡Ojo! El Payload NO está cifrado, cualquiera puede decodificarlo: solo la firma garantiza que no fue alterado.",
        "Un JWT firmado en formato JWS compacto tiene 3 partes separadas por puntos. El payload no está cifrado: puede leerse. La firma debe verificarse con la clave y algoritmo esperados; los claims y permisos se validan aparte."
    ],
    [
        "import { createHmac } from 'node:crypto'; const firma = createHmac('sha256', process.env.JWT_SECRET) .update(`${header}.${payload}`) .digest('base64url');",
        "// Demostración de un único contrato JWS HS256; no es un verificador JWT general. import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'; import test from 'node:test'; import assert from 'node:assert/strict'; const secret = randomBytes(32); // Clave efímera de esta ejecución, nunca se imprime. const b64 = dato =&gt; Buffer.from(JSON.stringify(dato)).toString('base64url'); const header = b64({ alg: 'HS256', typ: 'JWT' }); // Encabezado fijo del laboratorio. const firma = dato =&gt; createHmac('sha256', secret).update(dato).digest(); const emitir = claims =&gt; { const dato = header + '.' + b64(claims); return dato + '.' + firma(dato).toString('base64url'); }; function verificar(token, ahora) { // Rechaza entradas grandes, formas no canónicas y algoritmos ajenos al contrato. if (typeof token !== 'string' || token.length &gt; 2048 || !Number.isSafeInteger(ahora)) return null; const partes = token.split('.'); if (partes.length !== 3 || partes[0] !== header) return null; if (!partes.every(p =&gt; /^[A-Za-z0-9_-]+$/.test(p) &amp;&amp; Buffer.from(p, 'base64url').toString('base64url') === p)) return null; const recibida = Buffer.from(partes[2], 'base64url'); const esperada = firma(partes[0] + '.' + partes[1]); if (recibida.length !== esperada.length || !timingSafeEqual(recibida, esperada)) return null; try { const c = JSON.parse(Buffer.from(partes[1], 'base64url').toString('utf8')); if (!c || c.iss !== 'aula' || c.aud !== 'tareas' || typeof c.sub !== 'string' || !c.sub || !Number.isSafeInteger(c.iat) || !Number.isSafeInteger(c.exp) || c.iat &gt; ahora || c.exp &lt;= ahora || c.exp - c.iat &gt; 600) return null; return c.sub; // Identidad comprobada; aún falta autorizar el recurso. } catch { return null; // JSON inválido: no se concede identidad. } } const claims = { iss: 'aula', aud: 'tareas', sub: 'ana', iat: 100, exp: 160 }; test('firma y claims válidos', () =&gt; assert.equal(verificar(emitir(claims), 101), 'ana')); test('firma alterada', () =&gt; { const [h, p, s] = emitir(claims).split('.'); const alterada = (s[0] === 'A' ? 'B' : 'A') + s.slice(1); assert.equal(verificar([h, p, alterada].join('.'), 101), null); }); test('expiración exacta, futura emisión y ausencia de exp', () =&gt; { assert.equal(verificar(emitir(claims), 160), null); assert.equal(verificar(emitir({ ...claims, iat: 102 }), 101), null); assert.equal(verificar(emitir({ ...claims, exp: undefined }), 101), null); }); test('contexto distinto y vigencia excesiva', () =&gt; { for (const cambio of [{ iss: 'otro' }, { aud: 'otra' }, { sub: '' }, { exp: 701 }]) { assert.equal(verificar(emitir({ ...claims, ...cambio }), 101), null); } }); test('formato y algoritmo no admitidos', () =&gt; { const [, p, s] = emitir(claims).split('.'); for (const token of [null, 'a.b', header + '.' + p + '.AA', b64({ alg: 'none', typ: 'JWT' }) + '.' + p + '.' + s]) { assert.equal(verificar(token, 101), null); } });"
    ],
    [
        "Compara siempre la firma usando timingSafeEqual() y valida que exp no haya expirado.",
        "Verifica algoritmo, firma con timingSafeEqual() sobre buffers del mismo tamaño, emisor, audiencia, identidad y vigencia. En producción usa una biblioteca mantenida; nunca confíes solo en decodificar."
    ],
    [
        "function requerirAuth(req, res, next) { const auth = req.headers.authorization || ''; if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Token faltante' }); const token = auth.slice(7); req.user = verificarToken(token); // lanza error si es inválido o expiró next(); }",
        "function estado(sesion, tarea, ahora) { // Rechaza también expiración ausente, no numérica o identidad vacía. if (!sesion || typeof sesion.usuario !== 'string' || !sesion.usuario || !Number.isSafeInteger(sesion.expira) || !Number.isSafeInteger(ahora) || sesion.expira &lt;= ahora) return 401; if (sesion.usuario !== tarea.propietario) return 403; // Identidad válida sin propiedad. return 200; // Identidad vigente y propietaria. } const tarea = { propietario: 'ana' }; console.log(estado(null, tarea, 100)); console.log(estado({ usuario: 'luis', expira: 101 }, tarea, 100)); console.log(estado({ usuario: 'ana', expira: 101 }, tarea, 100)); console.log(estado({ usuario: 'ana' }, tarea, 100));"
    ],
    [
        "Secure: solo se envía por HTTPS.",
        "Secure: restringe el envío a HTTPS, con excepciones locales del navegador."
    ],
    [
        "SameSite=Lax o Strict: protege contra ataques CSRF desde otros sitios.",
        "SameSite=Lax o Strict: reduce solicitudes entre sitios y el riesgo CSRF; no sustituye controles de cambio de estado."
    ],
    [
        "&lt;div id='out' style='font-family:monospace;padding:14px;line-height:1.6'&gt;&lt;/div&gt; &lt;script&gt; // Decodifica la parte Payload de un JWT de ejemplo (Base64URL) const payloadObj = { sub: 'usr_101', rol: 'estudiante', exp: 1893456000 }; const b64url = btoa(JSON.stringify(payloadObj)).replace(/=/g, '').replace(/\\+/g, '-').replace(/\\//g, '_'); const fakeJwt = `eyJhbGciOiJIUzI1NiJ9.${b64url}.firma_hmac`; const decoded = JSON.parse(atob(fakeJwt.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); document.getElementById('out').innerHTML = '&lt;b&gt;JWT:&lt;/b&gt; ' + fakeJwt + '&lt;br&gt;&lt;b&gt;Payload legible:&lt;/b&gt; ' + JSON.stringify(decoded); &lt;/script&gt;",
        "&lt;div id=&quot;out&quot;&gt;&lt;/div&gt; &lt;script&gt; // Solo inspección de un JWS ficticio, sin firma válida ni autenticación. const payloadObj = { sub: &#x27;usr_101&#x27;, rol: &#x27;estudiante&#x27;, nombre: &#x27;Ana Gómez&#x27;, exp: 1893456000 }; const bytes = new TextEncoder().encode(JSON.stringify(payloadObj)); // JSON UTF-8. const b64url = btoa(Array.from(bytes, b =&gt; String.fromCharCode(b)).join(&#x27;&#x27;)) .replace(/=/g, &#x27;&#x27;).replace(/\\+/g, &#x27;-&#x27;).replace(/\\//g, &#x27;_&#x27;); const fakeJwt = `eyJhbGciOiJIUzI1NiJ9.${b64url}.firma_ficticia`; const parte = fakeJwt.split(&#x27;.&#x27;)[1].replace(/-/g, &#x27;+&#x27;).replace(/_/g, &#x27;/&#x27;); const binario = atob(parte.padEnd(Math.ceil(parte.length / 4) * 4, &#x27;=&#x27;)); const decoded = JSON.parse(new TextDecoder(&#x27;utf-8&#x27;, { fatal: true }) .decode(Uint8Array.from(binario, c =&gt; c.charCodeAt(0)))); const out = document.getElementById(&#x27;out&#x27;); out.textContent = &#x27;Payload legible (NO verificado): &#x27; + JSON.stringify(decoded); &lt;/script&gt;"
    ]
]);

// Equivalencias específicas M17: configuración nativa, contrato HTTP y cierre reproducibles.
const deployBlocks = new Map([
    [
        "Empaqueta tu app con node:22-alpine y npm ci --omit=dev.",
        "Práctica complementaria: empaqueta con node:24-alpine y npm ci --omit=dev tras validar el proyecto."
    ],
    [
        "Guarda claves API, DATABASE_URL y JWT_SECRET en variables de entorno. Añade .env a .gitignore y comparte solo un archivo plantilla .env.example:",
        "Si tu aplicación utiliza claves API, DATABASE_URL o JWT_SECRET, custódialos fuera de Git; solo comparte .env.example sin valores reales. El laboratorio nativo usa PORT, HOST y NODE_ENV, sin bases de datos ni JWT."
    ],
    [
        "// En local con Node 20.6+: // node --env-file=.env src/index.js const PORT = Number(process.env.PORT ?? 3000); const HOST = process.env.HOST ?? '0.0.0.0';",
        "// Contrato local de este laboratorio: no presupone bases de datos ni JWT. function validarConfig(env) { const texto = env.PORT ?? '3000'; // Conserva texto para evitar coerciones como Number(''). if (typeof texto !== 'string' || !/^[0-9]+$/.test(texto)) { return { ok: false, error: 'PORT debe contener dígitos' }; // No imprime entradas ni secretos. } const puerto = Number(texto); // Convierte solo después de validar el formato decimal. if (!Number.isSafeInteger(puerto) || puerto &gt; 65535) { return { ok: false, error: 'PORT fuera de rango (0–65535)' }; // 0 delega puerto al sistema. } const host = env.HOST ?? '127.0.0.1'; // En local no escucha todas las interfaces por defecto. if (!['127.0.0.1', '0.0.0.0'].includes(host)) { return { ok: false, error: 'HOST fuera del contrato local' }; // No acepta un host vacío. } const entorno = env.NODE_ENV ?? 'development'; // Variable convencional, no modo automático de Node. if (!['development', 'test', 'production'].includes(entorno)) { return { ok: false, error: 'NODE_ENV fuera del contrato local' }; // Valores de esta práctica. } return { ok: true, puerto, host, entorno }; // Solo configuración pública, nunca credenciales. } const config = validarConfig(process.env); // Lee valores de la terminal o del archivo .env. if (!config.ok) throw new RangeError(config.error); // Rechaza antes de iniciar cualquier servicio. console.log(config); // Resultado público de esta práctica, sin credenciales."
    ],
    [
        "Las plataformas cloud consultan periódicamente GET /health para comprobar que el proceso responde antes de enviarle usuarios:",
        "Un orquestador puede configurar GET /health para observar vida del proceso. No equivale a comprobar disponibilidad para tráfico nuevo; comprueba ruta y método. El programa nativo completo se ejecuta sin dependencias."
    ],
    [
        "if (req.url === '/health') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ ok: true, uptime: Math.round(process.uptime()) })); }",
        "import http from 'node:http'; // API nativa de HTTP, no necesita paquetes. // Contrato local de este laboratorio: no presupone bases de datos ni JWT. function validarConfig(env) { const texto = env.PORT ?? '3000'; // Conserva texto para evitar coerciones como Number(''). if (typeof texto !== 'string' || !/^[0-9]+$/.test(texto)) { return { ok: false, error: 'PORT debe contener dígitos' }; // No imprime entradas ni secretos. } const puerto = Number(texto); // Convierte solo después de validar el formato decimal. if (!Number.isSafeInteger(puerto) || puerto &gt; 65535) { return { ok: false, error: 'PORT fuera de rango (0–65535)' }; // 0 delega puerto al sistema. } const host = env.HOST ?? '127.0.0.1'; // En local no escucha todas las interfaces por defecto. if (!['127.0.0.1', '0.0.0.0'].includes(host)) { return { ok: false, error: 'HOST fuera del contrato local' }; // No acepta un host vacío. } const entorno = env.NODE_ENV ?? 'development'; // Variable convencional, no modo automático de Node. if (!['development', 'test', 'production'].includes(entorno)) { return { ok: false, error: 'NODE_ENV fuera del contrato local' }; // Valores de esta práctica. } return { ok: true, puerto, host, entorno }; // Solo configuración pública, nunca credenciales. } const config = validarConfig(process.env); // Recoge la configuración del proceso. if (!config.ok) throw new RangeError(config.error); // No abre puertos con configuración inválida. const { puerto, host } = config; // Limita por defecto la escucha a loopback. const server = http.createServer((req, res) =&gt; { let ruta; // Separa el recurso de los parámetros de consulta. try { ruta = new URL(req.url, 'http://localhost').pathname; } catch { res.writeHead(400); // No se pudo interpretar la URL. return res.end('Solicitud inválida'); } if (ruta !== '/health' &amp;&amp; ruta !== '/') { res.writeHead(404); // No confunde una ruta inexistente con un proceso saludable. return res.end('Ruta no encontrada'); } if (req.method !== 'GET') { res.writeHead(405, { Allow: 'GET' }); // Recurso conocido, pero método no admitido. return res.end('Método no permitido'); } if (ruta === '/health') { res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }); return res.end(JSON.stringify({ ok: true, uptime: process.uptime() })); // Solo vida del proceso. } // Simula una petición ya admitida sin bloquear el event loop ni usar datos reales. console.log('Trabajo en curso'); setTimeout(() =&gt; { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); res.end('API activa'); // La respuesta en curso puede terminar durante el cierre. console.log('Trabajo terminado'); }, 1200); // Retardo artificial exclusivo de la práctica. }); server.on('error', error =&gt; { console.error('No se pudo iniciar el servidor:', error.code); // No imprime datos de entorno. process.exitCode = 1; // EADDRINUSE, por ejemplo, no es una publicación exitosa. }); let cerrando = false; // Evita iniciar otro cierre si llega una segunda señal. function apagar(signal) { if (cerrando) return; // El primer cierre es responsable del resultado. cerrando = true; console.log(`Recibida señal ${signal}, cerrando servidor...`); server.close(error =&gt; { // Deja de aceptar conexiones nuevas y espera las activas. if (error) { console.error('Fallo al cerrar:', error.code); process.exitCode = 1; // Conserva la información de fallo y permite vaciar la salida. return; } console.log('Servidor HTTP cerrado limpiamente.'); process.exitCode = 0; // No fuerza process.exit: Node termina si no quedan recursos activos. }); } process.on('SIGTERM', () =&gt; apagar('SIGTERM')); // Señal de terminación en sistemas POSIX. process.on('SIGINT', () =&gt; apagar('SIGINT')); // Ctrl+C en la terminal, también en Windows. server.listen(puerto, host, () =&gt; { console.log(`Escuchando en ${host}:${server.address().port}`); // Puerto real incluso si PORT=0. });"
    ],
    [
        "Al desplegar una nueva versión, el sistema envía SIGTERM. Cierra el servidor para dejar terminar las peticiones en curso antes de salir:",
        "Una plataforma puede pedir un cierre con SIGTERM. En Windows ensaya Ctrl+C (SIGINT), no el envío programático de SIGTERM. El siguiente bloque es la rutina del programa completo de la diapositiva 4, no un archivo independiente."
    ],
    [
        "function apagar(signal) { console.log(`Señal ${signal} recibida, cerrando...`); server.close(() => process.exit(0)); } process.on('SIGTERM', () => apagar('SIGTERM')); process.on('SIGINT', () => apagar('SIGINT'));",
        "let cerrando = false; // Evita iniciar otro cierre si llega una segunda señal. function apagar(signal) { if (cerrando) return; // El primer cierre es responsable del resultado. cerrando = true; console.log(`Recibida señal ${signal}, cerrando servidor...`); server.close(error =&gt; { // Deja de aceptar conexiones nuevas y espera las activas. if (error) { console.error('Fallo al cerrar:', error.code); process.exitCode = 1; // Conserva la información de fallo y permite vaciar la salida. return; } console.log('Servidor HTTP cerrado limpiamente.'); process.exitCode = 0; // No fuerza process.exit: Node termina si no quedan recursos activos. }); } process.on('SIGTERM', () =&gt; apagar('SIGTERM')); // Señal de terminación en sistemas POSIX. process.on('SIGINT', () =&gt; apagar('SIGINT'));"
    ],
    [
        "FROM node:22-alpine WORKDIR /app COPY package*.json ./ RUN npm ci --omit=dev COPY . . ENV NODE_ENV=production EXPOSE 3000 CMD [\"node\", \"src/index.js\"]",
        "# Imagen base de la versión de Node probada por el proyecto. FROM node:24-alpine WORKDIR /app # Usa el manifiesto y un lockfile existente; falla si son inconsistentes. COPY package.json package-lock.json ./ RUN npm ci --omit=dev # Copia solo el código de la aplicación; excluye secretos en .dockerignore. COPY src/ ./src/ ENV NODE_ENV=production ENV HOST=0.0.0.0 ENV PORT=3000 # Documenta el puerto interno; no lo publica al equipo anfitrión. EXPOSE 3000 USER node # Forma exec: Node recibe las señales del contenedor directamente. CMD [\"node\", \"src/index.js\"]"
    ],
    [
        "Ejecuta npm ci --omit=dev para instalar versiones exactas del lockfile sin dependencias de desarrollo.",
        "Si tu proyecto usa npm y tiene manifiesto y lockfile coherentes, npm ci --omit=dev instala las dependencias de ejecución bloqueadas. Compila antes si necesita herramientas de desarrollo."
    ],
    [
        "npm test pasa al 100% y npm audit sin alertas críticas.",
        "Ejecuta node --test o el script npm test si existe; revisa hallazgos de npm audit si hay dependencias. Ninguno sustituye la validación de disponibilidad y datos."
    ],
    [
        "package.json incluye \"start\" y \"engines\": { \"node\": \"&gt;=20\" }.",
        "Si existe package.json, declara start y engines con la versión realmente compatible. Un programa .mjs nativo puede iniciarse directamente con Node."
    ],
    [
        "Con HTML/CSS, JavaScript y los 17 módulos de Node.js ya tienes la base completa para diseñar, programar, probar, asegurar y desplegar aplicaciones web Full Stack de principio a fin.",
        "Con HTML/CSS, JavaScript y los 17 módulos de Node.js tienes una ruta para integrar aplicaciones Full Stack. Acredita el dominio en ejercicios, proyectos, laboratorios y evaluaciones; visitar módulos o probar un servidor local no acredita un despliegue público ni seguridad completa."
    ],
    [
        "&lt;div id='out' style='font-family:monospace;padding:14px;line-height:1.6'&gt;&lt;/div&gt; &lt;script&gt; // Validador rápido de variables de entorno requeridas al arrancar function validarConfig(env) { const req = ['PORT', 'DATABASE_URL', 'JWT_SECRET']; const faltan = req.filter(k =&gt; !env[k]); return faltan.length ? { ok: false, faltan } : { ok: true, puerto: Number(env.PORT) }; } document.getElementById('out').textContent = JSON.stringify( validarConfig({ PORT: '8080', DATABASE_URL: 'postgres://...', JWT_SECRET: 'secreto' }), null, 2 ); &lt;/script&gt;",
        "&lt;pre id=&quot;out&quot;&gt;&lt;/pre&gt; &lt;script&gt; // Contrato local de este laboratorio: no presupone bases de datos ni JWT. function validarConfig(env) { const texto = env.PORT ?? &#x27;3000&#x27;; // Conserva texto para evitar coerciones como Number(&#x27;&#x27;). if (typeof texto !== &#x27;string&#x27; || !/^[0-9]+$/.test(texto)) { return { ok: false, error: &#x27;PORT debe contener dígitos&#x27; }; // No imprime entradas ni secretos. } const puerto = Number(texto); // Convierte solo después de validar el formato decimal. if (!Number.isSafeInteger(puerto) || puerto &gt; 65535) { return { ok: false, error: &#x27;PORT fuera de rango (0–65535)&#x27; }; // 0 delega puerto al sistema. } const host = env.HOST ?? &#x27;127.0.0.1&#x27;; // En local no escucha todas las interfaces por defecto. if (![&#x27;127.0.0.1&#x27;, &#x27;0.0.0.0&#x27;].includes(host)) { return { ok: false, error: &#x27;HOST fuera del contrato local&#x27; }; // No acepta un host vacío. } const entorno = env.NODE_ENV ?? &#x27;development&#x27;; // Variable convencional, no modo automático de Node. if (![&#x27;development&#x27;, &#x27;test&#x27;, &#x27;production&#x27;].includes(entorno)) { return { ok: false, error: &#x27;NODE_ENV fuera del contrato local&#x27; }; // Valores de esta práctica. } return { ok: true, puerto, host, entorno }; // Solo configuración pública, nunca credenciales. } // Simula valores de entorno, no inicia Node ni solicita credenciales. const escenarios = [{}, { PORT: &#x27;0&#x27; }, { PORT: &#x27;abc&#x27; }, { PORT: &#x27;65536&#x27; }, { HOST: &#x27;&#x27; }, { PORT: &#x27;8080&#x27;, HOST: &#x27;127.0.0.1&#x27; }]; const resultados = escenarios.map(env =&gt; ({ entrada: env, resultado: validarConfig(env) })); document.getElementById(&#x27;out&#x27;).textContent = JSON.stringify(resultados, null, 2); &lt;/script&gt;"
    ]
]);

const digest = source => require('node:crypto').createHash('sha256').update(source).digest('hex');
// Solo se sustituyen los conceptos incorrectos identificados, conservando los bloques restantes.
function correctHistoricalBlock(name, text) {
    if (name === '17. DespliegueProduccion') return deployBlocks.get(text) || text;
    if (name === '16. AutenticacionJWT') return authBlocks.get(text) || text;
    if (name === '11. Process') return processBlocks.get(text) || text;
    if (nativeBlocks.has(name)) return nativeBlocks.get(name).get(text) || text;
    if (name === '10. ArchivosNativos') return text.replace('RAM libre / total (MB):', 'RAM libre / total (MiB):');
    if (name === '15. Testing') {
        if (text === 'Pruebas nativas y aserciones estrictas (===).') return 'Pruebas nativas y aserciones estrictas (Object.is para equal).';
        return testingBlocks.get(text) || text;
    }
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
        const installation = name === '03. Instalacion'; // Equivalencias explícitas de consola y reproducibilidad del entorno.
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
        if (nativeBlocks.has(name)) {
            const replacements = nativeBlocks.get(name);
            for (const [from,to] of replacements) {
                assert.ok(blocks(old).includes(from), 'Excepción sin bloque histórico correspondiente '+name);
                assert.ok(available.has(to), 'Falta equivalente corregido '+name);
            }
            // El ejemplo mixto M10 se separó en dos programas: también se conserva la variante CommonJS.
            if (name === '10. ArchivosNativos') {
                assert.ok([...available].some(text => text.startsWith('// archivos.cjs: CommonJS, operaciones síncronas.') &&
                    text.includes('fs.writeFileSync') && text.includes('fs.appendFileSync') && text.includes('fs.unlinkSync')));
            }
            assert.equal(replacements.size, {'10. ArchivosNativos':13,'09. Asincronia':10,'01. Introduccion':7,'02. Fundamentos':5,'04. REPL':7,'05. JavaScriptModerno':12,'07. NPM':3,'08. JSON':9,'12. EventosStreams':3,'13. CryptoSeguridad':7,'14. HttpApi':5}[name]);
        }
        if (name === '17. DespliegueProduccion') {
            for (const [from,to] of deployBlocks) {
                assert.ok(blocks(old).includes(from), 'Equivalencia M17 sin fuente histórica');
                assert.ok(available.has(to), 'Equivalencia M17 sin destino corregido');
            }
            assert.equal(deployBlocks.size, 13);
        }
        if (name === '16. AutenticacionJWT') {
            for (const [from,to] of authBlocks) {
                assert.ok(blocks(old).includes(from), 'Equivalencia M16 sin fuente histórica');
                assert.ok(available.has(to), 'Equivalencia M16 sin destino corregido');
            }
            assert.equal(authBlocks.size, 9);
        }
        if (name === '15. Testing') {
            for (const [from,to] of testingBlocks) {
                assert.ok(blocks(old).includes(from), 'Equivalencia M15 sin fuente histórica');
                assert.ok(available.has(to), 'Equivalencia M15 sin destino corregido');
            }
            assert.equal(testingBlocks.size, 13);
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
    // La práctica de npm y la solución HTTP del itinerario no deben depender de paquetes externos.
    const restart = portal.match(/<li><strong>Reinicio y argumentos<\/strong>[\s\S]*?<\/details><\/li>/)?.[0]; // Aísla el ejercicio de npm, no otras ramas de la portada.
    const http = portal.match(/<li><strong>HTTP nativo y adaptadores<\/strong>[\s\S]*?<\/details><\/li>/)?.[0]; // Aísla el ejercicio de HTTP, incluidas sus ayudas.
    assert.ok(restart && http, 'Se conservan ambas actividades del itinerario'); // Detecta si se pierde alguno de los dos bloques.
    const watch = restart.indexOf('npm pkg set &quot;scripts.dev=node --watch app.cjs&quot;'); // Localiza el script sin paquetes externos.
    const optionalNodemon = restart.indexOf('Variante complementaria opcional con Nodemon'); // Exige la etiqueta de opcionalidad.
    const installNodemon = restart.indexOf('npm install -D nodemon'); // Localiza la orden que sí instala un paquete.
    assert.ok(watch >= 0 && watch < optionalNodemon && optionalNodemon < installNodemon); // Impide colocar esa instalación en el núcleo obligatorio.
    assert.ok(restart.slice(0, optionalNodemon).includes('npm run dev -- --cantidad 3')); // Comprueba que el ejercicio nativo usa el separador de npm.
    assert.ok(http.includes('comparación voluntaria, complementaria')); // La comparación no puede convertirse en prerrequisito.
    const nativeSolution = http.indexOf('Solución nativa:'); // Identifica la respuesta del recorrido sin paquetes.
    const nativeChallenge = http.indexOf('Reto nativo:'); // Identifica su reto de aplicación autónoma.
    const complementarySolution = http.indexOf('Solución complementaria:'); // Identifica la respuesta de la variante externa.
    const complementaryChallenge = http.indexOf('Reto complementario opcional:'); // Identifica su reto explícitamente opcional.
    assert.ok(nativeSolution >= 0 && nativeSolution < nativeChallenge && nativeChallenge < complementarySolution && complementarySolution < complementaryChallenge); // Exige que el núcleo quede completo antes de ampliar.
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
