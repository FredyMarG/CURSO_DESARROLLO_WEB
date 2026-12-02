# Guía de Construcción — Proyecto 02: Portal académico multimedia y formularios

## Objetivo
Combinar imágenes accesibles, multimedia con pistas WebVTT, tablas de datos con `scope` y formularios con validación nativa sin JavaScript.

## Etapas de trabajo
1. Crea `portal-academico/` con `index.html`, `clases.html` e `inscripcion.html`.
2. En `index.html`, añade una galería `<figure>` con dimensiones explícitas y una tabla de horarios (`caption`, `thead`, `tbody`, `tfoot`, `th scope`).
3. En `clases.html`, configura `<video controls preload="metadata">` con `<track kind="subtitles">` y transcripción en `<details>`.
4. En `inscripcion.html`, agrupa los campos en `<fieldset>`/`<legend>`, asocia cada `<label for>` y aplica `required`, `minlength`, `pattern` y `min`/`max`.
5. Verifica en Live Server y DevTools que la navegación, subtítulos y validación nativa funcionan sin errores.
