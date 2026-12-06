# Guía de Construcción — Proyecto 02: Portal académico multimedia y formularios

## Objetivo
Combinar imágenes accesibles, multimedia con pistas WebVTT, tablas de datos con `scope` y formularios con validación nativa sin JavaScript.

## Etapas de trabajo
1. Crea `portal-academico/` con `index.html`, `clases.html` e `inscripcion.html`.
2. En `index.html`, añade una galería `<figure>` con dimensiones explícitas y una tabla de horarios (`caption`, `thead`, `tbody`, `tfoot`, `th scope`).
3. En `clases.html`, configura `<video controls preload="metadata">` con `<track kind="subtitles">` y transcripción en `<details>`.
4. En `inscripcion.html`, agrupa los campos en `<fieldset>`/`<legend>`, asocia cada `<label for>` y aplica `required`, `minlength`, `pattern` y `min`/`max`.
5. Verifica en Live Server y DevTools que la navegación, subtítulos y validación nativa funcionan sin errores.

## Solución guiada y evidencias

Abre la [portada de referencia](../solucion/index.html) desde un servidor HTTP local. En la figura, contrasta la alternativa con la información visual, y comprueba que las dimensiones declaradas conservan la proporción del SVG. En la tabla, identifica los encabezados de la celda que contiene las 10:00. Ve a Clases, activa la pista y registra su solicitud en Red por separado de la petición de vídeo. Desde Inscripción, prueba el alias `Ana` con 5 plazas y registra el bloqueo. Repite con `ana`, 2 plazas y una clase elegida. La URL debe incluir los tres campos. La referencia usa GET para mostrar la consulta y trabaja con datos ficticios.

Para la modalidad semiguiada, cambia los horarios y añade una clase sin perder los encabezados ni el vínculo con el formulario. En modalidad autónoma, diseña un portal para otro centro, elige los medios y entrega los casos de prueba de la [rúbrica](../rubrica.json).
