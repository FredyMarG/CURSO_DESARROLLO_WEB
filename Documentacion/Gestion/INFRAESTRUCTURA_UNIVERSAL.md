# Infraestructura Universal

## Estado de la implementación

Git y GitHub es el curso piloto. Git y HTML usan el registro compartido para el portal, las guías y la navegación entre módulos. Cada curso conserva los simuladores, datos y rutas que necesita para sus actividades.

```text
index.html                     Entrada del portal
RESOURCES COURSE/
  config/                      Registro, catálogo y cobertura
  assets/                      Iconografía y tipografía locales con sus licencias
  css/academy.css              Hoja de estilos de todas las interfaces
  js/                          Portal, presentaciones, documentación, progreso y utilidades
  templates/                   Vistas maestras y datos de muestra
GIT y GITHUB/                  Curso modelo con contenido, rúbricas y lógica propia
HTML/                          Segundo curso con contenido, medios y soluciones propias
scripts/fixtures/              Datos sintéticos del navegador
scripts/                       Validación interna con Node.js
```

## Registrar fichas en el portal

El catálogo pedagógico `config/catalog.json` registra rutas, identificadores, prerrequisitos y metadatos que valida `scripts/validate-catalog.cjs`. `config/coverage-matrix.json` registra evidencia de cobertura. `config/courses.js` suministra los datos de presentación, el orden de módulos y los centros de documentación. `scripts/academy.test.cjs` comprueba que las rutas de práctica del catálogo estén registradas en el portal. Los títulos editoriales se pueden ajustar en el registro.

Cada entrada del menú de cursos declara `id`, `group: "courses"`, `title`, `heading`, `area`, `step`, `desc` e `icons`. Puede declarar `theme` y `docs: { href, label }`. Las rutas se expresan desde la raíz del repositorio y los iconos se buscan en `assets/icons/`. Cada ficha declara `courseId`, `cat`, `title`, `tag`, `desc` y `href`. La categoría toma el identificador del curso para documentación y módulos o las claves `ejercicios` y `proyectos` para práctica. `icons` personaliza las marcas de una ficha, `studyOrder` controla su orden y `progressKey` conserva la asociación con un registro histórico si la ruta cambió.

Para añadir un módulo al itinerario anterior y siguiente, declara `kind: "module"` y coloca su ficha en el orden de estudio. La página carga el registro antes de `js/academy.js`, que usa la URL para encontrar la ficha y selecciona sus vecinos dentro del mismo `courseId`. El motor de diapositivas conserva las claves antiguas de Git mediante `data-git-module`. Los módulos nuevos pueden declarar una clave única y estable en `data-course-progress-key`. Llegar a la última lámina registra lectura y terminar el cuestionario conserva su puntuación.

Cuando la ficha declara `docFile` y `docTitle`, el módulo y el índice del lector comparten esa asociación. Node.js contrasta cada nombre con el Markdown y los datos empaquetados. Las plantillas pueden declarar directamente `data-course-docs`, `data-course-docs-data` y `data-course-doc-file`. Para una práctica integrada, declara `data-course-practice` en un bloque con sus propias reglas de validación. El motor inserta el bloque entre el laboratorio y la evaluación.

El navegador carga el registro con un script clásico antes de los consumidores. Esto permite abrir el portal y resolver los centros registrados sin una petición `fetch()`. Chrome inyecta un segundo registro solo durante las pruebas, abre el índice, el módulo y el lector de ejemplo, y recorre las cuatro modalidades de práctica sobre una sola plantilla.

## Inventario de familias y responsabilidades

| Carpeta | Archivos y responsabilidades | Estado |
| --- | --- | --- |
| `config` | `catalog.json` inventaría recursos, `coverage-matrix.json` registra cobertura y `courses.js` expone los itinerarios al portal y a los lectores. | El recorrido verifica ambos cursos y un registro temporal. |
| `js` | `portal.js` monta tarjetas, filtros y el menú. `academy.js` compone panel, progreso, reanudación, HUD y navegación dentro del itinerario. | Los controles comparten el tema declarado y conservan las claves históricas. |
| `css` | `academy.css` contiene tokens, fondos, tipografía, layouts, variantes de simuladores y controles. Las vistas declaran `data-academy-view` y seleccionan la identidad cromática con `data-tech`. | Verificado en Chrome. La cascada conserva secciones repetidas donde difiere su precedencia entre vistas. |
| `assets/fonts` | `outfit-latin.woff2` es el archivo local de Outfit y `OFL-Outfit.txt` contiene la licencia. | Conservar. |
| `assets/icons` | `git.svg`, `github.svg`, `html5.svg`, `css3.svg`, `js.svg` y `node.svg` identifican tecnologías. `portal-home.svg`, `ui-home.svg`, `ui-book.svg`, `ui-lab.svg`, `ui-folder.svg`, `ui-clipboard.svg`, `ui-left.svg` y `ui-right.svg` identifican rutas o tipos de recurso. `ATRIBUCIONES.md` registra la procedencia. | Conservar las marcas futuras y los recursos de navegación local. |
| `js` | `slides.js` presenta las lecciones, monta los controles y registra la posición. `documentation.js` presenta y enlaza los apuntes. `markdown.js`, `clipboard.js` y `scroll-controls.js` comparten las utilidades del lector. `docs-data-generator.js` prepara los paquetes para lectura local. | Los diagramas y correctores específicos se declaran en sus cursos. |
| `templates` | `course.html`, `module.html`, `documentation.html`, `practice.html` y `exhibition.html` son puntos de partida. `docs-example.js` alimenta la muestra local y `guia-apuntes-template.md` estructura los apuntes. | La práctica reutiliza tarjetas, rejilla, navegación y ayudas. |

## Evidencia y alcance pendiente

Para modificar la apariencia, busca el ámbito de la página por `data-academy-view` en `css/academy.css`. Para cambiar un tema, edita el bloque de `data-tech` y sus tokens `--tech-accent`, `--tech-accent-2`, `--tech-accent-soft` y `--tech-accent-border`. Revisa contraste, foco, desbordamiento y los modos de presentación que consumen esos valores. El índice de la hoja indica dónde buscar y las consultas de pantalla o de accesibilidad acompañan al componente que ajustan.

El recorrido `node scripts/browser-smoke.cjs --git --html` usa HTTP local con acceso externo bloqueado. `ACADEMY_REFERENCE_ROOT` compara con una copia local completa de otra revisión. `ACADEMY_REFERENCE_CSS` sustituye solo la hoja cuando el cambio se limita a CSS. [Guía de plantillas](../../RESOURCES%20COURSE/README.md)

La infraestructura vigente reúne cinco vistas de plantilla, una hoja de estilos, ocho scripts y tres archivos de configuración. El registro de auditoría contiene los resultados de cada lote y las comprobaciones pendientes. [Auditoría de estructuras y temas](AUDITORIAS.md#h-20261203-ref-02--estructuras-coincidencias-y-temas-de-la-plantilla)


## Contrato de homologación de todos los módulos (03-12-2026)

Aplicar las vistas existentes de Git y HTML sin introducir variantes por curso. Criterios de cierre derivados de las plantillas vigentes y del Estándar Maestro V1.0:

- Identidad por data-tech, SVG local, tipografía, fondo, etiquetas, cabeceras, navegación inferior, modo guía, progreso y controles comunes. Ningún CSS o JS de infraestructura en carpetas educativas; la lógica de un simulador o proyecto se conserva como contenido.
- Estructura Fundamentos / Intermedio / Avanzado; numeración y prerrequisitos revisados; índice del curso, documentación, ejercicios, laboratorios, evaluaciones y exhibición de proyectos conectados en orden lógico.
- Cada módulo: portada, objetivo y prerrequisitos, teoría progresiva, ejemplos explicados, analogía/diagrama cuando sea pertinente, buenas prácticas y errores, laboratorio reproducible, ejercicios por nivel con pistas/soluciones, evaluación con retroalimentación, hoja de trucos y cierre/siguiente paso. Guía Markdown y paquete offline sincronizados; no insertar marcadores vacíos ni declarar contenido inexistente.
- Registro courses.js, catálogo, cobertura y progreso coherentes; enlaces relativos y recursos locales. Comprobar accesibilidad, tamaños móviles/escritorio, ejecución de prácticas y ausencia de regresiones. HTML explicado y CSS/JS educativo comentado línea a línea.
- Preservar el contenido original hasta comprobar equivalencia, luego retirar copias históricas y referencias. La migración de código no equivale a aprobación visual o pedagógica. Documentar evidencia y pendientes reales en AUDITORIAS.md, ESTADO.md y TAREAS.md.

JavaScript y Node.js están en migración; no se declaran aprobados. Se conservarán los tres niveles originales hasta verificar las nuevas rutas, y se corregirán los problemas de CI antes de cerrar la fase.


### Navegación sin consola decorativa y progresión curricular

Se retira del motor universal el registro visible de navegación (jr-console-panel), no las terminales o salidas necesarias para una actividad de programación. No se debe volver a generar una consola por defecto en ningún curso. Las notas y aclaraciones plegables reutilizan el estilo de ayudas de academy.css. Cada ejercicio o laboratorio se asocia con los módulos previos mediante moduleNumbers y los prerrequisitos del catálogo; la numeración de actividades no sustituye los números de módulo. Los simuladores complementarios de CSS se presentan en orden M03, M05, M11. Pendiente completar prácticas independientes de los módulos faltantes, revisar clamp() de M15 respecto de E07, y comprobar visualmente los apartados de notas y la paridad de los cinco cursos.
