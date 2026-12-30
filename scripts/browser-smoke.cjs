const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { existsSync, statSync } = require('node:fs');
const { mkdtemp, readFile, realpath, rm, stat } = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const BASE = '/curso/';
const REFERENCE_BASE = '/referencia/'; // Sirve una revisión completa bajo una ruta independiente.
const HARNESS = '/__browser_smoke__';
const gitChecks = process.argv.includes('--git') ? require('./git-browser-cases.cjs') : null;
const htmlChecks = process.argv.includes('--html') ? require('./html-browser-cases.cjs') : null;
const cssChecks = process.argv.includes('--css');
// Solo el recorrido JS completo exige los eventos nativos de MediaQueryList.
const jsRealClock = process.argv.includes('--js') && !process.argv.includes('--compatibility');
const jsChecks = process.argv.includes('--compatibility') ? require('./legacy-browser-cases.cjs') : process.argv.includes('--js') ? require('./js-browser-cases.cjs') : null;
// Una ruta local opcional permite comparar la hoja actual con una revisión anterior.
const referenceCss = process.env.ACADEMY_REFERENCE_CSS;
const referenceRoot = process.env.ACADEMY_REFERENCE_ROOT; // Permite comparar cambios que trasladan trabajo entre CSS, HTML y JS.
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
  '.mp4': 'video/mp4', // Permite al navegador identificar el vídeo del curso HTML.
  '.wav': 'audio/wav', // Sirve la señal de audio usada en las soluciones de referencia.
  '.vtt': 'text/vtt; charset=utf-8', // Sirve las pistas sincronizadas con su tipo de contenido.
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

async function visitCourse(visitGit, visitHtml, compareCss, referenceBase, visitJs, visitCss) {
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
  const cssInventory = {};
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

  // Las navegaciones ordinarias esperan el evento load del iframe.
  function navigate(action, timeoutMs = 6000) {
    return new Promise((resolve, reject) => {
      const onLoad = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        frame.removeEventListener('load', onLoad);
        reject(new Error('Tiempo de carga agotado (' + timeoutMs + ' ms): ' + frame.src));
      }, timeoutMs);
      frame.addEventListener('load', onLoad, { once: true });
      action();
    });
  }

  const go = async (relative, ready) => {
    const destination = new URL(relative, location.origin + '/curso/'); // Resuelve también las rutas servidas bajo prefijo.
    if (ready) {
      const previousDocument = page(); // Evita aceptar el DOM de la visita anterior aunque coincida la URL.
      frame.src = destination.href;
      await waitFor('La página no alcanzó el estado esperado: ' + destination.pathname, () => {
        const document = page();
        return document && document !== previousDocument && document.URL === destination.href &&
          document.readyState !== 'loading' && ready(document);
      });
    } else {
      await navigate(() => { frame.src = destination.href; });
    }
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

  async function compareStyles() {
    const course = 'GIT y GITHUB/';
    const routes = ['index.html?filter=git', ...[
      'index.html', 'Fundamentos/01-introduccion-y-configuracion/index.html',
      'Documentacion/index.html', 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html',
      'Laboratorios/index.html', 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html',
      'Evaluaciones/avanzado.html',
      'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html',
      'Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html',
    ].map(route => course + route), 'HTML/index.html', 'HTML/Fundamentos/02-sintaxis-y-estructura-html/index.html',
    'HTML/Documentacion/index.html', 'HTML/Laboratorios/index.html', 'HTML/Proyectos/index.html'];
    const selectors = 'body, header, main, h1, nav, button, .card, .tag, .academy-card-label, nav a, pre, .academy-hud, .academy-hud a';
    const properties = ['color', 'backgroundColor', 'backgroundImage', 'borderTopColor',
      'borderTopWidth', 'borderRadius', 'fontFamily', 'fontSize', 'fontWeight', 'marginTop',
      'paddingTop', 'animationName', 'transitionDuration', 'fontVariationSettings', 'outlineColor'];
    // Los nombres anteriores de la misma fuente local son equivalentes en esta comparación.
    const normalize = value => value.replace(/["']?(Academia Outfit|Outfit Git|Outfit HC)["']?(?:, Outfit)?/g, 'Outfit');
    const widths = [320, 375, 390, 768, 1024, 1366, 1920];
    // Chrome descarta declaraciones inválidas y expande abreviaturas al exponer las propiedades.
    function inventory(sheet) {
      const totals = { rules: 0, styleRules: 0, selectors: 0, properties: 0, variables: 0,
        keyframes: 0, fonts: 0, viewBlocks: 0, moduleBlocks: 0, repeatedViewBodies: 0 };
      const variables = new Set();
      const bodies = new Set();
      function inspect(rules, root = false) {
        for (const rule of rules) {
          totals.rules += 1;
          if (rule.selectorText) {
            totals.styleRules += 1;
            totals.selectors += 1;
            let depth = 0;
            for (const char of rule.selectorText) {
              if (char === '(' || char === '[') depth += 1;
              if (char === ')' || char === ']') depth -= 1;
              if (char === ',' && depth === 0) totals.selectors += 1;
            }
            if (root && rule.selectorText.includes('data-academy-view')) {
              totals.viewBlocks += 1;
              if (/data-academy-view~="module(?:-\d+)?"/.test(rule.selectorText)) totals.moduleBlocks += 1;
              const body = rule.cssText.slice(rule.cssText.indexOf('{'));
              if (bodies.has(body)) totals.repeatedViewBodies += 1;
              bodies.add(body);
            }
          }
          if (rule.type === 7) totals.keyframes += 1; // CSSKeyframesRule.
          if (rule.type === 5) totals.fonts += 1; // CSSFontFaceRule.
          if (rule.style) {
            totals.properties += rule.style.length;
            for (const property of rule.style) {
              if (property.startsWith('--')) variables.add(property);
            }
          }
          if (rule.cssRules) inspect(rule.cssRules);
        }
      }
      inspect(sheet.cssRules, true);
      totals.variables = variables.size;
      return totals;
    }
    async function snapshots() {
      const result = [];
      for (const width of widths) {
        frame.style.width = width + 'px';
        await pending(35);
        await page().fonts.ready;
        // Compara el estado final del layout y sincroniza la fase de las animaciones decorativas.
        for (const animation of page().getAnimations()) {
          if (animation instanceof browser().CSSTransition) animation.finish(); // Completa las transiciones del cambio de ancho.
          else {
            animation.pause(); // Congela los efectos decorativos en ambas visitas.
            animation.currentTime = 0; // Usa el mismo fotograma para la referencia.
          }
        }
        const items = [...page().querySelectorAll(selectors)].map(node => {
          const style = browser().getComputedStyle(node);
          const rect = node.getBoundingClientRect();
          return [node.tagName, rect.width, rect.height, ...properties.map(property => normalize(style[property]))];
        });
        result.push(items);
      }
      return result;
    }
    frame.style.pointerEvents = 'none'; // Evita que una visita mida un hover accidental.
    const differences = [];
    for (const route of routes) {
      // Inicia ambas visitas con el mismo ancho, antes de cargar los scripts de la página.
      frame.style.width = widths[0] + 'px';
      await go(route);
      const sheet = () => page().querySelector('link[rel="stylesheet"]').sheet;
      if (!cssInventory.current) cssInventory.current = inventory(sheet());
      const current = await snapshots();
      // Una visita nueva evita medir las transiciones que dispara reemplazar una hoja activa.
      frame.style.width = widths[0] + 'px';
      await go(referenceBase ? referenceBase + route : route + (route.includes('?') ? '&' : '?') + 'css-reference=1');
      if (!cssInventory.reference) cssInventory.reference = inventory(sheet());
      const reference = await snapshots();
      for (const [index, width] of widths.entries()) {
        const label = 'CSS de referencia: ' + route + ' a ' + width + ' px';
        const mismatch = current[index].findIndex((item, position) => JSON.stringify(item) !== JSON.stringify(reference[index][position]));
        if (mismatch < 0 && current[index].length === reference[index].length) {
          checks.push(label);
        } else {
          differences.push(label + ' | actual ' + JSON.stringify(current[index][mismatch]) +
            ' | referencia ' + JSON.stringify(reference[index][mismatch]));
        }
      }
    }
    if (differences.length) throw new Error(differences.join('\n'));
  }

  try {
    // Prueba transversal del explorador curricular; no altera el almacenamiento de progreso.
    if (!compareCss && !visitJs) {
      const previousWidth = frame.style.width; // Conserva el ancho inicial para las pruebas posteriores.
      for (const [route,counts] of [
        ['GIT y GITHUB/index.html',[4,5,4]], ['HTML/index.html',[5,5,5]],
        ['CSS/index.html',[7,7,10]], ['JAVASCRIPT/index.html',[18,22,20]],
        ['NODE/index.html',[8,6,3]]
      ]) {
        frame.style.width = '1366px'; // Comprueba los controles en escritorio.
        await go(route);
        await waitFor('Explorador curricular de ' + route, () => Boolean(page().querySelector('.academy-module-explorer')));
        const doc = page(); // Mantiene el documento actual de la portada.
        const explorer = doc.querySelector('.academy-module-explorer'); // Localiza herramientas compartidas.
        const search = explorer.querySelector('input'); // Campo de búsqueda.
        const filter = explorer.querySelector('select'); // Nivel curricular.
        const cards = [...doc.querySelectorAll('.course-module-grid > li')].filter(card => card.querySelector('[data-course-progress]')); // Solo módulos.
        const visible = () => cards.filter(card => !card.hidden && browser().getComputedStyle(card).display !== 'none' && !card.parentElement.hidden); // Descarta resultados ocultos.
        check('Inventario y acceso de inicio: ' + route, cards.length === counts.reduce((a,b) => a+b,0) &&
          doc.querySelector('.academy-course-start')?.href === cards[0].querySelector('a').href);
        for (const [index,value] of ['fundamentos','intermedio','avanzado'].entries()) {
          filter.value = value; // Simula selección del nivel.
          filter.dispatchEvent(new (browser().Event)('change',{bubbles:true})); // Ejecuta el filtro real.
          check('Filtro ' + value + ': ' + route, visible().length === counts[index] && visible().every(card => card.querySelector('[data-level]').dataset.level === value));
        }
        explorer.querySelector('button').click(); // Restaura ambas dimensiones.
        check('Restauración de módulos: ' + route, visible().length === cards.length && doc.activeElement === search);
        const title = cards[0].querySelector('.academy-card-title').textContent.replace(/^\s*\d+\.\s*/,''); // Toma el nombre real del primer módulo.
        search.value = title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase(); // Prueba insensibilidad a tildes y mayúsculas.
        search.dispatchEvent(new (browser().Event)('input',{bubbles:true})); // Ejecuta la búsqueda.
        check('Búsqueda por título: ' + route, visible().includes(cards[0]));
        search.value = 'zzzzsincoincidenciazzzz'; // Caso vacío deliberado.
        search.dispatchEvent(new (browser().Event)('input',{bubbles:true}));
        check('Estado vacío: ' + route, visible().length === 0 && explorer.querySelector('[role="status"]').textContent.includes('No hay módulos'));
        explorer.querySelector('button').click(); // Restablece antes de comprobar tamaños.
        for (const width of [320,768,1366]) {
          frame.style.width = width + 'px'; // Cambia el viewport del iframe.
          await pending(50); // Permite que el layout se actualice.
          check('Portada sin desbordamiento: ' + route + ' ' + width + ' px', doc.documentElement.scrollWidth <= width + 1);
        }
      }
      // Comprueba la geometría de la barra real de una actividad de cada tecnología.
      if (visitGit && !visitHtml) { // Ejecuta la prueba transversal una vez en el flujo Chrome principal.
        await go('index.html'); // Recupera los itinerarios oficiales sin fijar rutas duplicadas.
        const sequences = browser().ACADEMY_PORTAL_REGISTRY.activitySequences; // Usa las actividades publicadas.
        for (const [id, folder] of Object.entries({git:'GIT y GITHUB',html:'HTML',css:'CSS',js:'JAVASCRIPT',node:'NODE'})) {
          const sequence = sequences[id].activities; // Selecciona la primera práctica del curso.
          const item = (sequence.items || sequence)[0]; // Admite ambos formatos del registro.
          frame.style.width = '1366px'; // Inicia contraído en escritorio.
          await go(folder + '/' + (item.route || item.path), doc => !!doc.querySelector('nav.academy-activity-rail')); // Espera al montaje compartido.
          const doc = page(); // Conserva el documento durante los cambios de viewport.
          const rail = doc.querySelector('nav.academy-activity-rail'); // Identifica el componente transversal.
          const toggle = rail.querySelector('.academy-activity-rail-toggle'); // Control de expansión.
          const group = rail.querySelector('.academy-activity-rail-links'); // Grupo de destinos.
          const destinations = [...group.querySelectorAll(':scope > a')]; // Excluye el selector de tecnología.
          check('Barra lateral: siete destinos accesibles ' + id, destinations.length === 7 &&
            destinations.every(a => a.href && a.getAttribute('aria-label') && a.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')));
          const initialHeight = frame.style.height; // Conserva la altura del entorno.
          for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width + 'px'; // Prueba el contrato responsive.
            await waitFor('Viewport de barra lateral ' + id + ' ' + width, () => browser().innerWidth === width);
            const bounds = rail.getBoundingClientRect(); // Mide el panel y no la página completa.
            const control = toggle.getBoundingClientRect(); // Comprueba la posición del activador.
            check('Barra lateral: activador superior ' + id + ' ' + width, control.top >= bounds.top && control.top - bounds.top <= 12 && control.height >= 44);
            check('Barra lateral: sin desbordamiento horizontal ' + id + ' ' + width, rail.scrollWidth <= rail.clientWidth + 1 && bounds.left >= -1 && bounds.right <= width + 1);
            if (width >= 1000) {
              check('Barra lateral: ancho compacto uniforme ' + id + ' ' + width, Math.round(bounds.width) === 76 && toggle.getAttribute('aria-expanded') === 'false');
              const displaced = destinations.filter(a => {
                const icon = a.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol').getBoundingClientRect(); // Mide el pictograma visible.
                const rect = a.getBoundingClientRect(); // Mide su control correspondiente.
                return rect.height < 44 || Math.abs(rect.left + rect.width / 2 - icon.left - icon.width / 2) > 2;
              }); // Conserva las mismas tolerancias y diagnostica el destino concreto.
              check('Barra lateral: iconos centrados ' + id + ' ' + width + (displaced.length ? ' (' + displaced.map(a => a.getAttribute('aria-label')).join(', ') + ')' : ''), displaced.length === 0);
              const outlined = destinations.filter(a => !a.hasAttribute('aria-current') && !a.matches(':hover,:focus-visible,:focus-within') && browser().getComputedStyle(a).borderTopColor !== 'rgba(0, 0, 0, 0)'); // Identifica los bordes en reposo, excluyendo la interacción actual.
              check('Barra lateral: enlaces inactivos sin borde ' + id + ' ' + width + (outlined.length ? ' (' + outlined.map(a => a.getAttribute('aria-label') + ' ' + browser().getComputedStyle(a).borderTopColor).join(', ') + ')' : ''), outlined.length === 0);
            } else {
              check('Barra lateral: menú móvil cerrado ' + id + ' ' + width, browser().getComputedStyle(group).display === 'none');
            }
            toggle.click(); // Abre el menú usando su control nativo.
            check('Barra lateral: expansión y cinco cursos ' + id + ' ' + width, toggle.getAttribute('aria-expanded') === 'true' &&
              rail.querySelectorAll('.academy-course-switch-card').length === 5 && rail.scrollWidth <= rail.clientWidth + 1);
            toggle.dispatchEvent(new doc.defaultView.KeyboardEvent('keydown', {key:'Escape',bubbles:true})); // Cierra con teclado.
            check('Barra lateral: Escape y foco ' + id + ' ' + width, toggle.getAttribute('aria-expanded') === 'false' && doc.activeElement === toggle);
          }
          frame.style.height = '320px'; // Simula una ventana de escritorio de poca altura.
          await waitFor('Altura reducida de barra lateral ' + id, () => browser().innerHeight === 320);
          check('Barra lateral: desplazamiento únicamente vertical ' + id, rail.scrollHeight > rail.clientHeight && rail.scrollWidth <= rail.clientWidth + 1);
          rail.scrollTop = rail.scrollHeight; // Comprueba que el último destino sigue accesible.
          const finalRect = destinations.at(-1).getBoundingClientRect(); // Mide el último enlace.
          check('Barra lateral: último enlace accesible ' + id, finalRect.bottom <= rail.getBoundingClientRect().bottom + 1);
          frame.style.height = initialHeight; // Restablece el entorno para las pruebas siguientes.
        }
        // Reproduce la vista exacta notificada por el propietario y preserva siete enlaces originales.
        await go('JAVASCRIPT/Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html', doc => !!doc.querySelector('.academy-activity-end-resources')); // Espera la unificación de las dos barras.
        const footer = page().querySelector('.academy-activity-end-nav'); // Localiza la barra única al final de la actividad.
        const previous = footer.querySelector('[data-direction="anterior"]'); // Acción de retroceso.
        const following = footer.querySelector('[data-direction="siguiente"]'); // Acción de avance.
        const middle = footer.querySelector('.academy-activity-end-resources'); // Grupo de cinco recursos.
        check('Barra final JS: siete enlaces presentes en una navegación', footer.querySelectorAll('a').length === 7 && middle.querySelectorAll('a').length === 5 &&
          !page().querySelector('main > nav[aria-label="Continuar"]') &&
          ['Centro de laboratorios','Apuntes','Exhibición de proyectos','Índice de laboratorios','Índice de proyectos'].every(label => [...middle.querySelectorAll('a')].some(a => a.textContent.trim() === label)));
        check('Barra final JS: destinos históricos preservados', [...middle.querySelectorAll('a')].filter(a => a.href.endsWith('/JAVASCRIPT/Laboratorios/index.html')).length === 2 &&
          [...middle.querySelectorAll('a')].filter(a => a.href.endsWith('/JAVASCRIPT/Proyectos/index.html')).length === 2);
        for (const width of [320,375,390,768,1024,1366,1920]) {
          frame.style.width = width + 'px'; // Prueba la misma actividad a siete resoluciones.
          await waitFor('Viewport de barra final ' + width, () => browser().innerWidth === width);
          const rect = footer.getBoundingClientRect(); // Mide la zona única de navegación.
          const left = previous.getBoundingClientRect(); // Mide la acción anterior.
          const right = following.getBoundingClientRect(); // Mide la acción siguiente.
          const center = middle.getBoundingClientRect(); // Mide los accesos centrales.
          check('Barra final JS: sin desbordamiento a ' + width, footer.scrollWidth <= footer.clientWidth + 1 &&
            [...footer.querySelectorAll('a')].every(a => a.getBoundingClientRect().left >= rect.left - 1 && a.getBoundingClientRect().right <= rect.right + 1));
          check('Barra final JS: orden de extremos a ' + width, width >= 1000 ?
            left.right <= center.left + 1 && center.right <= right.left + 1 :
            left.bottom <= center.top + 1 && center.bottom <= right.top + 1);
          if (width >= 1200) {
            const sizes = [...footer.querySelectorAll('a')].map(a => a.getBoundingClientRect()); // Mide los siete botones en la misma fila.
            check('Barra final JS: siete botones uniformes a ' + width, sizes.every(size => Math.abs(size.width - sizes[0].width) <= 2 && Math.abs(size.height - sizes[0].height) <= 2 && Math.abs(size.top - sizes[0].top) <= 2));
          }
        }
      } // Fin de la regresión transversal en Chrome.
      frame.style.width = previousWidth; // Devuelve el entorno al estado anterior.
    }
    if (visitJs) {
      await visitJs({ go, page, browser, frame, check, waitFor });
    } else {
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
    input.value = 'Rebase';
    input.dispatchEvent(new (browser().Event)('input', { bubbles: true }));
    await waitFor('La búsqueda no filtró el catálogo', () =>
      links().length > 0 && links().length < total && links().some(link => linkPath(link).includes('07-rebase-e-historial-limpio')));
    check('Búsqueda de Rebase', page().getElementById('portalContent').textContent.includes('Rebase'));

    input.value = '';
    input.dispatchEvent(new (browser().Event)('input', { bubbles: true }));
    await waitFor('El catálogo no se restauró al limpiar el buscador', () => links().length === total);
    for (const [filter, matches] of [
      ['ejercicios', cards => {
        // El catálogo es la fuente de verdad también cuando se incorpora un curso nuevo.
        const expected = browser().ACADEMY_PORTAL_REGISTRY.resources.filter(item => item.cat === 'ejercicios').map(item => '/' + item.href);
        return cards.length === expected.length && cards.every(link => expected.some(href => linkPath(link).endsWith(href)));
      }],
      ['proyectos', cards => {
        // Comprueba la categoría del catálogo, incluso para proyectos con rutas históricas.
        const resources = browser().ACADEMY_PORTAL_REGISTRY.resources;
        const allowed = resources.filter(item => item.cat === 'proyectos').map(item => '/' + item.href);
        return cards.every(link => allowed.some(href => linkPath(link).endsWith(href)));
      }],
      ['git', cards => cards.every(link => linkPath(link).includes('/GIT y GITHUB/'))],
    ]) {
      page().querySelector('[data-filter="' + filter + '"]').click();
      await waitFor('El filtro no mostró los recursos esperados: ' + filter, () =>
        links().length > 0 && (filter === 'git' || links().length < total) && matches(links()));
      checks.push('Filtro ' + filter);
    }

    // Los cinco cursos muestran solo el centro; ninguna práctica individual se mezcla con módulos.
    for (const id of ['git','html','css','js','node']) {
      page().querySelector('[data-filter="'+id+'"]').click();
      const registry = browser().ACADEMY_PORTAL_REGISTRY;
      const centers = registry.resources.filter(item=>item.courseId===id && registry.isLaboratoryCenter(item));
      const labLinks = links().filter(link=>linkPath(link).includes('/Laboratorios/'));
      check('Portal: '+id+' contiene un único centro y no duplica laboratorios',centers.length===1 && labLinks.length===1 && linkPath(labLinks[0]).endsWith('/Laboratorios/index.html'));
    }
    page().querySelector('[data-filter="js"]').click();
    input.value='Condiciones y colecciones';
    input.dispatchEvent(new (browser().Event)('input',{bubbles:true}));
    await waitFor('Búsqueda de laboratorio no redirigida al centro',()=>links().length===1 && linkPath(links()[0]).endsWith('/JAVASCRIPT/Laboratorios/index.html'));
    check('Portal: buscar una práctica dirige al centro',links().some(link=>linkPath(link).endsWith('/JAVASCRIPT/Laboratorios/index.html')) && links().every(link=>!linkPath(link).includes('/Laboratorios/Fundamentos/')));
    input.value='';
    input.dispatchEvent(new (browser().Event)('input',{bubbles:true}));
    page().querySelector('[data-filter="git"]').click();

    // Git debe mostrar una cuadrícula teórica seguida de prácticas y proyectos sin recursos ajenos.
    const sections = [...page().querySelectorAll('#portalContent .course-section')];
    check('Filtro Git: tres secciones en orden', sections.length === 3 &&
      /Documentación y módulos/.test(sections[0].textContent) &&
      /Ejercicios y evaluaciones/.test(sections[1].querySelector('h3').textContent) &&
      /Proyectos de Git/.test(sections[2].querySelector('h3').textContent));
    const cardsIn = section => [...section.querySelectorAll('a.card')];
    check('Filtro Git: teoría junta en una cuadrícula', sections[0].querySelectorAll('.grid').length === 1 &&
      cardsIn(sections[0]).length === 17 &&
      cardsIn(sections[0]).some(link => linkPath(link).endsWith('/Laboratorios/index.html')) &&
      cardsIn(sections[0]).some(link => linkPath(link).endsWith('/Proyectos/index.html')));
    check('Filtro Git: 38 ejercicios y 3 evaluaciones', cardsIn(sections[1]).length === 41 &&
      cardsIn(sections[1]).filter(link => linkPath(link).includes('/Evaluaciones/')).length === 3);
    check('Filtro Git: catorce proyectos e índice', cardsIn(sections[2]).length === 15);
    await page().fonts.ready;
    const labels = cardsIn(sections[1]).concat(cardsIn(sections[2])).map(card => card.querySelector('.card-top .tag'));
    check('Filtro Git: etiquetas de práctica y proyecto con Outfit y contorno transparente', labels.every(label => {
      if (!label) return false;
      const style = browser().getComputedStyle(label);
      return style.fontFamily.includes('Outfit') && style.fontWeight === '500' &&
        style.backgroundColor === 'rgba(0, 0, 0, 0)' && style.borderTopStyle === 'solid' &&
        style.borderTopColor === style.color && style.borderTopWidth === '1px';
    }));
    check('Filtro Git: fuente local de etiquetas cargada',
      [...page().fonts].some(font => font.family === 'Outfit' && font.status === 'loaded'));

    // Verifica sincronización de menú lateral, estado contraído (48x48), persistencia y cajón móvil.
    const sidebar = page().getElementById('portalSidebar');
    const toggleBtn = page().getElementById('sidebarToggleBtn');
    const sidebarCards = [...page().querySelectorAll('.portal-sidebar .path-step')];
    check('Menú lateral: cinco cursos y dos secciones generales, con Git sincronizado',
      sidebarCards.map(card => card.dataset.jump).join(',') === 'git,html,css,js,node,ejercicios,proyectos' &&
      sidebarCards[0].classList.contains('is-active') &&
      sidebarCards[0].getAttribute('aria-pressed') === 'true');

    // Al pulsar el botón de alternancia, actualiza estado accesible y preferencia persistente.
    await waitFor('El menú lateral no restauró el estado expandido tras el redimensionado',
      () => page().documentElement.dataset.sidebarCollapsed !== 'true' && toggleBtn.getAttribute('aria-expanded') === 'true');
    // La trayectoria SVG original apunta a la izquierda; el giro de 180 grados indica expansión.
    const sidebarArrowDirection = direction => {
      const icon = page().querySelector('#sidebarToggleBtn .sidebar-toggle-icon svg');
      if (!icon || icon.querySelector('path')?.getAttribute('d') !== 'm15 18-6-6 6-6') return false;
      const transform = browser().getComputedStyle(icon).transform;
      const matrix = transform === 'none' ? new (browser().DOMMatrix)() : new (browser().DOMMatrix)(transform);
      // Comprueba el giro efectivo sin depender de la serialización de la matriz.
      const sign = direction === 'left' ? 1 : -1;
      return Math.abs(matrix.a - sign) < 0.001 && Math.abs(matrix.b) < 0.001 &&
        Math.abs(matrix.c) < 0.001 && Math.abs(matrix.d - sign) < 0.001;
    };
    await waitFor('Menú expandido: la flecha debe apuntar a la izquierda',
      () => sidebarArrowDirection('left') && toggleBtn.getAttribute('aria-label') === 'Contraer menú lateral');
    checks.push('Menú expandido: flecha izquierda y etiqueta Contraer');
    toggleBtn.click();
    check('Menú lateral: botón contrae estado, aria-expanded=false y guarda preferencia',
      page().documentElement.dataset.sidebarCollapsed === 'true' &&
      toggleBtn.getAttribute('aria-expanded') === 'false' &&
      browser().localStorage.getItem('curso_web_sidebar_collapsed') === 'true');
    await waitFor('Menú contraído: la flecha debe apuntar a la derecha',
      () => sidebarArrowDirection('right') && toggleBtn.getAttribute('aria-label') === 'Expandir menú lateral');
    checks.push('Menú contraído: flecha derecha y etiqueta Expandir');

    // Recarga con ?filter=git para comprobar dimensiones reales (76 px y 48x48) sin salto visual y filtro por URL.
    await go('index.html?filter=git');
    await waitFor('No restauró filtro URL ni estado contraído al recargar', () =>
      page().documentElement.dataset.sidebarCollapsed === 'true' &&
      Math.round(page().getElementById('portalSidebar').getBoundingClientRect().width) === 76 &&
      page().querySelector('.portal-sidebar .path-step[data-jump="git"]')?.classList.contains('is-active') &&
      page().querySelector('.filter-btn[data-filter="git"]')?.classList.contains('active') &&
      Boolean(page().querySelector('.filter-btn[data-filter="proyectos"]')));
    const miniCardRect = page().querySelector('.portal-sidebar .path-step').getBoundingClientRect();
    check('Menú lateral contraído: ancho 76 px, mini tarjetas 48x48 y ?filter=git sincronizado',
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

    // Prepara la preferencia persistida y recarga, aislando el caso móvil de las transiciones del recorrido anterior.
    frame.style.width = '1366px';
    browser().localStorage.setItem('curso_web_sidebar_collapsed', 'true');
    await go('index.html');
    await waitFor('No se restauró la preferencia contraída antes de pasar a móvil',
      () => browser().innerWidth === 1366 && page().documentElement.dataset.sidebarCollapsed === 'true' &&
        page().getElementById('sidebarToggleBtn').getAttribute('aria-expanded') === 'false' &&
        sidebarArrowDirection('right'));
    // En --virtual-time-budget los temporizadores pueden terminar antes del primer
    // fotograma real. Espera el cambio nativo sin invocar el código del portal.
    let resized = false;
    const onResize = () => { if (browser().innerWidth === 375) resized = true; };
    browser().addEventListener('resize', onResize);
    frame.style.width = '375px';
    try {
      for (let turn = 0; turn < 20 && !resized; turn++) {
        await fetch('/__render_tick__', { cache: 'no-store' });
      }
    } finally {
      browser().removeEventListener('resize', onResize);
    }
    try {
      await waitFor('No se inicializó el cajón móvil con la preferencia persistida',
        () => browser().innerWidth === 375 &&
          browser().matchMedia('(max-width: 768px)').matches &&
          page().documentElement.dataset.sidebarCollapsed === 'true' &&
          page().getElementById('sidebarToggleBtn').getAttribute('aria-label') === 'Cerrar menú de cursos' &&
          sidebarArrowDirection('left') && page().getElementById('portalSidebar').inert);
    } catch (error) {
      // Conserva el criterio de aprobación y expone qué condición falló si el problema reaparece.
      const icon = page().querySelector('#sidebarToggleBtn .sidebar-toggle-icon svg');
      throw new Error(error.message + ': ' + JSON.stringify({
        width: browser().innerWidth, mobileMedia: browser().matchMedia('(max-width: 768px)').matches,
        preference: page().documentElement.dataset.sidebarCollapsed,
        label: page().getElementById('sidebarToggleBtn').getAttribute('aria-label'),
        transform: icon && browser().getComputedStyle(icon).transform,
        inert: page().getElementById('portalSidebar').inert
      }));
    }
    checks.push('Menú móvil cerrado: preferencia, chevron y navegación por teclado sincronizados');
    page().getElementById('mobileMenuBtn').click();
    await pending(350);
    check('Menú móvil: abre el cajón lateral con fondo discreto',
      page().getElementById('portalSidebar').classList.contains('is-mobile-open') &&
      !page().getElementById('portalSidebar').inert &&
      page().getElementById('sidebarBackdrop').hidden === false);
    await waitFor('Menú móvil: la flecha debe apuntar a la izquierda pese a la preferencia contraída',
      () => page().documentElement.dataset.sidebarCollapsed === 'true' && sidebarArrowDirection('left') &&
        page().getElementById('sidebarToggleBtn').getAttribute('aria-expanded') === 'true' &&
        page().getElementById('sidebarToggleBtn').getAttribute('aria-label') === 'Cerrar menú de cursos');
    checks.push('Menú móvil: flecha izquierda y etiqueta Cerrar con preferencia contraída');
    // El botón interior cierra el cajón y devuelve el foco al disparador.
    page().getElementById('sidebarToggleBtn').click();
    await waitFor('El botón interior no cerró el cajón móvil',
      () => !page().getElementById('portalSidebar').classList.contains('is-mobile-open') &&
        page().getElementById('portalSidebar').inert &&
        page().activeElement === page().getElementById('mobileMenuBtn'));
    checks.push('Menú móvil: cierre mediante botón interior y restauración de foco');
    page().getElementById('mobileMenuBtn').click();
    await pending(350);
    page().dispatchEvent(new (browser().KeyboardEvent)('keydown', { key: 'Escape', bubbles: true }));
    await pending(350);
    check('Menú móvil: cierra con Escape y restaura el foco',
      !page().getElementById('portalSidebar').classList.contains('is-mobile-open') &&
      page().activeElement === page().getElementById('mobileMenuBtn'));
    frame.style.width = '1366px';
    await waitFor('El menú no recuperó el estado contraído de escritorio',
      () => browser().innerWidth === 1366 && sidebarArrowDirection('right') &&
        page().getElementById('sidebarToggleBtn').getAttribute('aria-expanded') === 'false');
    // Restablece el estado expandido que esperaba el resto del recorrido.
    page().getElementById('sidebarToggleBtn').click();
    await waitFor('No se restauró la flecha izquierda tras volver a escritorio',
      () => sidebarArrowDirection('left') && page().getElementById('sidebarToggleBtn').getAttribute('aria-expanded') === 'true');

    // Contrato de equivalencia: todos los módulos registrados deben compartir la misma geometría y tipografía.
    if (visitGit && visitHtml) {
      await go('index.html'); // Recupera el registro real, sin mantener otra lista de rutas.
      const modules = browser().ACADEMY_PORTAL_REGISTRY.resources.filter(item =>
        item.kind === 'module' && ['git', 'html'].includes(item.courseId)); // Selecciona los dos cursos activos.
      check('Homologación: 13 módulos Git y 15 HTML registrados',
        modules.filter(item => item.courseId === 'git').length === 13 &&
        modules.filter(item => item.courseId === 'html').length === 15);
      const baselines = new Map(); // Conserva una referencia por ancho de ventana.
      const targets = [
        ['.jr-app-shell', ['maxWidth', 'gap', 'boxSizing']],
        ['.jr-top-nav', ['paddingTop', 'paddingRight', 'gap', 'borderRadius', 'borderTopWidth']],
        ['.jr-nav-badge', ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing']],
        ['.jr-top-nav .jr-nav-link', ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'minHeight', 'paddingTop', 'paddingLeft', 'borderRadius']],
        ['.jr-hero', ['paddingTop', 'paddingRight', 'borderRadius', 'borderTopWidth']],
        ['.jr-hero h1', ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'marginTop', 'marginBottom']],
        ['.jr-hero-description', ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'maxWidth']],
        ['.jr-doc-slides', ['paddingTop', 'paddingRight', 'borderRadius']],
        ['.academy-module-dock', ['borderRadius', 'gap', 'paddingTop', 'paddingLeft']],
        ['.academy-module-dock .academy-hud-title', ['fontFamily', 'fontSize', 'fontWeight']]
      ]; // Excluye colores y alturas dependientes del contenido, que deben variar.
      for (const module of modules) {
        await go(module.href); // Carga cada módulo real.
        await waitFor('Motor común: ' + module.href, () => page().body.classList.contains('jr-unified'));
        check('Controles de módulo compartidos: ' + module.href,
          page().querySelectorAll('footer.bottom-controls > #btnPrev').length === 1 &&
          page().querySelectorAll('footer.bottom-controls > #btnNext').length === 1 &&
          page().querySelectorAll('#overviewModal > #overviewGrid').length === 1 &&
          !page().querySelector('[data-academy-slide-controls]'));
        await page().fonts.ready; // Espera la fuente local.
        check('Constelación local: ' + module.href,
          browser().getComputedStyle(page().body, '::before').maskImage.includes('constellation.svg'));
        for (const width of [320, 375, 390, 768, 1024, 1366, 1920]) {
          frame.style.width = width + 'px'; // Reproduce todos los anchos del estándar.
          await pending(35); // Permite al navegador recalcular las reglas responsivas.
          check('Módulo sin desbordamiento: ' + module.href + ' a ' + width,
            page().documentElement.scrollWidth <= width + 1);
          const snapshot = targets.map(([selector, properties]) => {
            const element = page().querySelector(selector); // Obtiene el componente equivalente.
            if (!element) throw new Error('Falta componente ' + selector + ' en ' + module.href);
            const style = browser().getComputedStyle(element); // Lee la cascada efectiva, no solo el archivo CSS.
            return [selector, ...properties.map(property => style[property])]; // Conserva valores no cromáticos.
          });
          if (!baselines.has(width)) baselines.set(width, snapshot); // Registra el primer módulo como referencia.
          const expected = baselines.get(width); // Recupera el modelo del mismo ancho.
          const mismatch = snapshot.findIndex((item, index) => JSON.stringify(item) !== JSON.stringify(expected[index]));
          check('Equivalencia visual: ' + module.href + ' a ' + width +
            (mismatch < 0 ? '' : ' | ' + JSON.stringify(snapshot[mismatch]) + ' != ' + JSON.stringify(expected[mismatch])),
            mismatch < 0); // Falla si cambia cualquier propiedad estructural del contrato.
        }
      }
      frame.style.width = '1366px'; // Restaura el ancho de escritorio para las suites siguientes.
    }

    // Los recorridos específicos de navegación, documentación y práctica se ejecutan en la suite Git / HTML.
    if (visitGit) await visitGit({ go, page, browser, frame, check, waitFor, navigate });
    if (visitHtml) await visitHtml({ go, page, browser, frame, check, waitFor, navigate });
    if (visitHtml || visitCss) {
      // Contrasta geometría y tipografía de componentes reales, sin confundir el tema con el diseño.
      const snapshot = (selector) => {
        const node = page().querySelector(selector);
        if (!node) throw new Error('Falta componente: ' + selector);
        const style = browser().getComputedStyle(node);
        return ['fontFamily', 'fontSize', 'borderRadius', 'paddingTop', 'paddingLeft', 'gap'].map(key => style[key]);
      };
      for (const width of [375, 1366]) {
        frame.style.width = width + 'px';
        for (const section of ['index.html', 'Ejercicios/index.html', 'Proyectos/index.html']) {
          await go('HTML/' + section);
          const expected = snapshot('.academy-pill-nav .academy-pill-btn');
          await go('CSS/' + section);
          check('CSS / HTML: geometría de navegación ' + section + ' a ' + width,
            JSON.stringify(snapshot('.academy-pill-nav .academy-pill-btn')) === JSON.stringify(expected));
          check('CSS: tema azul ' + section + ' a ' + width,
            browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim() === '#38bdf8');
        }
      }
      frame.style.width = '1366px';
      await go('CSS/index.html');
      const registry = browser().ACADEMY_PORTAL_REGISTRY;
      const modules = registry.resources.filter(item => item.courseId === 'css' && item.kind === 'module');
      const projectSequence = registry.activitySequences.css.projects;
      const projects = Array.isArray(projectSequence) ? projectSequence : projectSequence.items;
      check('CSS: inventario de 24 módulos y 20 proyectos', modules.length === 24 && projects.length === 20);
      for (const item of modules) {
        await go(item.href);
        check('CSS: portada, guía y controles ' + item.title,
          !!page().querySelector('.jr-hero h1') &&
          !!page().querySelector('.jr-hero .course-learning-guide') &&
          !!page().querySelector('.jr-top-nav') &&
          !page().querySelector('.jr-console-panel'));
        const doc=page();
        check('CSS: módulo '+item.title+' usa exclusivamente la hoja global',
          doc.querySelectorAll('link[rel="stylesheet"]').length===1 &&
          doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css'));
        const solutionToggle = doc.querySelector('.lab-solution > summary');
        if (item.title.startsWith('01.')) {
          check('CSS: el primer laboratorio conserva el control nativo del solucionario', !!solutionToggle);
        }
        if (solutionToggle) {
          const icon = solutionToggle.querySelector('.lab-solution-icon');
          const solution = solutionToggle.parentElement;
          for (const width of [320, 1366]) {
            frame.style.width = width + 'px';
            await waitFor('CSS: ancho del solucionario ' + width, () => browser().innerWidth === width);
            const iconFits = () => {
              const bounds = icon.getBoundingClientRect();
              const toggleBounds = solutionToggle.getBoundingClientRect();
              const style = browser().getComputedStyle(icon);
              return bounds.width >= 16 && bounds.height >= 16 &&
                bounds.left - toggleBounds.left >= 8 && bounds.top - toggleBounds.top >= 8 &&
                toggleBounds.right - bounds.right >= 8 && toggleBounds.bottom - bounds.bottom >= 8 &&
                style.borderTopWidth === '0px' && style.clipPath.startsWith('polygon(');
            };
            const fitsClosed = iconFits();
            const closed = browser().getComputedStyle(icon).transform;
            solutionToggle.click();
            const opened = browser().getComputedStyle(icon).transform;
            check('CSS: flecha íntegra y separada del contenido en ambos estados a ' + width + ' px',
              solution.open && closed !== opened && fitsClosed && iconFits() &&
              Number.parseFloat(browser().getComputedStyle(solution.querySelector('p')).marginTop) > 0 &&
              solution.querySelector('p').getBoundingClientRect().top > solutionToggle.getBoundingClientRect().bottom);
            solutionToggle.click();
          }
        }
        for (const width of [320,375,390,768,1024,1366,1440,1920]) {
          frame.style.width=width+'px';
          await waitFor('CSS módulo viewport '+width,()=>browser().innerWidth===width);
          check('CSS: módulo '+item.title+' sin desbordamiento a '+width,
            doc.documentElement.scrollWidth<=width+1);
        }
        frame.style.width='1366px';
      }
      for (const item of projects) {
        await go('CSS/' + (item.path || item.route));
        const doc=page();
        check('CSS: única hoja global en '+item.label,
          doc.querySelectorAll('link[rel="stylesheet"]').length===1 &&
          doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css') &&
          doc.querySelectorAll('style').length===0);
        for (const width of [320,375,390,768,1024,1366,1440,1920]) {
          frame.style.width=width+'px';
          await waitFor('CSS proyecto viewport '+width,()=>browser().innerWidth===width);
          check('CSS: proyecto '+item.label+' sin desbordamiento a '+width,
            doc.documentElement.scrollWidth<=width+1);
        }
        frame.style.width='1366px';
        check('CSS: navegación del proyecto ' + item.label,
          !!page().querySelector('.academy-practice-header') &&
          !!page().querySelector('.academy-hud') &&
          browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim() === '#38bdf8');
      }
      // Recorre todas las actividades CSS y verifica los dos menús contra el registro único.
      const cssSequences = registry.activitySequences.css;
      const hasNavIcon = link => !!link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol');
      const pathFor = route => decodeURIComponent(new URL('CSS/' + route, location.origin + '/curso/').pathname);
      for (const [section, stage] of [['activities','laboratories'], ['laboratories','projects'], ['projects','nextCourse']]) {
        const sequence = cssSequences[section].items;
        for (const [index, item] of sequence.entries()) {
          await go('CSS/' + item.route, doc => !!doc.querySelector('.academy-hud') &&
            !!doc.querySelector('[data-academy-practice-nav][data-mounted="true"]'));
          const doc = page();
          const hud = doc.querySelector('.academy-hud');
          const menu = doc.querySelector('[data-academy-practice-nav]');
          const upperLinks = [...menu.querySelectorAll('a')];
          const toggle = menu.querySelector('.academy-activity-rail-toggle'); // Comprueba el nuevo panel de recursos.
          check('CSS: menú lateral compacto ' + item.label, !!toggle && toggle.getAttribute('aria-expanded') === 'false' && menu.classList.contains('academy-activity-rail'));
          const pager = doc.querySelector('.academy-activity-selector-bar');
          const selector = pager?.querySelector('#academy-activity-select');
          check('CSS: selector usa el itinerario real ' + item.label,
            !!selector && selector.options.length === sequence.length && selector.selectedIndex === index &&
            [...pager.querySelectorAll('a')].every(link => hasNavIcon(link) && !!link.getAttribute('aria-label')));
          check('CSS: tarjetas al final ' + item.label, hud.classList.contains('academy-activity-end-nav') && browser().getComputedStyle(hud).position === 'static');
          check('CSS: nombres visibles en tarjetas finales ' + item.label, [...hud.querySelectorAll('a[data-direction]')].length === Number(index > 0) + Number(Boolean(sequence[index + 1] || registry.stageRoute('css',stage))) && [...hud.querySelectorAll('a[data-direction]')].every(link => !!link.querySelector('.academy-activity-end-title')?.textContent.trim()));
          if (index === 0) {
            toggle.click(); // Expande el panel.
            check('CSS: menú lateral desplegable ' + section, toggle.getAttribute('aria-expanded') === 'true');
            const courseCards = [...menu.querySelectorAll('.academy-course-switch-card')];
            check('CSS: cinco accesos tecnológicos directos ' + section,
              courseCards.length === 5 && courseCards.every(link => !!link.querySelector('img') && !!link.querySelector('.academy-course-switch-text')?.textContent.trim()) &&
              courseCards.filter(link => link.getAttribute('aria-current') === 'true' && link.dataset.tech === 'css').length === 1 &&
              !menu.querySelector('.academy-activity-course-switch select'));
            if (browser().innerWidth >= 1000) {
              const panel = menu.getBoundingClientRect();
              const main = doc.querySelector('main')?.getBoundingClientRect();
              check('CSS: menú expandido sin solapar contenido ' + section, !main || main.left >= panel.right - 1);
            }

            toggle.dispatchEvent(new doc.defaultView.KeyboardEvent('keydown', {key:'Escape',bubbles:true}));
            check('CSS: Escape contrae menú y recupera foco ' + section, toggle.getAttribute('aria-expanded') === 'false' && doc.activeElement === toggle);
          }
          const lowerLinks = [...hud.querySelectorAll('a')];
          const previous = sequence[index - 1];
          const following = sequence[index + 1] || registry.stageRoute('css', stage);
          const expectedPaths = ['index.html','CSS/index.html','CSS/Documentacion/index.html','CSS/Ejercicios/index.html','CSS/Evaluaciones/index.html','CSS/Laboratorios/index.html','CSS/Proyectos/index.html'].map(route => '/curso/' + route);
          check('CSS: siete destinos e iconos ' + item.label,
            expectedPaths.every(path => upperLinks.some(link => linkPath(link) === path && hasNavIcon(link))));
          check('CSS: HUD único y título contextual ' + item.label,
            doc.querySelectorAll('.academy-hud').length === 1 && !!hud.querySelector('.academy-hud-title')?.textContent.trim());
          check('CSS: Anterior correcto ' + item.label,
            previous ? lowerLinks.some(link => linkPath(link) === pathFor(previous.route) && link.textContent.includes('Anterior')) :
              !lowerLinks.some(link => link.textContent.includes('Anterior')));
          check('CSS: Siguiente correcto ' + item.label,
            following ? lowerLinks.some(link => linkPath(link) === pathFor(following.route) && link.textContent.includes('Siguiente')) :
              !lowerLinks.some(link => link.textContent.includes('Siguiente')));
          check('CSS: índice contextual ' + item.label,
            lowerLinks.some(link => linkPath(link) === pathFor(cssSequences[section].indexRoute) && hasNavIcon(link)));
          if (item.route.startsWith('Ejercicios/')) {
            const aids = [...doc.querySelectorAll('.academy-hints-list details')];
            check('CSS: cuatro ayudas cerradas ' + item.label, aids.length === 4 && aids.every(detail => !detail.open && detail.querySelector('summary')));
            aids[0].querySelector('summary').click(); // Comprueba el control nativo, no solo su existencia.
            check('CSS: pista desplegable ' + item.label, aids[0].open);
          }
        }
      }
      // Compara la geometría de las dos barras de actividades reales con HTML.
      for (const width of [375, 1366]) {
        frame.style.width = width + 'px';
        await go('HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html', doc => !!doc.querySelector('.academy-hud') && !!doc.querySelector('[data-academy-practice-nav][data-mounted="true"]'));
        const upper = snapshot('.academy-practice-menu a');
        const lower = snapshot('.academy-hud .academy-hud-btn');
        await go('CSS/Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html', doc => !!doc.querySelector('.academy-hud') && !!doc.querySelector('[data-academy-practice-nav][data-mounted="true"]'));
        check('CSS / HTML: botones superiores a ' + width, JSON.stringify(snapshot('.academy-practice-menu a')) === JSON.stringify(upper));
        check('CSS / HTML: botones inferiores a ' + width, JSON.stringify(snapshot('.academy-hud .academy-hud-btn')) === JSON.stringify(lower));
      }
      frame.style.width = '1366px';
      // Los botones del exhibidor deben ofrecer las tres acciones reales con icono.
      await go('CSS/Proyectos/index.html', doc => doc.querySelectorAll('.academy-project-actions').length === 20);
      const actionGroups = [...page().querySelectorAll('.academy-project-actions')];
      check('CSS: 20 proyectos con 60 acciones e iconos', actionGroups.length === 20 && actionGroups.every(group => {
        const links = [...group.querySelectorAll('a')];
        return links.length === 3 && links.every((link, i) => link.textContent.trim() === ['Abrir práctica','Rúbrica','Guía'][i] && hasNavIcon(link));
      }));
      // Los simuladores del centro tienen acciones ejecutables con salida accesible.
      await go('CSS/Laboratorios/index.html');
      for (const [buttonId, outputId] of [['cssLabSpecBtn','cssLabSpecOut'],['cssLabBoxBtn','cssLabBoxOut'],['cssLabFlexBtn','cssLabFlexOut']]) {
        const button = page().getElementById(buttonId);
        const output = page().getElementById(outputId);
        const before = output.textContent;
        button.click();
        check('CSS: simulador funcional ' + buttonId, output.dataset.state === 'ok' && output.textContent !== before);
      }
      // Verifica restauración de los dos retos sin perder la selección accesible.
      await go('CSS/Ejercicios/Intermedio/06-reto-flexbox-y-grid/index.html', doc => !!doc.getElementById('resetBtn'));
      for (const index of [0, 1]) {
        const doc = page();
        const selector = doc.querySelector('[data-ch="' + index + '"]');
        selector.click();
        const editor = doc.getElementById('cssInput');
        const starter = editor.value;
        editor.value = 'display: block;';
        doc.getElementById('runBtn').click();
        check('CSS: reto rechaza intento incompleto ' + index, doc.getElementById('fb').dataset.state === 'error');
        doc.getElementById('resetBtn').click();
        check('CSS: restaura reto y selección ' + index, editor.value === starter && selector.getAttribute('aria-pressed') === 'true' && !doc.getElementById('fb').dataset.state);
      }
      await go('CSS/Ejercicios/Avanzado/09-transiciones-y-keyframes/index.html');
      const ball = page().getElementById('ball');
      const toggle = page().getElementById('animationToggle');
      check('CSS: animación inicia en pausa', ball.style.animationPlayState === 'paused');
      toggle.click();
      check('CSS: reproducir animación', ball.style.animationPlayState === 'running' && toggle.textContent === 'Pausar animación');
      toggle.click();
      check('CSS: pausar animación', ball.style.animationPlayState === 'paused');
      // Ejecuta las soluciones y los intentos incorrectos con el corrector CSS real.
      const cssCases = [
        ['01-primera-hoja-de-estilos', 'h1 { color: #075985; } p { font-size: 16px; }'],
        ['02-selectores-y-combinadores', 'nav a { color: #075985; } nav > a { font-weight: bold; } h2 + p { border-left: 4px solid #075985; } p.aviso { color: #991b1b; }'],
        ['03-cascada-y-herencia', '.panel { color: #075985; } p { color: #334155; } .mensaje { color: #991b1b; }'],
        ["03a-colores-y-unidades",".tarjeta { color:#075985; background-color:#e0f2fe; font-size:1rem; padding:1em; } .tarjeta h1 {font-size:1.5rem;}"],
        ["04a-tipografia",".lectura {\n    font-family: system-ui, sans-serif; /* Usa fuentes del sistema sin red. */\n    font-size: 1rem; /* Respeta la fuente raíz. */\n    line-height: 1.5; /* Mantiene interlineado proporcional. */\n    max-width: 60ch; /* Limita aproximadamente la longitud de línea. */\n}\n.lectura h1 {\n    font-size: 1.5rem; /* Título más grande que el cuerpo. */\n    font-weight: 700; /* Destaca el encabezado. */\n}\n.lectura a {\n    text-decoration: underline; /* Distingue el enlace sin depender del color. */\n}"],
        ["04b-fondos-bordes-y-sombras",".tarjeta {\n    background-color: #e0f2fe; /* Fondo sólido de respaldo. */\n    background-image: linear-gradient(135deg, #fff, #e0f2fe); /* Gradiente decorativo. */\n    color: #0c4a6e; /* Texto oscuro para contraste. */\n    border: 1px solid #075985; /* Delimita la tarjeta. */\n    border-radius: 12px; /* Redondea las esquinas. */\n    padding: 1rem; /* Separa texto del borde. */\n    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15); /* Sombra exterior moderada. */\n}"]
      ];
      for (const [route, solution] of cssCases) {
        // El editor usa una vista previa iframe; esperar load de todos los descendientes puede bloquearse.
        // Espera el documento correcto y los controles reales montados; conserva todas las pruebas del corrector.
        await go('CSS/Ejercicios/Fundamentos/' + route + '/index.html',
          doc => Boolean(doc.querySelector('[data-css-editor]') && doc.querySelector('[data-css-run]') && doc.querySelector('.academy-hud')));
        const editor = page().querySelector('[data-css-editor]');
        const feedback = page().querySelector('[data-css-feedback]');
        check('CSS: ejercicio registrado y navegación ' + route, !!editor && !!page().querySelector('.academy-hud'));
        editor.value = '/* Sin resolver */';
        page().querySelector('[data-css-run]').click();
        await waitFor('CSS: rechaza intento incompleto ' + route, () => feedback.textContent.startsWith('Faltan requisitos'));
        check('CSS: detecta intento incompleto ' + route, true);
        if (route === '02-selectores-y-combinadores') {
          // Conserva el ancho y el estilo del borde para aislar el requisito de color.
          editor.value = solution.replace('4px solid #075985', '4px solid #991b1b');
          page().querySelector('[data-css-run]').click();
          await waitFor('CSS: detecta el color incorrecto del borde', () =>
            feedback.textContent === 'Faltan requisitos: El borde izquierdo es azul');
          check('CSS: valida el color del borde del primer párrafo', true);
        }
        editor.value = solution;
        page().querySelector('[data-css-run]').click();
        await waitFor('CSS: acepta solución correcta ' + route, () => feedback.textContent.startsWith('Correcto:'));
        check('CSS: comprueba solución real ' + route, true);
        page().querySelector('[data-css-reset]').click();
        check('CSS: restauración del editor ' + route, editor.value === editor.defaultValue);
      }
      await go('CSS/Ejercicios/Fundamentos/04-box-model-y-especificidad/index.html');
      const boxModel = page().getElementById('bsMode');
      boxModel.value = 'content-box';
      boxModel.dispatchEvent(new Event('input'));
      check('CSS: el simulador suma relleno y bordes en content-box',
        page().getElementById('demoBox').getBoundingClientRect().width === 292 &&
        page().getElementById('boxResult').textContent.endsWith('292px'));
      const firstSelector = page().getElementById('selA');
      const secondSelector = page().getElementById('selB');
      firstSelector.value = '0,0,0';
      secondSelector.value = '0,0,1';
      secondSelector.dispatchEvent(new Event('change'));
      check('CSS: un selector de tipo supera al universal',
        page().getElementById('specWinner').textContent.includes('Selector B (p (0,0,1))'));
      const labWidths = { 11: 560, 12: 560, 14: 680, 19: 640 };
      for (const item of registry.activitySequences.css.laboratories.items) {
        await go('CSS/' + item.route);
        check('CSS: laboratorio con navegación y código ' + item.label,
          !!page().querySelector('.academy-hud') && page().querySelectorAll('pre code').length >= 2);
        const labNumber = Number(item.label.slice('Lab '.length));
        if (!(labNumber >= 8 && labNumber <= 24)) continue;
        check('CSS: cuatro niveles de ayuda en ' + item.label,
          page().querySelectorAll('.academy-hints-list details').length === 4);
        // Ejecuta el código entregado al alumno en una vista local sin dependencias.
        const [markup, stylesheet] = [...page().querySelectorAll('pre code')].map(node => node.textContent);
        const example = page().createElement('iframe');
        example.title = 'Verificación del código del laboratorio';
        example.width = String(labWidths[labNumber] ?? 320);
        example.height = '450';
        example.srcdoc = markup.replace('<link rel="stylesheet" href="style.css">', '<style>' + stylesheet + '</style>');
        const loaded = new Promise(resolve => example.addEventListener('load', resolve, { once: true }));
        page().body.append(example);
        await loaded;
        const sample = example.contentDocument;
        if (item.label === 'Lab 08') {
          const label = sample.querySelector('.etiqueta');
          const panel = sample.querySelector('.panel');
          const originalWidth = label.getBoundingClientRect().width;
          label.style.visibility = 'hidden';
          check('CSS Lab 08: visibility conserva el ancho e inicia con contenido desplazable',
            label.getBoundingClientRect().width === originalWidth && panel.scrollHeight > panel.clientHeight);
          label.style.display = 'none';
          check('CSS Lab 08: display none elimina la caja', label.getBoundingClientRect().width === 0);
        } else if (item.label === 'Lab 09') {
          const badge = sample.querySelector('.insignia');
          const secondCard = sample.querySelector('.segunda');
          const point = badge.getBoundingClientRect();
          const elementAbove = () => sample.elementFromPoint(point.x + point.width / 2, point.y + point.height / 2);
          badge.style.zIndex = '999';
          check('CSS Lab 09: el nivel del hijo queda dentro de su contexto',
            badge.offsetParent === sample.querySelector('.primera') && elementAbove()?.closest('.segunda') === secondCard);
          secondCard.style.marginTop = '0';
          check('CSS Lab 09: corregir el margen elimina el solapamiento', elementAbove() === badge);
        } else if (item.label === 'Lab 10') {
          const checkbox = sample.getElementById('revisado');
          const label = sample.querySelector('label[for="revisado"]');
          checkbox.click();
          check('CSS Lab 10: el estado marcado cambia el peso de la etiqueta',
            checkbox.checked && example.contentWindow.getComputedStyle(label).fontWeight === '700');
          checkbox.click();
          check('CSS Lab 10: el estado desmarcado restaura el peso de la etiqueta',
            !checkbox.checked && example.contentWindow.getComputedStyle(label).fontWeight === '400');
        } else if (item.label === 'Lab 11') {
          const pieces = [...sample.querySelectorAll('.pieza')];
          check('CSS Lab 11: Flexbox reparte las tres bases en proporción 1:2:1',
            pieces.map(piece => piece.getBoundingClientRect().width).join(',') === '124,148,124');
          sample.querySelector('.fila').style.width = '300px';
          check('CSS Lab 11: la última pieza salta de línea',
            pieces[0].offsetTop === pieces[1].offsetTop && pieces[2].offsetTop > pieces[1].offsetTop);
        } else if (item.label === 'Lab 12') {
          const panel = sample.querySelector('.panel');
          const firstCard = panel.querySelector('article');
          check('CSS Lab 12: auto-fill conserva sitio para las pistas vacías',
            firstCard.getBoundingClientRect().width === 126);
          panel.style.gridTemplateColumns = 'repeat(auto-fit, minmax(120px, 1fr))';
          check('CSS Lab 12: auto-fit amplía las dos pistas ocupadas',
            firstCard.getBoundingClientRect().width === 264);
        } else if (item.label === 'Lab 13') {
          const email = sample.getElementById('correo');
          check('CSS Lab 13: el formulario detecta el campo obligatorio vacío', email.validity.valueMissing);
          email.value = 'prueba';
          check('CSS Lab 13: el formulario distingue un formato incorrecto', email.validity.typeMismatch);
          email.value = 'prueba@example.test';
          check('CSS Lab 13: el navegador admite una dirección de prueba', email.checkValidity());
        } else if (item.label === 'Lab 14') {
          const article = sample.querySelector('.portafolio article');
          const aside = sample.querySelector('.portafolio aside');
          check('CSS Lab 14: la consulta sitúa ambas regiones en la misma fila',
            article.offsetTop === aside.offsetTop);
          example.width = '320';
          await waitFor('CSS Lab 14: el visor alcanza 320 px', () => example.contentWindow.innerWidth === 320);
          check('CSS Lab 14: en móvil la región secundaria pasa debajo',
            aside.offsetTop > article.offsetTop && sample.documentElement.scrollWidth <= 320);
        } else if (item.label === 'Lab 15') {
          const featured = sample.querySelector('.destacada');
          const style = example.contentWindow.getComputedStyle(featured);
          check('CSS Lab 15: la variante resuelve su token local y clamp respeta el mínimo',
            style.paddingTop === '24px' && style.fontSize === '16px');
          featured.style.setProperty('--relleno', 'doble');
          check('CSS Lab 15: el token registrado rechaza el valor inválido', style.paddingTop === '16px');
        } else if (item.label === 'Lab 16') {
          const card = sample.querySelector('.ficha');
          const sibling = sample.querySelector('.escena p');
          const initialWidth = card.getBoundingClientRect().width;
          const initialTop = sibling.offsetTop;
          card.style.transform = 'none';
          check('CSS Lab 16: el giro cambia la silueta y conserva el flujo del texto',
            initialWidth !== card.getBoundingClientRect().width &&
            card.getBoundingClientRect().width === card.offsetWidth && sibling.offsetTop === initialTop);
        } else if (item.label === 'Lab 17') {
          const detail = sample.querySelector('details');
          const summary = detail.querySelector('summary');
          summary.click();
          const motion = example.contentWindow.matchMedia('(prefers-reduced-motion: no-preference)').matches;
          check('CSS Lab 17: el detalle se abre y el efecto respeta la preferencia de movimiento',
            detail.open && example.contentWindow.getComputedStyle(detail.querySelector('.senal')).animationName === (motion ? 'entrada' : 'none'));
        } else if (item.label === 'Lab 18') {
          const figure = sample.querySelector('.figura');
          const note = sample.querySelector('.nota');
          const view = example.contentWindow;
          check('CSS Lab 18: la figura combina recorte, máscara y saturación',
            ['clipPath', 'maskImage', 'filter'].every(property => view.getComputedStyle(figure)[property] !== 'none'));
          const sheet = sample.styleSheets[0];
          const featureRule = [...sheet.cssRules].findIndex(rule => rule.cssText.startsWith('@supports'));
          sheet.deleteRule(featureRule);
          check('CSS Lab 18: el fondo sólido permanece sin la mejora condicional',
            view.getComputedStyle(note).backgroundColor === 'rgb(239, 246, 255)');
        } else if (item.label === 'Lab 19') {
          const [narrowCard, wideCard] = sample.querySelectorAll('.tarjeta');
          const trackCount = card => example.contentWindow.getComputedStyle(card).gridTemplateColumns.split(' ').length;
          check('CSS Lab 19: dos contenedores responden de manera distinta en el mismo viewport',
            trackCount(narrowCard) === 1 && trackCount(wideCard) === 2);
          wideCard.parentElement.style.width = '22rem';
          check('CSS Lab 19: reducir solo el contenedor devuelve la tarjeta a una pista',
            trackCount(wideCard) === 1 && example.contentWindow.innerWidth === 640);
        } else if (item.label === 'Lab 20') {
          const [ltr, rtl] = [...sample.querySelectorAll('.nota')].map(note => example.contentWindow.getComputedStyle(note));
          check('CSS Lab 20: el borde de inicio cambia de lado según la dirección',
            ltr.borderLeftWidth === '4px' && rtl.borderLeftWidth === '0px' && rtl.borderRightWidth === '4px');
          const sheet = sample.styleSheets[0];
          sheet.deleteRule([...sheet.cssRules].findIndex(rule => rule.cssText.startsWith('@supports')));
          check('CSS Lab 20: al retirar la mejora queda el fondo compatible',
            ltr.backgroundColor === 'rgb(224, 242, 254)' && rtl.backgroundColor === 'rgb(224, 242, 254)');
        } else if (item.label === 'Lab 21') {
          const featured = example.contentWindow.getComputedStyle(sample.getElementById('publicacion'));
          check('CSS Lab 21: la capa de variantes prevalece sobre el ID de la capa anterior',
            featured.color === 'rgb(22, 101, 52)');
          sample.styleSheets[0].insertRule('.aviso { color: #7c2d12; }');
          check('CSS Lab 21: la regla normal sin capa prevalece sobre ambas capas',
            featured.color === 'rgb(124, 45, 18)');
        } else if (item.label === 'Lab 22') {
          const [light, dark] = [...sample.querySelectorAll('.accion')];
          const view = example.contentWindow;
          check('CSS Lab 22: los temas cambian el color sin alterar el destino de la acción',
            view.getComputedStyle(light).color === 'rgb(7, 89, 133)' &&
            view.getComputedStyle(dark).color === 'rgb(125, 211, 252)' && light.hash === dark.hash);
        } else if (item.label === 'Lab 23') {
          const preview = sample.querySelector('.vista-previa');
          const heading = sample.querySelector('.ficha h2');
          const reservedTop = heading.offsetTop;
          preview.style.aspectRatio = 'auto';
          check('CSS Lab 23: retirar la proporción elimina la reserva y desplaza el título',
            preview.getBoundingClientRect().height === 0 && heading.offsetTop < reservedTop);
        } else if (item.label === 'Lab 24') {
          const href = new DOMParser().parseFromString(markup, 'text/html').querySelector('link[rel="stylesheet"]').getAttribute('href');
          const publishedPage = 'https://example.test/portafolio/index.html';
          check('CSS Lab 24: la hoja conserva la subruta y el enlace apunta a evidencia',
            new URL(href, publishedPage).pathname === '/portafolio/style.css' &&
            sample.querySelector('a[href="#evidencia"]') && sample.getElementById('evidencia') &&
            example.contentWindow.getComputedStyle(sample.querySelector('main')).backgroundColor === 'rgb(224, 242, 254)');
        }
        example.remove();
      }
      const cssAssessments = [
        ['fundamentos', 18, 'evidencia-css'],
        ['intermedio', 14, 'evidencia-css-intermedio'],
        ['avanzado', 20, 'evidencia-css-avanzado'],
      ];
      for (const [level, total, evidenceId] of cssAssessments) {
        await go('CSS/Evaluaciones/' + level + '.html');
        const doc = page();
        const form = doc.querySelector('[data-css-quiz]');
        const questions = [...form.querySelectorAll('[data-question]')];
        const summary = form.querySelector('[data-css-quiz-summary]');
        const old = browser().localStorage.getItem('css_assessments');
        check('CSS: evaluación ' + level + ' conserva ' + total + ' preguntas y evidencia práctica',
          questions.length === total && Boolean(doc.getElementById(evidenceId)));
        try {
          form.querySelector('[type="submit"]').click();
          check('CSS: evaluación ' + level + ' rechaza respuestas vacías',
            summary.textContent.startsWith('Resultado: 0/' + total));
          for (const q of questions) q.querySelector('input[value="'+q.dataset.answer+'"]').checked = true;
          form.querySelector('[type="submit"]').click();
          check('CSS: evaluación ' + level + ' califica todas las respuestas correctas y muestra retroalimentación',
            summary.textContent.startsWith('Resultado: ' + total + '/' + total + ' (100%)') &&
            questions.every(q => q.querySelector('[data-question-feedback]').textContent.startsWith('Correcto. ')));
          const stored = JSON.parse(browser().localStorage.getItem('css_assessments'))[level];
          check('CSS: calificación persistida de ' + level,
            stored.total === total && stored.score === total && stored.passed);
          form.querySelector('[type="reset"]').click();
          check('CSS: reinicio de evaluación ' + level,
            !form.querySelector('input:checked') && summary.textContent.includes('Responde todas'));
        } finally {
          if (old === null) browser().localStorage.removeItem('css_assessments');
          else browser().localStorage.setItem('css_assessments', old);
        }
      }
    }
    if (visitCss && !visitGit && !visitHtml && !compareCss) {
      // Devuelve la evidencia de CSS antes de los recorridos de otras tecnologías.
      report.textContent = encodeURIComponent(JSON.stringify({ checks, consoleErrors, failure, measurements, cssInventory }));
      return;
    }
    // El servidor de pruebas añade una segunda configuración sin modificar el portal publicado.
    await go('/curso/index.html?fixture=registro&filter=prueba');
    check('Reutilización del portal: filtro de curso generado', page().querySelector('[data-filter="prueba"]').classList.contains('active'));
    check('Reutilización del portal: menú generado', Boolean(page().querySelector('[data-jump="prueba"]')));
    check('Reutilización del portal: filtro y menú heredan el tema del registro', [
      page().querySelector('[data-filter="prueba"]'),
      page().querySelector('[data-jump="prueba"]'),
    ].every(control => browser().getComputedStyle(control).getPropertyValue('--accent').trim() === '#38bdf8'));
    check('Reutilización del portal: proyecto y ejercicio con rutas ajenas a su identificador',
      links().length === 3 && links().every(link => linkPath(link).includes('/templates/')));
    page().querySelector('[data-filter="git"]').click();
    check('Reutilización del portal: Git excluye las fichas del curso temporal',
      links().length > 0 && links().every(link => linkPath(link).includes('/GIT y GITHUB/')));
    // Abre la plantilla real con sus datos locales y comprueba CSS y lector reutilizados.
    const checkTemplateWidths = async (label) => {
      for (const width of [320, 375, 390, 768, 1024, 1366, 1920]) {
        frame.style.width = width + 'px';
        await pending(35);
        check(label + ' sin desbordamiento horizontal a ' + width + ' px',
          browser().innerWidth === width && page().documentElement.scrollWidth <= width + 1);
      }
      frame.style.width = '1440px';
      await pending(35);
    };
    await go('RESOURCES COURSE/templates/documentation.html');
    await checkTemplateWidths('Plantilla documentación');
    check('Plantilla Markdown: una hoja local de academia',
      page().styleSheets.length === 1 && page().styleSheets[0].href.endsWith('/css/academy.css'));
    check('Plantilla Markdown: guía, navegación y bloque de código',
      page().querySelector('#docTitle').textContent.includes('Lectura local') &&
      page().querySelectorAll('#tocList a').length > 1 && Boolean(page().querySelector('.code-wrap pre code')));
    check('Plantilla Markdown: estilos del lector y del selector',
      browser().getComputedStyle(page().querySelector('.layout')).display === 'grid' &&
      browser().getComputedStyle(page().querySelector('.docs-switcher')).display === 'flex');
    const docsSearch = page().getElementById('docSearch');
    const docsCount = page().querySelectorAll('#docList button').length;
    docsSearch.value = 'ZZZZSINCOINCIDENCIAZZZZ';
    docsSearch.dispatchEvent(new (browser().Event)('input',{bubbles:true}));
    check('Documentación: estado vacío accesible', page().querySelectorAll('#docList button').length === 0 &&
      page().querySelector('.academy-doc-search-status').textContent.includes('No hay apuntes'));
    docsSearch.value = '';
    docsSearch.dispatchEvent(new (browser().Event)('input',{bubbles:true}));
    check('Documentación: restauración de apuntes', page().querySelectorAll('#docList button').length === docsCount);
    await go('RESOURCES COURSE/templates/course.html');
    await checkTemplateWidths('Plantilla índice');
    check('Plantilla de índice: el enlace de reanudación empieza oculto',
      page().getElementById('courseResumeLink').hidden);
    await go('RESOURCES COURSE/templates/module.html');
    await checkTemplateWidths('Plantilla módulo');
    const moduleProgress = () => JSON.parse(browser().localStorage.getItem('curso_web_progress') || '{}');
    const otherModules = moduleProgress(); // Conserva la evidencia registrada por Git.
    check('Plantilla de módulo: el motor compartido permite avanzar',
      !page().getElementById('jrNextBtn').disabled);
    page().getElementById('jrMdToggleBtn').click();
    await waitFor('La plantilla de módulo no abrió su guía local',
      () => page().getElementById('jrMdBody').textContent.includes('Lectura local'));
    checks.push('Plantilla de módulo: guía local por configuración');
    check('Guía integrada: estado accesible abierto', page().getElementById('jrMdToggleBtn').getAttribute('aria-expanded') === 'true');
    page().getElementById('jrMdToggleBtn').click();
    check('Guía integrada: estado accesible cerrado', page().getElementById('jrMdToggleBtn').getAttribute('aria-expanded') === 'false');
    const nextSlide = page().getElementById('jrNextBtn');
    for (const slide of page().querySelectorAll('.slide')) {
      if (!nextSlide.disabled) nextSlide.click();
    }
    const { ['plantilla/modulo-demostracion']: templateProgress, ...remainingProgress } = moduleProgress();
    check('Plantilla de módulo: lectura registrada con clave independiente',
      templateProgress?.readingVisited && JSON.stringify(remainingProgress) === JSON.stringify(otherModules));
    await go('RESOURCES COURSE/templates/course.html');
    const resumeLink = page().getElementById('courseResumeLink');
    check('Plantilla de índice: visita y reanudación con clave de curso propia',
      !resumeLink.hidden && resumeLink.href.endsWith('/module.html') &&
      browser().localStorage.getItem('academy_plantilla_last_module') !== null);
    // Recorre cuatro composiciones de la misma plantilla con el HUD real.
    const storageBeforePractice = JSON.stringify(browser().localStorage);
    await go('RESOURCES COURSE/templates/practice.html?practica=ejercicio');
    await checkTemplateWidths('Plantilla práctica');
    for (const kind of ['ejercicio', 'laboratorio', 'proyecto', 'evaluacion']) {
      const hud = page().querySelector('.academy-hud');
      check('Práctica temporal: plantilla y motor compartidos para ' + kind,
        page().body.dataset.practiceKind === kind && hud &&
        page().styleSheets.length === 1 && page().styleSheets[0].href.endsWith('/css/academy.css') &&
        browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim() === '#38bdf8');
      const hints = [...page().querySelectorAll('.academy-hints-list details')];
      hints[0].querySelector('summary').click();
      check('Práctica temporal: pistas separadas para ' + kind,
        hints.length === 4 && hints[0].open && !hints[3].open);
      const next = [...hud.querySelectorAll('a')].find(link => link.textContent.startsWith('Siguiente:'));
      if (next) await navigate(() => next.click());
    }
    // Cambia la tecnología sobre la misma plantilla: comprueba el acento calculado, no solo el CSS escrito.
    const themeBody = page().body;
    const originalTech = themeBody.dataset.tech;
    const themeDock = page().querySelector('.academy-hud');
    const themeButton = themeDock.querySelector('a');
    const themeGeometry = ['borderRadius', 'paddingTop', 'paddingLeft', 'gap', 'fontFamily'];
    const originalGeometry = themeGeometry.map(key => browser().getComputedStyle(themeDock)[key]);
    const themeBackgrounds = new Set();
    for (const [technology, accent] of Object.entries({git:'#f05032',html:'#f97316',css:'#38bdf8',js:'#facc15',node:'#10b981'})) {
      themeBody.dataset.tech = technology;
      const dockStyle = browser().getComputedStyle(themeDock);
      const buttonStyle = browser().getComputedStyle(themeButton);
      themeBackgrounds.add(buttonStyle.backgroundImage);
      const rgb = accent.slice(1).match(/../g).map(part => parseInt(part, 16)).join(', ');
      const scrollAccent = 'rgb(' + rgb + ')';
      // Chromium usa el pulgar WebKit para que el hover se aplique. Firefox usa scrollbar-color.
      const supportsWebKitScrollbar = browser().CSS.supports('selector(::-webkit-scrollbar-thumb)');
      const themedScrollbar = node => supportsWebKitScrollbar
        ? browser().getComputedStyle(node, '::-webkit-scrollbar-thumb').backgroundColor === scrollAccent
        : browser().getComputedStyle(node).scrollbarColor.startsWith(scrollAccent);
      check('Tema universal: desplazamiento del documento y paneles en ' + technology,
        [page().documentElement, themeBody, themeDock].every(themedScrollbar));
      check('Tema universal: barra y botón heredan ' + technology,
        dockStyle.getPropertyValue('--academy-accent').trim() === accent &&
        buttonStyle.getPropertyValue('--academy-accent').trim() === accent &&
        themeGeometry.every((key, index) => dockStyle[key] === originalGeometry[index]));
      check('Tema universal: controles clásicos heredan ' + technology,
        browser().getComputedStyle(themeBody).getPropertyValue('--primary').trim() === accent);
    }
    check('Tema universal: cinco fondos de botón derivados del acento', themeBackgrounds.size === 5);
    themeBody.dataset.tech = originalTech;
    const practiceIndex = [...page().querySelectorAll('.academy-hud a')]
      .find(link => link.textContent === 'Índice del curso');
    await navigate(() => practiceIndex.click());
    check('Práctica temporal: regresa al índice y conserva el progreso de los cursos',
      currentPath().endsWith('/course.html') &&
      JSON.stringify(browser().localStorage) === storageBeforePractice);
    // Las cuatro familias de índices deben compartir cabecera, iconos, rutas y estado activo.
    for (const course of ['GIT y GITHUB','HTML','CSS','JAVASCRIPT','NODE']) {
      for (const section of ['index.html','Ejercicios/index.html','Evaluaciones/index.html','Proyectos/index.html']) {
        await go(course+'/'+section, doc=>!!doc.querySelector('main > header nav[data-academy-index-nav="true"]'));
        const menu = page().querySelector('main > header nav[data-academy-index-nav="true"]');
        const buttons = [...menu.querySelectorAll('a')];
        const expected = ['/index.html','/'+course+'/index.html','/'+course+'/Documentacion/index.html','/'+course+'/Ejercicios/index.html','/'+course+'/Evaluaciones/index.html','/'+course+'/Laboratorios/index.html','/'+course+'/Proyectos/index.html'];
        const labels = 'Portal principal|Portal del curso|Documentación|Ejercicios|Evaluaciones|Laboratorios|Proyectos';
        check('Índices compartidos: '+course+'/'+section,
          buttons.length === expected.length && buttons.every((link,i)=>linkPath(link)==='/curso'+expected[i] && !!link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')) &&
          buttons.map(link=>link.textContent.trim()).join('|')===labels &&
          menu.querySelectorAll('[aria-current="page"]').length===1 &&
          linkPath(menu.querySelector('[aria-current="page"]'))==='/curso/'+course+'/'+section);
      }
    }
    // Cada presentación registrada debe exponer su guía inicial en la plantilla común.
    await go('index.html');
    const registeredGuides = browser().ACADEMY_PORTAL_REGISTRY.resources
      .filter(item=>item.kind==='module' && ['git','html','css','js','node'].includes(item.courseId))
      .map(item=>({href:item.href,title:item.title}));
    for (const item of registeredGuides) {
      await go(item.href,doc=>!!doc.querySelector('.jr-hero'));
      const guide=page().querySelector('.jr-hero .course-learning-guide');
      check('Guía inicial común: '+item.href,
        !!guide && guide.tagName==='DETAILS' && !!guide.querySelector('summary') &&
        guide.querySelectorAll('p').length>=2);
      const slides=page().querySelectorAll('.jr-doc-slide');
      if (slides.length) {
        const indexButton=[...page().querySelectorAll('.jr-slides-bar button')].find(button=>button.textContent.trim()==='Índice de diapositivas');
        const dialog=page().querySelector('dialog.jr-slide-index');
        check('Índice de diapositivas compartido: '+item.href,
          !!indexButton && !!dialog && dialog.querySelectorAll('ol > li > button').length===slides.length);
        check('Lámina actual accesible: '+item.href,
          dialog.querySelectorAll('[aria-current="step"]').length===1 &&
          [...slides].filter(slide=>!slide.inert && slide.getAttribute('aria-hidden')==='false').length===1 &&
          [...slides].filter(slide=>slide.inert && slide.getAttribute('aria-hidden')==='true').length===slides.length-1);
      }
      const grid=page().querySelector('.jr-main-grid');
      const quizCards=[...grid?.querySelectorAll(':scope > .jr-card') || []].filter(card=>card.querySelector('.quiz-container,.quiz-box'));
      if (item.href.includes('Service Workers/')) check('Service Workers: autoevaluación registrada',quizCards.length>0);
      if (quizCards.length) {
        for (const width of [320,1366]) {
          frame.style.width=width+'px';
          await waitFor('Ancho de autoevaluación '+item.href,()=>browser().innerWidth===width);
          const gridRect=grid.getBoundingClientRect();
          check('Autoevaluación a ancho completo: '+item.href+' a '+width,
            quizCards.every(card=>card.classList.contains('full-span') &&
              Math.abs(card.getBoundingClientRect().width-gridRect.width)<=1 &&
              Math.abs(card.getBoundingClientRect().left-gridRect.left)<=1));
        }
        frame.style.width='1366px';
      }
    }
    // Contrato de portada basado en HTML y Git: diagnóstico, niveles y acceso a evaluación.
    for (const course of ['GIT y GITHUB','HTML','CSS','JAVASCRIPT','NODE']) {
      await go(course+'/index.html');
      const doc = page();
      const levels = [...doc.querySelectorAll('.git-level-heading')].filter(node=>node.querySelector('h3'));
      check('Portada '+course+': diagnóstico y reanudación',
        !!doc.querySelector('#courseResumeLink,[data-git-resume]') && doc.querySelectorAll('main > section details').length>=4);
      check('Portada '+course+': selector y evaluación de los tres niveles',
        doc.querySelectorAll('nav[aria-label="Elegir nivel"] a').length===3 &&
        levels.slice(0,3).length===3 && levels.slice(0,3).every(node=>node.querySelector('a[href*="Evaluaciones/"]')));
    }
    await go('JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/index.html',doc=>!!doc.querySelector('main.academy-practice'));
    check('JS práctica homologada: contenedor, cabecera y controles originales',
      page().querySelectorAll('main').length===1 &&
      !!page().querySelector('main > header.academy-practice-header h1') &&
      !!page().querySelector('main #main-sol') && !!page().querySelector('main button[onclick="solucion()"]'));
    await go('CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html',doc=>!!doc.querySelector('[data-academy-practice-nav][data-mounted="true"]'));
    check('Proyecto CSS: navegación común y recurso comentado conservado',
      page().querySelector('[data-academy-practice-nav]').querySelectorAll('a').length>=7 &&
      !!page().querySelector('header a[href="style.css"]') &&
      !!page().querySelector('#accordion-notes'));
    // Comprueba el mismo contrato de botones e iconos en los cinco centros.
    for (const course of ['GIT y GITHUB','HTML','CSS','JAVASCRIPT','NODE']) {
      await go(course+'/Laboratorios/index.html',doc=>!!doc.querySelector('[data-academy-lab-index][data-mounted="true"]'));
      const menu=page().querySelector('[data-academy-lab-nav]');
      const expected=['/index.html','/'+course+'/index.html','/'+course+'/Documentacion/index.html','/'+course+'/Ejercicios/index.html','/'+course+'/Evaluaciones/index.html','/'+course+'/Laboratorios/index.html','/'+course+'/Proyectos/index.html'];
      await waitFor('Iconos incompletos del centro '+course,()=>[...menu.querySelectorAll('a')].every(link=>link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')));
      const buttons=[...menu.querySelectorAll('a')];
      check('Centro '+course+': siete destinos e iconos locales',buttons.length===expected.length && buttons.every((link,i)=>linkPath(link)==='/curso'+expected[i] && !!link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')));
      check('Centro '+course+': nombres pedagógicos en vez de códigos',!(/\bM\d{2}\b/).test(page().querySelector('[data-academy-lab-index]').textContent));
    }
    for(const course of ['CSS','NODE']) {
      const route=course==='CSS'?'Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html':'Ejercicios/Fundamentos/01-primer-programa/index.html';
      await go(course+'/'+route,doc=>!!doc.querySelector('.academy-hud'));
      const hud=page().querySelector('.academy-hud');
      check('HUD '+course+': acceso al índice de proyectos',
        [...hud.querySelectorAll('a')].some(link=>link.textContent.trim()==='Índice de proyectos' && linkPath(link)==='/curso/'+course+'/Proyectos/index.html'));
    }
    for(const route of ['Ejercicios/Fundamentos/01-primer-programa/index.html','Evaluaciones/fundamentos.html','Laboratorios/Fundamentos/01-entorno-y-cli/index.html']) {
      await go('NODE/'+route,doc=>!!doc.querySelector('[data-academy-practice-nav][data-mounted="true"]') && !!doc.querySelector('.academy-hud'));
      const menu=page().querySelector('[data-academy-practice-nav]');
      await waitFor('Iconos Node incompletos',()=>[...menu.querySelectorAll('a')].every(link=>link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')));
      check('Node: botones superiores y HUD compartidos '+route,menu.querySelectorAll('a').length>=7 && page().querySelectorAll('.academy-hud').length===1);
    }
    if (compareCss) await compareStyles();
    }
    await pending(100);
  } catch (error) {
    failure = error.message;
  }
  report.textContent = encodeURIComponent(JSON.stringify({ checks, consoleErrors, failure, measurements, cssInventory }));
}

// Sirve medios con rangos HTTP para que Chrome pueda leer metadatos y buscar posiciones.
function sendMedia(request, response, data, type) {
  response.setHeader('Content-Type', type); // Identifica el formato de audio o vídeo.
  response.setHeader('Accept-Ranges', 'bytes'); // Anuncia acceso parcial al recurso.
  const range = request.headers.range; // Recupera el intervalo solicitado por Chrome.
  if (!range) {
    response.setHeader('Content-Length', data.length); // Delimita la respuesta completa.
    return response.end(data);
  }
  const match = /^bytes=(\d*)-(\d*)$/.exec(range); // Admite un intervalo simple o sufijo.
  const start = match?.[1] ? Number(match[1]) : Math.max(0, data.length - Number(match?.[2]));
  const end = match?.[1] && match[2] ? Math.min(Number(match[2]), data.length - 1) : data.length - 1;
  if (!match || (!match[1] && !match[2]) || !Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start >= data.length || end < start) {
    response.writeHead(416, { 'Content-Range': 'bytes */' + data.length }); // Rechaza rangos imposibles.
    return response.end();
  }
  response.writeHead(206, { 'Content-Range': 'bytes ' + start + '-' + end + '/' + data.length, 'Content-Length': end - start + 1 });
  return response.end(data.subarray(start, end + 1)); // Envía solo los bytes pedidos.
}

// Estado exclusivo del servidor JS de pruebas; la academia publicada no contiene este endpoint.
let offlineOrigin = null;
let offlineAttempts = 0;
const offlineRoutes = {lab12:'JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/',pwa:'JAVASCRIPT/Proyectos/Offline Productivity PWA/',evalavanzado:'__eval_practica__/avanzado/'};
// Fixture de CI: reconstruye un archivo literal del solucionario, sin duplicar su código ni crear rutas de producción.
async function evalPracticeFile(target) {
  const match = /^__eval_practica__\/avanzado\/(index\.html|app\.js|sw\.js)$/.exec(target);
  if (!match) return null;
  const source = await readFile(path.join(ROOT, 'JAVASCRIPT/Evaluaciones/avanzado.html'), 'utf8');
  const blocks = [...source.matchAll(/<code data-solution-file="([^"]+)">([\s\S]*?)<\/code>/g)];
  const block = blocks.find(item => item[1] === match[1]);
  if (!block) throw new Error('Falta un archivo en el solucionario avanzado: ' + match[1]);
  // Una sola decodificación conserva las entidades que el alumno debe copiar dentro del archivo.
  const content = block[2].replace(/&quot;|&#x27;|&lt;|&gt;|&amp;/g, entity => ({
    '&quot;':'"', '&#x27;':"'", '&lt;':'<', '&gt;':'>', '&amp;':'&'
  })[entity]);
  return { content, ext: path.extname(match[1]) };
}
// Reconstruye exclusivamente las tres cercas del complemento M53 en el servidor de pruebas.
async function m53ComplementFile(target) {
  const match = /^__m53_complemento__\/(index\.html|estilos\.css|app\.js)$/.exec(target);
  if (!match) return null;
  const language = {'index.html':'html','estilos.css':'css','app.js':'javascript'}[match[1]];
  const source = (await readFile(path.join(ROOT, 'JAVASCRIPT/Documentacion/apuntes/Avanzado/APIS MODERNAS Y SEGURIDAD.md'), 'utf8')).replace(/\r\n/g, '\n');
  const blocks = [...source.matchAll(/^\x60{3}(html|css|javascript)\n([\s\S]*?)^\x60{3}$/gm)].filter(item => item[1] === language);
  if (blocks.length !== 1) throw new Error('Falta o está duplicado el archivo literal M53: ' + match[1]);
  return {content:blocks[0][2], ext:path.extname(match[1])};
}
async function serve(request, response, failures) {
  try {
    const { pathname, searchParams } = new URL(request.url, 'http://localhost');
    if (jsChecks && pathname === '/__offline_origin__') {
      const app=searchParams.get('app'), mode=searchParams.get('mode');
      if (!Object.hasOwn(offlineRoutes,app)||!['off','on','status'].includes(mode)) return response.writeHead(400).end();
      if (mode==='off') { offlineOrigin=app; offlineAttempts=0; } // Simula origen no disponible solo para recursos de la prueba.
      if (mode==='on') { offlineOrigin=null; } // Restaura acceso aunque falle el recorrido.
      response.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
      return response.end(JSON.stringify({app:offlineOrigin,attempts:offlineAttempts}));
    }
    if (pathname === '/__render_tick__') {
      // Reloj real del servidor local para dar paso al compositor de Chromium.
      response.writeHead(204, { 'Cache-Control': 'no-store' });
      setTimeout(() => response.end(), 50);
      return;
    }
    if (pathname === HARNESS) {
      response.setHeader('Content-Type', TYPES['.html']);
      response.end('<!doctype html><meta charset="utf-8"><link rel="icon" href="data:,">' +
        '<iframe title="Curso" style="border:0;width:1440px;height:800px"></iframe>' +
        '<pre id="report"></pre><script>(' + visitCourse.toString() + ')(' +
        (gitChecks ? '(' + gitChecks.toString() + ')' : 'null') + ',' +
        (htmlChecks ? '(' + htmlChecks.toString() + ')' : 'null') + ',' +
        Boolean(referenceCss || referenceRoot) + ',' + JSON.stringify(referenceRoot ? REFERENCE_BASE : null) + ',' +
        (jsChecks ? '(' + jsChecks.toString() + ')' : 'null') + ',' + cssChecks + ')</script>');
      return;
    }

    const fromReference = Boolean(referenceRoot && pathname.startsWith(REFERENCE_BASE)); // El prefijo separa documentos, hojas y scripts.
    const prefix = fromReference ? REFERENCE_BASE : BASE;
    if (!pathname.startsWith(prefix)) throw new Error('Fuera de la ruta de publicación');
    const root = fromReference ? await realpath(referenceRoot) : ROOT; // Resuelve la copia antes de comprobar su perímetro.
    const target = decodeURIComponent(pathname.slice(prefix.length));
    if (!fromReference && offlineOrigin && ((target.startsWith(offlineRoutes[offlineOrigin]) && !target.endsWith('/sw.js')) || target.startsWith('RESOURCES COURSE/'))) {
      offlineAttempts++; // Solo contaría solicitudes que el worker no atendiera.
      return response.writeHead(503,{'Cache-Control':'no-store'}).end('Origen bloqueado por la prueba');
    }
    if (target.split(/[\\/]/).some(segment => segment.startsWith('.'))) {
      throw new Error('Ruta fuera de los recursos publicados');
    }
    // Solo el servidor efímero del recorrido JS expone estos archivos; Pages sigue siendo estático.
    if (jsChecks && !fromReference) {
      const practice = await evalPracticeFile(target) || await m53ComplementFile(target);
      if (practice) {
        const body = practice.ext === '.html'
          ? practice.content.replace(/<head\b[^>]*>/i, head => head + '<script>(' + capturePageErrors.toString() + ')()</script>')
          : practice.content;
        response.writeHead(200, { 'Content-Type': TYPES[practice.ext], 'Cache-Control': 'no-store' });
        return response.end(body);
      }
    }
    // Sirve exactamente las páginas que genera Pages, sin recrear carpetas en el repositorio.
    if (!fromReference && !existsSync(path.join(root, target))) {
      const alias = require('./node-legacy-routes.cjs').render(target.endsWith('/') ? target + 'index.html' : target);
      if (alias) {
        response.setHeader('Content-Type', TYPES['.html']);
        response.end(alias);
        return;
      }
    }
    let file = await realpath(path.join(root, target));
    if ((await stat(file)).isDirectory()) file = await realpath(path.join(file, 'index.html'));
    const relative = path.relative(root, file);
    if (!relative || relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) {
      throw new Error('Ruta fuera del repositorio');
    }
    const ext = path.extname(file).toLowerCase();
    if (referenceCss && relative.split(path.sep).join('/') === 'RESOURCES COURSE/css/academy.css' &&
      searchParams.get('reference') === '1') {
      response.setHeader('Content-Type', TYPES['.css']);
      response.end(await readFile(referenceCss));
      return;
    }
    let body = ext === '.html'
      ? (await readFile(file, 'utf8')).replace(/<head\b[^>]*>/i, head =>
        head + '<script>(' + capturePageErrors.toString() + ')()</script>')
      : await readFile(file);
    if (referenceCss && ext === '.html' && searchParams.get('css-reference') === '1') {
      body = body.replace(/(href="[^"]*\/academy\.css)"/, '$1?reference=1"'); // Carga la referencia desde la primera pintura.
    }
    // Sirve datos sintéticos solo en el proceso de prueba y mantiene intactos los motores reales.
    if (relative === 'index.html' && searchParams.get('fixture') === 'registro') {
      body = body.replace(/(<script src="[^"]+courses\.js" defer><\/script>)/,
        '$1<script src="scripts/fixtures/portal-registry.js" defer></script>');
    }
    // Configura las cuatro prácticas con el HTML real y el mismo controlador de navegación.
    if (relative.split(path.sep).join('/') === 'RESOURCES COURSE/templates/practice.html') {
      const labels = { ejercicio: 'Ejercicio', laboratorio: 'Laboratorio', proyecto: 'Proyecto', evaluacion: 'Evaluación' };
      const kind = searchParams.get('practica');
      if (Object.hasOwn(labels, kind)) {
        const practiceRoute = name => 'templates/practice.html?practica=' + name;
        const sequence = Object.entries(labels).map(([name, label]) => ({ route: practiceRoute(name), label }));
        body = body.replace('</head>', '<script>window.ACADEMY_HUD_SEQUENCE = ' + JSON.stringify(sequence) + ';</script></head>')
          .replace(/data-hc-route="[^"]+"/, 'data-course-route="' + practiceRoute(kind) +
            '" data-course-index="templates/course.html" data-practice-kind="' + kind + '"')
          .replace('data-tech="html"', 'data-tech="css"')
          .replace('<h1>Título de la práctica</h1>', '<h1>' + labels[kind] + ' temporal</h1>');
      }
    }
    if (ext === '.mp4' || ext === '.wav') return sendMedia(request, response, body, TYPES[ext]);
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
      '--dump-dom', '--virtual-time-budget=' + ((gitChecks || htmlChecks || jsChecks) ? 120000 : 25000), '--window-size=1500,900',
      '--enable-logging=stderr', '--user-data-dir=' + profile, url,
    ], { stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    let output = '';
    let stderr = '';
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      child.kill();
    }, (gitChecks || htmlChecks || jsChecks || cssChecks) ? 240000 : 45000);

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

// Firefox usa un controlador opcional instalado fuera del repositorio.
async function runFirefox(firefox, url) {
  const browser = await firefox.launch(); // Abre una sesión desechable.
  try {
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 } }); // Iguala la ventana de Chromium.
    await page.route('**/*', route => new URL(route.request().url()).origin === new URL(url).origin
      ? route.continue() : route.abort()); // Permite únicamente solicitudes al servidor local de prueba.
    await page.goto(url); // Ejecuta el mismo recorrido de Git y HTML.
    await page.waitForFunction(() => document.getElementById('report').textContent, null, { timeout: 240000 }); // Espera el informe completo.
    return { output: await page.content(), stderr: '' }; // Conserva el formato de salida del ejecutor Chromium.
  } finally {
    await browser.close(); // Libera el perfil y los procesos del navegador.
  }
}

async function main() {
  const firefoxModule = process.env.ACADEMY_FIREFOX_PLAYWRIGHT; // La ruta explícita mantiene la prueba normal libre de paquetes.
  const firefox = firefoxModule ? require(path.resolve(firefoxModule)).firefox : null; // Carga Playwright solo en la variante Gecko.
  const browser = firefox ? firefox.executablePath() : findBrowser(); // Identifica el binario realmente usado.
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
    const { output, stderr } = firefox ? await runFirefox(firefox, url)
      : jsRealClock ? await require('./chrome-real-clock.cjs').runBrowserRealClock(browser, profile, url)
        : await runBrowser(browser, profile, url);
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
    if (referenceCss || referenceRoot) console.log('Inventario CSS: ' + JSON.stringify(report.cssInventory));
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

// Comparte la detección del navegador sin iniciar el recorrido al importar este archivo.
module.exports = { findBrowser, runBrowser, sendMedia };
// Solo ejecuta el recorrido cuando Node recibe este archivo como programa principal.
if (require.main === module) {
  main().catch(error => {
    console.error(error.message); // Informa el motivo real del fallo al operador.
    process.exitCode = 1; // Conserva el fallo como resultado de CI.
  });
}
