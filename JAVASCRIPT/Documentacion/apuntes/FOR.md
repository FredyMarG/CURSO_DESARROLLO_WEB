# Bucle for

## Objetivo
Controlar iteraciones con una inicialización, condición y actualización. Requiere Arrays y Bucles (M09–M10).

```js
// Colección de ejemplo.
const notas = [3, 4, 5];
// Recorre los índices mientras sean válidos.
for (let i = 0; i < notas.length; i++) {
  // Muestra el índice y el valor correspondiente.
  console.log(i, notas[i]);
}
```

## Práctica
Predice la salida, ejecuta el ejemplo y cambia la condición para recorrer solo dos elementos. Después calcula una suma acumulada. No uses `<= notas.length`: el último índice válido es `length - 1`.

## Comprobación
La salida original contiene 0 3, 1 4 y 2 5. La suma es 12. Para recorrer valores sin índices, utiliza `for...of`. Consulta también la guía Bucles.
