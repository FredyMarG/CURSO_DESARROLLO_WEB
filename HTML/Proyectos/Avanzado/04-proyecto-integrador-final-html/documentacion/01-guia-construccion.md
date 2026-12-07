# Guía de Construcción — Proyecto Integrador Final HTML5

## Objetivo
Demostrar dominio integral de los 15 módulos de HTML5 construyendo un sitio multipágina de 4 páginas en HTML puro (sin CSS ni JavaScript).

## Etapas de trabajo
1. **Estructura:** crea `sitio-final-html/` con `index.html`, `catalogo.html`, `multimedia.html`, `inscripcion.html` y `recursos/`.
2. **Semántica y accesibilidad:** incluye enlace de salto, `lang="es"`, un solo `<main>`, landmarks completos y recorrido íntegro por teclado (`Tab`).
3. **Metadatos y rendimiento:** configura `title`, `description`, `robots`, `canonical`, Open Graph, `<picture>` con `fetchpriority="high"` en portada y `loading="lazy"` en secundarias.
4. **Datos, medios y formularios:** en `catalogo.html` incluye tabla con `caption` y `scope`. En `multimedia.html` incluye vídeo con pista WebVTT, audio y transcripción. En `inscripcion.html` incluye `<fieldset>`, `<legend>`, `datalist` y validación nativa. Usa GET para observar el envío ficticio en la solución estática. Para demostrar POST, usa un servidor de prácticas que admita ese método.
5. **Validación y publicación:** verifica `0` enlaces rotos en Live Server y publica opcionalmente en GitHub Pages por HTTPS.

## Solución navegable y evidencias

Abre [la portada de referencia](../solucion/index.html) desde un servidor HTTP local. Conserva el árbol del curso mientras revisas sus recursos compartidos. Para trasladar tu solución a otro repositorio, copia los recursos que utilices a tu propio directorio y actualiza las rutas.

| Página | Verificación | Evidencia |
| --- | --- | --- |
| Portada | Usa Tab para llegar al enlace de salto, actívalo y continúa al contenido. Abre el bloque de preguntas con teclado. | Registra el destino del salto y el estado del bloque antes y después. |
| Catálogo | Confirma el título de la tabla y contrasta los valores de las filas con el total. | Explica cómo `scope` relaciona cada encabezado con sus celdas. |
| Recursos visuales | Reproduce el vídeo, activa la pista, lee la nota incrustada y abre la página independiente del catálogo. | Registra el instante en que aparece el texto y comprueba la entrega del vídeo y de la pista en la pestaña Red. |
| Inscripción | Intenta enviar con los campos vacíos y repite con un alias ficticio y un número entre 1 y 10. | Comprueba el mensaje del navegador y los nombres de la consulta GET. La página estática no guarda inscripciones. |

Para la variante semiguiada, conserva la navegación y reemplaza la tabla y los textos por un catálogo de tu interés. Para la variante autónoma, reconstruye el sitio a partir de la rúbrica. Añade la configuración de metadatos para tu URL real, imágenes adaptativas con variantes propias y una demostración POST en un servidor de prácticas.

## Evidencias por criterio

- c1 (20): cuatro páginas, informe del validador y estructura semántica.
- c2 (30): reproducción real y pista, encabezados de tabla, casos válidos e inválidos del formulario con datos ficticios.
- c3 (25): recorrido de teclado, foco y nombres; registrar Narrador/NVDA por separado.
- c4 (25): coherencia SEO, selección de imágenes, comprobación de rutas bajo prefijo y estados HTTP. Si se publica, registrar URL y SHA desplegado; si no, declarar modalidad local.
