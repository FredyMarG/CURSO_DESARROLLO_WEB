# Plantilla Maestra del Curso (`RESOURCES COURSE/plantilla/` y `RESOURCES COURSE/`)

Guía única y centralizada para crear **cualquier curso, módulo, centro de documentación, ejercicio, laboratorio, proyecto o evaluación** reutilizando los recursos compartidos de `RESOURCES COURSE/` sin duplicar CSS, JavaScript, fuentes ni iconos.

---

## Arquitectura centralizada de `RESOURCES COURSE/`

| Ubicación | Responsabilidad |
|---|---|
| `assets/fonts/` | Tipografía local única (`outfit-latin.woff2`) y su licencia (`OFL-Outfit.txt`) |
| `assets/icons/` | Iconos SVG sólidos sin fondo (`html5.svg`, `css3.svg`, `git.svg`, `github.svg`, `js.svg`, `node.svg`, `portal-home.svg`, `ui-*.svg`) y `ATRIBUCIONES.md` |
| `css/academy.css` | Tokens cromáticos por tecnología, tipografía local, fondos, tarjetas, navegación, lector, diapositivas y práctica. `data-academy-view` en `html` identifica el ámbito de la vista. |
| `plantilla/slides-engine.js` | Motor de diapositivas, `Modo Guía` / `Diapositivas`, índice rápido y atajos |
| `plantilla/academy-docs.js` | Motor de lectura, búsqueda, índice de secciones y copia para los centros de documentación. |
| `plantilla/docs-switcher.js` & `docs-data-generator.js` | Visor Markdown offline con búsqueda y generador de `docs-data.js` desde `apuntes/*.md` |
| `academy/course-hud.js` | Barra progresiva que se monta cuando la ruta de la página figura en `window.ACADEMY_HUD_SEQUENCE` |
| `academy/course-resume.js` | Persistencia de último módulo visitado (`data-course-module`, `data-course-resume-key`) |
| `academy/catalog.json` | Catálogo único de documentación, ejercicios y proyectos validado por `scripts/validate-catalog.cjs` |
| `portal/app.js` | Portal principal, menú lateral retráctil (`PORTAL_NAV_ITEMS`), búsqueda y filtros |

**Regla de oro:** no duplicar hojas CSS, fuentes, iconos ni controladores generales dentro de un curso; solo deben vivir dentro de cada curso sus datos propios, simuladores pedagógicos particulares y contenidos de aprendizaje.

---

## Cómo crear un curso o módulo nuevo sin duplicar componentes

1. **Índice del curso.** Copia `curso-index-template.html`, conserva su ámbito y ajusta las rutas a `css/academy.css` y `academy/course-resume.js`. Configura el valor de `data-tech` en `body`.
2. **Módulo / Diapositivas.** Copia `modulo-template.html` y ajusta las rutas de `css/academy.css`, `slides-engine.js` y `course-polish.js`.
3. **Documentación:** copia `documentacion-template.html` y `guia-apuntes-template.md` en `Documentacion/apuntes/`, y ejecuta:
   ```powershell
   node "RESOURCES COURSE/plantilla/docs-data-generator.js" NUEVO_CURSO/Documentacion
   ```
4. **Ejercicios, laboratorios, proyectos y evaluaciones.** Parte de `ejercicio-template.html`. Cambia el rótulo y añade el contenido y los criterios de la modalidad. `.academy-horizontal-grid` distribuye las tarjetas y los cuatro bloques `<details>` mantienen las ayudas y el solucionario plegados. Ajusta las rutas a la profundidad de la página. Declara `data-course-route` con la ruta desde la raíz del curso y carga antes del HUD un script clásico con `window.ACADEMY_HUD_SEQUENCE`. Cada paso contiene `route`, `label` y opcionalmente `icon`. Si el índice tiene otra ruta dentro del curso, usa `data-course-index`.
5. **Catálogo, portal y pruebas.** Registra los metadatos pedagógicos en `RESOURCES COURSE/academy/catalog.json` y las fichas del portal en `RESOURCES COURSE/portal/course-registry.js`. Usa la misma ruta de práctica en ambos y ejecuta estas comprobaciones.
   ```powershell
   node scripts/check-links.cjs
   node scripts/validate-catalog.cjs
   node scripts/check-frontend-syntax.cjs
   node --test scripts/academy.test.cjs
   node scripts/browser-smoke.cjs --git
   ```

## Adoptar el estándar en un curso

1. Copia `curso-index-template.html` como `index.html` del curso. Ajusta las rutas del CSS y del script compartidos hacia `RESOURCES COURSE/`. La ruta de aprendizaje explica primero las dependencias. La lista de módulos solo contiene módulos, en orden consecutivo. Documentación, ejercicios, laboratorios, proyectos y evaluaciones se enlazan desde la navegación.
2. Clasifica cada módulo con `Fundamentos`, `Intermedio` o `Avanzado`. Usa `class="course-level"` y `data-level` con el nombre en minúsculas. Incluye motivo, requisitos previos, primer ejemplo, práctica y siguiente paso en su presentación.
3. Prepara dos recursos por módulo: presentación interactiva (`index.html`) y guía Markdown (`apuntes/*.md`), enlazados en ambos sentidos y con `docs-data.js` regenerado.
4. Para ejercicios y proyectos, separa pistas progresivas en 4 niveles del solucionario, usa modalidades guiada, semiguiada y autónoma, y registra cada recurso en `RESOURCES COURSE/academy/catalog.json`.
5. El índice puede leer avance mediante `data-course-progress` o `course-resume.js` (`data-course-module`), manteniendo las claves de `localStorage` estables aunque cambie el título.
