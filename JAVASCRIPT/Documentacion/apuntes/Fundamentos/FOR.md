# GUÍA DE ESTUDIO — Bucle `for`

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Fundamentos  
**Prerrequisitos:** Variables (M01), Condicionales (M06), Arrays (M09) y Bucles (M10).  
**Objetivo:** Controlar iteraciones mediante inicialización, condición de permanencia y expresión de actualización, eligiendo entre `for` clásico y `for...of` según la necesidad de índice.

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

- **Error off-by-one (`<= notas.length`):** el último índice válido es `notas.length - 1`; usar `<=` produce un elemento `undefined` adicional.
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

- MDN Web Docs: `for`, `for...of`, `break`, `continue`.

## Práctica de diagnóstico

**Prerrequisitos.** Arrays y bucles.

Recorre dos elementos con i desde cero e i <= longitud.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Hay tres iteraciones. Usa < para evitar una lectura extra.
