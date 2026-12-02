/**
 * ============================================================================
 * HUD FLOTANTE INFERIOR — EJERCICIOS HTML5 Y CSS3
 * Conecta la evaluación final de Git con los ejercicios de HTML/CSS y JavaScript.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    // Lista ordenada de los 9 ejercicios previos (02-03 en HTML/, resto en CSS/)
    const HTML_EXERCISES = [
        { course: 'CSS', path: 'Ejercicios/01. Reto Flexbox y Grid/index.html', label: '01. Flexbox y Grid', doc: 'FLEXBOX.md' },
        { course: 'HTML', path: 'Ejercicios/02. Formulario Semantico y Validacion/index.html', label: '02. Formulario Semántico', doc: 'FORMULARIOS.md' },
        { course: 'HTML', path: 'Ejercicios/03. HTML Semantico y Accesibilidad/index.html', label: '03. HTML Semántico', doc: 'HTML.md' },
        { course: 'CSS', path: 'Ejercicios/04. Box Model y Especificidad CSS/index.html', label: '04. Box Model y Especificidad', doc: 'CSS.md' },
        { course: 'CSS', path: 'Ejercicios/05. Position y Z-Index/index.html', label: '05. Position y Z-Index', doc: 'CSS.md' },
        { course: 'CSS', path: 'Ejercicios/06. Variables CSS y Modo Oscuro/index.html', label: '06. Variables CSS', doc: 'FUNCIONES_AVANZADAS.md' },
        { course: 'CSS', path: 'Ejercicios/07. Transiciones y Keyframes/index.html', label: '07. Transiciones y Keyframes', doc: 'ANIMACIONES.md' },
        { course: 'CSS', path: 'Ejercicios/08. Responsive Media y Clamp/index.html', label: '08. Responsive y Clamp', doc: 'RESPONSIVE.md' },
        { course: 'CSS', path: 'Ejercicios/09. Container Queries y Selector Has/index.html', label: '09. Container y :has()', doc: 'RESPONSIVE.md' }
    ];

    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Segmentos de la URL
    const hcIdx = parts.findIndex(p => p === 'CSS' || p === 'HTML' || p === 'HTML y CSS'); // Índice de carpeta raíz del curso
    const relFromHc = hcIdx !== -1 ? parts.slice(hcIdx + 1).join('/') : ''; // Ruta interna
    const toHcRoot = hcIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - hcIdx)) : '../'; // Subida a la raíz del curso actual
    const toPortalRoot = `${toHcRoot}../`; // Subida a la raíz del repositorio

    const curIdx = HTML_EXERCISES.findIndex(e => e.path.toLowerCase() === relFromHc.toLowerCase()); // Índice actual
    const current = curIdx !== -1 ? HTML_EXERCISES[curIdx] : null; // Ejercicio actual
    // Solo los nueve ejercicios catalogados reciben la interfaz común.
    if (current) {
        // Los ejercicios 02 y 03 se centran en HTML semántico; los restantes en CSS.
        document.body.dataset.tech = current.course === 'HTML' ? 'html' : 'css';
        // Activa los estilos de presentación sin tocar el contenido de la práctica.
        document.body.classList.add('exercise-ui');
    }

    const resolveExerciseHref = (item) => `${toPortalRoot}${item.course}/${item.path}`;

    const prevItem = curIdx > 0
        ? { href: resolveExerciseHref(HTML_EXERCISES[curIdx - 1]), label: HTML_EXERCISES[curIdx - 1].label }
        : { href: `${toPortalRoot}GIT y GITHUB/Evaluaciones/avanzado.html`, label: '03. Evaluación integradora de Git' };

    const nextItem = curIdx !== -1 && curIdx < HTML_EXERCISES.length - 1
        ? { href: resolveExerciseHref(HTML_EXERCISES[curIdx + 1]), label: HTML_EXERCISES[curIdx + 1].label }
        : { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/EJERCICIOS/1 Helados y Precios/index.html`, label: '01. Helados y Precios' };

    // Helper para construir enlaces del HUD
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
    const makeBtn = (href, text) => {
        const a = document.createElement('a'); // Crea enlace
        a.className = 'ej-hud-btn'; // Aplica estilo
        a.href = encodeURI(href); // URL codificada
        addNavLabel(a, text); // Conserva texto accesible y usa iconos SVG locales. // Texto seguro
        return a; // Retorna enlace
    };

    const hud = document.createElement('div'); // Contenedor HUD inferior
    hud.className = 'ej-hud';

    const titleEl = document.createElement('span'); // Título en cápsula
    titleEl.className = 'ej-hud-title';
    // Usa la marca tecnológica local en lugar del emoji de la cápsula.
    const techMark = document.createElement('img');
    techMark.className = 'course-nav-icon course-tech-mark';
    // Reutiliza la imagen sólida de Flaticon de la pestaña, con respaldo local.
    const tabIconName = [1,2].includes(curIdx) ? 'html5' : 'css3';
    const iconIds = {"git":"4494/4494740","github":"733/733553","html5":"528/528257","css3":"528/528255","js":"10868/10868443","node":"5968/5968322"}; // Marcas sólidas de Flaticon.
    const localIcon = encodeURI(toPortalRoot + 'RESOURCES COURSE/assets/icons/' + tabIconName + '.svg'); // Respaldo local.
    techMark.addEventListener('error', () => { techMark.src = localIcon; }, { once: true }); // Recupera el SVG cuando no hay conexión.
    techMark.src = ['git','html5','css3','js'].includes(tabIconName) ? localIcon : 'https://cdn-icons-png.flaticon.com/512/' + iconIds[tabIconName] + '.png'; // Imagen tecnológica sin marco añadido.
    techMark.alt = '';
    // La pestaña comparte el mismo símbolo que identifica la actividad.
    const tabLink = document.querySelector('link[rel~="icon"]') || Object.assign(document.head.appendChild(document.createElement('link')), { rel: 'icon' });
    tabLink.addEventListener('error', () => { tabLink.type = 'image/svg+xml'; tabLink.href = localIcon; }, { once: true }); // Respaldo de la pestaña.
    tabLink.type = ['git','html5','css3','js'].includes(tabIconName) ? 'image/svg+xml' : 'image/png'; // Formato de la marca de Flaticon.
    tabLink.href = techMark.src; // Evita diferencias entre la pestaña y la barra.
    techMark.setAttribute('aria-hidden', 'true');
    titleEl.append(techMark, document.createTextNode(current ? current.label : document.title));
    hud.appendChild(titleEl);

    hud.appendChild(makeBtn(prevItem.href, `⬅ ${prevItem.label}`));
    const docQuery = current?.doc ? `?doc=${encodeURIComponent(current.doc)}` : '';
    hud.appendChild(makeBtn(`${toHcRoot}Documentacion/index.html${docQuery}`, '📘 Apuntes'));
    hud.appendChild(makeBtn(`${toPortalRoot}index.html?filter=ejercicios`, '🧪 Ejercicios'));
    hud.appendChild(makeBtn(`${toPortalRoot}index.html`, '🏠 Portal'));
    hud.appendChild(makeBtn(nextItem.href, `${nextItem.label} ➡`));

    document.body.appendChild(hud); // Inserta el HUD al final del body
})();
