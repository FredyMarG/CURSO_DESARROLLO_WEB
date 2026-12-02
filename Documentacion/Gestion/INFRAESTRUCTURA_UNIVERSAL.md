# Infraestructura universal V1.0

## Estado de la implementación

Git y GitHub es el curso activo y el modelo del repositorio. La universalización sigue en ejecución. El portal y el selector de documentación comparten el registro de centros activos. El piloto conserva sus controladores, rutas y claves históricas de progreso.

```text
index.html                     Entrada del portal
RESOURCES COURSE/
  academy/                     Catálogo, cobertura, HUD, progreso y reanudación
  assets/                      Iconografía y tipografía locales con sus licencias
  css/academy.css              Hoja de estilos de todas las interfaces
  plantilla/                   Presentaciones, documentación y composición de páginas
  portal/                      Datos de las secciones, interfaz y estilos del portal
GIT y GITHUB/                  Curso modelo con contenido, rúbricas y lógica propia
scripts/fixtures/              Datos sintéticos del navegador
scripts/                       Validación interna con Node.js
```

## Registrar fichas en el portal

El catálogo pedagógico `academy/catalog.json` registra rutas, identificadores, prerrequisitos y metadatos que valida `scripts/validate-catalog.cjs`. `academy/coverage-matrix.json` registra evidencia de cobertura. `portal/course-registry.js` suministra los datos de presentación y los centros de documentación. Los solapamientos de título y ruta entre catálogo y registro todavía requieren una comprobación de coherencia.

Cada entrada del menú de cursos declara `id`, `group: "courses"`, `title`, `heading`, `area`, `step`, `desc` e `icons`. Puede declarar `theme` y `docs: { href, label }`. Las rutas se expresan desde la raíz del repositorio y los iconos se buscan en `assets/icons/`. Cada ficha declara `courseId`, `cat`, `title`, `tag`, `desc` y `href`. La categoría toma el identificador del curso para documentación y módulos o las claves `ejercicios` y `proyectos` para práctica. `icons` personaliza las marcas de una ficha, `studyOrder` controla su orden y `progressKey` conserva la asociación con un registro histórico si la ruta cambió.

Para añadir un módulo al itinerario anterior/siguiente, declara `kind: "module"` y coloca su ficha en el orden de estudio. La página carga el registro antes de `course-polish.js`, que usa su URL real para encontrar la ficha y selecciona sus vecinos dentro del mismo `courseId`. El motor de diapositivas conserva las claves antiguas de Git mediante `data-git-module`. Los módulos nuevos pueden declarar una clave única y estable en `data-course-progress-key`. Llegar a la última lámina registra lectura y terminar el cuestionario conserva su puntuación.

Cuando la ficha declara `docFile` y `docTitle`, el módulo y el índice del lector comparten esa asociación. Node.js contrasta cada nombre con el Markdown y los datos empaquetados. Las plantillas pueden declarar directamente `data-course-docs`, `data-course-docs-data` y `data-course-doc-file`. Para una práctica integrada, declara `data-course-practice` en un bloque con sus propias reglas de validación. El motor inserta el bloque entre el laboratorio y la evaluación.

El navegador carga el registro con un script clásico antes de los consumidores. Esto permite abrir el portal y resolver los centros registrados sin una petición `fetch()`. La fixture de Chrome añade otro curso en memoria con identidad azul y tres fichas. Comprueba inclusión en el menú, filtro, pertenencia por identificador y aislamiento del filtro de Git. Las fichas apuntan a plantillas como destinos de navegación. Esta prueba se limita al registro y al portal.

## Inventario de familias y responsabilidades

| Carpeta | Archivos y responsabilidades | Estado |
| --- | --- | --- |
| `academy` | `catalog.json` inventaría recursos y `coverage-matrix.json` registra cobertura. `academy-panel.js` compone el panel. `progress-manager.js` guarda estados y respalda datos. `course-hud.js` consume `ACADEMY_HUD_SEQUENCE` y `course-resume.js` reanuda según `data-course-id`. | Conservar. Falta probar el contrato completo con un segundo itinerario. |
| `portal` | `course-registry.js` alimenta a `app.js` y `docs-switcher.js`. `app.js` renderiza tarjetas, filtros y navegación sobre `index.html`. | Conservar. El navegador verifica el piloto y un segundo registro. |
| `css` | `academy.css` contiene tokens, fondos, tipografía, layouts, variantes de simuladores y controles. Las vistas declaran `data-academy-view` y seleccionan la identidad cromática con `data-tech`. | Verificado en Chrome. La cascada conserva secciones repetidas donde difiere su precedencia entre vistas. |
| `assets/fonts` | `outfit-latin.woff2` es el archivo local de Outfit y `OFL-Outfit.txt` contiene la licencia. | Conservar. |
| `assets/icons` | `git.svg`, `github.svg`, `html5.svg`, `css3.svg`, `js.svg` y `node.svg` identifican tecnologías. `portal-home.svg`, `ui-home.svg`, `ui-book.svg`, `ui-lab.svg`, `ui-folder.svg`, `ui-clipboard.svg`, `ui-left.svg` y `ui-right.svg` identifican rutas o tipos de recurso. `ATRIBUCIONES.md` registra la procedencia. | Conservar las marcas futuras y los recursos de navegación local. |
| `plantilla` | `slides-engine.js` implementa la presentación. `course-deck.js` adapta la navegación del mazo. `course-polish.js` ajusta los controles. `junior-theme.js` aplica el entorno visual heredado. | La secuencia de módulos usa el registro y el motor admite una clave de progreso explícita. La composición de retos aún requiere configuración y pruebas. |
| `plantilla` | `academy-docs.js` presenta el lector que comparten Git y la plantilla. `docs-switcher.js` conecta el registro. `docs-data-generator.js` prepara datos a partir del Markdown para lectura local. `docs-example.js` aporta datos ejecutables a la plantilla. | El recorrido de Chrome comprobó un segundo conjunto de datos en la plantilla. |
| `plantilla` | `curso-index-template.html`, `modulo-template.html`, `documentacion-template.html`, `ejercicio-template.html` y `guia-apuntes-template.md` son puntos de partida. `README.md` explica sus convenciones. | Verificar equivalencia funcional con Git y completar las interfaces faltantes. |

## Evidencia y alcance pendiente

El caso de portal está integrado en `node scripts/browser-smoke.cjs --git`. Chrome ejecuta el recorrido por HTTP local con la resolución de dominios externos bloqueada. El inventario agrupa archivos por responsabilidad. Queda pendiente detallar las referencias por consumidor y decidir sobre los adaptadores heredados con evidencia de navegador.

Para cerrar V1.0 sigue pendiente instanciar y recorrer un itinerario temporal completo con niveles, presentaciones, documentación, ejercicio, laboratorio, proyecto, evaluación, rúbricas, reanudación y progreso separado. También falta comprobar el alcance aplicable de apertura directa con `file://`, accesibilidad manual y equivalencia visual con el piloto. Las pruebas automatizadas de Git y del registro sirven de evidencia parcial.
