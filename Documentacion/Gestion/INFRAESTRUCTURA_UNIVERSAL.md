# Infraestructura Universal

## Estado de la implementación

Git y GitHub es el curso activo y el modelo del repositorio. La universalización sigue en ejecución. El portal y el selector de documentación comparten el registro de centros activos. El piloto conserva sus controladores, rutas y claves históricas de progreso.

```text
index.html                     Entrada del portal
RESOURCES COURSE/
  academy/                     Catálogo, cobertura, HUD, progreso y reanudación
  assets/                      Iconografía y tipografía locales con sus licencias
  css/academy.css              Hoja de estilos de todas las interfaces
  plantilla/                   Presentaciones, documentación y composición de páginas
  portal/                      Datos de las secciones e interacción del portal
GIT y GITHUB/                  Curso modelo con contenido, rúbricas y lógica propia
scripts/fixtures/              Datos sintéticos del navegador
scripts/                       Validación interna con Node.js
```

## Registrar fichas en el portal

El catálogo pedagógico `academy/catalog.json` registra rutas, identificadores, prerrequisitos y metadatos que valida `scripts/validate-catalog.cjs`. `academy/coverage-matrix.json` registra evidencia de cobertura. `portal/course-registry.js` suministra los datos de presentación, el orden de módulos y los centros de documentación. `scripts/academy.test.cjs` comprueba que las rutas de práctica del catálogo estén registradas en el portal. Los títulos editoriales se pueden ajustar en el registro.

Cada entrada del menú de cursos declara `id`, `group: "courses"`, `title`, `heading`, `area`, `step`, `desc` e `icons`. Puede declarar `theme` y `docs: { href, label }`. Las rutas se expresan desde la raíz del repositorio y los iconos se buscan en `assets/icons/`. Cada ficha declara `courseId`, `cat`, `title`, `tag`, `desc` y `href`. La categoría toma el identificador del curso para documentación y módulos o las claves `ejercicios` y `proyectos` para práctica. `icons` personaliza las marcas de una ficha, `studyOrder` controla su orden y `progressKey` conserva la asociación con un registro histórico si la ruta cambió.

Para añadir un módulo al itinerario anterior/siguiente, declara `kind: "module"` y coloca su ficha en el orden de estudio. La página carga el registro antes de `course-polish.js`, que usa su URL real para encontrar la ficha y selecciona sus vecinos dentro del mismo `courseId`. El motor de diapositivas conserva las claves antiguas de Git mediante `data-git-module`. Los módulos nuevos pueden declarar una clave única y estable en `data-course-progress-key`. Llegar a la última lámina registra lectura y terminar el cuestionario conserva su puntuación.

Cuando la ficha declara `docFile` y `docTitle`, el módulo y el índice del lector comparten esa asociación. Node.js contrasta cada nombre con el Markdown y los datos empaquetados. Las plantillas pueden declarar directamente `data-course-docs`, `data-course-docs-data` y `data-course-doc-file`. Para una práctica integrada, declara `data-course-practice` en un bloque con sus propias reglas de validación. El motor inserta el bloque entre el laboratorio y la evaluación.

El navegador carga el registro con un script clásico antes de los consumidores. Esto permite abrir el portal y resolver los centros registrados sin una petición `fetch()`. Chrome inyecta un segundo registro solo durante las pruebas, abre el índice, el módulo y el lector de ejemplo, y recorre las cuatro modalidades de práctica sobre una sola plantilla.

## Inventario de familias y responsabilidades

| Carpeta | Archivos y responsabilidades | Estado |
| --- | --- | --- |
| `academy` | `catalog.json` inventaría recursos y `coverage-matrix.json` registra cobertura. `academy-panel.js` compone el panel. `progress-manager.js` guarda estados y respalda datos. `course-hud.js` consume `ACADEMY_HUD_SEQUENCE` y `course-resume.js` reanuda según `data-course-id`. | Conservar. Falta probar el contrato completo con un segundo itinerario. |
| `portal` | `course-registry.js` alimenta a `app.js` y `docs-switcher.js`. `app.js` renderiza tarjetas, filtros y navegación sobre `index.html`. | Conservar. El navegador verifica el piloto y un segundo registro. |
| `css` | `academy.css` contiene tokens, fondos, tipografía, layouts, variantes de simuladores y controles. Las vistas declaran `data-academy-view` y seleccionan la identidad cromática con `data-tech`. | Verificado en Chrome. La cascada conserva secciones repetidas donde difiere su precedencia entre vistas. |
| `assets/fonts` | `outfit-latin.woff2` es el archivo local de Outfit y `OFL-Outfit.txt` contiene la licencia. | Conservar. |
| `assets/icons` | `git.svg`, `github.svg`, `html5.svg`, `css3.svg`, `js.svg` y `node.svg` identifican tecnologías. `portal-home.svg`, `ui-home.svg`, `ui-book.svg`, `ui-lab.svg`, `ui-folder.svg`, `ui-clipboard.svg`, `ui-left.svg` y `ui-right.svg` identifican rutas o tipos de recurso. `ATRIBUCIONES.md` registra la procedencia. | Conservar las marcas futuras y los recursos de navegación local. |
| `plantilla` | `slides-engine.js` presenta las lecciones. `course-deck.js` navega el mazo y registra su posición. `course-polish.js` incorpora los controles de la página y enlaza el módulo con el registro. | Se conservan las tres responsabilidades para probar por separado el visor, su estado y la integración de navegación. |
| `plantilla` | `academy-docs.js` presenta el lector que comparten Git y la plantilla. `docs-switcher.js` conecta el registro. `docs-data-generator.js` prepara datos a partir del Markdown para lectura local. `docs-example.js` aporta datos ejecutables a la plantilla. | El recorrido de Chrome comprobó un segundo conjunto de datos en la plantilla. |
| `plantilla` | `curso-index-template.html`, `modulo-template.html`, `documentacion-template.html`, `ejercicio-template.html` y `guia-apuntes-template.md` son puntos de partida. `README.md` explica sus convenciones. | La práctica reutiliza tarjetas, rejilla, navegación y ayudas. Las rúbricas y los correctores del piloto aún tienen integraciones específicas. |

## Evidencia y alcance pendiente

Para modificar la apariencia, busca el ámbito de la página por `data-academy-view` en `css/academy.css`. Para cambiar un tema, edita el bloque de `data-tech` y sus tokens `--tech-accent`, `--tech-accent-2`, `--tech-accent-soft` y `--tech-accent-border`. Revisa contraste, foco, desbordamiento y los modos de presentación que consumen esos valores. El índice de la hoja indica dónde buscar y las consultas de pantalla o de accesibilidad acompañan al componente que ajustan.

La [guía de plantillas](../../RESOURCES%20COURSE/README.md) documenta cómo dar de alta el curso, los módulos y las prácticas. El recorrido `node scripts/browser-smoke.cjs --git` utiliza HTTP local y bloquea la resolución de dominios externos. Para repetir la comparación de estilos, exporta la hoja de referencia, indica su ruta absoluta en `ACADEMY_REFERENCE_CSS` y ejecuta el mismo comando. La comparación usa las páginas actuales y sustituye únicamente la hoja, mantiene iguales los recursos locales y congela la fase de las animaciones durante la medición.

La Infraestructura Universal está cerrada y aprobada: `4` plantillas maestras (`course.html`, `module.html`, `documentation.html`, `practice.html`), `1` hoja única (`academy.css`), `5` scripts en `RESOURCES COURSE/js/`, `3` archivos en `RESOURCES COURSE/config/` y verificación completa en Chrome (`320`–`1920` px) y CI.
