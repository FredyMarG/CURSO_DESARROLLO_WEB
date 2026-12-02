# Guía de Construcción — Proyecto Integrador Final HTML5

## Objetivo
Demostrar dominio integral de los 15 módulos de HTML5 construyendo un sitio multipágina de 4 páginas en HTML puro (sin CSS ni JavaScript).

## Etapas de trabajo
1. **Estructura:** crea `sitio-final-html/` con `index.html`, `catalogo.html`, `multimedia.html`, `inscripcion.html` y `recursos/`.
2. **Semántica y accesibilidad:** incluye enlace de salto, `lang="es"`, un solo `<main>`, landmarks completos y recorrido íntegro por teclado (`Tab`).
3. **Metadatos y rendimiento:** configura `title`, `description`, `robots`, `canonical`, Open Graph, `<picture>` con `fetchpriority="high"` en portada y `loading="lazy"` en secundarias.
4. **Datos, medios y formularios:** en `catalogo.html` incluye tabla con `caption` y `scope`; en `multimedia.html` incluye `<video>`/`<audio>` con `<track>` WebVTT y transcripción; en `inscripcion.html` incluye `<fieldset>`/`<legend>`, `datalist` y validación nativa `POST`.
5. **Validación y publicación:** verifica `0` enlaces rotos en Live Server y publica opcionalmente en GitHub Pages por HTTPS.
