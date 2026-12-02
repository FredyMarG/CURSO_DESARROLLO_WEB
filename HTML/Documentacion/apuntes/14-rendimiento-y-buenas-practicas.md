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
- **Regla de oro:** **NO** pongas `loading="lazy"` en la imagen principal visible arriba al cargar (*hero*/LCP); resérvalo para imágenes inferiores y usa `fetchpriority="high"` en la principal.

## Elementos obsoletos prohibidos en HTML5
| Obsoleto | Reemplazo correcto |
| --- | --- |
| `<font>`, `<center>`, `bgcolor`, `align` | HTML semántico + CSS en el curso correspondiente |
| `<marquee>`, `<blink>` | Evitar movimiento automático sin control |
| `<frame>`, `<frameset>` | Diseño moderno o `<iframe>` con `title` y `sandbox` |

## Laboratorio y ejercicio asociados
- **Laboratorio 14:** `HTML/Laboratorios/Avanzado/14-lab-picture-srcset-y-prioridad-de-carga/index.html`
- **Ejercicio 14:** `HTML/Ejercicios/Avanzado/14-imagenes-responsivas-y-carga/index.html`

## Actividad de transferencia

Abre una página de prueba con dos tamaños de la misma imagen en `srcset`. Desactiva temporalmente la caché de DevTools, cambia el ancho y recarga. Comprueba qué archivo solicita el navegador y compara su tamaño.

**Evidencia de dominio.** Relaciona la elección con el tamaño previsto de presentación, la densidad de píxeles y las opciones del navegador. Justifica por qué reservar dimensiones y cuándo aplazar una imagen secundaria.

## Referencias oficiales
- MDN — Imágenes adaptables: https://developer.mozilla.org/es/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images
