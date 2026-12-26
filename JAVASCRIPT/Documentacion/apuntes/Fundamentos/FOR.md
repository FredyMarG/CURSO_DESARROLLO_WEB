# GUÍA DE ESTUDIO — Bucle `for`

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Fundamentos  
**Prerrequisitos:** Variables (M01), Condicionales (M06), Arrays (M09) y Bucles (M10).  
**Objetivos:** Controlar iteraciones mediante inicialización, condición de permanencia y expresión de actualización, eligiendo entre `for` clásico y `for...of` según la necesidad de índice.

## 1. Anatomía del bucle `for`

```javascript
// Colección de calificaciones de ejemplo.
const notas = [3, 4, 5];

// Recorre los índices válidos desde 0 hasta length - 1.
for (let i = 0; i < notas.length; i++) {
  // Muestra el índice actual y el valor almacenado en esa posición.
  console.log(`Índice ${i}: ${notas[i]}`);
}
```

1. **Inicialización (`let i = 0`):** se ejecuta una sola vez antes de la primera vuelta.
2. **Condición (`i < notas.length`):** se evalúa antes de cada iteración; si es `false`, el bucle termina.
3. **Actualización (`i++`):** se ejecuta al final de cada vuelta antes de volver a evaluar la condición.

## 2. Alternativas y casos límite

```javascript
const notas = [3, 4, 5];
// Cuando solo necesitas los valores sin usar el índice, prefiere for...of.
let suma = 0;
for (const nota of notas) {
  suma += nota;
}
console.log('Suma total:', suma); // 12
```

- **Control de flujo interno:** `continue` salta a la siguiente iteración (evaluando la actualización); `break` detiene por completo el bucle.
- **Arreglos vacíos (`[]`):** `0 < 0` es `false`, por lo que el cuerpo no se ejecuta ninguna vez y el programa no falla.

## 3. Errores frecuentes y buenas prácticas

- **Error off-by-one (`<= notas.length`):** el último índice válido es `notas.length - 1`; usar `<=` lee una posición fuera del rango normal.
- **Declarar con `var` en lugar de `let`:** `let` crea un enlace nuevo por iteración, evitando cierres compartidos inesperados en eventos o temporizadores.
- **Bucle infinito:** olvidar `i++` o escribir una condición que nunca pasa a `false` bloquea el hilo principal del navegador.

## 4. Práctica y comprobación

1. Predice la salida y ejecuta el ejemplo en consola.
2. Modifica la condición para recorrer en orden inverso (`for (let i = notas.length - 1; i >= 0; i--)`). La salida esperada es `Índice 2: 5`, `Índice 1: 4`, `Índice 0: 3`.
3. **Autoevaluación:** ¿Qué imprime `for (let i = 0; i < [].length; i++)`? No entra al cuerpo porque `0 < 0` es `false`.

## Hoja de referencia rápida

| Estructura | Cuándo usarla | Acceso al índice |
|---|---|---|
| `for (let i = 0; i < arr.length; i++)` | Necesitas índice, paso distinto de 1 o recorrido inverso | Sí (`i`) |
| `for (const item of arr)` | Solo lees valores secuencialmente | No |

## Referencias oficiales

- MDN Web Docs: [for](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/for), [for...of](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/for...of).

## Práctica de diagnóstico

**Prerrequisitos.** Arrays y bucles.

Recorre dos elementos con i desde cero e i <= longitud.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Hay tres iteraciones. Usa < para evitar una lectura extra.

## Laboratorio paso a paso y reto

El índice es un cursor sobre las posiciones válidas: inicio → condición → cuerpo → actualización. Si necesitas solamente los valores, for...of evita calcular el índice; si necesitas claves propias de un objeto, Object.entries es una ampliación para cuando estudies objetos.

1. En la tabla del módulo introduce 7: aparecen 7, 14, 21, 28 y 35. Predice qué ocurre con 20 y con una entrada vacía o decimal.
2. Compara for...of con for...in: el segundo también enumera la propiedad adicional de la demostración, no solamente los elementos.
3. Busca josefa en la matriz. La visita termina en su posición [1][1] gracias a break con etiqueta. Busca ana: recorre todos los elementos.
4. Reto autónomo: recorre las notas en orden inverso y calcula la suma sin índices.

### Solución razonada

```javascript
const notas = [3, 4, 5];
for (let i = notas.length - 1; i >= 0; i--) {
    console.log(notas[i]); // 5, 4, 3
}
let total = 0;
for (const nota of notas) total += nota;
console.log(total); // 12
```

En un array vacío el índice inicial del recorrido inverso es -1; la condición es falsa y no hay lecturas. **Autoevaluación:** ¿continue en for omite la actualización? No, ejecuta la expresión de actualización antes de volver a evaluar la condición. ¿for...in recorre los valores? No, recorre claves enumerables, incluso heredadas; por eso no es el método habitual para arrays.
