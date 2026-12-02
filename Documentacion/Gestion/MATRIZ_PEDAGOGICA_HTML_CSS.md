# Matriz pedagógica HTML y CSS — alcance V1.0

Rol: IA pedagógica y técnica. Base: `a60344b5aeebec4dc0dd93bef2aed03af5c2d98c` (actualizada tras homologación sin prefijos `M01`–`M18` y auditoría del Módulo `01`). Git permanece cerrado. Esta matriz fija el itinerario, registra la auditoría individual de prerrequisitos del módulo modelo y conserva explícitamente como pendientes los módulos `02`–`18`.

## 1. Itinerario oficial de 18 módulos (3 niveles)

| Módulo | Nivel | Competencias y contenidos | Evidencia práctica |
|---|---|---|---|
| `01. Introducción al desarrollo web` | Fundamentos | Internet, Web, cliente-servidor, frontend/backend, IP/DNS, URL, HTTP/HTTPS (1.1/2/3), métodos y estados (`200/201/204/304/404`), HTML/CSS/JS, navegador, renderizado, organización, VS Code + Live Server, `file://` vs HTTP, DevTools | Crear y servir una página mínima con Live Server, inspeccionar petición HTTP en DevTools y diagnosticar `404` |
| `02. HTML básico` | Fundamentos | Qué es HTML, sintaxis, apertura/cierre, elementos vacíos, atributos, anidamiento, doctype, `html`/`head`/`body`, metadatos, UTF-8, viewport, títulos, párrafos, comentarios, listas, enlaces, rutas relativas/absolutas, validación, Emmet | Documento válido con rutas locales |
| `03. HTML semántico y accesibilidad` | Fundamentos | Semántica, jerarquía de encabezados, landmarks (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), `div`/`span`, texto semántico, enlaces accesibles, teclado, `details`/`summary`, ARIA básica, SEO básico, obsoletos | Sitio semántico navegable por teclado |
| `04. Multimedia y tablas` | Fundamentos | Imágenes (`src`, `alt`, `width`, `height`), formatos, `figure`/`figcaption`, SVG básico, audio, vídeo, controles, subtítulos, `iframe`, tablas (`caption`, `thead`/`tbody`, `th`/`td`, `colspan`/`rowspan`), accesibilidad | Página multimedia y tabla con encabezados |
| `05. Fundamentos de CSS` | Fundamentos | Qué es CSS, vinculación, sintaxis, selectores básicos, combinadores, selectores de atributos, cascada, especificidad, herencia, orden, valores iniciales/heredados, custom properties básicas, `:hover`/`:focus`/`:focus-visible`/`:checked`, estilos del navegador, reset/normalización, DevTools | Predecir y depurar estilos en conflicto |
| `06. Modelo de caja y unidades` | Fundamentos | Cajas, `content`, `padding`, `border`, `margin`, `box-sizing`, dimensiones y límites, unidades absolutas/relativas (`%`, `em`, `rem`, viewport), tamaños intrínsecos, colapso de márgenes, flujo normal `block`/`inline` | Calcular y comprobar dimensiones |
| `07. Tipografía y estilos visuales` | Fundamentos | Familias, fuentes locales, `@font-face`, tamaño, peso, `line-height`, espaciado, alineación, decoración, colores (`RGB`, hex, `HSL`, transparencia), fondos, gradientes, bordes, sombras, legibilidad, contraste, jerarquía | Estilizar sitio personal |
| `08. Formularios accesibles` | Intermedio | `form`, `label`, `input` y tipos, `button`, `textarea`, `select`/`option`/`optgroup`, `datalist`, `fieldset`/`legend`, `name`/`value`, `autocomplete`, `GET`/`POST`, `action`, validación nativa (`required`, `pattern`, `minlength`, `maxlength`), estados visuales y mensajes comprensibles | Formulario accesible sin JS |
| `09. Flujo y posicionamiento` | Intermedio | Flujo normal, `display` (`block`, `inline`, `inline-block`, `none`), `visibility`, `float`/`clear`, `position` (`static`, `relative`, `absolute`, `fixed`, `sticky`), `containing block`, `z-index`, `stacking context`, `overflow`, `outline`, `object-fit`/`object-position`, flujo de texto | Diagnosticar solapamientos |
| `10. Selectores avanzados` | Intermedio | Combinadores avanzados, pseudoclases estructurales (`:first-child`, `:last-child`, `:nth-child`, `:nth-of-type`), `:not`, `:is`, `:where`, `:has`, pseudoelementos (`::before`, `::after`, `::selection`, `::first-letter`, `::first-line`), especificidad avanzada, estados accesibles | Estados de componentes sin JS |
| `11. Flexbox` | Intermedio | Modelo unidimensional, contenedor e hijos, ejes, `flex-direction`, `justify-content`, `align-items`, `align-content`, `align-self`, `gap`, `flex-wrap`, `flex-flow`, `flex-basis`, `flex-grow`, `flex-shrink`, `flex`, `order`, tamaños mínimos, orden visual vs DOM | Navegación y tarjetas flexibles |
| `12. CSS Grid` | Intermedio | Modelo bidimensional, contenedor/elementos, filas/columnas, tracks y líneas, `grid-template`, `fr`, `repeat`, `minmax`, `gap`, `grid-row`/`grid-column`, `grid-template-areas`, grid explícito/implícito, auto-placement, `dense`, `auto-fit`/`auto-fill`, alineación, `subgrid`, Flexbox vs Grid | Composición bidimensional |
| `13. Responsive Design` | Intermedio | Viewport, mobile first, desktop first, breakpoints por contenido, media queries, unidades relativas, contenedores fluidos, Flexbox y Grid responsive, imágenes flexibles, `picture`/`source`, `srcset`/`sizes`, lazy loading, multimedia y navegación adaptable, pruebas multi-tamaño | Sitio comercial adaptable |
| `14. CSS moderno y funciones` | Avanzado | Custom properties avanzadas, respaldos, alcance/herencia, `@property`, `calc`, `min`, `max`, `clamp`, funciones modernas de color, `color-mix`, `filter`, `backdrop-filter`, máscaras, `clip-path`, compatibilidad y alternativas | Componentes fluidos y temas |
| `15. Transformaciones y animaciones` | Avanzado | `transform` (`translate`, `rotate`, `scale`, `skew`), `transform-origin`, 2D/3D, `perspective`, `transition`, timing functions, `@keyframes`, `animation`, estados, rendimiento, `prefers-reduced-motion`, animaciones vinculadas al desplazamiento cuando sean compatibles, alternativas progresivas | Animación con alternativa accesible |
| `16. Responsive avanzado` | Avanzado | Container queries (`container-type`, `container-name`), unidades de contenedor y modernas de viewport, `@supports`, propiedades lógicas, diseño fluido avanzado, componentes adaptables, mejora progresiva, compatibilidad | Componentes adaptables al contenedor |
| `17. Arquitectura CSS y Design Systems` | Avanzado | Organización de hojas, BEM, componentes reutilizables, design tokens, CSS nesting, cascade layers (`@layer`), temas, sistemas de espaciado y tipografía, componentes accesibles, consistencia, escalabilidad, mantenimiento, documentación | Biblioteca de componentes |
| `18. Calidad y publicación web` | Avanzado | Validación HTML/CSS, depuración, accesibilidad integral, compatibilidad, optimización de fuentes e imágenes, rendimiento, Core Web Vitals, organización final, hosting estático, HTTPS, GitHub Pages, verificación en producción | Publicar y verificar sitio estático |

## 2. Progresión y evaluación

- **Evaluación 01 — Fundamentos (tras `07`):** sitio personal semántico y estilizado usando exclusivamente `01`–`07` (sin Flexbox, Grid, animaciones ni JavaScript).
- **Evaluación 02 — Intermedio (tras `13`):** sitio comercial responsive, accesible y funcional con HTML y CSS (sin JavaScript ni técnicas avanzadas).
- **Evaluación 03 — Avanzado (tras `18`):** interfaz profesional con componentes reutilizables, diseño responsive, accesibilidad y optimización publicada en GitHub Pages.
- **Portafolio acumulativo (`01`–`18`):** cada etapa utiliza únicamente conocimientos previamente enseñados, con modalidades guiada, semiguiada y autónoma.

## 3. Auditoría obligatoria de prerrequisitos — `01. Introducción al desarrollo web` (consulta: `2026-12-02`)

| # | Tema interno | Conocimientos necesarios | Módulo | Orden | Competencia esperada | Ejemplo | Laboratorio | Ejercicio | Aplicación | Evaluación | Referencia oficial |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Internet y World Wide Web | Manejo básico de archivos/navegador | 01 | 1 | Diferenciar red TCP/IP de servicio Web | Diap. 2 | Lab 1 | Ej. 01 | Portafolio 01 | Eval. Fund. Q1 | MDN *How the Web works* |
| 2 | Cliente y servidor | Tema 1 | 01 | 2 | Describir ciclo petición-respuesta | Diap. 3 | Lab 1 | Ej. 01 | Portafolio 01 | Eval. Fund. + Práctica 6 | MDN *Client-server overview* |
| 3 | Frontend y backend | Temas 1–2 | 01 | 3 | Separar código en navegador vs servidor | Diap. 3 | Lab 4 | Ej. 01 | Portafolio 01 | Eval. Fund. + Práctica 7 | MDN *How the Web works* |
| 4 | Direcciones IP, dominios y DNS | Temas 1–2 | 01 | 4 | Explicar resolución recursiva, caché TTL y múltiples IPs (IPv4/IPv6) | Diap. 4 | Lab 1 | Ej. 01 | — | Eval. Fund. Q2 | MDN *What is a domain name / DNS* |
| 5 | Anatomía de una URL | Temas 1–4 | 01 | 5 | Identificar esquema, host, puerto, ruta, query y fragmento | Diap. 5 | Lab 2 + Diap. 11 | Ej. 01 | Portafolio 01 | Eval. Fund. Q3 + Práctica 4 | WHATWG *URL Standard* / MDN *What is a URL* |
| 6 | HTTP y HTTPS | Temas 2, 5 | 01 | 6 | Distinguir HTTP sin cifrar de HTTPS con TLS y comparar HTTP/1.1, HTTP/2 (binario/multiplexación) y HTTP/3 (QUIC) | Diap. 6 | Lab 3 | Ej. 02 | Portafolio 01 | Eval. Fund. + Práctica 3 | MDN *Overview of HTTP* / *Evolution of HTTP* (RFC 9110–9114) |
| 7 | Peticiones y respuestas | Tema 6 | 01 | 7 | Reconocer método/ruta/cabeceras en petición y estado/cabeceras/cuerpo en respuesta | Diap. 6 | Lab 3 | Ej. 02 | Portafolio 01 | Práctica 3–4 | MDN *HTTP Messages* |
| 8 | Métodos y códigos de estado | Temas 6–7 | 01 | 8 | Diferenciar `GET`/`POST`/`PUT`/`DELETE` y estados `200`, `201`, `204`, `304`, `404`, `500` | Diap. 7 | Lab 3 | Ej. 02 | Portafolio 01 | Eval. Fund. Q4 + Práctica 5 | MDN *HTTP response status codes* (RFC 9110) |
| 9 | Responsabilidades de HTML, CSS y JS | Tema 3 | 01 | 9 | Explicar estructura (HTML), presentación (CSS) e interactividad (JS) sin programar aún | Diap. 8 | Lab 4 | Ej. 01 | Portafolio 01 | Eval. Fund. Q5 + Práctica 7 | MDN *Getting started with the web* |
| 10 | Funcionamiento del navegador | Temas 6–9 | 01 | 10 | Describir descarga de recursos, análisis y ejecución | Diap. 9 | Lab 5 | Ej. 02 | Portafolio 01 | Eval. Fund. Q6 | MDN *How browsers work* |
| 11 | Introducción conceptual al renderizado | Temas 9–10 | 01 | 11 | Ordenar `DOM → CSSOM → Render Tree → Layout → Paint` sin exigir APIs del DOM | Diap. 9 | Lab 5 | Ej. 02 | — | Eval. Fund. Q6 | web.dev *Critical Rendering Path* |
| 12 | Organización de archivos | Manejo básico de carpetas | 01 | 12 | Estructurar `index.html`, `css/`, `js/`, `img/` en minúsculas y sin espacios | Diap. 10 | Lab 6 | Ej. 02 | Portafolio 01 | Práctica 1 | MDN *Dealing with files* |
| 13 | Configuración de VS Code | Tema 12 | 01 | 13 | Abrir carpeta de proyecto, activar Auto Save e instalar Live Server | Diap. 10 | Lab 5–6 | Ej. 02 | Portafolio 01 | Práctica 1–2 | VS Code Docs / Live Server |
| 14 | Primera página mínima | Temas 9, 12–13 | 01 | 14 | Crear `index.html` mínimo funcional para verificar flujo (sin profundizar aún en sintaxis) | Diap. 10 | Lab 6 | — | Portafolio 01 | Práctica 1 | WHATWG *HTML Living Standard* |
| 15 | Archivos locales y servidor HTTP | Temas 6, 12–14 | 01 | 15 | Usar Live Server (*Go Live* / `Port: 5500`, offline tras instalar) como vía principal, saber cuándo basta `file://` y conocer Python `http.server` como opción | Diap. 10 | Lab 6 | Ej. 02 | Portafolio 01 | Práctica 2, 8 | VS Code Live Server / MDN *Local testing server* |
| 16 | DevTools | Temas 7–8, 10, 15 | 01 | 16 | Abrir `F12` y revisar *Elements*, *Network* (`200`/`304`/`404`) y *Console* | Diap. 10 | Lab 5 | Ej. 02 | Portafolio 01 | Práctica 3, 5 | MDN *What are browser developer tools?* |
| 17 | Laboratorio y práctica integradora | Temas 1–16 | 01 | 17 | Integrar simulaciones seguras + comprobación real en Live Server y DevTools | Diap. 11–13 | Labs 1–6 | Ejs. 01–02 | Portafolio 01 | Eval. Fund. + Checklist 8 evidencias | Fuentes anteriores |

### Estado de tecnologías y estándares citados en Módulo `01`
- **Estándares vigentes:** HTML Living Standard (WHATWG), URL Standard (WHATWG), HTTP Semantics RFC 9110, HTTP/1.1 RFC 9112, HTTP/2 RFC 9113, HTTP/3 RFC 9114.
- **Características estables:** DevTools (*Elements*, *Network*, *Console*), servidor HTTP local (Live Server en VS Code / `python -m http.server`).
- **Compatibilidad limitada / experimental / obsoleta:** no se introducen características experimentales ni etiquetas/técnicas obsoletas en el Módulo `01` (reservado el tratamiento de HTML obsoleto al Módulo `03`).

## 4. Migración de carpetas previas

HTML básico → `02`/`03`/`08`; HTML avanzado → `02`/`03`/`04`/`08`; CSS básico → `05`/`06`/`07`; CSS avanzado → `05`/`09`/`10`/`15`/`17`; Formularios → `08`; Flexbox → `11`; Grid → `12`; Animaciones → `15`; Funciones avanzadas → `14`/`15`/`16`; Responsive → `13`/`16`; Hosting → `01`/`18`. Conservar rutas previas hasta verificar todas sus referencias.
