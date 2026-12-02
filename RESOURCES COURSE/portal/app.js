/**
 * ==========================================================================
 * MOTOR DEL PORTAL PRINCIPAL (RESOURCES COURSE/portal/app.js)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Orquesta el catálogo completo de cursos, el menú lateral retráctil y
 *   escalable, el buscador en tiempo real, los filtros por categoría/área y
 *   la barra de progreso global del portal principal (index.html).
 *
 * Responsabilidades:
 *   1. Mantener el inventario maestro de módulos (`modules`) y la configuración
 *      centralizada del menú lateral (`PORTAL_NAV_ITEMS`).
 *   2. Renderizar tarjetas del catálogo con iconos tecnológicos locales,
 *      etiquetas de nivel y estado de avance leído de `localStorage`.
 *   3. Sincronizar el menú lateral (`280 px` expandido / `76 px` contraído /
 *      cajón móvil), la barra de filtros superior y el parámetro `?filter=...`.
 *   4. Persistir preferencias del usuario (`curso_web_sidebar_collapsed`,
 *      `curso_web_progress`, `curso_web_last_module`) y ámbito en `sessionStorage`.
 *
 * Dependencias y relación con otros archivos:
 *   - HTML: `index.html` (`#portalSidebar`, `#portalContent`, `#searchInput`,
 *     `#globalProgressBar`, `.filter-btn`, `#mobileMenuBtn`).
 *   - CSS: `RESOURCES COURSE/portal/style.css` y `course-layout.css`.
 *   - Iconos locales: `RESOURCES COURSE/assets/icons/*.svg`.
 * ==========================================================================
 */

// Activamos el modo estricto de JavaScript para evitar errores silenciosos y variables globales accidentales.
"use strict";

// Arreglo maestro que contiene todos los módulos, guías interactivas, ejercicios, proyectos y documentación del curso
const modules = [
  {
    cat: "git",
    title: "Ruta del curso Git y GitHub",
    tag: "Índice",
    desc: "Módulos, competencias, ejercicios, laboratorios y evaluación.",
    href: "GIT y GITHUB/index.html",
  },
  {
    cat: "git",
    title: "01. Introducción y Configuración Git",
    tag: "Fundamentos",
    desc: "Control de versiones distribuido, Git vs GitHub, identidad global y llaves SSH Ed25519.",
    href: "GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html",
    progressKey: "GIT y GITHUB/01. Introduccion y Configuracion/index.html",
  },
  {
    cat: "git",
    title: "02. Primer Repositorio y Commits",
    tag: "Fundamentos",
    desc: "git init, Working Tree, Staging Area, git add, commit, status, diff y .gitignore.",
    href: "GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html",
    progressKey: "GIT y GITHUB/02. Primer Repositorio y Commits/index.html",
  },
  {
    cat: "git",
    title: "03. Repositorios Remotos y GitHub",
    tag: "Fundamentos",
    desc: "git remote, origin, clone, push, pull, fetch y creación de README.md.",
    href: "GIT y GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html",
    progressKey: "GIT y GITHUB/03. Repositorios Remotos y GitHub/index.html",
  },
  {
    cat: "git",
    title: "04. Ramas y Merge",
    tag: "Fundamentos",
    desc: "git branch, switch -c, HEAD, Fast-Forward y Merge de 3 vías.",
    href: "GIT y GITHUB/Fundamentos/04-ramas-y-merge/index.html",
    progressKey: "GIT y GITHUB/04. Ramas y Merge/index.html",
  },
  {
    cat: "git",
    title: "05. Resolución de Conflictos",
    tag: "Intermedio",
    desc: "Cómo leer marcadores <<<<<<< ======= >>>>>>>, resolver colisiones y usar merge --abort.",
    href: "GIT y GITHUB/Intermedio/05-resolucion-de-conflictos/index.html",
    progressKey: "GIT y GITHUB/05. Resolucion de Conflictos/index.html",
  },
  {
    cat: "git",
    title: "06. Deshacer Cambios y Stash",
    tag: "Intermedio",
    desc: "git stash, restore, commit --amend, reset (--soft, --mixed, --hard), revert y reflog.",
    href: "GIT y GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html",
    progressKey: "GIT y GITHUB/06. Deshacer Cambios y Stash/index.html",
  },
  {
    cat: "git",
    title: "07. Rebase e Historial Limpio",
    tag: "Intermedio",
    desc: "merge vs rebase, regla de oro de historia pública, rebase interactivo (-i) y cherry-pick.",
    href: "GIT y GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html",
    progressKey: "GIT y GITHUB/07. Rebase e Historial Limpio/index.html",
  },
  {
    cat: "git",
    title: "08. Pull Requests y Colaboración",
    tag: "Intermedio",
    desc: "Forks, upstream, Pull Requests, Code Review, Issues y flujo colaborativo Open Source.",
    href: "GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html",
    progressKey: "GIT y GITHUB/08. Pull Requests y Colaboracion/index.html",
  },
  {
    cat: "git",
    title: "09. Flujos de Trabajo y Versionado",
    tag: "Intermedio",
    desc: "GitHub Flow vs Git Flow, Conventional Commits, git tag y Versionado Semántico (SemVer).",
    href: "GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html",
    progressKey: "GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html",
  },
  {
    cat: "git",
    title: "10. Git avanzado",
    tag: "Avanzado",
    desc: "Diagnostica regresiones e investiga commits con una prueba reproducible.",
    href: "GIT y GITHUB/Avanzado/10-git-avanzado/index.html",
    progressKey: "GIT y GITHUB/10. Git Avanzado/index.html",
  },
  {
    cat: "git",
    title: "11. Seguridad y buenas prácticas",
    tag: "Avanzado",
    desc: "Aplica exclusiones y responde a incidentes con valores ficticios.",
    href: "GIT y GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html",
    progressKey: "GIT y GITHUB/11. Seguridad y Buenas Practicas/index.html",
  },
  {
    cat: "git",
    title: "12. GitHub Actions y CI/CD",
    tag: "Avanzado",
    desc: "Localiza la causa de una validación fallida y reconoce cuándo hacen falta permisos.",
    href: "GIT y GITHUB/Avanzado/12-github-actions-y-ci/index.html",
    progressKey: "GIT y GITHUB/12. GitHub Actions y CI/index.html",
  },
  {
    cat: "git",
    title: "13. Funcionamiento interno de Git",
    tag: "Avanzado",
    desc: "Relaciona referencias, commits, árboles, blobs e índice.",
    href: "GIT y GITHUB/Avanzado/13-funcionamiento-interno/index.html",
    progressKey: "GIT y GITHUB/13. Funcionamiento Interno/index.html",
  },
  {
    cat: "git",
    title: "Documentación Completa Git y GitHub",
    tag: "13 Guías MD",
    desc: "Apuntes completos en Markdown con diagramas Mermaid, cheatsheets y autoevaluaciones.",
    href: "GIT y GITHUB/Documentacion/index.html",
  },
  {
    cat: "ejercicios",
    title: "01. Configuración de Git",
    tag: "Git · Principiante",
    desc: "Diagnosticar configuración efectiva.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html",
  },
  {
    cat: "ejercicios",
    title: "02. Dominio del staging area",
    tag: "Git · Principiante",
    desc: "Seleccionar cambios para un commit.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html",
  },
  {
    cat: "ejercicios",
    title: "03. Simulador Terminal Git",
    tag: "Git",
    desc: "Completa 5 misiones ejecutando git init, add, commit, switch -c y log en terminal.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html",
  },
  {
    cat: "ejercicios",
    title: "04. Archivos ignorados y rastreados",
    tag: "Git · Intermedio",
    desc: "Interpretar exclusión y rastreo.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html",
  },
  {
    cat: "ejercicios",
    title: "05. Fetch, pull y push",
    tag: "Git · Intermedio",
    desc: "Distinguir referencias locales y remotas.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html",
  },
  {
    cat: "ejercicios",
    title: "06. Comparación de versiones",
    tag: "Git · Intermedio",
    desc: "Elegir los extremos de una comparación.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html",
  },
  {
    cat: "ejercicios",
    title: "08. Estrategias de merge",
    tag: "Git · Intermedio",
    desc: "Predecir la topología de la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/07-estrategias-de-merge/index.html",
  },
  {
    cat: "ejercicios",
    title: "09. Ramas divergentes",
    tag: "Git · Intermedio",
    desc: "Interpretar ahead y behind.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/08-ramas-divergentes/index.html",
  },
  {
    cat: "ejercicios",
    title: "10. Resolución de conflictos",
    tag: "Git",
    desc: "Limpia marcadores de conflicto en 3 escenarios reales y verifica git add + commit.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html",
  },
  {
    cat: "ejercicios",
    title: "11. Rechazo de push",
    tag: "Git · Intermedio",
    desc: "Proteger cambios ajenos durante la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/10-rechazo-de-push/index.html",
  },
  {
    cat: "ejercicios",
    title: "12. Recuperación con stash, reset y reflog",
    tag: "Git",
    desc: "Resuelve 4 emergencias reales eligiendo entre stash, restore, reset --soft y revert.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html",
  },
  {
    cat: "ejercicios",
    title: "13. Rebase y preparación de pull requests",
    tag: "Git",
    desc: "Compacta commits con squash/drop, cierra Issues con Closes #35 y valida tu PR.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html",
  },
  {
    cat: "ejercicios",
    title: "14. Conventional Commits y SemVer",
    tag: "Git · Intermedio",
    desc: "Calcular una versión según el contrato.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html",
  },
  {
    cat: "ejercicios",
    title: "16. Investigación con blame y grep",
    tag: "Git · Intermedio",
    desc: "Localizar una línea y leer su contexto.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html",
  },
  {
    cat: "ejercicios",
    title: "17. Cherry-pick y Git bisect",
    tag: "Git",
    desc: "Rescata commits específicos con cherry-pick y localiza bugs en el historial con búsqueda binaria.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html",
  },
  {
    cat: "ejercicios",
    title: "18. Protección de secretos",
    tag: "Git · Avanzado",
    desc: "Responder a una exposición ficticia.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/16-proteccion-de-secretos/index.html",
  },
  {
    cat: "ejercicios",
    title: "19. Diagnóstico de GitHub Actions",
    tag: "Git · Avanzado",
    desc: "Distinguir errores del pipeline.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html",
  },
  {
    cat: "ejercicios",
    title: "20. Objetos internos de Git",
    tag: "Git · Avanzado",
    desc: "Vincular objetos y nombres.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/18-objetos-internos-de-git/index.html",
  },
  {
    cat: "ejercicios",
    title: "21. Diagnóstico de staging, remoto y worktree",
    tag: "Git",
    desc: "Diagnostica el estado del repositorio y reconoce los objetos internos de Git.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html",
  },
  {
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "07. Selección de fragmentos con Git", // Identifica la actividad en el portal y buscador.
    tag: "Git · Fundamentos", // Comunica tecnología y nivel.
    desc: "Prepara cambios selectivos con git add -p.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html", // Destino relativo válido también sin conexión.
  },
  {
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "15. Revisión de cambios y Pull Request", // Identifica la actividad en el portal y buscador.
    tag: "Git · Intermedio", // Comunica tecnología y nivel.
    desc: "Revisa aportes y comprueba el SHA corregido.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Intermedio/21-revision-de-pull-request/index.html", // Destino relativo válido también sin conexión.
  },
  {
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "22. Bisect con revisiones no clasificables", // Identifica la actividad en el portal y buscador.
    tag: "Git · Avanzado", // Comunica tecnología y nivel.
    desc: "Investiga regresiones y reconoce resultados ambiguos.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Avanzado/22-investigacion-de-regresiones-no-clasificables/index.html", // Destino relativo válido también sin conexión.
  },
  {
    cat: "ejercicios", // El filtro de práctica incluye las evaluaciones de cada nivel.
    title: "Evaluación de Fundamentos de Git", // Identifica el alcance del cuestionario antes de abrirlo.
    studyOrder: 7.5, // Cierra Fundamentos entre el reto 07 y el primer ejercicio de Intermedio.
    tag: "Git · Fundamentos", // Asocia la ficha al nivel que acredita el cuestionario.
    desc: "Comprueba configuración, índice, commits e integración de ramas.", // Resume las competencias requeridas en esta evaluación.
    href: "GIT y GITHUB/Evaluaciones/fundamentos.html", // Abre la evaluación y conserva su clave de progreso existente.
  },
  {
    cat: "ejercicios", // Mantiene la evaluación junto a las prácticas del portal.
    title: "Evaluación de Intermedio de Git", // Distingue esta entrada de Fundamentos y Avanzado.
    studyOrder: 15.5, // Cierra Intermedio entre el reto 15 y el primer ejercicio de Avanzado.
    tag: "Git · Intermedio", // El nivel indica el tramo que se acaba de estudiar.
    desc: "Resuelve decisiones de integración, recuperación, colaboración y versionado.", // Explica el alcance de la revisión intermedia.
    href: "GIT y GITHUB/Evaluaciones/intermedio.html", // Enlace relativo que también funciona con la copia local del portal.
  },
  {
    cat: "ejercicios", // Mantiene visible la evaluación tanto en el portal como en su filtro.
    title: "Evaluación integradora de Git", // Conserva el título usado por el buscador.
    studyOrder: 23, // Cierra la ruta Git después del reto 22.
    tag: "Evaluación Git", // La categoría distingue el examen de un ejercicio individual.
    desc: "Diagnostica un incidente de entrega que combina índice, historia, remotos, CI y seguridad.", // Describe el caso que integra el nivel avanzado.
    href: "GIT y GITHUB/Evaluaciones/avanzado.html", // Conserva el destino y la identidad histórica de la evaluación final.
  },
  {
    cat: "proyectos",
    title: "Exhibición de Proyectos Git y GitHub",
    tag: "Proyecto Git",
    desc: "Portafolio práctico de Git: simulador terminal, resolución de conflictos y flujo GitHub.",
    href: "GIT y GITHUB/Proyectos/index.html",
  },
  {
    cat: "proyectos",
    title: "01. Repositorio personal",
    tag: "Proyecto Git",
    desc: "Administra un portafolio local con .gitignore, rama de documentación, merge --ff-only y remoto local.",
    href: "GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html",
  },
  {
    cat: "proyectos",
    title: "02. Inspector de .gitignore y Conventional Commits",
    tag: "Proyecto Git",
    desc: "Prueba reglas .gitignore en vivo y calcula el impacto SemVer de tus Conventional Commits.",
    href: "GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html",
  },
  {
    cat: "proyectos",
    title: "03. Simulador de Git Flow",
    tag: "Proyecto Git",
    desc: "Carriles visuales de main, develop, feature/*, release/* y hotfix/* con tags SemVer.",
    href: "GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html",
  },
  {
    cat: "proyectos",
    title: "04. GitHub Team Collaboration Studio",
    tag: "Proyecto Git",
    desc: "Simula issues, revisión por roles, verificación de CI y protección antes de integrar.",
    href: "GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html",
  },
  {
    cat: "proyectos",
    title: "05. Git Rescue Center",
    tag: "Proyecto Git",
    desc: "Diagnostica y recupera cambios, referencias e integraciones con evidencia inicial y final.",
    href: "GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html",
  },
  {
    cat: "proyectos",
    title: "06. Flujo GitHub Completo",
    tag: "Proyecto Git",
    desc: "Simulador GitHub Flow + SemVer y generador de .gitignore + README.md para tus repos.",
    href: "GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html",
  },
  {
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "07. Auditoría de integración continua", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Reproduce y corrige fallos de validación por commit.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html", // Destino relativo válido también sin conexión.
  },
  {
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "08. Mantenimiento de múltiples versiones", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Conserva ramas de mantenimiento y traslada correcciones selectivas.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html", // Destino relativo válido también sin conexión.
  },
  {
    cat: "git",
    title: "Centro de Laboratorios Git",
    tag: "Laboratorios",
    desc: "Practica Git real con evidencia en repositorios temporales.",
    href: "GIT y GITHUB/Laboratorios/index.html",
  },
];

// Marcas vectoriales del portal. Node.js conserva su imagen remota y una alternativa local.
const TECH_ICONS = {
  git: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/git.svg" alt=""></span>',
  // El portal y el HUD de Git comparten la silueta local; cargarla directamente conserva su tamaño también sin conexión.
  github: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/github.svg" alt=""></span>',
  html: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/html5.svg" alt=""></span>',
  css: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/css3.svg" alt=""></span>',
  js: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/js.svg" alt=""></span>',
  node: '<span class="tech-icon" aria-hidden="true"><img loading="lazy" decoding="async" src="RESOURCES%20COURSE/assets/icons/node.svg" alt=""></span>',
};

// Trazados SVG de los iconos de interfaz (estilo lineal, 24×24). Son locales: funcionan sin conexión.
// Solo contienen el interior del <svg>; el color y el grosor del trazo los define .btn-icon svg en style.css.
const UI_ICON_PATHS = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>', // Cuadrícula: "Todos"
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>', // Flecha: "Abrir recurso"
  arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>', // Flecha arriba: botón "Subir"
  play: '<path d="M7 4.5v15l12-7.5z"/>', // Triángulo de reproducción: "Continuar"
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', // Flecha circular: "Reiniciar"
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>', // Brújula: recursos disponibles
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', // Círculo con check: "Repasar" (completado)
};

/**
 * Devuelve el HTML de un icono de interfaz listo para insertar dentro de un botón o enlace.
 * @param {string} name - Clave de UI_ICON_PATHS.
 * @param {boolean} [filled=false] - Si es true, aplica relleno sólido al SVG (por ejemplo, "play").
 * @returns {string} Marcado HTML del icono decorativo (aria-hidden="true").
 */
function uiIcon(name, filled = false) {
  const cls = filled ? ' class="is-filled"' : ""; // Clase opcional para relleno sólido
  return `<span class="btn-icon" aria-hidden="true"><svg viewBox="0 0 24 24"${cls}>${UI_ICON_PATHS[name]}</svg></span>`; // Inserta el trazado SVG local sin depender de iconos externos
}

/**
 * Devuelve un icono tecnológico local en tamaño compacto de botón.
 * @param {string} file - Nombre del archivo SVG dentro de RESOURCES COURSE/assets/icons.
 * @returns {string} Marcado HTML de la imagen decorativa.
 */
function techBtnIcon(file) {
  return `<span class="btn-icon" aria-hidden="true"><img src="RESOURCES%20COURSE/assets/icons/${file}" alt=""></span>`; // Imagen decorativa local con alt vacío
}

/**
 * Determina qué icono tecnológico corresponde a cada tarjeta del catálogo según su categoría y ruta.
 * @param {object} item - Entrada del arreglo `modules`.
 * @returns {string} HTML del icono o par de iconos correspondiente.
 */
function getCardTechIcon(item) {
  const titleLower = item.title.toLowerCase(); // Título en minúsculas para detectar tecnologías combinadas
  // Si pertenece a Git y GitHub o apunta a GIT y GITHUB/, distinguimos Git vs GitHub vs ambos
  if (item.cat === "git" || item.href.startsWith("GIT y GITHUB/")) {
    if (titleLower.includes("git y github")) return TECH_ICONS.git + TECH_ICONS.github; // Tarjetas mixtas muestran ambos logos
    if (titleLower.includes("github") || titleLower.includes("pull request")) return TECH_ICONS.github; // Temas de colaboración en GitHub
    return TECH_ICONS.git; // Resto de temas locales de Git
  }
  if (item.cat === "node" || item.href.startsWith("NODE/")) return TECH_ICONS.node; // Cursos y proyectos de Node.js
  if (item.cat === "master" || item.cat === "mid" || item.cat === "junior" || item.href.startsWith("JAVASCRIPT/")) return TECH_ICONS.js; // Cualquier nivel o proyecto de JavaScript
  if ((item.cat === "proyectos" && (item.href.startsWith("CSS/") || item.href.startsWith("HTML/"))) || (/html/i.test(item.title) && /css/i.test(item.title))) return TECH_ICONS.html + TECH_ICONS.css; // Proyectos integradores HTML5 + CSS3
  if (item.cat === "html" || item.href.startsWith("HTML/") || /html/i.test(item.title)) return TECH_ICONS.html; // Módulos y ejercicios centrados en marcado HTML5
  if (item.cat === "css" || item.href.startsWith("CSS/") || item.cat === "proyectos") return TECH_ICONS.css; // Módulos centrados en estilos CSS3
  return ""; // Sin icono tecnológico cuando la entrada no coincide con ninguna familia
}

// Tabla de correspondencia entre palabras clave y emoji temático para ejercicios/proyectos
const TOPIC_ICON_RULES = [
  ["cherry", "🍒"], ["bisect", "🍒"], ["container", "📦"], [":has", "📦"],
  ["arrays", "🧩"], ["delegación", "🎯"], ["fetch api", "🌐"],
  ["pricing", "💳"], ["e-commerce", "🛒"], ["carrito", "🛒"], ["quiz", "⏱️"],
  ["helado", "🍦"], ["fiesta", "🎉"], ["asistencia", "📋"], ["calculadora", "🧮"],
  ["celular", "📱"], ["materia", "📚"], ["inscripción", "📚"], ["recuperación", "📚"],
  ["nota", "🎓"], ["promedio", "🎓"], ["tareas", "✅"], ["computador", "💻"],
  ["datos web", "🌐"], ["llave", "🔑"], ["compañeros", "👥"], ["reloj", "⏰"],
  ["idioma", "🌍"], ["drag", "🖱️"], ["texturizador", "🖱️"], ["galería", "🖼️"],
  ["lazy", "🖼️"], ["indexeddb", "🗄️"], ["cookies", "🍪"], ["paint", "🎨"],
  ["finanzas", "💰"], ["películas", "🎬"], ["kanban", "🗂️"], ["accordion", "📂"],
  ["chatbox", "💬"], ["flipper", "🃏"], ["one view", "📄"], ["sidebar", "📑"],
  ["animations", "✨"], ["web page", "🖥️"], ["exhibición", "🧩"], ["proyectos html", "🧩"],
  ["terminal git", "💻"], ["conflicto", "⚔️"], ["stash", "⏪"], ["rescate", "⏪"],
  ["rebase", "🧬"], ["pull request", "🧬"], ["flujo github", "🚀"], ["git flow", "🏗️"],
  [".gitignore", "🛡️"], ["inspector", "🛡️"], ["tarjeta", "🪪"], ["modal", "🪟"],
  ["holy grail", "🏛️"], ["flexbox", "📐"], ["formulario", "📝"],
  ["semántico y accesibilidad", "🧱"], ["box model", "📦"], ["position", "📌"],
  ["variables css", "🎛️"], ["transiciones", "🎬"], ["responsive", "📱"]
];

// Asigna un emoji temático representativo al título de cada ejercicio o proyecto
function getTopicIcon(item) {
  if (item.cat !== "ejercicios" && item.cat !== "proyectos") return ""; // Solo aplica en ejercicios y proyectos
  const t = item.title.toLowerCase(); // Normaliza el título para comparar palabras clave
  const hit = TOPIC_ICON_RULES.find(([kw]) => t.includes(kw)); // Busca coincidencia en la tabla
  return hit ? hit[1] : "⚡"; // Retorna el emoji encontrado o el icono por defecto
}

// Diccionario que asigna un título legible con su icono oficial a cada categoría del portal
const titles = {
  // Encabezado para Git y GitHub
  git: `${TECH_ICONS.git}${TECH_ICONS.github} Git y GitHub Profesional — Control de Versiones`,
  // Encabezado para Node.js con hexágono verde N
  node: `${TECH_ICONS.node} Node.js — Backend y Entorno de Ejecución`,
  // Encabezado para Master Level con icono oficial JS
  master: `${TECH_ICONS.js} JavaScript Master Level — Guías Interactivas`,
  // Encabezado para Ejercicios
  ejercicios: "🧪 Ejercicios y evaluaciones de Git y GitHub",
  // Encabezado para Mid Level con icono oficial JS
  mid: `${TECH_ICONS.js} JavaScript Mid Level`,
  // Encabezado para Junior Level con icono oficial JS
  junior: `${TECH_ICONS.js} JavaScript Junior Level`,
  // Encabezado para HTML con icono oficial HTML5
  html: `${TECH_ICONS.html} HTML5 — Estructura y Semántica`,
  // Encabezado para CSS con icono oficial CSS3
  css: `${TECH_ICONS.css} CSS3 — Diseño, Layout y Animación`,
  // Encabezado para Proyectos Integradores
  proyectos: `${TECH_ICONS.git}${TECH_ICONS.github} Proyectos Integradores — Git y GitHub`,
};

// Contenedor principal donde se inyectan las secciones y tarjetas del catálogo
const portal = document.getElementById("portalContent");
// Campo de texto para búsqueda en tiempo real
const searchInput = document.getElementById("searchInput");
// Botones de filtro superior por categoría
const filterBtns = document.querySelectorAll(".filter-btn");
// Parámetro ?filter= leído de la URL para permitir enlaces directos a un curso
const urlFilter = new URLSearchParams(window.location.search).get("filter");
// Filtro activo inicial: valida contra las categorías admitidas o usa "all" por defecto
let activeFilter = urlFilter && ["all", "git", "ejercicios", "proyectos"].includes(urlFilter) ? urlFilter : "all";
let projectSubFilter = "all"; // Subfiltro interno de la sección Proyectos (all, git, html, css, js, node)

// Si la URL trajo un filtro válido, sincronizamos el botón activo en la barra de herramientas
if (activeFilter !== "all") {
  filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter)); // Resalta el filtro recibido por URL
}

/**
 * Filtra y renderiza dinámicamente las secciones y tarjetas del catálogo en #portalContent.
 * Lee el texto de búsqueda, el filtro activo y el progreso persistido en localStorage.
 */
function render() {
  // Obtenemos el texto buscado sin espacios sobrantes y en minúsculas para comparación insensible a mayúsculas
  const q = searchInput.value.trim().toLowerCase();
  // Limpiamos el contenido previo del portal antes de volver a dibujar
  portal.innerHTML = ""; // Vacía el contenedor antes de insertar el nuevo fragmento

  // Función auxiliar que indica si un proyecto pertenece al filtro de nivel activo (Git, JS, Node o HTML/CSS)
  const projectMatchesFilter = (m, filter) => {
    if (m.cat !== "proyectos") return false; // Solo aplica a proyectos
    if (filter === "git") return m.href.startsWith("GIT y GITHUB/"); // Proyectos de Git y GitHub
    if (filter === "node") return m.href.startsWith("NODE/"); // Proyectos de Node.js
    if (filter === "junior") return m.href.includes("JAVASCRIPT JUNIOR LEVEL"); // Proyectos de JS Junior
    if (filter === "mid") return m.href.includes("JAVASCRIPT MID LEVEL"); // Proyectos de JS Mid
    if (filter === "master") return m.href.includes("JAVASCRIPT MASTER LEVEL") || m.href.startsWith("JAVASCRIPT/Proyectos/"); // Proyectos de JS Master y JS general
    if (filter === "html") return m.href.startsWith("HTML/"); // Proyectos de HTML
    if (filter === "css") return m.href.startsWith("CSS/"); // Proyectos de CSS
    if (filter === "htmlcss") return m.href.startsWith("HTML/") || m.href.startsWith("CSS/"); // Compatibilidad con filtro combinado
    if (filter === "js") return m.href.startsWith("JAVASCRIPT/"); // Proyectos de JavaScript (todos los niveles)
    return false; // Por defecto no coincide
  };

  // Mapa de avance por ruta leído una sola vez desde localStorage antes de recorrer categorías
  let progressMap = {};
  try {
    const stored = JSON.parse(localStorage.getItem("curso_web_progress") || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) progressMap = stored;
  } catch (_) {}
  renderGlobalProgress(progressMap);
  // Fragmento principal para insertar todas las secciones en una sola operación DOM
  const portalFrag = document.createDocumentFragment(); // Crea DocumentFragment para minimizar reflows
  // Guarda el ámbito activo ('git', 'html', 'css', 'js', 'node' o 'all') para respetar filtros al navegar entre proyectos
  let projectScope = "all";
  if (activeFilter === "git" || (activeFilter === "proyectos" && projectSubFilter === "git")) projectScope = "git";
  else if (activeFilter === "html" || (activeFilter === "proyectos" && projectSubFilter === "html")) projectScope = "html";
  else if (activeFilter === "css" || (activeFilter === "proyectos" && projectSubFilter === "css")) projectScope = "css";
  else if (["junior", "mid", "master"].includes(activeFilter) || (activeFilter === "proyectos" && projectSubFilter === "js")) projectScope = "js";
  else if (activeFilter === "node" || (activeFilter === "proyectos" && projectSubFilter === "node")) projectScope = "node";
  try { sessionStorage.setItem("cursoProjectScope", projectScope); } catch (_) {}

  // Orden pedagógico progresivo de las secciones en el portal
  const order = ["git", "html", "css", "junior", "mid", "master", "node", "ejercicios", "proyectos"];
  // Recorremos cada categoría en el orden establecido
  // Relaciona cada categoría existente con su área pedagógica, sin cambiar rutas ni filtros.
  const areaByCategory = {
    git: "herramientas",
    html: "frontend",
    css: "frontend",
    junior: "frontend",
    mid: "frontend",
    master: "frontend",
    node: "backend",
    ejercicios: "practica",
    proyectos: "practica",
  };
  // Los títulos visibles son independientes de las claves internas del catálogo.
  const areaTitles = {
    herramientas: "Herramientas y fundamentos",
    frontend: "Frontend",
    backend: "Backend",
    practica: "Práctica y portafolio",
  };
  // Guarda el último grupo insertado para evitar repetir encabezados contiguos.
  let previousArea = null;
  order.forEach((cat) => {
    // Permitimos mostrar también la sección de proyectos del nivel cuando el usuario filtra por Git, HTML, CSS, JS o Node
    const isLevelProjects = activeFilter !== "all" && cat === "proyectos" && ["git", "html", "css", "junior", "mid", "master", "node"].includes(activeFilter);
    // Git incluye sus ejercicios y evaluaciones entre la teoría y los proyectos; no incorpora prácticas de otros cursos.
    const isGitPractice = activeFilter === "git" && cat === "ejercicios";
    // Si la categoría no corresponde al filtro ni a sus prácticas o proyectos, se omite.
    if (activeFilter !== "all" && activeFilter !== cat && !isLevelProjects && !isGitPractice) return;
    // Filtramos los módulos que pertenecen a esta categoría y coinciden con la búsqueda
    const items = modules.filter(
      (m) =>
        (isGitPractice ? m.cat === "ejercicios" && m.href.startsWith("GIT y GITHUB/") : isLevelProjects ? projectMatchesFilter(m, activeFilter) : (m.cat === cat && (cat !== "proyectos" || projectSubFilter === "all" || projectMatchesFilter(m, projectSubFilter)))) &&
        (m.title.toLowerCase().includes(q) ||
          m.desc.toLowerCase().includes(q) ||
          m.tag.toLowerCase().includes(q) ||
          m.href.toLowerCase().includes(q)),
    );
    // Si ningún módulo coincide en esta categoría, no creamos sección vacía
    if (items.length === 0) return;

    // Deja los exhibidores primero y usa el orden de estudio explícito cuando una ficha mantiene su número histórico.
    if (cat === "ejercicios" || cat === "proyectos") {
      const position = (item) => item.studyOrder ?? (Number.parseInt(item.title, 10) || 0); // Los demás recursos conservan su orden numérico por título.
      items.sort((a, b) => {
        return position(a) - position(b);
      });
    }

    // Contenedor semántico para agrupar el encabezado y la cuadrícula de esta categoría
    const sec = document.createElement("section");
    // Asignamos la clase CSS de sección de curso
    sec.className = "course-section";
    const catDone = items.filter((it) => progressMap[it.progressKey || it.href]?.completed).length; // Cuenta módulos completados en la categoría
    const catDoneTag = catDone > 0 ? ` <span class="tag">${catDone}/${items.length} ✓</span>` : ""; // Insignia de progreso cuando hay avances
    // En el filtro Git, los encabezados describen únicamente los recursos visibles de esta tecnología.
    const sectionTitle = activeFilter === "git" && cat === "ejercicios" ? "Ejercicios y evaluaciones de Git y GitHub"
      : activeFilter === "git" && cat === "proyectos" ? "Proyectos de Git y GitHub"
      : activeFilter === "git" && cat === "git" ? "Documentación y módulos de Git y GitHub" : titles[cat];
    sec.innerHTML = `<h3 class="course-title">${sectionTitle} <span class="tag">${items.length}</span>${catDoneTag}</h3>`; // Título de sección con conteo total y completados

    // Barra de subfiltros exclusiva para la sección de Proyectos (Todos, HTML y CSS, JavaScript, Node.js)
    if (cat === "proyectos" && !isLevelProjects) {
      const subBar = document.createElement("div"); // Agrupa píldoras de subfiltro por tecnología
      subBar.className = "filters proj-subfilters";
      subBar.style.marginBottom = "16px";
      const subOpts = [
        { id: "all", label: "Todos", icon: uiIcon("grid") }, // Cuadrícula para "Todos"
        { id: "git", label: "Git y GitHub", icon: techBtnIcon("git.svg") }, // Marca de Git
      ];
      subOpts.forEach((opt) => {
        const btn = document.createElement("button"); // Botón de subfiltro dentro de Proyectos
        btn.type = "button";
        btn.className = "filter-btn" + (projectSubFilter === opt.id ? " active" : "");
        btn.dataset.accent = opt.id; // Color de acento de la categoría (lo lee style.css)
        btn.innerHTML = opt.icon; // Iconos estáticos definidos arriba (sin datos del usuario)
        const label = document.createElement("span"); // Texto visible del botón
        label.textContent = opt.label; // Actualiza texto plano en el DOM
        btn.appendChild(label); // Coloca el texto después del icono
        btn.addEventListener("click", () => { // Actualiza el subfiltro de Proyectos y vuelve a filtrar
          projectSubFilter = opt.id;
          render();
        });
        subBar.appendChild(btn);
      });
      sec.appendChild(subBar);
    }

    // Barra de subfiltros para las secciones de JavaScript (Todos, Junior, Mid, Master)
    if (["junior", "mid", "master"].includes(cat)) {
      const jsBar = document.createElement("div"); // Agrupa accesos entre niveles de JavaScript
      jsBar.className = "proj-subfilters js-subfilters";
      const jsOpts = [
        { id: "all", label: "Todos", accent: "all", icon: uiIcon("grid") }, // Cuadrícula para "Todos"
        { id: "junior", label: "JS Junior", accent: "js", icon: techBtnIcon("js.svg") }, // Marca de JavaScript
        { id: "mid", label: "JS Mid", accent: "js", icon: techBtnIcon("js.svg") }, // Marca de JavaScript
        { id: "master", label: "JS Master", accent: "js", icon: techBtnIcon("js.svg") }, // Marca de JavaScript
      ];
      jsOpts.forEach((opt) => {
        const btn = document.createElement("button"); // Botón de cambio rápido entre niveles JS
        btn.type = "button";
        btn.className = "filter-btn" + (activeFilter === opt.id ? " active" : "");
        btn.dataset.accent = opt.accent; // Color de acento (lo lee style.css)
        btn.innerHTML = opt.icon; // Icono estático definido arriba
        const label = document.createElement("span"); // Texto visible del botón
        label.textContent = opt.label; // Actualiza texto plano en el DOM
        btn.appendChild(label); // Coloca el texto después del icono
        btn.addEventListener("click", () => { // Sincroniza barra superior, menú lateral y catálogo
          applyPortalFilter(opt.id);
        });
        jsBar.appendChild(btn);
      });
      sec.appendChild(jsBar);
    }

    // Tabla de correspondencia entre etiqueta tecnológica y clase CSS de color
    const TAG_CLASS_RULES = [
      ["Git", "tag-git"],
      ["HTML", "tag-html"],
      ["CSS", "tag-css"],
      ["JS", "tag-js"],
      ["Junior", "tag-js"],
      ["Mid", "tag-js"],
      ["Master", "tag-js"],
      ["Node", "tag-node"],
      ["MD", "tag-doc"],
    ];

    // Devuelve la clase visual de la píldora según la tecnología del recurso
    const getTagClass = (tag) => {
      const match = TAG_CLASS_RULES.find(([key]) => tag.includes(key)); // Busca coincidencia en tabla
      return match ? match[1] : (tag === "Proyecto" ? "tag-doc" : ""); // Clase encontrada o respaldo
    };

    // Helper reutilizable para construir una rejilla de tarjetas a partir de un arreglo de ítems
    const buildGrid = (list) => {
      const grid = document.createElement("div"); // Contenedor en cuadrícula
      grid.className = "grid"; // Clase responsiva del portal
      const gridFrag = document.createDocumentFragment(); // Fragmento para minimizar reflujos del DOM

      list.forEach((item) => {
        const a = document.createElement("a"); // Tarjeta navegable completa
        a.className = "card" + (progressMap[item.progressKey || item.href]?.completed ? " card-done" : ""); // Marca completado si aplica
        a.href = encodeURI(item.href); // Codifica espacios y acentos en la URL
        const tagClass = getTagClass(item.tag); // Clase cromática de la píldora
        // Las categorías pedagógicas y los accesos principales de Git (Índice, módulos, Guías MD y Laboratorios) comparten la misma cápsula tipográfica uniforme.
        const isCourseLevel = ["Fundamentos", "Intermedio", "Avanzado"].includes(item.tag);
        const levelAttr = isCourseLevel
          ? ` data-level="${item.tag.toLowerCase()}"`
          : (item.cat === "git" && item.tag === "Índice" ? ` data-level="fundamentos"` : "");
        const levelClass = (isCourseLevel || item.cat === "git")
          ? ` class="course-level"${levelAttr}`
          : ` class="tag ${tagClass}"`;
        const doneMark = progressMap[item.progressKey || item.href]?.completed ? ' <span title="Completado">✅</span>' : ''; // Indicador de completado
        const techIcon = getCardTechIcon(item).replace(/class="tech-icon"/g, 'class="tech-icon tech-icon-sm"'); // Icono compacto del lenguaje
        const isDone = Boolean(progressMap[item.progressKey || item.href]?.completed); // Indica si el recurso ya se completó
        const cta = isDone ? `${uiIcon("check")} Repasar` : `Abrir recurso ${uiIcon("arrowRight")}`; // Llamada a la acción del pie de tarjeta
        a.innerHTML = `
                <div class="card-top">
                    <span class="card-title">${techIcon} ${item.title}${doneMark}</span>
                    <span${levelClass}>${item.tag}</span>
                </div>
                <p class="card-desc">${item.desc}</p>
                <span class="card-cta" aria-hidden="true">${cta}</span>
            `;
        gridFrag.appendChild(a); // Agrega tarjeta al fragmento
      });

      grid.appendChild(gridFrag); // Monta todas las tarjetas juntas
      return grid; // Retorna rejilla lista
    };

    // Helper compartido para agrupar tarjetas por bloque tecnológico con divisores visuales
    const appendTopicGroups = (targetSec, list, groups) => {
      groups.forEach((grp) => {
        const grpItems = list.filter((it) => it.href.startsWith(grp.prefix)); // Filtra ítems del bloque
        if (grpItems.length === 0) return; // Omite bloques vacíos bajo búsqueda/subfiltro
        const divider = document.createElement("div"); // Separador visual entre tecnologías
        divider.className = "projects-divider";
        const span = document.createElement("span"); // Texto seguro del divisor
        span.textContent = `${grp.label} (${grpItems.length})`;
        divider.appendChild(span);
        targetSec.appendChild(divider); // Inserta divisor
        targetSec.appendChild(buildGrid(grpItems)); // Inserta rejilla del bloque
      });
    };

    // En Proyectos y Ejercicios separamos por tema; en el resto mostramos una rejilla directa
    if (cat === "proyectos") {
      const showcases = items.filter((it) => it.title.startsWith("Exhibición")); // Exhibidores superiores
      const projects = items.filter((it) => !it.title.startsWith("Exhibición")); // Proyectos individuales
      if (showcases.length > 0) sec.appendChild(buildGrid(showcases));

      appendTopicGroups(sec, projects, [
        { label: "🔀 Proyectos Git y GitHub", prefix: "GIT y GITHUB/" },
      ]);
    } else if (cat === "ejercicios") {
      appendTopicGroups(sec, items, [
        { label: "🔀 Ejercicios Git y GitHub", prefix: "GIT y GITHUB/" },
      ]);
    } else {
      sec.appendChild(buildGrid(items)); // Rejilla directa para módulos teóricos
    }
    // Añadimos la sección al fragmento principal
    // Solo se llega aquí cuando la categoría contiene resultados visibles.
    const area = areaByCategory[cat];
    // Cada área recibe un encabezado al aparecer su primera categoría.
    if (area !== previousArea) {
      // Crea un título semántico de segundo nivel, subordinado al h1 del portal.
      const areaHeading = document.createElement("h2");
      // Aplica la presentación común sin modificar los estilos de las tarjetas.
      areaHeading.className = "portal-area-title";
      // Identifica el área para seleccionar su acento visual desde CSS.
      areaHeading.dataset.area = area;
      // Inserta el título como texto, no como código HTML.
      areaHeading.textContent = areaTitles[area];
      // Coloca el encabezado antes de las categorías que agrupa.
      portalFrag.appendChild(areaHeading);
      // Evita repetir el mismo título en las categorías siguientes.
      previousArea = area;
    }
    // Conserva el orden original de las tarjetas y sus claves de progreso.
    portalFrag.appendChild(sec);
  });
  // Si ningún módulo coincide con la búsqueda o filtro, mostramos un estado vacío amigable
  if (portalFrag.children.length === 0) {
    const empty = document.createElement("div"); // Tarjeta de estado vacío
    empty.className = "portal-empty";
    empty.innerHTML = `<p>No se encontraron recursos para tu búsqueda actual.</p><button type="button" class="filter-btn active" data-accent="all" id="btnResetPortalFilters">${uiIcon("reset")}<span>Ver todos los recursos</span></button>`;
    portalFrag.appendChild(empty);
  }
  // Insertamos todas las secciones en el portal en una sola operación DOM
  portal.appendChild(portalFrag); // Inserta fragmento completo en el DOM
  document.getElementById("btnResetPortalFilters")?.addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";
    projectSubFilter = "all";
    filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === "all"));
    render();
  });
}


// Renderiza la barra superior de progreso global y el botón de continuar/reiniciar
function renderGlobalProgress(progressMap) {
  const bar = document.getElementById("globalProgressBar"); // Barra de progreso global
  if (!bar) return; // Sale si no existe la barra en el DOM
  const total = modules.length; // Total de recursos registrados
  const completed = modules.filter((m) => progressMap[m.progressKey || m.href]?.completed).length; // Conteo de recursos completados
  const pct = total ? Math.round((completed / total) * 100) : 0; // Porcentaje redondeado
  let lastMod = null; // Último recurso abierto en sesiones previas
  try {
    const saved = JSON.parse(localStorage.getItem("curso_web_last_module") || "null");
    lastMod = modules.find(module => module.href === saved?.href);
  } catch (_) {}
  const continueHtml = lastMod
    ? `<a class="continue-btn">${uiIcon("play", true)}<span class="continue-label"></span></a>`
    : `<span class="continue-btn is-static">${uiIcon("compass")}<span>${total} recursos disponibles</span></span>`;
  const resetHtml = (completed > 0 || lastMod)
    ? `<button type="button" class="reset-progress-btn" id="resetProgressBtn" title="Reiniciar progreso guardado">${uiIcon("reset")}<span>Reiniciar</span></button>`
    : "";
  bar.innerHTML = `
    <div class="global-progress-info">
      <div class="global-progress-label">Progreso global del curso: ${completed} / ${total} módulos (${pct}%)</div>
      <div class="global-progress-track"><div class="global-progress-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="progress-actions">${continueHtml}${resetHtml}</div>
  `;
  if (lastMod) {
    const link = bar.querySelector("a.continue-btn");
    link.href = encodeURI(lastMod.href);
    link.querySelector(".continue-label").textContent = `Continuar: ${lastMod.title}`; // Texto seguro: el título se inserta como texto plano
  }
  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    if (!confirm("¿Reiniciar tu progreso guardado en este navegador?")) return;
    try {
      localStorage.removeItem("curso_web_progress");
      localStorage.removeItem("curso_web_last_module");
    } catch (_) {}
    render();
  });
}

// Atajos de teclado globales: "/" o Ctrl+K enfocan el buscador; Escape limpia el filtro
document.addEventListener("keydown", (e) => {
  if ((e.key === "/" || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  } else if (e.key === "Escape" && document.activeElement === searchInput && searchInput.value) {
    searchInput.value = "";
    render();
  }
});

// Guarda el último módulo visitado para ofrecer acceso rápido desde "Continuar"
portal.addEventListener("click", (e) => {
  const card = e.target.closest("a.card");
  if (!card) return;
  const titleEl = card.querySelector(".card-title");
  const href = card.getAttribute("href");
  if (href) {
    try {
      localStorage.setItem("curso_web_last_module", JSON.stringify({
        title: (titleEl?.textContent || "Último módulo").trim().slice(0, 48),
        href: decodeURI(href)
      }));
    } catch (_) {}
  }
});

// Configuración centralizada y escalable de la ruta lateral y accesos generales del portal.
// Para incorporar futuros cursos (TypeScript, React, Next.js, Docker, etc.) basta añadir un objeto aquí.
const PORTAL_NAV_ITEMS = [
  { id: "git", group: "courses", step: "Paso 0", title: "Git y GitHub", desc: "Repos, ramas y PRs", icons: ["git.svg", "github.svg"] },
  { id: "ejercicios", group: "general", step: "Práctica", title: "Ejercicios", desc: "Retos reales paso a paso", uiSvg: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7.5 15h9"/></svg>' },
  { id: "proyectos", group: "general", step: "Portafolio", title: "Proyectos", desc: "Componentes y webs reales", uiSvg: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>' },
];

// Referencias a los controles del menú lateral retráctil y su cajón móvil
const portalSidebar = document.getElementById("portalSidebar"); // Contenedor lateral izquierdo
const sidebarToggleBtn = document.getElementById("sidebarToggleBtn"); // Botón para expandir o contraer
const mobileMenuBtn = document.getElementById("mobileMenuBtn"); // Botón móvil para abrir el cajón
const sidebarBackdrop = document.getElementById("sidebarBackdrop"); // Fondo oscuro del cajón móvil
const sidebarCoursesList = document.getElementById("sidebarCoursesList"); // Lista de cursos progresivos
const sidebarGeneralList = document.getElementById("sidebarGeneralList"); // Lista de accesos generales
const SIDEBAR_STORAGE_KEY = "curso_web_sidebar_collapsed"; // Clave persistente de preferencia en localStorage

// Crea un único tooltip flotante accesible para mostrar nombres completos cuando el menú está contraído
const sidebarTooltip = document.createElement("div"); // Elemento flotante reutilizable
sidebarTooltip.className = "sidebar-tooltip"; // Clase de estilo oscuro coherente con el portal
sidebarTooltip.setAttribute("role", "tooltip"); // Rol semántico para tecnologías de asistencia
sidebarTooltip.setAttribute("aria-hidden", "true"); // Oculto por defecto hasta que reciba hover o foco
document.body.appendChild(sidebarTooltip); // Se monta en body para no recortarse con el scroll interno

// Determina si la ventana actual corresponde al diseño de cajón móvil
function isMobileDrawerViewport() {
  return window.innerWidth <= 768; // Coincide exactamente con el punto de quiebre móvil en style.css
}

// Oculta el tooltip flotante del menú lateral
function hideSidebarTooltip() {
  sidebarTooltip.classList.remove("is-visible"); // Retira la visibilidad visual
  sidebarTooltip.setAttribute("aria-hidden", "true"); // Marca como oculto
}

// Posiciona y muestra el tooltip a la derecha de una mini tarjeta cuando el menú está contraído
function showSidebarTooltip(cardBtn) {
  if (isMobileDrawerViewport()) return; // En móvil el cajón abierto ya muestra las tarjetas completas
  if (document.documentElement.dataset.sidebarCollapsed !== "true") return; // Solo aplica en modo contraído
  const stepText = cardBtn.dataset.step || ""; // Etiqueta del paso (Paso 0, Práctica, etc.)
  const titleText = cardBtn.dataset.title || ""; // Nombre completo del curso o sección
  const descText = cardBtn.dataset.desc || ""; // Descripción breve del objetivo
  sidebarTooltip.textContent = ""; // Limpia contenido anterior de forma segura
  const strong = document.createElement("strong"); // Título del tooltip
  strong.textContent = stepText ? `${stepText} — ${titleText}` : titleText; // Combina paso y nombre
  const detail = document.createElement("span"); // Subtítulo descriptivo
  detail.textContent = descText; // Muestra el resumen del curso
  sidebarTooltip.append(strong, detail); // Inserta ambos nodos
  const rect = cardBtn.getBoundingClientRect(); // Obtiene coordenadas reales respecto al viewport
  sidebarTooltip.style.left = `${Math.round(rect.right + 12)}px`; // Coloca el tooltip 12 px a la derecha
  sidebarTooltip.style.top = `${Math.round(rect.top + rect.height / 2)}px`; // Centra verticalmente con la caja
  sidebarTooltip.style.transform = "translateY(-50%)"; // Ajusta el centro exacto
  sidebarTooltip.classList.add("is-visible"); // Activa la opacidad visible
  sidebarTooltip.setAttribute("aria-hidden", "false"); // Expone el tooltip visible
}

// Sincroniza el estado visual y accesible del botón de alternancia (expandido vs contraído)
function syncSidebarToggleUI() {
  if (!sidebarToggleBtn) return; // Evita errores si no existe el control
  if (isMobileDrawerViewport()) {
    const open = Boolean(portalSidebar?.classList.contains("is-mobile-open")); // Estado del cajón móvil
    sidebarToggleBtn.setAttribute("aria-expanded", String(open)); // Refleja estado del cajón
    sidebarToggleBtn.setAttribute("aria-label", "Cerrar menú de cursos"); // Acción clara en móvil
    sidebarToggleBtn.title = "Cerrar menú de cursos"; // Ayuda contextual al pasar el cursor
    return;
  }
  const collapsed = document.documentElement.dataset.sidebarCollapsed === "true"; // Lee estado actual
  const label = collapsed ? "Expandir menú lateral" : "Contraer menú lateral"; // Etiqueta según estado
  sidebarToggleBtn.setAttribute("aria-expanded", String(!collapsed)); // Indica estado accesible real
  sidebarToggleBtn.setAttribute("aria-label", label); // Nombre accesible actualizado
  sidebarToggleBtn.title = label; // Texto informativo al pasar el puntero
}

// Abre o cierra el cajón lateral en dispositivos móviles y gestiona el foco
function setMobileDrawerOpen(open) {
  if (!portalSidebar || !sidebarBackdrop || !mobileMenuBtn) return; // Comprueba nodos requeridos
  portalSidebar.classList.toggle("is-mobile-open", open); // Desliza el cajón hacia adentro o afuera
  sidebarBackdrop.hidden = !open; // Muestra u oculta el fondo oscuro discreto
  mobileMenuBtn.setAttribute("aria-expanded", String(open)); // Actualiza estado accesible del disparador
  syncSidebarToggleUI(); // Sincroniza botón interior
  if (open) {
    hideSidebarTooltip(); // Garantiza que no quede tooltip flotante abierto
    const activeCard = portalSidebar.querySelector(".path-step.is-active") || portalSidebar.querySelector(".path-step"); // Primer destino enfocable
    activeCard?.focus(); // Traslada el foco al menú recién abierto
  } else {
    mobileMenuBtn.focus(); // Devuelve el foco al botón de apertura al cerrar
  }
}

// Construye una tarjeta lateral conservando la estética original (.path-step) y soporte contraído
function createSidebarCard(item) {
  const btn = document.createElement("button"); // Control nativo accesible por teclado
  btn.type = "button"; // Evita envíos accidentales
  btn.className = "path-step" + (item.miniBadge ? " has-mini-badge" : ""); // Mantiene clase y diseño original
  btn.dataset.jump = item.id; // Identificador de filtro compatible con style.css
  btn.dataset.step = item.step; // Almacena paso para el tooltip contraído
  btn.dataset.title = item.title; // Almacena título para el tooltip contraído
  btn.dataset.desc = item.desc; // Almacena descripción para el tooltip contraído
  btn.setAttribute("aria-label", `${item.step}: ${item.title}. ${item.desc}`); // Nombre accesible completo incluso contraído
  btn.setAttribute("aria-pressed", "false"); // Estado de selección sincronizado con el filtro activo

  const stepBadge = document.createElement("span"); // Píldora superior de paso
  stepBadge.className = "step-num"; // Estilo técnico existente
  stepBadge.textContent = item.step; // Texto del paso (Paso 0..5, Práctica, Portafolio)

  const heading = document.createElement("strong"); // Contenedor de iconos y título
  const iconsWrap = document.createElement("span"); // Agrupa iconos SVG locales
  iconsWrap.className = "sidebar-card-icons" + (item.icons && item.icons.length > 1 ? " has-pair" : ""); // Marca pares de iconos
  iconsWrap.setAttribute("aria-hidden", "true"); // Decorativo: aria-label ya describe la tarjeta

  if (item.icons) {
    item.icons.forEach((file) => {
      const iconSpan = document.createElement("span"); // Envoltorio de icono tecnológico
      iconSpan.className = "tech-icon tech-icon-sm"; // Tamaño compacto original
      const img = document.createElement("img"); // Imagen SVG local sin conexión
      img.src = `RESOURCES%20COURSE/assets/icons/${file}`; // Ruta local autorizada
      img.alt = ""; // Decorativo
      iconSpan.appendChild(img); // Inserta imagen
      iconsWrap.appendChild(iconSpan); // Agrega al grupo de iconos
    });
  } else if (item.uiSvg) {
    const svgWrap = document.createElement("span"); // Envoltorio de icono lineal de interfaz
    svgWrap.className = "btn-icon"; // Reutiliza tamaño y trazos del sistema
    svgWrap.innerHTML = item.uiSvg; // SVG estático interno del portal
    iconsWrap.appendChild(svgWrap); // Inserta icono
  }

  heading.appendChild(iconsWrap); // Coloca los iconos al inicio

  if (item.miniBadge) {
    const mini = document.createElement("span"); // Indicador JR / MID / MASTER para estado contraído
    mini.className = "sidebar-mini-badge"; // Visible solo cuando el menú está contraído
    mini.setAttribute("aria-hidden", "true"); // El título completo ya figura en aria-label
    mini.textContent = item.miniBadge; // Etiqueta corta del nivel JS
    heading.appendChild(mini); // Ubica debajo del icono en modo contraído
  }

  const titleSpan = document.createElement("span"); // Texto del nombre del curso
  titleSpan.className = "sidebar-card-title-text"; // Se oculta en modo contraído
  titleSpan.textContent = item.title; // Nombre legible del curso
  heading.appendChild(titleSpan); // Agrega al encabezado

  const descEl = document.createElement("small"); // Descripción corta inferior
  descEl.textContent = item.desc; // Texto descriptivo

  btn.append(stepBadge, heading, descEl); // Ensambla la tarjeta completa
  btn.addEventListener("mouseenter", () => showSidebarTooltip(btn)); // Tooltip al pasar el puntero en modo contraído
  btn.addEventListener("mouseleave", hideSidebarTooltip); // Oculta tooltip al salir
  btn.addEventListener("focus", () => showSidebarTooltip(btn)); // Tooltip accesible al navegar con Tab
  btn.addEventListener("blur", hideSidebarTooltip); // Oculta tooltip al perder el foco
  btn.addEventListener("click", () => {
    applyPortalFilter(item.id, { scrollToPortal: true }); // Reutiliza exactamente la lógica de filtrado existente
    if (isMobileDrawerViewport()) setMobileDrawerOpen(false); // Cierra el cajón tras seleccionar en móvil
  });
  return btn; // Devuelve la tarjeta lista para montar
}

// Renderiza las tarjetas laterales en sus dos zonas (Ruta de aprendizaje y Accesos generales)
function renderSidebarNavigation() {
  if (!sidebarCoursesList || !sidebarGeneralList) return; // Verifica contenedores
  sidebarCoursesList.textContent = ""; // Limpia antes de poblar
  sidebarGeneralList.textContent = ""; // Limpia antes de poblar
  PORTAL_NAV_ITEMS.forEach((item) => {
    const card = createSidebarCard(item); // Construye tarjeta desde la configuración escalable
    if (item.group === "general") sidebarGeneralList.appendChild(card); // Ubica en Accesos generales
    else sidebarCoursesList.appendChild(card); // Ubica en Ruta de aprendizaje
  });
}

// Mantiene sincronizados los botones superiores de filtro y las tarjetas del menú lateral
function syncPortalNavigationState() {
  filterBtns.forEach((b) => b.classList.toggle("active", b.dataset.filter === activeFilter)); // Barra superior de filtros
  document.querySelectorAll(".portal-sidebar .path-step").forEach((stepBtn) => {
    const isActive = stepBtn.dataset.jump === activeFilter; // Coincide con el filtro activo
    stepBtn.classList.toggle("is-active", isActive); // Resalta tarjeta lateral activa
    stepBtn.setAttribute("aria-pressed", String(isActive)); // Comunica estado activo a lectores de pantalla
  });
}

// Aplica un filtro de categoría mediante la lógica existente del portal y sincroniza la navegación
function applyPortalFilter(targetCat, { scrollToPortal = false } = {}) {
  activeFilter = targetCat; // Actualiza categoría activa
  syncPortalNavigationState(); // Sincroniza barra de filtros y menú lateral
  render(); // Ejecuta el renderizado existente del catálogo
  if (scrollToPortal) portal.scrollIntoView({ behavior: "smooth", block: "start" }); // Desplaza suavemente al catálogo
}

// Alterna el estado expandido/contraído en escritorio y tablet o cierra el cajón en móvil
sidebarToggleBtn?.addEventListener("click", () => {
  if (isMobileDrawerViewport()) { // Distingue el cajón móvil del menú fijo de escritorio.
    setMobileDrawerOpen(false); // En móvil el botón interior cierra el cajón
    return; // Evita modificar la preferencia de escritorio al cerrar el cajón móvil.
  }
  const nextCollapsed = document.documentElement.dataset.sidebarCollapsed !== "true"; // Invierte estado actual
  if (nextCollapsed) document.documentElement.dataset.sidebarCollapsed = "true"; // Aplica clase de estado contraído
  else delete document.documentElement.dataset.sidebarCollapsed; // Restaura estado expandido
  try { // Protege la navegación si el navegador restringe el almacenamiento local.
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(nextCollapsed)); // Persiste preferencia para próximas recargas
  } catch (_) {} // Continúa sin persistencia si el almacenamiento no está disponible.
  hideSidebarTooltip(); // Limpia cualquier tooltip previo
  syncSidebarToggleUI(); // Actualiza icono, aria-expanded y etiqueta accesible
});

// Abre el cajón lateral en móvil desde el botón superior
mobileMenuBtn?.addEventListener("click", () => {
  const isOpen = portalSidebar?.classList.contains("is-mobile-open"); // Comprueba estado actual
  setMobileDrawerOpen(!isOpen); // Alterna apertura del cajón móvil
});

// Cierra el cajón móvil al hacer clic fuera del menú (sobre el fondo discreto)
sidebarBackdrop?.addEventListener("click", () => setMobileDrawerOpen(false));

// Cierra el cajón móvil o el tooltip flotante con la tecla Escape
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return; // Solo responde a Escape
  hideSidebarTooltip(); // Oculta tooltip si estaba visible
  if (portalSidebar?.classList.contains("is-mobile-open")) { // Comprueba si el cajón está abierto antes de cerrarlo.
    setMobileDrawerOpen(false); // Cierra el cajón y devuelve foco al botón móvil
  }
});

// Ajusta el estado en tablet/escritorio al redimensionar la ventana sin pisar preferencia manual
window.addEventListener("resize", () => {
  hideSidebarTooltip(); // Evita tooltips desalineados al cambiar tamaño
  if (!isMobileDrawerViewport() && portalSidebar?.classList.contains("is-mobile-open")) { // Detecta el cambio de móvil a una vista con menú fijo.
    portalSidebar.classList.remove("is-mobile-open"); // Limpia estado de cajón al pasar a tablet/escritorio
    if (sidebarBackdrop) sidebarBackdrop.hidden = true; // Oculta fondo móvil
  }
  try { // Protege la navegación si el navegador restringe el almacenamiento local.
    const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY); // Consulta preferencia guardada
    if (saved === null) { // Aplica el valor responsive únicamente si no existe preferencia guardada.
      const isTablet = window.innerWidth <= 1024 && window.innerWidth > 768; // Tablet contraída por defecto
      if (isTablet) document.documentElement.dataset.sidebarCollapsed = "true"; // Activa el menú compacto para liberar espacio en tablet.
      else delete document.documentElement.dataset.sidebarCollapsed; // Recupera el menú expandido fuera del rango de tablet.
    }
  } catch (_) {} // Continúa sin persistencia si el almacenamiento no está disponible.
  syncSidebarToggleUI(); // Actualiza atributos accesibles del botón
});

// Registramos el evento clic en cada botón de filtro para cambiar la categoría activa
filterBtns.forEach((btn) => { // Recorre los controles de filtro existentes.
  btn.addEventListener("click", () => { // Registra la selección de categoría de cada botón.
    applyPortalFilter(btn.dataset.filter); // Sincroniza barra de filtros y menú lateral
  });
});

// Búsqueda en vivo con debounce de 80ms para evitar repintados excesivos al escribir rápido
let searchTimer; // Conserva el identificador del temporizador pendiente de búsqueda.
searchInput.addEventListener("input", () => { // Detecta cambios en el texto de búsqueda.
  clearTimeout(searchTimer); // Cancela el renderizado pendiente cuando llega otra pulsación.
  searchTimer = setTimeout(render, 80); // Programa el filtrado tras 80 ms sin nuevas pulsaciones.
});

// Botón flotante para volver arriba suavemente al explorar el portal largo
const topBtn = document.createElement("button"); // Botón flotante superior
topBtn.type = "button"; // Evita que el botón actúe como control de envío de formularios.
topBtn.className = "portal-top-btn"; // Vincula el botón con sus estilos de posición, apariencia y visibilidad.
topBtn.setAttribute("aria-label", "Volver arriba"); // Proporciona un nombre accesible que describe la acción.
topBtn.innerHTML = `${uiIcon("arrowUp")}<span>Subir</span>`; // Icono decorativo + texto visible
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" })); // Desplaza la ventana hasta el inicio mediante una transición suave.
document.body.appendChild(topBtn); // Inserta el botón creado en el documento para hacerlo disponible.
window.addEventListener("scroll", () => topBtn.classList.toggle("visible", window.scrollY > 420), { passive: true }); // Muestra el botón tras 420 px de desplazamiento; el listener no cancela el scroll.

// Construye el menú lateral, sincroniza filtro inicial (?filter=...) y renderiza el catálogo
renderSidebarNavigation(); // Construye las tarjetas del menú desde la configuración central.
syncSidebarToggleUI(); // Inicializa el icono y los atributos accesibles del control lateral.
syncPortalNavigationState(); // Refleja el filtro inicial en los controles de navegación.
render(); // Presenta el catálogo inicial con el filtro y la búsqueda vigentes.


