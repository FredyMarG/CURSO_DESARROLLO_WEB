# 📦 Guía Completa de Arrays en JavaScript (Fundamentos y ES2023+)

**Nivel:** JavaScript · Fundamentos (M09).  
**Prerrequisitos:** variables, tipos, operadores y condicionales (M01–M08).  
**Objetivos:** crear y recorrer una colección por índice; distinguir identidad, mutación y copia superficial; elegir un método por su resultado. Los callbacks y destructuring son avances opcionales que se profundizan después.

Un **Array** es una estructura de datos ordenada que permite almacenar múltiples valores bajo una sola variable. En JavaScript los arrays son redimensionables (puedes agregar o quitar elementos) y pueden contener cualquier tipo de dato.

---

## 1. Creación y Acceso a Elementos

```javascript
// Forma estándar (Array Literal)
const lenguajes = ["HTML", "CSS", "JavaScript", "TypeScript"];

// Acceso tradicional por índice (base 0)
console.log(lenguajes[0]);                    // "HTML"
console.log(lenguajes[lenguajes.length - 1]); // "TypeScript"

// Acceso moderno con .at() (ES2022) — soporta índices negativos
console.log(lenguajes.at(0));   // "HTML"
console.log(lenguajes.at(-1));  // "TypeScript" (último elemento)
console.log(lenguajes.at(-2));  // "JavaScript" (penúltimo)
```

### Creación avanzada con `Array.from()`
Útil para convertir iterables (`string`, `Set`, `NodeList`) o generar secuencias:

```javascript
const letras = Array.from("Hola"); // ["H", "o", "l", "a"]
const rango = Array.from({ length: 5 }, (_, i) => i + 1); // [1, 2, 3, 4, 5]
```

---

## 2. Destructuring y Operador Spread (`...`)

### Destructuring de Arrays (ES6)
Extrae elementos por posición en variables limpias:

```javascript
const coordenadas = [19.4326, -99.1332, 2240];
const [latitud, longitud, altitud = 0] = coordenadas;

// Saltar elementos o capturar el resto con Rest (...)
const [primero, , ...resto] = ["A", "B", "C", "D"];
// primero = "A", resto = ["C", "D"]
```

### Operador Spread (`...`)
Expande los elementos de un array. Es fundamental para **copiar** o **combinar** arrays sin mutar los originales:

```javascript
const base = [1, 2, 3];
const copiaSuperficial = [...base];         // [1, 2, 3] (nuevo array)
const combinado = [0, ...base, 4, 5];       // [0, 1, 2, 3, 4, 5]
```

---

## 3. Mutabilidad vs Inmutabilidad

Comprender qué métodos modifican el array original y cuáles devuelven uno nuevo evita errores difíciles de rastrear (especialmente en frameworks como React o Vue).

### A. Métodos Mutables (Modifican el array original)
| Método | Descripción | Retorno |
| :--- | :--- | :--- |
| `.push(x)` | Añade al **final** | Nueva longitud |
| `.pop()` | Elimina del **final** | Elemento eliminado |
| `.unshift(x)` | Añade al **inicio** | Nueva longitud |
| `.shift()` | Elimina del **inicio** | Elemento eliminado |
| `.splice(i, n, ...items)` | Elimina/inserta en cualquier posición | Array con eliminados |
| `.reverse()` | Invierte el orden en su lugar | El mismo array |
| `.sort(fn)` | Ordena en su lugar | El mismo array |

### B. Alternativas Inmutables (Devuelven un array nuevo)
Desde **ES2023**, JavaScript incluye versiones inmutables de los métodos clásicos de ordenamiento y reemplazo:

| Método Inmutable | Equivalente Mutable | ¿Qué hace? |
| :--- | :--- | :--- |
| `.toSorted(fn)` | `.sort(fn)` | Devuelve una copia ordenada sin tocar el original |
| `.toReversed()` | `.reverse()` | Devuelve una copia invertida |
| `.toSpliced(i, n, ...items)` | `.splice(...)` | Devuelve un nuevo array con el resultado de eliminar/insertar (no la lista de eliminados) |
| `.with(indice, valor)` | `arr[i] = valor` | Devuelve una copia reemplazando un índice (soporta negativos) |
| `.slice(inicio, fin)` | — | Extrae una porción en un nuevo array |
| `.concat(...otros)` | — | Une arrays en uno nuevo |

```javascript
const originales = [30, 10, 20];

const ordenados = originales.toSorted((a, b) => a - b);
console.log(originales); // [30, 10, 20] (intacto)
console.log(ordenados);  // [10, 20, 30]

const actualizado = originales.with(-1, 99); // [30, 10, 99]
```

---

## 4. Comprobación de Tipos: `Array.isArray()`

Como `typeof []` devuelve `"object"`, la comprobación directa y estándar para verificar si un valor es un array es:

```javascript
Array.isArray([1, 2, 3]); // true
Array.isArray("hola");    // false
Array.isArray(null);      // false
```

---

## ⚠️ Errores Comunes

* **Usar `.sort()` sin función comparadora en números:** `[10, 2, 1].sort()` devuelve `[1, 10, 2]` porque convierte los elementos a texto y ordena alfabéticamente. Usa `(a, b) => a - b`.
* **Copiar arrays con `=`:** `const copia = original` no copia el array; ambas variables conservan una referencia al mismo array. Usa `[...original]`.
* **Comparar arrays con `===`:** `[1, 2] === [1, 2]` es `false` porque compara identidad del objeto, no contenido.
* **Dejar huecos (*sparse arrays*):** Asignar `arr[10] = "x"` en un array de 2 elementos crea 8 espacios vacíos (`empty`).

## ✅ Buenas Prácticas

* Declara los arrays con `const` para evitar reasignar la variable por accidente.
* Prefiere métodos inmutables (`.map()`, `.filter()`, `.toSorted()`, `[...arr]`) para no producir efectos secundarios inesperados.
* Usa `.at(-1)` en lugar de `arr[arr.length - 1]` para acceder al último elemento de forma más limpia.

---

## Hoja de Trucos (Cheatsheet) — Arrays

| Operación | Sintaxis Moderna | Resultado / Uso |
| :--- | :--- | :--- |
| **Último elemento** | `arr.at(-1)` | Lee el final sin calcular `length - 1` |
| **Clonar array** | `[...arr]` | Copia superficial independiente |
| **Agregar sin mutar** | `[...arr, nuevo]` | Nuevo array con elemento al final |
| **Ordenar sin mutar** | `arr.toSorted((a, b) => a - b)` | Nuevo array ordenado numéricamente (ES2023) |
| **Reemplazar índice** | `arr.with(1, "nuevo")` | Nuevo array con el índice actualizado (ES2023) |
| **Verificar si es Array** | `Array.isArray(valor)` | `true` o `false` |
| **Destructuring** | `const [a, b, ...resto] = arr;` | Extrae posiciones en variables |

## Práctica de diagnóstico

**Prerrequisitos.** Índices desde cero.

Lee el último dato de [4, 9] usando el índice length.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Obtienes undefined. El índice correcto es length - 1.

## Laboratorio paso a paso: cesta y copia superficial

Piensa en una fila de casilleros: el número del casillero es el índice, no el valor. Sigue el flujo `lista original → selección → transformación → resultado`; el original debe conservarse. En consola prueba cada bloque de forma independiente (puedes recargar la página para evitar redeclarar constantes).

1. Crea una cesta de tres productos y predice su longitud.
2. Agrega uno, elimina el último y verifica qué retorna cada método.
3. Crea una copia superficial, cámbiale una posición y compara las dos listas.
4. Abre el laboratorio del módulo: aplica mínimo 80; predice los precios filtrados y el total tras descontar 10 %. Prueba mínimo 999 (lista vacía y total 0), 0 (todos) y una entrada vacía (error, no cero implícito).

### Ejercicios y reto

- Básico: crea `[4, 9]` y lee el último elemento sin conocer la longitud.
- Intermedio: ordena `[10, 2, 1]` numéricamente sin modificar el original; puedes usar copia + sort si el entorno no ofrece ES2023.
- Reto: explica por qué modificar un objeto dentro de una copia superficial afecta al original.

### Solución razonada

```javascript
const cesta = ["pan", "leche", "arroz"];
console.log(cesta.push("uva")); // 4, la nueva longitud
console.log(cesta.pop()); // "uva", el elemento eliminado
const copia = [...cesta];
copia[0] = "pera";
console.log(cesta[0], copia[0]); // pan, pera: posiciones independientes
const datos = [10, 2, 1];
const ordenados = [...datos].sort((a, b) => a - b);
console.log(ordenados, datos); // [1, 2, 10], [10, 2, 1]
const objetos = [{ nombre: "Ana" }];
const otraLista = [...objetos];
otraLista[0].nombre = "Luz";
console.log(objetos[0].nombre); // Luz: el objeto interior es compartido
```

En el laboratorio, mínimo 80 produce `[120,85,210]`, después `[108,76.5,189]` y total 373.50. Predice, ejecuta y explica por qué un array vacío no hace fallar reduce cuando recibe 0 como valor inicial. Para el reto, evita compartir el objeto interior creando también una copia del objeto; los objetos se profundizan después.

**Autoevaluación:** ¿const impide push? No: impide reasignar la variable, no modificar el array. ¿sort cambia el original? Sí; toSorted o una copia previa sirven si no deseas mutarlo.

## Referencias

- MDN: [Array](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array), [Array.isArray](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray). Los métodos de copia ES2023 requieren un motor compatible; no son requisito para aprender arrays básicos.
