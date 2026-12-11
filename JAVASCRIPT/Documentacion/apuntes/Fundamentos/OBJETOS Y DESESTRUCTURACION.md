# GUÍA DE ESTUDIO — Objetos Literales, Referencias y Desestructuración

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Fundamentos  
**Prerrequisitos:** Variables y tipos (M01), Arrays (M09).  
**Objetivo:** Comprender cómo se almacenan los objetos por referencia en memoria, cómo realizar copias superficiales sin mutar el original (`spread`) y cómo extraer propiedades o elementos mediante desestructuración y `rest`.

## 1. Valores primitivos vs Referencias

En JavaScript, los primitivos (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`) se copian por **valor**, mientras que los **objetos y arreglos** se asignan por **referencia**:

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
// Extrae propiedades por nombre con alias y valor por defecto.
const { nombre, precio, stock = 0 } = original;

// Extrae posiciones de un arreglo y agrupa el resto con ...rest.
const [primero, segundo, ...resto] = [10, 20, 30, 40];
console.log(nombre, stock, primero, resto); // 'Teclado', 0, 10, [30, 40]
```

## 3. Errores frecuentes y buenas prácticas

- **Confundir `const` con inmutabilidad:** `const obj = {}` impide reasignar la variable `obj`, pero permite mutar sus propiedades internas (`obj.precio = 80`).
- **Olvidar que `{ ...obj }` es copia superficial:** si una propiedad contiene otro objeto o arreglo anidado, ambos siguen compartiendo esa referencia interna (`structuredClone(obj)` realiza copia profunda).
- **Buena práctica:** usa valores por defecto en desestructuración (`{ stock = 0 }`) para evitar `undefined` cuando falten claves opcionales.

## 4. Práctica y comprobación

1. Crea `const producto = { id: 1, nombre: 'Monitor', detalle: { hz: 144 } }`.
2. Clona con `structuredClone(producto)`, cambia `copia.detalle.hz = 60` y comprueba que `producto.detalle.hz` conserva `144`.

## Referencias oficiales

- MDN Web Docs: Trabajar con objetos, Destructuring assignment, Spread syntax (`...`), `structuredClone()`.
