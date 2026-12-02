const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { existsSync, statSync } = require('node:fs');
const { mkdtemp, readFile, realpath, rm, stat } = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const BASE = '/curso/';
const HARNESS = '/__browser_smoke__';
const gitChecks = process.argv.includes('--git') ? require('./git-browser-cases.cjs') : null;
const htmlChecks = process.argv.includes('--htmlcss') ? require('./html-browser-cases.cjs') : null;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

function findBrowser() {
  const windows = process.platform === 'win32';
  const override = process.env.BROWSER_BIN;
  const names = windows
    ? ['chrome.exe', 'chromium.exe', 'msedge.exe']
    : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'microsoft-edge', 'microsoft-edge-stable'];
  const directories = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  const searchPath = names => directories.flatMap(dir => names.map(name => path.join(dir, name)));
  const installs = windows
    ? ['PROGRAMFILES', 'PROGRAMFILES(X86)', 'LOCALAPPDATA']
      .map(key => process.env[key]).filter(Boolean)
      .flatMap(dir => ['Google/Chrome/Application/chrome.exe', 'Microsoft/Edge/Application/msedge.exe',
        'Chromium/Application/chrome.exe'].map(file => path.join(dir, file)))
    : process.platform === 'darwin'
      ? ['/Applications', path.join(os.homedir(), 'Applications')]
        .flatMap(dir => ['Google Chrome', 'Chromium', 'Microsoft Edge']
          .map(name => path.join(dir, name + '.app', 'Contents', 'MacOS', name)))
      : [];

  const candidates = override
    ? [path.resolve(override), ...searchPath(windows && !path.extname(override) ? [override + '.exe'] : [override])]
    : [...searchPath(names), ...installs];
  const browser = candidates.find(file => existsSync(file) && statSync(file).isFile());
  if (!browser) {
    throw new Error(override
      ? 'BROWSER_BIN no identifica un ejecutable existente: ' + override
      : 'No se encontró Chrome, Chromium ni Edge. Instala uno o indica su ruta con BROWSER_BIN.');
  }
  return browser;
}

// Se ejecuta antes de los scripts de cada página visitada por la prueba.
function capturePageErrors() {
  const record = (message) => parent.postMessage({ browserSmokeError: location.pathname + ': ' + message }, location.origin);
  const original = console.error;
  console.error = (...args) => {
    record(args.map(String).join(' '));
    original.apply(console, args);
  };
  window.addEventListener('error', event => {
    if (event.message) record(event.message);
  });
  window.addEventListener('unhandledrejection', event => record(String(event.reason)));
}

async function visitCourse(visitGit, visitHtml) {
  const checks = [];
  const frame = document.querySelector('iframe');
  const page = () => frame.contentDocument;
  const browser = () => frame.contentWindow;
  const pending = ms => new Promise(resolve => setTimeout(resolve, ms));
  const links = () => [...page().querySelectorAll('#portalContent a[href]')];
  const linkPath = link => decodeURIComponent(new URL(link.href).pathname);
  const currentPath = () => decodeURIComponent(browser().location.pathname);
  const report = document.getElementById('report');
  const consoleErrors = [];
  // Registra mediciones del navegador por navegación; no son umbrales de aprobación.
  const measurements = [];
  let failure = null;
  window.addEventListener('message', event => {
    if (event.source === browser() && event.origin === location.origin && event.data?.browserSmokeError) {
      consoleErrors.push(event.data.browserSmokeError);
    }
  });

  function check(label, condition) {
    if (!condition) throw new Error(label);
    checks.push(label);
  }

  async function waitFor(label, condition) {
    for (let attempt = 0; attempt < 60; attempt += 1) {
      if (condition()) return;
      await pending(50);
    }
    throw new Error(label);
  }

  function navigate(action) {
    return new Promise((resolve, reject) => {
      const onLoad = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        frame.removeEventListener('load', onLoad);
        reject(new Error('Tiempo de carga agotado: ' + frame.src));
      }, 6000);
      frame.addEventListener('load', onLoad, { once: true });
      action();
    });
  }

  const go = async relative => {
    await navigate(() => { frame.src = new URL(relative, location.origin + '/curso/'); });
    // Navigation Timing y Resource Timing pertenecen a la página, no al iframe anterior.
    const performance = browser().performance;
    const nav = performance.getEntriesByType('navigation')[0];
    const resources = performance.getEntriesByType('resource');
    if (nav) measurements.push({
      route: relative,
      domContentLoadedMs: nav.domContentLoadedEventEnd,
      loadMs: nav.loadEventEnd || performance.now(),
      requests: resources.length + 1,
      transferredBytes: nav.transferSize + resources.reduce((sum, item) => sum + item.transferSize, 0),
      domNodes: page().querySelectorAll('*').length,
    });
  };

  try {
    await go('index.html');
    await waitFor('El catálogo del portal no se cargó', () => links().length > 0);
    check('Carga del portal y catálogo', Boolean(page().getElementById('searchInput')));
    for (const width of [320, 375, 390, 768, 1024, 1366, 1920]) {
      frame.style.width = width + 'px';
      await pending(50);
      check('Portal sin desbordamiento horizontal a ' + width + ' px',
        browser().innerWidth === width && page().documentElement.scrollWidth <= width + 1);
    }

    const total = links().length;
    const input = page().getElementById('searchInput');
    input.value = 'Flexbox';
    input.dispatchEvent(new (browser().Event)('input', { bubbles: true }));
    await waitFor('La búsqueda no filtró el catálogo', () =>
      links().length > 0 && links().length < total && links().some(link => linkPath(link).includes('06. Flexbox')));
    check('Búsqueda de Flexbox', page().getElementById('portalContent').textContent.includes('Flexbox'));

    input.value = '';
    input.dispatchEvent(new (browser().Event)('input', { bubbles: true }));
    await waitFor('El catálogo no se restauró al limpiar el buscador', () => links().length === total);
    for (const [filter, matches] of [
      ['ejercicios', cards => cards.every(link => /\/ejercicios\/|\/GIT y GITHUB\/Evaluaciones\//i.test(linkPath(link)))],
      ['proyectos', cards => page().querySelector('.proj-subfilters')
        && cards.some(link => linkPath(link).includes('/Proyectos/Tablero Kanban/'))
        && !cards.some(link => linkPath(link).includes('/Ejercicios/1 Helados y Precios/'))],
      ['junior', cards => cards.every(link => linkPath(link).includes('/JAVASCRIPT JUNIOR LEVEL/'))],
      ['git', cards => cards.every(link => linkPath(link).includes('/GIT y GITHUB/'))],
    ]) {
      page().querySelector('[data-filter="' + filter + '"]').click();
      await waitFor('El filtro no mostró los recursos esperados: ' + filter, () =>
        links().length > 0 && links().length < total && matches(links()));
      checks.push('Filtro ' + filter);
    }

    // Git debe mostrar una cuadrícula teórica seguida de prácticas y proyectos sin recursos ajenos.
    const sections = [...page().querySelectorAll('#portalContent .course-section')];
    check('Filtro Git: tres secciones en orden', sections.length === 3 &&
      /Documentación y módulos/.test(sections[0].textContent) &&
      /Ejercicios y evaluaciones/.test(sections[1].querySelector('h3').textContent) &&
      /Proyectos de Git/.test(sections[2].querySelector('h3').textContent));
    const cardsIn = section => [...section.querySelectorAll('a.card')];
    check('Filtro Git: teoría junta en una cuadrícula', sections[0].querySelectorAll('.grid').length === 1 &&
      cardsIn(sections[0]).length === 16);
    check('Filtro Git: 22 ejercicios y 3 evaluaciones', cardsIn(sections[1]).length === 25 &&
      cardsIn(sections[1]).filter(link => linkPath(link).includes('/Evaluaciones/')).length === 3);
    check('Filtro Git: ocho proyectos e índice', cardsIn(sections[2]).length === 9);
    await page().fonts.ready;
    const labels = cardsIn(sections[1]).concat(cardsIn(sections[2])).map(card => card.querySelector('.card-top .tag'));
    check('Filtro Git: etiquetas de práctica y proyecto con Outfit y contorno transparente', labels.every(label => {
      if (!label) return false;
      const style = browser().getComputedStyle(label);
      return style.fontFamily.includes('Academia Outfit') && style.fontWeight === '500' &&
        style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderTopStyle === 'solid' &&
        style.borderTopColor === style.color && style.borderTopWidth === '1px';
    }));
    check('Filtro Git: fuente local de etiquetas cargada',
      [...page().fonts].some(font => font.family.includes('Academia Outfit') && font.status === 'loaded'));

    // Verifica sincronización de menú lateral, estado contraído (48x48), persistencia y cajón móvil.
    const sidebar = page().getElementById('portalSidebar');
    const toggleBtn = page().getElementById('sidebarToggleBtn');
    const sidebarCards = [...page().querySelectorAll('.portal-sidebar .path-step')];
    check('Menú lateral: 9 tarjetas en orden (Git, HTML, CSS...) y Git sincronizado',
      sidebarCards.length === 9 &&
      sidebarCards[0].dataset.jump === 'git' &&
      sidebarCards[1].dataset.jump === 'html' &&
      sidebarCards[2].dataset.jump === 'css' &&
      sidebarCards[0].classList.contains('is-active') &&
      sidebarCards[0].getAttribute('aria-pressed') === 'true');

    // Al pulsar el botón de alternancia, actualiza estado accesible y preferencia persistente.
    toggleBtn.click();
    check('Menú lateral: botón contrae estado, aria-expanded=false y guarda preferencia',
      page().documentElement.dataset.sidebarCollapsed === 'true' &&
      toggleBtn.getAttribute('aria-expanded') === 'false' &&
      browser().localStorage.getItem('curso_web_sidebar_collapsed') === 'true');

    // Recarga con ?filter=html para comprobar dimensiones reales (76 px y 48x48) sin salto visual y filtro por URL.
    await go('index.html?filter=html');
    await waitFor('No restauró filtro URL ni estado contraído al recargar', () =>
      page().documentElement.dataset.sidebarCollapsed === 'true' &&
      Math.round(page().getElementById('portalSidebar').getBoundingClientRect().width) === 76 &&
      page().querySelector('.portal-sidebar .path-step[data-jump="html"]')?.classList.contains('is-active') &&
      page().querySelector('.filter-btn[data-filter="html"]')?.classList.contains('active') &&
      Boolean(page().querySelector('.filter-btn[data-filter="css"]')));
    const miniCardRect = page().querySelector('.portal-sidebar .path-step').getBoundingClientRect();
    check('Menú lateral contraído: ancho 76 px, mini tarjetas 48x48 y ?filter=html sincronizado',
      Math.round(miniCardRect.width) === 48 && Math.round(miniCardRect.height) === 48);

    // Expande nuevamente el menú y verifica restauración a 280 px al recargar.
    page().getElementById('sidebarToggleBtn').click();
    check('Menú lateral: botón expande estado y actualiza preferencia',
      page().documentElement.dataset.sidebarCollapsed !== 'true' &&
      page().getElementById('sidebarToggleBtn').getAttribute('aria-expanded') === 'true' &&
      browser().localStorage.getItem('curso_web_sidebar_collapsed') === 'false');
    await go('index.html');
    await waitFor('El menú lateral no volvió a 280 px', () =>
      page().documentElement.dataset.sidebarCollapsed !== 'true' &&
      Math.round(page().getElementById('portalSidebar').getBoundingClientRect().width) === 280);
    checks.push('Menú lateral: restaura estado expandido de 280 px');

    frame.style.width = '375px';
    await pending(100);
    page().getElementById('mobileMenuBtn').click();
    await pending(350);
    check('Menú móvil: abre el cajón lateral con fondo discreto',
      page().getElementById('portalSidebar').classList.contains('is-mobile-open') &&
      page().getElementById('sidebarBackdrop').hidden === false);
    page().dispatchEvent(new (browser().KeyboardEvent)('keydown', { key: 'Escape', bubbles: true }));
    await pending(350);
    check('Menú móvil: cierra con Escape y restaura el foco',
      !page().getElementById('portalSidebar').classList.contains('is-mobile-open') &&
      page().activeElement === page().getElementById('mobileMenuBtn'));
    frame.style.width = '1366px';
    await pending(100);

    await go('CSS/Intermedio/06. Flexbox/index.html');
    const nav = label => [...page().querySelectorAll('a.jr-nav-link')].find(link => link.textContent.includes(label));
    const next = nav('Siguiente');
    if (!next) throw new Error('Falta el enlace Siguiente de Flexbox');
    await navigate(() => next.click());
    check('Navegación Siguiente de Flexbox a Grid', currentPath().endsWith('/07. Grid/index.html'));
    const previous = nav('Anterior');
    if (!previous) throw new Error('Falta el enlace Anterior de Grid');
    await navigate(() => previous.click());
    check('Navegación Anterior de Grid a Flexbox', currentPath().endsWith('/06. Flexbox/index.html'));

    await go('CSS/Documentacion/index.html');
    await waitFor('No se cargó el visor Markdown', () => page().querySelector('#docContent h2'));
    const title = page().getElementById('docTitle');
    const initialTitle = title.textContent;
    const documentButton = [...page().querySelectorAll('#docList button')]
      .find(button => button.textContent.trim() !== initialTitle.trim() && !button.classList.contains('active'));
    if (!documentButton) throw new Error('Falta un segundo apunte en el visor');
    documentButton.click();
    await waitFor('El visor no cambió de apunte', () =>
      title.textContent !== initialTitle && page().querySelector('#docContent h2'));
    checks.push('Visor Markdown y cambio de apunte');

    const exercise = 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/1 Helados y Precios/index.html';
    const progress = () => page().querySelector('[data-progress-state]');
    await go(exercise);
    await waitFor('El panel de progreso no se inicializó', () => progress() && !progress().disabled);
    check('Progreso inicial en un perfil nuevo', progress().value === 'no_iniciado');
    progress().value = 'practicando';
    progress().dispatchEvent(new (browser().Event)('change', { bubbles: true }));
    await navigate(() => browser().location.reload());
    await waitFor('El estado no persistió después de recargar', () => progress()?.value === 'practicando');
    checks.push('Persistencia del progreso tras recargar');
    if (visitGit) await visitGit({ go, page, browser, frame, check, waitFor, navigate });
    if (visitHtml) await visitHtml({ go, page, browser, frame, check, waitFor, navigate });
    await pending(100);
  } catch (error) {
    failure = error.message;
  }
  report.textContent = encodeURIComponent(JSON.stringify({ checks, consoleErrors, failure, measurements }));
}

async function serve(request, response, failures) {
  try {
    const { pathname } = new URL(request.url, 'http://localhost');
    if (pathname === HARNESS) {
      response.setHeader('Content-Type', TYPES['.html']);
      response.end('<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,">' +
        '<iframe title="Curso" style="border:0;width:1440px;height:800px"></iframe>' +
        '<pre id="report"></pre><script>(' + visitCourse.toString() + ')(' +
        (gitChecks ? '(' + gitChecks.toString() + ')' : 'null') + ', ' +
        (htmlChecks ? '(' + htmlChecks.toString() + ')' : 'null') + ')</script>');
      return;
    }

    if (!pathname.startsWith(BASE)) throw new Error('Fuera de la ruta de publicación');
    const target = decodeURIComponent(pathname.slice(BASE.length));
    if (target.split(/[\\/]/).some(segment => segment.startsWith('.'))) {
      throw new Error('Ruta fuera de los recursos publicados');
    }
    let file = await realpath(path.join(ROOT, target));
    if ((await stat(file)).isDirectory()) file = await realpath(path.join(file, 'index.html'));
    const relative = path.relative(ROOT, file);
    if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
      throw new Error('Ruta fuera del repositorio');
    }
    const ext = path.extname(file).toLowerCase();
    const body = ext === '.html'
      ? (await readFile(file, 'utf8')).replace(/<head\b[^>]*>/i, head =>
        head + '<script>(' + capturePageErrors.toString() + ')()</script>')
      : await readFile(file);
    response.setHeader('Content-Type', TYPES[ext] || 'application/octet-stream');
    response.end(body);
  } catch (error) {
    failures.add(request.url + ' (' + (error.code || error.message) + ')');
    response.writeHead(404).end();
  }
}

function runBrowser(browser, profile, url) {
  return new Promise((resolve, reject) => {
    const child = spawn(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
      '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
      '--dump-dom', '--virtual-time-budget=' + (gitChecks || htmlChecks ? 65000 : 25000), '--window-size=1500,900',
      '--enable-logging=stderr', '--user-data-dir=' + profile, url,
    ], { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    let output = '';
    let stderr = '';
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, gitChecks || htmlChecks ? 90000 : 45000);

    child.stdout.setEncoding('utf8').on('data', chunk => { output += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.on('error', error => {
      clearTimeout(timer);
      reject(error);
    });
    child.on('close', (code, signal) => {
      clearTimeout(timer);
      if (timedOut || code !== 0) {
        reject(new Error('El navegador no completó la prueba (' +
          (timedOut ? 'tiempo agotado' : code ?? signal) + ').\n' + stderr.trim()));
        return;
      }
      resolve({ output, stderr });
    });
  });
}

async function main() {
  const browser = findBrowser();
  const tempDir = path.resolve(os.tmpdir());
  const profile = await mkdtemp(path.join(tempDir, 'curso-browser-'));
  const failures = new Set();
  const server = http.createServer((request, response) => serve(request, response, failures));
  try {
    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const url = 'http://127.0.0.1:' + server.address().port + HARNESS;
    const { output, stderr } = await runBrowser(browser, profile, url);
    const payload = output.match(/<pre id="report">([^<]+)<\/pre>/)?.[1];
    if (!payload) throw new Error('El navegador terminó sin entregar los resultados del recorrido.');
    const report = JSON.parse(decodeURIComponent(payload));
    const browserErrors = stderr.split(/\r?\n/).filter(line => /\[.*:ERROR:CONSOLE(?::\d+)?\]/.test(line));
    const errors = [...new Set([...report.consoleErrors, ...browserErrors])];
    // Exporta únicamente a un destino explícito, fuera del árbol de trabajo si el usuario así lo elige.
    if (process.env.BROWSER_REPORT) {
      await require('node:fs/promises').writeFile(path.resolve(process.env.BROWSER_REPORT), JSON.stringify({ browser, ...report }, null, 2) + '\n');
    }
    for (const check of report.checks) console.log('OK ' + check);
    if (report.failure) console.error('FALLO ' + report.failure);
    for (const failure of failures) console.error('Recurso local no disponible: ' + failure);
    for (const error of errors) console.error('Error de navegador: ' + error);
    console.log('Navegador: ' + browser);
    console.log('Comprobaciones superadas: ' + report.checks.length +
      ' | Comprobaciones fallidas: ' + Number(Boolean(report.failure)) +
      ' | Errores de navegador: ' + errors.length + ' | Recursos locales faltantes: ' + failures.size);
    if (report.failure || errors.length || failures.size) process.exitCode = 1;
  } finally {
    if (server.listening) await new Promise(resolve => server.close(resolve));
    assert.equal(path.dirname(profile), tempDir);
    assert.ok(path.basename(profile).startsWith('curso-browser-'));
    await rm(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 150 });
  }
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
