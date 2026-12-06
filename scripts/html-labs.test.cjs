/**
 * Ejecuta las prácticas locales de HTML en Chrome usando HTTP y DevTools Protocol.
 * Los documentos de práctica se sirven en memoria. Solo el perfil de Chrome usa disco temporal.
 */
'use strict';

const { once } = require('node:events');
const { readFile, mkdtemp, realpath, rm } = require('node:fs/promises');
const { spawn } = require('node:child_process');
const { createServer } = require('node:http');
const { join, resolve, sep } = require('node:path');
const { tmpdir } = require('node:os');
const assert = require('node:assert/strict');
const { test } = require('node:test');
// Reutiliza la búsqueda multiplataforma y el ajuste BROWSER_BIN del recorrido general.
const { findBrowser, sendMedia } = require('./browser-smoke.cjs');

// Compone los archivos educativos tal como se guardan en el editor.
function document(body, head = '<title>Práctica HTML</title>') {
    return '<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + head + '</head><body>' + body + '</body></html>';
}

const media = '/HTML/Recursos/Media/';
const project = '/HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/';
const form = '<form action="/validacion"><label>Usuario <input name="usuario" required minlength="3" pattern="[a-z]+"></label><label>Edad <input name="edad" type="number" min="18" max="99" required></label><button>Enviar</button></form>';
// Los casos conservan archivos separados cuando la práctica enseña resolución de rutas.
const pages = new Map(Object.entries({
    '/01/index.html': document('<h1>Primera página</h1><p>Práctica local</p>'),
    '/02/roto.html': '<title>Sintaxis</title><p><strong><em>texto</strong> resto</em>',
    '/02/lab-02-sintaxis.html': document('<h1>Sintaxis</h1><p><strong><em>texto</em></strong> resto. Áéíóú ñ.</p>'),
    '/03/articulo-html.html': document('<article><h1>Manual</h1><h2>Pasos</h2><ol><li>Preparar<ul><li>Editar</li></ul></li></ol><h3>Ejemplo</h3><pre><code>&lt;p&gt;texto&lt;/p&gt;</code></pre><dl><dt>HTML</dt><dd>Lenguaje de marcado.</dd></dl></article>'),
    '/04/index.html': document('<h1>Inicio</h1><a href="guias/index.html">Guías</a>'),
    '/04/guias/index.html': document('<h1>Guías</h1><a href="../contacto.html#correo">Contacto</a>'),
    '/04/contacto.html': document('<h1>Contacto</h1><a id="correo" href="mailto:equipo@example.com">Correo</a> <a href="https://example.com/" target="_blank" rel="noopener noreferrer">Referencia</a><a href="notas.txt" download>Descargar notas</a><a href="index.html">Inicio</a>'),
    '/04/notas.txt': 'Notas de práctica',
    '/05/revista.html': document('<header><h1>Revista</h1><nav aria-label="Principal"><a href="#nota">Nota</a></nav></header><main><article id="nota"><h2>Nota</h2><section><h3>Parte uno</h3></section><section><h3>Parte dos</h3></section></article><aside>Lectura relacionada</aside></main><footer><address>Equipo editorial</address></footer>'),
    '/06/galeria.html': document('<h1>Galería</h1><figure><img src="' + media + 'ejemplo-diagrama.svg" width="640" height="360" alt="Solicitud y respuesta"><figcaption>Diagrama</figcaption></figure><figure><img src="/pixel.png" width="1" height="1" alt=""><figcaption>Muestra raster</figcaption></figure>'),
    '/07/medios.html': document('<h1>Medios</h1><video src="' + media + 'flores.mp4" controls><track src="/07/subtitulos.vtt" kind="subtitles" srclang="es" label="Español"></video><audio controls src="' + media + 'dos-tonos.wav"></audio><iframe src="nota.html" sandbox title="Nota aislada"></iframe>'),
    '/07/nota.html': document('<p>Nota de la práctica</p>'),
    '/07/subtitulos.vtt': 'WEBVTT\n\n00:00:00.000 --> 00:00:01.000\nFlores\n\n00:00:01.000 --> 00:00:03.000\nPlano detalle\n',
    '/08/tabla-cursos.html': document('<h1>Horarios</h1><table><caption>Cursos</caption><colgroup><col span="2"></colgroup><thead><tr><th scope="col">Curso</th><th scope="col">Horas</th></tr></thead><tbody><tr><th scope="row">HTML</th><td>10</td></tr></tbody><tfoot><tr><td colspan="2">Datos de práctica</td></tr></tfoot></table>'),
    '/09/encuesta.html': document('<h1>Encuesta</h1><form><fieldset><legend>Datos</legend><label for="ciudad">Ciudad</label><input id="ciudad" name="ciudad" list="ciudades"><datalist id="ciudades"><option value="Bogotá"></datalist></fieldset><fieldset><legend>Preferencias</legend><label><input type="radio" name="nivel" value="inicial">Inicial</label><label><input type="radio" name="nivel" value="medio">Medio</label></fieldset><button>Enviar</button></form>'),
    '/10/validacion.html': document('<h1>Validación</h1>' + form),
    '/11/nativos.html': document('<h1>Interacción</h1><details name="faq"><summary>Uno</summary>Primero</details><details name="faq"><summary>Dos</summary>Segundo</details><button popovertarget="info">Ver nota</button><div popover id="info">Nota</div><button commandfor="confirmar" command="show-modal">Abrir diálogo</button><dialog id="confirmar" aria-labelledby="titulo"><h2 id="titulo">Confirmar</h2><form method="dialog"><button>Cerrar</button></form></dialog>'),
    '/12/accesible.html': document('<a href="#contenido">Saltar al contenido</a><nav aria-label="Principal"><a href="#contenido">Inicio</a></nav><main id="contenido" tabindex="-1"><h1>Accesibilidad</h1><button aria-label="Cerrar ayuda">×</button><label>Correo <input type="email"></label></main>'),
    '/13/articulo-seo.html': document('<main><h1>Guía de HTML</h1></main>', '<title>Guía de HTML</title><meta name="description" content="Material de práctica"><meta name="robots" content="index, follow"><link rel="canonical" href="https://example.com/guia/"><meta property="og:title" content="Guía de HTML"><meta property="og:description" content="Practica HTML"><meta property="og:type" content="article"><meta property="og:url" content="https://example.com/guia/"><meta property="og:image" content="https://example.com/guia/portada.png"><script type="application/ld+json">{"@context":"https://schema.org","@type":"Article","headline":"Guía de HTML"}</script>'),
    '/14/rendimiento.html': document('<h1>Imágenes</h1><picture><source srcset="' + media + 'diagrama-compacto.svg 320w, ' + media + 'ejemplo-diagrama.svg 640w" sizes="(max-width:500px) 288px, 640px"><img src="' + media + 'ejemplo-diagrama.svg" alt="Diagrama" fetchpriority="high" width="288" height="162"></picture><div style="height:4000px"></div><img src="/pixel.png" width="1" height="1" alt="" loading="lazy" decoding="async">'),
}));

const types = { html: 'text/html; charset=utf-8', txt: 'text/plain', svg: 'image/svg+xml', vtt: 'text/vtt', wav: 'audio/wav', mp4: 'video/mp4', png: 'image/png', js: 'text/javascript', css: 'text/css', woff2: 'font/woff2' };
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+X7qsAAAAASUVORK5CYII=', 'base64');
const root = resolve(__dirname, '..');

test('Prácticas locales HTML 01–15 en Chrome', { timeout: 90000 }, async (suite) => {
    // Resuelve el ejecutable antes de abrir el servidor o crear un perfil temporal.
    const browser = findBrowser();
    const requests = [];
    const server = createServer(async (request, response) => {
        const url = new URL(request.url, 'http://127.0.0.1');
        const path = decodeURIComponent(url.pathname);
        const chunks = [];
        for await (const chunk of request) chunks.push(chunk);
        requests.push({ method: request.method, path, search: url.search, body: Buffer.concat(chunks).toString() });
        try {
            const file = resolve(root, '.' + path);
            const allowed = ['/HTML/', '/RESOURCES COURSE/'].some((prefix) => path.startsWith(prefix));
            const data = path === '/validacion' ? document('<h1>Solicitud recibida</h1>') :
                path === '/pixel.png' ? pixel : pages.get(path) ??
                    (allowed && file.startsWith(root + sep) ? await readFile(file) : null);
            if (data === null) return response.writeHead(404).end();
            const extension = path.split('.').at(-1); // Identifica los medios que requieren acceso parcial.
            if (extension === 'mp4' || extension === 'wav') return sendMedia(request, response, data, types[extension]);
            response.setHeader('Content-Type', types[extension] || types.html);
            response.end(data);
        } catch {
            response.writeHead(404).end();
        }
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const origin = 'http://127.0.0.1:' + server.address().port;
    const temporaryRoot = await realpath(tmpdir());
    const profile = await mkdtemp(join(temporaryRoot, 'curso-html-labs-'));
    // Usa un perfil independiente y restringe la resolución externa durante las prácticas.
    const chrome = spawn(browser, [
        '--headless', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0',
        '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1', '--user-data-dir=' + profile, 'about:blank',
    ], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
    let socket;
    suite.after(async () => {
        socket?.close();
        chrome.kill();
        server.close();
        // Borra únicamente el directorio de perfil real creado bajo la raíz temporal.
        const target = await realpath(profile);
        assert.ok(target.startsWith(join(temporaryRoot, 'curso-html-labs-')));
        await rm(target, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    });
    const endpoint = await new Promise((done, reject) => {
        chrome.once('error', reject);
        chrome.once('exit', (code) => reject(new Error('Chrome terminó con código ' + code)));
        chrome.stderr.on('data', (chunk) => {
            const match = String(chunk).match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/);
            if (match) done('http://127.0.0.1:' + match[1]);
        });
    });
    const targets = await fetch(endpoint + '/json/list').then((response) => response.json());
    socket = new WebSocket(targets.find((target) => target.type === 'page').webSocketDebuggerUrl);
    await once(socket, 'open');
    let id = 0;
    const pending = new Map();
    const network = [];
    const loads = new Set();
    socket.addEventListener('message', ({ data }) => {
        const message = JSON.parse(data);
        if (message.method === 'Page.loadEventFired') {
            for (const loaded of loads) loaded();
            loads.clear();
        }
        if (message.method === 'Network.responseReceived') network.push(message.params.response);
        const waiter = pending.get(message.id);
        if (!waiter) return;
        pending.delete(message.id);
        if (message.error) waiter.reject(new Error(message.error.message));
        else waiter.done(message.result);
    });
    const send = (method, params = {}) => new Promise((done, reject) => {
        pending.set(++id, { done, reject });
        socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
        const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
        assert.equal(result.exceptionDetails, undefined, result.exceptionDetails?.exception?.description);
        return result.result.value;
    };
    const loaded = () => new Promise((done) => loads.add(done));
    const go = async (path) => {
        const ready = loaded();
        const result = await send('Page.navigate', { url: origin + path });
        assert.equal(result.errorText, undefined);
        await ready;
    };
    // Envía teclas reales a Chrome para usar su algoritmo de foco e interacción.
    const key = async (name, code) => {
        for (const type of ['keyDown', 'keyUp']) {
            const text = name === 'Enter' && type === 'keyDown' ? '\r' : undefined;
            await send('Input.dispatchKeyEvent', { type, key: name, code: name, windowsVirtualKeyCode: code, text });
        }
    };
    const ax = async () => (await send('Accessibility.getFullAXTree')).nodes.filter((node) => !node.ignored);
    await send('Page.enable');
    await send('Network.enable');
    await send('Network.setCacheDisabled', { cacheDisabled: true });

    await suite.test('01 · Documento servido con HTTP 200 y DOM esperado', async () => {
        await go('/01/index.html');
        assert.equal(network.find((response) => response.url.endsWith('/01/index.html')).status, 200);
        assert.deepEqual(await evaluate('[document.documentElement.lang, document.querySelector("h1").textContent, document.querySelector("p").textContent]'), ['es', 'Primera página', 'Práctica local']);
    });
    await suite.test('02 · Reparación de elementos cruzados, doctype y UTF-8', async () => {
        await go('/02/roto.html');
        assert.equal(await evaluate('document.compatMode'), 'BackCompat');
        assert.equal(await evaluate('document.querySelector("p").innerHTML'), '<strong><em>texto</em></strong><em> resto</em>');
        await go('/02/lab-02-sintaxis.html');
        assert.deepEqual(await evaluate('[document.compatMode, document.characterSet, document.querySelector("p").textContent]'), ['CSS1Compat', 'UTF-8', 'texto resto. Áéíóú ñ.']);
    });
    await suite.test('03 · Jerarquía, listas anidadas, glosario y código literal', async () => {
        await go('/03/articulo-html.html');
        assert.equal(await evaluate('document.querySelector("pre code").textContent'), '<p>texto</p>');
        assert.ok(await evaluate('!!document.querySelector("ol > li > ul > li") && !!document.querySelector("dl dt + dd") && document.querySelectorAll("h1,h2,h3").length === 3'));
    });
    await suite.test('04 · Navegación real, fragmento y archivo descargable', async () => {
        await go('/04/index.html');
        for (const destination of ['Guías', 'Contacto']) {
            const ready = loaded();
            await evaluate('Array.from(document.links).find(link => link.textContent === ' + JSON.stringify(destination) + ').click()');
            await ready;
        }
        assert.equal(await evaluate('location.hash'), '#correo');
        assert.ok(await evaluate('document.querySelector("a[target]").relList.contains("noopener") && document.querySelector("#correo").protocol === "mailto:"'));
        assert.equal(await evaluate('fetch(document.querySelector("[download]").href).then(r => r.text())'), 'Notas de práctica');
        assert.equal(network.filter((response) => response.url.includes('/04/') && response.status !== 200).length, 0);
    });
    await suite.test('05 · Regiones del árbol de accesibilidad', async () => {
        await go('/05/revista.html');
        const roles = (await ax()).map((node) => node.role.value);
        for (const role of ['banner', 'navigation', 'main', 'complementary', 'contentinfo']) assert.ok(roles.includes(role), role);
    });
    await suite.test('06 · Imágenes SVG y raster, dimensiones y alternativa al fallar', async () => {
        await go('/06/galeria.html');
        assert.deepEqual(await evaluate('Array.from(document.images, image => [image.naturalWidth, image.width, image.alt])'), [[640, 640, 'Solicitud y respuesta'], [1, 1, '']]);
        assert.ok(await evaluate('new Promise(resolve => { const image = document.images[0]; image.onerror = () => resolve(image.naturalWidth === 0 && image.alt === "Solicitud y respuesta"); image.src = "/ausente.svg"; })'));
        const weights = network.filter((response) => response.url.endsWith('/pixel.png') || response.url.endsWith('/ejemplo-diagrama.svg'));
        assert.equal(weights.length, 2);
    });
    await suite.test('07 · Reproducción, pista WebVTT y sandbox', async () => {
        await go('/07/medios.html');
        assert.deepEqual(await evaluate(`(async () => {
            const video = document.querySelector('video');
            const track = video.textTracks[0];
            const loaded = new Promise((resolve, reject) => {
                const element = video.querySelector('track');
                element.onload = resolve;
                element.onerror = reject;
            });
            track.mode = 'showing';
            await loaded;
            await video.play();
            video.pause();
            const audio = document.querySelector('audio');
            await audio.play();
            audio.pause();
            return [track.cues.length, track.cues[0].text, video.videoWidth > 0, audio.duration > 0,
                document.querySelector('iframe').contentDocument === null];
        })()`), [2, 'Flores', true, true, true]);
    });
    await suite.test('08 · Tabla, ámbitos y roles de encabezados', async () => {
        await go('/08/tabla-cursos.html');
        const roles = (await ax()).map((node) => node.role.value);
        for (const role of ['table', 'columnheader', 'rowheader', 'cell']) assert.ok(roles.includes(role), role);
        assert.deepEqual(await evaluate('[document.querySelector("caption").textContent, document.querySelector("tfoot td").colSpan]'), ['Cursos', 2]);
    });
    await suite.test('09 · Etiquetas, datalist y recorrido por teclado', async () => {
        await go('/09/encuesta.html');
        await key('Tab', 9);
        assert.equal(await evaluate('document.activeElement.id'), 'ciudad');
        assert.equal(await evaluate('document.activeElement.list.options[0].value'), 'Bogotá');
        await key('Tab', 9);
        assert.equal(await evaluate('document.activeElement.name'), 'nivel');
        assert.ok(await evaluate('document.querySelector("label[for]").control.id === "ciudad"'));
    });
    await suite.test('10 · Restricciones nativas, GET y cuerpo real de POST', async () => {
        for (const method of ['get', 'post']) {
            await go('/10/validacion.html');
            assert.equal(await evaluate('document.querySelector("form").checkValidity()'), false);
            await evaluate('document.querySelector("form").method = ' + JSON.stringify(method) + '; document.querySelector("[name=usuario]").value = "demo"; document.querySelector("[name=edad]").value = 25');
            const ready = loaded();
            await evaluate('document.querySelector("button").click()');
            await ready;
            const request = requests.findLast((entry) => entry.path === '/validacion');
            assert.equal(request.method, method.toUpperCase());
            assert.equal(method === 'get' ? request.search : request.body, (method === 'get' ? '?' : '') + 'usuario=demo&edad=25');
        }
    });
    await suite.test('11 · Details exclusivo, popover y diálogo con Enter y Esc', async () => {
        await go('/11/nativos.html');
        await evaluate('document.querySelector("summary").focus()');
        await key('Enter', 13);
        assert.ok(await evaluate('document.querySelector("details").open'));
        await key('Tab', 9);
        await key('Enter', 13);
        assert.deepEqual(await evaluate('Array.from(document.querySelectorAll("details"), item => item.open)'), [false, true]);
        await key('Tab', 9);
        await key('Enter', 13);
        assert.ok(await evaluate('document.querySelector("#info").matches(":popover-open")'));
        await key('Escape', 27);
        assert.equal(await evaluate('document.querySelector("#info").matches(":popover-open")'), false);
        await key('Tab', 9);
        await key('Enter', 13);
        assert.ok(await evaluate('document.querySelector("dialog").matches(":modal")'));
        await key('Escape', 27);
        assert.ok(await evaluate('!document.querySelector("dialog").open && document.activeElement.hasAttribute("commandfor")'));
    });
    await suite.test('12 · Salto de navegación y nombres en Chrome AX', async () => {
        await go('/12/accesible.html');
        await key('Tab', 9);
        await key('Enter', 13);
        assert.equal(await evaluate('document.activeElement.id'), 'contenido');
        await key('Tab', 9);
        assert.equal(await evaluate('document.activeElement.tagName'), 'BUTTON');
        const controls = (await ax()).filter((node) => ['link', 'button', 'textbox'].includes(node.role.value));
        assert.deepEqual(controls.map((node) => node.name.value), ['Saltar al contenido', 'Inicio', 'Cerrar ayuda', 'Correo']);
    });
    await suite.test('13 · Metadatos, canonical, Open Graph y JSON-LD', async () => {
        await go('/13/articulo-seo.html');
        assert.deepEqual(await evaluate('[document.title,document.querySelector("[rel=canonical]").href,document.querySelectorAll("meta[property^=og]").length,JSON.parse(document.querySelector("script").textContent)["@type"]]'), ['Guía de HTML', 'https://example.com/guia/', 5, 'Article']);
    });
    await suite.test('14 · Elección real de srcset y carga diferida', async () => {
        for (const [width, file] of [[375, 'diagrama-compacto.svg'], [1366, 'ejemplo-diagrama.svg']]) {
            await send('Emulation.setDeviceMetricsOverride', { width, height: 600, deviceScaleFactor: 1, mobile: false });
            await go('/14/rendimiento.html');
            assert.equal(await evaluate('document.images[0].currentSrc.split("/").at(-1)'), file);
            assert.equal(await evaluate('document.images[1].complete'), false);
            assert.equal(await evaluate('new Promise(resolve => { const image = document.images[1]; image.onload = () => resolve(image.naturalWidth); image.scrollIntoView(); })'), 1);
        }
    });
    await suite.test('15 · Proyecto servido bajo prefijo y cuatro rutas sin 404', async () => {
        await go(project + 'index.html');
        const paths = await evaluate('Array.from(document.querySelectorAll("nav a"), link => new URL(link.href).pathname)');
        assert.equal(paths.length, 4);
        const start = network.length;
        for (const path of paths) {
            assert.ok(path.startsWith(project));
            await go(path);
            assert.ok(await evaluate('!!document.querySelector("main h1")'));
        }
        assert.equal(network.slice(start).filter((item) => item.status >= 400).length, 0);
    });
    await suite.test('Curso HTML · Nombres y teclado del índice de diapositivas', async () => {
        await go('/HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html');
        const names = (await ax()).filter((node) => node.role.value === 'button').map((node) => node.name?.value);
        assert.ok(names.includes('Índice de diapositivas'));
        assert.ok(!names.includes('Cerrar panel de academia'));
        assert.equal(await evaluate('Boolean(document.querySelector(".acad-drawer, .acad-launcher"))'), false);
        const isIndexFocused = 'document.activeElement.textContent === "Índice de diapositivas"';
        await evaluate('document.querySelector(".jr-slide-btn[aria-haspopup=dialog]").focus()');
        await key('Enter', 13);
        assert.equal(await evaluate('document.activeElement.textContent'), 'Cerrar índice');
        assert.ok((await ax()).some((node) => node.role.value === 'dialog' && node.name?.value === 'Índice de diapositivas'));
        await key('Tab', 9);
        assert.ok(await evaluate('document.activeElement.matches(".jr-slide-index li button")'));
        await key('Escape', 27);
        assert.ok(await evaluate(isIndexFocused + ' && !document.querySelector(".jr-slide-index").open'));
        await key('Enter', 13);
        await key('Enter', 13);
        assert.ok(await evaluate(isIndexFocused));
        await key('Enter', 13);
        await key('Tab', 9);
        await key('Tab', 9);
        await key('Enter', 13);
        assert.ok(await evaluate('document.querySelector("#jrSlideInd").textContent.startsWith("Diapositiva 2 /") && ' + isIndexFocused));
    });
    await suite.test('Curso HTML · Controles identificados en documentación, práctica y evaluación', async () => {
        for (const [path, role, name] of [
            ['/HTML/Documentacion/index.html', 'searchbox', 'Buscar en apuntes'],
            ['/HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html', 'button', 'Restaurar código inicial'],
            ['/HTML/Evaluaciones/fundamentos.html', 'textbox', 'Código HTML con main y article'],
        ]) {
            await go(path);
            assert.ok((await ax()).some((node) => node.role.value === role && node.name?.value === name), path);
        }
    });
    await suite.test('Soluciones publicadas 07–15 · Código literal bajo HTTP local', async () => {
        const cases = [
            ['Intermedio/07-lab-medios-locales-y-pistas-vtt', 'medios.html', 'video[controls] track, audio[controls], iframe[sandbox]', 3],
            ['Intermedio/08-lab-tabla-comparativa-con-scope', 'tabla-cursos.html', 'thead th[scope=col], tbody th[scope=row], tfoot td', 6],
            ['Intermedio/09-lab-encuesta-con-fieldset-y-datalist', 'encuesta.html', 'fieldset, input[type=radio], input[list], textarea', 6],
            ['Intermedio/10-lab-inspeccion-get-post-y-restricciones', 'validacion.html', 'form[method=get] input[required]', 2],
            ['Avanzado/11-lab-acordeon-dialog-y-popover-nativos', 'nativos.html', 'details[name=faq], #info[popover], #confirmar', 4],
            ['Avanzado/12-lab-recorrido-teclado-y-nombres-accesibles', 'accesible.html', 'a[href="#contenido"], main#contenido, input#consulta', 3],
            ['Avanzado/13-lab-cabecera-seo-y-datos-estructurados', 'articulo-seo.html', 'link[rel=canonical], meta[property^="og:"], script[type="application/ld+json"]', 7],
            ['Avanzado/14-lab-picture-srcset-y-prioridad-de-carga', 'rendimiento.html', 'picture > source, picture > img[fetchpriority=high], img[loading=lazy]', 3],
            ['Avanzado/15-lab-auditoria-final-y-github-pages', 'sitio/index.html', 'main h1, main a[href="guias/guia.html"]', 2]
        ];
        for (const [directory, filename, selector, count] of cases) {
            const base = '/HTML/Laboratorios/' + directory + '/';
            await go(base + 'index.html');
            // Lee el texto que el estudiante copia, con las entidades HTML ya decodificadas.
            const snippets = await evaluate('[...document.querySelectorAll("details pre code")].map(code => code.textContent)');
            assert.ok(snippets[0], directory);
            pages.set(base + filename, /^<!doctype/i.test(snippets[0]) ? snippets[0] : document(snippets[0]));
            if (filename === 'medios.html') pages.set(base + 'subtitulos.vtt', snippets[1]);
            if (filename === 'sitio/index.html') {
                pages.set(base + 'sitio/guias/guia.html', document('<main><h1>Guía</h1><a href="../index.html">Volver</a></main>'));
            }
            await go(base + filename);
            assert.equal(await evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`), count, directory);
            if (filename === 'medios.html') {
                assert.equal(await evaluate(`(async () => {
                    const track = document.querySelector('track');
                    if (!track.readyState) track.track.mode = 'hidden';
                    for (let i = 0; track.readyState === 1 && i < 40; i++) await new Promise(resolve => setTimeout(resolve, 25));
                    return track.readyState === 2 && track.track.cues.length;
                })()`), 1);
            }
            if (filename === 'sitio/index.html') {
                const guide = base + 'sitio/guias/guia.html';
                assert.equal(await evaluate('document.querySelector("main a").pathname'), guide);
                await go(guide);
                assert.equal(await evaluate('document.querySelector("main a").pathname'), base + filename);
                assert.ok(network.some((response) => response.url === origin + guide && response.status === 200));
            }
        }
    });
});
