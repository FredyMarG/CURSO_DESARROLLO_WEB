# Plantilla Maestra del Curso (`RESOURCES COURSE/plantilla/` y `RESOURCES COURSE/`)

Guía única y centralizada para crear **cualquier curso, módulo, centro de documentación, ejercicio, laboratorio, proyecto o evaluación** reutilizando los recursos compartidos de `RESOURCES COURSE/` sin duplicar CSS, JavaScript, fuentes ni iconos.

---

## Arquitectura centralizada de `RESOURCES COURSE/`

| Ubicación | Responsabilidad |
|---|---|
| `assets/fonts/` | Tipografía local única (`outfit-latin.woff2`) y su licencia (`OFL-Outfit.txt`) |
| `assets/icons/` | Iconos SVG sólidos sin fondo (`html5.svg`, `css3.svg`, `git.svg`, `github.svg`, `js.svg`, `node.svg`, `portal-home.svg`, `ui-*.svg`) y `ATRIBUCIONES.md` |
| `plantilla/tech-themes.css` | Tokens cromáticos por tecnología (`data-tech="git"`, `"html"`, `"css"`, `"js"`, `"node"`) y puente para presentaciones (`slides-engine.css`) |
| `plantilla/academy-card-labels.css` | Tipografía compartida, fondo ambiental, tarjetas (`.hc-card-*` / `.academy-card-*`) y cápsulas de nivel (`Fundamentos`, `Intermedio`, `Avanzado`) |
| `plantilla/academy-portal.css` | Estructura común de índices de cursos, ejercicios y evaluaciones (`.academy-portal-main`, `.course-module-grid`) |
| `plantilla/academy-practice.css` | Banner superior, distribución horizontal (`.hc-horizontal-grid`), pistas, solucionarios plegados y estilos `.hc-hud` |
| `plantilla/slides-engine.css/js` | Motor de diapositivas, `Modo Guía` / `Diapositivas`, índice rápido y atajos |
| `plantilla/docs-switcher.js` & `docs-data-generator.js` | Visor Markdown offline con búsqueda y generador de `docs-data.js` desde `apuntes/*.md` |
| `academy/course-hud.js` | Barra progresiva secuencial (`window.ACADEMY_HUD_SEQUENCE` o secuencia por defecto) |
| `academy/course-resume.js` | Persistencia de último módulo visitado (`data-course-module`, `data-course-resume-key`) |
| `academy/catalog.json` | Catálogo único de documentación, ejercicios y proyectos validado por `scripts/validate-catalog.cjs` |
| `portal/app.js` & `portal/style.css` | Portal principal, menú lateral retráctil (`PORTAL_NAV_ITEMS`), búsqueda y filtros |

**Regla de oro:** no duplicar hojas CSS, fuentes, iconos ni controladores generales dentro de un curso; solo deben vivir dentro de cada curso sus datos propios, simuladores pedagógicos particulares y contenidos de aprendizaje.

---

## Cómo crear un curso o módulo nuevo sin duplicar componentes

1. **Índice del curso:** copia `curso-index-template.html`, enlaza `tech-themes.css`, `academy-card-labels.css`, `academy-portal.css` y `academy/course-resume.js`, y configura `data-tech="html|css|js|node|git"` en `<body>`.
2. **Módulo / Diapositivas:** copia `modulo-template.html` (ya incluye `slides-engine.*`, `course-polish.*`, `tech-themes.css` y `academy-card-labels.css` sin CDN).
3. **Documentación:** copia `documentacion-template.html` y `guia-apuntes-template.md` en `Documentacion/apuntes/`, y ejecuta:
   ```powershell
   node "RESOURCES COURSE/plantilla/docs-data-generator.js" NUEVO_CURSO/Documentacion
   ```
4. **Ejercicios, Laboratorios, Proyectos y Evaluaciones:** enlaza `tech-themes.css`, `academy-card-labels.css`, `academy-practice.css` y `academy/course-hud.js`, usando `.hc-horizontal-grid` y `<details data-hc-solution>` para soluciones separadas.
5. **Catálogo, Portal y Pruebas:** registra las nuevas entradas en `RESOURCES COURSE/academy/catalog.json` (con `difficulty`: `Básico`, `Intermedio` o `Avanzado`), añádelas en `RESOURCES COURSE/portal/app.js` y verifica:
   ```powershell
   node scripts/check-links.cjs
   node scripts/validate-catalog.cjs
   node scripts/check-frontend-syntax.cjs
   node scripts/browser-smoke.cjs --git --htmlcss
   ```

## Adoptar el estándar en un curso

1. Copia `curso-index-template.html` como `index.html` del curso. Ajusta las rutas del CSS y del script compartidos hacia `RESOURCES COURSE/`. La ruta de aprendizaje explica primero las dependencias. La lista de módulos solo contiene módulos, en orden consecutivo. Documentación, ejercicios, laboratorios, proyectos y evaluaciones se enlazan desde la navegación.
2. Clasifica cada módulo con `Fundamentos`, `Intermedio` o `Avanzado`. Usa `class="course-level"` y `data-level` con el nombre en minúsculas. Incluye motivo, requisitos previos, primer ejemplo, práctica y siguiente paso en su presentación.
3. Prepara dos recursos por módulo: presentación interactiva (`index.html`) y guía Markdown (`apuntes/*.md`), enlazados en ambos sentidos y con `docs-data.js` regenerado.
4. Para ejercicios y proyectos, separa pistas progresivas en 4 niveles del solucionario, usa modalidades guiada, semiguiada y autónoma, y registra cada recurso en `RESOURCES COURSE/academy/catalog.json`.
5. El índice puede leer avance mediante `data-course-progress` o `course-resume.js` (`data-course-module`), manteniendo las claves de `localStorage` estables aunque cambie el título.
