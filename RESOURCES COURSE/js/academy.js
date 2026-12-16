/**
 * ============================================================================
 * MOTOR CENTRAL DE ACADEMIA (RESOURCES COURSE/js/academy.js)
 * ----------------------------------------------------------------------------
 * Consolida en un único archivo reutilizable:
 *   1. Gestión de progreso versionado y respaldo (window.CursoProgress).
 *   2. Reanudación aislada por curso (data-course-id / #courseResumeLink).
 *   3. HUD secuencial progresivo (window.ACADEMY_HUD_SEQUENCE).
 *   4. Panel de aprendizaje, pistas, rúbrica y notas de arquitectura.
 *   5. Composición compartida de cabecera, temas y navegación de módulos.
 * ============================================================================
 */
/* ============================================================================
   Gestor de Progreso Versionado — CURSO_DESARROLLO_WEB
   Administra estados educativos (no_iniciado, estudiando, practicando,
   completado, dominado) y exportación/importación segura con validación.
   ============================================================================ */
(() => {
  "use strict";

  const PROGRESS_KEY = "curso_web_progress_v1";
  const VALID_STATES = Object.freeze(["no_iniciado", "visitado", "estudiando", "practicando", "completado", "dominado"]);
  const validId = id => typeof id === "string" && id.trim() && !Object.hasOwn(Object.prototype, id) && id !== "prototype";
  const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const validEntry = entry => isRecord(entry) && VALID_STATES.includes(entry.state);

  // Las bitácoras se guardan con sus claves y formato originales. Sus simuladores reproducen de nuevo cada acción al cargar.
  const gitStorageRules = [
    [/^curso_git_ficha_v1_(?:[1-9]\d?|fundamentos|intermedio|final|m02-(?:estados|atomicos|instantaneas|desorden|rastreo)|m03-05[a-e]|m04-06[a-f])$/, value => value === "completado"],
    [/^academy_project_evidence_v1_p(?:09|10|11|12|13|14)$/, value => { // Respalda evidencias de los proyectos locales conocidos.
      try { const data = JSON.parse(value); return isRecord(data) && Array.isArray(data.checked) && data.checked.length <= 4 && data.checked.every(id => /^criterio-[1-4]$/.test(id)) && typeof data.notes === 'string' && data.notes.length <= 12000; } catch { return false; } // Rechaza formatos ajenos.
    }],
    [/^curso_git_rescate_v1_(?:stash|reset|revert)$/, value => value === "completado"],
    [/^curso_git_leccion_v1_(?:[1-9]|1[0-3])$/, value => /^\d{1,2}$/.test(value)],
    [/^curso_git_ultimo_modulo$/, value => /^GIT y GITHUB\/(?:Fundamentos|Intermedio|Avanzado)\/\d{2}-[a-z0-9-]+\/index\.html$/.test(value)],
    [/^curso_git_rescue_center_v1$/, value => validJournal(value, 32, id => typeof id === "string" && /^[a-z-]{1,40}$/.test(id))],
    [/^curso_git_workflow_v1_(?:team|delivery)$/, value => validJournal(value, 100, item =>
      isRecord(item) && typeof item.role === "string" && typeof item.action === "string" &&
        (item.value === undefined || typeof item.value === "string"))],
    [/^curso_git_terminal_journal_v1$/, value => validJournal(value, 150, item =>
      typeof item === "string" ? item.length <= 512 :
        isRecord(item) && ["index.html", "app.js", "notas.txt"].includes(item.file) &&
          (item.value === null || (typeof item.value === "string" && item.value.length <= 4000)))],
  ];

  // Acota las listas antes de examinar las entradas. Los simuladores vuelven a validar transiciones al reconstruir la sesión.
  function validJournal(value, maxEntries, validItem) {
    try {
      const items = JSON.parse(value);
      return Array.isArray(items) && items.length <= maxEntries && items.every(validItem);
    } catch {
      return false;
    }
  }

  // Selecciona una regla antes de interpretar el dato. Una copia nunca restaura claves de sesión ajenas al piloto.
  function validGitValue(key, value) {
    const rule = gitStorageRules.find(([pattern]) => pattern.test(key));
    return Boolean(rule && typeof value === "string" && value.length <= 4_000_000 && rule[1](value));
  }

  // Solo incluye datos que existan y tengan un formato que los consumidores del curso pueden volver a leer.
  function readGitBackup() {
    const saved = {};
    try {
      for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);
        const ruleExists = gitStorageRules.some(([pattern]) => pattern.test(key));
        if (!ruleExists) continue;
        const value = localStorage.getItem(key);
        if (validGitValue(key, value)) saved[key] = value;
      }
    } catch {
      // Exportar el progreso académico sigue siendo posible aunque el acceso a una clave Git falle.
    }
    return saved;
  }

  function readStore() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { schemaVersion: 1, updatedAt: null, items: {} };
      const parsed = JSON.parse(raw);
      if (parsed?.schemaVersion === 1 && isRecord(parsed.items)) {
        parsed.items = Object.fromEntries(Object.entries(parsed.items).filter(([id, entry]) => validId(id) && validEntry(entry)));
        return parsed;
      }
    } catch {
      // Recupera estructura limpia si el JSON está corrupto
    }
    return { schemaVersion: 1, updatedAt: null, items: {} };
  }

  function writeStore(store) {
    try {
      store.updatedAt = new Date().toISOString();
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(store));
      return true;
    } catch {
      return false;
    }
  }

  function getItemState(id) {
    const store = readStore();
    return Object.hasOwn(store.items, id) ? store.items[id].state : "no_iniciado";
  }

  function setItemState(id, state, extra = {}) {
    if (!validId(id) || !VALID_STATES.includes(state)) return false;
    const store = readStore();
    store.items[id] = {
      ...store.items[id],
      ...extra,
      state,
      updatedAt: new Date().toISOString()
    };
    return writeStore(store);
  }

  function resetItem(id) {
    const store = readStore();
    if (Object.hasOwn(store.items, id)) {
      delete store.items[id];
      writeStore(store);
    }
  }

  function exportProgress() {
    const store = readStore();
    // La extensión es opcional para que lectores y respaldos de la versión 1 sigan siendo compatibles.
    const gitLocal = readGitBackup();
    if (Object.keys(gitLocal).length) store.gitLocal = gitLocal;
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progreso-curso-web-v1-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function validatePayload(data) {
    return isRecord(data) && data.schemaVersion === 1 && isRecord(data.items)
      && Object.entries(data.items).every(([id, entry]) => validId(id) && validEntry(entry))
      && (!Object.hasOwn(data, "gitLocal") || (isRecord(data.gitLocal) &&
        Object.entries(data.gitLocal).every(([key, value]) => validGitValue(key, value))));
  }

  // Los datos Git no tienen una marca de tiempo común. Importar solo claves ausentes evita sustituir una práctica en curso.
  function restoreGitBackup(values) {
    let restored = 0;
    let unavailable = 0;
    for (const [key, value] of Object.entries(values)) {
      try {
        if (localStorage.getItem(key) != null) continue;
        localStorage.setItem(key, value);
        restored += 1;
      } catch {
        // Las escrituras ya completadas permanecen y las claves faltantes se pueden reintentar con la misma copia.
        unavailable += 1;
      }
    }
    return { restored, unavailable };
  }

  async function importProgress(file) {
    if (!file) return { ok: false, message: "No se seleccionó archivo." };
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!validatePayload(parsed)) {
        return { ok: false, message: "Esquema JSON inválido o versión no compatible." };
      }
      const store = readStore();
      for (const [id, entry] of Object.entries(parsed.items)) {
        const local = store.items[id];
        if (!local || Date.parse(entry.updatedAt) > (Date.parse(local.updatedAt) || 0)) {
          store.items[id] = entry;
        }
      }
      if (!writeStore(store)) return { ok: false, message: "No se pudo guardar el progreso en este navegador." };
      const { restored, unavailable } = restoreGitBackup(parsed.gitLocal ?? {});
      if (unavailable) {
        return { ok: false, message: "El progreso general se guardó. " + restored +
          " registros Git se restauraron y " + unavailable + " quedaron pendientes." };
      }
      return { ok: true, count: Object.keys(parsed.items).length + restored };
    } catch {
      return { ok: false, message: "El archivo no contiene JSON válido." };
    }
  }

  window.CursoProgress = {
    VALID_STATES,
    readStore,
    getItemState,
    setItemState,
    resetItem,
    exportProgress,
    importProgress
  };
})();


/**
 * ==========================================================================
 * CONTROLADOR DE REANUDACIÓN REUTILIZABLE (RESOURCES COURSE/academy/course-resume.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Registra el último módulo visitado de un curso y activa el botón de
 *   reanudación en su índice principal sin duplicar scripts por curso.
 *
 * Responsabilidades:
 *   1. Guardar título y ruta relativa cuando `<body>` declara `data-course-module`
 *      o `data-hc-module`.
 *   2. Restaurar y mostrar `#courseResumeLink` o `#hcResumeLink` en la portada.
 *
 * Dependencias y almacenamiento:
 *   - `localStorage`: usa la clave declarada en `data-course-resume-key` o
 *     una clave independiente derivada de `data-course-id`.
 * ==========================================================================
 */

const ACADEMY_TECH_ICON_FILES = Object.freeze({ git: 'git.svg', html: 'html5.svg', css: 'css3.svg', js: 'js.svg', node: 'node.svg' }); // Fuente única de las marcas locales del motor.

// Comparte la marca local del curso en todas las barras, sin depender de servicios externos.
function setAcademyCoursePortalIcon(link, root, technology) { // Recibe el enlace y la raíz del repositorio.
    const icon = ACADEMY_TECH_ICON_FILES[technology]; // Selecciona la tecnología activa.
    link.textContent = 'Portal del curso'; // Conserva el nombre accesible sin emojis genéricos.
    if (!icon) return; // Evita asignar una marca incorrecta a tecnologías no registradas.
    const image = document.createElement('img'); // Crea un icono decorativo nativo.
    image.src = new URL('RESOURCES%20COURSE/assets/icons/' + icon, root).href; // Resuelve la ruta también en file://.
    image.alt = ''; // El texto del enlace ya identifica el destino.
    image.width = 16; // Mantiene el tamaño uniforme.
    image.height = 16; // Conserva la proporción del icono.
    image.className = 'course-nav-icon course-tech-mark'; // Reutiliza el estilo existente.
    link.prepend(image, ' '); // Coloca la marca antes del nombre.
}

// Construye un icono SVG en línea con trazo currentColor para funcionar sin bloqueos CORS incluso bajo file://.
function createAcademyInlineSvgIcon(iconFile, extraClass = 'academy-card-icon') {
    const shapes = {
        'ui-home.svg': '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
        'ui-book.svg': '<path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0 0 4h14"/><path d="M8 7h8M8 11h6"/>',
        'ui-clipboard.svg': '<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m9 14 2 2 4-4"/>',
        'ui-lab.svg': '<path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3"/><path d="M8 15h8" stroke-width="1.5"/><circle cx="10" cy="18" r="1" fill="currentColor" stroke="none"/><circle cx="14" cy="17" r=".8" fill="currentColor" stroke="none"/>',
        'ui-folder.svg': '<path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11H3z"/>'
    };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', extraClass);
    svg.innerHTML = shapes[iconFile] || '';
    return svg;
}

// Utiliza una sola silueta SVG en línea que hereda el acento de cualquier curso incluso en file://.
function setAcademyLaboratoryIcon(link, root, label = 'Laboratorios', iconFile = 'ui-lab.svg') { // Recibe el enlace, la raíz, el texto accesible y el icono SVG.
    link.textContent = label; // Sustituye el emoji sin perder el nombre del destino.
    link.prepend(createAcademyInlineSvgIcon(iconFile), ' '); // Sitúa el icono SVG antes de la etiqueta.
}

// Traduce los pictogramas decorativos a una etiqueta estable y un icono SVG en línea de la plantilla.
function setAcademyNavigationSymbol(link, root, technology) {
    const label = link.textContent.trim().replace(/^(?:🏠|📚|📘|🧩|🧪|✅|🚀|📋|🎨|⬅️?|←)\s*/u, '').replace(/\s*(?:➡️?|→)$/u, ''); // Retira únicamente los pictogramas y flechas de texto del menú.
    const icons = {
        'Portal principal': 'ui-home.svg',
        'Documentación': 'ui-book.svg',
        'Apuntes': 'ui-book.svg',
        'Ejercicios': 'ui-clipboard.svg',
        'Proyectos': 'ui-folder.svg',
        'Todos los proyectos': 'ui-folder.svg',
        'Exhibición de proyectos': 'ui-folder.svg', // Conserva la marca de los accesos finales declarados.
        'Centro de laboratorios': 'ui-lab.svg', // Utiliza el matraz local del centro.
        'Guía de ejercicios': 'ui-clipboard.svg', // Marca el acceso al índice de prácticas.
        'Abrir práctica': 'ui-folder.svg',
        'Abrir proyecto': 'ui-folder.svg',
        'HTML puro': 'ui-folder.svg',
        'Ver demostración': 'ui-lab.svg',
        'Rúbrica': 'ui-clipboard.svg',
        'Guía': 'ui-book.svg',
        'Guía PDF': 'ui-book.svg'
    }; // Reutiliza activos locales.
    const paths = { 'Anterior': 'M13 5l-7 7 7 7v-5h7v-4h-7z', 'Siguiente': 'M11 5l7 7-7 7v-5H4v-4h7z', 'Evaluaciones': 'M5 3h14v18H5z M8 11l3 3 5-6-1.5-1.3-3.6 4.3-1.5-1.5z' }; // Siluetas compactas para los destinos restantes.
    if (label === 'Portal del curso') { // Mantiene el logotipo de la tecnología, no una casa genérica.
        if (!link.querySelector('img')) setAcademyCoursePortalIcon(link, root, technology); // Reutiliza el constructor aprobado.
        return; // Evita duplicar la marca.
    }
    if (label === 'Laboratorios') { // Mantiene el matraz y el contraste temático.
        if (!link.querySelector('svg, .academy-lab-mark')) setAcademyLaboratoryIcon(link, root); // Conserva el contrato del centro.
        return; // Evita duplicar el matraz.
    }
    const resolvedIcon = icons[label]
        || (label.startsWith('Índice de ejercicios') ? 'ui-clipboard.svg' : '')
        || (label.startsWith('Índice de laboratorios') ? 'ui-lab.svg' : '')
        || (label.startsWith('Índice de proyectos') ? 'ui-folder.svg' : '');
    const resolvedPath = paths[label]
        || (/^(?:Anterior:|←)/u.test(label) ? paths['Anterior'] : '')
        || (/^(?:Siguiente:|Siguiente curso:|Comenzar |→)/u.test(label) ? paths['Siguiente'] : '');
    if (!resolvedIcon && !resolvedPath) return; // No altera títulos de actividades ni enlaces ajenos.
    if (link.querySelector('img,svg,.academy-lab-mark,.academy-nav-symbol')) return; // Respeta los iconos existentes.
    link.textContent = label; // Conserva un nombre accesible sin emojis.
    if (resolvedIcon) { // Los recursos compartidos heredan el color del enlace en HTTP y file://.
        link.prepend(createAcademyInlineSvgIcon(resolvedIcon), ' '); // Coloca el SVG en línea antes de la etiqueta.
    } else { // Los tres símbolos simples no requieren dependencias externas.
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); // Crea un SVG decorativo.
        svg.setAttribute('viewBox', '0 0 24 24'); // Conserva la proporción.
        svg.setAttribute('width', '18'); svg.setAttribute('height', '18'); // Mantiene el tamaño común.
        svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false'); // Excluye el pictograma del foco.
        svg.setAttribute('class', 'academy-card-icon'); // Reutiliza la alineación existente.
        const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path'); // Crea la silueta.
        shape.setAttribute('d', resolvedPath); shape.setAttribute('fill', 'currentColor'); shape.setAttribute('fill-rule', 'evenodd'); // Hereda el contraste del texto.
        svg.appendChild(shape); link.prepend(svg, ' '); // Conserva el nombre accesible del enlace.
    }
}

// Constructor común de enlaces: conserva el texto, el destino y la clase de cada superficie.
function createAcademyNavigationLink(href, label, className, title = '') {
    const link = document.createElement('a'); // Utiliza navegación nativa accesible.
    link.className = className; // Aplica la apariencia del componente consumidor.
    link.href = href; // Mantiene rutas locales y parámetros.
    link.textContent = label; // Nunca interpreta etiquetas como HTML.
    if (title) link.title = title; // Conserva el nombre del destino cuando se declara.
    return link;
}

// Enlace inferior compartido: conserva exactamente la presentación original de HTML.
function createAcademyHudLink(href, text, iconName, repoPrefix, title = '') {
    const a = createAcademyNavigationLink(href, '', 'academy-hud-btn', title); // Comparte el enlace base sin duplicar la etiqueta.
    if (iconName === "ui-lab.svg" || iconName === "ui-folder.svg") { // Los índices de laboratorios y proyectos usan la misma marca temática.
        setAcademyLaboratoryIcon(a, new URL(repoPrefix, location.href), text, iconName); // Conserva la etiqueta del índice.
        return a; // Evita añadir dos veces el texto.
    }
    if (iconName) {
        const img = document.createElement("img"); // Crea la marca SVG decorativa.
        img.src = `${repoPrefix}RESOURCES%20COURSE/assets/icons/${iconName}`; // Ruta centralizada en RESOURCES COURSE.
        img.alt = ""; // Decorativa: el texto adyacente describe el enlace.
        img.width = 16; // Anchura fija para evitar saltos de diseño.
        img.height = 16; // Altura fija proporcional 1:1.
        img.className = "academy-card-icon"; // Aplica tamaño y alineación uniforme.
        a.appendChild(img); // Inserta el icono antes del texto.
    }
    a.appendChild(document.createTextNode(text)); // Añade texto plano seguro sin innerHTML.
    if (!iconName) setAcademyNavigationSymbol(a, new URL(repoPrefix || './', location.href)); // Aplica flechas e iconos SVG en línea a Anterior/Siguiente.
    return a; // Devuelve el elemento <a> listo para montar.
}

// La barra original de HTML es la referencia visual para todos los cursos.
function createAcademyDock(label, ariaLabel, isModule = false) {
    const nav = document.createElement('nav'); // Crea una región de navegación semántica.
    nav.className = isModule ? 'academy-module-dock' : 'academy-hud'; // Conserva los dos formatos originales de HTML.
    nav.setAttribute('aria-label', ariaLabel); // Identifica la región inferior.
    const title = document.createElement('span'); // Identifica la actividad.
    title.className = 'academy-hud-title'; // Conserva el estilo original.
    title.textContent = label; // Inserta texto seguro.
    nav.appendChild(title); // Sitúa el título antes de los destinos.
    if (!isModule) return { nav, group: nav }; // En las actividades HTML originales los enlaces son hijos directos.
    const group = document.createElement('div'); // Los módulos conservan la agrupación original.
    group.className = 'jr-nav-right'; // Reutiliza la distribución de módulos.
    nav.appendChild(group); // Inserta la agrupación.
    return { nav, group };
}

/* Cabecera de los índices: un solo contrato para todas las tecnologías. */
(() => {
    'use strict';
    if (typeof document === 'undefined' || !document.currentScript?.src) return; // Omite las pruebas sin navegador.
    const root = new URL('../../', document.currentScript.src); // Funciona con Pages, HTTP local y file://.
    const technology = document.body?.dataset.tech; // Selecciona únicamente cursos conocidos.
    const folders = { git: 'GIT y GITHUB', html: 'HTML', css: 'CSS', js: 'JAVASCRIPT', node: 'NODE' }; // Rutas públicas de los cinco cursos.
    const view = document.documentElement.dataset.academyView || ''; // La misma vista determina el componente.
    if (!folders[technology] || !['course-index', 'exercise-index', 'assessment-compact', 'project-index'].includes(view)) return; // Los centros de laboratorios ya tienen su montaje compartido.
    const menu = document.querySelector('main > header .academy-topbar > nav.academy-pill-nav'); // Conserva otras barras y selectores de nivel.
    if (!menu || menu.dataset.academyIndexNav === 'true') return; // Monta exactamente una vez.
    const courseRoot = new URL(folders[technology] + '/', root); // Resuelve la raíz de la tecnología.
    const routes = [
        [new URL('index.html', root), 'Portal principal'],
        [new URL('index.html', courseRoot), 'Portal del curso'],
        [new URL('Documentacion/index.html', courseRoot), 'Documentación'],
        [new URL('Ejercicios/index.html', courseRoot), 'Ejercicios'],
        [new URL('Evaluaciones/index.html', courseRoot), 'Evaluaciones'],
        [new URL('Laboratorios/index.html', courseRoot), 'Laboratorios'],
        [new URL('Proyectos/index.html', courseRoot), 'Proyectos']
    ]; // Mismos destinos y orden que el centro de laboratorios.
    const active = new URL(location.href); // Identifica la sección activa sin depender de consultas.
    active.search = ''; active.hash = '';
    if (active.pathname.endsWith('/')) active.pathname += 'index.html';
    menu.replaceChildren(...routes.map(([destination, label]) => {
        const link = createAcademyNavigationLink(destination.href, label, 'academy-pill-btn'); // Usa el constructor global.
        setAcademyNavigationSymbol(link, root, technology); // Aplica el mismo icono local en cada vista.
        if (destination.href === active.href) link.setAttribute('aria-current', 'page'); // Comunica la sección actual.
        return link;
    }));
    menu.setAttribute('aria-label', 'Recursos del curso'); // Nombre accesible uniforme.
    menu.dataset.academyIndexNav = 'true'; // Marca verificable por las pruebas de navegador.
    if (view === 'course-index') { // Enriquece las cinco portadas sin sustituir contenido.
        const main = menu.closest('main'); // Localiza el contenedor de la portada.
        const hero = main?.querySelector(':scope > header .academy-hero'); // Conserva título y descripción existentes.
        const sections = [...(main?.querySelectorAll(':scope > section') || [])]; // Recorre únicamente secciones originales.
        if (hero) { // Añade una identidad visual sin alterar el texto.
            const brand = document.createElement('img'); // Crea la marca tecnológica decorativa.
            brand.src = new URL('RESOURCES%20COURSE/assets/icons/' + ACADEMY_TECH_ICON_FILES[technology], root).href; // Funciona también sin conexión.
            brand.alt = ''; // El encabezado existente identifica el curso.
            brand.width = brand.height = 96; // Reserva espacio antes de cargar.
            brand.className = 'academy-course-hero-mark'; // Aplica la geometría compartida.
            hero.appendChild(brand); // Conserva intactos los nodos de información.
        }
        const contents = document.createElement('nav'); // Crea accesos internos a las secciones reales.
        contents.className = 'academy-course-contents'; // Reutiliza una estructura compacta adaptable.
        contents.setAttribute('aria-label','Secciones de la guía del curso'); // Diferencia accesos internos de recursos.
        for (const [index,section] of sections.entries()) { // Respeta el orden original de lectura.
            const heading = section.querySelector('h2'); // Obtiene el nombre existente de la sección.
            if (!heading) continue; // No inventa secciones sin encabezado.
            if (!heading.id) heading.id = 'academy-course-section-' + (index + 1); // Conserva los identificadores históricos.
            const link = createAcademyNavigationLink('#' + heading.id, heading.textContent.trim(), 'academy-pill-btn'); // Enlaza el encabezado real.
            contents.appendChild(link); // Añade acceso directo sin ocultar la sección.
        }
        if (contents.childElementCount) main.querySelector(':scope > header').after(contents); // Coloca la orientación antes de la guía.
        // El explorador trabaja sobre las tarjetas existentes: no duplica datos ni modifica el progreso.
        const moduleSection = sections.find(section => section.querySelector('.course-module-grid [data-course-progress]')); // Identifica el índice curricular real.
        const groups = [...(moduleSection?.querySelectorAll('.course-module-grid') || [])].map(grid => { // Conserva la agrupación original.
            const cards = [...grid.children].filter(card => card.querySelector('[data-course-progress]')); // Excluye recursos que no representan módulos.
            const heading = grid.previousElementSibling?.matches('.git-level-heading') ? grid.previousElementSibling : null; // Asocia el encabezado inmediatamente anterior.
            return { grid, cards, heading }; // Retiene referencias a nodos sin reconstruirlos.
        }).filter(group => group.cards.length); // Omite listas que no pertenecen al itinerario.
        if (groups.length) {
            const first = groups[0].cards[0].querySelector('a[href]'); // Obtiene el primer módulo publicado, no una ruta inventada.
            const resume = hero?.querySelector('#courseResumeLink, #hcResumeLink, [data-git-resume]'); // Respeta los tres contratos históricos.
            const actionRow = resume?.parentElement; // Mantiene intacto el enlace que administra la reanudación.
            if (first && actionRow) {
                actionRow.classList.add('academy-course-actions'); // Aplica la distribución común de acciones.
                const start = createAcademyNavigationLink(first.href, 'Empezar desde Fundamentos', 'academy-pill-btn academy-course-start'); // Añade una acción incluso sin historial.
                actionRow.prepend(start); // Sitúa inicio antes de continuar.
            }
            const explorer = document.createElement('div'); // Crea una región de herramientas sin un formulario que recargue.
            explorer.className = 'academy-module-explorer'; // Activa únicamente el diseño de portadas.
            explorer.setAttribute('role', 'search'); // Identifica la herramienta de búsqueda.
            explorer.setAttribute('aria-label', 'Explorar módulos del curso'); // Diferencia la búsqueda del resto de la página.
            const searchLabel = document.createElement('label'); // Asocia la descripción al campo que contiene.
            searchLabel.textContent = 'Buscar por tema o competencia'; // Explica qué contenido se consulta.
            const search = document.createElement('input'); // Usa un control nativo de teclado y móvil.
            search.type = 'search'; // Ofrece semántica y borrado nativos.
            search.placeholder = 'Ej. funciones, formularios…'; // Sugiere palabras sin sustituir la etiqueta.
            searchLabel.append(search); // Asocia etiqueta y control.
            const levelLabel = document.createElement('label'); // Agrupa la segunda dimensión de búsqueda.
            levelLabel.textContent = 'Nivel de aprendizaje'; // Identifica el filtro.
            const level = document.createElement('select'); // Conserva navegación nativa con teclado.
            for (const [value,label] of [['','Todos los niveles'],['fundamentos','Fundamentos'],['intermedio','Intermedio'],['avanzado','Avanzado']]) {
                const option = document.createElement('option'); // Representa cada opción válida.
                option.value = value; // Mantiene un identificador estable para comparar.
                option.textContent = label; // Muestra el nombre legible.
                level.append(option); // Agrega la opción al control.
            }
            levelLabel.append(level); // Asocia la etiqueta con el selector.
            const clear = document.createElement('button'); // Crea una acción accesible para restablecer.
            clear.type = 'button'; // Impide enviar formularios ajenos.
            clear.className = 'academy-pill-btn'; // Reutiliza la apariencia de controles.
            clear.textContent = 'Limpiar filtros'; // Explica el efecto.
            const status = document.createElement('p'); // Reserva una región para el recuento y el estado vacío.
            status.setAttribute('role','status'); // Anuncia cambios sin mover el foco.
            const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(); // Ignora mayúsculas y tildes en las búsquedas.
            const total = groups.reduce((count,group) => count + group.cards.length,0); // Cuenta módulos reales sin confundirlos con dominio.
            const apply = () => {
                const words = normalize(search.value).split(/\s+/).filter(Boolean); // Permite buscar varios términos en cualquier orden.
                let visible = 0; // Acumula únicamente coincidencias.
                for (const {grid,cards,heading} of groups) {
                    let count = 0; // Cuenta coincidencias del nivel.
                    for (const card of cards) {
                        const tag = card.querySelector('[data-level]')?.dataset.level || ''; // Lee el nivel pedagógico declarado.
                        const haystack = normalize([card.querySelector('.academy-card-title')?.textContent,card.querySelector('.academy-card-description')?.textContent].filter(Boolean).join(' ')); // Busca título y competencia sin depender del progreso.
                        const match = (!level.value || level.value === tag) && words.every(word => haystack.includes(word)); // Combina filtros de forma acumulativa.
                        card.hidden = !match; // Retira resultados no coincidentes sin eliminar información.
                        if (match) count++; // Conserva el número de tarjetas visibles.
                    }
                    grid.hidden = count === 0; // Evita cuadrículas vacías.
                    if (heading) heading.hidden = count === 0; // Oculta temporalmente el encabezado de un nivel sin coincidencias.
                    visible += count; // Actualiza el total de resultados.
                }
                status.textContent = visible ? visible + ' de ' + total + ' módulos publicados' : 'No hay módulos que coincidan. Cambia la búsqueda o limpia los filtros.'; // Informa sin confundir búsqueda con aprobación.
            };
            const reset = () => { search.value = ''; level.value = ''; apply(); }; // Restaura todas las tarjetas sin tocar almacenamiento.
            search.addEventListener('input',apply); // Actualiza coincidencias al escribir.
            level.addEventListener('change',apply); // Actualiza al elegir nivel.
            clear.addEventListener('click',() => { reset(); search.focus(); }); // Devuelve el foco al campo tras limpiar.
            for (const link of moduleSection.querySelectorAll('nav a[href^="#"]')) {
                link.addEventListener('click',reset); // Restablece filtros para que los saltos a niveles siempre tengan destino visible.
            }
            explorer.append(searchLabel,levelLabel,clear,status); // Mantiene orden de tabulación lógico.
            const moduleHeading = moduleSection.querySelector(':scope > .academy-topbar'); // Localiza la cabecera original del índice.
            if (moduleHeading) moduleHeading.after(explorer); // Sitúa las herramientas antes de las tarjetas.
            else moduleSection.prepend(explorer); // Mantiene acceso aun sin cabecera convencional.
            apply(); // Presenta el inventario inicial completo.
        }

    }
    if (view === 'assessment-compact' || view === 'course-index') { // Completa las portadas que carecen de selector cruzado.
        const switcher = document.createElement('nav'); // Crea una región independiente de los recursos internos.
        switcher.className = 'academy-course-switcher'; // Reutiliza el componente existente.
        switcher.setAttribute('aria-label', 'Cambiar de curso'); // Identifica el propósito del grupo.
        const names = {git:['Git y GitHub','git.svg'],html:['HTML5','html5.svg'],css:['CSS3','css3.svg'],js:['JavaScript','js.svg'],node:['Node.js','node.svg']}; // Marcas locales de los cinco cursos.
        for (const [id,folder] of Object.entries(folders)) { // Conserva el orden de aprendizaje.
            const [name,icon] = names[id]; // Recupera nombre y marca de destino.
            const destination = new URL(folder + (view === 'assessment-compact' ? '/Evaluaciones/index.html' : '/index.html'),root); // Mantiene la sección actual.
            const link = createAcademyNavigationLink(destination.href,name,'academy-course-pill'); // Usa el constructor común.
            link.dataset.tech = id; // Aplica el color del destino.
            if (id === technology) link.setAttribute('aria-current','page'); // Identifica el curso actual.
            const img = document.createElement('img'); // Crea la marca decorativa.
            img.src = new URL('RESOURCES%20COURSE/assets/icons/' + icon,root).href; // Resuelve la imagen local.
            img.alt = ''; // Evita repetir el nombre accesible.
            img.width = img.height = 18; // Mantiene una geometría uniforme.
            link.prepend(img); // Alinea marca y nombre.
            switcher.appendChild(link); // Añade el destino sin modificar los recursos existentes.
        }
        menu.parentElement.after(switcher); // Sitúa el selector entre recursos y portada.
    }
})();
 
/* Navegación superior universal de actividades: independiente del catálogo de cada curso. */
(() => {
    'use strict'; // Evita asignaciones globales accidentales.
    if (typeof window === 'undefined' || typeof document === 'undefined') return; // Compatible con las pruebas Node.
    window.AcademyPracticeNavigation = Object.freeze({ // Expone un contrato único para los controladores de curso.
        mount({ coursePrefix, repoPrefix, previous, following, documentation = 'Documentacion/index.html', sequence = [], index = -1, hud = null, category = 'Actividades', previousItem = null, followingItem = null }) { // Recibe los destinos ya resueltos por el catálogo.
            if (typeof document.querySelector !== 'function') return; // Omite entornos sin DOM completo.
            let menu = document.querySelector('[data-academy-practice-nav]'); // Localiza la barra histórica.
            if (!menu && hud && sequence[index]) { // Migra actividades registradas sin cabecera declarativa.
                menu = document.createElement('nav'); // Crea una región semántica, sin tocar el simulador.
                menu.dataset.academyPracticeNav = ''; // Usa el mismo contrato que las demás actividades.
                document.body.prepend(menu); // Deja disponible la navegación desde el inicio.
            }
            if (!menu || menu.dataset.mounted) return; // Impide montajes duplicados.
            const root = new URL(repoPrefix || './', location.href); // Resuelve los activos locales una sola vez.
            const technology = document.body.dataset.tech || (decodeURIComponent(location.pathname).includes('/GIT y GITHUB/') ? 'git' : ''); // Mantiene el tema del curso.
            const makeLink = (href, label, compact = false) => { // Comparte enlaces e iconos de la academia.
                const link = createAcademyNavigationLink(href, label, 'academy-pill-btn', label); // Conserva destino y ayuda al pasar el puntero.
                setAcademyNavigationSymbol(link, root, technology); // Inserta el pictograma local accesible.
                if (compact) { // Permite ocultar solo la etiqueta visual sin perder el nombre accesible.
                    const text = document.createElement('span'); // Contiene la etiqueta legible.
                    text.className = 'academy-practice-nav-label'; // El CSS controla su visibilidad según el ancho.
                    text.textContent = label; // Mantiene el nombre sin emojis.
                    for (const child of [...link.childNodes]) if (child.nodeType === 3) child.remove(); // Retira únicamente el texto duplicado.
                    link.append(text); // Conserva los iconos existentes y su orden.
                    link.setAttribute('aria-label', label); // Nombra explícitamente los enlaces compactos.
                }
                return link; // Devuelve el enlace nativo con su destino intacto.
            };
            const registry = window.ACADEMY_PORTAL_REGISTRY; // Reutiliza los nombres y niveles oficiales.
            const folders = {git:'GIT y GITHUB',html:'HTML',css:'CSS',js:'JAVASCRIPT',node:'NODE'}; // Rutas canónicas de los cinco cursos.
            const courseName = registry?.navigation.find(item => item.id === technology)?.title || 'Curso'; // Identidad de la tecnología activa.
            const courseRoot = new URL(coursePrefix || './', location.href); // Resuelve las rutas de las actividades.
            const routeFor = item => item?.route || item?.path; // Admite ambos formatos históricos.
            const labelFor = item => { // Prefiere nombres completos a etiquetas genéricas como Lab 01.
                const path = routeFor(item); // Lee la ruta registrada.
                const resource = registry?.resources.find(entry => entry.courseId === technology && entry.href === folders[technology] + '/' + path); // Busca la ficha oficial.
                return resource?.title || item.label; // Conserva el nombre declarado si no hay ficha adicional.
            };
            const toggle = document.createElement('button'); // Control accesible de expansión lateral.
            toggle.type = 'button'; // No envía formularios de las prácticas.
            toggle.className = 'academy-activity-rail-toggle'; // Activa el estilo de la barra lateral.
            toggle.setAttribute('aria-controls', 'academy-activity-rail-links'); // Relaciona botón y menú.
            const toggleLabel = document.createElement('span'); // Mantiene un nombre visible al expandir.
            toggleLabel.className = 'academy-activity-rail-label'; // Permite ocultar el texto sin perder accesibilidad.
            toggleLabel.textContent = 'Menú del curso'; // Nombra la función del control.
            const toggleIcon = document.createElement('span'); // Dibuja el símbolo de panel lateral sin depender de recursos nuevos.
            toggleIcon.className = 'academy-activity-rail-symbol'; // CSS representa el panel plegable.
            toggleIcon.setAttribute('aria-hidden', 'true'); // El texto del botón comunica su propósito.
            toggle.append(toggleIcon, toggleLabel); // Agrupa el icono y el nombre.
            const links = document.createElement('div'); // Aloja todos los accesos generales.
            links.id = 'academy-activity-rail-links'; // Identificador estable para aria-controls.
            links.className = 'academy-activity-rail-links'; // Aplica la disposición vertical compartida.
            const routes = [[repoPrefix + 'index.html', 'Portal principal'], [coursePrefix + 'index.html', 'Portal del curso'], ...[[documentation,'Documentación'],['Ejercicios/index.html','Ejercicios'],['Evaluaciones/index.html','Evaluaciones'],['Laboratorios/index.html','Laboratorios'],['Proyectos/index.html','Proyectos']].map(([route,label]) => [coursePrefix + route,label])]; // Conserva todos los destinos originales.
            for (const [href,label] of routes) { // Construye enlaces reales con los iconos oficiales.
                const link = makeLink(href,label,true); // Mantiene etiquetas accesibles en modo reducido.
                if (label === category || (category === 'Actividades' && label === 'Ejercicios')) link.setAttribute('aria-current','location'); // Marca la sección activa, no una página inexistente.
                links.append(link); // Respeta el orden de navegación.
            }
            const switcher = document.createElement('div'); // Separa el cambio de tecnología de los recursos del curso.
            switcher.className = 'academy-activity-course-switch'; // Reutiliza el espacio lateral expandido.
            const switchTitle = document.createElement('p'); // Identifica el grupo de tecnologías.
            switchTitle.className = 'academy-course-switch-title'; // Aplica una jerarquía discreta.
            switchTitle.textContent = 'Cambiar de curso'; // Comunica el propósito del grupo.
            const courseList = document.createElement('div'); // Agrupa los accesos visuales.
            courseList.className = 'academy-course-switch-grid'; // Distribuye enlaces con marca propia.
            courseList.setAttribute('role','group'); // Identifica el conjunto de destinos relacionados.
            courseList.setAttribute('aria-label','Cambiar de curso'); // Proporciona un nombre accesible.
            for (const item of registry?.navigation || []) { // Reutiliza los cursos registrados.
                if (!folders[item.id]) continue; // Excluye filtros y destinos no correspondientes a cursos.
                const link = document.createElement('a'); // Mantiene navegación nativa por enlaces.
                link.href = new URL(folders[item.id] + '/index.html',root).href; // Resuelve el portal incluso sin conexión.
                link.className = 'academy-course-switch-card'; // Evita los estilos de botón de la barra histórica.
                link.dataset.tech = item.id; // Hereda los tokens de color oficiales de cada tecnología.
                link.setAttribute('aria-label',item.title); // Conserva el nombre en el modo de iconos.
                link.title = item.title; // Ofrece información al situar el puntero.
                if (item.id === technology) link.setAttribute('aria-current','true'); // Identifica el curso actual.
                const icon = document.createElement('img'); // Reutiliza el logotipo oficial local.
                icon.src = new URL('RESOURCES%20COURSE/assets/icons/' + item.icons[0],root).href; // Evita recursos externos.
                icon.alt = ''; // El texto adyacente ya comunica la identidad.
                icon.width = icon.height = 20; // Mantiene una geometría uniforme.
                icon.className = 'academy-course-switch-icon'; // Conserva la alineación del logotipo.
                const label = document.createElement('span'); // Mantiene el nombre visible en el menú expandido.
                label.className = 'academy-course-switch-text'; // Aplica el estilo de cada tecnología.
                label.textContent = item.title; // Utiliza el nombre registrado sin interpretar HTML.
                link.append(icon,label); // Agrupa marca y nombre en un solo enlace.
                courseList.append(link); // Respeta el orden formativo.
            }
            switcher.append(switchTitle,courseList); // Sustituye el formulario por destinos directos.
            links.append(switcher); // Solo se muestra completo al expandir.
            const setExpanded = expanded => { // Sincroniza el estado visual y accesible.
                menu.classList.toggle('is-expanded',expanded); // Cambia el ancho sin duplicar los enlaces.
                toggle.setAttribute('aria-expanded',String(expanded)); // Comunica el estado del menú.
                toggle.setAttribute('aria-label',expanded ? 'Contraer menú del curso' : 'Expandir menú del curso'); // Describe la siguiente acción.
            };
            toggle.addEventListener('click', () => setExpanded(!menu.classList.contains('is-expanded'))); // Alterna el panel.
            menu.addEventListener('keydown', event => { // Permite cerrar desde el propio menú.
                if (event.key !== 'Escape' || !menu.classList.contains('is-expanded')) return; // Respeta las demás teclas.
                event.preventDefault(); // Evita acciones simultáneas.
                setExpanded(false); // Contrae la barra.
                toggle.focus(); // Devuelve el foco al activador.
            });
            document.addEventListener('click', event => { // Cierra el panel al pulsar fuera.
                if (menu.classList.contains('is-expanded') && !menu.contains(event.target)) setExpanded(false); // No interfiere con los enlaces internos.
            });
            menu.classList.remove('academy-practice-compact'); // Retira la distribución horizontal anterior.
            menu.classList.add('academy-practice-menu','academy-activity-rail'); // Activa el menú lateral universal.
            menu.setAttribute('aria-label','Recursos del curso'); // Mantiene la región accesible.
            menu.prepend(toggle,links); // Conserva cualquier recurso específico que existiera.
            setExpanded(false); // Inicia en formato compacto.
            const pager = document.createElement('nav'); // Separa la progresión del menú de recursos.
            pager.className = 'academy-practice-pager academy-activity-selector-bar'; // Activa la distribución centrada.
            pager.setAttribute('aria-label','Navegación entre actividades'); // Identifica el selector superior.
            const breadcrumb = document.createElement('p'); // Muestra la ubicación sin duplicar botones.
            breadcrumb.className = 'academy-activity-breadcrumb'; // Aplica una jerarquía discreta.
            breadcrumb.textContent = courseName + ' / ' + category; // Identifica curso y tipo de actividad.
            pager.append(breadcrumb); // Sitúa el contexto antes de los controles.
            const makePagerLink = (route, direction, item) => { // Construye el enlace superior sin cambiar la ruta curricular.
                const link = makeLink(coursePrefix + route, direction, true); // Reutiliza el icono y la semántica de navegación.
                const name = item?.label ? labelFor(item) : ''; // Recupera el título oficial cuando está disponible.
                if (!name) return link; // Conserva la flecha si no existe un título verificado.
                const destination = document.createElement('span'); // Separa el destino de la dirección.
                destination.className = 'academy-pager-destination'; // Permite adaptar el título mediante la plantilla.
                destination.textContent = name; // Inserta texto sin interpretar HTML.
                link.append(destination); // Añade el nombre a la acción existente.
                link.classList.add('academy-pager-named');
                link.dataset.direction = direction.toLowerCase(); // Identifica el sentido para ordenar el icono. // Identifica los enlaces con destino confirmado.
                link.setAttribute('aria-label', direction + ': ' + name); // Comunica la dirección y el destino al lector.
                link.title = direction + ': ' + name; // Conserva el título completo como ayuda adicional.
                return link; // Devuelve el enlace nativo.
            };
            if (previous) pager.append(makePagerLink(previous,'Anterior',sequence.find(item => routeFor(item) === previous) || previousItem)); // Conserva el destino previo real. // Respeta el comienzo del itinerario.
            const selector = document.createElement('div'); // Agrupa el selector y su acción explícita.
            selector.className = 'academy-activity-selector'; // Adapta su ancho al espacio disponible.
            const selectLabel = document.createElement('label'); // Identifica la posición, no el progreso conseguido.
            selectLabel.htmlFor = 'academy-activity-select'; // Asocia el nombre a la lista.
            const categoryName = category === 'Proyectos' ? 'Proyecto' : category === 'Laboratorios' ? 'Laboratorio' : 'Actividad'; // Las evaluaciones y ejercicios comparten secuencia.
            selectLabel.textContent = index >= 0 ? categoryName + ' ' + (index + 1) + ' de ' + sequence.length : 'Elegir actividad'; // Calcula la posición real.
            const select = document.createElement('select'); // Usa un control nativo accesible.
            select.id = selectLabel.htmlFor; // Vincula la etiqueta.
            let previousLevel = ''; // Conserva el orden original aunque cambien los niveles.
            let group = null; // Aloja las opciones del nivel actual.
            for (const [position,item] of sequence.entries()) { // Recorre el itinerario sin reordenarlo.
                const route = routeFor(item); // Obtiene la ruta del paso.
                if (!route) continue; // No crea destinos inexistentes.
                const resource = registry?.resources.find(entry => entry.courseId === technology && entry.href === folders[technology] + '/' + route); // Recupera metadatos pedagógicos.
                const level = route.match(/(?:Fundamentos|Intermedio|Avanzado)/i)?.[0] || resource?.exhibition?.level || resource?.tag || item.label.match(/(?:Fundamentos|Intermedio|Avanzado)/i)?.[0] || 'Otras actividades'; // Usa el nivel declarado.
                const normalized = /^(fundamentos|intermedio|avanzado)$/i.test(level) ? level[0].toUpperCase()+level.slice(1).toLowerCase() : 'Otras actividades'; // Evita encabezados de grupo no pedagógicos.
                if (normalized !== previousLevel) { // Inicia grupo cuando cambia el nivel, sin alterar el recorrido.
                    group = document.createElement('optgroup'); // Agrupa semánticamente las opciones.
                    group.label = normalized; // Nombra el nivel.
                    select.append(group); // Inserta el grupo en orden.
                    previousLevel = normalized; // Registra el último nivel.
                }
                const option = document.createElement('option'); // Crea un destino real.
                option.value = new URL(route,courseRoot).href; // Conserva ruta y parámetros.
                option.textContent = labelFor(item); // Muestra el título oficial.
                option.selected = position === index; // Identifica la actividad actual.
                group.append(option); // Agrega al nivel correspondiente.
            }
            const go = document.createElement('button'); // Solicita activación explícita para cambiar de página.
            go.type = 'button'; // No envía formularios.
            go.textContent = 'Ir'; // Mantiene la acción compacta.
            go.setAttribute('aria-label','Ir a la actividad seleccionada'); // Describe el destino para lectores de pantalla.
            go.addEventListener('click', () => { if (select.value) location.assign(select.value); }); // Abre únicamente la opción seleccionada.
            if (sequence.length) { selector.append(selectLabel,select,go); pager.append(selector); } // No muestra listas ficticias.
            if (following) pager.append(makePagerLink(following,'Siguiente',sequence.find(item => routeFor(item) === following) || followingItem)); // Conserva las transiciones entre cursos. // Incluye la transición al siguiente nivel o curso.
            const header = menu.closest('.academy-practice-header, .git-exercise-header, .hc-practice-header') || menu.parentElement?.querySelector(':scope > .academy-practice-header, :scope > .git-exercise-header, :scope > .hc-practice-header'); // Reconoce cabeceras declaradas e históricas contiguas.
            const heading = header?.querySelector(':scope > h1'); // Solo reorganiza títulos que pertenecen a esa cabecera.
            if (heading) { // Evita trasladar títulos que formen parte de un simulador independiente.
                header.classList.add('academy-practice-compact-header'); // Activa la cuadrícula común.
                header.prepend(pager); // Sitúa el selector antes del contexto y el título.
                const badge = header.querySelector(':scope > .academy-exercise-badge, :scope > .git-exercise-badge, :scope > .hc-exercise-badge'); // Lee el contexto original.
                if (badge) { // Simplifica únicamente etiquetas con un número y nivel reconocibles.
                    const number = badge.textContent.match(/\b(EJERCICIO|PROYECTO|LABORATORIO|EVALUACI[ÓO]N)\s+(\d+[A-Z]?)/i); // Conserva los identificadores alfanuméricos.
                    const level = badge.textContent.match(/\b(FUNDAMENTOS|INTERMEDIO|AVANZADO)\b/i); // Detecta el nivel pedagógico declarado.
                    if (number && level) { // No altera etiquetas de contexto especiales o no numeradas.
                        for (const child of [...badge.childNodes]) if (child.nodeType === 3) child.remove(); // Conserva el icono tecnológico y otros nodos semánticos.
                        badge.append(document.createTextNode(number[0].toUpperCase() + ' · ' + level[0].toUpperCase())); // El portal del curso ya comunica la tecnología.
                        const first = [...heading.childNodes].find(node => node.nodeType === 3 && node.nodeValue.trim()); // Preserva elementos e identificadores existentes.
                        if (first) { // Retira el número solo si coincide con la etiqueta.
                            const prefix = first.nodeValue.match(/^\s*(?:\p{Extended_Pictographic}\uFE0F?\s*)?(\d+[A-Z]?)\.\s+/u); // Reconoce el formato histórico de títulos.
                            if (prefix && prefix[1].toUpperCase() === number[2].toUpperCase()) { // No elimina números propios del título.
                                first.nodeValue = first.nodeValue.slice(prefix[0].length).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, ''); // Conserva el nombre de la actividad.
                                if (!heading.querySelector('img,svg')) { // Reutiliza iconos existentes en títulos que ya los tienen.
                                    const type = number[1].toUpperCase(); // Identifica el tipo pedagógico de la actividad.
                                    const icon = type === 'PROYECTO' ? 'ui-folder.svg' : type === 'LABORATORIO' ? 'ui-lab.svg' : 'ui-clipboard.svg'; // Selecciona un recurso compartido.
                                    heading.prepend(createAcademyInlineSvgIcon(icon), ' '); // Sustituye el emoji histórico por un pictograma local.
                                }
                            }
                        }
                    }
                }
            } else { // Las interfaces históricas conservan su título y DOM original.
                pager.classList.add('academy-practice-pager-fallback'); // Identifica la cabecera sin título directo.
                menu.after(pager); // Mantiene el selector junto a la actividad.
            }
            document.body.prepend(menu); // Evita que un ancestro con transform recorte el panel lateral fijo.
            document.body.classList.add('academy-activity-layout'); // Reserva espacio solo en las actividades migradas.
            if (hud) { // Reutiliza la barra inferior existente sin generar destinos duplicados.
                hud.classList.add('academy-activity-end-nav'); // Convierte la cápsula flotante en tarjetas al final.
                for (const link of hud.querySelectorAll('a')) { // Clasifica sus enlaces actuales.
                    const match = link.textContent.trim().match(/^(?:←\s*)?(Anterior|Siguiente):\s*(.*?)(?:\s*→)?$/i); // Reconoce los destinos curriculares.
                    if (!match) continue; // Conserva los accesos a índices y recursos.
                    link.dataset.direction = match[1].toLowerCase(); // Identifica la posición de cada tarjeta.
                    const direction = document.createElement('span'); // Separa la acción de su título.
                    direction.className = 'academy-activity-end-caption'; // Aplica la tipografía secundaria.
                    direction.textContent = match[1] + ': '; // Mantiene el texto de navegación original.
                    const title = document.createElement('span'); // Aloja el nombre del destino.
                    title.className = 'academy-activity-end-title'; // Admite títulos largos.
                    title.textContent = match[2]; // Conserva el nombre del itinerario.
                    for (const child of [...link.childNodes]) if (child.nodeType === 3) child.remove(); // Mantiene el icono y el href intactos.
                    link.append(direction,title); // Construye la tarjeta sin duplicar enlaces.
                }
                const previousCard = hud.querySelector('a[data-direction="anterior"]'); // Reserva el extremo izquierdo al destino anterior.
                const nextCard = hud.querySelector('a[data-direction="siguiente"]'); // Reserva el extremo derecho al destino siguiente.
                const resources = document.createElement('div'); // Agrupa los accesos secundarios en la misma barra final.
                resources.className = 'academy-activity-end-resources'; // Aplica el diseño adaptable compartido.
                resources.setAttribute('role', 'group'); // Identifica los accesos relacionados sin introducir otro landmark de navegación.
                resources.setAttribute('aria-label', 'Recursos e índices'); // Identifica el grupo para lectores de pantalla.
                const continuation = document.querySelector('main > nav.academy-pill-nav[aria-label="Continuar"]'); // Detecta únicamente la barra final declarada de la actividad.
                if (continuation && continuation.children.length && [...continuation.children].every(child => child.matches('a[href]'))) { // Solo traslada barras compuestas exclusivamente por enlaces.
                    for (const link of [...continuation.children]) { // Mueve los enlaces originales, conservando sus eventos, href y nombres.
                        link.classList.add('academy-hud-btn'); // Comparte el estilo de los índices existentes.
                        setAcademyNavigationSymbol(link, root, technology); // Conserva o incorpora el pictograma local reconocido.
                        resources.append(link); // Integra cada acceso sin clonarlo ni suprimir su destino.
                    }
                    continuation.remove(); // Retira exclusivamente el contenedor vacío, no los recursos.
                }
                resources.append(...hud.querySelectorAll(':scope > a:not([data-direction])')); // Conserva todos los índices del itinerario.
                if (previousCard) hud.append(previousCard); // Mantiene el orden de lectura y tabulación de izquierda a derecha.
                if (resources.children.length) hud.append(resources); // Coloca los accesos auxiliares en el centro.
                if (nextCard) hud.append(nextCard); // Finaliza con la acción de avance en el extremo derecho.
            }
            menu.dataset.mounted = 'true'; // Registra el montaje único.
        }
    });
})();

"use strict";

(function () {
    if (typeof document === "undefined") return;
    const body = document.body; // Referencia al cuerpo del documento actual.
    const courseId = body?.dataset?.courseId; // Identificador estable y exclusivo del curso.
    const storageKey = body?.dataset?.courseResumeKey || (courseId ? `academy_${courseId}_last_module` : ""); // Aísla el historial por curso.
    if (!storageKey) return; // Evita compartir accidentalmente progreso entre cursos sin configurar.
    const moduleLabel = body?.dataset?.courseModule || body?.dataset?.hcModule || ""; // Título legible del módulo.

    if (moduleLabel) {
        try {
            const href = body.dataset.coursePath || body.dataset.hcPath || window.location.pathname; // Ruta relativa.
            localStorage.setItem(storageKey, JSON.stringify({ title: moduleLabel, href })); // Guarda último acceso.
        } catch (_) {
            // Ignora errores si el navegador restringe el acceso a localStorage.
        }
    }

    // Busca el botón de reanudación genérico o el alias histórico `#hcResumeLink`.
    const resumeLink = document.getElementById("courseResumeLink") || document.getElementById("hcResumeLink");
    if (!resumeLink) return; // Sale limpiamente si la página no es un índice con botón de reanudación.

    try {
        const raw = localStorage.getItem(storageKey); // Lee el registro guardado para este curso.
        if (!raw) return; // No muestra el botón si todavía no hay historial registrado.
        const parsed = JSON.parse(raw); // Deserializa el objeto { title, href }.
        if (parsed && typeof parsed.href === "string" && parsed.href) {
            const root = document.currentScript?.src ? new URL("../../", document.currentScript.src) : null; // Resuelve la raíz del curso también en Pages y file://.
            const modules = window.ACADEMY_PORTAL_REGISTRY?.resources?.filter(item => item.kind === "module" && item.courseId === courseId) || []; // Limita la reanudación al curso activo.
            if (root && modules.length) {
                const destination = new URL(parsed.href, root); // Las rutas del catálogo se guardan relativas al portal.
                const registered = modules.find(item => new URL(item.href, root).href === destination.href); // Verifica que el módulo exista y pertenezca al curso.
                if (!registered) return; // No muestra destinos antiguos, externos o pertenecientes a otra tecnología.
                resumeLink.href = new URL(registered.href, root).href; // Evita duplicar la carpeta del curso al resolver desde su índice.
            } else {
                resumeLink.href = parsed.href; // Conserva las rutas propias de la plantilla de demostración.
            }
            resumeLink.textContent = `▶ Continuar: ${parsed.title || "Módulo en curso"}`; // Muestra nombre legible.
            resumeLink.hidden = false; // Hace visible el botón al confirmar datos válidos.
        }
    } catch (_) {
        // Si el JSON guardado estuviera corrupto, mantiene el botón oculto de forma segura.
    }
})();


/**
 * ==========================================================================
 * HUD PROGRESIVO REUTILIZABLE DE ACADEMIA (RESOURCES COURSE/academy/course-hud.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Genera una barra flotante de navegación secuencial (Anterior / Índice /
 *   Siguiente) para cualquier curso que declare `data-hc-route` o
 *   `data-course-route` en `<body>`, centralizando el controlador fuera de
 *   carpetas particulares de cursos.
 *
 * Responsabilidades:
 *   1. Leer la secuencia de rutas desde `window.ACADEMY_HUD_SEQUENCE` o usar
 *      una secuencia vacía si el curso todavía no está configurado.
 *   2. Calcular rutas relativas exactas según la profundidad del documento.
 *   3. Renderizar `<nav class="academy-hud">` con iconos locales SVG compartidos.
 *
 * Dependencias:
 *   - CSS: `RESOURCES COURSE/css/academy.css` (`.academy-hud`).
 *   - Iconos: `RESOURCES COURSE/assets/icons/*.svg`.
 * ==========================================================================
 */

"use strict";

(function () {
    if (typeof document === "undefined") return;
    const body = document.body; // Obtiene el elemento raíz visible del documento actual.
    let currentRoute = body?.dataset?.courseRoute || body?.dataset?.hcRoute || ""; // Lee la ruta declarada.
    // Las fichas históricas JS se identifican por la ruta real, sin duplicar metadatos por ejercicio.
    if (!currentRoute && body?.dataset?.tech === "js" && typeof location !== "undefined") {
        const pathname = decodeURIComponent(location.pathname); // Normaliza espacios y acentos.
        const marker = "/JAVASCRIPT/"; // Conserva prefijos GitHub Pages y file://.
        const start = pathname.lastIndexOf(marker);
        if (start >= 0) {
            currentRoute = pathname.slice(start + marker.length);
            if (currentRoute.endsWith("/")) currentRoute += "index.html";
        }
    }
    if (!currentRoute) return; // Sale limpiamente si la página no participa en la secuencia progresiva.

    // Lee secuencias centralizadas desde courses.js cuando esté cargado en la página.
    const registrySeq = window.ACADEMY_PORTAL_REGISTRY?.activitySequences;
    // El registro central es la única fuente de itinerarios por curso y sección.
    const currentCourse = registrySeq?.[body.dataset.courseId || body.dataset.tech]; // Selecciona el registro del curso activo.
    const HTML_HUD_SEQUENCES = {
        "Laboratorios/": currentCourse?.laboratories,
        "Ejercicios/": currentCourse?.activities,
        "Proyectos/": currentCourse?.projects
    };
    const gitLaboratories = { indexRoute: "Laboratorios/index.html", indexLabel: "Índice de laboratorios", items: registrySeq?.git?.laboratories || [] };
    const htmlSection = ["html","css","js","node"].includes(body.dataset.tech)
        ? (currentCourse?.projects?.items?.some(item => item.route === currentRoute) ? HTML_HUD_SEQUENCES["Proyectos/"] : currentRoute.startsWith("Evaluaciones/") ? HTML_HUD_SEQUENCES["Ejercicios/"] : Object.entries(HTML_HUD_SEQUENCES).find(([prefix]) => currentRoute.startsWith(prefix))?.[1]) || null
        : (body.dataset.tech === "git" && currentRoute.startsWith("Laboratorios/") ? gitLaboratories : null);

    // Permite que un curso nuevo inyecte su propia secuencia sin duplicar este controlador JS.
    const sequence = Array.isArray(window.ACADEMY_HUD_SEQUENCE)
        ? window.ACADEMY_HUD_SEQUENCE
        : (htmlSection ? htmlSection.items : []); // Fuente activa.

    if (!Array.isArray(sequence)) return; // Evita errores si la página no declara un itinerario válido.
    const idx = sequence.findIndex((item) => item.route === currentRoute); // Localiza el paso actual en la ruta.
    if (idx === -1) return; // No monta el HUD si la ruta actual no está registrada.

    const depth = currentRoute.split("/").length - 1; // Calcula niveles de subcarpeta hasta la raíz del curso.
    // El servidor real de Tareas también sirve la ficha en /; los demás consumidores usan la ruta del catálogo.
    const serverRoot = body.dataset.tech === 'node' && currentRoute === 'Proyectos/Tareas/public/index.html' && location.pathname === '/';
    const coursePrefix = serverRoot ? '/NODE/' : "../".repeat(depth); // Resuelve ambos entornos sin duplicar navegación.
    const repoPrefix = serverRoot ? '/' : "../".repeat(depth + 1); // Resuelve los iconos y el portal desde el servidor o Pages.
    const courseIndex = body.dataset.courseIndex || (htmlSection ? htmlSection.indexRoute : "index.html"); // Permite ubicar el índice en una ruta propia del curso.
    const indexLabel = htmlSection ? htmlSection.indexLabel : "Índice del curso"; // Etiqueta del botón central.

    const prev = idx > 0 ? sequence[idx - 1] : null; // Paso inmediatamente anterior en el itinerario.
    const courseId = body.dataset.courseId || body.dataset.tech; // Identifica el curso propietario de la actividad.
    const stage = htmlSection === HTML_HUD_SEQUENCES['Proyectos/'] || currentRoute.startsWith('Proyectos/') ? 'nextCourse' : currentRoute.startsWith('Laboratorios/') ? 'projects' : 'laboratories'; // Conecta las etapas sin saltos.
    const next = idx < sequence.length - 1 ? sequence[idx + 1] : (Array.isArray(window.ACADEMY_HUD_SEQUENCE) ? null : window.ACADEMY_PORTAL_REGISTRY?.stageRoute(courseId, stage)); // Usa únicamente destinos registrados.

    // Los proyectos CSS registrados conservan sus recursos de demostración y delegan los destinos comunes.
    if (courseId === "css" && htmlSection === HTML_HUD_SEQUENCES["Proyectos/"] && !document.querySelector("[data-academy-practice-nav]")) { // Reconoce proyectos por registro, incluso con rutas históricas.
        const menu = document.querySelector("header .academy-practice-menu"); // Recupera la barra histórica del proyecto.
        if (menu) {
            const common = new Set([repoPrefix + "index.html", ...["index.html", "Documentacion/index.html", "Ejercicios/index.html", "Evaluaciones/index.html", "Laboratorios/index.html", "Proyectos/index.html"].map(route => coursePrefix + route)].map(route => new URL(route, location.href).pathname)); // Distingue rutas comunes de recursos específicos.
            const resources = [...menu.querySelectorAll("a")].filter(link => !common.has(new URL(link.href).pathname)); // Preserva código comentado, guías y otras acciones propias.
            if (resources.length) {
                const group = document.createElement("div"); // Separa los recursos de la navegación general.
                group.className = "academy-project-actions"; // Usa el componente compartido.
                group.setAttribute("role", "group"); group.setAttribute("aria-label", "Recursos del proyecto");
                group.append(...resources); // Conserva los enlaces originales.
                menu.parentElement.appendChild(group);
            }
            menu.replaceChildren(); // Evita duplicar los destinos comunes.
            menu.dataset.academyPracticeNav = ""; // Activa el montaje de los siete destinos universales.
        }
    }

    // Las fichas JavaScript comparten las reglas de navegación de las prácticas HTML/CSS.
    if (courseId === "js") {
        body.dataset.courseRoute = currentRoute; // Declara la ruta resuelta para estilos y diagnósticos.
        const html = document.documentElement;
        const scopes = new Set((html.dataset.academyView || "").split(/\s+/).filter(Boolean));
        scopes.add("ejercicio-template"); // Reutiliza la infraestructura de la barra, sin cambiar el DOM del simulador.
        html.dataset.academyView = [...scopes].join(" ");
        if (!document.querySelector("[data-academy-practice-nav]")) {
            const menu = document.createElement("nav"); // Región accesible de navegación superior.
            menu.dataset.academyPracticeNav = "";
            menu.className = "academy-practice-menu academy-js-activity-menu";
            menu.setAttribute("aria-label", "Navegación de la actividad");
            if (currentRoute.startsWith("Evaluaciones/")) {
                const existing = document.querySelector("header .academy-pill-nav");
                if (existing) existing.replaceWith(menu); // Sustituye los enlaces estáticos de evaluación.
                else body.prepend(menu);
            } else if (/^(Ejercicios|Proyectos)\//.test(currentRoute)) {
                // La cabecera común identifica la actividad sin mover el título ni los controles de su aplicación.
                const header = document.createElement("header");
                header.className = "academy-practice-header academy-js-activity-header";
                const badge = document.createElement("span"); // Píldora común de nivel.
                badge.className = "academy-exercise-badge";
                const level = body.dataset.level || "fundamentos"; // Lee el nivel declarado en la ficha.
                badge.dataset.level = level;
                const icon = document.createElement("img"); // Marca local, disponible sin conexión.
                icon.src = repoPrefix + "RESOURCES%20COURSE/assets/icons/js.svg";
                icon.alt = "";
                icon.width = icon.height = 16;
                icon.className = "academy-card-icon";
                const number = sequence[idx].label.match(/^\d+/)?.[0] || ""; // Numeración del catálogo.
                const kind = currentRoute.startsWith("Proyectos/") ? "PROYECTO" : "EJERCICIO";
                badge.append(icon, document.createTextNode([kind + " " + number, "JAVASCRIPT", level.toUpperCase()].join(" · ")));
                header.append(badge, menu); // Conserva el mismo orden visual de HTML y CSS.
                // Las prácticas históricas sin main reciben la misma región semántica de aprendizaje que HTML.
                if (currentRoute.startsWith("Ejercicios/") && scopes.has("js-basic-practice") && !document.querySelector("main") && body.querySelector(":scope > .enunciado")) {
                    const main = document.createElement("main"); // Crea el contenedor común sin clonar controles ni perder eventos.
                    main.className = "academy-portal-main academy-legacy-practice-main"; // Aplica la geometría global de la academia.
                    const panels = [...body.children].filter(element => element.matches(".enunciado, .ask, .sol, .solucion, .editor")); // Conserva el orden y la lógica de los paneles originales.
                    const heading = panels[0]?.querySelector("h1"); // Reutiliza el título existente en vez de duplicarlo.
                    if (heading) header.appendChild(heading); // Sitúa el título dentro de la cabecera de práctica.
                    body.insertBefore(main, panels[0]); // Mantiene la posición del contenido frente a los scripts.
                    main.append(header, ...panels); // Traslada los nodos reales con sus identificadores y eventos intactos.
                } else body.prepend(header); // Conserva las aplicaciones que ya tienen su propio contenedor.
            } else body.prepend(menu);
        }
    }
    const activityTitle = courseId === "js" ? sequence[idx].label : (document.querySelector('main h1')?.textContent.trim() || sequence[idx].label); // Usa el nombre curricular.
    const { nav, group } = createAcademyDock(activityTitle, 'Navegación progresiva del módulo'); // Usa la cápsula universal.

    const makeLink = (href, text, iconName) => createAcademyHudLink(href, text, iconName, repoPrefix); // Usa el componente común.

    if (prev) group.appendChild(makeLink(`${coursePrefix}${prev.route}`, `← Anterior: ${prev.label}`)); // Botón previo.
    const indexIcon = currentRoute.startsWith("Laboratorios/")
        ? "ui-lab.svg"
        : (htmlSection === HTML_HUD_SEQUENCES["Proyectos/"] ? "ui-folder.svg" : sequence[idx].icon);
    group.appendChild(makeLink(`${coursePrefix}${courseIndex}`, indexLabel, indexIcon)); // Acceso al índice configurado.
    if (currentCourse && /^(Ejercicios|Evaluaciones|Laboratorios)\//.test(currentRoute)) {
        group.appendChild(makeLink(`${coursePrefix}Proyectos/index.html`, "Índice de proyectos", "ui-folder.svg")); // Acceso común al índice de proyectos del curso registrado.
    }
    if (next) group.appendChild(makeLink(`${coursePrefix}${next.route}`, `Siguiente: ${next.label} →`)); // Botón siguiente.

    body.appendChild(nav); // Inserta el HUD al final del cuerpo del documento.

    // La barra superior consume el constructor universal y la secuencia del curso.
    window.AcademyPracticeNavigation.mount({ // Entrega rutas calculadas sin duplicar el catálogo.
        coursePrefix, repoPrefix, previous: prev?.route, following: next?.route, previousItem: prev, followingItem: next,
        sequence, index: idx, hud: nav, category: htmlSection === HTML_HUD_SEQUENCES['Proyectos/'] ? 'Proyectos' : currentRoute.startsWith('Laboratorios/') ? 'Laboratorios' : currentRoute.startsWith('Evaluaciones/') ? 'Evaluaciones' : 'Ejercicios'
    }); // Monta únicamente las vistas declaradas.

})();


/* ============================================================================
   Motor Compartido del Panel de Academia — CURSO_DESARROLLO_WEB
   Proporciona Modo Demostración / Modo Aprendizaje, metadatos pedagógicos,
   pistas progresivas, rúbrica interactiva (100 pts) y notas de arquitectura
   sin duplicar código en los 55+ proyectos y ejercicios.
   ============================================================================ */
(() => {
  "use strict";

  // Evita doble inicialización si el script se incluye más de una vez
  if (typeof document === "undefined" || window.__ACADEMY_PANEL_INIT__) return;
  window.__ACADEMY_PANEL_INIT__ = true;
  const panelSource = document.currentScript?.src;

  // Catálogo pedagógico enriquecido por ruta normalizada
  const CATALOG = [
    {
      match: "PROYECTOS/ACCORDION MENU/SUMMARY-DETAILS",
      level: "CSS",
      difficulty: "Básico",
      time: "25 min",
      goal: "Construir un acordeón semántico y accesible usando únicamente <details> y <summary>.",
      steps: [
        "Estructurar cada pregunta con <details> y <summary> nativos.",
        "Personalizar el indicador de apertura con ::marker o SVG rotatorio.",
        "Estilizar estados :hover, :focus-visible y [open] con transiciones suaves."
      ],
      hints: [
        "El atributo name en múltiples <details> permite comportamiento exclusivo nativo.",
        "Usa summary::-webkit-details-marker { display: none; } si dibujas un icono propio.",
        "Respeta prefers-reduced-motion para usuarios sensibles a transiciones."
      ],
      solution: "La etiqueta <details> aporta semántica, estado abierto/cerrado y navegación por teclado (Enter/Espacio) sin necesidad de JavaScript."
    },
    {
      match: "PROYECTOS/ACCORDION MENU/DIVS",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Implementar un acordeón con CSS puro mediante inputs ocultos y la pseudoclase :checked.",
      steps: [
        "Asociar cada <label> con su <input type=\"checkbox\" | \"radio\"> mediante for/id.",
        "Controlar el despliegue usando el combinador de hermanos (~).",
        "Documentar las limitaciones de accesibilidad frente a <details>."
      ],
      hints: [
        "No uses display: none en el input si deseas mantener navegación por Tab.",
        "Un input visually-hidden mantiene el foco accesible para lectores de pantalla.",
        "Para animar altura sin JS, combina grid-template-rows: 0fr -> 1fr."
      ],
      solution: "El patrón checkbox-hack demuestra el poder de :checked y selectores de hermanos, aunque carece de semántica ARIA dinámica sin JS."
    },
    {
      match: "PROYECTOS/CHATBOX",
      level: "CSS",
      difficulty: "Intermedio",
      time: "45 min",
      goal: "Maquetar una interfaz de mensajería profesional con lista de contactos y burbujas adaptables.",
      steps: [
        "Separar la barra lateral de contactos y el hilo de conversación con Flexbox/Grid.",
        "Diferenciar mensajes enviados y recibidos con alineación e indicadores de lectura.",
        "Hacer el área de mensajes desplazable de forma independiente y adaptable a móvil."
      ],
      hints: [
        "Usa min-height: 0 en contenedores flex hijos para que overflow-y: auto funcione.",
        "Aplica overflow-wrap: anywhere para evitar desbordes con URLs o textos largos.",
        "Usa position: relative + indicador absoluto para estados en línea/ausente."
      ],
      solution: "Una maquetación de chat robusta depende de una altura acotada (100dvh), min-height: 0 en los paneles internos y wrap seguro en burbujas."
    },
    {
      match: "PROYECTOS/FLIPPER CARD",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Dominar transformaciones 3D con perspective, transform-style: preserve-3d y backface-visibility.",
      steps: [
        "Aplicar perspective en el contenedor padre para dar profundidad real.",
        "Posicionar cara frontal y trasera con backface-visibility: hidden.",
        "Añadir soporte táctil (:focus-within) y prefers-reduced-motion."
      ],
      hints: [
        "La cara trasera debe iniciar rotada 180deg en el eje Y.",
        "Sin transform-style: preserve-3d en la tarjeta interna, el efecto 3D se aplana.",
        "En dispositivos táctiles, :focus-within permite voltear al tocar la tarjeta."
      ],
      solution: "Combinar perspective en el escenario, preserve-3d en el cuerpo y backface-visibility: hidden en ambas caras garantiza un giro limpio sin parpadeos."
    },
    {
      match: "PROYECTOS/PRICING CARDS",
      level: "CSS",
      difficulty: "Intermedio",
      time: "35 min",
      goal: "Alinear tarjetas de precios con CSS Grid, variables CSS y destaque visual del plan recomendado.",
      steps: [
        "Organizar las tarjetas en Grid responsive con auto-fit / minmax.",
        "Alinear encabezados, listas de beneficios y botones al pie con Flexbox vertical.",
        "Resaltar el plan recomendado con escala controlada y alto contraste."
      ],
      hints: [
        "Usa flex: 1 en la lista de características para empujar todos los botones CTA al fondo.",
        "Centraliza colores y radios en :root mediante custom properties.",
        "Evita que el badge recomendado corte el borde usando overflow: visible."
      ],
      solution: "CSS Grid distribuye las columnas de manera uniforme y Flexbox interno alinea los botones sin importar cuántas líneas tenga cada plan."
    },
    {
      match: "PROYECTOS/SIDEBAR MENU",
      level: "CSS",
      difficulty: "Intermedio",
      time: "35 min",
      goal: "Crear una barra lateral semántica con versión expandida/compacta y navegación por teclado.",
      steps: [
        "Usar <aside>, <nav> y listas semánticas con estados activos claros.",
        "Controlar el estado colapsado con CSS y tooltips accesibles.",
        "Garantizar foco visible (:focus-visible) sin líneas negras indeseadas en hover."
      ],
      hints: [
        "Usa outline solo en :focus-visible, nunca en :hover.",
        "Alinea iconos con ancho fijo (flex-shrink: 0) para evitar saltos al colapsar.",
        "En móvil convierte la barra lateral en barra inferior o menú compacto."
      ],
      solution: "Separar el ancho del icono del texto con overflow: hidden y white-space: nowrap logra transiciones fluidas al contraer el sidebar."
    },
    {
      match: "Ventana Modal",
      level: "CSS",
      difficulty: "Intermedio",
      time: "25 min",
      goal: "Construir variantes de modal (confirmación, información y advertencia) con CSS puro.",
      steps: [
        "Implementar apertura por :target o :checked con fondo backdrop.",
        "Diferenciar semántica visual por variante (info, advertencia, confirmación).",
        "Explicar por qué el trap de foco real y Escape requieren JavaScript o <dialog>."
      ],
      hints: [
        "El elemento nativo <dialog> resuelve accesibilidad y tecla Escape con showModal().",
        "En CSS puro, usa max-height: 90dvh y overflow-y: auto para pantallas pequeñas.",
        "No simules atributos ARIA que no cambian dinámicamente sin JS."
      ],
      solution: "Las modales solo-CSS enseñan capas y transiciones, pero en producción conviene usar <dialog> nativo para foco atrapado y cierre con Escape."
    },
    {
      match: "Holi Grail",
      level: "CSS",
      difficulty: "Intermedio",
      time: "30 min",
      goal: "Comparar el patrón Holy Grail implementado con Flexbox frente a CSS Grid.",
      steps: [
        "Distribuir header, nav, main, aside y footer en desktop y móvil.",
        "Comparar legibilidad de grid-template-areas vs flex-wrap + order.",
        "Documentar cómo cambia el orden visual sin romper el orden del DOM."
      ],
      hints: [
        "En Flexbox necesitas flex: 1 en el área central para ocupar el alto restante.",
        "Con CSS Grid puedes reordenar áreas enteras en una media query en 3 líneas.",
        "Mantén <main> primero en el DOM cuando sea posible para lectores de pantalla."
      ],
      solution: "CSS Grid resulta superior para layouts bidimensionales tipo Holy Grail, mientras Flexbox brilla en alineación unidimensional de componentes internos."
    },
    {
      match: "Finanzas APP",
      level: "JavaScript Mid",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Gestionar ingresos, gastos, presupuestos, gráficos en Canvas y exportación CSV con persistencia.",
      steps: [
        "Validar montos, categorías y fechas antes de mutar el estado.",
        "Calcular balance, totales filtrados y porcentajes de presupuesto.",
        "Renderizar el gráfico en Canvas y sincronizar con localStorage."
      ],
      hints: [
        "Normaliza todos los montos a Number y evita NaN con Number.isFinite().",
        "Escapa comillas dobles al generar filas CSV para evitar columnas rotas.",
        "Recalcula el gráfico después de cada alta, edición o eliminación."
      ],
      solution: "Separar el estado de transacciones en funciones puras de cálculo facilita filtrar por mes/categoría, exportar CSV y redibujar el Canvas."
    },
    {
      match: "Mini Ecommerce",
      level: "JavaScript Mid",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Simular un catálogo interactivo con filtros, carrito persistente, control de stock y cupones.",
      steps: [
        "Renderizar tarjetas desde un arreglo de productos con stock disponible.",
        "Gestionar agregar/quitar unidades en el carrito respetando el límite de stock.",
        "Aplicar cupones de descuento (ej. DEV10) y calcular subtotal, descuento y total."
      ],
      hints: [
        "Usa delegación de eventos en el grid de productos y en el cajón del carrito.",
        "Guarda solo ID y cantidad en localStorage y cruza contra el catálogo actual.",
        "Evita innerHTML sin sanitizar en entradas del usuario usando textContent."
      ],
      solution: "Un carrito confiable deriva subtotales y descuentos desde una única fuente de verdad y valida el stock antes de confirmar la compra."
    },
    {
      match: "Buscador de Peliculas",
      level: "JavaScript Mid",
      difficulty: "Intermedio",
      time: "50 min",
      goal: "Consumir APIs asíncronas con manejo de estados (carga, vacío, error), caché y favoritos.",
      steps: [
        "Aplicar debounce en la búsqueda y cancelar peticiones obsoletas con AbortController.",
        "Mostrar esqueletos de carga y respaldo offline si no hay conexión.",
        "Permitir guardar favoritos y lista por ver en localStorage."
      ],
      hints: [
        "Usa AbortController para evitar race conditions al escribir rápido.",
        "Un Map en memoria o localStorage sirve de caché rápida por término de búsqueda.",
        "Siempre ofrece un catálogo demo local cuando fetch falle sin red."
      ],
      solution: "Manejar explicitamente loading/error/empty/offline convierte un simple fetch en una experiencia de aplicación real."
    },
    {
      match: "Quiz Tecnico",
      level: "JavaScript Mid",
      difficulty: "Intermedio",
      time: "45 min",
      goal: "Construir un evaluador técnico con temporizador, racha, explicaciones y Top 5 persistente.",
      steps: [
        "Modelar preguntas con categoría, dificultad, opciones, índice correcto y explicación.",
        "Controlar el temporizador por pregunta y bloquear doble respuesta.",
        "Registrar puntajes máximos en localStorage y mostrar retroalimentación."
      ],
      hints: [
        "Baraja opciones o preguntas usando Fisher-Yates para no sesgar el orden.",
        "Limpia siempre el setInterval anterior antes de iniciar una nueva pregunta.",
        "Separa la lógica de puntuación del renderizado del DOM."
      ],
      solution: "Desacoplar el banco de preguntas del motor del quiz permite añadir modos (estudio, examen, refuerzo) sin reescribir la UI."
    },
    {
      match: "Tablero Kanban",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "60 min",
      goal: "Implementar un tablero Drag & Drop accesible con prioridades, filtros y persistencia.",
      steps: [
        "Permitir arrastrar tarjetas entre columnas con Drag & Drop nativo y botones de teclado.",
        "Soportar etiquetas de prioridad, búsqueda y persistencia local.",
        "Actualizar contadores por columna en cada movimiento."
      ],
      hints: [
        "En dragover llama e.preventDefault() o el evento drop nunca se disparará.",
        "Añade botones rápidos de mover columna para usuarios que navegan con teclado.",
        "Guarda el orden exacto de IDs por columna."
      ],
      solution: "Combinar Drag & Drop HTML5 con controles accesibles por teclado y persistencia estructurada hace usable el tablero en cualquier dispositivo."
    },
    {
      match: "Web Paint",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "55 min",
      goal: "Crear un estudio de dibujo en Canvas 2D con pincel, borrador, relleno, deshacer/rehacer y exportación.",
      steps: [
        "Capturar coordenadas escaladas al tamaño real del canvas (Pointer Events).",
        "Mantener un historial de ImageData para Undo (Ctrl+Z) y Redo (Ctrl+Y).",
        "Exportar la obra como PNG usando canvas.toDataURL()."
      ],
      hints: [
        "Escala las coordenadas con getBoundingClientRect() respecto a canvas.width/height.",
        "Limita la pila de historial (ej. 25 pasos) para no saturar la memoria.",
        "Usa Pointer Events para unificar ratón, lápiz y pantalla táctil."
      ],
      solution: "Convertir coordenadas CSS a píxeles reales del canvas y guardar snapshots acotados de ImageData son la clave de un editor fluido."
    },
    {
      match: "IndexedDB",
      level: "JavaScript Master",
      difficulty: "Avanzado",
      time: "45 min",
      goal: "Realizar operaciones CRUD completas offline sobre IndexedDB con búsqueda y manejo de transacciones.",
      steps: [
        "Abrir la base de datos y definir el objectStore e índices en onupgradeneeded.",
        "Ejecutar altas, lecturas, ediciones y borrados mediante transacciones.",
        "Implementar búsqueda instantánea y exportación segura."
      ],
      hints: [
        "Escucha oncomplete en la transacción para confirmar que el guardado terminó.",
        "Usa cursores o getAll() según el volumen de registros.",
        "Valida campos antes de abrir una transacción readwrite."
      ],
      solution: "IndexedDB es asíncrona y transaccional; encapsular sus peticiones en Promesas simplifica enormemente el flujo CRUD."
    }
  ];

  // Criterios base de rúbrica (100 pts) compartidos
  const DEFAULT_RUBRIC = [
    { id: "semantica", label: "Estructura semántica / organización modular del código", pts: 25 },
    { id: "estilos", label: "Diseño visual, jerarquía y adaptación responsive", pts: 25 },
    { id: "logica", label: "Comportamiento, validaciones y manejo de estados/APIs", pts: 30 },
    { id: "calidad", label: "Accesibilidad (foco/teclado), comentarios y modo offline", pts: 20 }
  ];

  function normalizePath() {
    const path = window.location.pathname || "";
    try { return decodeURIComponent(path).replace(/\\/g, "/"); }
    catch { return path; }
  }

  function inferMeta() {
    if (window.ACADEMY_META && typeof window.ACADEMY_META === "object") {
      return window.ACADEMY_META;
    }

    const path = normalizePath();
    const matched = CATALOG.find((item) => path.includes(item.match));

    let inferredLevel = "Desarrollo Web";
    if (path.includes("HTML/")) inferredLevel = "HTML";
    else if (path.includes("CSS/")) inferredLevel = "CSS";
    else if (path.includes("HTML y CSS")) inferredLevel = "HTML y CSS";
    else if (path.includes("JUNIOR LEVEL")) inferredLevel = "JavaScript Junior";
    else if (path.includes("MID LEVEL")) inferredLevel = "JavaScript Mid";
    else if (path.includes("MASTER LEVEL")) inferredLevel = "JavaScript Master";
    else if (path.includes("JAVASCRIPT/PROYECTOS")) inferredLevel = "Proyecto JavaScript";

    const h1 = document.querySelector("h1");
    const metaDesc = document.querySelector('meta[name="description"]');
    const title = (h1 && h1.textContent.trim()) || document.title.split("|")[0].trim() || "Práctica Guiada";

    if (matched) {
      return {
        title,
        level: matched.level,
        difficulty: matched.difficulty,
        time: matched.time,
        goal: matched.goal,
        steps: matched.steps,
        hints: matched.hints,
        solution: matched.solution,
        rubric: DEFAULT_RUBRIC
      };
    }

    return {
      title,
      level: inferredLevel,
      difficulty: path.includes("MASTER") || path.includes("PROYECTOS") ? "Intermedio / Avanzado" : "Básico / Intermedio",
      time: "25–40 min",
      goal: (metaDesc && metaDesc.getAttribute("content")) || "Comprender la lógica del módulo y validar todos los casos límite.",
      steps: [
        "Analiza la estructura HTML y los selectores o puntos de entrada del script.",
        "Identifica entradas válidas, errores posibles y estados visuales esperados.",
        "Prueba el flujo completo con teclado, diferentes anchos de pantalla y sin conexión."
      ],
      hints: [
        "Revisa primero los comentarios técnicos dentro del archivo CSS o JS.",
        "Verifica en DevTools (Consola y Elementos) cómo reacciona el DOM ante cada acción.",
        "Comprueba que no existan errores en consola ni dependencias externas rotas."
      ],
      solution: "Una implementación sólida separa estructura, presentación y comportamiento, maneja casos límite sin romper la UI y documenta el porqué de cada decisión.",
      rubric: DEFAULT_RUBRIC
    };
  }

  function storageKey(suffix) {
    return "acad_v1_" + normalizePath() + "_" + suffix;
  }

  function loadState(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignora errores de almacenamiento en modos restringidos
    }
  }

  function init() {
    if (!document.body) return;
    // El panel flotante solo se monta en vistas que declaran explícitamente el ámbito "panel".
    const viewTokens = (document.documentElement.dataset.academyView || "").split(/\s+/).filter(Boolean);
    if (!viewTokens.includes("panel")) return;
    const meta = inferMeta();

    let mode = loadState(storageKey("mode"), "demo"); // "demo" | "learn"
    const storedHints = loadState(storageKey("hints"), 0);
    let revealedHints = Number.isInteger(storedHints) && storedHints >= 0 ? storedHints : 0;
    const storedChecks = loadState(storageKey("checks"), {});
    let checks = storedChecks && typeof storedChecks === "object" && !Array.isArray(storedChecks) ? storedChecks : {};

    // Botón lanzador flotante
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.className = "acad-launcher";
    launcher.setAttribute("aria-haspopup", "dialog");
    launcher.setAttribute("aria-expanded", "false");
    launcher.innerHTML = `
      <span class="acad-launcher-dot" aria-hidden="true"></span>
      <span>Academia</span>
      <span class="acad-launcher-badge" data-acad-badge>Demo</span>
    `;

    // Backdrop + Drawer lateral
    const backdrop = document.createElement("div");
    backdrop.className = "acad-backdrop";

    const drawer = document.createElement("aside");
    drawer.className = "acad-drawer";
    drawer.setAttribute("role", "dialog");
    drawer.setAttribute("aria-modal", "true");
    drawer.setAttribute("aria-label", "Guía de Academia y Rúbrica");
    // El panel cerrado mantiene sus controles fuera del orden de foco en todas las tecnologías.
    drawer.inert = true;

    drawer.innerHTML = `
      <div class="acad-header">
        <div>
          <p class="acad-eyebrow">${escapeHtml(meta.level)}</p>
          <h2 class="acad-title">${escapeHtml(meta.title)}</h2>
        </div>
        <button type="button" class="acad-close" aria-label="Cerrar panel de academia">&times;</button>
      </div>
      <div class="acad-body">
        <div class="acad-meta-row">
          <span class="acad-pill acad-pill--accent">Dificultad: ${escapeHtml(meta.difficulty)}</span>
          <span class="acad-pill">Tiempo est.: ${escapeHtml(meta.time)}</span>
          <span class="acad-pill">100% Offline</span>
        </div>

        <div class="acad-mode-switch" role="group" aria-label="Modo de visualización">
          <button type="button" class="acad-mode-btn" data-mode="demo">Demostración</button>
          <button type="button" class="acad-mode-btn" data-mode="learn">Aprendizaje</button>
          <button type="button" class="acad-mode-btn" data-mode="challenge">Desafío</button>
        </div>

        <section class="acad-card">
          <h3>Mi Progreso en esta Práctica</h3>
          <select class="acad-status-select" data-progress-state aria-label="Estado de progreso">
            <option value="no_iniciado">⚪ No iniciado</option>
            <option value="visitado">Visitado</option>
            <option value="estudiando">📘 Estudiando</option>
            <option value="practicando">🛠️ Practicando</option>
            <option value="completado">✅ Completado</option>
            <option value="dominado">🏆 Dominado</option>
          </select>
          <div class="acad-actions-row">
            <button type="button" class="acad-btn acad-btn--ghost" data-reset-practice>↺ Reiniciar práctica</button>
            <button type="button" class="acad-btn acad-btn--ghost" data-export-progress>⬇️ Exportar</button>
            <label class="acad-btn acad-btn--ghost" style="text-align:center;cursor:pointer;">
              ⬆️ Importar
              <input type="file" accept="application/json,.json" data-import-progress hidden />
            </label>
          </div>
          <p data-import-feedback style="margin:6px 0 0;font-size:12px;color:var(--acad-muted);"></p>
        </section>

        <section class="acad-card">
          <h3>Objetivo del Reto</h3>
          <p>${escapeHtml(meta.goal)}</p>
        </section>

        <section class="acad-card">
          <h3>Fases Recomendadas</h3>
          <ol class="acad-list">
            ${meta.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
        </section>

        <section class="acad-card">
          <h3>Pistas Progresivas <span data-hint-counter></span></h3>
          <ul class="acad-hint-list" data-hint-list></ul>
          <button type="button" class="acad-btn" data-next-hint>Mostrar siguiente pista</button>
        </section>

        <section class="acad-card">
          <h3>Rúbrica de Evaluación <span data-score-label>0 / 100 pts</span></h3>
          <div class="acad-progress-bar"><div class="acad-progress-fill" data-score-fill></div></div>
          <div class="acad-rubric-list" data-rubric-list></div>
        </section>

        <section class="acad-card">
          <h3>Notas de Arquitectura</h3>
          <button type="button" class="acad-btn acad-btn--ghost" data-toggle-solution>
            Revelar notas de arquitectura
          </button>
          <div class="acad-solution-box" data-solution-box hidden>
            ${escapeHtml(meta.solution)}
          </div>
        </section>
      </div>
    `;

    document.body.append(launcher, backdrop, drawer);

    const badgeEl = launcher.querySelector("[data-acad-badge]");
    const closeBtn = drawer.querySelector(".acad-close");
    const modeBtns = drawer.querySelectorAll("[data-mode]");
    const hintList = drawer.querySelector("[data-hint-list]");
    const hintCounter = drawer.querySelector("[data-hint-counter]");
    const nextHintBtn = drawer.querySelector("[data-next-hint]");
    const rubricList = drawer.querySelector("[data-rubric-list]");
    const scoreLabel = drawer.querySelector("[data-score-label]");
    const scoreFill = drawer.querySelector("[data-score-fill]");
    const toggleSolBtn = drawer.querySelector("[data-toggle-solution]");
    const solutionBox = drawer.querySelector("[data-solution-box]");
    const progressSelect = drawer.querySelector("[data-progress-state]");
    const resetPracticeBtn = drawer.querySelector("[data-reset-practice]");
    const exportProgressBtn = drawer.querySelector("[data-export-progress]");
    const importProgressInput = drawer.querySelector("[data-import-progress]");
    const importFeedback = drawer.querySelector("[data-import-feedback]");

    const itemId = normalizePath();

    const progress = window.CursoProgress;
    if (progressSelect) {
      progressSelect.disabled = !progress;
      if (progress) {
        progressSelect.value = progress.getItemState(itemId);
        progressSelect.addEventListener("change", () => {
          const state = progressSelect.value;
          const rubricPassed = meta.rubric.every(item => checks[item.id] === true);
          if (state === "dominado" && !rubricPassed) {
            importFeedback.textContent = "Completa la rúbrica antes de marcar Dominado.";
            progressSelect.value = progress.getItemState(itemId);
            return;
          }
          const evidence = state === "dominado" ? { evidence: "rubrica-completa" } : {};
          if (!progress.setItemState(itemId, state, evidence)) {
            importFeedback.textContent = "No se pudo guardar el progreso.";
            progressSelect.value = progress.getItemState(itemId);
          } else {
            importFeedback.textContent = "";
          }
        });
      }
    }

    if (resetPracticeBtn) {
      resetPracticeBtn.addEventListener("click", () => {
        revealedHints = 0;
        checks = {};
        saveState(storageKey("hints"), 0);
        saveState(storageKey("checks"), {});
        renderHints();
        renderRubric();
        if (importFeedback) importFeedback.textContent = "↺ Pistas y rúbrica de esta práctica reiniciadas.";
      });
    }

    if (exportProgressBtn) {
      exportProgressBtn.disabled = !progress;
      exportProgressBtn.addEventListener("click", () => progress?.exportProgress());
    }

    if (importProgressInput) {
      importProgressInput.disabled = !progress;
      importProgressInput.addEventListener("change", async () => {
        const file = importProgressInput.files?.[0];
        if (!file || !progress) return;
        const result = await progress.importProgress(file);
        if (progressSelect) progressSelect.value = progress.getItemState(itemId);
        if (importFeedback) importFeedback.textContent = result.ok
          ? `Progreso importado (${result.count} registros en el archivo).`
          : result.message;
        importProgressInput.value = "";
      });
    }

    function renderMode() {
      badgeEl.textContent = mode === "learn" ? "Aprendizaje" : mode === "challenge" ? "Desafío" : "Demo";
      modeBtns.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.mode === mode);
      });
      document.documentElement.dataset.academyMode = mode;

      const isChallenge = mode === "challenge";
      if (nextHintBtn) nextHintBtn.disabled = isChallenge || revealedHints >= meta.hints.length;
      if (toggleSolBtn) {
        toggleSolBtn.disabled = isChallenge;
        toggleSolBtn.textContent = isChallenge
          ? "🔒 Bloqueado en Modo Desafío"
          : (solutionBox.hasAttribute("hidden") ? "Revelar notas de arquitectura" : "Ocultar notas de arquitectura");
      }
      if (isChallenge && solutionBox) solutionBox.setAttribute("hidden", "");
    }

    function renderHints() {
      const total = meta.hints.length;
      const visible = Math.min(revealedHints, total);
      hintCounter.textContent = `${visible}/${total}`;
      hintList.innerHTML = "";

      for (let i = 0; i < visible; i++) {
        const li = document.createElement("li");
        li.className = "acad-hint-item";
        li.textContent = `Pista ${i + 1}: ${meta.hints[i]}`;
        hintList.appendChild(li);
      }

      if (visible === 0) {
        const li = document.createElement("li");
        li.className = "acad-hint-item";
        li.style.borderLeftColor = "var(--acad-border)";
        li.textContent = "Intenta resolverlo primero; usa una pista solo si te bloqueas.";
        hintList.appendChild(li);
      }

      nextHintBtn.disabled = visible >= total;
      nextHintBtn.textContent = visible >= total
        ? "Todas las pistas mostradas"
        : `Mostrar siguiente pista (${visible + 1}/${total})`;
    }

    function renderRubric() {
      rubricList.innerHTML = "";
      let totalPts = 0;

      meta.rubric.forEach((item) => {
        const isChecked = Boolean(checks[item.id]);
        if (isChecked) totalPts += item.pts;

        const row = document.createElement("label");
        row.className = "acad-check-row";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.checked = isChecked;
        input.addEventListener("change", () => {
          checks[item.id] = input.checked;
          saveState(storageKey("checks"), checks);
          renderRubric();
        });

        const text = document.createElement("span");
        text.textContent = item.label;

        const pts = document.createElement("span");
        pts.className = "acad-pts";
        pts.textContent = `${item.pts} pts`;

        row.append(input, text, pts);
        rubricList.appendChild(row);
      });

      scoreLabel.textContent = `${totalPts} / 100 pts`;
      scoreFill.style.width = `${totalPts}%`;
    }

    function openDrawer() {
      drawer.inert = false; // Reactiva controles al mostrar el panel.
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      launcher.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeDrawer() {
      backdrop.classList.remove("is-open");
      drawer.classList.remove("is-open");
      launcher.setAttribute("aria-expanded", "false");
      launcher.focus();
      drawer.inert = true; // Retira controles ocultos después de devolver el foco.
    }

    launcher.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        mode = btn.dataset.mode;
        saveState(storageKey("mode"), mode);
        renderMode();
      });
    });

    nextHintBtn.addEventListener("click", () => {
      if (revealedHints < meta.hints.length) {
        revealedHints += 1;
        saveState(storageKey("hints"), revealedHints);
        renderHints();
      }
    });

    toggleSolBtn.addEventListener("click", () => {
      const willShow = solutionBox.hasAttribute("hidden");
      if (willShow) {
        solutionBox.removeAttribute("hidden");
        toggleSolBtn.textContent = "Ocultar notas de arquitectura";
      } else {
        solutionBox.setAttribute("hidden", "");
        toggleSolBtn.textContent = "Revelar notas de arquitectura";
      }
    });

    renderMode();
    renderHints();
    renderRubric();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function start() {
    init(); // CursoProgress ya está disponible en este mismo archivo consolidado.
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();


/**
 * ============================================================================
 * INTERFAZ COMPARTIDA DEL MÓDULO
 * Compone cabecera, teoría, guía, práctica y evaluación a partir del HTML.
 * Usa el registro local para navegar y el motor de diapositivas para guardar la lectura.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    if (typeof document === "undefined" || !document.currentScript?.src) return;
    const body = document.body; // Lee las opciones declaradas por el módulo.
    const academyRoot = new URL("../../", document.currentScript.src); // Ubica Resources en HTTP local y file://.
    const registry = window.ACADEMY_PORTAL_REGISTRY; // Usa el registro local cuando la vista está matriculada.
    const registeredModules = (registry?.resources || []).filter(item => item.kind === "module");
    const currentPath = new URL(location.href); // Normaliza enlaces a carpetas, consultas y fragmentos.
    currentPath.search = "";
    currentPath.hash = "";
    if (currentPath.pathname.endsWith("/")) currentPath.pathname += "index.html";
    const currentModule = registeredModules.find(item => new URL(item.href, academyRoot).href === currentPath.href);
    const course = registry?.navigation.find(item => item.id === currentModule?.courseId); // Conserva los metadatos del curso actual.
    const rawFolder = body.dataset.gitModule || body.dataset.courseModule || currentModule?.title || document.title;
    const topicFolder = rawFolder; // Mantiene el título histórico de los módulos existentes.
    const fileBase = currentPath.pathname.split("/").at(-1).replace(/\.html?$/i, ""); // Ayuda a resolver apuntes anteriores.
    const fixedGitTheme = Boolean(body.dataset.gitModule); // Activa la lectura acreditada compatible con el progreso del piloto.
    const docFile = currentModule?.docFile || body.dataset.courseDocFile; // La ficha puede identificar su apunte exacto.
    const portalHref = new URL("index.html", academyRoot).href; // Resuelve los accesos generales desde el motor.
    const docsHref = new URL(course?.docs?.href || portalHref, academyRoot); // Destino registrado o entrada de la academia.
    if (body.dataset.courseDocs) docsHref.href = new URL(body.dataset.courseDocs, location.href).href; // Admite vistas de plantilla.
    if (docFile) docsHref.searchParams.set("doc", docFile); // El visor abre la guía solicitada.
    const meta = {
        badge: course?.badge || document.querySelector(".brand-badge")?.textContent.trim() || "📘 CURSO WEB",
        levelLabel: course?.title ? "🔀 " + course.title : "📘 Curso",
        filter: course?.id || "all",
        docsHref: docsHref.href,
        portalHref,
    };
    const icon = currentModule?.icons?.[0] || course?.icons?.[0]; // Respeta las marcas declaradas por el curso.
    if (icon) {
        const link = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement("link")), { rel: "icon" });
        link.type = "image/svg+xml"; // También funciona con la red externa bloqueada.
        link.href = new URL("RESOURCES COURSE/assets/icons/" + icon, academyRoot).href;
    }
    const tech = body.dataset.tech || (fixedGitTheme ? "git" : course?.theme); // El tema fijo reemplaza la paleta aleatoria.
    if (tech) {
        body.dataset.tech = tech; // Selecciona la identidad de la hoja consolidada.
        body.dataset.theme ||= tech; // Respeta una variante explícita existente.
    }

    const slides = Array.from(document.querySelectorAll('.presentation-wrapper .slide')); // Declara e inicializa variable local
    if (slides.length === 0) return; // Evalúa condición lógica

    // Extrae datos de la portada (Slide 1)
    const heroSlide = slides[0]; // Declara e inicializa variable local
    const heroHeading = heroSlide.querySelector('h1'); // Localiza el título principal de la portada
    let heroTitle = topicFolder; // Usa el nombre de carpeta como respaldo
    if (heroHeading) {
        const headingClone = heroHeading.cloneNode(true); // Clona para normalizar saltos sin alterar el DOM original
        headingClone.querySelectorAll('br').forEach((br) => br.replaceWith(' ')); // Evita unir palabras separadas por <br>
        heroTitle = headingClone.textContent.replace(/\s+/g, ' ').trim() || topicFolder; // Normaliza espacios múltiples
    }
    const heroDesc = (heroSlide.querySelector('.hero-subtitle, .lead-text') || [...heroSlide.querySelectorAll('p')].find(p => !p.closest('.course-learning-guide')))?.textContent.trim() || ''; // Prioriza la descripción real y evita duplicar los requisitos plegables. // Declara e inicializa variable local
    const heroBadgeText = document.querySelector('.brand-badge')?.textContent.trim() || meta.badge; // Declara e inicializa variable local

    // Separa diapositivas de teoría vs Lab y Quiz
    const labSlides = []; // Declara e inicializa variable local
    const quizSlides = []; // Declara e inicializa variable local
    const theorySlides = []; // Declara e inicializa variable local

    slides.slice(1).forEach(s => {
        const isLab = s.dataset.lab === 'true' || Boolean(s.querySelector('#labEditor, .lab-panel, #ckConsole, #screenConsole')); // Declara e inicializa variable local
        const isQuiz = Boolean(s.querySelector('.quiz-container, .quiz-box')); // Declara e inicializa variable local
        if (isLab) labSlides.push(s); // Evalúa condición lógica
        else if (isQuiz) quizSlides.push(s); // Evalúa condición alternativa
        else theorySlides.push(s); // Rama alternativa
    });

    // Construye el contenedor principal .jr-app-shell
    const shell = document.createElement('div'); // Declara e inicializa variable local
    shell.className = 'jr-app-shell';

    // 1. Barra superior: los dos extremos y los cinco destinos comparten un único montaje.
    const courseHome = currentModule ? new URL("../../index.html", currentPath) : null; // Resuelve el índice del curso desde la carpeta del módulo.
    const courseRoot = courseHome ? new URL("./", courseHome) : null; // Conserva el prefijo de publicación y file://.
    const sequence = currentModule ? registeredModules.filter(item => item.courseId === currentModule.courseId) : []; // Evita saltar entre cursos.
    const moduleIndex = sequence.indexOf(currentModule); // Determina la posición real dentro del itinerario.
    const previous = moduleIndex > 0 ? sequence[moduleIndex - 1] : null; // Omite el anterior en el primer módulo.
    const following = moduleIndex >= 0 ? (sequence[moduleIndex + 1] || window.ACADEMY_PORTAL_REGISTRY?.stageDestination(currentModule.courseId, 'activities')) : null; // El último módulo conduce a la primera actividad.

    function fillModuleNavigation(container) { // Reutiliza exactamente el mismo orden arriba y abajo.
        const appendLink = (href, label, title = label, primary = false) => { // Construye un enlace sin interpolar HTML.
            const link = document.createElement('a'); // Conserva navegación nativa por teclado.
            link.className = primary ? 'jr-nav-link primary' : 'jr-nav-link'; // Mantiene las clases visuales aprobadas.
            link.href = href; // Asigna el destino local.
            link.textContent = label; // Inserta el nombre visible como texto seguro.
            if (label === '📚 Portal del curso') setAcademyCoursePortalIcon(link, academyRoot, tech); // Comparte el icono del curso en ambas barras.
            link.title = title; // Explica el destino cuando corresponde.
            if (label === '🧪 Laboratorios') setAcademyLaboratoryIcon(link, academyRoot); // Reutiliza el icono en ambas barras del módulo.
            setAcademyNavigationSymbol(link, academyRoot, tech); // Comparte los pictogramas de las dos barras.
            container.appendChild(link); // Respeta el orden de inserción.
        };
        if (previous) appendLink(new URL(previous.href, academyRoot).href, '⬅ Anterior', previous.title); // Extremo izquierdo, cuando existe.
        appendLink(meta.portalHref, '🏠 Portal principal', 'Portal principal', true); // Primer destino general.
        if (courseHome) appendLink(courseHome.href, '📚 Portal del curso', course?.title || 'Portal del curso'); // Índice real, no un filtro del portal.
        appendLink(meta.docsHref, '📘 Documentación'); // Conserva la guía específica del módulo.
        if (courseRoot) { // Las plantillas de demostración no inventan rutas de actividades.
            appendLink(new URL('Ejercicios/index.html', courseRoot).href, '🧩 Ejercicios'); // Centro de ejercicios del curso.
            appendLink(new URL('Laboratorios/index.html', courseRoot).href, '🧪 Laboratorios'); // Centro de laboratorios del curso.
        }
        if (following) appendLink(new URL(following.href, academyRoot).href, 'Siguiente ➡', following.title); // Extremo derecho, cuando existe.
    }

    const topNav = document.createElement('nav'); // Crea la región de navegación superior.
    topNav.className = 'jr-top-nav'; // Reutiliza el diseño común.
    topNav.setAttribute('aria-label', 'Navegación superior del módulo'); // Distingue la región para tecnologías asistivas.
    const navBadge = document.createElement('span'); // Conserva la identificación del módulo.
    navBadge.className = 'jr-nav-badge'; // Aplica la insignia compartida.
    navBadge.textContent = meta.badge + ' · ' + topicFolder; // Evita interpretar títulos como HTML.
    const navLinks = document.createElement('div'); // Agrupa los enlaces de navegación.
    navLinks.className = 'jr-nav-right'; // Conserva el comportamiento responsive existente.
    fillModuleNavigation(navLinks); // Monta la secuencia central.
    topNav.append(navBadge, navLinks); // Compone la barra superior.
    if (courseRoot && window.ACADEMY_PORTAL_REGISTRY?.navigation) { // Limita el cambio de curso a módulos registrados.
        const switcher = document.createElement('details'); // Usa apertura nativa mediante teclado y puntero.
        switcher.className = 'academy-module-course-switch'; // Comparte los estilos del selector tecnológico.
        const summary = document.createElement('summary'); // Mantiene la cabecera compacta.
        summary.textContent = 'Cambiar de curso'; // Identifica la función del desplegable.
        const list = document.createElement('nav'); // Agrupa los destinos relacionados.
        list.className = 'academy-course-switcher'; // Reutiliza las píldoras existentes.
        list.setAttribute('aria-label', 'Cambiar de curso'); // Distingue la navegación cruzada.
        const folders = {git:'GIT y GITHUB',html:'HTML',css:'CSS',js:'JAVASCRIPT',node:'NODE'}; // Rutas públicas de las tecnologías.
        for (const item of window.ACADEMY_PORTAL_REGISTRY.navigation) { // Recorre el orden oficial.
            if (!folders[item.id]) continue; // Excluye filtros generales.
            const link = createAcademyNavigationLink(new URL(folders[item.id] + '/index.html', academyRoot).href, item.title, 'academy-course-pill'); // Abre la portada real.
            link.dataset.tech = item.id; // Hereda el acento del curso de destino.
            if (item.id === tech) link.setAttribute('aria-current','true'); // Identifica el curso abierto.
            if (item.icons?.[0]) { // Reutiliza marcas locales del registro.
                const img = document.createElement('img'); // Crea la imagen decorativa.
                img.src = new URL('RESOURCES%20COURSE/assets/icons/' + item.icons[0], academyRoot).href; // Resuelve el recurso sin CDN.
                img.alt = ''; // El texto ya proporciona nombre accesible.
                img.width = img.height = 18; // Mantiene proporción uniforme.
                link.prepend(img); // Sitúa marca y nombre juntos.
            }
            list.appendChild(link); // Respeta el orden del catálogo.
        }
        switcher.append(summary,list); // Agrupa los controles sin ocultar contenido pedagógico.
        topNav.appendChild(switcher); // Añade el acceso a la barra existente.
    }
    shell.appendChild(topNav); // Inserta la cabecera antes del contenido.

    // 2. Cabecera .jr-hero (usa textContent para no interpretar etiquetas literales como <iframe> o <form>)
    const hero = document.createElement('header'); // Declara e inicializa variable local
    hero.className = 'jr-hero';
    const badgeEl = document.createElement('span'); // Declara e inicializa variable local
    badgeEl.className = 'jr-hero-badge';
    badgeEl.textContent = heroBadgeText; // Actualiza texto plano en el DOM
    const h1El = document.createElement('h1'); // Declara e inicializa variable local
    h1El.textContent = heroTitle; // Actualiza texto plano en el DOM
    const pEl = document.createElement('p'); // Declara e inicializa variable local
    pEl.textContent = heroDesc; // Actualiza texto plano en el DOM
    pEl.className = 'jr-hero-description'; // Comparte la descripción de portada entre todas las tecnologías.
    hero.append(badgeEl, h1El, pEl);
    shell.appendChild(hero);
    // Conserva las guías originales y monta un respaldo común a partir del catálogo real.
    let readingGuide = heroSlide.querySelector('.course-learning-guide'); // Prioriza los requisitos pedagógicos escritos para el módulo.
    if (!readingGuide && currentModule && courseRoot) { // Los módulos registrados sin guía reciben el mismo componente de HTML.
        readingGuide = document.createElement('details'); // Usa el control nativo accesible de la plantilla.
        readingGuide.className = 'course-learning-guide'; // Comparte geometría, tema y comportamiento.
        readingGuide.dataset.academyGuide = 'catalog'; // Distingue el respaldo de una guía pedagógica específica.
        const summary = document.createElement('summary'); // Identifica el desplegable.
        summary.textContent = 'Qué debes saber y qué practicarás';
        readingGuide.appendChild(summary);
        const paragraph = (label, content) => { // Construye cada apartado con texto seguro y nodos reales.
            const p = document.createElement('p');
            const strong = document.createElement('strong');
            strong.textContent = label + ': ';
            p.append(strong, content);
            readingGuide.appendChild(p);
            return p;
        };
        if (previous) { // Recomienda el orden de estudio sin inventar requisitos obligatorios.
            const prior = createAcademyNavigationLink(new URL(previous.href, academyRoot).href, previous.title, '');
            paragraph('Repaso recomendado', prior);
        } else {
            paragraph('Preparación', 'Consulta la ruta de aprendizaje y los requisitos del curso antes de comenzar.');
        }
        paragraph('Competencia', heroDesc || currentModule.desc || currentModule.title); // Recupera el objetivo real de la portada o del catálogo.
        const practice = paragraph('Práctica del curso', 'Consulta las actividades disponibles: ');
        practice.append(createAcademyNavigationLink(new URL('Ejercicios/index.html', courseRoot).href, 'Ejercicios', ''), ' y ', createAcademyNavigationLink(new URL('Laboratorios/index.html', courseRoot).href, 'Laboratorios', ''), '.'); // No inventa asociaciones individuales.
    }
    if (readingGuide) hero.appendChild(readingGuide); // Mantiene la misma posición y estructura en los cinco cursos.

    // 3. Carrusel de teoría (#jrDocSlides)
    if (theorySlides.length > 0) { // Evalúa condición lógica
        const docBox = document.createElement('section'); // Declara e inicializa variable local
        docBox.className = 'jr-doc-slides';
        docBox.innerHTML = `
            <div class="jr-slides-bar">
                <div>
                    <div class="jr-slides-kicker">📘 TEORÍA INTERACTIVA — ${topicFolder.toUpperCase()}</div>
                    <div class="jr-slides-ind" id="jrSlideInd">Diapositiva 1 / ${theorySlides.length}</div>
                </div>
                <div class="jr-slides-btns">
                    <button type="button" class="jr-slide-btn" id="jrPrevBtn">⬅ Anterior</button>
                    <button type="button" class="jr-slide-btn" id="jrNextBtn">Siguiente ➡</button>
                    <button type="button" class="jr-slide-btn" id="jrMdToggleBtn" title="Leer la guía teórica completa sin salir de las diapositivas">📖 Guía</button>
                    <a class="jr-slides-apuntes" href="${meta.docsHref}">Apuntes ↗</a>
                </div>
            </div>
            <div id="jrSlidesBody"></div>
            <div class="jr-md-panel" id="jrMdPanel" aria-live="polite">
                <div class="jr-md-toc" id="jrMdToc"></div>
                <div class="jr-md-body" id="jrMdBody"><p>Cargando guía teórica...</p></div>
            </div>
        `;

        const slidesBody = docBox.querySelector('#jrSlidesBody'); // Declara e inicializa variable local
        theorySlides.forEach((s, idx) => {
            const pane = document.createElement('div'); // Declara e inicializa variable local
            pane.className = 'jr-doc-slide' + (idx === 0 ? ' active' : '');
            const content = s.querySelector('.slide-content') || s; // Declara e inicializa variable local
            while (content.firstChild) pane.appendChild(content.firstChild);
            // Sincroniza el número de DIAPOSITIVA N del kicker con la posición real en el carrusel (1..N)
            pane.querySelectorAll('.slide-kicker').forEach(k => {
                if (/DIAPOSITIVA\s+\d+/i.test(k.textContent)) {
                    k.textContent = k.textContent.replace(/DIAPOSITIVA\s+\d+/i, `DIAPOSITIVA ${idx + 1}`);
                }
            });
            slidesBody.appendChild(pane);
        });

        // Añade un indicador de posición de lectura sin alterar el registro de progreso.
        const readingPosition = document.createElement('progress'); // Usa semántica nativa de progreso.
        readingPosition.className = 'academy-slide-position'; // Comparte el acento tecnológico.
        readingPosition.max = theorySlides.length; // Representa las láminas reales.
        readingPosition.value = 1; // Comienza en la primera lámina.
        readingPosition.setAttribute('aria-label', 'Posición en las diapositivas'); // No confunde posición con evaluación.
        slidesBody.before(readingPosition); // Sitúa la referencia encima de la teoría.

        const panes = Array.from(slidesBody.querySelectorAll('.jr-doc-slide')); // Declara e inicializa variable local
        const ind = docBox.querySelector('#jrSlideInd'); // Declara e inicializa variable local
        const prevBtn = docBox.querySelector('#jrPrevBtn'); // Declara e inicializa variable local
        const nextBtn = docBox.querySelector('#jrNextBtn'); // Declara e inicializa variable local
        if (theorySlides.length) {
            // Añade el índice a la barra que el estudiante usa en el carrusel reconstruido.
            const indexBtn = document.createElement('button');
            indexBtn.type = 'button';
            indexBtn.className = 'jr-slide-btn';
            indexBtn.textContent = 'Índice de diapositivas';
            indexBtn.setAttribute('aria-haspopup', 'dialog');
            nextBtn.after(indexBtn);

            // El diálogo nativo gestiona Escape y limita el foco a los controles del índice.
            const slideIndex = document.createElement('dialog');
            slideIndex.className = 'jr-slide-index';
            slideIndex.setAttribute('aria-labelledby', 'jrSlideIndexTitle');
            slideIndex.innerHTML = '<h2 id="jrSlideIndexTitle">Índice de diapositivas</h2><form method="dialog"><button type="submit" class="jr-slide-btn" autofocus>Cerrar índice</button></form><ol></ol>';
            const choices = slideIndex.querySelector('ol');
            theorySlides.forEach((slide, idx) => {
                // Cada botón conserva el título de la diapositiva y comparte la navegación del carrusel.
                const row = document.createElement('li');
                const choice = document.createElement('button');
                choice.type = 'button';
                choice.className = 'jr-slide-btn';
                choice.textContent = slide.dataset.title || `Diapositiva ${idx + 1}`;
                choice.addEventListener('click', () => {
                    showSlide(idx);
                    recordReading();
                    slideIndex.close();
                });
                row.appendChild(choice);
                choices.appendChild(row);
            });
            docBox.appendChild(slideIndex);
            indexBtn.addEventListener('click', () => slideIndex.showModal());
            slideIndex.addEventListener('close', () => indexBtn.focus());
        }
        const gitFinish = fixedGitTheme ? document.createElement('button') : null;
        if (gitFinish) {
            // El final del carrusel ofrece registrar lectura, sin modificar el resultado de evaluación.
            gitFinish.type = 'button';
            gitFinish.className = 'jr-slide-btn';
            gitFinish.textContent = 'Completar lectura';
            nextBtn.after(gitFinish);
            gitFinish.addEventListener('click', () => {
                if (recordReading(true)) gitFinish.textContent = 'Lectura completada';
            });
        }
        let cur = 0; // Declara e inicializa variable local

        function showSlide(idx) { // Define función reutilizable
            cur = Math.max(0, Math.min(panes.length - 1, idx));
            panes.forEach((p, i) => { // Mantiene sincronizados los estados de la lámina.
                p.classList.toggle('active', i === cur); // Conserva el contrato visual existente.
                p.inert = i !== cur; // Evita que el teclado entre en láminas inactivas.
                p.setAttribute('aria-hidden', String(i !== cur)); // Oculta la teoría inactiva a tecnologías asistivas.
            });
            readingPosition.value = cur + 1; // Sincroniza la posición con el carrusel existente.
            ind.textContent = `Diapositiva ${cur + 1} / ${panes.length}`; // Actualiza contenido en el DOM.
            docBox.querySelectorAll('.jr-slide-index li button').forEach((choice, i) => { // Identifica la lámina actual al abrir el índice.
                if (i === cur) choice.setAttribute('aria-current','step'); // Comunica la posición sin confundirla con dominio.
                else choice.removeAttribute('aria-current'); // Evita múltiples posiciones activas.
            });
            prevBtn.disabled = cur === 0;
            nextBtn.disabled = cur === panes.length - 1;
            if (gitFinish) gitFinish.hidden = cur !== panes.length - 1;
        }
        /** Registra que el estudiante navegó por la teoría en el mismo historial que usa el cuestionario. */
        function recordReading(complete = false) {
            if (!fixedGitTheme && !body.dataset.courseProgressKey) return false; // Graba solo para módulos registrados.
            return window.AcademySlides?.recordReading(complete) ?? false; // Comparte la persistencia del motor de diapositivas.
        }
        prevBtn.addEventListener('click', () => { showSlide(cur - 1); recordReading(); });
        nextBtn.addEventListener('click', () => { showSlide(cur + 1); recordReading(); });
        showSlide(0);

        // Visor integrado de la guía Markdown (.md) del módulo dentro de las diapositivas
        const mdToggleBtn = docBox.querySelector('#jrMdToggleBtn'); // Botón "📖 Guía"
        const mdPanel = docBox.querySelector('#jrMdPanel');         // Panel colapsable del lector
        const mdToc = docBox.querySelector('#jrMdToc');             // Barra superior de saltos a secciones ##
        const mdBody = docBox.querySelector('#jrMdBody');           // Contenedor HTML renderizado del .md
        let mdLoaded = false; // Evita recargar docs-data.js si ya se abrió antes.
        mdToggleBtn.setAttribute('aria-controls', mdPanel.id); // Vincula el botón al panel de lectura.
        mdToggleBtn.setAttribute('aria-expanded', 'false'); // Comunica el estado inicial cerrado.

        // Normaliza textos (sin tildes, minúsculas, sin extensión .md) para emparejar carpeta -> archivo .md
        const normText = (s) => String(s || '')
            .toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/\.md$/i, '')
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();

        function resolveDocKey(docsMap) { // Define función reutilizable
            const keys = Object.keys(docsMap || {}); // Declara e inicializa variable local
            if (keys.length === 0) return null; // Evalúa condición lógica
            if (docFile) return Object.hasOwn(docsMap, docFile) ? docFile : null; // Una asociación explícita ausente nunca se sustituye por una guía ajena.
            const targets = [normText(topicFolder), normText(rawFolder), normText(fileBase)].filter(Boolean); // Declara e inicializa variable local
            for (const target of targets) { // Itera sobre elementos o rango
                const exact = keys.filter(k => normText(k) === target); // Evita elegir arbitrariamente entre nombres equivalentes.
                if (exact.length === 1) return exact[0]; // Solo acepta una coincidencia inequívoca.
            }
            return null; // Sin correspondencia inequívoca se ofrece el índice, no un apunte de otro módulo.
        }

        function loadDocsScript(src) { // Define función reutilizable
            return new Promise((resolve, reject) => {
                if (window.DOCS_CONTENT) return resolve(window.DOCS_CONTENT); // Evalúa condición lógica
                const s = document.createElement('script'); // Declara e inicializa variable local
                s.src = src;
                s.onload = () => resolve(window.DOCS_CONTENT || {});
                s.onerror = () => reject(new Error('No se pudo cargar docs-data.js'));
                document.head.appendChild(s);
            });
        }

        mdToggleBtn?.addEventListener('click', async () => { // Registra escuchador de evento en el DOM
            const willOpen = !mdPanel.classList.contains('open'); // Declara e inicializa variable local
            mdPanel.classList.toggle('open', willOpen);
            mdToggleBtn.classList.toggle('active', willOpen);
            mdToggleBtn.setAttribute('aria-expanded', String(willOpen)); // Sincroniza el estado accesible con la visibilidad.
            if (!willOpen || mdLoaded) return; // Evalúa condición lógica

            const docsDataSrc = body.dataset.courseDocsData
                ? new URL(body.dataset.courseDocsData, location.href).href
                : new URL('docs-data.js', meta.docsHref).href; // Declara e inicializa variable local
            try {
                const docsMap = await loadDocsScript(docsDataSrc); // Declara e inicializa variable local
                const key = resolveDocKey(docsMap); // Declara e inicializa variable local
                if (!key || !docsMap[key]) { // Evalúa condición lógica
                    const message = document.createElement('p'); // Construye el aviso sin interpolar HTML.
                    message.append('No se encontró la guía asociada a este módulo. Consulta ', createAcademyNavigationLink(meta.docsHref, 'el índice de apuntes', ''), '.'); // Ofrece una salida real sin mostrar una guía incorrecta.
                    mdBody.replaceChildren(message); // Sustituye el estado de carga.
                    return; // Retorna el resultado de la función
                }
                mdBody.innerHTML = renderAcademyMarkdown(docsMap[key]).html; // Actualiza estructura HTML interna
                const h2s = Array.from(mdBody.querySelectorAll('h2')); // Declara e inicializa variable local
                mdToc.innerHTML = ''; // Actualiza estructura HTML interna
                h2s.forEach(h2 => {
                    const btn = document.createElement('button'); // Declara e inicializa variable local
                    btn.type = 'button';
                    btn.textContent = h2.textContent; // Conserva el encabezado completo, incluso cuando es largo.
                    btn.addEventListener('click', () => {
                        h2.tabIndex = -1; // Permite enfocar el destino sin añadirlo a la secuencia de tabulación.
                        h2.focus({ preventScroll: true }); // Traslada la lectura de teclado al encabezado elegido.
                        h2.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); // Respeta la preferencia de movimiento.
                    });
                    mdToc.appendChild(btn);
                });
                mdLoaded = true;

            } catch {
                const link = document.createElement('a');
                link.href = meta.docsHref;
                link.textContent = 'Apuntes ↗';
                const message = document.createElement('p');
                message.append('No se pudo cargar la guía en línea. Abre ', link, '.');
                mdBody.replaceChildren(message);
            }
        });

        shell.appendChild(docBox);
    }

    // 4. Rejilla principal (.jr-main-grid): Lab + Reto Práctico + Quiz
    const mainGrid = document.createElement('main'); // Declara e inicializa variable local
    mainGrid.className = 'jr-main-grid';

    function appendModuleCard(slide, className) {
        const card = document.createElement('section'); // Envuelve la práctica o el cuestionario como una tarjeta.
        card.className = className; // Laboratorios y cuestionarios ocupan la fila completa de la plantilla.
        const content = slide.querySelector('.slide-content') || slide; // Admite la diapositiva con o sin contenedor interior.
        // Conserva el ámbito visual del simulador al mover sus nodos al módulo reconstruido.
        const demoScope = slide.dataset.jsHttpDemo;
        const destination = demoScope ? document.createElement('div') : card;
        if (demoScope) {
            destination.dataset.jsHttpDemo = demoScope; // El selector global debe seguir a los controles reales.
            delete slide.dataset.jsHttpDemo; // Evita dos ámbitos, uno vacío y oculto.
            card.appendChild(destination);
        }
        while (content.firstChild) destination.appendChild(content.firstChild); // Mueve los nodos y conserva los eventos ya enlazados.
        card.querySelectorAll('.slide-kicker').forEach(kicker => {
            kicker.textContent = kicker.textContent.replace(/^DIAPOSITIVA\s+\d+\s*[·\-–]\s*/i, ''); // Retira la numeración del carrusel en la lectura continua.
        });
        mainGrid.appendChild(card); // Conserva el orden de la tarjeta en la cuadrícula.
    }
    labSlides.forEach(slide => appendModuleCard(slide, 'jr-card full-span')); // Los laboratorios preceden a la práctica.

    // Cada módulo aporta su práctica declarativa y mantiene su propia lógica de validación.
    const practice = document.querySelector('[data-course-practice], [data-git-lesson]');
    if (practice) mainGrid.appendChild(practice); // Conserva la posición de la práctica entre laboratorio y evaluación.

    quizSlides.forEach(slide => appendModuleCard(slide, 'jr-card full-span')); // Todas las tecnologías ocupan la fila completa después de la práctica.

    // Navegación interna: enlaza las regiones existentes sin ocultar ni reconstruir las prácticas.
    const studyNav = document.createElement('nav'); // Crea un mapa accesible de la lección.
    studyNav.className = 'academy-study-map'; // Aplica la distribución común.
    studyNav.setAttribute('aria-label','Contenido del módulo'); // Distingue la navegación interna.
    const studySections = []; // Conserva el orden real de las regiones.
    const theory = shell.querySelector('.jr-doc-slides'); // Localiza la teoría si existe.
    if (theory) studySections.push([theory,'Teoría interactiva','academy-study-theory']); // Enlaza las láminas originales.
    const cards = [...mainGrid.children]; // Recupera las prácticas y evaluaciones ya montadas.
    for (const [index,card] of cards.entries()) { // Mantiene el orden y no deduplica actividades.
        const kind = index < labSlides.length ? 'Laboratorio' : card === practice ? 'Práctica guiada' : 'Autoevaluación'; // Clasifica según el montaje real.
        const heading = card.querySelector('h2,h3'); // Usa el título original cuando existe.
        studySections.push([card,heading?.textContent.trim() || kind,'academy-study-part-' + (index + 1)]); // Conserva la descripción real.
    }
    for (const [section,label,id] of studySections) { // Construye un acceso por región.
        if (!section.id) section.id = id; // Respeta cualquier identificador previo.
        const link = createAcademyNavigationLink('#' + section.id,label,'academy-study-link'); // Enlaza el mismo nodo, sin duplicar información.
        studyNav.appendChild(link); // Conserva el recorrido pedagógico.
    }
    if (studySections.length > 1) hero.after(studyNav); // Evita una barra redundante en módulos simples.

    shell.appendChild(mainGrid);

    // Repite la navegación central al final de la lección sin duplicar los enlaces.
    if (currentModule) { // Solo los módulos registrados tienen navegación inferior.
        const { nav: bottomModNav, group: bottomLinks } = createAcademyDock(currentModule.title || topicFolder, 'Navegación entre módulos', true); // Reutiliza la cápsula universal.
        fillModuleNavigation(bottomLinks); // Aplica el mismo orden y las mismas rutas.
        if (courseRoot) {
            const projectsLink = document.createElement('a');
            projectsLink.className = 'jr-nav-link';
            projectsLink.href = new URL('Proyectos/index.html', courseRoot).href;
            setAcademyLaboratoryIcon(projectsLink, academyRoot, 'Índice de proyectos', 'ui-folder.svg');
            const nextBtn = [...bottomLinks.querySelectorAll('a')].find(a => a.href === (following ? new URL(following.href, academyRoot).href : '')); // Identifica el destino, no el pictograma.
            if (nextBtn) bottomLinks.insertBefore(projectsLink, nextBtn);
            else bottomLinks.appendChild(projectsLink);
        }
        for (const link of bottomLinks.querySelectorAll('a')) link.classList.add('academy-hud-btn'); // Comparte los controles de la cápsula inferior.
        shell.appendChild(bottomModNav); // Añade la barra al final del contenedor principal
    }

    document.body.classList.add('jr-unified');
    document.body.prepend(shell);

})();




/* Contrato visual de actividades: reutiliza los nodos originales sin reconstruir los formularios. */
(() => {
    'use strict'; // Evita asignaciones globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Admite pruebas sin DOM.
    function mountActivityModel() { // Normaliza las cabeceras declaradas de los distintos tipos de actividad.
        const header = document.querySelector('[data-academy-activity-model]'); // Identifica únicamente las vistas migradas.
        if (!header || header.dataset.activityMounted) return; // Impide montar dos veces la misma cabecera.
        const type = header.dataset.academyActivityModel; // Lee la categoría pedagógica.
        if (!['exercise', 'laboratory', 'assessment', 'project'].includes(type)) return; // Rechaza categorías no contempladas.
        header.classList.add('academy-practice-header'); // Reutiliza la cabecera visual común.
        const title = header.querySelector('h1'); // Conserva el encabezado semántico existente.
        const badge = header.querySelector('[data-activity-badge]'); // Obtiene la etiqueta declarativa.
        const description = header.querySelector('[data-activity-description]'); // Obtiene la descripción de la actividad.
        if (title) title.classList.add('academy-card-title'); // Homologa la tipografía con el resto de la academia.
        if (badge) badge.classList.add('academy-exercise-badge'); // Aplica la misma etiqueta en todos los modelos.
        if (description) description.classList.add('academy-practice-description'); // Comparte el estilo descriptivo.
        // Normaliza únicamente accesos relacionados; la marca del portal sigue su propia regla.
        for (const link of header.querySelectorAll('a')) { // Recorre enlaces ya presentes en la cabecera.
            const label = link.textContent.trim().replace(/^(?:🎯|📚|📘|🧪)\s*/u, ''); // Retira el símbolo anterior si existe.
            const icon = /^Módulo \d/i.test(label) ? '📚' : /^(?:Lab|Laboratorio) \d/i.test(label) ? '🧪' : ''; // Diferencia módulos y laboratorios.
            if (icon) link.textContent = icon + ' ' + label; // Conserva el nombre y destino del recurso.
        }
        header.dataset.activityMounted = 'true'; // Registra el montaje finalizado.
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountActivityModel, { once: true }); // Espera el HTML.
    else mountActivityModel(); // Monta inmediatamente cuando el documento está listo.
})();

/* Centro universal de laboratorios: presentación común de las prácticas declaradas. */
(() => {
    'use strict'; // Evita variables globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Omite entornos Node sin DOM completo.
    function mountLaboratoryCenter() { // Comparte el montaje entre cursos.
        const source = document.querySelector('[data-academy-lab-index]'); // Localiza el índice declarativo.
        const header = document.querySelector('[data-academy-lab-header]'); // Localiza la portada.
        if (!source || !header || source.dataset.mounted) return; // Evita montajes incompletos o repetidos.
        if (header.dataset.labTitle) { // Compone la portada desde los datos de cada curso.
            header.className = 'course-surface'; // Reutiliza la superficie universal.
            header.innerHTML = '<div class="academy-topbar"><span class="academy-badge"></span><nav data-academy-lab-nav></nav></div><div class="academy-hero"><div class="academy-card-heading"><h1 class="academy-card-title"></h1><span class="academy-card-label" data-level="fundamentos">Laboratorios</span></div><p class="academy-hero-lead academy-card-description"></p></div>'; // Estructura fija, sin interpolar datos.
            header.querySelector('.academy-badge').textContent = header.dataset.labBadge; // Identifica el curso y su cantidad.
            header.querySelector('h1').textContent = header.dataset.labTitle; // Inserta el título como texto.
            header.querySelector('p').textContent = header.dataset.labDescription; // Inserta la descripción pedagógica.
        }
        const nav = header.querySelector('[data-academy-lab-nav]'); // Localiza la navegación creada.
        if (!nav) return; // Conserva la compatibilidad con portadas incompletas.
        const routes = [['../../index.html', '🏠 Portal principal'], ['../index.html', '📚 Portal del curso'], ['../Documentacion/index.html', '📘 Documentación'], ['../Ejercicios/index.html', '🧩 Ejercicios'], ['../Evaluaciones/index.html', 'Evaluaciones'], ['../Laboratorios/index.html', '🧪 Laboratorios'], ['../Proyectos/index.html', 'Proyectos']]; // Orden universal y rutas offline.
        nav.className = 'academy-pill-nav'; // Aplica el componente de navegación compartido.
        nav.setAttribute('aria-label', 'Navegación del curso'); // Nombra la región accesible.
        for (const [href, label] of routes) { // Recorre los destinos en orden.
            const link = document.createElement('a'); // Crea un enlace nativo.
            link.className = 'academy-pill-btn'; // Reutiliza el estilo de botón.
            link.href = href; // Resuelve la ruta relativa.
            link.textContent = label; // Evita interpretar HTML.
            if (label === '📚 Portal del curso') setAcademyCoursePortalIcon(link, new URL('../../', location.href), document.body.dataset.tech); // Usa la misma marca en el centro de laboratorios.
            if (label === '🧪 Laboratorios') setAcademyLaboratoryIcon(link, new URL('../../', location.href)); // Homologa el acceso en el centro.
            setAcademyNavigationSymbol(link, new URL('../../', location.href), document.body.dataset.tech); // Completa los iconos del centro.
            nav.appendChild(link); // Conserva el orden declarado.
        }
        for (const group of source.querySelectorAll('[data-lab-level]')) { // Homologa los niveles.
            group.classList.add('course-surface'); // Aplica el panel existente.
            const list = group.querySelector('ol'); // Conserva la numeración semántica.
            if (!list) continue; // Omite grupos vacíos.
            list.classList.add('course-module-grid'); // Reutiliza la rejilla.
            for (const link of list.querySelectorAll('li > a')) { // Presenta las tarjetas declaradas.
                const label = document.createElement('span'); // Construye la etiqueta.
                label.className = 'course-level'; // Reutiliza el estilo existente.
                label.dataset.level = group.dataset.labLevel; // Selecciona el nivel.
                label.textContent = group.dataset.labLevel.charAt(0).toUpperCase() + group.dataset.labLevel.slice(1); // Capitaliza el nombre.
                const title = link.querySelector('strong'); // Localiza el título sin alterar la descripción ni la ruta.
                if (title) { // Conserva las tarjetas que no declaran título fuerte.
                    if (!title.querySelector('.academy-lab-mark')) { // Evita duplicar un icono ya presente.
                        setAcademyLaboratoryIcon(title, new URL('../../', location.href), title.textContent.trim()); // Reutiliza el matraz SVG temático sin fondo.
                    }
                    title.after(label); // Sitúa la etiqueta después del título.
                }
            }
        }
        source.dataset.mounted = 'true'; // Registra el montaje.
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountLaboratoryCenter, { once: true }); // Espera el documento.
    else mountLaboratoryCenter(); // Monta si el documento está listo.
})();

/* Exhibición universal: los cursos aportan datos, no copias del diseño. */
(() => {
    'use strict'; // Evita variables globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Admite pruebas sin DOM.
    function mountExhibition() { // Compone la vista compartida cuando existe su punto de montaje.
        const root = document.querySelector('[data-exhibition-root]'); // Localiza el contenido de la plantilla.
        if (!root || root.dataset.mounted) return; // Evita montar dos veces la misma página.
        const registry = window.ACADEMY_PORTAL_REGISTRY; // Consume el registro local ya cargado.
        const id = new URLSearchParams(location.search).get('course'); // Identifica el curso solicitado.
        const course = registry?.navigation.find(item => item.group === 'courses' && item.id === id); // Valida el identificador.
        const exhibition = registry?.resources.find(item => item.courseId === id && item.kind === 'exhibition'); // Obtiene la portada.
        if (!course || !exhibition?.exhibition) return; // Conserva el enlace de retorno si no existe el curso.
        const projects = registry.resources.filter(item => item.courseId === id && item.cat === 'proyectos' && item.kind !== 'exhibition' && item.exhibition).sort(registry.curricularCompare); // Orden curricular compartido de los proyectos declarados.
        const base = new URL('../../', location.href); // Resuelve la raíz desde la plantilla única.
        const iconName = course.icons?.[0]; // Mantiene la marca tecnológica principal.
        document.body.dataset.tech = course.theme || id; // Activa la paleta del curso.
        document.title = exhibition.title + ' | Academia Web'; // Identifica la pestaña.
        if (iconName) document.querySelector('link[rel="icon"]').href = new URL('RESOURCES%20COURSE/assets/icons/' + iconName, base).href; // Actualiza el favicon.
        function node(tag, cls, label) { // Crea nodos sin interpretar cadenas como HTML.
            const element = document.createElement(tag); // Usa elementos semánticos.
            if (cls) element.className = cls; // Asigna el componente visual.
            if (label) element.textContent = label; // Conserva texto seguro.
            return element; // Devuelve el nodo listo.
        }
        function link(href, label, cls = 'academy-pill-btn') { // Construye accesos locales reutilizables.
            const element = node('a', cls, label); // Reutiliza el botón aprobado.
            element.href = new URL(href, base).href; // Mantiene rutas absolutas respecto del repositorio.
            return element; // Entrega el enlace.
        }
        const home = registry.resources.find(item => item.courseId === id && item.tag === 'Índice'); // Localiza el portal real.
        const header = node('header', 'course-surface'); // Crea la portada común.
        const bar = node('div', 'academy-topbar'); // Agrupa distintivo y navegación.
        const topBadge = node('span', 'academy-badge', exhibition.exhibition.badge); // Presenta el distintivo del curso.
        if (iconName) { // Conserva el icono tecnológico en la insignia superior del portafolio.
            const badgeIcon = node('img', 'academy-card-icon');
            badgeIcon.src = new URL('RESOURCES%20COURSE/assets/icons/' + iconName, base).href;
            badgeIcon.alt = '';
            badgeIcon.width = badgeIcon.height = 16;
            topBadge.prepend(badgeIcon, ' ');
        }
        bar.appendChild(topBadge);
        const nav = node('nav', 'academy-pill-nav'); // Crea una región de navegación.
        nav.setAttribute('aria-label', 'Recursos del curso'); // Proporciona un nombre accesible.
        nav.appendChild(link('index.html', '🏠 Portal principal')); // Regresa al portal general.
        if (home) { // Solo ofrece destinos registrados.
            const homeLink = link(home.href, 'Portal del curso'); // Prepara el acceso al curso.
            setAcademyCoursePortalIcon(homeLink, base, id); // Aplica su marca tecnológica.
            nav.appendChild(homeLink); // Inserta el acceso.
            const courseBase = home.href.slice(0, home.href.lastIndexOf('/') + 1); // Resuelve los recursos del curso.
            for (const [route, label] of [['Documentacion/index.html', '📘 Apuntes'], ['Ejercicios/index.html', '🧩 Ejercicios'], ['Laboratorios/index.html', 'Laboratorios'], ['Evaluaciones/index.html', '✅ Evaluaciones']]) { // Mantiene los destinos comunes.
                const access = link(courseBase + route, label); // Crea el enlace al recurso.
                if (label === 'Laboratorios') setAcademyLaboratoryIcon(access, base); // Conserva el matraz temático.
                nav.appendChild(access); // Mantiene el orden.
            }
        }
        bar.appendChild(nav); // Completa la barra superior.
        header.appendChild(bar); // Inserta la navegación.
        const hero = node('div', 'academy-hero'); // Crea la introducción.
        const heading = node('div', 'academy-card-heading'); // Alinea título y etiqueta.
        const badge = node('span', 'academy-card-label', 'Portafolio'); // Conserva la etiqueta aprobada.
        badge.dataset.level = 'fundamentos'; // Aplica la variante existente.
        heading.append(node('h1', 'academy-card-title', exhibition.title), badge); // Compone la cabecera.
        hero.append(heading, node('p', 'academy-hero-lead academy-card-description', exhibition.exhibition.description)); // Añade la descripción.
        header.appendChild(hero); // Completa la portada.
        const section = node('section', 'course-surface'); // Agrupa los proyectos.
        section.setAttribute('aria-labelledby', 'lista-proyectos'); // Vincula la región con su título.
        const top = node('div', 'academy-topbar'); // Aloja título y accesos relacionados.
        const title = node('h2', 'section-title', 'Proyectos Integradores ('); // Inicia el encabezado.
        title.id = 'lista-proyectos'; // Identifica el encabezado.
        title.append(node('span', 'count', String(projects.length)), ')'); // Calcula el total real.
        const related = node('nav', 'academy-pill-nav'); // Agrupa exhibidores.
        related.setAttribute('aria-label', 'Exhibidores relacionados'); // Identifica la navegación.
        const allProjectsLink = link('index.html?filter=proyectos', 'Todos los proyectos');
        setAcademyNavigationSymbol(allProjectsLink, base, id); // Añade icono de carpeta al portafolio general.
        related.appendChild(allProjectsLink);
        for (const other of registry.resources.filter(item => item.kind === 'exhibition' && item.courseId !== id)) { // Incluye los demás cursos activos.
            const otherLink = link(other.href, other.title);
            const otherIcon = academyCourseIconFiles[other.courseId];
            if (otherIcon) { // Muestra el icono de cada tecnología en los accesos entre exhibiciones.
                const img = node('img', 'academy-card-icon');
                img.src = new URL('RESOURCES%20COURSE/assets/icons/' + otherIcon, base).href;
                img.alt = '';
                img.width = img.height = 16;
                otherLink.prepend(img, ' ');
            }
            related.appendChild(otherLink); // Conserva la ruta compatible.
        }
        top.append(title, related); // Completa el encabezado.
        const list = node('ol', 'course-module-grid'); // Reutiliza la cuadrícula aprobada.
        list.dataset.academyProjectExhibition = ''; // Identifica el contrato visual.
        for (const project of projects) { // Construye cada ficha del registro.
            const item = node('li'); // Mantiene la semántica de lista.
            const card = link(project.href, '', 'card'); // Crea la tarjeta principal navegable.
            const cardHeading = node('div', 'academy-card-heading'); // Alinea título y nivel.
            const name = node('strong', 'academy-card-title card-title', project.title); // Usa el nombre registrado.
            if (iconName) { // Añade la marca local cuando está disponible.
                const img = node('img', 'academy-card-icon'); // Crea el icono decorativo.
                img.src = new URL('RESOURCES%20COURSE/assets/icons/' + iconName, base).href; // Resuelve el archivo local.
                img.alt = ''; // El texto contiguo identifica el recurso.
                img.width = img.height = 16; // Conserva las dimensiones aprobadas.
                name.prepend(img); // Coloca la marca antes del título.
            }
            const level = node('span', 'course-level academy-card-label', project.exhibition.label); // Presenta el nivel pedagógico.
            level.dataset.level = project.exhibition.level; // Selecciona su color.
            cardHeading.append(name, level); // Completa la cabecera.
            card.append(cardHeading, node('p', 'academy-card-description', project.exhibition.description), node('small', '', 'Abrir proyecto')); // Presenta la ficha.
            const actions = node('div', 'academy-project-actions'); // Crea acciones independientes sin enlaces anidados.
            actions.setAttribute('role', 'group'); // Agrupa recursos relacionados.
            actions.setAttribute('aria-label', 'Recursos de ' + project.title); // Identifica el proyecto.
            for (const action of project.exhibition.actions || []) {
                const actionLink = link(action.href, action.label, 'academy-pill-btn academy-project-action'); // Componente global uniforme de acciones.
                setAcademyNavigationSymbol(actionLink, base, id); // Sustituye emojis por iconos SVG sólidos locales.
                actions.appendChild(actionLink);
            }
            item.append(card, actions); // Conserva la distribución de HTML.
            list.appendChild(item); // Añade la ficha a la cuadrícula.
        }
        section.append(top, list); // Completa el portafolio.
        root.replaceChildren(header, section); // Sustituye el mensaje inicial.
        root.dataset.mounted = 'true'; // Registra el montaje correcto.
        try { sessionStorage.setItem('cursoProjectScope', id); } catch (_) {} // Conserva el ámbito sin exigir almacenamiento.
    }
    function enhanceAcademyExhibitionPage() {
        const list = document.querySelector('[data-academy-project-exhibition]');
        if (!list) return;
        const tech = document.body?.dataset?.tech || '';
        const base = new URL('../../', location.href);
        for (const navLink of document.querySelectorAll('.academy-topbar .academy-pill-nav a')) {
            setAcademyNavigationSymbol(navLink, base, tech);
        }
        for (const li of list.querySelectorAll(':scope > li')) {
            const card = li.querySelector(':scope > a.card');
            if (!card) continue;
            const rawHref = card.getAttribute('href') || '';
            const title = card.querySelector('.academy-card-title')?.textContent?.trim() || 'Proyecto';
            let actions = li.querySelector(':scope > .academy-project-actions');
            if (!actions) {
                actions = document.createElement('div');
                actions.className = 'academy-project-actions';
                li.appendChild(actions);
            }
            if (!actions.getAttribute('role')) actions.setAttribute('role', 'group');
            if (!actions.getAttribute('aria-label')) actions.setAttribute('aria-label', 'Recursos de ' + title);
            if (['css', 'js', 'node'].includes(tech) && rawHref) {
                const decoded = decodeURIComponent(rawHref);
                const dir = tech === 'node' && decoded.includes('Tareas/public/')
                    ? 'Tareas'
                    : decoded.replace(/\/[^/]+$/, '');
                const prefix = dir ? dir + '/' : '';
                const items = [
                    { href: rawHref, label: 'Abrir práctica' },
                    { href: encodeURI(prefix + 'rubrica.json'), label: 'Rúbrica' },
                    { href: encodeURI(prefix + 'documentacion/01-guia-construccion.md'), label: 'Guía' }
                ];
                actions.replaceChildren(...items.map(it => {
                    const a = document.createElement('a');
                    a.className = 'academy-pill-btn academy-project-action';
                    a.href = it.href;
                    a.textContent = it.label;
                    return a;
                }));
            }
            for (const a of actions.querySelectorAll('a')) {
                a.classList.add('academy-pill-btn', 'academy-project-action');
                setAcademyNavigationSymbol(a, base, tech);
            }
        }
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => { mountExhibition(); enhanceAcademyExhibitionPage(); }, { once: true });
    } else {
        mountExhibition();
        enhanceAcademyExhibitionPage();
    }
})();


/*
 * Adaptador transitorio de actividades Git en el motor central
 * Propósito: inyectar la barra flotante inferior de navegación (HUD) en ejercicios, evaluaciones
 *   y proyectos de Git y GitHub, conectando Anterior, Apuntes, Índice, Portal y Siguiente.
 * Responsabilidades:
 *   1. Mantener la secuencia de proyectos y el itinerario de ejercicios registrados con una evaluación al final de cada nivel.
 *   2. Calcular dinámicamente las rutas relativas hacia GIT y GITHUB/ y la raíz de la academia.
 *   3. Construir el HUD de forma segura con createElement/textContent sin innerHTML.
 * Dependencias: window.location.pathname, sessionStorage (cursoProjectScope opcional) y academy.css.
 */
(function () {
    // Activa el modo estricto para evitar asignaciones globales implícitas.
    'use strict';
    if (typeof window === 'undefined' || typeof document === 'undefined') return; // Admite pruebas sin navegador.
    if (!window.ACADEMY_PORTAL_REGISTRY?.activitySequences?.git) return; // Requiere el catálogo local.

    // Catálogo ordenado de los proyectos oficiales del curso y su guía Markdown asociada.
    const GIT_PROJECTS = window.ACADEMY_PORTAL_REGISTRY?.activitySequences?.git?.projects || [];

    // Orden pedagógico: cada reto autónomo cierra la práctica de su nivel antes de la evaluación.
    const GIT_ACTIVITIES = window.ACADEMY_PORTAL_REGISTRY?.activitySequences?.git?.activities || [];

    // Divide la ruta URL decodificada en segmentos no vacíos para localizar la carpeta del curso.
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean);
    // Busca el índice del segmento "GIT y GITHUB" dentro de la ruta actual.
    const gitIdx = parts.findIndex(p => p === 'GIT y GITHUB');
    // Reconstruye la ruta relativa interna a partir de la carpeta del curso.
    const relFromGit = gitIdx !== -1 ? parts.slice(gitIdx + 1).join('/') : '';
    // Calcula cuántos niveles '../' hacen falta para regresar a GIT y GITHUB/.
    const toGitRoot = gitIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - gitIdx)) : '../../';
    // Calcula la ruta relativa hacia la raíz general de la academia.
    const toPortalRoot = `${toGitRoot}../`;

    // Determina si la vista actual pertenece a ejercicios/evaluaciones o a proyectos.
    const isExercise = /^(ejercicios|evaluaciones)\//i.test(relFromGit);
    // Selecciona la lista de navegación correspondiente al tipo de vista.
    const isAssessment = /^Evaluaciones\//i.test(relFromGit); // Distingue el recorrido de las evaluaciones.
    const list = isExercise ? GIT_ACTIVITIES : GIT_PROJECTS; // Las evaluaciones enlazan el cierre de un nivel con el siguiente.
    // Busca la posición exacta de la página actual comparando sin distinguir mayúsculas/minúsculas.
    const curIdx = list.findIndex(item => item.path.toLowerCase() === relFromGit.toLowerCase());
    // Obtiene el descriptor del elemento actual o null si no figura en la lista.
    const current = curIdx !== -1 ? list[curIdx] : null;
    if (!current || !document.body.hasAttribute('data-global-activity-nav') || document.querySelector('.academy-hud')) return; // Migra solo consumidores explícitos y evita duplicados.

    // Usa la estructura visual de Inscripción de Materias (JS Junior 09) en los ejercicios Git.
    if (/^Ejercicios\//i.test(relFromGit)) {
        // El selector acota todos los estilos nuevos a las fichas de ejercicios.
        document.body.classList.add('academy-practice-ui');
        // Mantiene el coral Git como única variación cromática de identidad.
        document.body.dataset.tech = 'git';
        const main = document.querySelector('main'); // Conserva el contenedor original de la actividad.
        const heading = main?.querySelector('h1'); // Reutiliza el título real, sin duplicarlo.
        // Si la ficha ya declara la cabecera estándar, no la duplica ni mueve sus nodos.
        if (main && heading && !main.querySelector('.academy-practice-header')) {
            const level = relFromGit.split('/')[1] || 'Práctica'; // Obtiene el nivel de la carpeta.
            const header = document.createElement('header'); // Cabecera independiente como en JS 09.
            header.className = 'academy-practice-header'; // Identifica el componente visual común.
            const badge = document.createElement('span'); // Crea la insignia de contexto.
            badge.className = 'academy-exercise-badge'; // Reutiliza la forma de píldora del curso.
            // El número y nivel proceden del catálogo, no de textos particulares de cada simulador.
            const number = current?.label.match(/^\d{2}[A-F]?/)?.[0];
            // Construye una etiqueta de contexto uniendo número, tecnología y nivel; no cambia el título original.
            badge.textContent = [number ? 'EJERCICIO ' + number : 'EJERCICIO', 'GIT Y GITHUB', level.toUpperCase()].join(' · ');
            // Oculta exclusivamente la insignia original contigua para evitar duplicados.
            const oldBadge = heading.previousElementSibling;
            if (oldBadge?.matches('.hero-badge, .badge, .academy-exercise-badge')) oldBadge.hidden = true;
            // Conserva el h1 original y añade la descripción específica del catálogo como texto seguro.
            const description = document.createElement('p');
            // Vincula el párrafo con la tipografía y el espaciado de la descripción común.
            description.className = 'academy-practice-description';
            // current?.desc devuelve undefined si no hay descriptor; || sustituye ese valor por texto vacío antes de escribir en el DOM.
            description.textContent = current?.desc || '';
            // Inserta primero la etiqueta; el título y descripción se añaden según la estructura original.
            header.append(badge);
            // Mueve solo el título cuando es hijo directo de main; los simuladores con título interno conservan su DOM.
            if (heading.parentElement === main) {
                header.append(heading, description); // Conserva título y descripción en la misma cabecera.
                main.prepend(header); // La cabecera queda fuera de las tarjetas, como en JS 09.
                const introduction = document.createElement('section'); // Tarjeta equivalente a .enunciado.
                introduction.className = 'git-exercise-intro'; // Aplica el mismo lenguaje visual.
                // Agrupa únicamente los párrafos introductorios consecutivos, sin tocar formularios ni simuladores.
                const paragraphs = [];
                for (const child of main.children) {
                    // Salta la cabecera nueva, la navegación y elementos ocultos sin trasladarlos a la introducción.
                    if (child === header || child.matches('nav, [hidden]')) continue;
                    // Detiene la búsqueda al primer elemento que no sea párrafo para preservar el orden de las actividades.
                    if (child.tagName !== 'P') break;
                    // Guarda referencias a los nodos existentes antes de alterar main.children, que es una colección viva.
                    paragraphs.push(child);
                }
                if (paragraphs.length) {
                    main.insertBefore(introduction, paragraphs[0]); // Mantiene la posición original de la introducción.
                    introduction.append(...paragraphs); // Conserva texto, enlaces y nodos originales.
                }
            } else {
                // El diagnóstico avanzado tiene el título dentro de una tarjeta con otros controles.
                // Traslada solo el título a la cabecera para igualar JS 09; deja el resto de la tarjeta intacto.
                header.append(heading, description); // Iguala la jerarquía de la cabecera en paneles especiales.
                // Coloca la cabecera al comienzo de main sin reemplazar los controles del panel.
                main.prepend(header);
                // El panel original sigue conteniendo sus instrucciones, identificadores y controles.
            }
        }
    }

    // Calcula el elemento anterior y el siguiente dentro de la secuencia elegida.
    let prevItem = curIdx > 0 ? list[curIdx - 1] : null;
    // Solo ofrece Siguiente si la página actual pertenece al catálogo y existe otro elemento después.
    let nextItem = curIdx !== -1 && curIdx < list.length - 1 ? list[curIdx + 1] : null;

    // El cierre de cada etapa consulta el mismo contrato que los demás cursos.
    if (curIdx === list.length - 1) {
        nextItem = window.ACADEMY_PORTAL_REGISTRY?.stageRoute('git', isExercise ? 'laboratories' : 'nextCourse'); // Continúa al laboratorio o al siguiente curso.
    }

    const makeBtn = (href, text, title = '') => { // Conserva los destinos y usa el botón original de HTML.
        const icons = {'📘':'ui-book.svg','🏠':'ui-home.svg','🧪':'ui-lab.svg','🚀':'ui-folder.svg','📋':'ui-clipboard.svg'};
        const symbol = Object.keys(icons).find(key => text.startsWith(key + ' ')); // Localiza el icono de índice.
        const label = symbol ? text.slice(symbol.length).trim() : text.replace(/^⬅ /, '← ').replace(/ ➡$/, ' →'); // Usa las flechas de texto de HTML.
        return createAcademyHudLink(href, label, symbol ? icons[symbol] : undefined, toPortalRoot, title);
    };

    const { nav: hud, group } = createAcademyDock(current.label, 'Navegación de actividades de Git'); // Usa la misma estructura que HTML.
    // Conserva el favicon contextual, independiente del título de la barra.
    const tabIconName = /github|pull.requests?/i.test(current?.label || '') ? 'github' : 'git';
    const localIcon = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/' + tabIconName + '.svg'); // Resuelve el recurso local.
    const tabLink = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); // Recupera o crea el favicon.
    tabLink.type = 'image/svg+xml'; // Identifica el formato del recurso.
    tabLink.href = localIcon; // Conserva la marca en la pestaña del navegador.

    // Conserva el contrato de apuntes específicos para la navegación superior.
    const docQuery = current?.doc ? `?doc=${encodeURIComponent(current.doc)}` : '';
    // La barra inferior sigue el modelo compacto de HTML: anterior, índice, proyectos y siguiente.
    if (prevItem) group.appendChild(makeBtn(encodeURI(toGitRoot + prevItem.path), '⬅ Anterior: ' + prevItem.label, 'Anterior: ' + prevItem.label));
    const indexPath = isAssessment ? 'Evaluaciones/index.html' : isExercise ? 'Ejercicios/index.html' : 'Proyectos/index.html';
    const indexLabel = isAssessment ? '📋 Índice de evaluaciones' : isExercise ? '🧪 Índice de ejercicios' : '🚀 Índice de proyectos';
    group.appendChild(makeBtn(encodeURI(toGitRoot + indexPath), indexLabel)); // Conserva el índice contextual.
    if (isExercise) group.appendChild(makeBtn(encodeURI(toGitRoot + 'Proyectos/index.html'), '🚀 Índice de proyectos')); // Mantiene el acceso a proyectos.
    if (nextItem) group.appendChild(makeBtn(encodeURI(toGitRoot + nextItem.path), 'Siguiente: ' + nextItem.label + ' ➡', 'Siguiente: ' + nextItem.label));

    // Delega la barra superior al motor universal sin modificar el itinerario de Git.
    window.AcademyPracticeNavigation?.mount({ // Las páginas históricas siguen funcionando sin el motor nuevo.
        coursePrefix: toGitRoot, // Prefijo relativo del curso.
        repoPrefix: toPortalRoot, // Prefijo relativo del portal.
        previous: prevItem?.path, // Incluye las evaluaciones intercaladas del catálogo.
        following: nextItem?.path, // Respeta el siguiente paso pedagógico existente.
        documentation: 'Documentacion/index.html' + docQuery, // Conserva la guía específica de la actividad.
        sequence: list, index: curIdx, hud, category: isAssessment ? 'Evaluaciones' : isExercise ? 'Ejercicios' : 'Proyectos' // Reutiliza el itinerario Git.

    }); // Monta solo los consumidores que declaran la barra universal.

    // En consumidores antiguos sin menú superior, conserva los accesos imprescindibles.
    if (!document.querySelector('[data-academy-practice-nav][data-mounted="true"]')) {
        group.appendChild(makeBtn(encodeURI(toGitRoot + 'Documentacion/index.html') + docQuery, '📘 Apuntes')); // Conserva la guía específica.
        group.appendChild(makeBtn(encodeURI(toPortalRoot + 'index.html'), '🏠 Portal')); // Conserva el regreso al portal.
    }

    // Inserta el HUD al final del cuerpo del documento.
    document.body.appendChild(hud);
})();


/*
 * Compatibilidad histórica de progreso Git en el motor central
 * Propósito: registrar el último módulo visitado en Git y GitHub, migrar datos históricos en localStorage
 *   hacia las rutas canónicas actuales sin pérdida ni colisiones, y mostrar el estado de evaluaciones.
 * Responsabilidades:
 *   1. Traducir rutas históricas de módulos, ejercicios, proyectos y evaluación final a rutas canónicas.
 *   2. Migrar claves históricas en curso_web_progress, curso_web_last_module y curso_git_ultimo_modulo de forma idempotente.
 *   3. Conservar intacto el progreso de otros cursos (HTML y CSS, JavaScript, Node.js) y datos válidos existentes.
 *   4. Actualizar el enlace de reanudación [data-git-resume] y los estados [data-git-assessment-result] en el DOM.
 * Dependencias: atributos data-git-module, data-git-resume, data-course-progress y data-git-assessment-result.
 */
(function (root) {
    // Activa el modo estricto para evitar variables globales implícitas o errores silenciosos.
    'use strict';

    // Clave donde se persiste la ruta del último módulo visitado dentro del curso Git y GitHub.
    const resumeKey = 'curso_git_ultimo_modulo';

    // Mapa centralizado que traduce todas las rutas históricas retiradas a sus equivalentes canónicos actuales.
    const LEGACY_TO_CANONICAL = root.ACADEMY_PORTAL_REGISTRY?.legacyRoutes?.git || {}; // Consume las equivalencias declaradas en el registro global.

    /**
     * Resuelve cualquier ruta relativa o con prefijo "GIT y GITHUB/" hacia su ruta canónica dentro del curso.
     * @param {string} rutaEntrada Ruta almacenada o proveniente de data-git-module.
     * @returns {string} Ruta canónica relativa a GIT y GITHUB/ o cadena vacía si la entrada no es válida.
     */
    function resolverRutaCanonica(rutaEntrada) {
        // Rechaza valores que no sean cadenas de texto o que solo contengan espacios en blanco.
        if (typeof rutaEntrada !== 'string' || !rutaEntrada.trim()) return '';
        // Elimina espacios extremos y retira el prefijo del curso para consultar el mapa de rutas.
        const sinPrefijo = rutaEntrada.trim().replace(/^GIT y GITHUB\//, '');
        // Retorna la ruta canónica si existe en LEGACY_TO_CANONICAL; de lo contrario conserva la ruta ya limpia.
        return LEGACY_TO_CANONICAL[sinPrefijo] || sinPrefijo;
    }

    /**
     * Ejecuta la migración idempotente de registros históricos en localStorage hacia rutas canónicas.
     * Política de conservación de claves históricas:
     * - En `curso_git_ultimo_modulo` y `curso_web_last_module`, sobrescribe el valor solo si difiere de su ruta canónica.
     * - En `curso_web_progress`, fusiona el estado en la clave canónica (preservando `completed: true` ante colisiones)
     *   y elimina la clave histórica dentro de `curso_web_progress` para garantizar 0 escrituras en ejecuciones posteriores.
     * - Nunca modifica entradas de otros cursos (`HTML y CSS`, `JAVASCRIPT`, `NODE`).
     * @param {Storage} storage Objeto compatible con la interfaz Storage (`getItem`, `setItem`).
     * @returns {{migrated: number}} Cantidad de registros migrados en esta ejecución (0 si ya estaba migrado).
     */
    function migrarProgresoGit(storage) {
        // Verifica que exista un objeto de almacenamiento válido con métodos getItem y setItem.
        if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
            // Sin una interfaz de almacenamiento compatible no hay registros que migrar.
            return { migrated: 0 };
        }
        // Contador de migraciones efectivas realizadas; permanece en 0 si no hubo cambios.
        let migrated = 0;

        // El acceso a Storage puede fallar por permisos o cuota; la migración no debe impedir abrir el curso.
        try {
            // 1. Lee la clave dedicada del último módulo visitado en Git y GitHub.
            const ultimoGit = storage.getItem(resumeKey);
            // Solo procesa cadenas que pertenezcan al curso Git y GitHub.
            if (typeof ultimoGit === 'string' && ultimoGit.startsWith('GIT y GITHUB/')) {
                // Calcula la ruta canónica completa conservando el prefijo del curso.
                const canon = 'GIT y GITHUB/' + resolverRutaCanonica(ultimoGit);
                // Escribe únicamente si la ruta almacenada aún era histórica; en 2.ª ejecución canon === ultimoGit.
                if (canon !== ultimoGit) {
                    // Sustituye el valor histórico sin crear otra clave de almacenamiento.
                    storage.setItem(resumeKey, canon);
                    // Incrementa el contador solo después de una escritura que no lanzó excepción.
                    migrated += 1;
                }
            }

            // 2. Lee la clave compartida del último módulo general del portal.
            const rawPortalLast = storage.getItem('curso_web_last_module');
            // Comprueba que parezca un objeto JSON serializado antes de intentar parsearlo.
            if (typeof rawPortalLast === 'string' && rawPortalLast.trim().startsWith('{')) {
                // Aísla los errores de esta clave para que todavía se pueda migrar el mapa de progreso.
                try {
                    // JSON.parse recupera el valor serializado; el tipo y las propiedades se comprueban antes de usarlo como posición de navegación.
                    const parsed = JSON.parse(rawPortalLast);
                    // Actúa únicamente si la propiedad href existe y pertenece a GIT y GITHUB/.
                    if (parsed && typeof parsed.href === 'string' && parsed.href.startsWith('GIT y GITHUB/')) {
                        // Obtiene el href canónico equivalente.
                        const canonHref = 'GIT y GITHUB/' + resolverRutaCanonica(parsed.href);
                        // Solo actualiza si el href cambió; evita escrituras redundantes en ejecuciones repetidas.
                        if (canonHref !== parsed.href) {
                            // Spread conserva los metadatos del registro y la última propiedad href sustituye la antigua.
                            storage.setItem('curso_web_last_module', JSON.stringify({ ...parsed, href: canonHref }));
                            // Cuenta esta actualización independiente de la clave dedicada del curso.
                            migrated += 1;
                        }
                    }
                } catch {
                    // Ignora JSON corrupto en curso_web_last_module sin destruir otras claves.
                }
            }

            // 3. Lee el mapa general de progreso por página (`curso_web_progress`).
            const rawProgress = storage.getItem('curso_web_progress');
            // Verifica que sea una cadena JSON de objeto antes de parsear.
            if (typeof rawProgress === 'string' && rawProgress.trim().startsWith('{')) {
                // Un JSON de progreso inválido no debe sobrescribirse con un mapa vacío.
                try {
                    // JSON.parse convierte la cadena persistida en un diccionario de rutas; el bloque catch conserva los datos si la cadena es inválida.
                    const progress = JSON.parse(rawProgress);
                    // Valida que el resultado sea un objeto plano y no un arreglo ni null.
                    if (progress && typeof progress === 'object' && !Array.isArray(progress)) {
                        // Bandera que controla si es necesario reescribir `curso_web_progress`.
                        let changed = false;
                        // Recorre una instantánea de las entradas para mutar `progress` de forma segura.
                        for (const [key, value] of Object.entries(progress)) {
                            // Omite cualquier entrada de otros cursos (HTML y CSS, JavaScript, Node.js).
                            if (!key.startsWith('GIT y GITHUB/')) continue;
                            // Calcula la clave canónica equivalente para esta entrada de Git.
                            const canonKey = 'GIT y GITHUB/' + resolverRutaCanonica(key);
                            // Si la clave ya es canónica, no requiere migración ni escritura.
                            if (canonKey === key) continue;
                            // Consulta si ya existía un registro bajo la clave canónica (colisión).
                            const existing = progress[canonKey];
                            // Si no había registro previo válido, mueve el valor tal cual a la clave canónica.
                            if (!existing || typeof existing !== 'object') {
                                // Copia el registro histórico a su ruta vigente sin perder campos de progreso cuando no existe un registro canónico utilizable.
                                progress[canonKey] = value;
                            } else {
                                // Ante colisión, conserva las propiedades nuevas y mantiene `completed: true` si alguna lo era.
                                progress[canonKey] = {
                                    // Primero copia los datos antiguos para conservar campos que no aparezcan en el registro actual.
                                    ...value,
                                    // Las propiedades canónicas prevalecen en conflictos ordinarios.
                                    ...existing,
                                    // La finalización es acumulativa: basta un indicador verdadero en cualquiera de los registros.
                                    completed: Boolean(existing.completed || (value && value.completed))
                                };
                            }
                            // Elimina la clave histórica ya migrada para evitar re-procesarla y garantizar 0 escrituras en la 2.ª ejecución.
                            delete progress[key];
                            // Marca que el diccionario cambió y suma una migración efectiva.
                            changed = true;
                            migrated += 1;
                        }
                        // Persiste `curso_web_progress` únicamente si al menos una clave histórica fue migrada.
                        if (changed) {
                            storage.setItem('curso_web_progress', JSON.stringify(progress));
                        }
                    }
                } catch {
                    // Ignora JSON corrupto en curso_web_progress sin alterar otras claves válidas.
                }
            }
        } catch {
            // Protege contra errores de cuota o acceso restringido a storage.
        }

        // Devuelve el total de migraciones aplicadas para verificación programática.
        return { migrated };
    }

    // Expone las funciones puras en Node.js para ejecutar pruebas reales de migración (H-046 y H-051).
    if (typeof module === 'object' && module.exports) {
        // Node.js importa estas funciones sin crear elementos HTML ni acceder al almacenamiento del navegador.
        module.exports = { LEGACY_TO_CANONICAL, resolverRutaCanonica, migrarProgresoGit };
    }

    // Si se carga fuera de navegador (sin document), termina después de exportar la API de migración.
    if (!root.document || !root.document.body?.hasAttribute?.('data-global-course-resume')) return; // Activa solo las páginas migradas.

    // El botón inicial comparte la fuente del editor, sin repetir el ejemplo en el HTML.
    const initialPreset = root.document.querySelector('[data-git-initial-example]');
    // El motor de diapositivas usa este atributo al pulsar el preset o restaurarlo.
    // Busca el editor por separado: una vista sin editor no debe interrumpir la reanudación.
    const labEditor = root.document.getElementById('labEditor');
    // Copia el ejemplo únicamente cuando ambos elementos existen en la vista actual.
    if (initialPreset && labEditor) initialPreset.dataset.code = labEditor.defaultValue;

    // Lee el identificador del módulo actual desde el atributo data-git-module del elemento <body>.
    const moduleId = root.document.body.dataset.gitModule;

    // La lectura y escritura del progreso son opcionales: los enlaces funcionan incluso sin almacenamiento.
    try {
        // Ejecuta la migración de claves históricas al cargar cualquier página del curso.
        migrarProgresoGit(root.localStorage);

        // Si la página actual pertenece a un módulo del curso, guarda su identificador canónico en localStorage.
        if (moduleId) {
            // Guarda una ruta canónica relativa al portal: así Continuar no depende del directorio desde el que se abrió el módulo.
            root.localStorage.setItem(resumeKey, 'GIT y GITHUB/' + resolverRutaCanonica(moduleId + '/index.html'));
        }

        // Busca el enlace de reanudación en el índice principal del curso Git y GitHub.
        const resume = root.document.querySelector('[data-git-resume]');
        // Solo el índice que contiene el enlace de reanudación necesita buscar una tarjeta de destino.
        if (resume) {
            // Inicializa la ruta de respaldo proveniente del portal principal.
            let portalHref = '';
            // Si el último enlace del portal no es JSON válido, usa únicamente el registro dedicado de Git.
            try {
                // Lee el último módulo general del portal y extrae su propiedad href si existe.
                portalHref = JSON.parse(root.localStorage.getItem('curso_web_last_module') || 'null')?.href || '';
            } catch {
                // Si el JSON del portal está corrupto, continúa sin respaldo.
                portalHref = '';
            }
            // Prioriza la clave dedicada de Git; si está vacía, recurre al último enlace del portal.
            const last = root.localStorage.getItem(resumeKey) || portalHref;
            // Resuelve la ruta canónica relativa al índice del curso para compararla con las tarjetas.
            const currentPath = resolverRutaCanonica(last);

            // Convierte la NodeList de tarjetas con progreso en un arreglo estándar.
            const cards = [...root.document.querySelectorAll('[data-course-progress]')];
            // find devuelve la primera tarjeta cuya clave de progreso o ruta de enlace coincide con la última visita, o undefined si ya no existe.
            const match = cards.find(card => card.dataset.courseProgress === last ||
                card.closest('a')?.getAttribute('href') === currentPath);
            // closest localiza el enlace ancestro; el encadenamiento opcional evita consultar el DOM si find no encontró ninguna tarjeta.
            const destination = match?.closest('a');

            // Si encuentra un destino válido, actualiza texto, href y visibilidad del botón "Continuar".
            if (destination) {
                // Copia la URL resuelta de la tarjeta existente, sin construir destinos a partir de datos almacenados.
                resume.href = destination.href;
                // El nombre de la tarjeta permite reconocer el módulo antes de continuar; textContent no interpreta HTML.
                resume.textContent = 'Continuar: ' + destination.querySelector('strong').textContent;
                // Hace visible Continuar solo después de asignarle un destino existente.
                resume.hidden = false;
            }
        }

        // Recorre todos los indicadores de estado de evaluación por nivel en la página.
        for (const result of root.document.querySelectorAll('[data-git-assessment-result]')) {
            // Lee el nivel asociado al indicador (`fundamentos`, `intermedio`, `avanzado`).
            const level = result.dataset.gitAssessmentResult;
            // Comprueba en localStorage si la ficha de evaluación fue marcada como `completado`.
            const approved = root.localStorage.getItem('curso_git_ficha_v1_' + level) === 'completado';
            // Muestra el texto de estado correspondiente sin alterar los datos guardados.
            result.textContent = approved ? 'Aprobada' : 'Pendiente de aprobación';
        }
    } catch {
        // La navegación por enlaces sigue disponible si el navegador bloquea el almacenamiento.
    }
})(globalThis);


/* Motor universal de práctica guiada por decisiones. */
(function (root) {
    'use strict';
    /**
     * Evalúa una decisión y devuelve el paso que debe mostrarse después.
     * @param {object} scenario Secuencia de comprobaciones y alternativas.
     * @param {number} position Pasos ya verificados (índice actual dentro de `scenario.steps`).
     * @param {string} action Etiqueta de la decisión seleccionada por el estudiante.
     * @returns {{position: number, message: string}} Nueva posición y retroalimentación contextual.
     */
    function advance(scenario, position, action) {
        // Obtiene el paso actual según el contador de pasos ya superados.
        const step = scenario.steps[position];
        // Si no existe paso pendiente, la práctica ya finalizó y se mantiene la posición actual.
        if (!step) return { position, message: 'La práctica ya está completada. Puedes reiniciarla.' };
        // Si la acción coincide con la esperada (índice 1), avanza un paso y devuelve la explicación (índice 3).
        if (step[1] === action) return { position: position + 1, message: step[3] };
        // find devuelve la primera alternativa cuya etiqueta coincide exactamente; si no existe, devuelve undefined y se usa la orientación general.
        const distractor = scenario.distractors.find(option => option[0] === action);
        // Mantiene la posición actual y muestra la razón del distractor o un mensaje genérico de guía.
        return { position, message: distractor ? distractor[1] : 'Esta operación no satisface la comprobación actual. Revisa el estado anterior.' };
    }


    // Monta una práctica registrada con su clave de progreso, sin depender de la tecnología.
    function mount(host, scenario, key) {
        if (!host || !scenario || host.dataset.academyGuidedMounted === 'true') return;
        host.dataset.academyGuidedMounted = 'true'; // Impide duplicar controles.
        // Inicializa la posición en 0 (ningún paso completado todavía).
        let position = 0;
        // Aísla la lectura y conversión del dato persistido: un error de acceso o JSON inválido deja position en cero.
        try {
            // getItem devuelve una cadena o null; JSON.parse recupera el valor y la comprobación siguiente rechaza tipos y posiciones no válidos.
            const saved = JSON.parse(root.localStorage.getItem(key));
            // Valida que el dato recuperado sea un entero dentro del rango válido de pasos del escenario.
            if (Number.isInteger(saved) && saved >= 0 && saved <= scenario.steps.length) position = saved;
        } catch { /* El ejercicio puede completarse con almacenamiento bloqueado o JSON inválido. */ }
    
        /**
         * Crea un elemento HTML con texto plano seguro (`textContent`) para evitar inyección HTML.
         * @param {string} tag Nombre de la etiqueta HTML a crear.
         * @param {string} text Texto visible inicial del elemento.
         * @returns {HTMLElement} Nodo DOM creado.
         */
        function element(tag, text) {
            // Crea el nodo en el documento del navegador.
            const node = root.document.createElement(tag);
            // Asigna el contenido como texto literal, sin interpretarlo como HTML.
            node.textContent = text;
            // Devuelve el elemento listo para insertarse en el DOM.
            return node;
        }
        // Párrafo que muestra el estado simulado actual del repositorio.
        const state = element('p', '');
        // Encabezado que indica el objetivo actual que debe resolver el estudiante.
        const goal = element('h3', '');
        // Párrafo de retroalimentación tras cada intento del estudiante.
        const feedback = element('p', '');
        // Marca la región como `role="status"` para que lectores de pantalla anuncien cambios de estado.
        feedback.setAttribute('role', 'status');
        // Contenedor que agrupará los botones de acciones y distractores.
        const actions = element('div', '');
        // Botón para reiniciar la práctica desde el estado inicial.
        const reset = element('button', 'Reiniciar práctica');
        // Define `type="button"` para evitar envíos accidentales si estuviera dentro de un formulario.
        reset.type = 'button';
        // Inserta en orden semántico el título, subtítulo, estado, objetivo, acciones, feedback y reinicio.
        const heading = element('header', ''); // Agrupa el título y la descripción del escenario.
        heading.className = 'git-lesson-heading';
        const related = host.querySelector('a[href*="Ejercicios/"]'); // Selecciona el ejercicio real, no los enlaces de navegación.
        const eyebrow = element('span', 'PRÁCTICA GUIADA'); // Identifica la actividad dentro del módulo.
        eyebrow.className = 'git-lesson-eyebrow';
        heading.append(eyebrow, element('h2', scenario.title), element('p', 'Práctica de decisiones simuladas.'));
        const progress = element('p', ''); // Informa cuántas decisiones se han superado.
        progress.className = 'git-lesson-progress';
        state.className = 'git-lesson-state'; // Destaca la evidencia del repositorio simulado.
        goal.className = 'git-lesson-goal'; // Distingue el objetivo pendiente.
        actions.className = 'git-lesson-actions'; // Agrupa las decisiones en una rejilla adaptable.
        feedback.className = 'git-lesson-feedback'; // Identifica la respuesta pedagógica.
        reset.className = 'git-lesson-reset'; // Distingue la acción secundaria.
        const footer = element('footer', ''); // Reúne reinicio y acceso al ejercicio.
        footer.className = 'git-lesson-footer';
        footer.append(reset);
        if (related) { related.classList.add('git-lesson-related'); footer.append(related); } // Mueve el enlace sin cambiar su destino.
        host.append(heading, progress, state, goal, actions, feedback, footer);
        const shell = root.document.querySelector('.jr-app-shell'); // Localiza el contenedor común del módulo.
        const grid = shell?.querySelector('.jr-main-grid'); // Localiza la rejilla que contiene la evaluación del módulo.
        const evaluation = Array.from(grid?.children || []).find(card => card.querySelector('.quiz-container, .quiz-box')); // Identifica la tarjeta de evaluación sin modificar sus preguntas.
        if (grid && evaluation) {
            grid.classList.add('git-lesson-grid'); // Activa la distribución vertical de tarjetas de ancho completo.
            grid.insertBefore(host, evaluation); // Coloca la práctica inmediatamente antes de la evaluación.
        } else if (shell && !shell.contains(host)) {
            shell.append(host); // Conserva la práctica visible si el módulo no ofrece evaluación.
        }
    
        /** Guarda la posición actual en `localStorage` tolerando entornos con almacenamiento restringido. */
        function save() {
            // Storage guarda cadenas; JSON.stringify conserva el número como dato serializable y el catch mantiene la práctica en memoria.
            try { root.localStorage.setItem(key, JSON.stringify(position)); } catch { /* Mantiene la sesión actual. */ }
        }
    
        /** Muestra la evidencia del último paso superado junto con el objetivo del siguiente. */
        function render() {
            // Si hay pasos superados muestra el estado del último paso; en caso contrario muestra el estado inicial.
            progress.textContent = position + ' de ' + scenario.steps.length + ' pasos completados'; // Refleja el avance real sin depender del color.
            state.textContent = 'Estado: ' + (position ? scenario.steps[position - 1][2] : scenario.initial);
            // Obtiene el siguiente paso pendiente (o `undefined` si ya se completó todo).
            const step = scenario.steps[position];
            // Muestra el próximo objetivo o registra la finalización de la práctica simulada.
            goal.textContent = step ? step[0] : 'Práctica guiada completada.';
            // Deshabilita los botones de decisión cuando la práctica ya terminó para evitar clics redundantes.
            actions.querySelectorAll('button').forEach(button => { button.disabled = !step; });
        }
    
        // map extrae las etiquetas de ambos arreglos, ... combina los resultados y Set conserva solo la primera aparición de cada texto.
        const labels = new Set([...scenario.steps.map(step => step[1]), ...scenario.distractors.map(option => option[0])]);
        // Crea un botón interactivo por cada decisión disponible en el escenario.
        for (const label of labels) {
            // Crea el botón con la etiqueta textual de la operación.
            const button = element('button', label);
            // Evita comportamiento de submit por defecto.
            button.type = 'button';
            // Al hacer clic, evalúa la decisión, actualiza estado, guarda progreso y re-renderiza la interfaz.
            button.addEventListener('click', () => {
                // Calcula la nueva posición y mensaje usando la función pura `advance`.
                const result = advance(scenario, position, label);
                // Actualiza el contador de progreso en memoria.
                position = result.position;
                // Muestra la retroalimentación pedagógica del intento.
                feedback.textContent = result.message;
                // Persiste el nuevo avance en `localStorage`.
                save();
                // Refresca el estado, objetivo y estado habilitado de los botones.
                render();
                // Al deshabilitar las decisiones finales, lleva el foco a la próxima práctica o al control de reinicio.
                if (position === scenario.steps.length) (related || reset).focus();
            });
            // Añade el botón al contenedor de acciones.
            actions.append(button);
        }
        // Permite reiniciar la práctica a cero en cualquier momento.
        reset.addEventListener('click', () => {
            // Restablece el índice de pasos completados a 0.
            position = 0;
            // Informa al estudiante que el escenario volvió al punto de partida.
            feedback.textContent = 'Estado inicial restaurado.';
            // Persiste el reinicio en `localStorage`.
            save();
            // Actualiza la vista con el estado inicial y habilita nuevamente los botones.
            render();
        });
        // Renderiza la vista inicial al cargar la página.
        render();
    
    }
    root.AcademyGuidedLesson = Object.freeze({ advance, mount });
    // Los consumidores históricos conservan sus atributos, estilos y claves de almacenamiento.
    // Conserva los consumidores explícitos y descubre módulos HTML activos por su ruta registrada.
    if (!root.document || !root.document.body) return;
    let host = root.document.querySelector('[data-git-lesson], [data-academy-guided-lesson]');
    if (!host && root.document.querySelector('.presentation-wrapper')) {
        // Compara rutas decodificadas para admitir espacios y prefijos de despliegue.
        const pathname = decodeURIComponent(root.location.pathname);
        const module = root.ACADEMY_PORTAL_REGISTRY?.resources?.find(item => item.kind === 'module' && (item.courseId === 'html' || item.courseId === 'css') && pathname.endsWith('/' + item.href));
        // El número curricular identifica el escenario, no la posición de un archivo histórico.
        const number = Number(module?.title?.match(/^\s*(\d+)/)?.[1]);
        if (module && root.ACADEMY_PORTAL_REGISTRY.guidedLessons?.[module.courseId]?.[number - 1]) {
            // Crea una región accesible con las clases compartidas existentes.
            host = root.document.createElement('section');
            host.className = 'git-practice';
            host.dataset.academyGuidedLesson = String(number);
            host.dataset.courseId = module.courseId;
            host.setAttribute('aria-label', 'Práctica guiada del módulo');
            root.document.body.append(host);
        }
    }
    if (!host) return;
    const courseId = host.dataset.courseId || (host.hasAttribute('data-git-lesson') ? 'git' : root.document.body.dataset.tech);
    const number = Number(host.dataset.academyGuidedLesson || host.dataset.gitLesson);
    const scenario = root.ACADEMY_PORTAL_REGISTRY?.guidedLessons?.[courseId]?.[number - 1];
    const key = host.dataset.progressKey || (courseId === 'git' ? 'curso_git_leccion_v1_' + number : 'academy_' + courseId + '_lesson_v1_' + number);
    root.document.getElementById('jrSlideInd')?.setAttribute('role', 'status');
    mount(host, scenario, key);
})(globalThis);


/* Motor universal de formularios de práctica y evaluación. */
(function (root) {
    'use strict';
    // Acepta tanto argumentos simples entre comillas como los mismos argumentos sin comillas en Git Bash (incluidas referencias relativas a HEAD).
    function comparableText(text) {
        // Un control de texto admite una respuesta de una línea; los saltos no deben convertir dos órdenes en una.
        if (typeof text !== 'string' || /[\r\n]/.test(text)) return null;
        // Limita la equivalencia a tokens sin expansión ni espacios internos y preserva mayúsculas y rutas.
        return text.trim().replace(/([ \t])(['"])([a-zA-Z0-9_./:%=,~^-]+)\2(?=[ \t]|$)/g, '$1$3')
            .replace(/[ \t]+/g, ' ');
    }

    /**
     * Evalúa las respuestas según el significado del control.
     * @param {Array[]} fields Preguntas con tipo, valor esperado y opciones.
     * @param {Array<string|string[]>} answers Valores recogidos en el mismo orden.
     * @returns {boolean[]} Resultado independiente por pregunta.
     */
    function evaluate(fields, answers) {
        // map genera un booleano por pregunta sin modificar fields; el índice vincula cada definición con su respuesta.
        return fields.map((field, index) => {
            // Desestructura tipo de control (`kind`), respuesta esperada (`expected`) y variantes alternativas (`options`).
            const [, kind, expected, ...options] = field;
            // El índice empareja una respuesta con su pregunta aunque falte alguna al final.
            const answer = answers[index];
            // Una secuencia (`order`) exige coincidencia exacta en el orden de sus elementos.
            if (kind === 'order') return Array.isArray(answer) && answer.length === expected.length &&
                expected.every((step, position) => answer[position] === step);
            // Una selección múltiple (`checks`) exige el mismo conjunto de valores sin importar el orden.
            if (kind === 'checks') return Array.isArray(answer) && answer.length === expected.length &&
                expected.every(choice => answer.includes(choice));
            // Un selector (`select`) compara el valor elegido exactamente contra la opción esperada.
            if (kind === 'select') return answer === expected;
            // Los conteos son enteros en decimal. 02 y 2.0 expresan la misma cantidad, pero 2e0 o 2.5 quedan fuera.
            if (kind === 'number') return typeof answer === 'string' && /^\d+(?:\.0+)?$/.test(answer.trim()) &&
                Number(answer) === Number(expected);
            // Solo se comparan las alternativas que la pregunta declara equivalentes; el texto nunca se ejecuta.
            const value = comparableText(answer);
            return kind === 'text' && value !== null && [expected, ...options].some(option => comparableText(option) === value);
        });
    }

    // El curso aporta el caso, las pistas y la clave; el motor conserva los controles y la corrección.
    function mount(host, exercise, config) {
        if (!host || !exercise || !config || host.dataset.academyExerciseMounted === 'true') return;
        if (!Array.isArray(exercise.fields) || !Array.isArray(config.hints) || !config.storageKey) return;
        host.dataset.academyExerciseMounted = 'true'; // Evita formularios duplicados.
        const id = config.id;
        /** Crea un elemento HTML y asigna texto plano seguro mediante `textContent`. */
        function node(tag, text) {
            // Crea un nodo desconectado para que el llamador pueda configurarlo antes de mostrarlo.
            const element = document.createElement(tag);
            // Permite crear nodos vacíos y evita que un argumento ausente se convierta en el texto «undefined».
            if (text !== undefined) element.textContent = text;
            // Devuelve el nodo para que el llamador decida en qué padre insertarlo.
            return element;
        }
    
        /** Construye un bloque `<details>` colapsable para pista, solución o variante de práctica. */
        function details(title, text) {
            // details empieza plegado; el estudiante decide cuándo consultar la ayuda.
            const element = node('details');
            // summary funciona con teclado de forma nativa y su texto identifica la ayuda sin abrirla.
            element.append(node('summary', title), node('p', text));
            // El llamador coloca la ayuda junto al formulario de su propia ficha.
            return element;
        }
    
        // Crea el formulario principal, la lista de lectores/reiniciadores de controles y el mensaje de estado.
        const form = node('form');
        // El índice de cada control coincide con el de su pregunta y permite asignarle su propia corrección.
        const controls = [];
        // Reserva un párrafo independiente para comunicar el resultado global.
        const feedback = node('p');
        // role=status permite anunciar el resultado sin sacar el foco del botón de comprobación.
        feedback.setAttribute('role', 'status');
        // Clave única en `localStorage` para recordar si la ficha o evaluación ya fue superada.
        const storageKey = config.storageKey;
        // Distingue las evaluaciones por nivel (`data-git-assessment`) de las fichas de práctica.
        const isAssessment = config.isAssessment === true;
        // En un perfil nuevo o sin almacenamiento disponible, el formulario parte sin aprobación previa.
        let complete = false;
        // La lectura puede lanzar una excepción según el origen o la política de privacidad; la ficha sigue siendo utilizable.
        try { complete = localStorage.getItem(storageKey) === 'completado'; } catch {}
        // Cada pregunta aporta el lector (`read`) y el reinicio (`reset`) que necesita su control nativo.
        for (const [index, field] of exercise.fields.entries()) {
            // La desestructuración separa enunciado, tipo y respuesta; el operador rest reúne las opciones adicionales.
            const [label, kind, expected, ...options] = field;
            // Agrupa cada pregunta dentro de `<fieldset>` con su `<legend>` para accesibilidad de teclado y lectores.
            const wrapper = node('fieldset');
            // legend nombra el grupo completo, incluso cuando la pregunta presenta varios controles.
            wrapper.append(node('legend', label));
            // Este párrafo muestra la corrección junto a la pregunta a la que pertenece.
            const info = node('p');
            // El identificador une la explicación con el grupo semántico aunque el enfoque esté en uno de sus controles.
            info.id = 'resultado-' + index;
            // Referencia el párrafo por ID para que la descripción del grupo incluya la corrección asociada.
            wrapper.setAttribute('aria-describedby', info.id);
            // Cada rama agrega read y reset con la misma interfaz, aunque sus controles HTML sean diferentes.
            const control = { info };
            // En una pregunta de orden, el dato que importa es la secuencia de los elementos.
            if (kind === 'order') {
                // Lista ordenada con botones "Subir" para reordenar pasos sin arrastrar con el ratón.
                const list = node('ol');
                // Anuncia el nuevo lugar tras mover una fila; el botón enfocado sigue siendo el mismo nodo.
                info.setAttribute('role', 'status');
                // options[0] contiene la secuencia inicial que se muestra y se recupera al reiniciar.
                for (const item of options[0]) {
                    // El nodo de texto deja un espacio antes del botón y mantiene la instrucción como texto plano.
                    const entry = node('li', item + ' ');
                    // Guarda la instrucción sin el espacio ni el texto del botón, para comparar solo la respuesta.
                    entry.dataset.value = item;
                    // Un botón nativo permite cambiar la secuencia con teclado, ratón o toque.
                    const up = node('button', 'Subir');
                    // type=button evita que ajustar un paso envíe y califique el formulario.
                    up.type = 'button';
                    // El nombre accesible incluye el paso para distinguir varios botones que visualmente dicen «Subir».
                    up.setAttribute('aria-label', 'Subir: ' + item);
                    // El cierre conserva entry y list de esta iteración para mover siempre el paso correspondiente.
                    up.addEventListener('click', () => {
                        // Mover la entrada real actualiza de una vez el orden visual y el que lee el formulario.
                        if (entry.previousElementSibling) {
                            // insertBefore mueve el nodo existente delante de su hermano; no crea una copia ni pierde listeners.
                            list.insertBefore(entry, entry.previousElementSibling);
                            // El índice visual se cuenta desde uno para coincidir con la lista ordenada.
                            info.textContent = item + '. Posición ' + ([...list.children].indexOf(entry) + 1) + ' de ' + list.children.length + '.';
                        }
                        // Mantiene el foco en el botón para facilitar varios desplazamientos seguidos por teclado.
                        up.focus();
                    });
                    // El botón viaja con su instrucción cuando se mueve la entrada.
                    entry.append(up);
                    // Agrega el paso en el orden inicial elegido por el ejercicio.
                    list.append(entry);
                }
                // Presenta la secuencia dentro del grupo que identifica su pregunta.
                wrapper.append(list);
                // Lee el orden actual de los nodos tras los movimientos y extrae solo las instrucciones guardadas.
                control.read = () => [...list.children].map(entry => entry.dataset.value);
                // append mueve cada nodo existente al final en el orden original, conservando su botón y su evento.
                control.reset = () => options[0].forEach(item => list.append([...list.children].find(entry => entry.dataset.value === item)));
            } else if (kind === 'checks') {
                // Casillas de verificación múltiple en orden invertido para no mostrar siempre primero las correctas.
                const inputs = [];
                // Combina respuestas y distractores antes de invertir su orden de presentación.
                for (const value of [...expected, ...options].reverse()) {
                    // Envuelve casilla y texto para que ambos puedan seleccionarse con el mismo gesto.
                    const choice = node('label');
                    // Crea el control nativo que permite seleccionar varias respuestas en este grupo.
                    const input = node('input');
                    // Las casillas son independientes y permiten comprobar conjuntos sin depender del orden.
                    input.type = 'checkbox';
                    // El valor interno identifica la alternativa aunque cambie su posición visual.
                    input.value = value;
                    // Asocia la descripción a la casilla al situar ambos dentro de su etiqueta.
                    choice.append(input, ' ' + value);
                    // El salto separa visualmente las opciones de un mismo grupo.
                    wrapper.append(choice, node('br'));
                    // Conserva una referencia a cada casilla para leer checked y restaurarlo sin buscar otra vez en el DOM.
                    inputs.push(input);
                }
                // Lee el valor original de cada casilla marcada sin incluir las opciones descartadas.
                control.read = () => inputs.filter(input => input.checked).map(input => input.value);
                // Devuelve todas las casillas al estado inicial sin cambiar su orden.
                control.reset = () => inputs.forEach(input => { input.checked = false; });
            } else {
                // Selector `<select>` o campo `<input>` (texto/número) con validación nativa obligatoria.
                const input = node(kind === 'select' ? 'select' : 'input');
                // Incluye el índice en el identificador para distinguir preguntas de la misma ficha.
                input.id = 'respuesta-' + index;
                // Proporciona al control un nombre accesible a partir del enunciado de la pregunta.
                input.setAttribute('aria-label', label);
                // Los campos individuales deben contener una respuesta para que el navegador permita enviar.
                input.required = true;
                // El selector ofrece valores previstos y los demás tipos dejan al estudiante producir su respuesta.
                if (kind === 'select') {
                    // La opción vacía orienta y mantiene el selector sin respuesta hasta una elección real.
                    input.append(new Option('Selecciona una opción', ''));
                    // Reúne la respuesta y los distractores como opciones del mismo control.
                    const choices = [expected, ...options];
                    // Rota las opciones según el identificador o índice para evitar patrones predecibles.
                    const offset = (Number(id) || index) % choices.length;
                    // Rota y revierte la lista para distribuir la opción esperada en distintas posiciones.
                    for (const value of [...choices.slice(offset), ...choices.slice(0, offset)].reverse()) {
                        // La opción muestra el texto y devuelve exactamente el mismo valor al corrector.
                        input.append(new Option(value, value));
                    }
                } else {
                    // Distingue un conteo decimal de una orden o una versión que deba permanecer como texto.
                    input.type = kind === 'number' ? 'number' : 'text';
                    // Evita que respuestas de otras fichas aparezcan como sugerencias del navegador.
                    input.autocomplete = 'off';
                    // Acota la respuesta textual al tamaño de una orden o versión de práctica.
                    if (kind !== 'number') input.maxLength = 512;
                }
                // Coloca el control dentro del grupo identificado por el enunciado.
                wrapper.append(input);
                // Entrega el valor real para decidir equivalencias sin consultar otra vez el DOM.
                control.read = () => input.value;
                // Restablece el campo vacío sin eliminar su nodo ni el logro persistido de intentos anteriores.
                control.reset = () => { input.value = ''; };
            }
            // Muestra el resultado junto al grupo al que se refiere la corrección.
            wrapper.append(info);
            // Mantiene la correspondencia por índice entre campos, lectores, reinicios y resultados.
            controls.push(control);
            // Deja los grupos en el mismo orden que los datos de la ficha.
            form.append(wrapper);
        }
        // Botones de comprobación y reinicio del formulario.
        const submit = node('button', 'Comprobar');
        // El reinicio limpia los controles de este intento sin borrar logros ya guardados.
        const reset = node('button', 'Reiniciar');
        // Usa un botón independiente para que reiniciar no envíe el formulario.
        reset.type = 'button';
        // Sitúa las acciones al final de las preguntas y reserva la región global para el resultado.
        form.append(submit, reset, feedback);
        // Si ya figuraba como completado en `localStorage`, muestra el recordatorio inicial.
        if (complete) feedback.textContent = isAssessment ? 'Cuestionario automático aprobado anteriormente.' : 'Ya verificaste este ejercicio.';
        // Al enviar el formulario, evalúa todas las preguntas y guarda el logro si todas son correctas.
        form.addEventListener('submit', event => {
            // Impide el envío HTTP y la recarga: el corrector trabaja localmente con las respuestas de esta ficha.
            event.preventDefault();
            // Los lectores devuelven datos simples; la evaluación no depende del DOM y puede probarse por separado.
            const results = evaluate(exercise.fields, controls.map(control => control.read()));
            // filter(Boolean) conserva solo los resultados verdaderos y length obtiene su cantidad; no confunde una respuesta escrita con una respuesta correcta.
            const score = results.filter(Boolean).length;
            // Asocia el resultado de cada índice con su grupo, sin cambiar la respuesta que el estudiante escribió.
            controls.forEach((control, index) => { control.info.textContent = results[index] ? 'Correcto' : 'Revisa este resultado'; });
            // Expone cuántas comprobaciones se lograron y cuántas se evaluaron.
            feedback.textContent = score + ' / ' + results.length + ' verificaciones superadas.';
            // Solo una ficha completamente correcta genera la marca de finalización.
            if (score === results.length) {
                // Distingue la acreditación automática de la evidencia práctica que revisa una persona.
                if (isAssessment) feedback.textContent += ' Cuestionario automático aprobado. Conserva la evidencia práctica por separado.';
                // Guarda solo la aprobación completa; si storage está bloqueado, el resultado sigue visible pero no se promete persistencia.
                try { localStorage.setItem(storageKey, 'completado'); } catch {}
            }
        });
        // Limpia las respuestas y mensajes individuales al reiniciar.
        reset.addEventListener('click', () => {
            // Llama al reinicio específico de cada control y quita su mensaje del intento anterior.
            for (const control of controls) { control.reset(); control.info.textContent = ''; }
            // El estado global informa de la restauración incluso si alguna respuesta ya estaba vacía.
            feedback.textContent = 'Estado inicial restaurado.';
        });
        // Construye un bloque con el cuestionario y sus ayudas antes de modificar el DOM.
        const guided = document.createDocumentFragment();
        // El título distingue las respuestas automáticas de las evidencias manuales de Git real.
        guided.append(node('h2', isAssessment ? 'Evaluación automática' : 'Práctica interactiva'));
        // Desestructura las pistas de herramienta y procedimiento en dos variables para insertarlas después de la pista conceptual.
        const [tool, procedure] = config.hints;
        // La solución es un desplegable separado de las pistas; abrirlo no cambia la puntuación.
        const solution = details('4. Solución razonada', exercise.solution);
        // El atributo permite probar y localizar el solucionario aunque cambien los títulos o las ayudas anteriores.
        solution.dataset.academySolution = ''; // Identificador universal de la solución.
        if (config.legacyGit) solution.dataset.gitSolution = ''; // Conserva el contrato de las fichas históricas.
        // Agrupa formulario, ayudas graduadas y variante en un fragmento antes de insertarlos en la página.
        guided.append(form, details('1. Pista conceptual', exercise.hint), details('2. Pista de herramienta', tool),
            details('3. Pista de procedimiento', procedure), solution, details('Variante de práctica', exercise.variant));
        // Busca la ampliación manual dentro de esta ficha; las páginas antiguas pueden no contenerla.
        const manual = host.querySelector('section[aria-labelledby="reto-autonomo"], section[aria-labelledby="evaluacion-practica"]');
        // Inserta antes de la actividad autónoma para respetar la progresión guiada → autónoma.
        if (manual && manual.parentNode === host) host.insertBefore(guided, manual);
        // Si no hay ampliación, conserva el comportamiento anterior al final de la ficha.
        else host.append(guided);
    
    }
    root.AcademyExercise = Object.freeze({ evaluate, mount });
})(globalThis);

/* ============================================================================
 * MOTOR COMPARTIDO DE EVALUACIONES Y VERIFICADORES HTML ([data-html-quiz], [data-html-check])
 * Centralizado desde HTML/Recursos/JS/html-evaluacion.js para unificar motores en academy.js.
 * Conserva las claves de progreso `html_assessments` y `html_practice_done` en localStorage.
 * ============================================================================ */
((root) => {
    "use strict";
    if (typeof document === "undefined" || typeof window === "undefined") return;
    if (document.documentElement?.dataset?.academyHtmlEvalMounted === "true") return;
    if (document.documentElement?.dataset) document.documentElement.dataset.academyHtmlEvalMounted = "true";

    const ASSESSMENT_KEY = "html_assessments"; // Conserva el progreso histórico de HTML.
    const CSS_ASSESSMENT_KEY = "css_assessments"; // Separa las calificaciones de CSS de las de HTML.
    const PRACTICE_KEY = "html_practice_done"; // Clave aislada para ejercicios y laboratorios HTML.

    /** Lee un objeto JSON desde localStorage de forma segura ante modo privado o datos corruptos. */
    function readStore(key) {
        try {
            const raw = window.localStorage.getItem(key);
            return raw ? JSON.parse(raw) : {};
        } catch (_err) {
            return {};
        }
    }

    /** Guarda un objeto JSON en localStorage capturando posibles errores de cuota o permisos. */
    function writeStore(key, data) {
        try {
            window.localStorage.setItem(key, JSON.stringify(data));
        } catch (_err) {
            // Ignora fallos de escritura silenciosamente para no bloquear la lectura offline.
        }
    }

    /** Muestra el estado guardado de cada evaluación dentro de HTML/Evaluaciones/index.html. */
    function renderAssessmentBadges() {
        const badges = document.querySelectorAll("[data-html-assessment-result], [data-css-assessment-result], [data-academy-assessment-result]"); // Admite JavaScript y Node.js.
        if (!badges.length) return;
        badges.forEach((badge) => {
            const isCss = badge.hasAttribute("data-css-assessment-result"); // Distingue la tecnología de la tarjeta.
            const course = badge.hasAttribute("data-academy-assessment-result") ? document.body.dataset.courseId : ""; // Identifica el curso genérico.
            if (badge.hasAttribute("data-academy-assessment-result") && !["js", "node"].includes(course)) return; // Evita claves no previstas.
            const stored = readStore(course ? `${course}_assessments` : isCss ? CSS_ASSESSMENT_KEY : ASSESSMENT_KEY); // Lee solo sus resultados.
            const level = course ? badge.dataset.academyAssessmentResult : isCss ? badge.dataset.cssAssessmentResult : badge.dataset.htmlAssessmentResult; // Obtiene el nivel declarado.
            const entry = stored[level];
            if (!entry) {
                badge.textContent = "Pendiente de evaluación";
                return;
            }
            badge.textContent = `${entry.passed ? "Aprobada" : "En progreso"} · ${entry.score}/${entry.total} (${entry.percent}%)`;
        });
    }

    /** Comprueba un requisito HTML en el DOM interpretado por el navegador. */
    function meetsRequirement(doc, check, expectedText) {
        if (check === "!doctype") {
            return doc.doctype?.name === "html" && !doc.doctype.publicId && !doc.doctype.systemId;
        }
        if (check === "!comment") {
            const comments = doc.createTreeWalker(doc, NodeFilter.SHOW_COMMENT);
            while (comments.nextNode()) {
                if (comments.currentNode.data.trim()) return true;
            }
            return false;
        }
        if (check === "!named-label") {
            return [...doc.querySelectorAll("form label[for]")].some((label) =>
                label.textContent.trim() && label.control?.matches("input[name]:not([name=''])")
                && label.control.form === label.closest("form"));
        }
        if (check === "!no-center") return !doc.querySelector("center");
        if (check === "!informative-figure") { // Evalúa la imagen junto a su propio pie de figura.
            return [...doc.querySelectorAll("figure > img")].some((image) => { // Admite cualquier figura que cumpla el reto.
                const dimensions = ["width", "height"]; // Ambos atributos deben reservar espacio.
                return image.getAttribute("src")?.trim() && image.getAttribute("alt")?.trim()
                    && dimensions.every((name) => /^\d+$/.test(image.getAttribute(name) ?? "") && Number(image.getAttribute(name)) > 0)
                    && [...image.parentElement.querySelectorAll(":scope > figcaption")].some((caption) => caption.textContent.trim()); // Exige texto visible en el pie asociado.
            });
        }
        if (check === "!linked-datalist") { // Comprueba el enlace interpretado por el navegador.
            return [...doc.querySelectorAll("form input[list]")].some((input) =>
                input.list?.closest("form") === input.form && input.list.options.length > 0); // Exige sugerencias del formulario correcto.
        }
        if (check === "!valid-post-constraints") { // Comprueba las restricciones en un mismo formulario que se pueda enviar.
            return [...doc.querySelectorAll("form[method=post i][action]:not([novalidate])")].some((form) => {
                const fields = [...form.querySelectorAll("input[name]")].filter((field) =>
                    field.form === form && field.willValidate && field.name.trim()); // Descarta campos que no participan en la práctica.
                const text = fields.some((field) => {
                    const pattern = field.getAttribute("pattern"); // Conserva la expresión declarada en el atributo.
                    if (field.type !== "text" || !field.required || field.minLength < 1 || !pattern?.trim()) return false;
                    try {
                        new RegExp(pattern, "v"); // Comprueba la sintaxis que usa HTML para pattern.
                        return true;
                    } catch (_err) {
                        return false; // Una expresión inválida no restringe la entrada.
                    }
                });
                const number = fields.some((field) => {
                    if (field.type !== "number") return false; // Solo examina los límites de los campos numéricos.
                    const values = [field.min, field.max, field.step]; // Lee los tres atributos de la consigna.
                    return values.every((value) => value.trim() && Number.isFinite(Number(value)))
                        && Number(field.min) < Number(field.max) && Number(field.step) > 0; // Exige intervalo ascendente y paso positivo.
                });
                return form.getAttribute("action").trim() && text && number; // Los dos campos deben pertenecer al formulario POST.
            });
        }
        if (check === "!no-local-path") {
            return [...doc.querySelectorAll("[href], [src], [action]")].every((node) =>
                ["href", "src", "action"].every((attribute) =>
                    !/^(?:[a-z]:[\\/]|file:)/i.test(node.getAttribute(attribute)?.trim() || "")));
        }
        if (expectedText) {
            return [...doc.querySelectorAll(check)].some((node) => node.textContent.trim() === expectedText);
        }
        if (!check.startsWith("+")) return Boolean(doc.querySelector(check));
        return [...doc.querySelectorAll(check.slice(1))].some((node) => node.textContent.trim());
    }

    /** Inicializa los verificadores interactivos de código HTML en ejercicios y laboratorios. */
    function initCodeCheckers() {
        const blocks = document.querySelectorAll("[data-html-check]");
        blocks.forEach((block) => {
            const id = block.dataset.htmlCheck;
            const editor = block.querySelector("[data-html-editor]");
            const runBtn = block.querySelector("[data-html-run]");
            const previewBtn = block.querySelector("[data-html-preview-btn]");
            const resetBtn = block.querySelector("[data-html-reset]");
            const frame = block.querySelector("[data-html-frame]");
            const feedback = block.querySelector("[data-html-feedback]");
            let rules = [];
            try {
                rules = JSON.parse(block.dataset.expect || "[]");
            } catch (_err) {
                rules = [];
            }

            const updatePreview = () => {
                if (!frame || !editor) return;
                frame.srcdoc = editor.value;
            };

            if (previewBtn) {
                previewBtn.addEventListener("click", updatePreview);
            }

            if (resetBtn && editor && feedback) {
                resetBtn.addEventListener("click", () => {
                    editor.value = editor.defaultValue;
                    if (frame) frame.srcdoc = "";
                    feedback.textContent = "Código inicial restaurado.";
                    editor.focus();
                });
            }

            if (runBtn && editor && feedback) {
                runBtn.addEventListener("click", () => {
                    updatePreview();
                    const code = editor.value.trim();
                    if (!code) {
                        feedback.textContent = "Escribe tu código HTML antes de comprobar.";
                        return;
                    }
                    if (!Array.isArray(rules) || !rules.length || rules.some((rule) =>
                        !rule?.label || !Array.isArray(rule.checks) || !rule.checks.length)) {
                        feedback.textContent = "No se pudo cargar la comprobación del ejercicio.";
                        return;
                    }
                    const doc = new DOMParser().parseFromString(code, "text/html");
                    let missing;
                    try {
                        missing = rules.filter((rule) => !rule.checks.every((check) => meetsRequirement(doc, check)))
                            .map((rule) => rule.label);
                    } catch (_err) {
                        feedback.textContent = "No se pudo cargar la comprobación del ejercicio.";
                        return;
                    }
                    if (missing.length > 0) {
                        feedback.textContent = `Faltan requisitos por cumplir (${missing.length}): ${missing.join("; ")}.`;
                        return;
                    }
                    const practiceStore = readStore(PRACTICE_KEY);
                    practiceStore[id] = { completedAt: new Date().toISOString() };
                    writeStore(PRACTICE_KEY, practiceStore);
                    feedback.textContent = "¡Correcto! Se cumplen las comprobaciones automáticas del reto. Revisa también el resultado visual y la validez del documento.";
                });
            }
        });
    }

    /** Comprueba CSS real mediante valores calculados en un documento aislado del curso. */
    function initCssCheckers() {
        document.querySelectorAll('[data-css-check]').forEach(block => {
            const editor = block.querySelector('[data-css-editor]'); // CSS editable, no HTML arbitrario.
            const markup = block.querySelector('[data-css-markup]'); // Escenario HTML fijo del ejercicio.
            const frame = block.querySelector('[data-css-frame]'); // Vista sin permisos de scripts.
            const feedback = block.querySelector('[data-css-feedback]'); // Resultado accesible.
            if (!editor || !markup || !frame || !feedback) return;
            const rules = JSON.parse(block.dataset.cssExpect || '[]'); // Criterios declarativos por actividad.
            // Impide que el código CSS cierre la etiqueta style o introduzca marcado.
            const source = () => '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>body{background:white;color:#0f172a;font:16px system-ui;padding:12px}'+ editor.value.replace(/</g, '\\3c ') + '</style>' + markup.innerHTML;
            function preview() { frame.srcdoc = source(); } // Renderiza sin conceder ejecución de scripts.
            block.querySelector('[data-css-preview]')?.addEventListener('click', preview);
            block.querySelector('[data-css-reset]')?.addEventListener('click', () => {
                editor.value = editor.defaultValue; // Recupera el punto de partida.
                feedback.textContent = 'Código inicial restaurado.';
                preview();
                editor.focus();
            });
            block.querySelector('[data-css-run]')?.addEventListener('click', () => {
                preview(); // Muestra el resultado al estudiante.
                const probe = document.createElement('iframe'); // Documento temporal para medir CSS real.
                probe.setAttribute('sandbox', 'allow-same-origin'); // Permite leer estilos, no ejecutar scripts.
                probe.setAttribute('title', 'Comprobación temporal de CSS');
                probe.hidden = true; // No agrega una segunda vista al diseño.
                probe.addEventListener('load', () => {
                    try {
                        const doc = probe.contentDocument; // Acceso limitado al escenario fijo.
                        const missing = rules.filter(([label, selector, property, expected]) => {
                            const nodes = [...doc.querySelectorAll(selector)];
                            return !nodes.length || nodes.some(node => probe.contentWindow.getComputedStyle(node)[property] !== expected);
                        }).map(rule => rule[0]); // Contrasta todos los elementos coincidentes.
                        feedback.textContent = missing.length ? 'Faltan requisitos: ' + missing.join('; ') : 'Correcto: se cumplen los valores calculados del escenario. Verifica también la solución en archivos reales.';
                        if (!missing.length) {
                            const store = readStore(PRACTICE_KEY); // Reutiliza la persistencia existente.
                            store[block.dataset.cssCheck] = { completedAt: new Date().toISOString() };
                            writeStore(PRACTICE_KEY, store); // No certifica el dominio completo.
                        }
                    } catch { feedback.textContent = 'No se pudo comprobar el escenario.'; }
                    finally { probe.remove(); } // Retira el documento temporal.
                }, { once: true });
                probe.srcdoc = source();
                document.body.appendChild(probe);
            });
            preview(); // Presenta el ejemplo inicial.
        });
    }

    /** Inicializa los cuestionarios integrales por nivel ([data-html-quiz]). */
    function initQuizzes() {
        const form = document.querySelector("[data-html-quiz], [data-css-quiz], [data-academy-quiz]"); // Reutiliza el formulario integral.
        if (!form) return;
        const isCss = form.hasAttribute("data-css-quiz"); // Detecta la tecnología sin modificar HTML existente.
        const course = form.hasAttribute("data-academy-quiz") ? document.body.dataset.courseId : ""; // Obtiene el curso activo.
        if (form.hasAttribute("data-academy-quiz") && !["js", "node"].includes(course)) return; // Valida el identificador del curso.
        const level = course ? form.dataset.academyQuiz : isCss ? form.dataset.cssQuiz : form.dataset.htmlQuiz; // Obtiene el nivel.
        const assessmentKey = course ? `${course}_assessments` : isCss ? CSS_ASSESSMENT_KEY : ASSESSMENT_KEY; // Aísla los resultados por curso.
        const summary = form.querySelector("[data-html-quiz-summary], [data-css-quiz-summary], [data-academy-quiz-summary]"); // Comparte la región de resultados.
        const initialMessage = summary?.textContent;
        const questionItems = [...form.querySelectorAll("[data-question]")]; // Cuenta solo preguntas de esta evaluación.
        if (questionItems.length) {
            const tracker = document.createElement("div"); // Agrupa posición y estado antes de las preguntas.
            tracker.className = "academy-assessment-tracker";
            const label = document.createElement("p"); // Muestra respuestas introducidas, no aciertos.
            label.setAttribute("role", "status"); // Anuncia el estado de cumplimentación.
            const bar = document.createElement("progress"); // Usa un indicador nativo accesible.
            bar.max = questionItems.length;
            bar.setAttribute("aria-label", "Preguntas respondidas");
            const refresh = () => { // Lee los controles sin calificar ni persistir resultados.
                const answered = questionItems.filter(item => {
                    const radio = item.querySelector("input[type='radio']:checked");
                    const field = item.querySelector("textarea, input[type='text']");
                    return Boolean(radio || field?.value.trim());
                }).length;
                bar.value = answered;
                label.textContent = answered + " de " + questionItems.length + " preguntas respondidas";
            };
            tracker.append(label, bar); // Mantiene ambos indicadores juntos.
            form.prepend(tracker); // Coloca la orientación antes de la primera pregunta.
            form.addEventListener("input", refresh); // Sincroniza respuestas escritas y opciones.
            form.addEventListener("change", refresh); // Admite controles que emiten change.
            form.addEventListener("reset", () => setTimeout(refresh, 0)); // Espera el reinicio nativo de los controles.
            refresh(); // Refleja valores restaurados por el navegador.
        }
        form.addEventListener("reset", () => {
            form.querySelectorAll("[data-question-feedback]").forEach((note) => { note.textContent = ""; });
            if (summary) summary.textContent = initialMessage;
        });

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const questions = form.querySelectorAll("[data-question]");
            let score = 0;
            let missingEvidence = false; // Registra si falta una respuesta práctica obligatoria.

            questions.forEach((item) => {
                const expected = item.dataset.answer || "";
                const kind = item.dataset.kind || "choice";
                const note = item.querySelector("[data-question-feedback]");
                let isCorrect = false;

                if (kind === "choice") {
                    const selected = item.querySelector("input[type='radio']:checked");
                    isCorrect = Boolean(selected && selected.value === expected);
                } else {
                    const input = item.querySelector("textarea, input[type='text']");
                    const val = (input ? input.value : "").trim();
                    if (kind === "text") {
                        isCorrect = val === expected;
                    } else if (val && expected) {
                        const source = item.dataset.context === "table-row" ? `<table><tbody><tr>${val}</tr></tbody></table>` : val;
                        const doc = new DOMParser().parseFromString(source, "text/html");
                        isCorrect = expected.split("; ").every((check) => meetsRequirement(doc, check, item.dataset.text));
                    }
                }

                if (isCorrect) score += 1;
                if (!isCorrect && item.hasAttribute("data-required-evidence")) missingEvidence = true; // La nota global no sustituye esta evidencia.
                if (note) {
                    const rationale = item.dataset.rationale || "";
                    note.textContent = isCorrect ? `Correcto. ${rationale}` : `Revisar. ${rationale}`;
                }
            });

            const total = questions.length;
            const percent = total > 0 ? Math.round((score / total) * 100) : 0;
            const passed = percent >= 80 && !missingEvidence; // Combina el umbral con la entrega práctica cuando se exige.

            const store = readStore(assessmentKey); // Recupera las calificaciones del curso actual.
            store[level] = { score, total, percent, passed, updatedAt: new Date().toISOString() };
            writeStore(assessmentKey, store); // No sobrescribe el progreso del otro curso.

            if (summary) {
                const successMessage = level === "avanzado" ? `Evaluación final de ${course === "node" ? "Node.js" : course === "js" ? "JavaScript" : isCss ? "CSS" : "HTML"} aprobada.` : "Nivel aprobado. Puedes continuar al siguiente bloque.";
                const retryMessage = missingEvidence ? "Corrige las evidencias prácticas obligatorias y alcanza al menos el 80%." : "Repasa los apuntes indicados y vuelve a intentarlo (mínimo 80%)."; // Identifica la causa evaluada.
                summary.textContent = `Resultado: ${score}/${total} (${percent}%). ${passed ? successMessage : retryMessage}`;
            }
        });
    }

    const startHtmlEvaluations = () => {
        if (typeof document.querySelectorAll !== "function") return;
        renderAssessmentBadges();
        initCodeCheckers();
        initCssCheckers(); // Monta los ejercicios CSS con el mismo motor de prácticas.
        initQuizzes();
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", startHtmlEvaluations);
    } else {
        startHtmlEvaluations();
    }

    root.AcademyHtmlEvaluator = Object.freeze({ meetsRequirement, renderAssessmentBadges, initCodeCheckers, initQuizzes });
})(globalThis);

/* Continuación universal desde la exhibición, tanto en las portadas existentes como en la plantilla. */
(() => {
    'use strict'; // Evita variables globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Permite pruebas sin DOM completo.
    function mountExhibitionContinuation() {
        const root = document.querySelector('[data-academy-project-exhibition]'); // Identifica la lista real de proyectos.
        if (!root || document.querySelector('[data-exhibition-continuation]')) return; // No duplica la navegación.
        const registry = window.ACADEMY_PORTAL_REGISTRY; // Lee el registro de cursos.
        const id = document.body.dataset.courseId || new URLSearchParams(location.search).get('course') || document.body.dataset.tech; // Admite portadas estáticas y plantilla.
        const exhibition = registry?.stageDestination(id, 'projects'); // Confirma que el curso tiene exhibición registrada.
        if (!exhibition) return; // No crea rutas para páginas no registradas.
        const base = new URL('../../', location.href); // Las portadas y la plantilla comparten profundidad.
        const { nav, group } = createAcademyDock(exhibition.title, 'Continuación de proyectos'); // Reutiliza la barra universal.
        nav.dataset.exhibitionContinuation = ''; // Evita montajes repetidos.
        const first = registry.stageDestination(id, 'firstProject'); // Obtiene el primer proyecto.
        const next = registry.stageDestination(id, 'nextCourse'); // Obtiene el siguiente curso publicado.
        const home = registry.resources.find(item => item.courseId === id && item.tag === 'Índice'); // Obtiene el portal registrado.
        const laboratories = registry.resources.find(item => item.courseId === id && item.tag === 'Laboratorios'); // Conserva el regreso a las prácticas.
        const append = (item, label, icon) => { // Agrega solo enlaces existentes.
            if (item) group.appendChild(createAcademyHudLink(new URL(item.href, base).href, label, icon, base.href)); // Reutiliza el botón y los iconos locales.
        };
        append(laboratories, 'Índice de laboratorios', 'ui-lab.svg'); // Acceso de repaso.
        if (home) { // El portal del curso utiliza su identidad tecnológica, no el icono de Inicio.
            const homeLink = createAcademyHudLink(new URL(home.href, base).href, 'Portal del curso', undefined, base.href); // Conserva el botón universal.
            const technology = registry.navigation.find(item => item.group === 'courses' && item.id === id)?.theme || id; // Resuelve la tecnología registrada.
            setAcademyCoursePortalIcon(homeLink, base, technology); // Comparte exactamente la marca del resto de la plataforma.
            group.appendChild(homeLink); // Mantiene el orden aprobado.
        }
        append(first, 'Comenzar proyectos →'); // Inicia el itinerario de construcción.
        append(next, next ? 'Siguiente curso: ' + next.title + ' →' : ''); // No enlaza cursos sin contenido.
        document.body.appendChild(nav); // Añade la barra sin alterar las tarjetas.
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountExhibitionContinuation, { once: true }); // Espera al montaje del contenido.
    else mountExhibitionContinuation(); // Admite carga inmediata.
})();

/* Registro local de evidencias de proyectos: autoevaluación, no certificación automática. */
(() => {
    'use strict'; // Evita variables globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Admite pruebas sin navegador completo.
    function mountProjectEvidence() {
        const form = document.querySelector('[data-project-evidence]'); // Solo activa proyectos con evidencia declarada.
        if (!form || form.dataset.mounted === 'true') return; // Evita duplicar escuchadores.
        form.dataset.mounted = 'true'; // Marca el montaje.
        const key = 'academy_project_evidence_v1_' + form.dataset.projectEvidence; // Clave aislada por proyecto.
        const fields = [...form.querySelectorAll('input[type="checkbox"]')]; // Criterios declarados por la ficha.
        const notes = form.querySelector('textarea'); // Bitácora de evidencias del estudiante.
        const status = form.querySelector('[role="status"]'); // Mensaje accesible de progreso.
        function render() {
            const count = fields.filter(field => field.checked).length; // Cuenta criterios autoevaluados.
            status.textContent = count + '/' + fields.length + ' criterios marcados. Autoevaluación; la aprobación exige revisar las evidencias reales.'; // No atribuye dominio automático.
        }
        try {
            const saved = JSON.parse(localStorage.getItem(key) || 'null'); // Recupera solo datos de esta práctica.
            if (saved && Array.isArray(saved.checked)) fields.forEach(field => { field.checked = saved.checked.includes(field.name); }); // Restaura criterios conocidos.
            if (typeof saved?.notes === 'string') notes.value = saved.notes.slice(0, 12000); // Limita el texto restaurado.
        } catch { /* El formulario funciona aunque el almacenamiento esté bloqueado. */ }
        form.addEventListener('submit', event => {
            event.preventDefault(); // Conserva la página sin recarga.
            try {
                localStorage.setItem(key, JSON.stringify({checked: fields.filter(field => field.checked).map(field => field.name), notes: notes.value.slice(0,12000)})); // Guarda únicamente las marcas y notas declaradas.
                render(); // Actualiza el recuento.
                status.textContent += ' Registro guardado en este navegador.'; // Confirma únicamente tras guardar.
            } catch { render(); status.textContent += ' No se pudo guardar; copia tus evidencias antes de salir.'; } // Explica el bloqueo real.
        });
        form.addEventListener('change', render); // Actualiza el recuento al marcar un criterio.
        form.addEventListener('reset', () => {
            try { localStorage.removeItem(key); } catch { /* No afecta al resto del progreso. */ } // Borra únicamente esta práctica.
            queueMicrotask(render); // Espera el restablecimiento nativo.
        });
        render(); // Muestra el estado inicial.
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountProjectEvidence, {once:true}); // Espera el HTML.
    else mountProjectEvidence(); // Admite carga inmediata.
})();

/* Filtro compartido de temas y niveles para índices de Ejercicios, Laboratorios y Proyectos. */
(() => {
    'use strict'; // Impide fugas de variables globales accidentales.
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') return; // Omite entornos Node sin DOM.

    // Normaliza texto eliminando diacríticos y pasando a minúsculas para búsquedas flexibles.
    function normalizeFilterText(value) {
        return String(value || '')
            .normalize('NFD') // Separa tildes para permitir búsquedas sin acentos.
            .replace(/[\u0300-\u036f]/g, '') // Elimina marcas diacríticas combinadas.
            .toLowerCase(); // Unifica mayúsculas y minúsculas.
    }

    // Determina el nivel curricular de una tarjeta leyendo atributos o texto visible cercano.
    function detectCardLevel(item) {
        const directLevel = item.querySelector('[data-level]')?.dataset.level; // Prioriza atributo explícito en la tarjeta.
        if (directLevel) return directLevel.toLowerCase(); // Devuelve el slug directo si existe.
        const section = item.closest('[data-lab-level], section[aria-labelledby], section'); // Busca el grupo contenedor de nivel.
        const labLevel = section?.dataset?.labLevel; // Lee el nivel declarado en Laboratorios.
        if (labLevel) return labLevel.toLowerCase(); // Usa el nivel del bloque de laboratorio.
        const text = normalizeFilterText(section?.getAttribute('aria-labelledby') || section?.querySelector('h2, h3')?.textContent || item.textContent); // Analiza encabezados cercanos.
        if (text.includes('fundamentos') || text.includes('basico')) return 'fundamentos'; // Identifica actividades de Fundamentos.
        if (text.includes('intermedio')) return 'intermedio'; // Identifica actividades de Intermedio.
        if (text.includes('avanzado')) return 'avanzado'; // Identifica actividades de Avanzado.
        return ''; // Devuelve vacío si la colección no separa niveles.
    }

    // Extrae temas rápidos relevantes presentes en los títulos de las tarjetas visibles.
    function collectTopicChips(entries) {
        const candidates = [
            ['DOM', /\bdom\b|eventos|closest|nodos/],
            ['Fetch / APIs', /\bfetch\b|\bapi\b|\bjson\b|http|ajax|axios/],
            ['Storage / DB', /storage|cookie|indexeddb|cache|worker|offline/],
            ['Flex / Grid', /flex|grid|responsive|media|container/],
            ['Selectores / CSS', /selector|cascada|box|position|variable|animacion/],
            ['Formularios', /form|validacion|tabla|multimedia|accesibilidad/],
            ['Ramas / Merge', /rama|branch|merge|rebase|conflicto|stash/],
            ['Commits / Remotos', /commit|staging|push|pull|reset|reflog|bisect/]
        ];
        const found = []; // Almacena únicamente temas con coincidencias reales en la página actual.
        for (const [label, regex] of candidates) {
            if (entries.some(entry => regex.test(entry.text))) { // Verifica que el tema exista en la colección actual.
                found.push({ label, regex }); // Registra el tema disponible para el filtro rápido.
            }
            if (found.length >= 4) break; // Limita los chips rápidos para mantener la barra limpia.
        }
        return found; // Retorna los chips contextuales de la vista.
    }

    function mountCollectionFilter() {
        const isExerciseIndex = document.documentElement?.dataset?.academyView === 'exercise-index'; // Detecta índice de Ejercicios.
        const labRoot = document.querySelector('[data-academy-lab-index]'); // Detecta índice de Laboratorios.
        const projectRoot = document.querySelector('[data-academy-project-exhibition], [data-exhibition-root]'); // Detecta exhibición de Proyectos.
        if (!isExerciseIndex && !labRoot && !projectRoot) return; // No interviene en otras vistas de la academia.
        if (document.querySelector('[data-academy-collection-filter]')) return; // Evita duplicar la barra si ya fue montada.

        const host = isExerciseIndex
            ? (document.querySelector('main > .course-surface:has(.course-module-grid)') || document.querySelector('main > .course-surface:not(:first-child)'))
            : (labRoot || projectRoot); // Selecciona el contenedor principal de tarjetas.
        if (!host) return; // Sale sin error si la página carece de contenedor destino.

        // Determina la sección actual (Ejercicios, Laboratorios o Proyectos) para el selector de cursos.
        const sectionFolder = isExerciseIndex ? 'Ejercicios' : (labRoot ? 'Laboratorios' : 'Proyectos'); // Carpeta compartida entre cursos.
        const activeCourseId = document.body.dataset.courseId || document.body.dataset.tech || ''; // Identifica el curso actual.
        const baseRoot = new URL('../../', location.href); // Resuelve la raíz del repositorio desde <Curso>/<Seccion>/index.html.
        const courseDefs = [
            { id: 'all', label: 'Todos', href: new URL('index.html?filter=' + sectionFolder.toLowerCase(), baseRoot).href, icons: [] },
            { id: 'git', label: 'Git y GitHub', href: new URL('GIT%20y%20GITHUB/' + sectionFolder + '/index.html', baseRoot).href, icons: ['git.svg', 'github.svg'] },
            { id: 'html', label: 'HTML5', href: new URL('HTML/' + sectionFolder + '/index.html', baseRoot).href, icons: ['html5.svg'] },
            { id: 'css', label: 'CSS3', href: new URL('CSS/' + sectionFolder + '/index.html', baseRoot).href, icons: ['css3.svg'] },
            { id: 'js', label: 'JavaScript', href: new URL('JAVASCRIPT/' + sectionFolder + '/index.html', baseRoot).href, icons: ['js.svg'] },
            { id: 'node', label: 'Node.js', href: new URL('NODE/' + sectionFolder + '/index.html', baseRoot).href, icons: ['node.svg'] }
        ];
        if (!document.querySelector('[data-academy-course-switcher]') && !document.querySelector('[data-exhibition-root]')) {
            const switcher = document.createElement('nav'); // Barra de salto directo entre cursos para la misma sección.
            switcher.className = 'academy-course-switcher'; // Aplica diseño de cápsulas igual al portal.
            switcher.dataset.academyCourseSwitcher = 'true'; // Evita duplicados en montajes posteriores.
            switcher.setAttribute('aria-label', `Cambiar curso en ${sectionFolder}`); // Nombre accesible descriptivo.
            for (const item of courseDefs) {
                const a = document.createElement('a'); // Enlace relativo válido tanto offline como en HTTP.
                a.className = 'academy-course-pill'; // Aplica estilo de píldora con icono.
                if (item.id !== 'all') a.dataset.tech = item.id; // Aplica el color del destino, no el de la sección abierta.
                a.href = item.href; // Destino de la misma categoría en el curso elegido.
                if (item.id === activeCourseId) a.setAttribute('aria-current', 'page'); // Indica el curso activo.
                for (const iconName of item.icons) {
                    const img = document.createElement('img'); // Icono local SVG sin dependencia externa.
                    img.src = new URL('RESOURCES%20COURSE/assets/icons/' + iconName, baseRoot).href; // Ruta relativa segura.
                    img.alt = ''; // Decorativo porque el enlace ya incluye el texto del curso.
                    img.width = 18;
                    img.height = 18;
                    a.appendChild(img); // Inserta el icono antes del nombre.
                }
                const span = document.createElement('span'); // Etiqueta textual del curso.
                span.textContent = item.label; // Evita interpretar HTML.
                a.appendChild(span); // Completa el contenido accesible de la píldora.
                switcher.appendChild(a); // Añade la píldora a la barra.
            }
            const topbar = host.querySelector(':scope > .academy-topbar'); // Busca la cabecera de sección.
            if (isExerciseIndex) {
                if (topbar) topbar.after(switcher); // Coloca la barra de cursos debajo del título de sección en Ejercicios.
                else host.prepend(switcher); // Inserta al inicio si no hay cabecera interna.
            } else {
                host.before(switcher); // Sitúa la barra fuera de #indice-practicas para no alterar selectores de tarjetas.
            }
        }

        const cards = [...host.querySelectorAll('.course-module-grid > li, [data-lab-level] ol > li, [data-academy-project-exhibition] ol > li')]
            .filter(li => li.querySelector('a')); // Recopila únicamente tarjetas reales con enlace.
        if (cards.length < 3) return; // Omite el filtro textual en colecciones mínimas de 1 o 2 elementos.

        const entries = cards.map(li => ({
            li, // Referencia al elemento <li> de la tarjeta.
            level: detectCardLevel(li), // Nivel curricular calculado.
            text: normalizeFilterText(li.textContent + ' ' + (li.querySelector('a')?.getAttribute('href') || '')) // Texto buscable sin tildes.
        }));

        const levelsPresent = ['fundamentos', 'intermedio', 'avanzado'].filter(lvl => entries.some(e => e.level === lvl)); // Niveles existentes en la página.
        const topicChips = collectTopicChips(entries); // Chips temáticos contextuales del curso actual.

        const bar = document.createElement('div'); // Contenedor principal de la barra de filtro.
        bar.className = 'academy-filter-bar'; // Aplica estilos globales definidos en academy.css.
        bar.dataset.academyCollectionFilter = 'true'; // Marca la barra para evitar montajes duplicados.
        bar.setAttribute('role', 'region'); // Expone la barra como región identificable.
        bar.setAttribute('aria-label', 'Filtrar actividades por nivel o tema'); // Etiqueta accesible descriptiva.

        const search = document.createElement('input'); // Campo de búsqueda textual por tema.
        search.type = 'search'; // Habilita borrado rápido nativo en navegadores modernos.
        search.className = 'academy-filter-input'; // Aplica dimensiones y contraste oscuro global.
        search.placeholder = 'Filtrar por tema o palabra clave...'; // Orienta al estudiante sobre el uso del filtro.
        search.setAttribute('aria-label', 'Filtrar por tema o palabra clave'); // Nombre accesible del campo.

        const pills = document.createElement('div'); // Grupo de píldoras de nivel y temas rápidos.
        pills.className = 'academy-filter-pills'; // Aplica disposición flexible con salto limpio.
        pills.setAttribute('role', 'group'); // Agrupa los botones de filtro semánticamente.
        pills.setAttribute('aria-label', 'Filtros rápidos por nivel y tema'); // Describe el propósito del grupo.

        const count = document.createElement('span'); // Indicador textual del total visible.
        count.className = 'academy-filter-count'; // Alinea el contador dentro de la barra.
        count.setAttribute('role', 'status'); // Anuncia cambios de conteo a lectores de pantalla.
        count.setAttribute('aria-live', 'polite'); // Evita interrupciones bruscas al teclear.

        let activeLevel = 'todos'; // Nivel seleccionado inicialmente.
        let activeTopic = null; // Expresión regular del chip temático activo, si hay uno.

        const levelButtons = []; // Conserva botones de nivel para sincronizar aria-pressed.
        const topicButtons = []; // Conserva botones de tema para sincronizar aria-pressed.

        function applyFilters() {
            const query = normalizeFilterText(search.value.trim()); // Lee la consulta actual sin tildes.
            let visibleCount = 0; // Cuenta cuántas tarjetas cumplen los criterios activos.
            for (const entry of entries) {
                const matchLevel = activeLevel === 'todos' || entry.level === activeLevel; // Comprueba filtro de nivel.
                const matchTopic = !activeTopic || activeTopic.test(entry.text); // Comprueba chip temático activo.
                const matchQuery = !query || entry.text.includes(query); // Comprueba texto libre ingresado.
                const show = matchLevel && matchTopic && matchQuery; // Combina todos los filtros activos.
                entry.li.hidden = !show; // Oculta o muestra sin destruir el DOM original.
                if (show) visibleCount++; // Incrementa contador visible.
            }
            // Oculta secciones de nivel vacías mientras haya un filtro aplicado.
            for (const section of host.querySelectorAll('section, [data-lab-level]')) {
                const sectionItems = [...section.querySelectorAll('ol > li, .course-module-grid > li')]; // Tarjetas dentro de esa sección.
                if (sectionItems.length === 0) continue; // Ignora secciones sin tarjetas de lista.
                section.hidden = sectionItems.every(li => li.hidden); // Oculta la sección si ninguna tarjeta coincide.
            }
            count.textContent = `Mostrando ${visibleCount} de ${entries.length}`; // Actualiza el estado visible.
        }

        /** Construye una píldora de filtro con su estado accesible inicial. */
        function createFilterButton(label, pressed) {
            const button = document.createElement('button'); // Crea el control nativo de teclado.
            button.type = 'button'; // Evita envíos accidentales de formularios.
            button.className = 'academy-filter-btn'; // Reutiliza el estilo compartido.
            button.textContent = label; // Asigna el nombre visible y accesible.
            button.setAttribute('aria-pressed', pressed ? 'true' : 'false'); // Expone el estado inicial.
            return button; // Permite que cada filtro defina su comportamiento particular.
        }

        // Botón "Todos" + botones por cada nivel disponible.
        for (const [slug, label] of [['todos', 'Todos'], ...levelsPresent.map(l => [l, l.charAt(0).toUpperCase() + l.slice(1)])]) {
            const btn = createFilterButton(label, slug === 'todos'); // Marca Todos activo al inicio.
            btn.addEventListener('click', () => {
                activeLevel = slug; // Actualiza el nivel activo.
                levelButtons.forEach(b => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')); // Sincroniza estado visual y accesible.
                applyFilters(); // Recalcula tarjetas visibles.
            });
            levelButtons.push(btn); // Registra el botón en la lista de niveles.
            pills.appendChild(btn); // Inserta el botón en la barra de píldoras.
        }

        // Chips rápidos de temas detectados en la colección actual.
        for (const chip of topicChips) {
            const btn = createFilterButton(chip.label, false); // El tema comienza desactivado.
            btn.addEventListener('click', () => {
                const nextActive = activeTopic !== chip.regex; // Permite activar o desactivar el mismo tema al volver a pulsar.
                activeTopic = nextActive ? chip.regex : null; // Guarda o limpia la expresión del tema.
                topicButtons.forEach(b => b.setAttribute('aria-pressed', nextActive && b === btn ? 'true' : 'false')); // Actualiza estado visual.
                applyFilters(); // Aplica el filtro combinado.
            });
            topicButtons.push(btn); // Registra el chip temático.
            pills.appendChild(btn); // Añade el chip a la barra de píldoras.
        }

        search.addEventListener('input', applyFilters); // Filtra en tiempo real mientras escribe el estudiante.
        bar.append(search, pills, count); // Ensambla buscador, píldoras y contador.

        const switcherEl = document.querySelector('[data-academy-course-switcher]'); // Busca la barra de cursos si se montó arriba.
        const topbar = host.querySelector(':scope > .academy-topbar'); // Busca la cabecera interna de la colección si existe.
        if (switcherEl) switcherEl.after(bar); // Coloca la barra de búsqueda justo debajo del selector de cursos.
        else if (isExerciseIndex && topbar) topbar.after(bar); // Coloca la barra justo debajo del encabezado de sección.
        else if (isExerciseIndex) host.prepend(bar); // Inserta la barra al inicio del contenedor cuando no hay .academy-topbar.
        else host.before(bar); // Sitúa el filtro fuera de #indice-practicas para conservar intactos sus enlaces directos.
        applyFilters(); // Muestra el conteo inicial completo.
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCollectionFilter, { once: true }); // Espera al montaje de centros dinámicos.
    else mountCollectionFilter(); // Ejecuta de inmediato si el DOM ya está listo.
})();
