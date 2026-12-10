# 05. Modelo de caja

Nivel: Fundamentos. Prerrequisitos: HTML y módulos CSS anteriores.

## Objetivo
Calcula dimensiones y controla el espacio sin desbordamientos.

## Conceptos
### Content y dimensiones
width y height definen el tamaño de contenido por defecto; min-width, max-width, min-height y max-height imponen límites. Evita alturas fijas si el texto puede crecer.

### Relleno y borde
padding añade espacio interior; border delimita la caja. Con content-box ambos aumentan el ancho exterior.

### Margen y colapso
margin separa cajas; los márgenes verticales de ciertos bloques en flujo normal pueden colapsar, no se suman necesariamente.

### Box sizing
border-box incluye padding y border en el ancho declarado, pero nunca margin. Comprueba el tamaño real con DevTools.

## Objetivos y criterios de dominio
- Diferencia contenido, relleno, borde y margen en el inspector.
- Calcula el ancho exterior en ambos modelos de caja.
- Construye componentes de ancho fluido que soporten textos largos y pantallas pequeñas.

## Analogía y diagrama
Una fotografía enmarcada tiene imagen, espacio alrededor de la imagen, marco y separación respecto a otros cuadros.

```text
+-------------- margin ----------------+
| +------------ border --------------+ |
| | +---------- padding -----------+ | |
| | |          content             | | |
| | +------------------------------+ | |
| +----------------------------------+ |
+--------------------------------------+
```

## Cálculo exacto del modelo de caja
| Declaración | content-box | border-box |
| --- | --- | --- |
| width:100px; padding:25px; border:10px | Ancho de borde 170px | Ancho de borde 100px |
| Ancho de contenido en ese ejemplo | 100px | 30px |
| margin:10px por lado | Huella horizontal 190px | Huella horizontal 120px |

Estos cálculos suponen una caja ordinaria sin otras restricciones de tamaño. Los márgenes no forman parte del ancho de borde. El espacio exterior vertical requiere considerar el flujo y el posible colapso de márgenes.

## Espaciado abreviado y propiedades de tamaño
padding y margin aceptan uno a cuatro valores: uno para todos los lados; dos para vertical/horizontal; tres para superior/horizontal/inferior; cuatro en sentido horario (arriba, derecha, abajo, izquierda). El padding no admite valores negativos; margin sí. Los márgenes automáticos horizontales centran una caja de bloque de ancho limitado cuando existe espacio sobrante.

width y height no siempre significan ancho y alto del contenido: dependen de box-sizing. max-width limita el ancho; min-width establece un mínimo. Una altura fija puede provocar que el texto se desborde. Prefiere min-height cuando la caja deba crecer.

## Ejemplo consolidado de dimensiones y formulario
```css
.formulario {
  box-sizing: border-box; /* Incluye relleno y borde en el ancho. */
  width: 90%; /* Propone un ancho proporcional. */
  max-width: 25rem; /* Limita el ancho de escritorio. */
  margin: 1rem auto; /* Centra y separa el formulario. */
  padding: 1rem 1.5rem; /* Relleno vertical y horizontal. */
  border: 1px solid #64748b; /* Marca el límite exterior. */
}
.formulario label {
  display: block; /* Presenta cada etiqueta en su propia línea. */
  margin-top: .75rem; /* Añade separación encima de cada etiqueta. */
}
.formulario input {
  box-sizing: border-box; /* Evita exceder el ancho por el relleno. */
  width: 100%; /* Ocupa el ancho disponible. */
  padding: .5rem .75rem; /* Aleja texto de los bordes. */
}
```
Crea un form con labels asociados a dos inputs, sin solicitar datos reales ni enviar información. Aquí solo se estudian dimensiones. La distribución Flexbox, estados y transiciones se amplían en M11, M13 y M17.

## Colapso de márgenes y comprobación
Dos bloques hermanos en flujo normal con márgenes verticales positivos de 20px y 30px pueden quedar separados por 30px, no 50px. Los márgenes de un padre y su primer o último hijo también pueden colapsar bajo determinadas condiciones. Los márgenes de ítems Flexbox o Grid no colapsan entre sí. Comprueba el efecto con dos párrafos de prueba; no añadas bordes arbitrarios para solucionar el espacio.

## Errores frecuentes y hoja de trucos
No uses width:100% más padding sin comprobar box-sizing. No confundas margin con padding ni uses margin:collapse (no existe). Mide con el diagrama Box Model de DevTools. content-box: ancho exterior de borde = width + padding horizontal + bordes horizontales; border-box: width incluye esas tres partes, salvo restricciones o mínimos físicos de relleno y borde.

## Laboratorio paso a paso
1. Crea un HTML con un article de clase tarjeta y un título y párrafo.
2. Añade una hoja externa y copia estas reglas.

```css
.tarjeta {
  width: 200px; /* Ancho declarado de la caja. */
  padding: 16px; /* Espacio interior en cada lado. */
  border: 2px solid #075985; /* Contorno visible. */
  margin: 12px; /* Separación exterior. */
  box-sizing: content-box; /* Excluye relleno y borde del ancho. */
}
```

3. Abre DevTools e inspecciona los estilos computados.
4. Cambia `content-box` por `border-box` y mide ambas cajas. Con `border-box` el borde exterior debe medir 200px y el contenido 164px.
5. Añade `max-width: 160px` a la misma regla. Predice y comprueba los nuevos anchos de borde y contenido (160px y 124px). Retira el límite y confirma que se recupera la medida anterior.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada declaración con tus palabras.
2. Modifica dos valores y predice el resultado antes de comprobarlo.
3. Aplica lo aprendido a tu portafolio HTML sin cambiar la semántica.

## Pistas y solución
1. Concepto: identifica qué propiedad controla el resultado.
2. Herramienta: usa el inspector de estilos computados.
3. Procedimiento: cambia una propiedad cada vez y registra el antes y después.
4. Solución razonada: 200 + 32 + 4 = 236px. En el reto abierto compara los valores computados y justifica tus decisiones; se aceptan soluciones alternativas que mantengan el contenido legible.

## Autoevaluación
Con width: 200px, padding: 16px y border: 2px, ¿cuánto mide la caja con content-box?

Respuesta: 236px. 200 + 32 + 4 = 236px.

## Evidencias
Conserva HTML, CSS y capturas de los resultados. Comprueba el contenido al ampliar texto y reducir el ancho.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Práctica independiente y evidencia de dominio

- [Ejercicio asociado](../../Ejercicios/Fundamentos/04.%20Box%20Model%20y%20Especificidad%20CSS/index.html)
- [Lab 05 · Modelo de caja con DevTools](../../Laboratorios/Fundamentos/05-lab-modelo-de-caja/index.html)

Entrega HTML y CSS, tabla de ancho de contenido y borde para ambos modelos y captura del diagrama. Explica el colapso de márgenes sin confundirlo con padding.

**Transferencia:** Aplica border-box a una tarjeta de tu portafolio y comprueba que no desborda. Explica por qué los márgenes no se incluyen en el ancho declarado.

## Buenas prácticas, accesibilidad, hoja de consulta y solucionario
- **Buenas prácticas:** aplica `box-sizing: border-box;` de forma consistente para que `padding` y `border` no aumenten el ancho total declarado y evita alturas fijas (`height`) en contenedores con texto variable.
- **Accesibilidad:** evita que un contenedor con `height` fijo recorte o solape texto al ampliar la fuente al `200 %`.
- **Hoja de consulta:** `content-box` suma `width + padding + border`; `border-box` incluye `padding + border` dentro de `width`; los márgenes verticales adyacentes en flujo normal colapsan al mayor.
- **Solucionario y referencias oficiales:** en una caja con `width: 300px`, `padding: 20px` y `border: 2px`, en `content-box` ocupa `344px` totales y en `border-box` ocupa `300px` (`256px` de contenido). [MDN Box Model](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model).
