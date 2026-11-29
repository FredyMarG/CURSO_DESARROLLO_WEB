/**
 * ============================================================================
 * HUD FLOTANTE INFERIOR DE NAVEGACIÓN — GIT Y GITHUB
 * Inyecta la cápsula inferior derecha uniforme (Anterior / Apuntes /
 * Proyectos o Ejercicios / Portal / Siguiente), conectando con HTML y CSS.
 * ============================================================================
 */
(function () {
    'use strict'; // Activa el modo estricto de JavaScript

    // Listas ordenadas de proyectos y ejercicios de Git y GitHub
    const GIT_PROJECTS = [
        { path: 'Proyectos/03. Inspector de .gitignore y Conventional Commits/index.html', label: '01. Inspector de .gitignore y Conventional Commits', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/02. Simulador de Git Flow/index.html', label: '02. Simulador de Git Flow', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/05. GitHub Team Collaboration Studio/index.html', label: '03. GitHub Team Collaboration Studio', doc: 'PULL REQUESTS.md' },
        { path: 'Proyectos/06. Git Rescue Center/index.html', label: '04. Git Rescue Center', doc: 'DESHACER Y STASH.md' },
        { path: 'Proyectos/Flujo GitHub Completo/index.html', label: '05. Flujo GitHub Completo', doc: 'GITHUB ACTIONS Y CI.md' },
    ];

    const GIT_EXERCISES = [
        { path: 'Ejercicios/07. Configuración de Git/index.html', label: '01. Configuración de Git', doc: 'INTRODUCCION Y CONFIGURACION.md' },
        { path: 'Ejercicios/08. Dominio del Staging Area/index.html', label: '02. Dominio del staging area', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/01. Simulador Terminal Git/index.html', label: '03. Simulador Terminal Git', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/09. Archivos Ignorados y Rastreados/index.html', label: '04. Archivos ignorados y rastreados', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/13. Fetch Pull y Push/index.html', label: '05. Fetch, pull y push', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Ejercicios/19. Comparación de Versiones/index.html', label: '06. Comparación de versiones', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/14. Estrategias de Merge/index.html', label: '07. Estrategias de merge', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/12. Ramas Divergentes/index.html', label: '08. Ramas divergentes', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/02. Resuelve el Conflicto/index.html', label: '09. Resolución de conflictos', doc: 'RESOLUCION DE CONFLICTOS.md' },
        { path: 'Ejercicios/23. Rechazo de Push/index.html', label: '10. Rechazo de push', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Ejercicios/03. Rescate con Stash y Reset/index.html', label: '11. Recuperación con stash, reset y reflog', doc: 'DESHACER Y STASH.md' },
        { path: 'Ejercicios/04. Rebase y Pull Request/index.html', label: '12. Rebase y preparación de pull requests', doc: 'REBASE E HISTORIAL.md' },
        { path: 'Ejercicios/20. Conventional Commits y SemVer/index.html', label: '13. Conventional Commits y SemVer', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Ejercicios/18. Investigación con Blame y Grep/index.html', label: '14. Investigación con blame y grep', doc: 'GIT AVANZADO.md' },
        { path: 'Ejercicios/05. Cherry-Pick y Git Bisect/index.html', label: '15. Cherry-pick y Git bisect', doc: 'GIT AVANZADO.md' },
        { path: 'Ejercicios/21. Protección de Secretos/index.html', label: '16. Protección de secretos', doc: 'SEGURIDAD Y BUENAS PRACTICAS.md' },
        { path: 'Ejercicios/22. Diagnóstico de GitHub Actions/index.html', label: '17. Diagnóstico de GitHub Actions', doc: 'GITHUB ACTIONS Y CI.md' },
        { path: 'Ejercicios/24. Objetos Internos de Git/index.html', label: '18. Objetos internos de Git', doc: 'FUNCIONAMIENTO INTERNO.md' },
        { path: 'Ejercicios/06. Diagnostico e Internos Git/index.html', label: '19. Diagnóstico de staging, remoto y worktree', doc: 'FUNCIONAMIENTO INTERNO.md' },
        { path: 'Ejercicios/evaluacion-final.html', label: 'Evaluación final' },
    ];

    // Detecta la ruta relativa dentro de "GIT y GITHUB/"
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Segmentos URL
    const gitIdx = parts.findIndex(p => p === 'GIT y GITHUB'); // Índice de carpeta raíz Git
    const relFromGit = gitIdx !== -1 ? parts.slice(gitIdx + 1).join('/') : ''; // Ruta interna
    const toGitRoot = gitIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - gitIdx)) : '../../'; // Subida a GIT y GITHUB/
    const toPortalRoot = `${toGitRoot}../`; // Subida a la raíz del curso

    const isExercise = relFromGit.toLowerCase().startsWith('ejercicios/'); // Distingue ejercicio vs proyecto
    const list = isExercise ? GIT_EXERCISES : GIT_PROJECTS; // Catálogo activo
    const curIdx = list.findIndex(item => item.path.toLowerCase() === relFromGit.toLowerCase()); // Posición actual
    const current = curIdx !== -1 ? list[curIdx] : null; // Elemento actual

    let isGitOnly = false; // Respeta filtro si el usuario filtró solo Git
    try { isGitOnly = sessionStorage.getItem('cursoProjectScope') === 'git'; } catch (_) {}

    let prevItem = curIdx > 0 ? list[curIdx - 1] : null; // Elemento anterior
    let nextItem = curIdx !== -1 && curIdx < list.length - 1 ? list[curIdx + 1] : null; // Elemento siguiente

    // Conecta el último proyecto de Git con el primero de HTML y CSS cuando no está filtrado
    if (!isExercise && curIdx === list.length - 1 && !isGitOnly) {
        nextItem = { path: '../HTML y CSS/PROYECTOS/ACCORDION MENU/SUMMARY-DETAILS/index.html', label: 'HTML/CSS: Accordion' };
    }
    // La evaluación cierra la secuencia de Git antes de ofrecer el paso a HTML y CSS.
    if (isExercise && curIdx === list.length - 1) {
        nextItem = { path: '../HTML y CSS/Ejercicios/01. Reto Flexbox y Grid/index.html', label: '01. Flexbox y Grid' };
    }

    // Helper para construir enlaces seguros en el HUD
    const makeBtn = (href, text, titleAttr = '') => {
        const a = document.createElement('a'); // Crea enlace
        a.className = 'ej-hud-btn'; // Aplica estilo de botón HUD
        a.href = href; // Asigna destino
        a.textContent = text; // Texto seguro
        if (titleAttr) a.title = titleAttr; // Tooltip opcional
        return a; // Retorna nodo
    };

    // Construye la cápsula flotante en la esquina inferior derecha
    const hud = document.createElement('div'); // Contenedor HUD
    hud.className = 'ej-hud';

    const titleEl = document.createElement('span'); // Etiqueta con nombre actual
    titleEl.className = 'ej-hud-title';
    titleEl.textContent = `🔀 ${current ? current.label : document.title}`;
    hud.appendChild(titleEl);

    if (prevItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + prevItem.path), `⬅ ${prevItem.label}`, `Anterior: ${prevItem.label}`));
    const docQuery = current?.doc ? `?doc=${encodeURIComponent(current.doc)}` : '';
    hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Documentacion/index.html`) + docQuery, '📘 Apuntes'));
    if (isExercise) {
        hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Ejercicios/index.html`), '🧪 Ejercicios'));
    } else {
        hud.appendChild(makeBtn(encodeURI(`${toGitRoot}Proyectos/index.html`), '🚀 Proyectos'));
    }
    hud.appendChild(makeBtn(encodeURI(`${toPortalRoot}index.html`), '🏠 Portal'));
    if (nextItem) hud.appendChild(makeBtn(encodeURI(toGitRoot + nextItem.path), `${nextItem.label} ➡`, `Siguiente: ${nextItem.label}`));

    document.body.appendChild(hud); // Inserta el HUD al final del body
})();
