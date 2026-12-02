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
  // --- SECCIÓN: GIT Y GITHUB PROFESIONAL (Bloque 0: Control de Versiones) ---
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

  // --- SECCIÓN: HTML Y CSS (Guías Dinámicas, Prácticas y Proyectos) ---
  {
    cat: "css",
    title: "Ruta del curso HTML y CSS",
    tag: "Índice",
    desc: "Módulos, competencias, ejercicios, laboratorios y evaluación.",
    href: "CSS/index.html",
  },
  {
    cat: "html",
    title: "01. Introducción al desarrollo web",
    tag: "Fundamentos",
    desc: "Internet, World Wide Web, cliente-servidor, DNS, URL, HTTP/HTTPS, navegador, renderizado, VS Code y DevTools.",
    href: "HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html",
  },
  // Módulos interactivos conservados durante la transición por etapas
  {
    cat: "html",
    title: "02. HTML Básico",
    tag: "Fundamentos",
    desc: "Estructura base HTML5, títulos, párrafos, enlaces, imágenes, listas, probador de inputs, quiz y laboratorio.",
    href: "HTML/Fundamentos/01. HTML BASICO/index.html",
  },
  {
    cat: "html",
    title: "03. HTML Avanzado",
    tag: "Fundamentos",
    desc: "HTML semántico, formularios avanzados, tablas, multimedia, lazy loading, inspector semántico, quiz y lab.",
    href: "HTML/Intermedio/02. HTML avanzado/index.html",
  },
  {
    cat: "css",
    title: "04. CSS Básico",
    tag: "Fundamentos",
    desc: "Selectores, Box Model, simulador border-box, unidades de medida, colores, tipografía, sombras, quiz y lab.",
    href: "CSS/Fundamentos/03. CSS BASICO/index.html",
  },
  {
    cat: "css",
    title: "05. CSS Avanzado",
    tag: "Intermedio",
    desc: "Cascada, especificidad, simulador position/z-index, pseudoclases, pseudoelementos, BEM, quiz y lab.",
    href: "CSS/Intermedio/04. CSS avanzado/index.html",
  },
  {
    cat: "html",
    title: "06. Formularios y Validación",
    tag: "Intermedio",
    desc: "Etiquetas <form>, <label>, inputs HTML5, validación nativa, :valid/:invalid y FormData.",
    href: "HTML/Intermedio/05. Formularios/index.html",
  },
  {
    cat: "css",
    title: "07. Flexbox",
    tag: "Intermedio",
    desc: "Eje principal y cruzado, simulador Flexbox en vivo, grow/shrink/basis, patrones reales, quiz y lab.",
    href: "CSS/Intermedio/06. Flexbox/index.html",
  },
  {
    cat: "css",
    title: "08. CSS Grid",
    tag: "Intermedio",
    desc: "Unidades fr, repeat(), minmax(), simulador Grid en vivo, áreas, Subgrid, quiz y laboratorio.",
    href: "CSS/Intermedio/07. Grid/index.html",
  },
  {
    cat: "css",
    title: "09. Animaciones CSS",
    tag: "Avanzado",
    desc: "Transiciones vs @keyframes, simulador de curvas cubic-bezier, rendimiento GPU 60 FPS, scroll, quiz y lab.",
    href: "CSS/Avanzado/08. Animaciones/index.html",
  },
  {
    cat: "css",
    title: "10. Funciones CSS Avanzadas",
    tag: "Avanzado",
    desc: "Variables CSS, simulador clamp() y color-mix(), calc(), dvh, clip-path, backdrop-filter, quiz y lab.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/index.html",
  },
  {
    cat: "css",
    title: "11. Responsive Design",
    tag: "Intermedio",
    desc: "Mobile First, simulador de breakpoints, Media Queries, Container Queries, srcset/<picture>, quiz y lab.",
    href: "CSS/Intermedio/10. Responsive Design/index.html",
  },

  // 2. Prácticas por Temática — HTML Básico
  {
    cat: "html",
    title: "12. HTML Básico: Títulos y Párrafos",
    tag: "HTML Básico",
    desc: "Jerarquía de encabezados h1–h6 y formato de párrafos.",
    href: "HTML/Fundamentos/01. HTML BASICO/01. Titulos y Parrafos/Titulos y parrafos.html",
  },
  {
    cat: "html",
    title: "13. HTML Básico: Listas",
    tag: "HTML Básico",
    desc: "Listas ordenadas <ol>, desordenadas <ul> y elementos <li>.",
    href: "HTML/Fundamentos/01. HTML BASICO/02. Listas/listas.html",
  },
  {
    cat: "html",
    title: "14. HTML Básico: Enlaces",
    tag: "HTML Básico",
    desc: "Navegación con etiquetas <a>, rutas relativas y target.",
    href: "HTML/Fundamentos/01. HTML BASICO/03. Enlaces/enlaces.html",
  },
  {
    cat: "html",
    title: "15. HTML Básico: Imágenes",
    tag: "HTML Básico",
    desc: "Inserción de imágenes con <img>, src y texto alternativo alt.",
    href: "HTML/Fundamentos/01. HTML BASICO/04. Imagenes/img.html",
  },
  {
    cat: "html",
    title: "16. HTML Básico: Formularios",
    tag: "HTML Básico",
    desc: "Campos de entrada <input>, botones y envío básico.",
    href: "HTML/Fundamentos/01. HTML BASICO/05. Formularios/formularios.html",
  },

  // 4. Prácticas de HTML Avanzado
  {
    cat: "html",
    title: "17. HTML Avanzado: HTML Semántico",
    tag: "HTML Avanzado",
    desc: "Uso de <header>, <nav>, <main>, <article>, <aside> y <footer>.",
    href: "HTML/Intermedio/02. HTML avanzado/01. HTML Semantico/HTML semantico.html",
  },
  {
    cat: "html",
    title: "18. HTML Avanzado: Accesibilidad (ARIA)",
    tag: "HTML Avanzado",
    desc: "Buenas prácticas de accesibilidad web y atributos ARIA.",
    href: "HTML/Intermedio/02. HTML avanzado/02. Accesibilidad/accesibilidad.html",
  },
  {
    cat: "html",
    title: "19. HTML Avanzado: Tablas",
    tag: "HTML Avanzado",
    desc: "Tablas semánticas con <thead>, <tbody>, <th> y colspan.",
    href: "HTML/Intermedio/02. HTML avanzado/03. Tablas/tablas.html",
  },
  {
    cat: "html",
    title: "20. HTML Avanzado: Audio y Video",
    tag: "HTML Avanzado",
    desc: "Reproducción multimedia nativa con <audio> y <video>.",
    href: "HTML/Intermedio/02. HTML avanzado/04. audio y video/audio y video.html",
  },
  {
    cat: "html",
    title: "21. HTML Avanzado: Lazy Loading",
    tag: "HTML Avanzado",
    desc: "Carga diferida de recursos con loading='lazy'.",
    href: "HTML/Intermedio/02. HTML avanzado/05. Lazy load/lazy.html",
  },
  {
    cat: "html",
    title: "22. HTML Avanzado: Select, Datalist y Option",
    tag: "HTML Avanzado",
    desc: "Listas desplegables y autocompletado nativo en formularios.",
    href: "HTML/Intermedio/02. HTML avanzado/06. Select Datalist y Option/selec,datalist y option.html",
  },
  {
    cat: "html",
    title: "23. HTML Avanzado: Fieldset y Legend",
    tag: "HTML Avanzado",
    desc: "Agrupación semántica de controles de formulario.",
    href: "HTML/Intermedio/02. HTML avanzado/07. Fieldset y Legend/fieldset y legend.html",
  },
  {
    cat: "html",
    title: "24. HTML Avanzado: Textarea y Labels",
    tag: "HTML Avanzado",
    desc: "Áreas de texto multilínea y vinculación accesible con <label>.",
    href: "HTML/Intermedio/02. HTML avanzado/08. Textarea y Labels/text-area y labels.html",
  },
  {
    cat: "html",
    title: "25. HTML Avanzado: Details y Summary",
    tag: "HTML Avanzado",
    desc: "Componentes desplegables nativos sin JavaScript.",
    href: "HTML/Intermedio/02. HTML avanzado/09. Details y Summary/details y summary.html",
  },
  {
    cat: "html",
    title: "26. HTML Avanzado: Enlaces Avanzados",
    tag: "HTML Avanzado",
    desc: "Descargas, anclas internas, tel:, mailto: y seguridad.",
    href: "HTML/Intermedio/02. HTML avanzado/10. Enlaces avanzados/enlaces avanzado.html",
  },
  {
    cat: "html",
    title: "27. HTML Avanzado: Metatags e Iconos",
    tag: "HTML Avanzado",
    desc: "Comentarios, favicons y meta etiquetas SEO/OpenGraph.",
    href: "HTML/Intermedio/02. HTML avanzado/11. Comentarios Metatags Iconos/comentarios-metatags-iconos.html",
  },
  {
    cat: "html",
    title: "28. HTML Avanzado: Emmet",
    tag: "HTML Avanzado",
    desc: "Abreviaturas rápidas para generar estructura HTML.",
    href: "HTML/Intermedio/02. HTML avanzado/12. Emmet/emmet.html",
  },
  {
    cat: "html",
    title: "29. HTML Avanzado: HTML Obsoleto",
    tag: "HTML Avanzado",
    desc: "Etiquetas deprecadas en HTML5 y sus reemplazos modernos.",
    href: "HTML/Intermedio/02. HTML avanzado/13. HTML Obsoleto/HTML obsoleto.html",
  },

  // 5. Prácticas de CSS Básico (integradas en CSS Básico: Guía Interactiva)
  {
    cat: "css",
    title: "30. CSS Básico: Inicio",
    tag: "CSS Básico",
    desc: "Conexión de CSS externo, selectores básicos y reglas.",
    href: "CSS/Fundamentos/03. CSS BASICO/01. Inicio/index.html",
  },
  {
    cat: "css",
    title: "31. CSS Básico: Colores",
    tag: "CSS Básico",
    desc: "HEX, RGB/RGBA, HSL y contraste accesible.",
    href: "CSS/Fundamentos/03. CSS BASICO/02. Colores/index.html",
  },
  {
    cat: "css",
    title: "32. CSS Básico: Medidas",
    tag: "CSS Básico",
    desc: "px vs rem, em, % y unidades del viewport.",
    href: "CSS/Fundamentos/03. CSS BASICO/03. medidas/index.html",
  },
  {
    cat: "css",
    title: "33. CSS Básico: Width y Height",
    tag: "CSS Básico",
    desc: "Dimensiones fluidas con max-width y min-height.",
    href: "CSS/Fundamentos/03. CSS BASICO/04. width y heigth/index.html",
  },
  {
    cat: "css",
    title: "34. CSS Básico: Padding y Margin",
    tag: "CSS Básico",
    desc: "Espaciado interno, externo, shorthand y margin: auto.",
    href: "CSS/Fundamentos/03. CSS BASICO/05. padding y margin/index.html",
  },
  {
    cat: "css",
    title: "35. CSS Básico: Box Sizing",
    tag: "CSS Básico",
    desc: "Modelo de caja y por qué usar border-box.",
    href: "CSS/Fundamentos/03. CSS BASICO/06. Box Sizing/index.html",
  },
  {
    cat: "css",
    title: "36. CSS Básico: Bordes",
    tag: "CSS Básico",
    desc: "Estilos de borde, border-radius y círculos con 50%.",
    href: "CSS/Fundamentos/03. CSS BASICO/07. Bordes/index.html",
  },
  {
    cat: "css",
    title: "37. CSS Básico: Fondos y Gradientes",
    tag: "CSS Básico",
    desc: "linear-gradient, radial-gradient y background-size.",
    href: "CSS/Fundamentos/03. CSS BASICO/08. Fondo y gradiente/index.html",
  },
  {
    cat: "css",
    title: "38. CSS Básico: Propiedades de Texto",
    tag: "CSS Básico",
    desc: "Tipografía, @font-face, line-height y letter-spacing.",
    href: "CSS/Fundamentos/03. CSS BASICO/09. Propiedades de texto/index.html",
  },
  {
    cat: "css",
    title: "39. CSS Básico: Sombras",
    tag: "CSS Básico",
    desc: "box-shadow, inset, text-shadow y drop-shadow.",
    href: "CSS/Fundamentos/03. CSS BASICO/10. sombras/index.html",
  },

  // 6. Prácticas de CSS Avanzado
  {
    cat: "css",
    title: "40. CSS Avanzado: Selectores",
    tag: "CSS Avanzado",
    desc: "Selectores de atributo, combinadores y jerarquía.",
    href: "CSS/Intermedio/04. CSS avanzado/01. selectores/selectores.html",
  },
  {
    cat: "css",
    title: "41. CSS Avanzado: Herencia",
    tag: "CSS Avanzado",
    desc: "Propiedades heredables, inherit, initial y unset.",
    href: "CSS/Intermedio/04. CSS avanzado/02. Herencia/herencia.html",
  },
  {
    cat: "css",
    title: "42. CSS Avanzado: Display",
    tag: "CSS Avanzado",
    desc: "Comportamiento de cajas block, inline, inline-block y none.",
    href: "CSS/Intermedio/04. CSS avanzado/03. Display/display.html",
  },
  {
    cat: "css",
    title: "43. CSS Avanzado: Position Relative",
    tag: "CSS Avanzado",
    desc: "Desplazamiento relativo y contexto de referencia.",
    href: "CSS/Intermedio/04. CSS avanzado/04. Position/position_html/position-relative.html",
  },
  {
    cat: "css",
    title: "44. CSS Avanzado: Position Absolute",
    tag: "CSS Avanzado",
    desc: "Posicionamiento absoluto respecto al ancestro posicionado.",
    href: "CSS/Intermedio/04. CSS avanzado/04. Position/position_html/position-absolute.html",
  },
  {
    cat: "css",
    title: "45. CSS Avanzado: Position Fixed",
    tag: "CSS Avanzado",
    desc: "Elementos fijos respecto a la ventana del navegador.",
    href: "CSS/Intermedio/04. CSS avanzado/04. Position/position_html/position-fixed.html",
  },
  {
    cat: "css",
    title: "46. CSS Avanzado: Position Sticky",
    tag: "CSS Avanzado",
    desc: "Encabezados pegajosos al hacer scroll.",
    href: "CSS/Intermedio/04. CSS avanzado/04. Position/position_html/position-sticky.html",
  },
  {
    cat: "css",
    title: "47. CSS Avanzado: Pseudoclases",
    tag: "CSS Avanzado",
    desc: "Estados :hover, :focus, :nth-child() y :not().",
    href: "CSS/Intermedio/04. CSS avanzado/05. Pseudoclases/pseudoclases.html",
  },
  {
    cat: "css",
    title: "48. CSS Avanzado: Pseudoelementos",
    tag: "CSS Avanzado",
    desc: "Elementos virtuales ::before, ::after y ::first-letter.",
    href: "CSS/Intermedio/04. CSS avanzado/06. Pseudoelementos/pseudoelementos.html",
  },
  {
    cat: "css",
    title: "49. CSS Avanzado: Metodología BEM",
    tag: "CSS Avanzado",
    desc: "Nomenclatura Block__Element--Modifier para CSS escalable.",
    href: "CSS/Intermedio/04. CSS avanzado/07. BEM/bem.html",
  },
  {
    cat: "css",
    title: "50. CSS Avanzado: Object Fit & Position",
    tag: "CSS Avanzado",
    desc: "Recorte y encuadre de imágenes con cover y contain.",
    href: "CSS/Intermedio/04. CSS avanzado/08. Object Fit_Position/fit_position.html",
  },
  {
    cat: "css",
    title: "51. CSS Avanzado: Overflow",
    tag: "CSS Avanzado",
    desc: "Control de desbordamiento con hidden, scroll y auto.",
    href: "CSS/Intermedio/04. CSS avanzado/09. Overflow/overflow.html",
  },
  {
    cat: "css",
    title: "52. CSS Avanzado: Outline",
    tag: "CSS Avanzado",
    desc: "Contornos externos y foco accesible sin mover el layout.",
    href: "CSS/Intermedio/04. CSS avanzado/10. Outline/outline.html",
  },
  {
    cat: "css",
    title: "53. CSS Avanzado: Control de Flujo de Texto",
    tag: "CSS Avanzado",
    desc: "Ajuste de palabras largas, white-space y text-overflow.",
    href: "CSS/Intermedio/04. CSS avanzado/11. Control_flujo_texto/control_texto.html",
  },
  {
    cat: "css",
    title: "54. CSS Avanzado: Transition",
    tag: "CSS Avanzado",
    desc: "Transiciones suaves entre cambios de estado.",
    href: "CSS/Intermedio/04. CSS avanzado/12. Transition/transition.html",
  },
  {
    cat: "css",
    title: "55. CSS Avanzado: Especificidad y Cascada",
    tag: "CSS Avanzado",
    desc: "Pesos (A,B,C), cascada, !important, :where()/:is() y @layer.",
    href: "CSS/Intermedio/04. CSS avanzado/13. Especificidad y Casacada/especificidad.html",
  },

  // 7. Prácticas de Flexbox
  {
    cat: "css",
    title: "56. Flexbox: Flex Direction",
    tag: "Flexbox",
    desc: "Dirección del eje principal: row, row-reverse, column.",
    href: "CSS/Intermedio/06. Flexbox/01. Flex_Direction/direction.html",
  },
  {
    cat: "css",
    title: "57. Flexbox: Alineación",
    tag: "Flexbox",
    desc: "Distribución con justify-content y align-items.",
    href: "CSS/Intermedio/06. Flexbox/02. Alineacion/alineacion.html",
  },
  {
    cat: "css",
    title: "58. Flexbox: Wrap y Flow",
    tag: "Flexbox",
    desc: "Saltos de línea automáticos con flex-wrap y flex-flow.",
    href: "CSS/Intermedio/06. Flexbox/03. Wrap y Flow/wrap_flow.html",
  },
  {
    cat: "css",
    title: "59. Flexbox: Grow, Shrink y Basis",
    tag: "Flexbox",
    desc: "Crecimiento, encogimiento y tamaño base de ítems flex.",
    href: "CSS/Intermedio/06. Flexbox/04. Grow,Shrink y Basis/grow.html",
  },
  {
    cat: "css",
    title: "60. Flexbox: Order",
    tag: "Flexbox",
    desc: "Reordenamiento visual de elementos flex sin tocar HTML.",
    href: "CSS/Intermedio/06. Flexbox/05. Order/order.html",
  },
  {
    cat: "css",
    title: "61. Flexbox: Align Self",
    tag: "Flexbox",
    desc: "Alineación individual de un hijo en el eje transversal.",
    href: "CSS/Intermedio/06. Flexbox/06. Align Self/align.html",
  },
  {
    cat: "css",
    title: "62. Flexbox: Layout Completo",
    tag: "Flexbox",
    desc: "Maquetación práctica de interfaz usando Flexbox.",
    href: "CSS/Intermedio/06. Flexbox/07. Layout/layout.html",
  },

  // 8. Prácticas de CSS Grid
  {
    cat: "css",
    title: "63. Grid: Principios",
    tag: "CSS Grid",
    desc: "Creación de cuadrículas con display: grid, filas y columnas.",
    href: "CSS/Intermedio/07. Grid/01. Principios/grid.html",
  },
  {
    cat: "css",
    title: "64. Grid: Auto y FR",
    tag: "CSS Grid",
    desc: "Reparto proporcional del espacio libre con la unidad fr.",
    href: "CSS/Intermedio/07. Grid/02. Auto y FR/auto.html",
  },
  {
    cat: "css",
    title: "65. Grid: Repeat",
    tag: "CSS Grid",
    desc: "Definición compacta de pistas repetitivas con repeat().",
    href: "CSS/Intermedio/07. Grid/03. Repeat/repeat.html",
  },
  {
    cat: "css",
    title: "66. Grid: Gap",
    tag: "CSS Grid",
    desc: "Separación entre filas y columnas sin márgenes extras.",
    href: "CSS/Intermedio/07. Grid/04. Gap/gap.html",
  },
  {
    cat: "css",
    title: "67. Grid: Row y Column",
    tag: "CSS Grid",
    desc: "Expansión de celdas con grid-column, grid-row y span.",
    href: "CSS/Intermedio/07. Grid/05. Row-Column/row-column.html",
  },
  {
    cat: "css",
    title: "68. Grid: Áreas (Template Areas)",
    tag: "CSS Grid",
    desc: "Maquetación visual nombrando áreas con grid-template-areas.",
    href: "CSS/Intermedio/07. Grid/06. Area/area.html",
  },
  {
    cat: "css",
    title: "69. Grid: Alineación",
    tag: "CSS Grid",
    desc: "Alineación de ítems y pistas con place-items y place-content.",
    href: "CSS/Intermedio/07. Grid/07. Alineacion/alineacion.html",
  },
  {
    cat: "css",
    title: "70. Grid: Explícito e Implícito",
    tag: "CSS Grid",
    desc: "Control de pistas automáticas con grid-auto-rows y flow.",
    href: "CSS/Intermedio/07. Grid/08. Grid Explicito e Implicito/exp-imp.html",
  },
  {
    cat: "css",
    title: "71. Grid: Dense",
    tag: "CSS Grid",
    desc: "Relleno automático de huecos con grid-auto-flow: dense.",
    href: "CSS/Intermedio/07. Grid/09. Dense/dense.html",
  },
  {
    cat: "css",
    title: "72. Grid: Dinámico (Responsive)",
    tag: "CSS Grid",
    desc: "Grillas adaptables con auto-fit, auto-fill y minmax().",
    href: "CSS/Intermedio/07. Grid/10. Dinamico(Responsive)/dinamico.html",
  },
  {
    cat: "css",
    title: "73. Grid: Subgrid",
    tag: "CSS Grid",
    desc: "Alineación de hijos anidados con la cuadrícula del padre.",
    href: "CSS/Intermedio/07. Grid/11. Subgrid/subgrid.html",
  },

  // 9. Prácticas de Animaciones
  {
    cat: "css",
    title: "74. Animaciones: Keyframes Base",
    tag: "Animaciones",
    desc: "Creación de animaciones declarativas con @keyframes.",
    href: "CSS/Avanzado/08. Animaciones/01. Animaciones/animaciones.html",
  },
  {
    cat: "css",
    title: "75. Animaciones: Botones Animados",
    tag: "Animaciones",
    desc: "Microinteracciones y efectos hover en botones.",
    href: "CSS/Avanzado/08. Animaciones/02. Botones Animados/botones.html",
  },
  {
    cat: "css",
    title: "76. Animaciones: Texto Animado",
    tag: "Animaciones",
    desc: "Efectos de entrada, escritura y degradados en texto.",
    href: "CSS/Avanzado/08. Animaciones/03. Texto/texto.html",
  },
  {
    cat: "css",
    title: "77. Animaciones: Transiciones (Repaso)",
    tag: "Animaciones",
    desc: "Repaso práctico de timing-functions y transiciones.",
    href: "CSS/Avanzado/08. Animaciones/04. Transiciones (Repaso)/transiciones.html",
  },
  {
    cat: "css",
    title: "78. Animaciones: Scroll Container",
    tag: "Animaciones",
    desc: "Animaciones vinculadas al progreso de scroll del contenedor.",
    href: "CSS/Avanzado/08. Animaciones/05. Scroll/Scroll Container/scroll.html",
  },
  {
    cat: "css",
    title: "79. Animaciones: Scroll View",
    tag: "Animaciones",
    desc: "Animaciones activadas al entrar en el viewport con view().",
    href: "CSS/Avanzado/08. Animaciones/05. Scroll/View/view.html",
  },

  // 10. Prácticas de Funciones Avanzadas
  {
    cat: "css",
    title: "80. Funciones Avanzadas: Variables CSS",
    tag: "CSS Moderno",
    desc: "Custom properties (--var) y temas dinámicos.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/01. Variables/variables.html",
  },
  {
    cat: "css",
    title: "81. Funciones Avanzadas: Calc()",
    tag: "CSS Moderno",
    desc: "Operaciones matemáticas mezclando unidades en CSS.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/02. Calc/calc.html",
  },
  {
    cat: "css",
    title: "82. Funciones Avanzadas: Min, Max y Clamp",
    tag: "CSS Moderno",
    desc: "Dimensiones y tipografías fluidas con límites seguros.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/03. Max Min Clamp/max-min.html",
  },
  {
    cat: "css",
    title: "83. Funciones Avanzadas: Unidades del Viewport",
    tag: "CSS Moderno",
    desc: "Uso de vw, vh, dvh, svh y lvh en pantallas modernas.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/04. Unidades del Viewport/unidades.html",
  },
  {
    cat: "css",
    title: "84. Funciones Avanzadas: Color Mix",
    tag: "CSS Moderno",
    desc: "Mezcla nativa de colores en CSS con color-mix().",
    href: "CSS/Avanzado/09. Funciones Avanzadas/05. Color MIx/color.html",
  },
  {
    cat: "css",
    title: "85. Funciones Avanzadas: Filter y Backdrop",
    tag: "CSS Moderno",
    desc: "Efectos blur, desenfoque de fondo y glassmorphism.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/06. Filter y Backdrop/filter.html",
  },
  {
    cat: "css",
    title: "86. Funciones Avanzadas: Clip Path",
    tag: "CSS Moderno",
    desc: "Recortes poligonales, círculos y máscaras geométricas.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/07. Clip Path/clip.html",
  },
  {
    cat: "css",
    title: "87. Funciones Avanzadas: Transform",
    tag: "CSS Moderno",
    desc: "Traslación, rotación, escala e inclinación 2D/3D.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/08. Transform/transform.html",
  },
  {
    cat: "css",
    title: "88. Funciones Avanzadas: Initial Letter",
    tag: "CSS Moderno",
    desc: "Letras capitales estilo editorial con initial-letter.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/09. Initial Letter/initial.html",
  },
  {
    cat: "css",
    title: "89. Funciones Avanzadas: Scroll",
    tag: "CSS Moderno",
    desc: "Comportamiento de scroll suave y scroll-snap.",
    href: "CSS/Avanzado/09. Funciones Avanzadas/10. Scroll/scroll.html",
  },

  // 11. Prácticas de Responsive Design
  {
    cat: "css",
    title: "90. Responsive: Mobile Design",
    tag: "Responsive",
    desc: "Principios de diseño enfocado en dispositivos móviles.",
    href: "CSS/Intermedio/10. Responsive Design/01. Mobile Design/mobile.html",
  },
  {
    cat: "css",
    title: "91. Responsive: Media Queries",
    tag: "Responsive",
    desc: "Puntos de quiebre con @media (min-width / max-width).",
    href: "CSS/Intermedio/10. Responsive Design/02. Media Queries/mediaq.html",
  },
  {
    cat: "css",
    title: "92. Responsive: Container Queries",
    tag: "Responsive",
    desc: "Componentes adaptables al tamaño de su contenedor padre.",
    href: "CSS/Intermedio/10. Responsive Design/03. Container Queries/container.html",
  },
  {
    cat: "css",
    title: "93. Responsive: Feature Queries",
    tag: "Responsive",
    desc: "Detección de soporte CSS moderno con @supports.",
    href: "CSS/Intermedio/10. Responsive Design/04. Feature Queries/features.html",
  },
  {
    cat: "css",
    title: "94. Responsive: Bloques Flexibles",
    tag: "Responsive",
    desc: "Contenedores fluidos que se adaptan al ancho disponible.",
    href: "CSS/Intermedio/10. Responsive Design/05. Bloques Flexibles/bloques_flexibles.html",
  },
  {
    cat: "css",
    title: "95. Responsive: Multimedia Flexible",
    tag: "Responsive",
    desc: "Imágenes y videos fluidos sin desbordar la pantalla.",
    href: "CSS/Intermedio/10. Responsive Design/06. Multimedia Flexible/multimedia.html",
  },
  {
    cat: "css",
    title: "96. Responsive: Picture, Source y Media",
    tag: "Responsive",
    desc: "Dirección de arte y formatos WebP con <picture>.",
    href: "CSS/Intermedio/10. Responsive Design/07. Picture,Source,Media/picture.html",
  },
  {
    cat: "css",
    title: "97. Responsive: Srcset y Sizes",
    tag: "Responsive",
    desc: "Entrega de imágenes óptimas según resolución y tamaño.",
    href: "CSS/Intermedio/10. Responsive Design/08. Srcset y Sizes/src-szs.html",
  },
  {
    cat: "css",
    title: "98. Documentación Completa HTML y CSS",
    tag: "9 Guías MD",
    desc: "Lector interactivo de apuntes: HTML, CSS, Flexbox, Grid, Animaciones, Responsive, Funciones y Hosting.",
    href: "CSS/Documentacion/index.html",
  },

// --- SECCIÓN: JS JUNIOR LEVEL ---
  // Práctica de variables (var, let, const)
  {
    cat: "junior",
    title: "01. Variables",
    tag: "Junior Level",
    desc: "Declaración, alcance y tipos de datos básicos.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/01. Variables/index.html",
  },
  // Práctica de operadores aritméticos y lógicos
  {
    cat: "junior",
    title: "02. Operadores",
    tag: "Junior Level",
    desc: "Operadores de asignación, comparación y lógicos.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/02. Operadores/index.html",
  },
  // Práctica de concatenación y template literals
  {
    cat: "junior",
    title: "03. Concatenación",
    tag: "Junior Level",
    desc: "Unión de textos y uso de Template Strings.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/03. Concatenacion/index.html",
  },
  // Práctica de estructuras condicionales if/else
  {
    cat: "junior",
    title: "04. Condicionales",
    tag: "Junior Level",
    desc: "Toma de decisiones con if, else if y else.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/04. Condicionales/index.html",
  },
  // Práctica de arreglos y métodos fundamentales
  {
    cat: "junior",
    title: "05. Arrays y Métodos",
    tag: "Junior Level",
    desc: "Estructuras indexadas y métodos fundamentales.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/05. Arrays/index.html",
  },
  // Práctica de bucles while y do...while
  {
    cat: "junior",
    title: "06. Bucles (while / do-while)",
    tag: "Junior Level",
    desc: "Repetición controlada de instrucciones.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/06. Bucles/index.html",
  },
  // Práctica de bucle for, for...in y for...of
  {
    cat: "junior",
    title: "07. Bucle For",
    tag: "Junior Level",
    desc: "Iteración clásica y recorridos sobre colecciones.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/07. For/index.html",
  },
  // Práctica de funciones declaradas y expresadas
  {
    cat: "junior",
    title: "08. Funciones",
    tag: "Junior Level",
    desc: "Parámetros, retorno de valores y reutilización.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/08. Funciones/index.html",
  },
  // Práctica de Programación Orientada a Objetos en JS
  {
    cat: "junior",
    title: "09. POO (Programación Orientada a Objetos)",
    tag: "Junior Level",
    desc: "Clases, constructores, herencia y encapsulación.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/09. POO/index.html",
  },
  // Práctica de métodos de cadenas de texto
  {
    cat: "junior",
    title: "10. Cadenas (Métodos)",
    tag: "Junior Level",
    desc: "Transformación, búsqueda y corte de strings.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/10. Cadenas(Metodos)/index.html",
  },
  // Práctica de funciones matemáticas con el objeto Math
  {
    cat: "junior",
    title: "11. Objeto Math",
    tag: "Junior Level",
    desc: "Redondeos, raíces, aleatorios y constantes.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/11. Math/index.html",
  },
  // Práctica de depuración en consola
  {
    cat: "junior",
    title: "12. Console.log y Depuración",
    tag: "Junior Level",
    desc: "Métodos de consola para inspeccionar variables y tablas.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/12. Console.log/index.html",
  },
  // Práctica de manipulación del árbol DOM
  {
    cat: "junior",
    title: "13. DOM (Document Object Model)",
    tag: "Junior Level",
    desc: "Selección, creación y manipulación de nodos HTML.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Fundamentos/13. Dom/index.html",
  },
  // Acceso directo a la carpeta de las 14 guías Markdown de Junior Level
  {
    cat: "junior",
    title: "Documentación Completa Junior Level",
    tag: "14 Guías MD",
    desc: "Variables, Operadores, Cadenas, Math, Condicionales.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Documentacion/index.html",
  },

  // --- SECCIÓN: JS MID LEVEL ---
  {
    cat: "mid",
    title: "01. Objeto Window",
    tag: "Mid Level",
    desc: "Explora el objeto global del navegador: abrir/cerrar ventanas, alertas, dimensiones y propiedades globales.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/01. Window/index.html",
  },
  {
    cat: "mid",
    title: "02. Objetos Barprop",
    tag: "Mid Level",
    desc: "Inspecciona la visibilidad de barras del navegador (locationbar, menubar, scrollbars, toolbar).",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/02. Objetos Barprop/index.html",
  },
  {
    cat: "mid",
    title: "03. Objeto Location",
    tag: "Mid Level",
    desc: "Lee y manipula la URL actual del navegador mediante window.location (href, pathname, search, reload).",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/03. Location/index.html",
  },
  {
    cat: "mid",
    title: "04. Screen y Scroll",
    tag: "Mid Level",
    desc: "Consulta dimensiones físicas del monitor (window.screen) y controla el desplazamiento (scrollTo, scrollY).",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/04. Screen y Scroll/index.html",
  },
  {
    cat: "mid",
    title: "05. Resize y Move",
    tag: "Mid Level",
    desc: "Controla eventos de redimensionamiento (resize) y métodos de tamaño/posición de ventana.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/05. Resize y Move/index.html",
  },
  {
    cat: "mid",
    title: "06. Eventos del DOM",
    tag: "Mid Level",
    desc: "Domina addEventListener(), propagación (Bubbling/Capturing), eventos de mouse, teclado e interfaz.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/index.html",
  },
  {
    cat: "mid",
    title: "07. Eventos: Handlers",
    tag: "Mid Level",
    desc: "Registro y remoción de escuchadores de eventos.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/Handlers/index.html",
  },
  {
    cat: "mid",
    title: "08. Eventos: Event Flow",
    tag: "Mid Level",
    desc: "Propagación de eventos (Bubbling y Capturing).",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/Event Flow/index.html",
  },
  {
    cat: "mid",
    title: "09. Eventos de Mouse",
    tag: "Mid Level",
    desc: "Interacciones de clic, doble clic y movimiento.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/Eventos de Mouse/index.html",
  },
  {
    cat: "mid",
    title: "10. Eventos de Teclado",
    tag: "Mid Level",
    desc: "Captura de teclas con keydown, keyup y keypress.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/Eventos de Teclado/index.html",
  },
  {
    cat: "mid",
    title: "11. Eventos de Interfaz",
    tag: "Mid Level",
    desc: "Eventos load, resize, scroll y select.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/06. Eventos/Eventos de Interfaz/index.html",
  },
  {
    cat: "mid",
    title: "12. Switch",
    tag: "Mid Level",
    desc: "Evaluación múltiple de casos con switch y break.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/07. Switch/index.html",
  },
  {
    cat: "mid",
    title: "13. Try-Catch y Excepciones",
    tag: "Mid Level",
    desc: "Manejo robusto de errores en tiempo de ejecución.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/08. Try-Catch/index.html",
  },
  {
    cat: "mid",
    title: "14. Temporizadores",
    tag: "Mid Level",
    desc: "Control del tiempo con setTimeout, setInterval y clear.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/09. Temporizadores/index.html",
  },
  {
    cat: "mid",
    title: "15. Callbacks",
    tag: "Mid Level",
    desc: "Funciones de retorno y flujo asíncrono base.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/10. Callbacks/index.html",
  },
  {
    cat: "mid",
    title: "16. Promesas",
    tag: "Mid Level",
    desc: "Estados pending, fulfilled, rejected y encadenamiento.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/11. Promesas/index.html",
  },
  {
    cat: "mid",
    title: "17. Async y Await",
    tag: "Mid Level",
    desc: "Asincronía moderna legible con try/catch.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/12. Async y Await/index.html",
  },
  {
    cat: "mid",
    title: "18. Datos Estructurados (JSON)",
    tag: "Mid Level",
    desc: "Serialización y parseo de objetos JSON.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/13. Datos Estructurados (JSON)/index.html",
  },
  {
    cat: "mid",
    title: "19. Expresiones Regulares (RegExp)",
    tag: "14 Slides",
    desc: "Patrones RegExp, flags g/i/m/u, anclas ^/$, clases \\d/\\w/\\s, grupos nombrados y test()/match()/replace().",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/14. Expresiones Regulares/index.html",
  },
  {
    cat: "mid",
    title: "20. Peticiones HTTP",
    tag: "Mid Level",
    desc: "Métodos, cabeceras y códigos de estado HTTP.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/15. Peticiones HTTP/index.html",
  },
  {
    cat: "mid",
    title: "21. AJAX (XMLHttpRequest)",
    tag: "Mid Level",
    desc: "Realiza peticiones asíncronas sin recargar la página mediante XMLHttpRequest y maneja respuestas del servidor.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/16. Ajax/index.html",
  },
  {
    cat: "mid",
    title: "22. AJAX (Editor)",
    tag: "Mid Level",
    desc: "Peticiones asíncronas clásicas con XMLHttpRequest.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/16. Ajax/Ajax Editor/index.html",
  },
  {
    cat: "mid",
    title: "23. AJAX (Htdocs)",
    tag: "Mid Level",
    desc: "Práctica de AJAX en entorno de servidor local.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/16. Ajax/Ajax Htdocs/index.html",
  },
  {
    cat: "mid",
    title: "24. Fetch API",
    tag: "Mid Level",
    desc: "Peticiones HTTP modernas en JavaScript.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/17. Fetch/index.html",
  },
  {
    cat: "mid",
    title: "25. Librería Axios",
    tag: "Mid Level",
    desc: "Realiza peticiones HTTP simplificadas con transformación automática a JSON e interceptores usando Axios.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/18. Libreria Axios/index.html",
  },
  {
    cat: "mid",
    title: "26. Librería Axios (Editor)",
    tag: "Mid Level",
    desc: "Cliente HTTP basado en Promesas con Axios.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/18. Libreria Axios/Axios Editor/index.html",
  },
  {
    cat: "mid",
    title: "27. Axios vs Fetch (Htdocs)",
    tag: "Mid Level",
    desc: "Comparativa práctica entre Axios y Fetch.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html",
  },
  {
    cat: "mid",
    title: "28. Código Obsoleto",
    tag: "Mid Level",
    desc: "Patrones heredados y sus equivalentes actuales.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/19. Codigo Obsoleto/index.html",
  },
  {
    cat: "mid",
    title: "29. Pestañas de DevTools",
    tag: "Mid Level",
    desc: "Domina Elements, Console, Sources, Network, Performance (Timeline) y Application para depurar como un profesional.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/20. Pestañas DevTools/index.html",
  },
  {
    cat: "mid",
    title: "30. DevTools: Pestaña Application",
    tag: "Mid Level",
    desc: "Inspección de almacenamiento y caché en DevTools.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Intermedio/20. Pestañas DevTools/Application/index.html",
  },
  {
    cat: "mid",
    title: "Documentación Completa Mid Level",
    tag: "26 Guías MD",
    desc: "Eventos, Axios, Window, DevTools, HTTP y más.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Documentacion/index.html",
  },

  // --- SECCIÓN: JS MASTER LEVEL (19 Guías Interactivas de 11-12 diapositivas + Documentación) ---
  {
    cat: "master",
    title: "01. Modo Estricto",
    tag: "11 Slides",
    desc: "'use strict', ES Modules, seguridad y optimización.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/01. Modo Estricto/index.html",
  },
  {
    cat: "master",
    title: "02. Operador Ternario",
    tag: "11 Slides",
    desc: "Expresiones condicionales, ?? Nullish Coalescing y legibilidad.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/02. Operador Ternario/index.html",
  },
  {
    cat: "master",
    title: "03. Funciones Flecha",
    tag: "12 Slides",
    desc: "Sintaxis, ámbito léxico de this, closures y recursividad.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/03. Funciones Flecha/index.html",
  },
  {
    cat: "master",
    title: "04. Prototipos",
    tag: "11 Slides",
    desc: "Prototype Chain, herencia prototípica y equivalencia con class.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/04. Prototipos/index.html",
  },
  {
    cat: "master",
    title: "05. Memoization",
    tag: "12 Slides",
    desc: "Caché de funciones puras, Closures, Map/WeakMap y optimización O(n).",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/05. Memoization/index.html",
  },
  {
    cat: "master",
    title: "06. Objeto Date",
    tag: "11 Slides",
    desc: "Fechas, horas y formateo moderno con Intl.DateTimeFormat.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/06. Objeto Date/index.html",
  },
  {
    cat: "master",
    title: "07. Objeto Screen (window.screen)",
    tag: "11 Slides",
    desc: "Resolución total, availWidth/availHeight, colorDepth, orientation y Lab.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/07. Objeto Screen/index.html",
  },
  {
    cat: "master",
    title: "08. Objeto Navigator",
    tag: "12 Slides",
    desc: "Interfaces BOM, red, hardware, storage y Clipboard API.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/08. Navigator/index.html",
  },
  {
    cat: "master",
    title: "09. window.matchMedia()",
    tag: "12 Slides",
    desc: "Media Queries reactivas en JS y laboratorio de breakpoints.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/09. Matchmedia/index.html",
  },
  {
    cat: "master",
    title: "10. Visibility Change",
    tag: "12 Slides",
    desc: "Page Visibility API, ahorro de CPU/red y reproductor inteligente.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/10. Visibility Change/index.html",
  },
  {
    cat: "master",
    title: "11. History API",
    tag: "11 Slides",
    desc: "pushState, replaceState, popstate y scrollRestoration.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/11. Historial/index.html",
  },
  {
    cat: "master",
    title: "12. Geolocalización",
    tag: "11 Slides",
    desc: "getCurrentPosition(), watchPosition() y manejo de errores.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/12. Geolocalization/index.html",
  },
  {
    cat: "master",
    title: "13. Drag & Drop",
    tag: "11 Slides",
    desc: "Eventos de arrastre, dataTransfer y archivos del escritorio.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/13. Drag & Drop/index.html",
  },
  {
    cat: "master",
    title: "14. FileReader API",
    tag: "11 Slides",
    desc: "Lectura de texto, DataURL, ArrayBuffer y barras de carga.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/14. File Reader/index.html",
  },
  {
    cat: "master",
    title: "15. Canvas (HTML5 Canvas 2D)",
    tag: "11 Slides",
    desc: "Contexto 2D, fillRect/strokeRect, beginPath, arc, requestAnimationFrame y Lab.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/15. Canvas/index.html",
  },
  {
    cat: "master",
    title: "16. Local Storage",
    tag: "11 Slides",
    desc: "Almacenamiento persistente, JSON y sincronización multi-pestaña.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/16. Local Storage/index.html",
  },
  {
    cat: "master",
    title: "17. Cookies (document.cookie)",
    tag: "11 Slides",
    desc: "Creación, lectura, modificación, eliminación, encodeURIComponent, SameSite y Lab.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/17. Cookies/index.html",
  },
  {
    cat: "master",
    title: "18. IndexedDB",
    tag: "12 Slides",
    desc: "Base NoSQL en el navegador, transacciones, índices y cursores.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/18. IndexedDB/index.html",
  },
  {
    cat: "master",
    title: "19. Intersection Observer",
    tag: "12 Slides",
    desc: "Lazy loading, scroll infinito y laboratorio interactivo real.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/19. Intersection Observer/index.html",
  },
  {
    cat: "master",
    title: "20. APIs y Fetch",
    tag: "11 Slides",
    desc: "Consumo RESTful, fetch(), AbortController y Promise.all.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/20. Apis/index.html",
  },
  {
    cat: "master",
    title: "21. Cache API (caches)",
    tag: "12 Slides",
    desc: "CacheStorage, put/match/delete, estrategias PWA y soporte offline.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/21. Cache/index.html",
  },
  {
    cat: "master",
    title: "22. Notifications API",
    tag: "12 Slides",
    desc: "Permisos, alertas nativas del SO y Service Workers.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/22. Notifications/index.html",
  },
  {
    cat: "master",
    title: "23. Web Workers",
    tag: "12 Slides",
    desc: "Hilos en segundo plano, postMessage, Transferables y Blobs.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/23. Web Workers/index.html",
  },
  {
    cat: "master",
    title: "24. Service Workers",
    tag: "12 Slides",
    desc: "Ciclo de vida, fetch offline, Cache API y postMessage().",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Avanzado/24. Service Workers/index.html",
  },
  {
    cat: "master",
    title: "Documentación Completa Master Level",
    tag: "24 Guías MD",
    desc: "Todas las guías teóricas, ejercicios y cheatsheets de Master Level (incluyendo Cookies y Objeto Screen).",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Documentacion/index.html",
  },

  // --- SECCIÓN: NODE.JS (Backend, Entorno de Ejecución y APIs) ---
  {
    cat: "node", // Categoría Node.js
    title: "01. Introducción a Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "Qué es Node.js, Frontend vs Backend, diferencias con el navegador, usos reales y primer script CLI.", // Descripción breve
    href: "NODE/01. Introduccion/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "02. Fundamentos de Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "Ciclo Cliente-Servidor HTTP, npm, package.json, process.argv, node:http y API de bienvenida.", // Descripción breve
    href: "NODE/02. Fundamentos/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "03. Instalación y Entorno de Node.js", // Título visible en la tarjeta
    tag: "13 Slides", // Etiqueta de cantidad de diapositivas
    desc: "LTS vs Current, .msi vs winget, nvm-windows, PATH, PowerShell, node --watch y --env-file=.env.", // Descripción breve
    href: "NODE/03. Instalacion/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "04. REPL de Node.js", // Título visible en la tarjeta
    tag: "13 Slides", // Etiqueta de cantidad de diapositivas
    desc: "Ciclo Read-Eval-Print-Loop, comandos .help/.save/.load/.editor, await directo y prototipo catálogo.", // Descripción breve
    href: "NODE/04. REPL/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "05. JavaScript Moderno para Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "ES6+: const/let y TDZ, arrow functions, map/filter/reduce, destructuring, ?. y ??, Set/Map y async/await.", // Descripción breve
    href: "NODE/05. JavaScriptModerno/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "06. Módulos en Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "CommonJS (require/module.exports), ESM (import/export), resolución de rutas y separación por capas.", // Descripción breve
    href: "NODE/06. Modulos/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "07. NPM y Gestión de Paquetes", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "package.json, SemVer (^ vs ~), dependencies vs devDependencies, package-lock.json, npm ci, npx y audit.", // Descripción breve
    href: "NODE/07. NPM/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "08. JSON en Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "Características (RFC 8259), los 6 tipos válidos, JSON.parse/reviver, stringify/replacer/toJSON y NDJSON.", // Descripción breve
    href: "NODE/08. JSON/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "09. Arquitectura Interna y Asincronía", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "V8, Event Loop, Microtasks vs Macrotasks, callbacks, Promesas, async/await y fetch() con timeout.", // Descripción breve
    href: "NODE/09. Asincronia/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "10. Módulos Nativos y Archivos", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "APIs nativas: node:fs/promises, node:path, node:os, node:console, node:timers/promises y seguridad.", // Descripción breve
    href: "NODE/10. ArchivosNativos/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "11. Control del Proceso (node:process)", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "process.env y .env nativo, process.argv + util.parseArgs(), stdin/stdout/stderr, exitCode y SIGINT/SIGTERM.", // Descripción breve
    href: "NODE/11. Process/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "12. Eventos y Streams en Node.js", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "EventEmitter (on, once, off, 'error'), Readable/Writable/Transform por chunks, backpressure y pipeline().", // Descripción breve
    href: "NODE/12. EventosStreams/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "13. Criptografía y Seguridad", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "node:crypto: randomUUID, randomBytes, SHA-256, HMAC, scrypt con sal, AES-256-GCM y timingSafeEqual().", // Descripción breve
    href: "NODE/13. CryptoSeguridad/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "14. Servidores HTTP y APIs REST", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "node:http, new URL() + URLSearchParams, lectura de body JSON por chunks, códigos HTTP, CORS y fetch().", // Descripción breve
    href: "NODE/14. HttpApi/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node", // Categoría Node.js
    title: "15. Testing Nativo (node:test)", // Título visible en la tarjeta
    tag: "14 Slides", // Etiqueta de cantidad de diapositivas
    desc: "node:test, node:assert/strict (equal, deepEqual, throws, rejects), describe/it, mkdtemp() y t.mock.fn().", // Descripción breve
    href: "NODE/15. Testing/index.html", // Ruta relativa al módulo interactivo
  },
  {
    cat: "node",
    title: "16. Autenticación, Sesiones y JWT",
    tag: "11 Slides",
    desc: "scrypt + sal, cookies HttpOnly vs JWT, middleware de autorización y códigos 401/403.",
    href: "NODE/16. AutenticacionJWT/index.html",
  },
  {
    cat: "node",
    title: "17. Despliegue, .env y Producción",
    tag: "11 Slides",
    desc: "PORT dinámico, 0.0.0.0, /health, Graceful Shutdown (SIGTERM), Docker y checklist de producción.",
    href: "NODE/17. DespliegueProduccion/index.html",
  },
  // Acceso directo a la documentación técnica de Node.js
  {
    cat: "node", // Categoría Node.js
    title: "Documentación Completa Node.js", // Título visible en la tarjeta
    tag: "17 Guías MD", // Etiqueta de guías Markdown
    desc: "Guías teóricas de los 15 módulos de Node.js, ejercicios y cheatsheets.", // Descripción breve
    href: "NODE/Documentacion/index.html", // Ruta relativa al lector de documentación
  },

// --- SECCIÓN: EJERCICIOS PRÁCTICOS (PROGRESIÓN: GIT → JUNIOR → MID LEVEL) ---
  // 01–19: Ejercicios Git y GitHub en orden de aprendizaje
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
  // Actividad del piloto: la ruta canónica enlaza la práctica y conserva su propia clave de progreso.
  {
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "07. Selección de fragmentos con Git", // Identifica la actividad en el portal y buscador.
    tag: "Git · Fundamentos", // Comunica tecnología y nivel.
    desc: "Prepara cambios selectivos con git add -p.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html", // Destino relativo válido también sin conexión.
  },
  // Actividad del piloto: la ruta canónica enlaza la práctica y conserva su propia clave de progreso.
  {
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "15. Revisión de cambios y Pull Request", // Identifica la actividad en el portal y buscador.
    tag: "Git · Intermedio", // Comunica tecnología y nivel.
    desc: "Revisa aportes y comprueba el SHA corregido.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Intermedio/21-revision-de-pull-request/index.html", // Destino relativo válido también sin conexión.
  },
  // Actividad del piloto: la ruta canónica enlaza la práctica y conserva su propia clave de progreso.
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
  // 01–08: Ejercicios HTML y CSS
  {
    cat: "ejercicios",
    title: "01. Reto Flexbox y CSS Grid",
    tag: "CSS",
    desc: "Completa retos interactivos de maquetación con Flexbox y CSS Grid viendo el resultado en vivo.",
    href: "CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html",
  },
  {
    cat: "ejercicios",
    title: "02. Formulario Semántico y Validación",
    tag: "HTML",
    desc: "Practica <label>, required, minlength, pattern y pseudoclases :user-valid / :user-invalid.",
    href: "HTML/Ejercicios/Intermedio/02. Formulario Semantico y Validacion/index.html",
  },
  {
    cat: "ejercicios",
    title: "03. HTML Semántico y Accesibilidad",
    tag: "HTML",
    desc: "Refactoriza <div> genéricos a <header>, <nav>, <main>, <article>, <footer> y alt accesibles.",
    href: "HTML/Ejercicios/Fundamentos/03. HTML Semantico y Accesibilidad/index.html",
  },
  {
    cat: "ejercicios",
    title: "04. Box Model y Especificidad CSS",
    tag: "CSS",
    desc: "Simula content-box vs border-box y compara la especificidad de selectores y :where().",
    href: "CSS/Ejercicios/Fundamentos/04. Box Model y Especificidad CSS/index.html",
  },
  {
    cat: "ejercicios",
    title: "05. Position y Z-Index",
    tag: "CSS",
    desc: "Controla anclajes relative/absolute y el orden de apilamiento entre capas z-index.",
    href: "CSS/Ejercicios/Intermedio/05. Position y Z-Index/index.html",
  },
  {
    cat: "ejercicios",
    title: "06. Variables CSS y Modo Oscuro",
    tag: "CSS",
    desc: "Cambia temas claro/oscuro con [data-theme] y actualiza Custom Properties en tiempo real.",
    href: "CSS/Ejercicios/Avanzado/06. Variables CSS y Modo Oscuro/index.html",
  },
  {
    cat: "ejercicios",
    title: "07. Transiciones y Keyframes",
    tag: "CSS",
    desc: "Prueba curvas linear, ease-in-out y cubic-bezier animando transform a 60 FPS.",
    href: "CSS/Ejercicios/Avanzado/07. Transiciones y Keyframes/index.html",
  },
  {
    cat: "ejercicios",
    title: "08. Responsive Media y Clamp",
    tag: "CSS",
    desc: "Simula anchos móvil/tablet/escritorio viendo adaptarse columnas y tipografía clamp().",
    href: "CSS/Ejercicios/Intermedio/08. Responsive Media y Clamp/index.html",
  },
  {
    cat: "ejercicios",
    title: "09. Container Queries y Selector :has()",
    tag: "CSS",
    desc: "Adapta tarjetas al ancho de su contenedor con @container y estiliza al padre con :has().",
    href: "CSS/Ejercicios/Avanzado/09. Container Queries y Selector Has/index.html",
  },
  // 01–15: Ejercicios JavaScript (Junior y Mid Level)
  {
    cat: "ejercicios",
    title: "01. Helados y Precios",
    tag: "Junior",
    desc: "Condicionales y selección de productos según dinero disponible.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/1 Helados y Precios/index.html",
  },
  {
    cat: "ejercicios",
    title: "02. Fiesta y Entrada",
    tag: "Junior",
    desc: "Control de edad y horario con funciones y condicionales.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/2 Fiesta y Entrada/index.html",
  },
  {
    cat: "ejercicios",
    title: "03. Control de Asistencia",
    tag: "Junior",
    desc: "Registro de asistencia con bucles y arreglos.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/3 Asistencia/index.html",
  },
  {
    cat: "ejercicios",
    title: "04. Calculadora Básica",
    tag: "Junior",
    desc: "Operaciones aritméticas básicas mediante funciones.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/4 Calculadora Básica/index.html",
  },
  {
    cat: "ejercicios",
    title: "05. Celular Nuevo (POO)",
    tag: "Junior",
    desc: "Modelado de dispositivos con clases y métodos.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/5 Celular Nuevo/index.html",
  },
  {
    cat: "ejercicios",
    title: "06. Apps Celular Nuevo",
    tag: "Junior",
    desc: "Simulación de descarga e instalación de aplicaciones.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/6 Apps Celular Nuevo/index.html",
  },
  {
    cat: "ejercicios",
    title: "07. Calculadora Avanzada",
    tag: "Junior",
    desc: "Potencias y raíces usando el objeto Math.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/7 Calculadora Avanzada/index.html",
  },
  {
    cat: "ejercicios",
    title: "08. Materias y Profesores",
    tag: "Junior",
    desc: "Búsqueda y filtrado sobre arreglos de datos.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/8 Materias y Profesores/index.html",
  },
  {
    cat: "ejercicios",
    title: "09. Inscripción de Materias",
    tag: "Junior",
    desc: "Validación de cupos e inscripción dinámica.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/9 Inscripción de Materias/index.html",
  },
  {
    cat: "ejercicios",
    title: "10. Nota Final Consola",
    tag: "Junior",
    desc: "Cálculo de resultados y estilos en console.log.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/10 Nota Final Consola/index.html",
  },
  {
    cat: "ejercicios",
    title: "11. Ordenar Tareas",
    tag: "Junior",
    desc: "Planificación y agrupación de actividades diarias.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/11 Ordenar Tareas/index.html",
  },
  // Ejercicios Mid Level
  {
    cat: "ejercicios",
    title: "12. Comprar Computador",
    tag: "Mid",
    desc: "Práctica de objetos, condiciones y presupuesto en pantalla.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/1 Comprar Computador/index.html",
  },
  {
    cat: "ejercicios",
    title: "13. Mostrar Datos Web",
    tag: "Mid",
    desc: "Renderizado dinámico de información en el DOM.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/2 Mostrar Datos Web/index.html",
  },
  {
    cat: "ejercicios",
    title: "14. Materia Pendiente",
    tag: "Mid",
    desc: "Validación de formularios y gestión de materias.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/3 Materia Pendiente/index.html",
  },
  {
    cat: "ejercicios",
    title: "15. Promedio de Notas",
    tag: "Mid",
    desc: "Cálculo y validación de promedios con manejo de errores.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/5 Promedio de Notas Corrección/index.html",
  },
  {
    cat: "ejercicios",
    title: "16. Métodos de Arrays e Inmutabilidad",
    tag: "Mid",
    desc: "Transforma y totaliza colecciones con .map(), .filter(), .reduce() y desestructuración sin mutar.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/6 Metodos de Arrays e Inmutabilidad/index.html",
  },
  {
    cat: "ejercicios",
    title: "17. Delegación de Eventos y closest()",
    tag: "Mid",
    desc: "Controla listas dinámicas con un único addEventListener padre y e.target.closest().",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/7 Delegacion de Eventos y Closest/index.html",
  },
  {
    cat: "ejercicios",
    title: "18. Fetch API y Estados de UI",
    tag: "Mid",
    desc: "Controla estados cargando, éxito, vacío, error y cancelación limpia con AbortController.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/8 Fetch y Estados de UI/index.html",
  },

  // --- SECCIÓN: PROYECTOS INTEGRADORES (PROGRESIÓN: GIT → HTML/CSS → JS → NODE.JS) ---
  // Exhibiciones por bloque
  {
    cat: "proyectos",
    title: "Exhibición de Proyectos Git y GitHub",
    tag: "Proyecto Git",
    desc: "Portafolio práctico de Git: simulador terminal, resolución de conflictos y flujo GitHub.",
    href: "GIT y GITHUB/Proyectos/index.html",
  },
  {
    cat: "proyectos",
    title: "Exhibición de Proyectos CSS",
    tag: "Proyecto CSS",
    desc: "Exhibición visual de los 12 proyectos prácticos de HTML5 y CSS3.",
    href: "CSS/Proyectos/index.html",
  },
  {
    cat: "proyectos",
    title: "Exhibición de Proyectos JS",
    tag: "Proyecto JS",
    desc: "Exhibición visual de las 18 aplicaciones y proyectos prácticos de JavaScript.",
    href: "JAVASCRIPT/Proyectos/index.html",
  },
  {
    cat: "proyectos",
    title: "Exhibición de Proyectos Node.js",
    tag: "Proyecto Node",
    desc: "Exhibición del proyecto integrador de Node.js nativo: API HTTP, persistencia JSON, NDJSON y testing.",
    href: "NODE/Proyectos/index.html",
  },
  // 01–05: Proyectos Git y GitHub en orden de aprendizaje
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
  // Actividad del piloto: la ruta canónica enlaza la práctica y conserva su propia clave de progreso.
  {
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "07. Auditoría de integración continua", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Reproduce y corrige fallos de validación por commit.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html", // Destino relativo válido también sin conexión.
  },
  // Actividad del piloto: la ruta canónica enlaza la práctica y conserva su propia clave de progreso.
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
  // 01–11: Proyectos HTML y CSS
  {
    cat: "proyectos",
    title: "01. Accordion (Summary)",
    tag: "Proyecto HTML",
    desc: "Acordeón semántico nativo usando <details> y <summary>.",
    href: "CSS/Proyectos/ACCORDION MENU/SUMMARY-DETAILS/index.html",
  },
  {
    cat: "proyectos",
    title: "02. Accordion Menu (Divs)",
    tag: "Proyecto CSS",
    desc: "Acordeón interactivo construido con contenedores div.",
    href: "CSS/Proyectos/ACCORDION MENU/DIVS/index.html",
  },
  {
    cat: "proyectos",
    title: "03. Chatbox",
    tag: "Proyecto CSS",
    desc: "Interfaz de mensajería moderna con Flexbox y burbujas.",
    href: "CSS/Proyectos/CHATBOX/index.html",
  },
  {
    cat: "proyectos",
    title: "04. Flipper Card 3D",
    tag: "Proyecto CSS",
    desc: "Efecto de rotación 3D con perspectiva CSS.",
    href: "CSS/Proyectos/FLIPPER CARD/index.html",
  },
  {
    cat: "proyectos",
    title: "05. Tarjeta de Presentación",
    tag: "Proyecto CSS",
    desc: "Maquetación de tarjeta de perfil con Box Model, sombras, border-radius: 50% y variantes de color.",
    href: "CSS/Fundamentos/03. CSS BASICO/11. Ejercicios/Tarjeta de presentacion/index.html",
  },
  {
    cat: "proyectos",
    title: "06. One View Page",
    tag: "Proyecto CSS",
    desc: "Maquetación de pantalla completa con diseño limpio.",
    href: "CSS/Proyectos/ONE VIEW PAGE/index.html",
  },
  {
    cat: "proyectos",
    title: "07. Sidebar Menu",
    tag: "Proyecto CSS",
    desc: "Barra de navegación lateral adaptable con transiciones.",
    href: "CSS/Proyectos/SIDEBAR MENU/index.html",
  },
  {
    cat: "proyectos",
    title: "08. Web Page",
    tag: "Proyecto CSS",
    desc: "Sitio web completo estructurado con Grid y Flexbox.",
    href: "CSS/Proyectos/WEB PAGE/index.html",
  },
  {
    cat: "proyectos",
    title: "09. Web Page Animations",
    tag: "Proyecto CSS",
    desc: "Transiciones y @keyframes aplicados a una landing page.",
    href: "CSS/Proyectos/WEB PAGE ANIMATIONS/index.html",
  },
        {
          title: "13. Design System Studio",
          desc: "Tokens CSS centralizados, botones, inputs con validación nativa, alertas y tabla adaptable.",
          href: "CSS/Proyectos/DESIGN SYSTEM STUDIO/index.html",
          tag: "HTML & CSS"
        },
        {
          title: "14. Admin Dashboard",
          desc: "Panel administrativo con CSS Grid, barra lateral, tarjetas KPI y tabla sin overflow.",
          href: "CSS/Proyectos/ADMIN DASHBOARD/index.html",
          tag: "HTML & CSS"
        },
        {
          title: "15. Magazine Editorial",
          desc: "Portada editorial semántica con tipografía fluida clamp() y rejilla adaptable.",
          href: "CSS/Proyectos/MAGAZINE EDITORIAL/index.html",
          tag: "HTML & CSS"
        },
  {
    cat: "proyectos",
    title: "10. Ventana Modal (<dialog> + BEM)",
    tag: "Proyecto HTML",
    desc: "Construcción de una ventana modal accesible con <dialog>, position y metodología BEM.",
    href: "CSS/Intermedio/04. CSS avanzado/14. Ejercicios/Ventana Modal/modal.html",
  },
  {
    cat: "proyectos",
    title: "11. Holy Grail Layout",
    tag: "Proyecto CSS",
    desc: "Estructura clásica de cabecera, 3 columnas fluidas y pie de página con CSS Grid.",
    href: "CSS/Intermedio/10. Responsive Design/09. Holi Grail/holigrail.html",
  },
  {
    cat: "proyectos",
    title: "12. Pricing Cards (CSS Puro)",
    tag: "Proyecto CSS",
    desc: "Tabla comparativa de planes en CSS Grid con switch Mensual/Anual interactivo usando :has() y :checked.",
    href: "CSS/Proyectos/PRICING CARDS/index.html",
  },
  // 01–16: Proyectos JavaScript
  {
    cat: "ejercicios",
    title: "La Llave Correcta",
    tag: "Junior",
    desc: "Creación dinámica de tarjetas seleccionables en el DOM.",
    href: "JAVASCRIPT/JAVASCRIPT JUNIOR LEVEL/Ejercicios/12 La LLave Correcta/index.html",
  },
  // Proyectos Mid Level
  {
    cat: "ejercicios",
    title: "Recuperación por Docente",
    tag: "Mid",
    desc: "Asignación y control de estado académico.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/4 Recuperacion de Materia por Docente/index.html",
  },
  {
    cat: "ejercicios",
    title: "Notas de Cofla",
    tag: "Mid",
    desc: "Promesas y asincronía simulando obtención de calificaciones.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/6 Notas de Cofla/index.html",
  },
  {
    cat: "ejercicios",
    title: "Compañeros de Cofla",
    tag: "Mid",
    desc: "Consumo asíncrono de datos con Fetch/Axios.",
    href: "JAVASCRIPT/JAVASCRIPT MID LEVEL/Ejercicios/7 Compañeros de Cofla Htdocs/index.html",
  },
  // Proyectos Master Level
  {
    cat: "ejercicios",
    title: "Reloj Digital (Date)",
    tag: "Master",
    desc: "Reloj digital en tiempo real con setInterval.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Reloj/index.html",
  },
  {
    cat: "ejercicios",
    title: "Idioma con LocalStorage",
    tag: "Master",
    desc: "Selector bilingüe persistente con modal animado.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Local Storage/index.html",
  },
  {
    cat: "ejercicios",
    title: "Drag & Drop File Reader",
    tag: "Master",
    desc: "Carga de archivos con barra de progreso animada.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Drag & Drop File Reader/index.html",
  },
  {
    cat: "ejercicios",
    title: "Texturizador Drag & Drop",
    tag: "Master",
    desc: "Aplicación de texturas por arrastre con dataTransfer.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Texturizador/index.html",
  },
  {
    cat: "ejercicios",
    title: "Galería Dinámica",
    tag: "Master",
    desc: "Bento Grid interactivo con FileReader y Lightbox.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Galeria Dinamica/index.html",
  },
  {
    cat: "ejercicios",
    title: "Lazy Load con IntersectionObserver",
    tag: "Master",
    desc: "Carga progresiva de 45 publicaciones con animación al scroll.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Intersection Objects Lazyload/index.html",
  },
  {
    cat: "ejercicios",
    title: "CRUD con IndexedDB",
    tag: "Master",
    desc: "Gestor persistente de nombres en IndexedDB.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/IndexedDB/index.html",
  },
  {
    cat: "ejercicios",
    title: "Uso de Cookies (Consentimiento)",
    tag: "Master",
    desc: "Modal interactivo de aceptación de cookies con expiración UTC y estado neón.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Uso de Cookies/index.html",
  },
  { // Ejercicio interactivo de pizarra 2D con HTML5 Canvas API
    cat: "ejercicios",
    title: "Web Paint (Canvas 2D)",
    tag: "Master",
    desc: "Pizarra interactiva con pincel, borrador, grosor, Deshacer (Ctrl+Z) y descarga PNG.",
    href: "JAVASCRIPT/JAVASCRIPT MASTER LEVEL/Ejercicios/Web Paint/index.html",
  },
  { // Proyecto práctico de gestor de finanzas personales con Canvas y localStorage
    cat: "proyectos",
    title: "14. Finanzas APP",
    tag: "Proyecto JS",
    desc: "Control de ingresos y gastos con separador de miles en vivo, localStorage y gráfico Canvas.",
    href: "JAVASCRIPT/Proyectos/Finanzas APP/index.html",
  },
  { // Proyecto práctico de buscador de películas en vivo con OMDb API, Debounce y <dialog>
    cat: "proyectos",
    title: "15. Buscador de Películas",
    tag: "Proyecto JS",
    desc: "Buscador CineSearch con Debounce, fetch a OMDb API y modal nativo HTML5.",
    href: "JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html",
  },
  { // Proyecto práctico de tablero Kanban con Drag & Drop nativo y localStorage
    cat: "proyectos",
    title: "16. Tablero Kanban",
    tag: "Proyecto JS",
    desc: "Organizador de tareas en 3 columnas con Drag & Drop nativo y persistencia localStorage.",
    href: "JAVASCRIPT/Proyectos/Tablero Kanban/index.html",
  },
        {
          title: "17. Student Manager (JS Junior)",
          desc: "Gestión de estudiantes, promedios sin mutación, rangos válidos y pruebas unitarias.",
          href: "JAVASCRIPT/Proyectos/Student Manager/index.html",
          tag: "JavaScript"
        },
        {
          title: "18. Inventory Manager (JS Junior)",
          desc: "Control de inventario con bloqueo de stock negativo, SKUs únicos y pruebas.",
          href: "JAVASCRIPT/Proyectos/Inventory Manager/index.html",
          tag: "JavaScript"
        },
        {
          title: "19. Object-Oriented RPG (JS Junior)",
          desc: "Combate por turnos con clases POO, encapsulamiento de vida e invariantes.",
          href: "JAVASCRIPT/Proyectos/Object-Oriented RPG/index.html",
          tag: "JavaScript"
        },
        {
          title: "20. Appointment Scheduler (JS Mid)",
          desc: "Planificador de citas con detección automática de solapamientos horarios.",
          href: "JAVASCRIPT/Proyectos/Appointment Scheduler/index.html",
          tag: "JavaScript"
        },
        {
          title: "21. GitHub Profile Explorer (JS Mid)",
          desc: "Búsqueda de perfiles y repositorios con AbortController, caché y fixture offline.",
          href: "JAVASCRIPT/Proyectos/GitHub Profile Explorer/index.html",
          tag: "JavaScript"
        },
        {
          title: "22. Algorithm Visualizer (JS Mid)",
          desc: "Visualización paso a paso de Bubble Sort sobre dataset determinista.",
          href: "JAVASCRIPT/Proyectos/Algorithm Visualizer/index.html",
          tag: "JavaScript"
        },
        {
          title: "23. Notes Workspace (JS Master)",
          desc: "Espacio de notas offline con IndexedDB, búsqueda, favoritas y exportación JSON.",
          href: "JAVASCRIPT/Proyectos/Notes Workspace/index.html",
          tag: "JavaScript"
        },
        {
          title: "24. Data Analytics Studio (JS Master)",
          desc: "Parser CSV con comillas, estadísticas en vivo y gráfico en Canvas 2D.",
          href: "JAVASCRIPT/Proyectos/Data Analytics Studio/index.html",
          tag: "JavaScript"
        },
        {
          title: "25. Spreadsheet Lite (JS Master)",
          desc: "Hoja de cálculo sin eval() con SUM(), referencias y detección de #CICLO!.",
          href: "JAVASCRIPT/Proyectos/Spreadsheet Lite/index.html",
          tag: "JavaScript"
        },
        {
          title: "26. Offline Productivity PWA (JS Master)",
          desc: "Tareas, Pomodoro y Service Worker con alcance aislado (./).",
          href: "JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html",
          tag: "JavaScript"
        },
        {
          title: "27. Calculator Pro (JS Junior)",
          desc: "Calculadora modular sin eval() con historial de sesión y teclado.",
          href: "JAVASCRIPT/Proyectos/Calculator Pro/index.html",
          tag: "JavaScript"
        },
  { // Proyecto práctico de tienda con carrito persistente en localStorage
    cat: "proyectos",
    title: "17. Mini E-Commerce (Carrito)",
    tag: "Proyecto JS",
    desc: "Catálogo filtrable con búsqueda en vivo, carrito persistente en localStorage y totales con Intl.NumberFormat.",
    href: "JAVASCRIPT/Proyectos/Mini Ecommerce/index.html",
  },
  { // Proyecto práctico de evaluación cronometrada con temporizador y ranking
    cat: "proyectos",
    title: "18. Quiz Técnico Interactivo",
    tag: "Proyecto JS",
    desc: "Cuestionario de HTML, CSS y JS con temporizador, racha de aciertos y Top 5 en localStorage.",
    href: "JAVASCRIPT/Proyectos/Quiz Tecnico/index.html",
  },
  // 01: Proyecto Node.js
  {
    cat: "proyectos",
    title: "01. Gestor de Tareas (demo web y API Node.js)",
    tag: "Proyecto Node",
    desc: "Interfaz web + API HTTP nativa (node:http), persistencia JSON, auditoría NDJSON y EventEmitter.",
    href: "NODE/Proyectos/Tareas/public/index.html",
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
  ejercicios: "🧪 Ejercicios Prácticos Interactivos (Todos los Niveles)",
  // Encabezado para Mid Level con icono oficial JS
  mid: `${TECH_ICONS.js} JavaScript Mid Level`,
  // Encabezado para Junior Level con icono oficial JS
  junior: `${TECH_ICONS.js} JavaScript Junior Level`,
  // Encabezado para HTML con icono oficial HTML5
  html: `${TECH_ICONS.html} HTML5 — Estructura y Semántica`,
  // Encabezado para CSS con icono oficial CSS3
  css: `${TECH_ICONS.css} CSS3 — Diseño, Layout y Animación`,
  // Encabezado para Proyectos Integradores
  proyectos: `${TECH_ICONS.git}${TECH_ICONS.github}${TECH_ICONS.html}${TECH_ICONS.css}${TECH_ICONS.js}${TECH_ICONS.node} Proyectos Integradores — Git, HTML, CSS, JavaScript y Node.js`,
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
let activeFilter = urlFilter && ["all", "git", "html", "css", "junior", "mid", "master", "node", "ejercicios", "proyectos"].includes(urlFilter) ? urlFilter : (urlFilter === "htmlcss" ? "html" : "all");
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
        { id: "html", label: "HTML", icon: techBtnIcon("html5.svg") }, // Marca de HTML5
        { id: "css", label: "CSS", icon: techBtnIcon("css3.svg") }, // Marca de CSS3
        { id: "js", label: "JavaScript", icon: techBtnIcon("js.svg") }, // Marca de JavaScript
        { id: "node", label: "Node.js", icon: techBtnIcon("node.svg") }, // Marca local de Node.js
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
        { label: "🟧 Proyectos HTML", prefix: "HTML/" },
        { label: "🎨 Proyectos CSS", prefix: "CSS/" },
        { label: "🟨 Proyectos JavaScript", prefix: "JAVASCRIPT/" },
        { label: "🟢 Proyectos Node.js", prefix: "NODE/" },
      ]);
    } else if (cat === "ejercicios") {
      appendTopicGroups(sec, items, [
        { label: "🔀 Ejercicios Git y GitHub", prefix: "GIT y GITHUB/" },
        { label: "🟧 Ejercicios HTML", prefix: "HTML/" },
        { label: "🎨 Ejercicios CSS", prefix: "CSS/" },
        { label: "🟨 Ejercicios JavaScript", prefix: "JAVASCRIPT/" },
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
  { id: "html", group: "courses", step: "Paso 1", title: "HTML", desc: "Estructura, semántica y accesibilidad", icons: ["html5.svg"] },
  { id: "css", group: "courses", step: "Paso 2", title: "CSS", desc: "Diseño, Flexbox, Grid y animaciones", icons: ["css3.svg"] },
  { id: "junior", group: "courses", step: "Paso 3", title: "JS Junior", desc: "Lógica, variables, DOM y POO", icons: ["js.svg"], miniBadge: "JR" },
  { id: "mid", group: "courses", step: "Paso 4", title: "JS Mid", desc: "Eventos, Promesas y Fetch", icons: ["js.svg"], miniBadge: "MID" },
  { id: "master", group: "courses", step: "Paso 5", title: "JS Master", desc: "APIs modernas y rendimiento", icons: ["js.svg"], miniBadge: "MASTER" },
  { id: "node", group: "courses", step: "Paso 6", title: "Node.js", desc: "Backend, HTTP y APIs", icons: ["node.svg"] },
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


