/**
 * ============================================================================
 * COMPLEMENTO DINÁMICO NEÓN PARA EJERCICIOS Y PROYECTOS DEL CURSO
 * Agrega barra flotante con navegación Anterior / Siguiente y accesos al Portal.
 * Documentación línea por línea en español.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    // Usa la misma marca local en la pestaña y en la navegación del ejercicio.
    (function setExerciseTabIcon() {
        const segments = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Identifica las carpetas reales de la ruta.
        const root = segments.findIndex(part => ['NODE','JAVASCRIPT','HTML y CSS','GIT y GITHUB'].includes(part)); // Localiza el curso.
        if (root < 0) return; // No altera páginas ajenas a los cursos.
        const prefix = '../'.repeat(segments.length - 1 - root); // Regresa a la raíz general.
        const name = {NODE:'node', JAVASCRIPT:'js', 'HTML y CSS':'css3', 'GIT y GITHUB':'git'}[segments[root]]; // Selecciona la marca correspondiente.
        const link = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' }); // Reutiliza el favicon existente.
        const iconIds = {"git":"4494/4494740","github":"733/733553","html5":"528/528257","css3":"528/528255","js":"10868/10868443","node":"5968/5968322"}; // Identificadores de las marcas utilizadas en el portal.
        const fallback = encodeURI(prefix + 'RESOURCES COURSE/assets/icons/' + name + '.svg'); // Ruta de respaldo.
        link.addEventListener('error', () => { link.type = 'image/svg+xml'; link.href = fallback; }, { once: true }); // Alternativa sin conexión.
        link.type = 'image/png'; // Formato de Flaticon.
        if (['git','html5','css3','js'].includes(name)) { link.type = 'image/svg+xml'; link.href = fallback; }
        else link.href = 'https://cdn-icons-png.flaticon.com/512/' + iconIds[name] + '.png'; // Mantiene el mismo icono en la pestaña.
    })();

    // Limita la interfaz nueva a ejercicios de JavaScript, no a proyectos ni Node.js.
    if (/\/JAVASCRIPT\/[^/]+\/EJERCICIOS\//i.test(decodeURIComponent(window.location.pathname))) {
        // El amarillo JavaScript se obtiene de los tokens centrales de tecnología.
        document.body.dataset.tech = 'js';
        // Activa exclusivamente los estilos compartidos de presentación.
        document.body.classList.add('exercise-ui');
    }

    // Si la página ya tiene barra superior o HUD de proyectos, evita duplicar navegación
    if (document.querySelector('.top-nav, .ej-hud, .neon-nav-group')) return; // Sale temprano si ya existe HUD

    // Calcula dinámicamente la ruta hacia la raíz del repositorio
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Segmentos de URL
    const rootIdx = parts.findIndex(p => ['JAVASCRIPT', 'HTML y CSS', 'GIT y GITHUB'].includes(p));
    const toPortalRoot = '../'.repeat(rootIdx !== -1 ? Math.max(1, parts.length - 1 - rootIdx) : 4); // Niveles hacia raíz

    // Secuencia ordenada de ejercicios por bloque (Git 01–05, HTML/CSS 01–09, JS 01–18)
    const EXERCISES = [
        { path: 'GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html', label: '01. Terminal Git' },
        { path: 'GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html', label: '02. Resuelve Conflicto' },
        { path: 'GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html', label: '03. Stash y Reset' },
        { path: 'GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html', label: '04. Rebase y PR' },
        { path: 'GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html', label: '05. Cherry-Pick y Bisect' },
        { path: 'GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html', label: '06. Diagnóstico e Internos Git' },
        { path: 'CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html', label: '01. Flexbox y Grid' },
        { path: 'HTML/Ejercicios/Intermedio/02. Formulario Semantico y Validacion/index.html', label: '02. Formulario Semántico' },
        { path: 'HTML/Ejercicios/Fundamentos/03. HTML Semantico y Accesibilidad/index.html', label: '03. HTML Semántico' },
        { path: 'CSS/Ejercicios/Fundamentos/04. Box Model y Especificidad CSS/index.html', label: '04. Box Model' },
        { path: 'CSS/Ejercicios/Intermedio/05. Position y Z-Index/index.html', label: '05. Position y Z-Index' },
        { path: 'CSS/Ejercicios/Avanzado/06. Variables CSS y Modo Oscuro/index.html', label: '06. Variables CSS' },
        { path: 'CSS/Ejercicios/Avanzado/07. Transiciones y Keyframes/index.html', label: '07. Keyframes' },
        { path: 'CSS/Ejercicios/Intermedio/08. Responsive Media y Clamp/index.html', label: '08. Responsive' },
        { path: 'CSS/Ejercicios/Avanzado/09. Container Queries y Selector Has/index.html', label: '09. Container y :has()' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/1 Helados y Precios/index.html', label: '01. Helados y Precios', desc: 'Practica condicionales if/else, operadores de comparación y selección de productos según presupuesto.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/2 Fiesta y Entrada/index.html', label: '02. Fiesta y Entrada', desc: 'Aplica funciones, condicionales compuestos y control de acceso por edad y horario.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/3 Asistencia/index.html', label: '03. Asistencia', desc: 'Usa bucles for, arreglos bidimensionales y conteo de asistencias en clase.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/4 Calculadora Básica/index.html', label: '04. Calculadora Básica', desc: 'Implementa funciones aritméticas puras, parámetros y manejo de operaciones básicas.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/5 Celular Nuevo/index.html', label: '05. Celular Nuevo', desc: 'Modela dispositivos usando clases (class), constructor, propiedades y métodos en POO.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/6 Apps Celular Nuevo/index.html', label: '06. Apps Celular', desc: 'Practica Programación Orientada a Objetos simulando instalación, apertura y desinstalación de apps.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/7 Calculadora Avanzada/index.html', label: '07. Calc. Avanzada', desc: 'Extiende funciones matemáticas usando el objeto nativo Math (pow, sqrt, cbrt).' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/8 Materias y Profesores/index.html', label: '08. Materias', desc: 'Consulta, filtra y recorre arreglos asociativos y listas de materias con métodos de array.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/9 Inscripción de Materias/index.html', label: '09. Inscripción', desc: 'Valida cupos disponibles e inscribe estudiantes dinámicamente actualizando arrays.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/10 Nota Final Consola/index.html', label: '10. Nota Final', desc: 'Evalúa promedios académicos y formatea salidas personalizadas en console.log.' },
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/11 Ordenar Tareas/index.html', label: '11. Ordenar Tareas', desc: 'Agrupa tiempos diarios y organiza rutinas mediante console.group y cálculos.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/1 Comprar Computador/index.html', label: '12. Computador', desc: 'Trabaja con objetos, condiciones y renderizado dinámico de opciones de compra en pantalla.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/2 Mostrar Datos Web/index.html', label: '13. Datos Web', desc: 'Inspecciona el BOM (window.location, protocol, hostname, pathname) y muéstralo en el DOM.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/3 Materia Pendiente/index.html', label: '14. Materia Pendiente', desc: 'Valida formularios HTML5 con eventos submit, preventDefault() y retroalimentación en el DOM.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/5 Promedio de Notas Corrección/index.html', label: '15. Promedio Notas', desc: 'Calcula promedios controlando excepciones con try/catch, throw y switch.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/6 Metodos de Arrays e Inmutabilidad/index.html', label: '16. Arrays Inmutables', desc: 'Transforma, filtra y reduce colecciones con map, filter, reduce y desestructuración sin mutar.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/7 Delegacion de Eventos y Closest/index.html', label: '17. Delegación Eventos', desc: 'Gestiona eventos dinámicos con un único listener padre y e.target.closest().' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/8 Fetch y Estados de UI/index.html', label: '18. Fetch y Estados UI', desc: 'Controla estados cargando, éxito, vacío, error y cancelación con AbortController.' }
    ];

    // Secuencia ordenada de los 16 proyectos de JavaScript
    const JS_PROJECTS = [
        { path: 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/12 La LLave Correcta/index.html', label: 'La Llave Correcta', desc: 'Genera tarjetas seleccionables dinámicamente con createElement y DocumentFragment.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/4 Recuperacion de Materia por Docente/index.html', label: 'Recuperación Docente', desc: 'Gestiona estados académicos con eventos del DOM y actualización dinámica de tablas.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/6 Notas de Cofla/index.html', label: 'Notas de Cofla', desc: 'Simula consultas asíncronas de calificaciones usando Promesas y async/await.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/7 Compañeros de Cofla Htdocs/index.html', label: 'Compañeros Cofla', desc: 'Consume datos externos de forma asíncrona con Fetch API, Axios y manejo de errores.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Reloj/index.html', label: 'Reloj Digital', desc: 'Construye un reloj en tiempo real con el objeto Date y temporizadores setInterval.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Local Storage/index.html', label: 'Idioma LocalStorage', desc: 'Persiste el idioma seleccionado por el usuario usando localStorage y modales animados.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Drag & Drop File Reader/index.html', label: 'Drag & Drop Reader', desc: 'Carga archivos arrastrándolos con Drag & Drop API, FileReader y barra de progreso.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Texturizador/index.html', label: 'Texturizador', desc: 'Aplica texturas en vivo transfiriendo datos entre elementos con dataTransfer.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Galeria Dinamica/index.html', label: 'Galería Dinámica', desc: 'Renderiza un Bento Grid interactivo con FileReader y visor Lightbox.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Intersection Objects Lazyload/index.html', label: 'Lazy Load Observer', desc: 'Implementa carga diferida progresiva al hacer scroll con IntersectionObserver.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/IndexedDB/index.html', label: 'CRUD IndexedDB', desc: 'Crea un CRUD persistente en el navegador usando transacciones de IndexedDB.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Uso de Cookies/index.html', label: 'Cookies', desc: 'Gestiona consentimiento de cookies con document.cookie y fecha de expiración UTC.' },
        { path: 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Web Paint/index.html', label: 'Web Paint', desc: 'Pizarra de dibujo interactiva con HTML5 Canvas 2D, historial Ctrl+Z y exportación PNG.' },
        { path: 'JAVASCRIPT/Proyectos/Finanzas APP/index.html', label: 'Finanzas APP', desc: 'Controla ingresos y gastos con localStorage, Intl.NumberFormat y gráficos en Canvas.' },
        { path: 'JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html', label: 'Buscador Películas', desc: 'Consulta películas en vivo con Fetch API, Debounce y modal nativo <dialog>.' },
        { path: 'JAVASCRIPT/Proyectos/Tablero Kanban/index.html', label: 'Tablero Kanban', desc: 'Organiza tareas en 3 columnas usando Drag & Drop nativo y persistencia localStorage.' },
        { path: 'JAVASCRIPT/Proyectos/Mini Ecommerce/index.html', label: 'Mini E-Commerce', desc: 'Catálogo filtrable con carrito persistente en localStorage, Intl.NumberFormat y delegación.' },
        { path: 'JAVASCRIPT/Proyectos/Quiz Tecnico/index.html', label: 'Quiz Técnico', desc: 'Evaluación cronometrada con setInterval, barra de progreso, racha y ranking en localStorage.' }
    ];

    // Helper reutilizable para crear botones tipo píldora en la barra flotante
    // Sustituye únicamente los emojis de navegación por SVG locales, manteniendo las etiquetas textuales.
    const navIcons = {'📘':'book','🏠':'home','🧪':'lab','🚀':'folder','📋':'clipboard','⬅':'left','➡':'right'};
    const addNavLabel = (element, label) => {
        // Identifica el símbolo inicial o final sin modificar el nombre de la actividad.
        const symbol = Object.keys(navIcons).find(key => label.startsWith(key + ' ') || label.endsWith(' ' + key));
        if (!symbol) { element.textContent = label; return; } // Conserva etiquetas que no tienen símbolo.
        const icon = document.createElement('img'); // Crea un icono decorativo sin HTML dinámico.
        icon.className = 'course-nav-icon';
        icon.src = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/ui-' + navIcons[symbol] + '.svg'); // Archivo local compatible con offline.
        icon.alt = ''; // La etiqueta visible ya comunica el propósito del enlace.
        icon.setAttribute('aria-hidden', 'true');
        const clean = label.replace(symbol, '').trim(); // Conserva el nombre de destino.
        if (symbol === '➡') element.append(document.createTextNode(clean), icon); // Flecha siguiente al final.
        else element.append(icon, document.createTextNode(clean)); // Resto de iconos antes del texto.
    };
    const createPillLink = (href, text) => {
        const a = document.createElement('a'); // Crea elemento enlace
        a.className = 'neon-portal-pill'; // Aplica estilo píldora neón
        a.href = href; // Asigna URL destino
        addNavLabel(a, text); // Conserva texto accesible y usa iconos SVG locales. // Inserta texto seguro
        return a; // Retorna el enlace construido
    };

    const relFromRoot = rootIdx !== -1 ? parts.slice(rootIdx).join('/') : ''; // Ruta actual respecto a la raíz
    let scope = 'all'; // Ámbito de filtro por defecto
    try { scope = sessionStorage.getItem('cursoProjectScope') || 'all'; } catch (_) {} // Lee filtro activo del portal

    const isExercise = item => /\/ejercicios\//i.test(item.path);
    const exerciseGroup = relFromRoot.split(/\/ejercicios\//i)[0];
    const exercises = [...EXERCISES, ...JS_PROJECTS.filter(isExercise)]
        .filter(item => item.path.split(/\/ejercicios\//i)[0] === exerciseGroup);
    const projects = JS_PROJECTS.filter(item => !isExercise(item));
    const exIdx = exercises.findIndex(e => e.path.toLowerCase() === relFromRoot.toLowerCase());
    const jsProjIdx = projects.findIndex(p => p.path.toLowerCase() === relFromRoot.toLowerCase());

    let prevItem = null; // Enlace al elemento anterior
    let nextItem = null; // Enlace al elemento siguiente
    let hubHref = `${toPortalRoot}index.html?filter=proyectos`; // Ruta por defecto al hub de proyectos
    let hubLabel = '🚀 Proyectos'; // Etiqueta por defecto del hub

    if (exIdx !== -1) {
        hubHref = `${toPortalRoot}index.html?filter=ejercicios`; // Cambia el enlace central a Ejercicios
        hubLabel = '🧪 Ejercicios'; // Etiqueta de ejercicios
        prevItem = exercises[exIdx - 1] || null;
        nextItem = exercises[exIdx + 1] || null;
    } else if (jsProjIdx !== -1) {
        prevItem = projects[jsProjIdx - 1] || null;
        nextItem = projects[jsProjIdx + 1] || null;
        // Si no hay filtro de lenguaje activo ('all'), conecta con CSS Holy Grail y Node Gestor de Tareas
        if (scope === 'all' && jsProjIdx === 0) prevItem = { path: 'CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html', label: 'CSS: Holy Grail' };
        if (scope === 'all' && jsProjIdx === projects.length - 1) nextItem = { path: 'NODE/Proyectos/Tareas/public/index.html', label: 'Node: Gestor de Tareas' };
    }

    const docRelPath = parts[rootIdx] === 'GIT y GITHUB'
        ? 'GIT y GITHUB/Documentacion/index.html'
        : parts[rootIdx] === 'HTML'
        ? 'HTML/Documentacion/index.html'
        : parts[rootIdx] === 'CSS'
        ? 'CSS/Documentacion/index.html'
        : relFromRoot.includes('MID LEVEL')
        ? 'JAVASCRIPT/JAVASCRIPT MID LEVEL/Documentacion/index.html'
        : relFromRoot.includes('MASTER LEVEL')
            ? 'JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Documentacion/index.html'
            : 'JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Documentacion/index.html';

    // Etiqueta legible del ejercicio o proyecto actual para el título de la cápsula
    const currentItem = exercises[exIdx] || projects[jsProjIdx];
    const currentTitle = currentItem ? currentItem.label : (document.title || 'JavaScript'); // Título para la cápsula

    // Crea una cabecera limpia fuera de la tarjeta (mismo diseño que Git y HTML/CSS)
    const h1 = document.querySelector('h1'); // Busca el encabezado principal
    if (h1 && !document.querySelector('.js-hero-header')) { // Evita duplicados
        const levelTag = relFromRoot.includes('MID LEVEL') ? 'JS MID' : relFromRoot.includes('MASTER LEVEL') ? 'JS MASTER' : 'JS JUNIOR';
        const kindTag = exIdx !== -1 ? 'EJERCICIO' : (jsProjIdx !== -1 ? 'PROYECTO' : 'PRÁCTICA');
        const h1Parts = (h1.textContent || '').split('—'); // Extrae el tema si viene después de "—"
        const topicTag = (h1Parts[1] || currentTitle.replace(/^\d+\.\s*/, '')).trim().toUpperCase();

        const header = document.createElement('header'); // Contenedor de cabecera superior
        header.className = 'js-hero-header';
        const badge = document.createElement('span'); // Insignia superior tipo píldora
        badge.className = 'js-hero-badge';
        badge.textContent = `${kindTag} · ${levelTag} · ${topicTag}`;
        header.appendChild(badge);

        const oldHeader = h1.closest('.encabezado'); // Detecta si el H1 estaba dentro de una cabecera previa
        const cardWrap = h1.closest('.enunciado, .container, .contenedor-app, .contenedor, .ejercicio, main') || document.body.firstElementChild;
        header.appendChild(h1); // Mueve el H1 fuera de la tarjeta hacia la cabecera
        if (oldHeader) {
            oldHeader.querySelector('.badge-modulo')?.remove(); // Evita duplicar la insignia del bloque
            if (!oldHeader.textContent.trim()) oldHeader.remove(); // Elimina el contenedor si quedó vacío
        }
        if (currentItem?.desc) { // Agrega descripción corta de tecnologías y objetivo debajo del H1
            const sub = document.createElement('p');
            sub.className = 'js-hero-sub';
            sub.textContent = currentItem.desc;
            header.appendChild(sub);
        }
        if (cardWrap && cardWrap !== document.body && cardWrap.parentNode) {
            cardWrap.parentNode.insertBefore(header, cardWrap); // Coloca la cabecera justo encima de la tarjeta
        } else {
            document.body.prepend(header);
        }
    }

    // Construye y monta la cápsula flotante en la esquina inferior derecha (estilo uniforme con Git y HTML/CSS)
    const group = document.createElement('div'); // Contenedor de píldoras de navegación
    group.className = 'neon-nav-group'; // Clase de posicionamiento fijo
    const hudTitle = document.createElement('span'); // Insignia con el nombre del ejercicio/proyecto
    hudTitle.className = 'neon-hud-title';
    // Usa la marca tecnológica local en lugar del emoji de la cápsula.
    const techMark = document.createElement('img');
    techMark.className = 'course-nav-icon course-tech-mark';
    // Reutiliza la imagen sólida de Flaticon de la pestaña, con respaldo local.
    const tabIconName = 'js';
    const iconIds = {"git":"4494/4494740","github":"733/733553","html5":"528/528257","css3":"528/528255","js":"10868/10868443","node":"5968/5968322"}; // Marcas sólidas de Flaticon.
    const localIcon = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/' + tabIconName + '.svg'); // Respaldo local.
    techMark.addEventListener('error', () => { techMark.src = localIcon; }, { once: true }); // Recupera el SVG cuando no hay conexión.
    techMark.src = ['git','html5','css3','js'].includes(tabIconName) ? localIcon : 'https://cdn-icons-png.flaticon.com/512/' + iconIds[tabIconName] + '.png'; // Imagen tecnológica sin marco añadido.
    techMark.alt = '';
    techMark.setAttribute('aria-hidden', 'true');
    hudTitle.append(techMark, document.createTextNode(currentTitle));
    group.appendChild(hudTitle);
    if (prevItem) group.appendChild(createPillLink(encodeURI(toPortalRoot + prevItem.path), `⬅ ${prevItem.label}`)); // Botón Anterior
    group.appendChild(createPillLink(encodeURI(toPortalRoot + docRelPath), '📘 Apuntes')); // Enlace a Documentación JS
    group.appendChild(createPillLink(hubHref, hubLabel)); // Botón Ejercicios o Proyectos
    group.appendChild(createPillLink(`${toPortalRoot}index.html`, '🏠 Portal')); // Botón Portal Principal
    if (nextItem) group.appendChild(createPillLink(encodeURI(toPortalRoot + nextItem.path), `${nextItem.label} ➡`)); // Botón Siguiente
    document.body.appendChild(group); // Inserta la barra en la página

    // Carga el Panel de Academia compartido (Modo Aprendizaje, pistas progresivas y rúbrica)
    if (!document.querySelector('script[data-academy-panel]')) {
        const acadCss = document.createElement('link');
        acadCss.rel = 'stylesheet';
        acadCss.href = encodeURI(`${toPortalRoot}RESOURCES COURSE/academy/academy-panel.css`);
        document.head.appendChild(acadCss);

        const acadJs = document.createElement('script');
        acadJs.src = encodeURI(`${toPortalRoot}RESOURCES COURSE/academy/academy-panel.js`);
        acadJs.defer = true;
        acadJs.dataset.academyPanel = '1';
        document.head.appendChild(acadJs);
    }
})();
