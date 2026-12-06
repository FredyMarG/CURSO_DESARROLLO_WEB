# 14. Rendimiento y buenas prácticas

- **Nivel:** Avanzado
- **Prerrequisitos:** Módulos 06 y 13 (imágenes y metadatos).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Servir imágenes adaptativas según pantalla, formato y densidad mediante `<picture>`, `srcset` y `sizes`.
2. Optimizar carga con `loading="lazy"`, `decoding="async"` y `fetchpriority="high"`.
3. Auditar recursos externos, seguridad básica y eliminar **elementos obsoletos** (`<font>`, `<center>`, `<marquee>`, atributos `align`/`bgcolor`).

## Imágenes responsivas con `<picture>`, `srcset` y `sizes`
```html
<!-- Cambio de formato moderno con respaldo y ajuste por ancho de pantalla -->
<picture>
    <source srcset="hero-1200.avif 1200w, hero-600.avif 600w"
            sizes="(max-width: 700px) 100vw, 700px"
            type="image/avif">
    <source srcset="hero-1200.webp 1200w, hero-600.webp 600w"
            sizes="(max-width: 700px) 100vw, 700px"
            type="image/webp">
    <img src="hero-600.jpg"
         alt="Mesa de trabajo de desarrollo web"
         width="1200" height="675"
         fetchpriority="high"
         decoding="async">
</picture>

<!-- Imagen secundaria fuera de la vista inicial: carga diferida -->
<img src="galeria-02.webp" alt="Esquema de proyecto" width="600" height="400" loading="lazy" decoding="async">
```
- **Regla de oro:** **NO** pongas `loading="lazy"` en la imagen principal visible arriba al cargar (*hero*/LCP); resérvalo para imágenes inferiores y considera `fetchpriority="high"` si la imagen crítica lo justifica.

## Elementos y atributos no conformes en HTML moderno
| Obsoleto | Reemplazo correcto |
| --- | --- |
| `<font>`, `<center>`, `bgcolor`, `align` | HTML semántico + CSS en el curso correspondiente |
| `<marquee>`, `<blink>` | Evitar movimiento automático sin control |
| `<frame>`, `<frameset>` | Documento semántico con navegación; `<iframe>` solo para contenido incrustado cuando proceda |

## Laboratorio y ejercicio asociados
- **Laboratorio 14:** `HTML/Laboratorios/Avanzado/14-lab-picture-srcset-y-prioridad-de-carga/index.html`
- **Ejercicio 14:** `HTML/Ejercicios/Avanzado/14-imagenes-responsivas-y-carga/index.html`

## Actividad de transferencia

Abre una página de prueba con dos tamaños de la misma imagen en `srcset`. Desactiva temporalmente la caché de DevTools, cambia el ancho y recarga. Comprueba qué archivo solicita el navegador y compara su tamaño.

**Evidencia de dominio.** Relaciona la elección con el tamaño previsto de presentación, la densidad de píxeles y las opciones del navegador. Justifica por qué reservar dimensiones y cuándo aplazar una imagen secundaria.

## Hoja de referencia

`srcset` describe los candidatos, `sizes` indica el espacio previsto y `picture` permite cambiar la fuente por condiciones. La selección también depende de la densidad de píxeles y las decisiones del navegador.

## Comprobación práctica

Compara las solicitudes del laboratorio con caché desactivada. Cambia la densidad manteniendo el mismo ancho de vista y explica qué recurso se solicita. Revisita la página y comprueba cuándo se carga la imagen que queda fuera del área visible.

## Solucionario separado

- **Selección `srcset`:** al aumentar la densidad (`devicePixelRatio = 2`), el navegador puede solicitar la variante de mayor ancho `w` aunque el ancho CSS en pantalla no cambie.
- **Carga diferida:** la imagen secundaria con `loading="lazy"` puede aplazarse hasta que el desplazamiento se acerca a su posición, según el navegador.

## Medición controlada de recursos

Usa los activos reales del laboratorio; los nombres hero del ejemplo requieren archivos propios. Abre Red, desactiva caché y fija ancho y densidad. Recarga, inspecciona currentSrc en las propiedades del elemento y registra URL, bytes y duración. Repite con otro ancho o densidad. Compara una imagen secundaria suficientemente alejada de la vista inicial con y sin lazy. La distancia de anticipación depende del navegador. fetchpriority y decoding son indicaciones, no garantías. Si mides LCP y CLS en Performance, repite varias recargas bajo condiciones iguales y registra variación. Revisa HTTPS y dependencias externas antes de publicar.

## Referencias oficiales
- MDN — Imágenes adaptables: https://developer.mozilla.org/es/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images


## Modernización y mantenimiento de HTML

Una característica puede ser antigua y seguir siendo conforme. No confundas compatibilidad del navegador con conformidad del documento. Consulta la clasificación de WHATWG: características obsoletas pero conformes y no conformes.

| Código histórico | Decisión |
| --- | --- |
| font, center, bgcolor, align | Sustituir presentación por CSS y conservar semántica. |
| marquee, blink | Conservar el texto; evitar movimiento automático innecesario. |
| frame, frameset | Reorganizar el documento con navegación y regiones semánticas. iframe no es un sustituto general de layout. |
| table para maquetar | Usar regiones semánticas y posteriormente Flexbox/Grid; table sigue vigente para datos. |
| b, i | No son obsoletos; revisar significado antes de sustituirlos por strong/em. |

### Práctica de refactorización

Fragmento histórico no conforme (solo para diagnóstico):

```html
<center><font color="blue" size="5">Mi portafolio</font><br><b>Proyectos</b><br><marquee>Bienvenido</marquee></center>
```

1. Identifica las etiquetas de presentación y movimiento.
2. Conserva el contenido y establece jerarquía real de encabezados.
3. Valida el documento y comprueba lectura con teclado y tecnologías de asistencia.

Solución orientativa:

```html
<main>
  <h1>Mi portafolio</h1>
  <section aria-labelledby="proyectos">
    <h2 id="proyectos">Proyectos</h2>
    <p>Bienvenido</p>
  </section>
</main>
```

main delimita el contenido principal; section agrupa el tema y aria-labelledby lo vincula con su encabezado. El mensaje queda disponible sin movimiento automático. La presentación se aborda después en CSS.

### Imágenes adaptables: selección y dirección de arte

srcset con descriptores w ofrece el ancho intrínseco real de cada archivo; sizes informa del ancho previsto de presentación y no aplica estilos. No mezcles descriptores w y x. Usa variantes de la misma imagen para cambio de resolución y picture con media para encuadres o composiciones diferentes. SVG es vectorial: cambiar su tamaño no equivale necesariamente a ahorrar bytes como ocurre con imágenes rasterizadas. Inspecciona currentSrc y Network; el navegador puede reutilizar recursos en caché.

Referencias: https://html.spec.whatwg.org/multipage/obsolete.html y https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images
