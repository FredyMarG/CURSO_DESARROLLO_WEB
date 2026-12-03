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
4. Cambia content-box por border-box, mide ambas cajas y explica el efecto de max-width.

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
