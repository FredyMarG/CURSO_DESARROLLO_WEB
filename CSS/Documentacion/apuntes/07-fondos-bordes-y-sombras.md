# 07. Fondos, bordes y sombras

Nivel: Fundamentos. Prerrequisitos: HTML y módulos CSS anteriores.

## Objetivo
Estiliza componentes sin comprometer la lectura ni la semántica.

## Conceptos
### Capas de fondo
background-color aporta respaldo; background-image admite gradientes e imágenes. La primera capa se dibuja encima de las posteriores.

### Imágenes y gradientes
background-size: cover llena el área y puede recortar; contain conserva la imagen completa. background-position decide su alineación.

### Bordes
border define ancho, estilo y color; border-radius redondea esquinas. Un borde no sustituye el indicador de foco.

### Sombras
box-shadow recibe desplazamiento horizontal, vertical, desenfoque, expansión y color; text-shadow no tiene expansión. Conserva contraste sin depender de sombras.

## Laboratorio paso a paso
1. Crea un HTML con un article de clase tarjeta y un título y párrafo.
2. Añade una hoja externa y copia estas reglas.

```css
.tarjeta {
  background-color: #e0f2fe; /* Respaldo si el gradiente no se aplica. */
  background-image: linear-gradient(135deg, #fff, #e0f2fe); /* Transición suave. */
  color: #0c4a6e; /* Texto oscuro para contraste. */
  border: 1px solid #075985; /* Delimita la tarjeta. */
  border-radius: 12px; /* Redondea esquinas. */
  padding: 1rem; /* Separa contenido del borde. */
  box-shadow: 0 4px 12px #0002; /* Añade profundidad moderada. */
}
```

3. Abre DevTools e inspecciona los estilos computados.
4. Crea una tarjeta legible con fondo sólido de respaldo, compara sombras y verifica contraste.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada declaración con tus palabras.
2. Modifica dos valores y predice el resultado antes de comprobarlo.
3. Aplica lo aprendido a tu portafolio HTML sin cambiar la semántica.

## Pistas y solución
1. Concepto: identifica qué propiedad controla el resultado.
2. Herramienta: usa el inspector de estilos computados.
3. Procedimiento: cambia una propiedad cada vez y registra el antes y después.
4. Solución razonada: border-radius define los radios de las esquinas. En el reto abierto compara los valores computados y justifica tus decisiones; se aceptan soluciones alternativas que mantengan el contenido legible.

## Autoevaluación
¿Qué propiedad redondea las esquinas de una tarjeta?

Respuesta: border-radius. border-radius define los radios de las esquinas.

## Evidencias
Conserva HTML, CSS y capturas de los resultados. Comprueba el contenido al ampliar texto y reducir el ancho.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS
