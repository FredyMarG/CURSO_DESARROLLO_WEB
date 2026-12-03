# GUÍA DE ESTUDIO — Objetos Literales, Referencias y Desestructuración

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** JavaScript Junior Level  
**Objetivo:** Comprender cómo se almacenan los objetos por referencia, cómo copiarlos sin mutar el original (`spread`) y cómo extraer propiedades con desestructuración.

## 1. Referencias vs Copia

En JavaScript, los primitivos (`number`, `string`, `boolean`) se copian por valor, pero los **objetos y arrays** se asignan por **referencia**:

```js
const original = { nombre: "Teclado", precio: 50 };
const alias = original;          // Apunta al MISMO objeto en memoria
alias.precio = 80;               // ¡Modifica también original.precio!

const copia = { ...original };   // Copia superficial independiente
copia.precio = 100;              // original.precio sigue siendo 80
```

## 2. Desestructuración y parámetros `rest`

```js
const { nombre, precio } = original;
const [primero, ...resto] = [10, 20, 30, 40]; // primero = 10, resto = [20, 30, 40]
```

## 3. Errores frecuentes
- Asumir que `const obj = {}` impide modificar `obj.prop` (`const` protege la reasignación de la variable, no la mutabilidad interna del objeto).
- Olvidar que `{ ...obj }` es una copia **superficial** (objetos anidados siguen compartiendo referencia).
