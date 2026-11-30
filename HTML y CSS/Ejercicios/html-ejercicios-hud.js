/**
 * ============================================================================
 * HUD FLOTANTE INFERIOR — EJERCICIOS HTML5 Y CSS3
 * Conecta en cadena: Git (04. Rebase y PR) <-> HTML/CSS (05–06) <-> JS (07).
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    // Lista ordenada de los 9 ejercicios de HTML y CSS (01 al 09)
    const HTML_EXERCISES = [
        { path: 'Ejercicios/01. Reto Flexbox y Grid/index.html', label: '01. Flexbox y Grid', doc: 'FLEXBOX.md' },
        { path: 'Ejercicios/02. Formulario Semantico y Validacion/index.html', label: '02. Formulario Semántico', doc: 'FORMULARIOS.md' },
        { path: 'Ejercicios/03. HTML Semantico y Accesibilidad/index.html', label: '03. HTML Semántico', doc: 'HTML.md' },
        { path: 'Ejercicios/04. Box Model y Especificidad CSS/index.html', label: '04. Box Model y Especificidad', doc: 'CSS.md' },
        { path: 'Ejercicios/05. Position y Z-Index/index.html', label: '05. Position y Z-Index', doc: 'CSS.md' },
        { path: 'Ejercicios/06. Variables CSS y Modo Oscuro/index.html', label: '06. Variables CSS', doc: 'FUNCIONES_AVANZADAS.md' },
        { path: 'Ejercicios/07. Transiciones y Keyframes/index.html', label: '07. Transiciones y Keyframes', doc: 'ANIMACIONES.md' },
        { path: 'Ejercicios/08. Responsive Media y Clamp/index.html', label: '08. Responsive y Clamp', doc: 'RESPONSIVE.md' },
        { path: 'Ejercicios/09. Container Queries y Selector Has/index.html', label: '09. Container y :has()', doc: 'RESPONSIVE.md' }
    ];

    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Segmentos de la URL
    const hcIdx = parts.findIndex(p => p === 'HTML y CSS'); // Índice de carpeta raíz HTML y CSS
    const relFromHc = hcIdx !== -1 ? parts.slice(hcIdx + 1).join('/') : ''; // Ruta interna
    const toHcRoot = hcIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - hcIdx)) : '../'; // Subida a HTML y CSS/
    const toPortalRoot = `${toHcRoot}../`; // Subida a la raíz del curso

    const curIdx = HTML_EXERCISES.findIndex(e => e.path.toLowerCase() === relFromHc.toLowerCase()); // Índice actual
    const current = curIdx !== -1 ? HTML_EXERCISES[curIdx] : null; // Ejercicio actual
    // Solo los nueve ejercicios catalogados reciben la interfaz común.
    if (current) {
        // Los ejercicios 02 y 03 se centran en HTML semántico; los restantes en CSS.
        document.body.dataset.tech = [1, 2].includes(curIdx) ? 'html' : 'css';
        // Activa los estilos de presentación sin tocar el contenido de la práctica.
        document.body.classList.add('exercise-ui');
    }

    const prevItem = curIdx > 0
        ? { href: toHcRoot + HTML_EXERCISES[curIdx - 1].path, label: HTML_EXERCISES[curIdx - 1].label }
        : { href: `${toPortalRoot}GIT y GITHUB/Ejercicios/05. Cherry-Pick y Git Bisect/index.html`, label: '05. Cherry-Pick y Bisect' };

    const nextItem = curIdx !== -1 && curIdx < HTML_EXERCISES.length - 1
        ? { href: toHcRoot + HTML_EXERCISES[curIdx + 1].path, label: HTML_EXERCISES[curIdx + 1].label }
        : { href: `${toPortalRoot}JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/EJERCICIOS/1 Helados y Precios/index.html`, label: '01. Helados y Precios' };

    // Helper para construir enlaces del HUD
    const makeBtn = (href, text) => {
        const a = document.createElement('a'); // Crea enlace
        a.className = 'ej-hud-btn'; // Aplica estilo
        a.href = encodeURI(href); // URL codificada
        a.textContent = text; // Texto seguro
        return a; // Retorna enlace
    };

    const hud = document.createElement('div'); // Contenedor HUD inferior
    hud.className = 'ej-hud';

    const titleEl = document.createElement('span'); // Título en cápsula
    titleEl.className = 'ej-hud-title';
    titleEl.textContent = `🎨 ${current ? current.label : document.title}`;
    hud.appendChild(titleEl);

    hud.appendChild(makeBtn(prevItem.href, `⬅ ${prevItem.label}`));
    const docQuery = current?.doc ? `?doc=${encodeURIComponent(current.doc)}` : '';
    hud.appendChild(makeBtn(`${toHcRoot}Documentacion/index.html${docQuery}`, '📘 Apuntes'));
    hud.appendChild(makeBtn(`${toPortalRoot}index.html?filter=ejercicios`, '🧪 Ejercicios'));
    hud.appendChild(makeBtn(`${toPortalRoot}index.html`, '🏠 Portal'));
    hud.appendChild(makeBtn(nextItem.href, `${nextItem.label} ➡`));

    document.body.appendChild(hud); // Inserta el HUD al final del body
})();
