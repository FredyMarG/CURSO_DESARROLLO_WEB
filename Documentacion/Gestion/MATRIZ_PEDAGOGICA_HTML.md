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

## 5. Evidencia de transferencia por módulo

Cada guía incluye una actividad de transferencia. La comprobación automatizada del editor cubre requisitos concretos de cada ejercicio. Para acreditar dominio se debe conservar el resultado de la actividad y contrastarlo con la evidencia indicada por la guía.

| Módulo | Evidencia que el estudiante debe producir |
| --- | --- |
| 01 | Comparación entre apertura directa y solicitud HTTP fallida, con las URL y el estado observado. |
| 02 | Contraste entre código anidado, árbol reparado por el navegador y resultado del validador. |
| 03 | Receta y glosario con justificación de las listas elegidas y comprobación de sublistas. |
| 04 | Recorrido de ida y vuelta entre documentos, con un fragmento y rutas bajo un prefijo. |
| 05 | Regiones y encabezados de un boletín y justificación de la selección de elementos. |
| 06 | La misma imagen en dos contextos, con alternativas de texto acordes a cada uno. |
| 07 | Diagnóstico independiente de la carga del vídeo y su pista. |
| 08 | Lectura de dos celdas identificando sus encabezados de fila y columna. |
| 09 | Asociación verificable entre etiquetas, controles y nombres de envío. |
| 10 | Evidencia de cuándo se envía una solicitud y explicación de por qué el destino revalida. |
| 11 | Comparación real de dos patrones declarativos con teclado, foco y contenido vecino. |
| 12 | Comparación del rol y la interacción por teclado antes y después de usar un botón nativo. |
| 13 | URL preferida y metadatos con justificación según su consumidor. |
| 14 | Archivo de imagen solicitado a distintos anchos y justificación de la política de carga. |
| 15 | Registro de fallos, herramienta de diagnóstico, corrección y nueva prueba. |

## 6. Contraste con la ejecución de los laboratorios

Rol de IA auditora y técnica. La evidencia local se puede repetir con `node --test scripts/html-labs.test.cjs`, Chrome y Node 22 o posterior. La prueba reproduce archivos de práctica por HTTP y consulta el DOM, la red y el árbol de accesibilidad de Chrome. Las instrucciones originales también incluyen actividades de edición, herramientas externas y transferencia cuyo resultado se debe acreditar por separado.

| Módulo | Competencia observada en Chrome | Evidencia de dominio pendiente |
| --- | --- | --- |
| 01 | Documento servido con HTTP 200, idioma español y árbol con título y párrafo. | Demostrar Emmet en VS Code y explicar el recorrido de DNS y HTTPS con un caso propio. |
| 02 | Reparación del anidamiento por Chrome y diferencia entre modo quirks y estándar. Texto UTF-8 intacto. | Ejecutar Nu Html Checker y explicar sus mensajes sobre el archivo roto y el corregido. |
| 03 | Encabezados, sublista, glosario y etiquetas visibles como texto. | Aplicar las opciones semánticas de citas, énfasis y fechas en un artículo nuevo. |
| 04 | Navegación por tres archivos, fragmento resuelto, destino de descarga disponible y cero respuestas erróneas. | Probar con un gestor de descargas y un conjunto diferente de rutas. |
| 05 | Roles de encabezado, navegación, contenido principal, complementario y pie en Chrome AX. | Justificar la selección de regiones y probar anuncios de navegación con lector de pantalla. |
| 06 | Carga de SVG y PNG, dimensiones y texto alternativo al romper una ruta. | Comparar una fotografía JPEG o WebP de uso real y justificar peso, formato y alternativa. |
| 07 | Reproducción de vídeo y audio, dos entradas WebVTT cargadas y documento incrustado aislado. | Validar la correspondencia temporal de toda la pista mediante revisión audiovisual. |
| 08 | Roles de tabla, encabezados de columna y fila, celda de datos, título y resumen. | Escuchar los encabezados al recorrer la tabla y comprobar el caso de dos niveles. |
| 09 | Tab llega al campo y al grupo de radio, y se comprueban la asociación de etiqueta y las opciones del datalist. | Probar la lista de sugerencias y variaciones de formulario con teclado y lector de pantalla. |
| 10 | Formulario vacío inválido, consulta GET y cuerpo POST registrados con el navegador. | Probar otros datos y explicar la validación de servidor con un caso de rechazo. |
| 11 | Exclusión de details y apertura y cierre del popover y del diálogo con teclado. | Comparar el comportamiento en otros navegadores y justificar el patrón elegido. |
| 12 | Tab y Enter activan el enlace de salto, el foco avanza al botón y Chrome expone nombres accesibles. | Escuchar anuncios y revisar contraste y recorridos completos en un lector real. |
| 13 | Título, canonical, cinco metadatos Open Graph y JSON-LD analizado. | Verificar los metadatos en una URL de publicación y explicar el alcance de cada consumidor. |
| 14 | Chrome seleccionó variantes distintas a 375 y 1366 px. La imagen diferida cargó al acercarla al viewport. | Evaluar densidad y red en un caso propio y explicar cuándo conviene cada prioridad. |
| 15 | Cuatro páginas del integrador cargadas bajo el prefijo del proyecto sin respuestas de error. | Validación de conformidad y despliegue real en GitHub Pages, con URL pública y SHA como evidencia. |

## 7. Separación entre calidad del curso, comprobaciones externas y dominio del estudiante

1. **Calidad técnica y pedagógica del curso (acreditada):** CI `46995126837` sobre `805925d` completada con éxito (Chrome HTML 493/493, laboratorios 18/18, regresión Git 1427/1427, frontend Windows y Ubuntu). los 15 módulos, 15 guías, 15 ejercicios, 15 laboratorios, 4 proyectos y 3 evaluaciones cuentan con verificación automatizada en Chrome (`browser-smoke.cjs --html` y `html-labs.test.cjs`), validación de enlaces, catálogo, sintaxis y conformidad Nu Html Checker (`0` errores en las `12` páginas de solución de los 4 proyectos, `HTML/index.html`, `M11` y `M15`).
2. **Actividades personales del estudiante (no equivalen a defectos del curso):** la columna *Evidencia de dominio pendiente* de la §6 describe las prácticas que cada estudiante debe ejecutar por sí mismo (Emmet en VS Code, lectura personal de Nu Html Checker, creación de artículos, fotografías propias, validación de servidor con backend real en cursos posteriores) para demostrar su dominio individual.
3. **Comprobaciones externas del propietario (`HTML-A05`):**
   - **Narrador de Windows (`Ctrl + Windows + Enter`):** servir el repositorio por HTTP local (`npx serve` o Live Server), abrir `HTML/index.html`, `HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html`, `HTML/Laboratorios/Intermedio/08-lab-tabla-comparativa-con-scope/index.html`, `HTML/Laboratorios/Avanzado/12-lab-recorrido-teclado-y-nombres-accesibles/index.html` y `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/index.html`. Recorrer con `Tab` / `Mayús+Tab`, navegar por encabezados (`H`), regiones (`D`) y tablas (`T`), y confirmar que se anuncian regiones (`banner`, `navigation`, `main`, `complementary`, `contentinfo`), encabezados de tabla (`scope`), etiquetas de formulario, estado del diálogo modal (`orientacion`) y retorno de foco al cerrarlo con `Esc`.
- **Publicación de ensayo en GitHub Pages (RESUELTA el 2026-12-02):** desplegado en `https://fredymarg.github.io/CURSO_DESARROLLO_WEB/` mediante `.github/workflows/pages.yml` (run `47001433167`, SHA `b411baf5c6c3464d84b531d7e6050b57118db65c`, `completed / success`). Verificado por HTTPS (`200 OK`, `0` errores `404`): `index.html`, `HTML/index.html`, `HTML/Documentacion/index.html`, `docs-data.js`, `academy.css`, `academy.js`, las `4` páginas de `HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/`, `flores.mp4` (`1.128.375` bytes reales Git LFS), `dos-tonos.wav` (`32.044` bytes) y `flores-es.vtt` (`63` bytes).
   - **Audición pendiente del propietario:** queda únicamente la comprobación auditiva física con Narrador de Windows / NVDA.

## Conciliación con temario frontend del propietario — 2026-12-12

Base `16d5d994f6406cefafa609f8f7bff6d5dbbeacb8`. Bloques 1–3: introducción (01), estructura (02–05), imágenes (06), audio/vídeo/externos (07), optimización adaptativa (14). Los títulos de las clases de los bloques 1–2 no fueron suministrados, por lo que no se acredita equivalencia individual. Conservar tablas, formularios, interacción nativa, accesibilidad, SEO y publicación (08–15). Verificar demostraciones reales de medios locales, subtítulos y páginas externas, y uso de rutas relativas. No se declara nuevo cierre ni se reabren componentes aprobados sin brecha demostrada.
