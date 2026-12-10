# 08. Flujo y Display

Nivel: Intermedio. Prerrequisitos: módulos 01–7.

## Objetivo
Comprende el flujo normal, la generación de cajas y el desbordamiento.

## Conceptos
### Flujo normal
Los bloques se distribuyen en la dirección de bloque y el contenido inline forma líneas. El orden del DOM sigue siendo el orden de lectura.

### Display
block genera una caja de bloque; inline participa en una línea; inline-block permite dimensiones manteniendo participación inline. display:none elimina la caja y normalmente su accesibilidad; visibility:hidden conserva espacio.

### Overflow y dimensiones
overflow:auto crea desplazamiento cuando hace falta; hidden recorta; clip no crea contenedor desplazable. Comprueba el contenido a distintos tamaños y zoom.

### Tamaños intrínsecos

`max-content` mide el contenido sin saltos de línea opcionales. `min-content` aprovecha los saltos permitidos para obtener el ancho más pequeño posible. Prueba ambos valores de `width` en una caja que contenga «Avance del portafolio» y predice qué palabra determina el ancho mínimo. Añade después una palabra larga para observar que incluso el tamaño mínimo puede superar el espacio disponible.

### Float y texto
float permite que texto rodee una caja; clear evita rodear flotantes anteriores. Para maquetación general se estudiarán Flexbox y Grid.

## Laboratorio paso a paso
1. Crea un archivo HTML y una hoja CSS externa enlazada desde head.
2. Copia el fragmento HTML dentro de body.

```html
<article class="tarjeta"><h1>Flujo normal</h1><p>Texto de prueba suficientemente largo para observar el desbordamiento al reducir el tamaño de la caja.</p><p>Segundo párrafo para comprobar el flujo.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  max-width: 18rem; /* Limita la medida de la caja. */
  max-height: 5rem; /* Provoca una prueba de desbordamiento. */
  overflow: auto; /* Permite desplazarse cuando el contenido no cabe. */
  border: 1px solid #075985; /* Hace visible el límite. */
}
.tarjeta p {
  display: block; /* Conserva el flujo de bloques. */
}
```

4. Abre DevTools, inspecciona la caja y cambia una declaración a la vez.
5. Prueba visible, auto y hidden; amplía el texto y explica qué contenido se pierde.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica el efecto de cada propiedad.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al proyecto HTML sin alterar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica qué caja o estado se está modificando.
2. Inspecciona los estilos computados y el DOM.
3. Aísla la declaración, compara el antes y el después y restaura una solución accesible.
4. visibility:hidden conserva la caja en el flujo. Para el reto abierto, valida los resultados con capturas y explica por qué elegiste cada regla.

## Autoevaluación
¿Qué valor oculta una caja conservando su espacio?

Respuesta: visibility: hidden. visibility:hidden conserva la caja en el flujo.

## Evidencia
Conserva el HTML, CSS y capturas en dos anchos de pantalla. Comprueba teclado, lectura y zoom.

- [Lab 08 · Flujo, visibilidad y desbordamiento](../../Laboratorios/Intermedio/08-lab-flujo-y-display/index.html)

## Referencias
- https://www.w3.org/TR/css-sizing-3/
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, propiedades comentadas y errores frecuentes
- **Analogía:** `block` es una caja apilada que ocupa todo el ancho de la estantería; `inline` fluye como palabras en un renglón (ignora `width`/`height`); `inline-block` fluye en línea pero conserva caja dimensionable.
- **Ejemplo comentado línea por línea:**
```css
.panel-scroll {
  display: block;        /* Ocupa todo el ancho disponible en el flujo normal. */
  max-width: 100%;       /* Evita desbordar pantallas estrechas de 320 px. */
  overflow-x: auto;      /* Añade desplazamiento interno solo si el contenido lo exige. */
}
```
- **Buenas prácticas, accesibilidad y errores frecuentes:** evita `float` para maquetación general (usa Flexbox o Grid) y recuerda que `display: none` retira el elemento tanto visualmente como del árbol de accesibilidad, mientras `visibility: hidden` oculta visualmente pero conserva su espacio. Un error frecuente es usar `overflow: hidden` sobre contenedores con texto dinámico, recortando contenido al hacer zoom.
- **Compatibilidad y hoja de consulta:** `display` (`block`, `inline`, `inline-block`, `none`), `visibility` y `overflow` (`visible`, `hidden`, `auto`, `scroll`) tienen soporte universal. **Solucionario:** para ocultar visualmente conservando espacio usa `visibility: hidden`; para evitar desbordamiento sin recortar contenido usa `overflow: auto`.
