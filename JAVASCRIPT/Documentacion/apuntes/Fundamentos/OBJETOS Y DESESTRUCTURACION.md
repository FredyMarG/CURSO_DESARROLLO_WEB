# GUÍA DE ESTUDIO — Objetos Literales, Referencias y Desestructuración

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Fundamentos, complemento de M16  
**Prerrequisitos:** Variables y tipos (M01), Arrays (M09), funciones (M12), flechas (M13) y objetos (M16).  
**Objetivos:** Comprender cómo se almacenan los objetos por referencia en memoria, cómo realizar copias superficiales sin mutar el original (`spread`) y cómo extraer propiedades o elementos mediante desestructuración y `rest`.

## 1. Valores primitivos vs Referencias

En JavaScript, los primitivos (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`) se copian por **valor**, mientras que los **objetos y arreglos** se asignan copiando el **valor de referencia** al mismo objeto:

```javascript
const original = { nombre: 'Teclado', precio: 50 };
const alias = original; // Apunta al MISMO objeto en memoria.
alias.precio = 80;      // Modifica también original.precio (80).

// Copia superficial independiente con sintaxis spread (...).
const copia = { ...original, precio: 100 };
console.log(original.precio, copia.precio); // 80, 100
```

## 2. Desestructuración de objetos y arreglos

```javascript
// Este bloque es autónomo; crea su propia entrada.
const original = { nombre: 'Teclado', precio: 80 };
const { nombre, precio, stock = 0 } = original;

// Extrae posiciones de un arreglo y agrupa el resto con ...rest.
const [primero, segundo, ...resto] = [10, 20, 30, 40];
console.log(nombre, stock, primero, resto); // 'Teclado', 0, 10, [30, 40]
```

## 3. Errores frecuentes y buenas prácticas

- **Confundir `const` con inmutabilidad:** `const obj = {}` impide reasignar la variable `obj`, pero permite mutar sus propiedades internas (`obj.precio = 80`).
- **Olvidar que `{ ...obj }` es copia superficial:** si una propiedad contiene otro objeto o arreglo anidado, ambos siguen compartiendo esa referencia interna (`structuredClone(obj)` realiza una copia profunda de valores compatibles; no admite funciones, entre otros valores).
- **Buena práctica:** usa valores por defecto en desestructuración (`{ stock = 0 }`) para evitar `undefined` cuando falten claves opcionales.

## 4. Práctica y comprobación

1. Crea `const producto = { id: 1, nombre: 'Monitor', detalle: { hz: 144 } }`.
2. Clona con `structuredClone(producto)`, cambia `copia.detalle.hz = 60` y comprueba que `producto.detalle.hz` conserva `144`.

## 5. Reto progresivo con solución

Predice las salidas antes de ejecutar. Compara una copia superficial con una actualización de la propiedad anidada.

```javascript
const pedido = { detalle: { cantidad: 2 }, precio: 50 };
const superficial = { ...pedido }; // Comparte el objeto detalle.
superficial.detalle.cantidad = 3;
console.log(pedido.detalle.cantidad); // 3

const independiente = { ...pedido, detalle: { ...pedido.detalle, cantidad: 4 } };
console.log(pedido.detalle.cantidad, independiente.detalle.cantidad); // 3, 4

const { precio, descuento = 0, ...otros } = pedido;
console.log(precio, descuento, otros.detalle.cantidad); // 50, 0, 3
```

**Comprobación:** explica por qué el primer cambio afecta a pedido y el segundo no. Cambia descuento a null en el objeto original: el valor por defecto solo se aplica si la propiedad es undefined, no si es null.

## Referencias oficiales

- MDN Web Docs: [Trabajar con objetos](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Working_with_objects), [Desestructuración](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Destructuring), [structuredClone](https://developer.mozilla.org/es/docs/Web/API/Window/structuredClone).

## Práctica de diagnóstico

**Prerrequisitos.** Objetos y arrays.

Duplica un pedido con spread y cambia una propiedad de su dirección anidada.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Ambos comparten dirección. Copia también esa rama para conservar el historial.

## Laboratorio paso a paso y solución razonada

1. Ejecuta cada bloque de forma independiente. 2. Predice la copia de un objeto anidado: compara identidad con ===. 3. Cambia descuento a null y a undefined, observando cuándo se aplica el valor por defecto.

```javascript
const pedido = { detalle: { cantidad: 2 }, descuento: null };
const copia = { ...pedido, detalle: { ...pedido.detalle } };
copia.detalle.cantidad = 4;
const { descuento = 0 } = copia;
console.log(pedido.detalle.cantidad, copia.detalle.cantidad, descuento); // 2, 4, null
```

**Autoevaluación:** ¿spread clona el objeto interno? No. ¿El default se activa con null? No. Para el reto de clonación con structuredClone, verifica que el entorno lo soporte; la copia explícita de la rama anterior es suficiente sin APIs adicionales.
