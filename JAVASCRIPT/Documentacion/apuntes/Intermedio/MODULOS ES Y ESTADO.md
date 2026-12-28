# GUÍA DE ESTUDIO — Módulos ES, Estado e Inmutabilidad

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Avanzado  
**Prerrequisitos:** Funciones (M12), POO (M16), DOM (M18).  
**Objetivo:** Organizar aplicaciones medianas separando modelo, estado, cliente HTTP y renderizado mediante módulos ES (`export`/`import`) y actualizaciones inmutables.

## 1. Problema que resuelven los Módulos ES

Sin módulos, los scripts clásicos pueden compartir el ámbito global (no todas las declaraciones globales son propiedades de `window`), generando colisiones de nombres y acoplamiento. Con `<script type="module" src="app.js"></script>`, cada módulo mantiene su propio ámbito, se ejecuta en modo estricto por defecto y declara explícitamente sus dependencias:

```javascript
// math-utils.js — módulo puro sin dependencias del DOM.
export function calcularSubtotal(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

// app.js — importa solo lo que necesita.
// import { calcularSubtotal } from './math-utils.js';
```

## 2. Separación de responsabilidades e inmutabilidad

- **Modelo / Lógica pura:** recibe datos, valida y retorna nuevos arreglos u objetos (`...spread`, `.map()`, `.filter()`), sin tocar el DOM.
- **Estado:** única fuente de verdad en memoria; la persistencia es opcional y se estudiará con localStorage o IndexedDB.
- **UI:** lee el estado, construye nodos seguros con `textContent` y delega eventos.

```javascript
// Actualización inmutable: nunca muta el arreglo original recibido.
export function agregarTarea(lista, nuevaTarea) {
  if (typeof nuevaTarea !== 'string' || !nuevaTarea.trim()) return lista; // Rechaza entradas que no sean texto.
  return [...lista, { id: Date.now(), texto: nuevaTarea.trim(), hecha: false }]; // Ejemplo local: Date.now no garantiza IDs únicos.
}
```

## 3. Buenas prácticas, errores frecuentes y autoevaluación

- **Buena práctica:** mantén el estado en un único objeto o módulo dedicado y evita que distintos archivos modifiquen el DOM de forma desordenada.
- **Error frecuente:** abrir archivos HTML con `<script type="module">` directamente mediante `file://` suele fallar por política CORS del navegador; pruébalos sobre un servidor HTTP local.
- **¿Por qué evitar mutar el estado antes de validar?** Si falla una validación o el guardado en almacenamiento, el estado quedaría corrupto.
- **¿Qué ventaja tiene aislar funciones puras?** Permiten pruebas automatizadas rápidas (`node --test`) sin depender del navegador.

## 4. Práctica paso a paso

1. Crea `estado.js` exportando `agregarTarea` y `completarTarea(lista, id)` de forma inmutable.
2. Verifica en consola que `listaOriginal.length` no cambia tras llamar a `agregarTarea`.

## 5. Laboratorio breve: importar y exportar de verdad

Crea estos tres archivos en la misma carpeta y abre index.html mediante el servidor local de la academia (HTTP).

**estado.js**
```javascript
export function completarTarea(lista, id) {
  // Crea un arreglo nuevo y copia solo el registro modificado.
  return lista.map(tarea => tarea.id === id ? { ...tarea, hecha: true } : tarea);
}
```

**app.js**
```javascript
import { completarTarea } from './estado.js';

const original = [{ id: 1, hecha: false }];
const resultado = completarTarea(original, 1);
console.log(original[0].hecha, resultado[0].hecha); // false, true
console.assert(original !== resultado, 'Debe crear otro arreglo');
console.assert(original[0] !== resultado[0], 'Debe copiar la tarea modificada');
```

**index.html**
```html
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Prueba de módulos</title></head>
<body><h1>Abre la consola para comprobar el resultado</h1>
<script type="module" src="./app.js"></script></body>
</html>
```

**Diagnóstico:** cambia temporalmente la ruta de importación a './inexistente.js' y observa el error en Red/Consola. Restaura la ruta y comprueba las dos aserciones. Después prueba con un identificador que no exista: ningún registro debe cambiar. No se necesita una API externa.

## Referencias oficiales

- MDN Web Docs: JavaScript modules (`import` / `export`), `Array.prototype.map()`, `Array.prototype.filter()`.

## Práctica de diagnóstico

**Prerrequisitos.** Funciones y ámbito.

Crea dos contadores desde una fábrica que inicia en cero y preincrementa. Llama A, A, B.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Esperas 1, 2, 1. Un 3 final revela estado compartido fuera de la fábrica.

## Extensión avanzada M59 — Módulos ES y cierres léxicos

**Objetivos y prerrequisitos.** Repasa funciones, alcance, referencias y M58. Distingue ámbito de módulo y estado por llamada, comprueba enlaces vivos y usa export/import sin depender de frameworks.

Un módulo es como un taller compartido; la fábrica entrega a cada cliente su propia caja. Cada llamada a una función crea un entorno léxico. El cierre conserva acceso a variables de ese entorno aunque la función exterior ya haya terminado. Dos referencias a una misma función no crean nuevos entornos. En cambio, importar repetidamente la misma URL en el mismo entorno de módulos reutiliza su instancia; una variable superior puede ser compartida. El importador puede leer los enlaces vivos de export let, pero no reasignarlos.

### Laboratorio con archivos reales

En una carpeta de práctica crea los siguientes tres archivos. Usa el servidor HTTP local (por ejemplo el que ya empleas con la academia), no file://. Abre index.html y la consola. Si ya dispones de Node.js, también puedes ejecutar node app.mjs desde esa carpeta; es una alternativa de ejecución, no un requisito del módulo JavaScript.

**contador.mjs**

```javascript
// contador.mjs: el estado exportado pertenece a esta instancia del módulo.
export let llamadas = 0;
// Una fábrica crea estado privado para cada consumidor.
export function crearContador(inicio = 0) {
  let total = inicio; // Variable capturada por el cierre.
  return () => { // La función vive después de terminar la fábrica.
    llamadas++; // Actualiza el enlace exportado compartido.
    return ++total; // Actualiza únicamente el contador local.
  };
}
```

**app.mjs**

```javascript
// app.mjs: importación relativa, con extensión explícita.
import { crearContador, llamadas } from './contador.mjs';
// Las llamadas a la fábrica crean dos cierres independientes.
const a = crearContador();
const b = crearContador(10);
// El enlace importado se lee antes y después de ejecutar operaciones.
console.log(llamadas); // 0
console.log(a(), a(), b(), a()); // 1 2 11 3
console.log(llamadas); // 4
```

**index.html**

```html
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Contadores independientes</title></head>
<body><h1>Abre la consola para comprobar las llamadas</h1>
<script type="module" src="./app.mjs"></script></body>
</html>
```

Salida: 0; 1 2 11 3; 4. El enlace llamadas se actualiza en el módulo exportador; es distinto de copiar un número a otra variable. Cambia temporalmente la ruta a un archivo inexistente y lee el error antes de restaurarla. En el laboratorio embebido la URL data contiene código fijo para que el ejemplo funcione aislado; no es el patrón normal de importación ni debe generarse a partir de entradas ajenas.

Export nombrado admite varios nombres; export default ofrece una exportación predeterminada por módulo. No confundas el ámbito compartido del módulo con una nueva instancia de la fábrica. Evita efectos secundarios innecesarios al importar y dependencias circulares: acceder a un enlace todavía no inicializado puede lanzar ReferenceError.

### Reto progresivo y solución razonada

Crea una fábrica con incrementar y reiniciar. Antes de ejecutar, predice las cuatro salidas. **Ayudas:** 1. Cada carrito conserva su inicio. 2. Guarda total dentro de la función. 3. Retorna dos funciones que cierran sobre total. 4. Contrasta con:

```javascript
// Cada llamada abre un entorno léxico independiente.
function crearCarrito(inicio = 0) {
  let total = inicio; // Conserva el estado sin exportarlo.
  return {
    incrementar: () => ++total, // Modifica solo el estado de esta llamada.
    reiniciar: () => (total = inicio) // Recupera el inicio capturado.
  };
}
const primero = crearCarrito(); // Inicia en cero.
const segundo = crearCarrito(10); // Inicia en diez.
console.log(primero.incrementar(), segundo.incrementar(), primero.reiniciar(), segundo.incrementar());
```

Salida: 1, 11, 0, 12. Copiar una referencia al objeto de operaciones no crea un carrito nuevo. Para probar una fábrica defectuosa desplaza total a un ámbito compartido y explica el resultado antes de restaurar.

### Proyectos por grado de autonomía

- Guiado: dos contadores, cada uno con su botón y estado privado.
- Semiguiado: extrae la fábrica a un módulo y crea un adaptador DOM que usa dos instancias y ofrece reinicio independiente.
- Autónomo: organiza dos listas de carrito con añadir, quitar y reiniciar; demuestra que no comparten estado accidentalmente y maneja entradas inválidas. No uses una API externa.

**Evaluación:** independencia de estado (40 %), importación real y separación de responsabilidades (30 %), reinicio y salida reproducible (20 %), explicación de identidad y enlaces vivos (10 %).

Referencias: [Módulos JavaScript (MDN)](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules), [Closures (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures), [import (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import).
