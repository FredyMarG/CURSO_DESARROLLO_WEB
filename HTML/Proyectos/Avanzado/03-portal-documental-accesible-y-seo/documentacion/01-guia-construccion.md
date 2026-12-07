# Guía de Construcción — Proyecto 03: Portal documental accesible y SEO

## Etapas
1. Crea `portal-documental/` con `index.html` y `faq.html`.
2. Configura `title`, `meta description`, `robots`, `canonical`, `og:*` y JSON-LD.
3. Añade un enlace de salto `<a href="#contenido">` y verifica el recorrido por teclado.
4. Implementa `<details name="faq">`, `popover` y `<picture>` con `srcset` y `sizes`.

## Solución guiada y evidencias

Abre la [portada de referencia](../solucion/index.html). Activa el salto con Enter y verifica a qué elemento llega el foco. En la FAQ abre dos preguntas consecutivas y comprueba que solo una permanece abierta. Abre el panel de ayuda y ciérralo con Esc. En el código fuente, contrasta `canonical`, Open Graph y JSON-LD con el contenido visible. Las URL de ejemplo se sustituyen por las reales al publicar. En Red, compara los SVG solicitados en dos anchos con caché desactivada. Los descriptores `320w` y `640w` corresponden al ancho intrínseco de los archivos. `sizes` indica el ancho previsto en la página.

En modalidad semiguiada, sustituye las preguntas y metadatos para otra colección documental. En modalidad autónoma, parte de la [rúbrica](../rubrica.json) e incluye evidencias de teclado, selección de imágenes y coherencia entre metadatos y contenido.

## Evidencias por criterio

- c1 (25): apertura y cierre de acordeón y popover con teclado, registro del foco.
- c2 (30): recorrido Tab/Shift+Tab, salto, nombres accesibles y comprobación humana con lector de pantalla.
- c3 (25): cabecera coherente, JSON válido y URLs reales comprobadas si se publica; no garantiza indexación.
- c4 (20): selección de recursos en dos anchos, ausencia de obsoletos y comparación controlada sin asumir ahorro.
