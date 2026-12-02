# Matriz Pedagógica y de Competencias — Curso Completo de HTML

> **Rol:** IA pedagógica y técnica  
> **Estándar:** Estándar Maestro de Calidad  
> **Curso:** `HTML/` (`15` módulos, `15` guías Markdown, `15` ejercicios, `15` laboratorios, `3` proyectos de nivel + `1` proyecto integrador final, `3` evaluaciones integrales por nivel).  
> **Identidad visual:** `data-tech="html"` (`#f97316`), icono `html5.svg`, tipografía local `Outfit`, reutilización total de `RESOURCES COURSE/`.

## 1. Estructura de niveles y progresión

| Nivel | Módulos | Enfoque pedagógico | Cierre de nivel |
| --- | --- | --- | --- |
| **Nivel 1 · Fundamentos** | `01` a `05` | Web, cliente-servidor, sintaxis HTML5, textos/listas, enlaces/rutas y semántica estructural | Evaluación Fundamentos + Proyecto 01 (Sitio informativo personal) |
| **Nivel 2 · Intermedio** | `06` a `10` | Imágenes/figuras, audio/vídeo/`iframe`, tablas de datos accesibles, formularios y validación nativa sin JS | Evaluación Intermedio + Proyecto 02 (Portal académico multimedia y formularios) |
| **Nivel 3 · Avanzado** | `11` a `15` | Interacción nativa (`details`, `dialog`, `popover`), WCAG/ARIA, metadatos/SEO, rendimiento (`picture`/`srcset`) y publicación | Evaluación Avanzado + Proyecto 03 (Portal documental) + Proyecto 04 (Integrador Final HTML) |

## 2. Matriz detallada por módulo (15 módulos)

| Módulo | Nivel | Temas obligatorios cubiertos | Guía Markdown | Ejercicio | Laboratorio | Competencia verificable |
| --- | --- | --- | --- | --- | --- | --- |
| **01. Introducción al desarrollo web** | Fundamentos | Internet, WWW, cliente/servidor, DNS, dominios, hosting, URL, HTTP/HTTPS, navegadores, HTML vs CSS vs JS, VS Code, Live Server, DevTools, organización, primera página | `01-introduccion-desarrollo-web.md` | `01-primera-pagina-y-devtools` | `01-lab-entorno-vscode-y-live-server` | Crear proyecto organizado, abrirlo con Live Server e inspeccionar DOM y red en DevTools. |
| **02. Sintaxis y estructura HTML** | Fundamentos | Qué es HTML, HTML5, etiquetas, elementos, atributos, elementos vacíos, anidamiento, `DOCTYPE`, `html`, `head`, `body`, `title`, `meta`, `charset`, `lang`, comentarios, indentación, validación | `02-sintaxis-y-estructura-html.md` | `02-estructura-base-y-metadatos` | `02-lab-documento-html5-valido` | Construir documentos HTML5 válidos sin errores de anidamiento ni codificación. |
| **03. Textos y listas** | Fundamentos | Encabezados `h1`–`h6`, jerarquía, `p`, `br`, `hr`, `strong`/`em`, `blockquote`/`q`/`cite`, `abbr`, `time`, `code`/`pre`, entidades, `ol`, `ul`, `dl`/`dt`/`dd`, listas anidadas | `03-textos-y-listas.md` | `03-jerarquia-de-textos-y-listas` | `03-lab-articulo-tecnico-y-glosario` | Estructurar artículos técnicos y glosarios con jerarquía tipográfica y listas semánticas. |
| **04. Enlaces y rutas** | Fundamentos | `a`, `href`, rutas relativas/absolutas, navegación multipágina, fragmentos `#id`, externos, `mailto:`, `tel:`, `download`, `target`, `rel="noopener noreferrer"`, seguridad y accesibilidad | `04-enlaces-y-rutas.md` | `04-navegacion-y-rutas-relativas` | `04-lab-sitio-multipagina-enlazado` | Conectar páginas locales con rutas relativas robustas, anclas y textos de enlace descriptivos. |
| **05. HTML semántico** | Fundamentos | Semántica, `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `address`, `div`, `span`, jerarquía documental, regiones accesibles, estructura vs presentación | `05-html-semantico.md` | `05-maquetado-semantico-completo` | `05-lab-landing-semantica-accesible` | Diseñar páginas completas usando regiones semánticas sin abusar de `div`. |
| **06. Imágenes y figuras** | Intermedio | `img`, `src`, `alt`, `width`, `height`, JPEG, PNG, WebP, AVIF, SVG, `figure`, `figcaption`, imágenes decorativas vs informativas, accesibilidad | `06-imagenes-y-figuras.md` | `06-galeria-con-figure-y-alt` | `06-lab-optimizacion-y-formatos-de-imagen` | Elegir formato adecuado, reservar dimensiones contra CLS y redactar `alt` contextual. |
| **07. Audio, vídeo e integración** | Intermedio | `audio`, `video`, `source`, `track`, `controls`, `muted`, `loop`, `preload`, `poster`, subtítulos WebVTT, transcripciones, `iframe`, `title`, `sandbox`, `allow`, recursos locales | `07-audio-video-e-integracion.md` | `07-reproductor-multimedia-y-subtitulos` | `07-lab-medios-locales-y-pistas-vtt` | Integrar multimedia accesible local y contenidos embebidos con `sandbox` y `title`. |
| **08. Tablas de datos** | Intermedio | `table`, `caption`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `scope`, `colspan`, `rowspan`, `colgroup`/`col`, tablas complejas (`headers`), datos vs layout | `08-tablas-de-datos.md` | `08-tabla-academica-accesible` | `08-lab-tabla-comparativa-con-scope` | Construir tablas de datos simples y complejas navegables por lectores de pantalla. |
| **09. Formularios y controles** | Intermedio | `form`, `label`, `input` (tipos), `textarea`, `select`, `option`, `optgroup`, `datalist`, `button`, `fieldset`, `legend`, `name`, `value`, `placeholder`, `autocomplete`, `disabled`, `readonly` | `09-formularios-y-controles.md` | `09-formulario-de-registro-semantico` | `09-lab-encuesta-con-fieldset-y-datalist` | Asociar cada control a su `label` y agrupar campos lógicamente con `fieldset`/`legend`. |
| **10. Envío y validación nativa** | Intermedio | `action`, `method` (`GET`/`POST`), `enctype`, `required`, `pattern`, `minlength`, `maxlength`, `min`, `max`, `step`, validación nativa, inspección en DevTools, límites frente al servidor (sin JS ni backend) | `10-envio-y-validacion-nativa.md` | `10-validacion-nativa-sin-javascript` | `10-lab-inspeccion-get-post-y-restricciones` | Configurar envío y restricciones nativas en HTML y explicar por qué el servidor debe revalidar. |
| **11. Interacción nativa** | Avanzado | `details`, `summary`, `dialog`, `popover`, `popovertarget`, atributos declarativos, compatibilidad, accesibilidad, frontera entre HTML puro y JavaScript | `11-interaccion-nativa.md` | `11-componentes-interactivos-nativos` | `11-lab-acordeon-dialog-y-popover-nativos` | Implementar reveladores y `popover` declarativos sin JS y delimitar cuándo `dialog` requiere JS. |
| **12. Accesibilidad integral** | Avanzado | WCAG (POUR), HTML semántico accesible, nombres accesibles, teclado y orden de foco, regiones, lectores de pantalla, ARIA (`role`, `aria-*` solo si falta nativo), auditorías | `12-accesibilidad-integral.md` | `12-auditoria-y-correccion-wcag` | `12-lab-recorrido-teclado-y-nombres-accesibles` | Auditar y corregir un documento HTML para navegación por teclado y lector de pantalla. |
| **13. Metadatos y SEO** | Avanzado | `title`, `meta description`, `robots`, `canonical`, Open Graph (`og:*`), jerarquía, enlaces descriptivos, datos estructurados (JSON-LD introductorio), SEO técnico vs contenido | `13-metadatos-y-seo.md` | `13-metadatos-seo-y-open-graph` | `13-lab-cabecera-seo-y-datos-estructurados` | Configurar cabeceras completas de indexación, compartición social y estructura semántica. |
| **14. Rendimiento y buenas prácticas** | Avanzado | `picture`, `srcset`, `sizes`, `loading="lazy"`, `decoding="async"`, `fetchpriority`, dimensiones, carga de recursos, externos, seguridad (`rel`, `sandbox`), obsoletos, mantenibilidad | `14-rendimiento-y-buenas-practicas.md` | `14-imagenes-responsivas-y-carga` | `14-lab-picture-srcset-y-prioridad-de-carga` | Optimizar entrega de imágenes adaptativas y auditar HTML para eliminar elementos obsoletos. |
| **15. Validación y publicación web** | Avanzado | Validadores HTML, detección de errores, enlaces rotos, DevTools/Lighthouse, pruebas de accesibilidad y navegación, organización, publicación estática, GitHub Pages, HTTPS, verificación y mantenimiento | `15-validacion-y-publicacion-web.md` | `15-validacion-y-preparacion-publicacion` | `15-lab-auditoria-final-y-github-pages` | Validar íntegramente un proyecto HTML multipágina y dejarlo listo para publicación HTTPS en GitHub Pages. |

## 3. Evaluaciones y proyectos integradores

- **Evaluación de Fundamentos (`Evaluaciones/fundamentos.html`)**: cubre M01–M05 (comprensión, diagnóstico de anidamiento/rutas, corrección semántica y aplicación práctica).
- **Evaluación de Intermedio (`Evaluaciones/intermedio.html`)**: cubre M06–M10 (selección de formatos, accesibilidad en multimedia/tablas, diseño de formularios y validación nativa GET/POST).
- **Evaluación de Avanzado (`Evaluaciones/avanzado.html`)**: cubre M11–M15 (frontera HTML vs JS, WCAG/ARIA, SEO técnico, `picture`/`srcset` y publicación estática).
- **Proyectos (`Proyectos/`):**
  - `01-sitio-informativo-personal` (Fundamentos)
  - `02-portal-academico-multimedia-y-formularios` (Intermedio)
  - `03-portal-documental-accesible-y-seo` (Avanzado)
  - `04-proyecto-integrador-final-html` (Proyecto integrador final multipágina sin CSS, listo para reutilizarse como base en el futuro curso CSS).

## 4. Criterios de dominio (12 criterios del Estándar Maestro)

Cada módulo exige que el estudiante pueda: explicar con palabras propias, comprender el funcionamiento interno del navegador/DOM, usar la etiqueta/atributo correctamente, saber cuándo usarlo y cuándo no, predecir el resultado, diagnosticar y resolver errores, comparar alternativas, justificar decisiones, aplicar en proyecto, resolver situaciones nuevas, comprobar accesibilidad básica y verificar validez del documento.
