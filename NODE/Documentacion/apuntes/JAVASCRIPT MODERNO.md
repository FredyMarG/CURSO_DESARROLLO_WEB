# GUÍA DE ESTUDIO — Módulo 05: JavaScript moderno para Node.js

**Nivel:** Principiante · **Prerrequisitos:** JavaScript básico, M03 (entorno instalado) y M04 (REPL). **Objetivos:** practicar funciones, arreglos y objetos, distinguir mutación de copia, aplicar métodos modernos y organizar un prototipo CLI sin paquetes externos. El curso de JavaScript contiene la base; este módulo la aplica al runtime de backend. Los módulos ESM, scripts npm, JSON, asincronía, archivos y pruebas se profundizan en M06, M07, M08, M09, M10 y M15 respectivamente. Aquí son anticipaciones guiadas: copia los archivos preparados y concéntrate en las reglas de JavaScript. No se necesita TypeScript, Express ni una base de datos.


> Esta guía es educativa. El prototipo no implementa autenticación ni base de datos productiva.

## 1. Preparación

Requisitos: Node.js LTS y un editor como VS Code. En Git Bash:

```bash
node -v
npm -v
mkdir javascript-moderno
cd javascript-moderno
code .
```

Si `code .` no está disponible, abre la carpeta manualmente en VS Code. Para ejecutar un archivo: `node archivo.js`. No se requieren paquetes de terceros para los ejemplos.

## 2. `const` y `let`

`const` declara una vinculación que no se puede reasignar; `let` permite reasignar. Ambas tienen alcance de bloque. Evita `var` en código nuevo por su alcance de función y comportamiento de elevación. Sigue siendo parte del lenguaje, no está retirado: puede leerse en código heredado. Dentro de una función, leer un `var` antes de su inicializador suele dar `undefined`; el acceso equivalente con `let` o `const` antes de inicializar causa ReferenceError.

```js
const nombrePlataforma = 'CURSO_DESARROLLO_WEB';
let estudiantesActivos = 10;
estudiantesActivos += 1;
console.log(nombrePlataforma, estudiantesActivos);
```

`const` **no** vuelve inmutable un objeto:

```js
const curso = { titulo: 'Node.js', cupos: 20 };
curso.cupos = 19; // permitido
// curso = {}; // TypeError al ejecutar
```

Elige `const` por defecto y `let` cuando la variable necesite reasignación. No accedas a una variable antes de su declaración: existe una zona muerta temporal.

## 3. Funciones

Una función agrupa lógica reutilizable. Los parámetros reciben valores; `return` entrega el resultado.

```js
function calcularPorcentaje(obtenido, total) {
  // Contrato: cantidades finitas y un total positivo; no convierte texto.
  if (!Number.isFinite(total) || total <= 0) throw new Error('El total debe ser positivo y finito');
  if (!Number.isFinite(obtenido) || obtenido < 0 || obtenido > total) throw new Error('El avance está fuera de rango');
  return (obtenido / total) * 100; // Divide antes de multiplicar para mantener la proporción.
}

const aprobar = (nota, minimo = 70) => nota >= minimo;
console.log(calcularPorcentaje(18, 20)); // 90
console.log(aprobar(90)); // true
```

**Declaración:** `function sumar(a,b) { return a+b; }`. **Expresión:** `const sumar = function(a,b) { return a+b; };`. **Flecha:** `const sumar = (a,b) => a+b;`. Las flechas no tienen su propio `this` ni `arguments`; no son sustitutos universales de los métodos tradicionales.

Funciones puras, cuando sea posible, facilitan las pruebas:

```js
const agregarImpuesto = (precio, tasa) => precio * (1 + tasa);
```

## 4. Objetos y arrays

Un objeto organiza propiedades con claves; un array organiza elementos en orden.

```js
const estudiante = {
  id: 1,
  nombre: 'Ana',
  progreso: 40,
  saludar() { return `Hola, ${this.nombre}`; }
};
const cursos = [
  { id: 1, titulo: 'JavaScript', horas: 8 },
  { id: 2, titulo: 'Node.js', horas: 12 },
  { id: 3, titulo: 'HTTP', horas: 6 }
];
console.log(estudiante.saludar());
console.log(cursos.map(c => c.titulo));
console.log(cursos.filter(c => c.horas >= 8));
console.log(cursos.find(c => c.id === 2));
console.log(cursos.reduce((total, c) => total + c.horas, 0)); // 26
```

Métodos clave: `map` transforma, `filter` selecciona, `find` devuelve el primer elemento coincidente (o `undefined` si no existe), `some` verifica si alguno cumple, `every` verifica si todos cumplen, `reduce` acumula. `map`, `filter` y `reduce` devuelven nuevos resultados; `push`, `pop`, `splice` y `sort` modifican el array original (`sort` muta; `toSorted` crea copia en versiones compatibles).

Los métodos de consulta no mutan el array por sí mismos, pero el callback sí puede modificar objetos o el propio array. `filter` conserva referencias y `map` puede devolverlas; `reduce` no garantiza un resultado nuevo. Los huecos de arrays dispersos no son valores definidos; muchos métodos, como `every` y `reduce`, los omiten. `every([])` devuelve true, así que comprueba longitud antes de usarlo como validación.

**Copias superficiales:** `const copia = {...estudiante};` y `const otra = [...cursos];` no duplican objetos anidados. Para datos compatibles (objetos planos, arrays, Map y Set, por ejemplo), `structuredClone` permite aislar referencias anidadas; no copia funciones ni conserva necesariamente prototipos de clases y descriptores. M08 amplía los límites. Un spread por cada nivel modificado también sirve para actualizar sin mutar:

```js
const base = { servicio: 'API', red: { puerto: 0 } };
const siguiente = { ...base, red: { ...base.red, puerto: 3000 } }; // Copia el objeto y la rama red.
console.log(base.red.puerto, siguiente.red.puerto); // 0 3000
```

`Set` conserva valores únicos en orden de inserción; la deduplicación completa de n elementos requiere recorrerlos, no es O(1). La pertenencia suele ser eficiente en implementaciones habituales, sin prometer tiempos exactos. Los objetos se distinguen por identidad, no por contenido. `Map` conserva claves de cualquier tipo y tiene operaciones get/set/has/delete; dos objetos equivalentes en propiedades son claves distintas.

```js
const temas = new Set(['node', 'js', 'node']); // Dos valores distintos.
const horas = new Map([['Node', 12], ['JS', 8]]); // Clave → valor asociado.
console.log([...temas], horas.get('Node'), horas.has('CSS')); // ['node','js'], 12, false
```

## 5. Desestructuración

Extrae propiedades y posiciones en variables con sintaxis concisa.

```js
const curso = { id: 7, titulo: 'Backend', duracion: 12 };
const { titulo, duracion: horas, categoria = 'Programación' } = curso;
const notas = [95, 80, 70];
const [primera, , tercera] = notas;
console.log(titulo, horas, categoria, primera, tercera);

function presentarCurso({ titulo, duracion = 0 }) {
  return `${titulo}: ${duracion} horas`;
}
console.log(presentarCurso(curso));
```

`...rest` reúne elementos restantes; `...spread` expande valores:

```js
const [primero, ...restantes] = notas;
const cursoActualizado = { ...curso, duracion: 16 }; // Copia el nivel superior y cambia duración.
console.log(primero, restantes, curso.duracion, cursoActualizado.duracion); // 95, [80,70], 12, 16
```

Para datos opcionales, combina `?.` y `??`: primero declara la variable (optional chaining no evita ReferenceError de un nombre sin declarar). `??` conserva 0, false y la cadena vacía; no valida tipos.

```js
const usuario = { perfil: { nombre: '' } }; // Cadena vacía explícita.
console.log(usuario?.perfil?.nombre ?? 'Sin nombre'); // Imprime cadena vacía.
console.log(usuario?.contacto?.nombre ?? 'Sin nombre'); // Sin nombre
```

Para probar `spread/rest` usa los datos de la primera muestra de esta sección en el mismo archivo. Si los ejecutas por separado, copia también la declaración de `notas` y `curso`.

## 6. Módulos

Un módulo es un archivo que expone funcionalidad a otros archivos. En Node.js existen ECMAScript Modules (ESM) y CommonJS. Para este prototipo utilizaremos ESM; CommonJS es igualmente válido en Node.js y se contrasta en M06. Sigue esta receta guiada, no se exige dominar todavía la resolución de módulos.

Crea una carpeta separada `matematicas` con `mkdir matematicas && cd matematicas && mkdir src` en Git Bash y guarda este primer archivo como `package.json`:

```json
{
  "name": "javascript-moderno-curso",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": { "start": "node src/index.js" }
}
```

```js
// src/matematicas.js
export const sumar = (a, b) => a + b;
export default function duplicar(n) { return n * 2; }
```

```js
// src/index.js
import duplicar, { sumar } from './matematicas.js';
console.log(sumar(2, 3), duplicar(4));
```

Ejecuta `node src/index.js` desde esa carpeta: salida 5 8. En ESM las rutas relativas incluyen extensión `.js` para archivos con ese sufijo. Un `export default` se importa sin llaves; las exportaciones nombradas, con llaves. En CommonJS se usan `require()` y `module.exports`, pero mezclar sistemas sin entender la configuración produce errores. Vuelve a tu carpeta de práctica con `cd ..` antes de pasar al laboratorio.

## 7. Analogía y diagrama

Imagina una academia: cada **curso** es un objeto; el **catálogo** es un array; la **secretaría** es una función que registra cursos; los **departamentos** son módulos; `import` es pedir un servicio a otro departamento.

```mermaid
flowchart TD
  A[Usuario ejecuta npm start] --> B[src/index.js]
  B --> C[Importa catalogo.js]
  C --> D[Importa validaciones.js]
  D --> E[Valida datos]
  E --> F[Catálogo crea o consulta cursos]
  F --> G[Resultado mostrado en terminal]
```

## 8. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| `const` por defecto | Reasignaciones accidentales |
| Validar entradas | Datos vacíos, tipos incorrectos |
| Funciones pequeñas y con un propósito | Código difícil de probar |
| `===` en lugar de `==` | Conversiones implícitas inesperadas |
| `map` para transformar, `filter` para seleccionar | Efectos secundarios innecesarios |
| Rutas ESM con `.js` | `ERR_MODULE_NOT_FOUND` |
| Separar interfaz, reglas y datos | Acoplamiento excesivo |
| No mutar datos recibidos sin necesidad | Cambios inesperados |

Errores frecuentes: intentar reasignar `const`; olvidar `return` en una función con llaves; confundir `find` (elemento) con `filter` (array); desestructurar `undefined`; importar `./archivo` sin `.js` en ESM; ejecutar Node.js desde otra carpeta; asumir que un array vacío es falsy (en JavaScript es truthy).

## 9. Laboratorio guiado paso a paso

**Meta:** practicar variables, funciones, arrays y desestructuración.

**Paso 1.** Crea `laboratorio.js` en la carpeta de práctica (fuera del proyecto ESM anterior):

```js
const plataforma = 'CURSO_DESARROLLO_WEB';
let visitas = 0;
const cursos = [
  { id: 1, titulo: 'HTML', horas: 5 },
  { id: 2, titulo: 'JavaScript', horas: 10 },
  { id: 3, titulo: 'Node.js', horas: 15 }
];

const buscarPorId = (id) => cursos.find(curso => curso.id === id);
const totalHoras = (lista) => lista.reduce((suma, curso) => suma + curso.horas, 0);

visitas += 1;
const encontrado = buscarPorId(2); // find puede devolver undefined.
if (encontrado) { // Solo desestructura un curso existente.
  const { titulo, horas } = encontrado;
  console.log({ plataforma, visitas, titulo, horas });
} else {
  console.log('Curso no encontrado'); // Diagnóstico sin TypeError.
}
console.log('Total de horas:', totalHoras(cursos));
console.log('Cursos largos:', cursos.filter(curso => curso.horas >= 10));
```

**Paso 2.** Ejecuta `node laboratorio.js`.

**Paso 3.** Verifica: el curso buscado es JavaScript, su duración es 10, el total es 30 y hay dos cursos de al menos 10 horas.

**Paso 4.** Modifica el filtro a 15 y explica el resultado.

**Paso 5.** Agrega un curso nuevo de 20 horas y vuelve a calcular las horas: total 50. Cambia el ID buscado por 99: se informa «Curso no encontrado» y se conservan las demás salidas. El laboratorio ejecuta Node real en terminal, no DOM.

## 10. Proyecto integrador: catálogo modular de CURSO_DESARROLLO_WEB

**Objetivo funcional:** registrar, listar, buscar, filtrar y resumir cursos desde terminal. No requiere instalar paquetes ni conexión. Se guardan en memoria durante la ejecución (no persisten tras cerrar el programa). Horas: números finitos positivos, no se admiten cadenas; categoría opcional como texto no vacío (null o undefined usa General). La suma debe mantenerse finita. El proyecto es guiado para ESM y npm (M06/M07) y las pruebas son una anticipación de M15; no se exige usar dependencias.

### 10.1 Estructura

```text
catalogo-modular/
├── package.json
└── src/
    ├── index.js
    ├── catalogo.js
    └── validaciones.js
```

### 10.2 Crear el proyecto

En Git Bash:

```bash
mkdir catalogo-modular
cd catalogo-modular
mkdir src
```

Crea los archivos indicados a continuación. No ejecutes `npm install`: el proyecto no tiene dependencias externas.

### 10.3 package.json

```json
{
  "name": "catalogo-modular",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "test": "node --test"
  }
}
```

### 10.4 src/validaciones.js

```js
// Reglas de entrada del catálogo. No depende del almacenamiento ni de la interfaz.
export function validarCurso(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    throw new TypeError('Se requiere un objeto curso'); // Antes de desestructurar.
  }
  const { titulo, horas, categoria = 'General' } = datos; // Lee solo campos conocidos.
  if (typeof titulo !== 'string' || titulo.trim().length < 3) {
    throw new Error('El título debe tener al menos 3 caracteres');
  }
  if (!Number.isFinite(horas) || horas <= 0) {
    throw new Error('Las horas deben ser un número positivo y finito');
  }
  const etiqueta = categoria ?? 'General'; // null/undefined conservan el valor por defecto.
  if (typeof etiqueta !== 'string' || !etiqueta.trim()) {
    throw new TypeError('La categoría debe ser texto no vacío');
  }
  return { titulo: titulo.trim(), horas, categoria: etiqueta.trim() }; // Solo escalares, sin referencias ajenas.
}
```

### 10.5 src/catalogo.js

```js
// Catálogo en memoria. Única dependencia: las reglas de entrada del módulo preparado.
import { validarCurso } from './validaciones.js';

const cursos = []; // El array no se exporta; se modifica solo mediante las operaciones.
let siguienteId = 1; // Secuencia local para IDs únicos dentro del proceso.

function horasTotales() {
  return cursos.reduce((total, c) => total + c.horas, 0); // Suma de horas registradas, comienza en 0.
}

export function agregarCurso(datos) {
  const campos = validarCurso(datos); // Valida y normaliza sin modificar el catálogo.
  if (!Number.isSafeInteger(siguienteId) || !Number.isFinite(horasTotales() + campos.horas)) {
    throw new RangeError('Catálogo fuera de rango'); // No crea una fila ni consume ID si falla.
  }
  const curso = { id: siguienteId, ...campos }; // Los campos son escalares validados.
  cursos.push(curso); // Cambia el estado solo tras superar las reglas.
  siguienteId += 1; // El siguiente curso no reutiliza este ID.
  return { ...curso }; // Al ser escalares, la copia basta para aislar la fila.
}

export function listarCursos() {
  return cursos.map(curso => ({ ...curso })); // Copia array y filas.
}

export function buscarCurso(id) {
  const curso = cursos.find(c => c.id === id); // Igualdad estricta: no convierte texto en ID.
  return curso ? { ...curso } : null; // Contrato explícito de ausencia.
}

export function filtrarPorCategoria(categoria) {
  return cursos.filter(c => c.categoria === categoria).map(c => ({ ...c })); // Coincidencia exacta y copias.
}

export function resumen() {
  return { cantidad: cursos.length, horasTotales: horasTotales() }; // Deriva totales del estado actual.
}
```

### 10.6 src/index.js

```js
import {
  agregarCurso,
  listarCursos,
  buscarCurso,
  filtrarPorCategoria,
  resumen
} from './catalogo.js';

agregarCurso({ titulo: 'HTML y CSS', horas: 8, categoria: 'Frontend' });
agregarCurso({ titulo: 'JavaScript moderno', horas: 12, categoria: 'Frontend' });
agregarCurso({ titulo: 'Node.js', horas: 16, categoria: 'Backend' });

console.log('=== CURSO_DESARROLLO_WEB ===');
console.table(listarCursos());
console.log('Curso 2:', buscarCurso(2));
console.log('Frontend:', filtrarPorCategoria('Frontend'));
console.log('Resumen:', resumen());

try {
  agregarCurso({ titulo: '', horas: -2 });
} catch (error) {
  console.log('Validación correcta:', error.message);
}
```

### 10.7 Ejecutar y comprobar

```bash
npm start
```

**Resultados esperados:** 3 cursos, 36 horas totales, 2 cursos Frontend, curso 2 titulado «JavaScript moderno» y mensaje de validación para el curso inválido.

### 10.8 Prueba automática opcional

Crea `src/catalogo.test.js`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { agregarCurso, buscarCurso, resumen } from './catalogo.js';

test('agrega y recupera un curso', () => {
  const nuevo = agregarCurso({ titulo: 'Pruebas Node', horas: 4 });
  assert.equal(buscarCurso(nuevo.id)?.titulo, 'Pruebas Node');
  assert.ok(resumen().horasTotales >= 4);
});

test('rechaza horas inválidas', () => {
  const antes = resumen(); // Fotografía de valores escalares, no depende de un contador fijo.
  assert.throws(() => agregarCurso({ titulo: 'Inválido', horas: 0 }), /horas/);
  assert.throws(() => agregarCurso(null), /objeto/);
  assert.throws(() => agregarCurso({ titulo: 'Inválido', horas: 2, categoria: {} }), /categoría/);
  assert.deepEqual(resumen(), antes); // Ningún rechazo cambia cantidad ni horas.
});
```

Ejecuta `npm test` (o `node --test` si ya estás en la carpeta). Las pruebas usan un catálogo en memoria: una nueva ejecución de Node inicia un proceso nuevo. No se depende de npm instalado en red. Como extensión, agrega una función `eliminarCurso(id)` y sus pruebas (A3).

**Modalidad semiguiada:** agrega dos cursos de categorías distintas, busca un ID inexistente, comprueba que cambiar la copia retornada no modifica el catálogo; prueba una categoría inválida. Ayudas: 1) define el contrato de cada operación; 2) reutiliza agregarCurso, buscarCurso, listarCursos y resumen; 3) compara los valores antes/después de editar una copia o rechazar una entrada. Solución razonada: el ID inexistente devuelve null; editar la copia de una fila escalar no modifica la original; los errores ocurren antes de agregar. Revisa la implementación guiada solo después.

**Modalidad autónoma:** crea un catálogo de talleres sin paquetes, con tres altas, dos categorías, búsqueda inexistente, intento inválido, eliminación (A3) y resumen final. Evidencias: entradas/salidas reproducibles, ausencia de alias, errores sin mutación, total recalculado, explicación de import/export y función de cada archivo. Alternativas: usar un Map o un catálogo con funciones puras si conservan el comportamiento. No se exige base de datos, persistencia ni dominio de pruebas avanzadas.

## 11. Ejercicios por niveles

**Pistas progresivas:** 1) Concepto: identifica si necesitas transformar, seleccionar, acumular o copiar; 2) Herramienta: usa map/filter/find/reduce, Number.isFinite, spread y export/import; 3) Procedimiento: prepara datos concretos, predice salidas, prueba ausencia o inválidos y compara el estado anterior/posterior; 4) consulta el solucionario razonado de la sección 12. Resuelve primero sin copiar y justifica cualquier alternativa.

### Nivel básico

**B1.** Declara `const nombre = 'CURSO_DESARROLLO_WEB'` y `let inscritos = 5`; aumenta inscritos en 2 e imprime ambos valores.

**B2.** Escribe `saludar(nombre)` que devuelva `Bienvenido, <nombre>`.

**B3.** Dado `[4, 8, 12]`, crea un nuevo array con cada número multiplicado por 2.

### Nivel intermedio

**I1.** Dado `{titulo:'Node', horas:10, nivel:'Fundamentos'}`, extrae `titulo` y renombra `horas` como `duracion`.

**I2.** Filtra cursos de 10 horas o más y calcula la suma de sus horas: `[{horas:5},{horas:10},{horas:15}]`.

**I3.** Crea un módulo `utilidades.js` que exporte una función nombrada `esPositivo` e impórtala desde `app.js`.

### Nivel avanzado

**A1.** Implementa `promedio(notas)` que rechace arrays vacíos, dispersos y valores no numéricos o no finitos. Detecta desbordamiento de la suma en vez de devolver Infinity.

**A2.** Implementa una función inmutable `actualizarCurso(cursos, id, cambios)` que devuelva un nuevo array sin modificar el original.

**A3.** Amplía el proyecto integrador con `eliminarCurso(id)`; debe devolver `true` si elimina y `false` si no encuentra el curso. Escribe una prueba.

## 12. Solucionario paso a paso

### B1

```js
const nombre = 'CURSO_DESARROLLO_WEB';
let inscritos = 5;
inscritos += 2;
console.log(nombre, inscritos); // CURSO_DESARROLLO_WEB 7
```

`let` permite reasignar el contador; `const` protege la vinculación del nombre.

### B2

```js
function saludar(nombre) {
  return `Bienvenido, ${nombre}`;
}
console.log(saludar('Ana'));
```

Primero se recibe el parámetro; después se construye y devuelve el mensaje.

### B3

```js
const numeros = [4, 8, 12];
const dobles = numeros.map(n => n * 2);
console.log(dobles); // [8, 16, 24]
```

`map` devuelve un array nuevo sin modificar `numeros`.

### I1

```js
const curso = { titulo: 'Node', horas: 10, nivel: 'Fundamentos' };
const { titulo, horas: duracion } = curso;
console.log(titulo, duracion);
```

La parte izquierda de `:` identifica la propiedad original; la derecha es el nuevo nombre local.

### I2

```js
const cursos = [{ horas: 5 }, { horas: 10 }, { horas: 15 }];
const largos = cursos.filter(c => c.horas >= 10);
const total = largos.reduce((suma, c) => suma + c.horas, 0);
console.log(largos, total); // dos cursos, 25
```

Se filtra antes de sumar, por lo que el curso de 5 horas no participa.

### I3

```js
// utilidades.js
export const esPositivo = n => typeof n === 'number' && Number.isFinite(n) && n > 0;
```

```js
// app.js (con "type": "module" en package.json)
import { esPositivo } from './utilidades.js';
console.log(esPositivo(3)); // true
```

Las llaves corresponden a una exportación nombrada y `.js` identifica la ruta relativa.

### A1

```js
function promedio(notas) {
  if (!Array.isArray(notas) || notas.length === 0) {
    throw new Error('Se requiere un array no vacío de números finitos');
  }
  // Recorre índices: every/reduce omiten huecos de los arrays dispersos.
  for (let i = 0; i < notas.length; i += 1) {
    if (!Object.hasOwn(notas, i) || !Number.isFinite(notas[i])) {
      throw new Error('Se requiere un array denso de números finitos');
    }
  }
  const suma = notas.reduce((total, n) => total + n, 0); // Acumula con valor inicial explícito.
  if (!Number.isFinite(suma)) throw new RangeError('Suma fuera de rango');
  return suma / notas.length; // Longitud positiva y elementos previamente comprobados.
}
console.log(promedio([80, 90, 100])); // 90
// promedio([, 80]) provoca Error; promedio([Number.MAX_VALUE, Number.MAX_VALUE]) provoca RangeError.
```

Primero valida estructura y cada posición (incluso huecos); después suma, comprueba finitud y divide por la cantidad. Se rechaza una suma no representable de forma finita en este algoritmo simple; una alternativa puede usar una media incremental o escalada con sus propios límites de precisión. No se debe ocultar un Infinity como si fuera una nota válida.

### A2

```js
function actualizarCurso(cursos, id, cambios) {
  return cursos.map(curso =>
    curso.id === id ? { ...curso, ...cambios, id: curso.id } : { ...curso }
  );
}
const originales = [{ id: 1, titulo: 'HTML' }];
const nuevos = actualizarCurso(originales, 1, { titulo: 'HTML5' });
console.log(originales[0].titulo, nuevos[0].titulo); // HTML HTML5
```

`map` crea un array nuevo y spread crea objetos nuevos. La solución es superficial: si hay objetos anidados, se necesita una estrategia de copia adicional.

### A3

Agrega a `src/catalogo.js`:

```js
export function eliminarCurso(id) {
  const indice = cursos.findIndex(c => c.id === id);
  if (indice === -1) return false;
  cursos.splice(indice, 1);
  return true;
}
```

Agrega al archivo de pruebas:

```js
import { eliminarCurso } from './catalogo.js';

test('elimina un curso una sola vez', () => {
  const curso = agregarCurso({ titulo: 'Curso temporal', horas: 2 });
  assert.equal(eliminarCurso(curso.id), true);
  assert.equal(eliminarCurso(curso.id), false);
  assert.equal(buscarCurso(curso.id), null);
});
```

Busca el índice, devuelve `false` si no existe, elimina con `splice` si existe y comprueba ambas situaciones. El resumen se recalcula, no necesita mantener un total duplicado.

### Retos de la presentación (diapositiva 11)

Datos: `[55, 70, 85, 100]`, aprobación a partir de 70 inclusive. Segundo reto: `{ db: { port: 0 } }`, actualizar solo el puerto a 5432; tercero: probar el valor con puerto 0, sin db y con puerto null. Predice los resultados antes de resolver. Pistas: primero filtra; para una copia superficial copia también la rama db; usa ?? solo para ausencias.

**Soluciones y comprobación:**

```js
const notas = [55, 70, 85, 100];
const aprobadas = notas.filter(n => n >= 70); // Tres valores.
const media = aprobadas.length ? aprobadas.reduce((s, n) => s + n, 0) / aprobadas.length : null;
const cfg = { db: { port: 0 } };
const actualizada = { ...cfg, db: { ...cfg.db, port: 5432 } }; // Aísla la rama que cambia.
const puerto = c => c?.db?.port ?? 5432; // Es respaldo por ausencia, no validación.
console.log(aprobadas, media); // [70,85,100], 85
console.log(cfg.db.port, actualizada.db.port); // 0 5432
console.log(puerto(cfg), puerto({}), puerto({ db: { port: null } })); // 0 5432 5432
```

Si no hay aprobadas devuelve null y no divide por cero. `structuredClone(cfg)` es alternativa para estos datos planos, no todas las clases. `puerto` conserva 0 y requiere una validación adicional si se va a abrir un servidor. El entorno de estos retos es Node local; los presets de la presentación son JavaScript del navegador y no ejecutan Node.

## 13. Evaluación

**Puntaje total: 100. Aprobación sugerida: 80 puntos.**

| Componente | Puntos | Evidencia |
|---|---:|---|
| Conceptos (`const`, `let`, funciones) | 20 | Respuestas razonadas |
| Arrays, objetos y desestructuración | 20 | Código ejecutable |
| Módulos ESM | 15 | Importaciones correctas |
| Laboratorio | 15 | Salidas esperadas |
| Proyecto integrador | 20 | Catálogo funcional y validaciones |
| Buenas prácticas | 10 | Nombres claros, manejo de errores |

**Preguntas de autoevaluación:**

1. ¿Por qué `const` permite cambiar `objeto.propiedad`?
2. ¿Cuál es la diferencia entre `map` y `filter`?
3. ¿Qué devuelve `find` si no encuentra un elemento?
4. ¿Qué ventaja ofrece la desestructuración?
5. ¿Por qué `import { funcion }` usa llaves?
6. ¿Por qué es útil separar `validaciones.js` de `catalogo.js`?

**Respuestas orientativas:** 1) impide reasignar la vinculación, no mutar el objeto; 2) transforma frente a seleccionar; 3) `undefined`; 4) extraer valores con menos código; 5) importa un símbolo nombrado; 6) permite reutilizar y probar las reglas por separado.

**Criterios:** 90–100 excelente; 80–89 aprobado; 60–79 reforzar y repetir prácticas; menos de 60 revisar fundamentos y rehacer el laboratorio. Para validar el proyecto, ejecuta `npm start` y `npm test` y compara con los resultados esperados.

## 14. Hoja de trucos (Cheatsheet)

| Concepto | Sintaxis |
|---|---|
| Constante | `const x = 1;` |
| Variable reasignable | `let x = 1; x++;` |
| Función | `function f(x) { return x * 2; }` |
| Flecha | `const f = x => x * 2;` |
| Objeto | `const c = { id: 1 };` |
| Array | `const a = [1, 2];` |
| Transformar | `a.map(x => x * 2)` |
| Filtrar | `a.filter(x => x > 1)` |
| Buscar | `a.find(x => x === 2)` |
| Acumular | `a.reduce((s, x) => s + x, 0)` |
| Desestructurar objeto | `const { id } = c;` |
| Desestructurar array | `const [primero] = a;` |
| Copia superficial | `const copia = { ...c };` |
| Exportación nombrada | `export const f = () => {};` |
| Importación nombrada | `import { f } from './modulo.js';` |
| Exportación por defecto | `export default f;` |
| Ejecutar | `node archivo.js` |
| Iniciar proyecto | `npm start` |
| Ejecutar pruebas | `npm test` |

## 15. Resumen técnico y checklist

JavaScript moderno permite crear lógica reutilizable y expresiva. `const` y `let` controlan las vinculaciones; las funciones encapsulan comportamientos; objetos y arrays representan datos; desestructuración y spread simplifican operaciones; los módulos ESM separan responsabilidades y facilitan pruebas. En CURSO_DESARROLLO_WEB, estas herramientas sirven como base para posteriores APIs, persistencia y gestión de usuarios.

**Checklist de dominio:**

- [ ] Sé explicar la diferencia entre `const` y `let`.
- [ ] Creo funciones con parámetros, retorno y valores por defecto.
- [ ] Utilizo `map`, `filter`, `find` y `reduce` correctamente.
- [ ] Distingo operaciones que mutan de las que no mutan.
- [ ] Desestructuro objetos y arrays.
- [ ] Configuro ESM con `"type": "module"`.
- [ ] Exporto e importo funciones entre archivos.
- [ ] Ejecuto el laboratorio sin errores.
- [ ] Ejecuto el proyecto integrador y compruebo sus resultados.
- [ ] Resuelvo los ejercicios sin consultar el solucionario.
- [ ] Obtengo al menos 80/100 en la evaluación.

**Siguiente paso sugerido:** M06 módulos y M07 npm, luego M08 JSON, M09 asincronía y M10 archivos. HTTP nativo y APIs llegan en M14 antes de cualquier framework. El destello de asincronía de la presentación es una receta guiada, no un prerrequisito para este módulo.

## Práctica de transferencia · Inyectar una regla de precios

**Requisitos previos.** Funciones y parámetros.

¿Qué cambia al pasar una operación como argumento? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
const cotizar = regla => valor => regla(valor);
const mitad = cotizar(x => x / 2);
console.log(mitad(80), mitad(0));
```

**Resultado esperado**

```text
40 0
```

**Diagnóstico y variación.** La función devuelta recuerda la regla. Crea otra cotización con x => x + 10 y demuestra que la primera sigue dando 40.


## Pedido de cuadernos · Paso 5 de 8

Guarda el siguiente código en `total.mjs` dentro de `pedido-node`.

```js
// Calcula el total en pesos enteros para un pedido de cuadernos.
function total(cantidad) {
  // Rechaza texto, fracciones y cantidades negativas sin convertirlas.
  if (!Number.isSafeInteger(cantidad) || cantidad < 0) {
    throw new RangeError("Cantidad inválida");
  }
  // Comprueba también la precisión del producto.
  const pesos = cantidad * 3500;
  if (!Number.isSafeInteger(pesos)) throw new RangeError("Total fuera de rango");
  return pesos;
}
// Esta llamada es temporal. En el siguiente paso separarás la presentación.
console.log(total(3));
```

Ejecuta `node total.mjs`. Debes ver 10500. Coloca un punto de interrupción en la multiplicación y ejecuta el archivo con el depurador de Node en VS Code. Inspecciona cantidad, avanza una línea y observa pesos. Cambia 3 por −1 usando el signo ASCII `-1`. Explica por qué la excepción ocurre antes del punto de interrupción. Restaura el 3.

## Principiante · Reglas reutilizables

Una fábrica captura el precio. Una función de orden superior puede aplicar esa regla a varias cantidades sin mutar el arreglo.

### Ejercicio guiado

Prueba const conPrecio = precio => cantidad => precio * cantidad y después [1,3].map(conPrecio(3500)).

### Solución razonada

map invoca la función interna por cada elemento. Recibes [3500,10500]. La fábrica se ejecuta una sola vez.

### Reto autónomo

Cambia el precio y conserva el arreglo de entrada. ¿Qué variable captura la función interna?

## Factory Functions y callbacks

Una fábrica crea una función u objeto ya configurado. Un callback es la función que entregas a otra para que la invoque. Una función flecha describe una forma de escribir funciones. Una sola función puede combinar estas características.

Predice las dos líneas que imprimirá este programa. Guárdalo como tarifas.mjs y ejecuta node tarifas.mjs.

```js
// Cada llamada a la fábrica conserva un precio propio.
const crearCotizador = precio => cantidad => precio * cantidad;
const minorista = crearCotizador(3500);
const mayorista = crearCotizador(3000);
// map recibe un callback. La función devuelta por la fábrica acepta la cantidad.
console.log([1, 3].map(minorista).join(','));
console.log(mayorista(3));
```

La primera línea contiene 3500,10500 y la segunda 9000. El parámetro precio sigue disponible cuando se ejecuta la función interna. Cada cotizador conserva el suyo mediante un cierre léxico. El callback de map aquí es síncrono.

**Reto.** Añade una tercera tarifa sin cambiar las dos anteriores. Después explica por qué llamar crearCotizador dentro de map con cada cantidad configuraría precios en lugar de calcular importes.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [Guía JavaScript de MDN: funciones, objetos y asincronía](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Guía de aprendizaje de Node.js: trabajo asíncrono](https://nodejs.org/learn)
