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
        { path: 'Proyectos/Fundamentos/01-repositorio-personal/index.html', label: '01. Repositorio personal', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html', label: '02. Inspector de .gitignore y Conventional Commits', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html', label: '03. Simulador de Git Flow', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Proyectos/Intermedio/04-github-team-collaboration-studio/index.html', label: '04. GitHub Team Collaboration Studio', doc: 'PULL REQUESTS.md' },
        { path: 'Proyectos/Avanzado/05-git-rescue-center/index.html', label: '05. Git Rescue Center', doc: 'DESHACER Y STASH.md' },
        { path: 'Proyectos/Avanzado/06-flujo-github-completo/index.html', label: '06. Flujo GitHub Completo', doc: 'GITHUB ACTIONS Y CI.md' },
    ];

    const GIT_EXERCISES = [
        { path: 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html', label: '01. Configuración de Git', doc: 'INTRODUCCION Y CONFIGURACION.md' },
        { path: 'Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html', label: '02. Dominio del staging area', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html', label: '03. Simulador Terminal Git', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html', label: '04. Archivos ignorados y rastreados', doc: 'PRIMER REPOSITORIO.md' },
        { path: 'Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html', label: '05. Fetch, pull y push', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html', label: '06. Comparación de versiones', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/Intermedio/07-estrategias-de-merge/index.html', label: '07. Estrategias de merge', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/Intermedio/08-ramas-divergentes/index.html', label: '08. Ramas divergentes', doc: 'RAMAS Y MERGE.md' },
        { path: 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html', label: '09. Resolución de conflictos', doc: 'RESOLUCION DE CONFLICTOS.md' },
        { path: 'Ejercicios/Intermedio/10-rechazo-de-push/index.html', label: '10. Rechazo de push', doc: 'REMOTOS Y GITHUB.md' },
        { path: 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html', label: '11. Recuperación con stash, reset y reflog', doc: 'DESHACER Y STASH.md' },
        { path: 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html', label: '12. Rebase y preparación de pull requests', doc: 'REBASE E HISTORIAL.md' },
        { path: 'Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html', label: '13. Conventional Commits y SemVer', doc: 'FLUJOS Y VERSIONADO.md' },
        { path: 'Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html', label: '14. Investigación con blame y grep', doc: 'GIT AVANZADO.md' },
        { path: 'Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html', label: '15. Cherry-pick y Git bisect', doc: 'GIT AVANZADO.md' },
        { path: 'Ejercicios/Avanzado/16-proteccion-de-secretos/index.html', label: '16. Protección de secretos', doc: 'SEGURIDAD Y BUENAS PRACTICAS.md' },
        { path: 'Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html', label: '17. Diagnóstico de GitHub Actions', doc: 'GITHUB ACTIONS Y CI.md' },
        { path: 'Ejercicios/Avanzado/18-objetos-internos-de-git/index.html', label: '18. Objetos internos de Git', doc: 'FUNCIONAMIENTO INTERNO.md' },
        { path: 'Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html', label: '19. Diagnóstico de staging, remoto y worktree', doc: 'FUNCIONAMIENTO INTERNO.md' },
        { path: 'Evaluaciones/avanzado.html', label: 'Evaluación final' },
    ];

    // Detecta la ruta relativa dentro de "GIT y GITHUB/"
    const parts = decodeURIComponent(window.location.pathname).split('/').filter(Boolean); // Segmentos URL
    const gitIdx = parts.findIndex(p => p === 'GIT y GITHUB'); // Índice de carpeta raíz Git
    const relFromGit = gitIdx !== -1 ? parts.slice(gitIdx + 1).join('/') : ''; // Ruta interna
    const toGitRoot = gitIdx !== -1 ? '../'.repeat(Math.max(1, parts.length - 2 - gitIdx)) : '../../'; // Subida a GIT y GITHUB/
    const toPortalRoot = `${toGitRoot}../`; // Subida a la raíz del curso

    const isExercise = /^(ejercicios|evaluaciones)\//i.test(relFromGit); // Distingue ejercicio vs proyecto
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
