# 06. Imágenes y figuras

- **Nivel:** Intermedio
- **Prerrequisitos:** Módulos 01–05 (rutas relativas, estructura y HTML semántico).
- **Conexión:** 100 % offline con activos locales.

## Objetivos de aprendizaje
1. Dominar `<img>` y sus atributos fundamentales: `src`, `alt`, `width` y `height`.
2. Elegir el formato de imagen adecuado entre **JPEG**, **PNG**, **WebP**, **AVIF** y **SVG**.
3. Agrupar imágenes con su pie descriptivo mediante `<figure>` y `<figcaption>`.
4. Distinguir **imágenes informativas** de **imágenes decorativas** (`alt=""`) para accesibilidad real.

## Sintaxis y atributos de `<img>`
```html
<figure>
    <img src="../../Recursos/Media/ejemplo-diagrama.svg"
         alt="Diagrama cliente-servidor entre navegador y servidor web"
         width="640"
         height="360">
    <figcaption>Figura 1. Flujo de petición HTTPS y respuesta HTML5.</figcaption>
</figure>
```
- **`src`:** ruta relativa o URL de la imagen (si falla, el navegador puede mostrar el texto alternativo).
- **`alt`:** texto alternativo obligatorio. Describe la información que aporta la imagen. Si es **puramente decorativa** (un icono redundante o adorno visual), usa `alt=""` vacío para que el lector de pantalla la omita sin omitir el atributo.
- **`width` y `height`:** enteros sin unidad (`640`, `360`) que, si corresponden a la proporción real, permiten reservar espacio antes de descargar la imagen y reducir saltos de diseño (*Cumulative Layout Shift*, CLS).

## Comparativa de formatos de imagen
| Formato | Tipo | Ventajas | Cuándo usarlo |
| --- | --- | --- | --- |
| **SVG** | Vectorial (XML) | Escalable sin perder nitidez, peso dependiente de la complejidad | Iconos, logotipos, diagramas |
| **AVIF** | Mapa de bits moderno | Puede ofrecer buena calidad con menor peso | Fotografías en navegadores actuales |
| **WebP** | Mapa de bits moderno | Puede reducir el peso frente a JPEG/PNG; admite transparencia | Fotografías y gráficos web generales |
| **PNG** | Mapa de bits sin pérdida | Transparencia alfa y bordes nítidos | Capturas con texto, gráficos con transparencia |
| **JPEG** | Mapa de bits con pérdida | Compatibilidad universal | Fotografías si no usas WebP/AVIF |

## Decidir el texto alternativo según el contexto

| Contexto | Alternativa | Motivo |
| --- | --- | --- |
| Diagrama que explica una petición HTTP | `alt="El navegador solicita un recurso y el servidor responde"` | Conserva la información esencial. |
| Adorno repetido junto a un título | `alt=""` | Evita anuncios redundantes. |
| Imagen como único contenido de un enlace a inicio | `alt="Inicio"` | Identifica el destino del enlace. |
| Gráfico complejo con datos | Alternativa breve y descripción detallada en texto cercano | Permite consultar los datos sin depender de la imagen. |

El pie visible aporta contexto, pero no reemplaza automáticamente el texto alternativo. Si la información ya está íntegramente en el texto adyacente, evita repetirla sin necesidad.

## Rutas, proporciones y diagnóstico reproducible

Abre el módulo 06 desde su carpeta original. La ruta `../../Recursos/Media/ejemplo-diagrama.svg` sube dos niveles hasta HTML y entra en Recursos/Media. Si copias el ejemplo a otra carpeta, recalcula la ruta desde el nuevo documento.

1. Abre DevTools y la pestaña Network. Recarga y localiza el SVG.
2. Comprueba que el recurso carga; con servidor HTTP, una respuesta 404 indica que no se encontró en esa URL.
3. Cambia temporalmente el nombre del archivo en el atributo src por uno inexistente. Comprueba el fallo y restaura la ruta.
4. Conserva las dimensiones 640 × 360: su relación es 16:9. Una declaración 640 × 640 reserva otra proporción y puede producir un salto cuando se conozca el tamaño real.
5. Reduce el ancho de la ventana. Las dimensiones HTML no garantizan por sí solas una imagen adaptable: el CSS de la página debe permitir reducirla manteniendo la proporción. No es necesario aprender CSS para identificar este comportamiento.

## Elegir formatos mediante evidencia

Compara los archivos locales ejemplo-diagrama.svg y diagrama-compacto.svg en el explorador de archivos. Registra bytes y observa ambos a diferentes escalas. No concluyas que todo SVG es más ligero que cualquier imagen rasterizada: el contenido y la complejidad influyen.

Para una fotografía, compara exportaciones JPEG y WebP o AVIF de la misma imagen, con dimensiones equivalentes y calidad visual aceptable. Si no dispones de un conversor, registra esta comparación como pendiente; no inventes tamaños. PNG resulta útil cuando se necesita conservar detalles sin pérdida o transparencia. JPEG no admite transparencia alfa.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Omitir `alt`. Algunos lectores de pantalla pueden anunciar el nombre del archivo (`IMG_2026_01.jpg`).
- **Error frecuente 2:** Escribir `alt="imagen de..."` o `alt="foto"`. Describe directamente el contenido o función.
- **Error frecuente 3:** Omitir `width` y `height`, provocando que el texto salte cuando la imagen termina de cargar.

## Laboratorio y ejercicio asociados
- **Laboratorio 06:** `HTML/Laboratorios/Intermedio/06-lab-optimizacion-y-formatos-de-imagen/index.html`
- **Ejercicio 06:** `HTML/Ejercicios/Intermedio/06-galeria-con-figure-y-alt/index.html`

## Actividad de transferencia

Usa el mismo SVG como diagrama informativo en una explicación y como repetición decorativa cuando el texto ya comunica lo mismo. Escribe un atributo `alt` apropiado para cada contexto.

**Evidencia de dominio.** Lee el texto con las imágenes desactivadas. En el caso informativo debe seguir disponible la idea principal. En el decorativo evita que se anuncie información repetida.

## Hoja de referencia

`figure` agrupa la imagen y su pie. `alt` sustituye la información de la imagen cuando falta el recurso o se usa un lector de pantalla. `width` y `height` reservan espacio según la proporción declarada.

## Comprobación práctica

Retira temporalmente las dimensiones en una copia y compara el espacio antes de que cargue la imagen. Restaura la proporción con enteros positivos y explica cuándo corresponde `alt=""`. Contrasta tu respuesta con la solución del ejercicio 06.

## Solucionario separado

- **Caso informativo:** `<img src="diagrama.svg" alt="Flujo HTTP entre cliente y servidor" width="640" height="360">` comunica la idea principal aunque no cargue el gráfico.
- **Caso decorativo:** `<img src="diagrama.svg" alt="" width="24" height="24">` evita que el lector de pantalla repita información ya escrita en el párrafo adyacente.
- **Dimensiones:** `width` y `height` sin unidad reservan la proporción intrínseca para evitar desplazamientos de diseño (CLS).

## Referencias oficiales
- MDN — Imágenes en HTML: https://developer.mozilla.org/es/docs/Learn/HTML/Multimedia_and_embedding/Images_in_HTML
