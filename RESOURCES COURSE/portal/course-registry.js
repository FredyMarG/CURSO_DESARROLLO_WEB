/** Registro de datos del portal. Se carga antes del motor para funcionar también con file://. */
"use strict";
(function () {
// Inventario de recursos activos; conserva rutas y claves históricas de progreso.
const resources = [
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Ruta del curso Git y GitHub",
    tag: "Índice",
    desc: "Módulos, competencias, ejercicios, laboratorios y evaluación.",
    href: "GIT y GITHUB/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "01. Introducción y Configuración Git",
    tag: "Fundamentos",
    desc: "Control de versiones distribuido, Git vs GitHub, identidad global y llaves SSH Ed25519.",
    href: "GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html",
    docFile: "INTRODUCCION Y CONFIGURACION.md", // Identifica el apunte asociado a este módulo.
    docTitle: "01. Introducción y Configuración", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/01. Introduccion y Configuracion/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "02. Primer Repositorio y Commits",
    tag: "Fundamentos",
    desc: "git init, Working Tree, Staging Area, git add, commit, status, diff y .gitignore.",
    href: "GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html",
    docFile: "PRIMER REPOSITORIO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "02. Primer Repositorio y Commits", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/02. Primer Repositorio y Commits/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "03. Repositorios Remotos y GitHub",
    tag: "Fundamentos",
    desc: "git remote, origin, clone, push, pull, fetch y creación de README.md.",
    href: "GIT y GITHUB/Fundamentos/03-repositorios-remotos-y-github/index.html",
    docFile: "REMOTOS Y GITHUB.md", // Identifica el apunte asociado a este módulo.
    docTitle: "03. Repositorios Remotos y GitHub", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/03. Repositorios Remotos y GitHub/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "04. Ramas y Merge",
    tag: "Fundamentos",
    desc: "git branch, switch -c, HEAD, Fast-Forward y Merge de 3 vías.",
    href: "GIT y GITHUB/Fundamentos/04-ramas-y-merge/index.html",
    docFile: "RAMAS Y MERGE.md", // Identifica el apunte asociado a este módulo.
    docTitle: "04. Ramas y Merge", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/04. Ramas y Merge/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "05. Resolución de Conflictos",
    tag: "Intermedio",
    desc: "Cómo leer marcadores <<<<<<< ======= >>>>>>>, resolver colisiones y usar merge --abort.",
    href: "GIT y GITHUB/Intermedio/05-resolucion-de-conflictos/index.html",
    docFile: "RESOLUCION DE CONFLICTOS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "05. Resolución de Conflictos", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/05. Resolucion de Conflictos/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "06. Deshacer Cambios y Stash",
    tag: "Intermedio",
    desc: "git stash, restore, commit --amend, reset (--soft, --mixed, --hard), revert y reflog.",
    href: "GIT y GITHUB/Intermedio/06-deshacer-cambios-y-stash/index.html",
    docFile: "DESHACER Y STASH.md", // Identifica el apunte asociado a este módulo.
    docTitle: "06. Deshacer Cambios y Stash", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/06. Deshacer Cambios y Stash/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "07. Rebase e Historial Limpio",
    tag: "Intermedio",
    desc: "merge vs rebase, regla de oro de historia pública, rebase interactivo (-i) y cherry-pick.",
    href: "GIT y GITHUB/Intermedio/07-rebase-e-historial-limpio/index.html",
    docFile: "REBASE E HISTORIAL.md", // Identifica el apunte asociado a este módulo.
    docTitle: "07. Rebase e Historial Limpio", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/07. Rebase e Historial Limpio/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "08. Pull Requests y Colaboración",
    tag: "Intermedio",
    desc: "Forks, upstream, Pull Requests, Code Review, Issues y flujo colaborativo Open Source.",
    href: "GIT y GITHUB/Intermedio/08-pull-requests-y-colaboracion/index.html",
    docFile: "PULL REQUESTS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "08. Pull Requests y Colaboración", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/08. Pull Requests y Colaboracion/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "09. Flujos de Trabajo y Versionado",
    tag: "Intermedio",
    desc: "GitHub Flow vs Git Flow, Conventional Commits, git tag y Versionado Semántico (SemVer).",
    href: "GIT y GITHUB/Intermedio/09-flujos-de-trabajo-y-versionado/index.html",
    docFile: "FLUJOS Y VERSIONADO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "09. Flujos de Trabajo y Versionado", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/09. Flujos de Trabajo y Versionado/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "10. Git avanzado",
    tag: "Avanzado",
    desc: "Diagnostica regresiones e investiga commits con una prueba reproducible.",
    href: "GIT y GITHUB/Avanzado/10-git-avanzado/index.html",
    docFile: "GIT AVANZADO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "10. Git Avanzado (Bisect, Worktree, Blame)", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/10. Git Avanzado/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "11. Seguridad y buenas prácticas",
    tag: "Avanzado",
    desc: "Aplica exclusiones y responde a incidentes con valores ficticios.",
    href: "GIT y GITHUB/Avanzado/11-seguridad-y-buenas-practicas/index.html",
    docFile: "SEGURIDAD Y BUENAS PRACTICAS.md", // Identifica el apunte asociado a este módulo.
    docTitle: "11. Seguridad, .gitignore y Secretos", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/11. Seguridad y Buenas Practicas/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "12. GitHub Actions y CI/CD",
    tag: "Avanzado",
    desc: "Localiza la causa de una validación fallida y reconoce cuándo hacen falta permisos.",
    href: "GIT y GITHUB/Avanzado/12-github-actions-y-ci/index.html",
    docFile: "GITHUB ACTIONS Y CI.md", // Identifica el apunte asociado a este módulo.
    docTitle: "12. GitHub Actions y CI/CD", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/12. GitHub Actions y CI/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "13. Funcionamiento interno de Git",
    tag: "Avanzado",
    desc: "Relaciona referencias, commits, árboles, blobs e índice.",
    href: "GIT y GITHUB/Avanzado/13-funcionamiento-interno/index.html",
    docFile: "FUNCIONAMIENTO INTERNO.md", // Identifica el apunte asociado a este módulo.
    docTitle: "13. Funcionamiento Interno (Blobs, Trees, Refs)", // Título visible de la guía en el centro de documentación.
    kind: "module", // Participa en la secuencia de módulos del curso.
    progressKey: "GIT y GITHUB/13. Funcionamiento Interno/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Documentación Completa Git y GitHub",
    tag: "13 Guías MD",
    desc: "Apuntes completos en Markdown con diagramas Mermaid, cheatsheets y autoevaluaciones.",
    href: "GIT y GITHUB/Documentacion/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "01. Configuración de Git",
    tag: "Git · Principiante",
    desc: "Diagnosticar configuración efectiva.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "02. Dominio del staging area",
    tag: "Git · Principiante",
    desc: "Seleccionar cambios para un commit.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "03. Simulador Terminal Git",
    tag: "Git",
    desc: "Completa 5 misiones ejecutando git init, add, commit, switch -c y log en terminal.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/03-simulador-terminal-git/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "04. Archivos ignorados y rastreados",
    tag: "Git · Intermedio",
    desc: "Interpretar exclusión y rastreo.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "05. Fetch, pull y push",
    tag: "Git · Intermedio",
    desc: "Distinguir referencias locales y remotas.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "06. Comparación de versiones",
    tag: "Git · Intermedio",
    desc: "Elegir los extremos de una comparación.",
    href: "GIT y GITHUB/Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "08. Estrategias de merge",
    tag: "Git · Intermedio",
    desc: "Predecir la topología de la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/07-estrategias-de-merge/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "09. Ramas divergentes",
    tag: "Git · Intermedio",
    desc: "Interpretar ahead y behind.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/08-ramas-divergentes/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "10. Resolución de conflictos",
    tag: "Git",
    desc: "Limpia marcadores de conflicto en 3 escenarios reales y verifica git add + commit.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "11. Rechazo de push",
    tag: "Git · Intermedio",
    desc: "Proteger cambios ajenos durante la integración.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/10-rechazo-de-push/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "12. Recuperación con stash, reset y reflog",
    tag: "Git",
    desc: "Resuelve 4 emergencias reales eligiendo entre stash, restore, reset --soft y revert.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "13. Rebase y preparación de pull requests",
    tag: "Git",
    desc: "Compacta commits con squash/drop, cierra Issues con Closes #35 y valida tu PR.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "14. Conventional Commits y SemVer",
    tag: "Git · Intermedio",
    desc: "Calcular una versión según el contrato.",
    href: "GIT y GITHUB/Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "16. Investigación con blame y grep",
    tag: "Git · Intermedio",
    desc: "Localizar una línea y leer su contexto.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "17. Cherry-pick y Git bisect",
    tag: "Git",
    desc: "Rescata commits específicos con cherry-pick y localiza bugs en el historial con búsqueda binaria.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "18. Protección de secretos",
    tag: "Git · Avanzado",
    desc: "Responder a una exposición ficticia.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/16-proteccion-de-secretos/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "19. Diagnóstico de GitHub Actions",
    tag: "Git · Avanzado",
    desc: "Distinguir errores del pipeline.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "20. Objetos internos de Git",
    tag: "Git · Avanzado",
    desc: "Vincular objetos y nombres.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/18-objetos-internos-de-git/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios",
    title: "21. Diagnóstico de staging, remoto y worktree",
    tag: "Git",
    desc: "Diagnostica el estado del repositorio y reconoce los objetos internos de Git.",
    href: "GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "07. Selección de fragmentos con Git", // Identifica la actividad en el portal y buscador.
    tag: "Git · Fundamentos", // Comunica tecnología y nivel.
    desc: "Prepara cambios selectivos con git add -p.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html", // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "15. Revisión de cambios y Pull Request", // Identifica la actividad en el portal y buscador.
    tag: "Git · Intermedio", // Comunica tecnología y nivel.
    desc: "Revisa aportes y comprueba el SHA corregido.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Intermedio/21-revision-de-pull-request/index.html", // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Determina el filtro que muestra la tarjeta.
    title: "22. Bisect con revisiones no clasificables", // Identifica la actividad en el portal y buscador.
    tag: "Git · Avanzado", // Comunica tecnología y nivel.
    desc: "Investiga regresiones y reconoce resultados ambiguos.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Ejercicios/Avanzado/22-investigacion-de-regresiones-no-clasificables/index.html", // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // El filtro de práctica incluye las evaluaciones de cada nivel.
    title: "Evaluación de Fundamentos de Git", // Identifica el alcance del cuestionario antes de abrirlo.
    studyOrder: 7.5, // Cierra Fundamentos entre el reto 07 y el primer ejercicio de Intermedio.
    tag: "Git · Fundamentos", // Asocia la ficha al nivel que acredita el cuestionario.
    desc: "Comprueba configuración, índice, commits e integración de ramas.", // Resume las competencias requeridas en esta evaluación.
    href: "GIT y GITHUB/Evaluaciones/fundamentos.html", // Abre la evaluación y conserva su clave de progreso existente.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Mantiene la evaluación junto a las prácticas del portal.
    title: "Evaluación de Intermedio de Git", // Distingue esta entrada de Fundamentos y Avanzado.
    studyOrder: 15.5, // Cierra Intermedio entre el reto 15 y el primer ejercicio de Avanzado.
    tag: "Git · Intermedio", // El nivel indica el tramo que se acaba de estudiar.
    desc: "Resuelve decisiones de integración, recuperación, colaboración y versionado.", // Explica el alcance de la revisión intermedia.
    href: "GIT y GITHUB/Evaluaciones/intermedio.html", // Enlace relativo que también funciona con la copia local del portal.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "ejercicios", // Mantiene visible la evaluación tanto en el portal como en su filtro.
    title: "Evaluación integradora de Git", // Conserva el título usado por el buscador.
    studyOrder: 23, // Cierra la ruta Git después del reto 22.
    tag: "Evaluación Git", // La categoría distingue el examen de un ejercicio individual.
    desc: "Diagnostica un incidente de entrega que combina índice, historia, remotos, CI y seguridad.", // Describe el caso que integra el nivel avanzado.
    href: "GIT y GITHUB/Evaluaciones/avanzado.html", // Conserva el destino y la identidad histórica de la evaluación final.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg","github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "Exhibición de Proyectos Git y GitHub",
    tag: "Proyecto Git",
    desc: "Portafolio práctico de Git: simulador terminal, resolución de conflictos y flujo GitHub.",
    href: "GIT y GITHUB/Proyectos/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "01. Repositorio personal",
    tag: "Proyecto Git",
    desc: "Administra un portafolio local con .gitignore, rama de documentación, merge --ff-only y remoto local.",
    href: "GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "02. Inspector de .gitignore y Conventional Commits",
    tag: "Proyecto Git",
    desc: "Prueba reglas .gitignore en vivo y calcula el impacto SemVer de tus Conventional Commits.",
    href: "GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "03. Simulador de Git Flow",
    tag: "Proyecto Git",
    desc: "Carriles visuales de main, develop, feature/*, release/* y hotfix/* con tags SemVer.",
    href: "GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "04. GitHub Team Collaboration Studio",
    tag: "Proyecto Git",
    desc: "Simula issues, revisión por roles, verificación de CI y protección antes de integrar.",
    href: "GIT y GITHUB/Proyectos/Intermedio/04-github-team-collaboration-studio/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "05. Git Rescue Center",
    tag: "Proyecto Git",
    desc: "Diagnostica y recupera cambios, referencias e integraciones con evidencia inicial y final.",
    href: "GIT y GITHUB/Proyectos/Avanzado/05-git-rescue-center/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["github.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos",
    title: "06. Flujo GitHub Completo",
    tag: "Proyecto Git",
    desc: "Simulador GitHub Flow + SemVer y generador de .gitignore + README.md para tus repos.",
    href: "GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/index.html",
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "07. Auditoría de integración continua", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Reproduce y corrige fallos de validación por commit.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/07-auditoria-de-integracion-continua/index.html", // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "proyectos", // Determina el filtro que muestra la tarjeta.
    title: "08. Mantenimiento de múltiples versiones", // Identifica la actividad en el portal y buscador.
    tag: "Proyecto Git", // Comunica tecnología y nivel.
    desc: "Conserva ramas de mantenimiento y traslada correcciones selectivas.", // Resume la competencia que se practica.
    href: "GIT y GITHUB/Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones/index.html", // Destino relativo válido también sin conexión.
  },
  {
    courseId: "git", // Identifica el curso propietario sin depender de la ruta.
    icons: ["git.svg"], // Conserva las marcas locales de esta ficha.
    cat: "git",
    title: "Centro de Laboratorios Git",
    tag: "Laboratorios",
    desc: "Practica Git real con evidencia en repositorios temporales.",
    href: "GIT y GITHUB/Laboratorios/index.html",
  },
];
// Configuración de navegación visible; no registra cursos retirados.
const navigation = [
  {
    id: "git", group: "courses", area: "Herramientas y fundamentos", step: "Paso 0",
    title: "Git y GitHub", heading: "Git y GitHub Profesional — Control de Versiones",
    badge: "🔀 GIT & GITHUB", // Identidad breve de la barra de módulos.
    desc: "Repos, ramas y PRs", icons: ["git.svg", "github.svg"],
    docs: { href: "GIT y GITHUB/Documentacion/index.html", label: "🔀 Git & GitHub" }, // Centro activo y etiqueta de selección.
    theme: "git", // Selecciona la paleta del lector de documentación.
  },
  { id: "ejercicios", group: "general", step: "Práctica", title: "Ejercicios", desc: "Retos reales paso a paso", uiSvg: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7.5 15h9"/></svg>' },
  { id: "proyectos", group: "general", step: "Portafolio", title: "Proyectos", desc: "Componentes y webs reales", uiSvg: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>' },
];
// Expone exclusivamente datos; el motor conserva la responsabilidad de renderizar.
window.ACADEMY_PORTAL_REGISTRY = { resources, navigation };
})();
