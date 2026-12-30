# GUÍA DE ESTUDIO — Módulo 09: Arquitectura interna y asincronía

**Prerrequisitos:** módulo M05 (funciones y sintaxis moderna), M06 (módulos), M07 (scripts y paquetes) y los fundamentos de callbacks/promesas en JavaScript. Los ejemplos de concurrencia son prácticas nativas, sin Express ni motores externos.

**Nivel:** Intermedio  
**Plataforma:** CURSO_DESARROLLO_WEB  
**Modalidad:** Autodidacta y offline (Node.js instalado)  
**Objetivo:** Comprender V8, Event Loop, callbacks, promesas y `async/await` y aplicarlos a un simulador de tareas concurrentes.

> Esta guía amplía el temario y las actividades del PDF proporcionado con explicaciones, código ejecutable y soluciones. Es material didáctico, no una implementación productiva.


## 1. Preparación

Abre Git Bash en una carpeta de prácticas fuera del repositorio principal. Crea una carpeta nueva y ábrela en VS Code; ejecuta los comandos desde ella:

```bash
node -v
npm -v
mkdir modulo-09
cd modulo-09
mkdir laboratorio
```

Usa una rama LTS que siga recibiendo soporte, según M03. Todos los ejemplos usan APIs nativas: no requieren `npm install`. Registra tus resultados en `BITACORA.md`. Si en otro proyecto se requieren dependencias externas, revisa `DEPENDENCIAS_OFFLINE.md` del curso.

## 2. V8

**Definición:** V8 es el motor JavaScript que analiza y ejecuta código JavaScript en Node.js. Compila código a instrucciones ejecutables y administra memoria mediante recolección de basura. **V8 no es Node.js completo:** Node.js añade APIs del sistema, integración con libuv, módulos y otras capacidades.

**¿Para qué sirve?** Ejecuta las funciones que calculan notas, filtran cursos o validan datos. No ofrece por sí mismo el sistema de archivos `node:fs`.

**Ejemplo (`v8.js`):**

```js
// Datos de práctica: el motor ejecuta JavaScript, sin leer archivos.
const cursos = [{ titulo: 'Node.js', alumnos: 12 }, { titulo: 'HTML', alumnos: 8 }];
const total = cursos.reduce((suma, curso) => suma + curso.alumnos, 0); // Acumula los alumnos de cada curso.
console.log('Alumnos:', total); // Suma verificable: 20.
console.log('Motor V8:', process.versions.v8); // Dato del runtime instalado, no una versión fija.
```

Ejecuta `node v8.js`. La suma será `20`; la versión de V8 depende de tu instalación.

**Para reflexionar:** ¿Qué parte es JavaScript ejecutado por V8 y qué parte corresponde a una API de Node.js? `reduce` es JavaScript; `process.versions` es una API expuesta por Node.js.

## 3. Event Loop

**Definición:** el Event Loop coordina cuándo se ejecutan callbacks y continuaciones de operaciones asíncronas. El motor V8 ejecuta JavaScript; el bucle de eventos no es otro motor ni un hilo que ejecute automáticamente cada promesa. Node.js ejecuta normalmente JavaScript en un hilo principal, pero puede delegar ciertas operaciones de E/S al sistema operativo o al grupo de hilos de libuv. **Asincronía no significa que todo JavaScript se ejecute en paralelo.**

### Ejemplo de orden (`event-loop.js`)

```js
console.log('A: inicio'); // Se ejecuta ahora.
setTimeout(() => console.log('D: temporizador'), 0); // Programa un callback; 0 no significa inmediato.
Promise.resolve().then(() => console.log('C: promesa')); // Programa una microtarea.
console.log('B: fin síncrono'); // Termina el bloque actual antes de las continuaciones.
```

Resultado esperado:

```text
A: inicio
B: fin síncrono
C: promesa
D: temporizador
```

Primero termina el código síncrono; después se procesan las microtareas de promesas; luego se ejecuta el callback del temporizador. **Nota:** las fases de Node incluyen temporizadores, callbacks pendientes, poll (E/S), check (setImmediate) y cierre; la cola de nextTick y las microtareas de V8 no son fases del mismo diagrama. Una cadena interminable de microtareas puede retrasar E/S. Desde libuv 1.45 (Node 20), el procesamiento de temporizadores dentro de las iteraciones ocurre después de poll; eso no convierte el orden de todos los callbacks en una garantía. El orden relativo entre `setImmediate` y `setTimeout(0)` puede variar según el contexto; no construyas lógica que dependa de ese orden.

### Bloqueo del hilo principal

Guarda como `bloqueo.cjs` y ejecútalo con `node bloqueo.cjs`. Hazlo solo en la práctica local; no lo copies a un servidor.

```js
const inicio = Date.now(); // Marca el comienzo de la espera activa.
setTimeout(() => console.log('Temporizador atendido'), 0); // No podrá ejecutarse durante el bucle.
while (Date.now() - inicio < 300) {} // Simulación acotada: ocupa el hilo principal.
console.log('Bloqueo terminado'); // Aparece antes del temporizador, aunque este se programó primero.
```

Mientras ese bucle ocupa el hilo, el Event Loop no puede ejecutar otros callbacks de JavaScript. Evita trabajo CPU-intensivo en el hilo principal de un servidor.

## 4. Callbacks

**Definición:** Un callback es una función que se entrega a otra función para que la invoque posteriormente o al ocurrir un evento. No todos los callbacks son asíncronos: el callback de `map` se ejecuta de manera síncrona. Guarda como `saludar.cjs` y ejecuta `node saludar.cjs`: imprime Hola, Estudiante.

```js
function saludar(nombre, callback) {
  callback(`Hola, ${nombre}`);
}
saludar('Estudiante', mensaje => console.log(mensaje));
```

### Callback asíncrono estilo Node.js

En Git Bash (dentro de modulo-09), crea un archivo de práctica con contenido conocido, sin modificar archivos de la academia:

```bash
printf '%s\n' '{"curso":"Node.js"}' > curso.json
```

Guarda el ejemplo siguiente como `leer.cjs` y ejecuta `node leer.cjs`. Las APIs de archivos se estudiarán en detalle en M10; aquí solo se observa el contrato error-first.

```js
const fs = require('node:fs'); // API nativa, no una biblioteca del navegador.
fs.readFile('curso.json', 'utf8', (error, contenido) => { // Inicia lectura relativa a cwd.
  if (error) { // Atiende el error antes de usar el resultado.
    console.error('No se pudo leer:', error.code); // Diagnóstico en stderr.
    process.exitCode = 1; // La CLI debe indicar que la lectura falló.
    return; // Evita imprimir un contenido inexistente.
  }
  console.log(contenido); // El texto leído, no un objeto JSON parseado.
});
```

El patrón habitual es `(error, resultado)`. La primera ejecución imprime el JSON como texto. Cambia temporalmente el nombre del fichero en tu carpeta de práctica y ejecuta de nuevo:

```bash
mv curso.json curso.temporal.json
node leer.cjs
echo $?
mv curso.temporal.json curso.json
```

La ausencia produce `ENOENT` en stderr y el código 1; recupera el nombre al terminar. No confundir la disponibilidad del archivo con una promesa cumplida.

## 5. Promesas

**Definición:** Una promesa representa un resultado que puede estar **pendiente**, **cumplido** o **rechazado**. Permite encadenar resultados con `.then()` y manejar rechazos con `.catch()`. Guarda el ejemplo como `promesa.cjs` y ejecuta `node promesa.cjs`; cambia el argumento de 1 a 0 para observar el rechazo controlado.

```js
function consultarCurso(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!Number.isInteger(id) || id <= 0) {
        reject(new Error('ID inválido'));
        return;
      }
      resolve({ id, titulo: 'Node.js' });
    }, 100);
  });
}

consultarCurso(1)
  .then(curso => console.log(curso))
  .catch(error => console.error(error.message));
```

**Métodos importantes:** `Promise.all` cumple cuando todas cumplen y rechaza cuando observa un rechazo; no cancela otras tareas. `Promise.allSettled` espera todos los resultados e informa éxitos y fallos. `Promise.race` adopta el primer cumplimiento o rechazo que se asiente. `Promise.any` cumple con el primer éxito y rechaza con AggregateError si todos rechazan. Con un arreglo vacío all y allSettled cumplen con [], any rechaza y race permanece pendiente. Los resultados de all/allSettled conservan el orden de entrada. Ningún combinador inicia funciones por sí solo ni convierte JavaScript CPU-intensivo en trabajo paralelo.

## 6. Async/await

**Definición:** `async` declara una función que devuelve una promesa. `await` suspende la continuación de esa función hasta que la promesa se asiente, sin bloquear por sí mismo el hilo principal; un rechazo se comporta como una excepción en el punto del await. Guarda como `guardar.cjs` en la carpeta de práctica y ejecuta `node guardar.cjs`. No requiere HTTP; se crea o reemplaza solo el archivo ficticio progreso.json de esa carpeta.

```js
const fs = require('node:fs/promises');

async function guardarProgreso() {
  const progreso = { estudiante: 'Ana', completadas: 3 };
  try {
    await fs.writeFile('progreso.json', JSON.stringify(progreso, null, 2));
    const texto = await fs.readFile('progreso.json', 'utf8');
    console.log(JSON.parse(texto));
  } catch (error) {
    console.error('Error de archivo:', error.message); // Se informa el motivo concreto.
    process.exitCode = 1; // La CLI señala el fallo a quien la invocó.
  }
}

guardarProgreso(); // Inicia el trabajo; la función controla sus propios errores.
```

La salida debe contener estudiante Ana y completadas 3; revisa progreso.json. Si existe un directorio con ese nombre, la escritura falla y el programa informa el error.

**Secuencial vs. concurrente:** guarda como `comparar.cjs` y ejecuta `node comparar.cjs`. Los tiempos ilustran la superposición, no son criterios exactos de rendimiento.

```js
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms)); // Modela una espera sin bloqueo activo.
async function ejemplo() {
  let inicio = Date.now(); // Inicio de las dos esperas secuenciales.
  await esperar(100); // La segunda no comienza hasta que esta finaliza.
  await esperar(100);
  console.log('Secuencial:', Date.now() - inicio, 'ms'); // Aproximadamente 200 ms.
  inicio = Date.now(); // Mide el segundo escenario por separado.
  await Promise.all([esperar(100), esperar(100)]); // Ambas se programan antes de esperar.
  console.log('Concurrente:', Date.now() - inicio, 'ms'); // Aproximadamente 100 ms.
}
ejemplo().catch(error => { console.error(error.message); process.exitCode = 1; });
```

Los tiempos son orientativos y dependen del sistema. Usa `Promise.all` cuando las tareas sean independientes y quieras esperar a todas.

### Cancelación cooperativa y plazos sin conexión

Una señal no mata una función arbitraria; la operación debe admitirla. Guarda como `cancelar.mjs` y ejecuta `node cancelar.mjs`. La primera espera tiene cancelación explícita y la segunda un plazo; solo se necesita Node nativo.

```js
import { setTimeout as esperar } from 'node:timers/promises'; // Temporizador que devuelve una promesa.
const control = new AbortController(); // Permite solicitar cancelación.
const tarea = esperar(1000, 'terminada', { signal: control.signal }); // Espera cooperativa.
control.abort(); // Solicita cancelar antes de esperar el resultado.
try {
  console.log(await tarea); // Si no hubiera cancelación, imprimiría terminada.
} catch (error) {
  if (error.name !== 'AbortError') throw error; // No oculta otros errores.
  console.log('Cancelación explícita:', error.name);
}
try {
  await esperar(200, 'lista', { signal: AbortSignal.timeout(20) }); // Plazo menor que la espera.
  console.log('lista');
} catch (error) {
  if (error.name !== 'AbortError') throw error;
  console.log('Plazo agotado:', error.name);
}
```

Se esperan dos mensajes AbortError. Retira control.abort() para observar el éxito del primer escenario; invierte las demoras de la segunda espera para obtener lista. No juzgues la exactitud de los milisegundos. La señal del plazo tiene motivo TimeoutError, pero esta API de temporizadores rechaza con AbortError.

### `fetch()` nativo y `AbortSignal.timeout()` en Node.js (transferencia opcional, después de M14)

Node incorpora fetch; no requiere node-fetch. Los conceptos HTTP se estudian en M14, y no son prerrequisito de esta práctica de asincronía. Para esta ampliación guarda como `consulta.mjs`, ejecuta `node consulta.mjs` con conexión al endpoint público y sin enviar datos personales. Una petición podría fallar por red, DNS, respuesta HTTP o plazo; no hay respuesta textual fija. El laboratorio obligatorio anterior funciona offline:

```js
try {
  const res = await fetch('https://api.github.com/zen', {
    signal: AbortSignal.timeout(3000) // Cancela automáticamente tras 3 segundos
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  console.log(await res.text());
} catch (error) {
  console.error('Fallo o timeout:', error.name, error.message); // Diferencia motivo y nombre del error.
  process.exitCode = 1;
}
```

## 7. Analogía y diagrama

Imagina una **biblioteca**: V8 es quien procesa las instrucciones del bibliotecario; el Event Loop es el coordinador que atiende tareas listas; un callback es el aviso de que un libro está disponible; una promesa es el comprobante de una solicitud pendiente; `await` permite continuar la atención cuando llega el libro, sin mantener inmóvil toda la biblioteca.

### Diagrama del ciclo de trabajo

```mermaid
flowchart TD
    A[Solicitud de un estudiante] --> B[Ejecutar JavaScript con V8]
    B --> C{¿Requiere operación asíncrona?}
    C -- No --> D[Producir resultado]
    C -- Sí --> E[Iniciar operación de E/S o temporizador]
    E --> F[La operación queda lista]
    F --> G[Event Loop y colas correspondientes]
    G --> H[Ejecutar callback o continuación]
    H --> D
    D --> I[Responder o registrar progreso]
```

### Flujo de aprendizaje del módulo

```text
Definir entradas → Implementar una unidad pequeña → Ejecutar → ¿Funciona?
                                                        ├─ No → Depurar → Repetir
                                                        └─ Sí → Documentar → Avanzar
```

## 8. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Validar argumentos antes de iniciar tareas | Errores difíciles de diagnosticar |
| Usar `try/catch` alrededor de `await` | Rechazos sin manejar |
| Elegir `Promise.allSettled` cuando se admiten fallos parciales | Perder el reporte de tareas exitosas |
| Separar datos, lógica y presentación | Código difícil de probar |
| Evitar bucles pesados en el hilo principal | Bloquear solicitudes |
| Registrar entradas, salidas y errores | Pruebas irreproducibles |
| No subir `.env`, claves ni tokens | Exposición de secretos |
| Probar en una carpeta temporal aislada antes de integrar en main | Romper la plataforma principal |

**Errores frecuentes:** olvidar `await`; confundir `setTimeout` con una garantía de tiempo exacto; usar `forEach(async ...)` esperando que espere las promesas; mezclar callbacks y promesas sin control; asumir que los paquetes externos están instalados.

## 9. Laboratorio guiado: tareas concurrentes

**Objetivo:** observar cómo tres tareas de CURSO_DESARROLLO_WEB pueden avanzar con esperas asíncronas independientes.

**Paso 1.** Crea `laboratorio/tareas.js`:

```js
function ejecutarTarea(nombre, demora, debeFallar = false) {
  return new Promise((resolve, reject) => {
    if (typeof nombre !== 'string' || !nombre.trim()) {
      reject(new Error('Nombre inválido'));
      return;
    }
    if (!Number.isInteger(demora) || demora < 0 || demora > 10000) {
      reject(new Error('Demora inválida'));
      return;
    }
    if (typeof debeFallar !== 'boolean') { // Rechaza valores ambiguos como 'false'.
      reject(new TypeError('debeFallar debe ser booleano'));
      return;
    }
    setTimeout(() => {
      if (debeFallar) reject(new Error(`${nombre}: error simulado`));
      else resolve(`${nombre}: completada`);
    }, demora);
  });
}

async function iniciar() {
  const inicio = Date.now();
  const resultados = await Promise.allSettled([
    ejecutarTarea('Cargar cursos', 300),
    ejecutarTarea('Consultar progreso', 150),
    ejecutarTarea('Generar reporte', 200, true)
  ]);
  resultados.forEach((resultado, indice) => {
    console.log(`Tarea ${indice + 1}:`,
      resultado.status === 'fulfilled' ? resultado.value : resultado.reason.message);
  });
  console.log('Tiempo aproximado:', Date.now() - inicio, 'ms');
}

iniciar().catch(error => { console.error(error.message); process.exitCode = 1; });
```

**Paso 2.** Ejecuta:

```bash
node laboratorio/tareas.js
```

**Paso 3.** Comprueba que hay dos tareas completadas y una fallida. El tiempo total suele acercarse al de la tarea más lenta, no a la suma, porque las esperas se superponen.

**Paso 4.** Prueba entradas válidas: `('Cursos', 0)`, `('Cursos', 100)` y `('Notas', 200)`. Prueba entradas inválidas: `('', 100)` y `('Cursos', -1)`. Añade las pruebas dentro de un `Promise.allSettled` para registrar sus resultados.

**Paso 5.** Registra en `BITACORA.md` fecha, comando, resultado observado, explicación y mejoras. No se necesitan credenciales ni paquetes externos.

## 10. Proyecto integrador: simulador de tareas concurrentes

**Contexto:** una plataforma educativa necesita simular tres operaciones: cargar cursos, consultar progreso y generar un reporte. Debe mostrar resultados, manejar fallos individuales y permitir pruebas repetibles.

### Estructura

```text
modulo-09/
├── package.json
├── README.md
├── BITACORA.md
├── src/
│   ├── simulador.js
│   └── index.js
└── test/
    └── simulador.test.js
```

### Paso 1. `package.json`

Desde la carpeta de práctica modulo-09 crea las carpetas nuevas con `mkdir -p src test`. Los ejemplos del proyecto son ESM (`"type": "module"`); las pruebas preparadas del futuro M15 son infraestructura auxiliar: ejecútalas sin necesidad de dominar aún su implementación. Los archivos anteriores con require tienen extensión .cjs deliberadamente.

```json
{
  "name": "curso-desarrollo-web-asincronia",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/index.js",
    "test": "node --test"
  }
}
```

### Paso 2. `src/simulador.js`

```js
// Simulación sin red: cada entrada se convierte en una promesa, incluso si es inválida.
export async function ejecutarTarea(tarea) {
  if (tarea === null || typeof tarea !== 'object' || Array.isArray(tarea)) {
    throw new TypeError('Se esperaba un objeto de tarea'); // async convierte este fallo en rechazo.
  }
  const { nombre, demoraMs, fallar = false } = tarea; // Lee los parámetros antes de programar.
  if (typeof nombre !== 'string' || nombre.trim() === '') {
    throw new TypeError('El nombre es obligatorio');
  }
  if (!Number.isInteger(demoraMs) || demoraMs < 0 || demoraMs > 10000) {
    throw new RangeError('demoraMs debe estar entre 0 y 10000');
  }
  if (typeof fallar !== 'boolean') throw new TypeError('fallar debe ser booleano');
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fallar) reject(new Error(`Falló ${nombre}`)); // Rechazo intencional para practicar.
      else resolve({ nombre, estado: 'completada' }); // Resultado propio de esta tarea.
    }, demoraMs); // No bloquea el hilo mientras espera.
  });
}

export async function ejecutarLote(tareas) {
  if (!Array.isArray(tareas)) throw new TypeError('Se esperaba un arreglo');
  const inicio = Date.now(); // Tiempo aproximado, no una métrica de aceptación.
  // Array.from visita también posiciones vacías; una ausencia se registra como fallo.
  // ejecutarTarea es async: ninguna entrada inválida aborta la construcción del lote.
  const pendientes = Array.from(tareas, tarea => ejecutarTarea(tarea));
  const resultados = await Promise.allSettled(pendientes); // Espera éxito o rechazo de cada posición.
  return {
    duracionMs: Date.now() - inicio,
    exitos: resultados.filter(r => r.status === 'fulfilled').length,
    fallos: resultados.filter(r => r.status === 'rejected').length,
    resultados: resultados.map((r, indice) => ({
      tarea: indice + 1, // Identificador en el orden original, no en orden de llegada.
      estado: r.status,
      detalle: r.status === 'fulfilled' ? r.value : String(r.reason?.message ?? r.reason)
    }))
  };
}
```

### Paso 3. `src/index.js`

```js
import { ejecutarLote } from './simulador.js';

const tareas = [
  { nombre: 'Cargar cursos', demoraMs: 300 },
  { nombre: 'Consultar progreso', demoraMs: 150 },
  { nombre: 'Generar reporte', demoraMs: 200, fallar: true }
];

try {
  const reporte = await ejecutarLote(tareas);
  console.log(JSON.stringify(reporte, null, 2));
} catch (error) {
  console.error('No se pudo ejecutar el lote:', error.message);
  process.exitCode = 1;
}
```

### Paso 4. `test/simulador.test.js`

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { ejecutarTarea, ejecutarLote } from '../src/simulador.js';

test('tarea válida', async () => {
  const resultado = await ejecutarTarea({ nombre: 'Curso', demoraMs: 0 });
  assert.equal(resultado.estado, 'completada');
});

test('nombre inválido', async () => {
  await assert.rejects(ejecutarTarea({ nombre: '', demoraMs: 0 }), /nombre/);
});

test('demora inválida', async () => {
  await assert.rejects(ejecutarTarea({ nombre: 'Curso', demoraMs: -1 }), /demoraMs/);
});

test('lote con fallo parcial', async () => {
  const reporte = await ejecutarLote([
    { nombre: 'Cursos', demoraMs: 0 },
    { nombre: 'Reporte', demoraMs: 0, fallar: true }
  ]);
  assert.equal(reporte.exitos, 1);
  assert.equal(reporte.fallos, 1);
});
test('entrada ausente o inválida no pierde los éxitos', async () => {
  const reporte = await ejecutarLote([
    { nombre: '', demoraMs: 0 }, null, ,
    { nombre: 'Cursos', demoraMs: 0 }
  ]);
  assert.equal(reporte.exitos, 1);
  assert.equal(reporte.fallos, 3);
  assert.deepEqual(reporte.resultados.map(r => r.estado), [
    'rejected', 'rejected', 'rejected', 'fulfilled'
  ]);
});
```

### Paso 5. Ejecución y verificación

```bash
npm start
npm test
```

Resultado esperado: npm start informa dos éxitos y un fallo; npm test supera cinco pruebas. La duración varía. Contrato: rechazar un argumento que no sea arreglo; dentro de un arreglo, cada entrada inválida (también null o una posición vacía) se registra como rechazo individual. No usar map con huecos: omite sus callbacks, pero allSettled interpreta esos huecos como valores undefined. Una función async transforma excepciones síncronas de validación en rechazos y evita abandonar el lote dejando rechazos sin atender.

**Criterios de aceptación:** las tareas independientes se inician juntas; el reporte conserva el orden de entrada; se informa cada fallo sin ocultar los éxitos; los parámetros inválidos producen errores claros; las pruebas se pueden repetir.

### Modalidades del mismo proyecto

- **Guiada:** sigue los cinco pasos; predice resultados y verifica la salida.
- **Semiguiada:** incorpora un lote vacío, un valor null y una demora 10001. No cambies la estructura del reporte. Pistas: valida antes de temporizar y comprueba los contadores. Solución: el lote vacío retorna contadores 0 y []; null y demora excesiva son rechazos individuales. Los éxitos restantes se conservan.
- **Autónoma:** aplica un máximo de dos operaciones activas sin cambiar el orden del reporte. Antes de escribirlo, estudia la sección 16 y su ejercicio enlazado. Criterios: límite verificable sin reloj de pared, una excepción y un rechazo no pierden los otros resultados, conserva el orden, prueba lista vacía y explica que el límite no crea hilos ni garantiza una tasa. Solución razonada en el ejercicio de concurrencia: convierte cada entrada a una función que invoca ejecutarTarea cuando se le asigna una plaza; transforma sus resultados a la forma del reporte y calcula los contadores. No pases promesas ya iniciadas.

**Fases de entrega:** planificación → prototipo → validación → refactorización → documentación. Adjunta `README.md` con comandos, `BITACORA.md` con evidencias y una lista de mejoras.

**Integración futura:** conecta el simulador con servicios reales de cursos, estudiantes y progreso mediante interfaces separadas. No sustituyas directamente los servicios existentes sin pruebas. Las demoras simuladas no equivalen a peticiones reales ni garantizan concurrencia ilimitada.

## 11. Ejercicios por niveles

### Nivel 1 — Comprensión

1. Predice el orden de salida del siguiente código y justifícalo:

```js
console.log('uno');
setTimeout(() => console.log('tres'), 0);
Promise.resolve().then(() => console.log('dos'));
```

2. Explica la diferencia entre V8, Node.js y Event Loop con tus palabras.
3. Identifica si los callbacks de `map()` y `setTimeout()` se ejecutan de forma síncrona o asíncrona.

### Nivel 2 — Aplicación

4. Convierte este callback en una promesa:

```js
function buscarCurso(id, callback) {
  setTimeout(() => {
    if (!Number.isInteger(id) || id <= 0) callback(new Error('ID inválido'));
    else callback(null, { id, nombre: 'Node.js' });
  }, 50);
}
```

5. Usa `async/await` y `try/catch` para consumir la función convertida. Prueba un ID válido y otro inválido.
6. Ejecuta dos tareas de 100 ms con `Promise.all` y explica por qué la duración aproximada no es 200 ms.

### Nivel 3 — Integración

7. Amplía el lote original con un null y una tarea válida adicional; predice los contadores sin perder éxitos.
8. Comprueba la validación existente para impedir demoras superiores a 10 segundos y escribe una prueba automática de ese límite.
9. Diseña una estrategia para incorporar este simulador a la plataforma educativa sin modificar de inmediato el sistema de producción.

**Ayudas progresivas para los retos:** 1. distingue orden de inicio, orden de finalización y orden de salida; 2. usa new Promise, all o allSettled según el objetivo; 3. introduce una entrada válida y una inválida, observa el reporte y compara las posiciones; 4. contrasta con el solucionario completo y repite con una variación.

## 12. Solucionario paso a paso

**1.** Se imprime `uno`, luego `dos` y finalmente `tres`. La primera instrucción es síncrona; la promesa se procesa como microtarea; el temporizador se ejecuta después.

**2.** V8 ejecuta JavaScript; Node.js proporciona el entorno y APIs; el Event Loop organiza la ejecución de callbacks y continuaciones cuando las operaciones están listas.

**3.** `map()` invoca su callback síncronamente para cada elemento; `setTimeout()` programa un callback para una fase posterior.

**4.** Versión basada en promesas:

```js
function buscarCursoAsync(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!Number.isInteger(id) || id <= 0) reject(new Error('ID inválido'));
      else resolve({ id, nombre: 'Node.js' });
    }, 50);
  });
}
```

**5.** Consumo con control de errores:

```js
async function probar(id) {
  try {
    console.log(await buscarCursoAsync(id));
  } catch (error) {
    console.log('Error controlado:', error.message);
  }
}
await probar(1);
await probar(-1);
```

Para ejecutar ambos fragmentos juntos, guárdalos en un archivo `.mjs` o configura `"type": "module"`.

**6.** Ejemplo:

```js
const pausa = ms => new Promise(resolve => setTimeout(resolve, ms));
const inicio = Date.now();
await Promise.all([pausa(100), pausa(100)]);
console.log(Date.now() - inicio);
```

Ambos temporizadores comienzan sin esperar al otro, por lo que la duración suele acercarse a 100 ms, más la sobrecarga del sistema. Guarda como `tres.mjs` la variante de la diapositiva 11 con tres esperas de 200 ms:

```js
const pausa = ms => new Promise(resolve => setTimeout(resolve, ms)); // Espera sin bucle activo.
const inicio = Date.now(); // Registra el inicio del grupo.
await Promise.all([pausa(200), pausa(200), pausa(200)]); // Inicia las tres antes de esperar.
console.log('Lote terminado:', Date.now() - inicio, 'ms'); // Aproximadamente 200 ms, no 600.
```

Ejecuta node tres.mjs; el mensaje debe aparecer una vez, sin exigir un tiempo exacto.

**7.** En src/index.js agrega null y { nombre: 'Extra', demoraMs: 0 } al arreglo original. ejecutarLote usa Promise.allSettled, por lo que conserva éxitos y rechazos. Comprueba exitos === 3 y fallos === 2, con las cinco posiciones originales.

**8.** La función ya valida `demoraMs > 10000`. Añade esta prueba:

```js
test('rechaza demoras excesivas', async () => {
  await assert.rejects(
    ejecutarTarea({ nombre: 'Curso', demoraMs: 10001 }),
    /demoraMs/
  );
});
```

**9.** Define una interfaz para operaciones asíncronas, conserva la implementación actual, añade pruebas de contrato y habilita el nuevo componente en un entorno de desarrollo. Documenta las diferencias, revisa registros y prepara una forma de volver a la implementación anterior.

## 13. Evaluación y criterios de aprobación

**Parte A — Conceptos (25 puntos).** Define V8 y Event Loop (10); explica callbacks y promesas (10); diferencia `await` de bloqueo del hilo (5).

**Parte B — Implementación (35 puntos).** Construye el simulador modular (15); valida argumentos (10); maneja resultados y fallos (10).

**Parte C — Pruebas (25 puntos).** Demuestra un caso exitoso (8), un error de validación (8) y un fallo parcial (9).

**Parte D — Documentación (15 puntos).** Presenta comandos reproducibles (5), `BITACORA.md` (5) y propuesta de integración (5).

**Aprobación recomendada:** al menos **80/100** puntos.

### Preguntas de autoevaluación

- ¿Qué diferencia existe entre una promesa pendiente y una rechazada?
- ¿Por qué una tarea intensiva en CPU puede perjudicar al servidor?
- ¿Cuándo conviene `Promise.allSettled` en lugar de `Promise.all`?
- ¿Qué archivos necesita otra persona para repetir el proyecto?
- ¿Cómo evitarías introducir regresiones en CURSO_DESARROLLO_WEB?

**Orientación para las respuestas:** una promesa pendiente aún no se ha asentado; una rechazada terminó con error. El trabajo CPU-intensivo ocupa el hilo principal. `allSettled` permite informar resultados parciales. Para reproducir el proyecto se requieren `package.json`, `src/`, `test/` y las instrucciones. Para evitar regresiones, prueba aislado antes de integrar.

## 14. Hoja de trucos (Cheatsheet)

| Concepto | Sintaxis / recordatorio |
|---|---|
| Ejecutar archivo | `node archivo.js` |
| Ver versión | `node -v` |
| Callback | `operacion((error, resultado) => {})` |
| Crear promesa | `new Promise((resolve, reject) => {})` |
| Éxito | `.then(valor => ...)` |
| Rechazo | `.catch(error => ...)` |
| Función asíncrona | `async function cargar() {}` |
| Esperar promesa | `await operacion()` |
| Controlar fallo | `try { await ... } catch (e) { ... }` |
| Esperar todas | `Promise.all([...])` |
| Conservar resultados parciales | `Promise.allSettled([...])` |
| Primer éxito | `Promise.any([...])` |
| Primer resultado asentado | `Promise.race([...])` |
| Cancelar espera compatible | `AbortController` / `AbortSignal.timeout(ms)` |
| Temporizador | `setTimeout(callback, ms)` |
| Pruebas nativas | `node --test` |
| Iniciar proyecto | `npm start` |
| Ejecutar pruebas | `npm test` |

## 15. Resumen técnico y checklist

V8 ejecuta el código JavaScript; Node.js añade APIs y mecanismos para interactuar con el sistema. El Event Loop coordina la ejecución de tareas listas; los callbacks representan funciones que otras funciones invocan; las promesas modelan resultados futuros; `async/await` facilita escribir y manejar operaciones asíncronas. En CURSO_DESARROLLO_WEB, estos conceptos permiten diseñar operaciones de cursos, evaluaciones y progreso con manejo explícito de errores.

### Checklist de finalización

- [ ] Puedo explicar qué es V8 y qué no hace.
- [ ] Puedo predecir el orden básico de código síncrono, promesas y temporizadores.
- [ ] Puedo distinguir callbacks síncronos y asíncronos.
- [ ] Puedo crear y consumir promesas.
- [ ] Puedo utilizar `async/await` y `try/catch`.
- [ ] Sé elegir entre `Promise.all` y `Promise.allSettled`.
- [ ] Ejecuté el laboratorio y documenté resultados.
- [ ] Construí el proyecto integrador con sus archivos.
- [ ] Pasé las pruebas con `npm test`.
- [ ] Resolví ejercicios de los tres niveles.
- [ ] Alcancé al menos 80 puntos en la evaluación.

---

**Fin del Módulo 09 — CURSO_DESARROLLO_WEB.**

## Práctica de transferencia · Predecir microtareas

**Requisitos previos.** Promesas y callbacks.

¿Puede una promesa ya resuelta interrumpir el bloque actual? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
console.log("inicio");
Promise.resolve().then(() => console.log("promesa"));
setTimeout(() => console.log("temporizador"), 0);
console.log("fin");
```

**Resultado esperado**

```text
inicio
fin
promesa
temporizador
```

**Diagnóstico y variación.** El bloque síncrono termina antes de procesar la reacción de la promesa. Invierte el orden en que programas las dos operaciones. Un retraso de cero no garantiza ejecución inmediata.


## 16. Concurrencia limitada: un trabajo por plaza disponible

**Nivel:** Intermedio. **Prerrequisitos:** funciones, promesas, `async/await`, manejo de excepciones y combinadores. **Competencia:** limitar solicitudes simultáneas, conservar resultados parciales y detectar regresiones sin depender de tiempos aleatorios.

Un arreglo de promesas ya iniciadas no equivale a un arreglo de funciones que permiten iniciarlas después. Si haces `Promise.all(ids.map(descargar))`, la ejecución de `map` invoca todas las descargas. `Promise.all` coordina los resultados, no limita su inicio. `Promise.allSettled` también espera operaciones que pueden estar corriendo simultáneamente. Para limitar la carga, entrega funciones aún no ejecutadas a un conjunto de trabajadores.

```text
Entrada:      [ A, B, C, D ]
Trabajador 1:   A ──────────────────►
Trabajador 2:      B ─► C ─► D ─►
Resultado:    [ A, B, C, D ] (orden original)
```

Si B termina primero, su trabajador puede tomar C sin esperar A. La solución toma una copia superficial de las funciones al inicio para que cambios posteriores en el arreglo original no alteren el lote admitido; no congela el estado interno de cada función. Cada trabajador reserva un índice antes del siguiente `await`; en el mismo hilo no existe una pausa entre leer e incrementar ese índice. El resultado se escribe en su posición original. El límite controla operaciones pendientes, no crea hilos de JavaScript ni garantiza una tasa de peticiones por segundo.

| Necesidad | Estrategia |
|---|---|
| Operaciones dependientes | await secuencial |
| Todo o un error de un grupo pequeño | Promise.all |
| Registrar éxito y fallo de todas | Promise.allSettled |
| Procesar muchas operaciones sin saturar | Trabajadores con límite de concurrencia |
| Trabajo de CPU costoso | Evaluar worker_threads, no limitar solamente promesas |

### Laboratorio de transferencia

Abre el [ejercicio de resultados asíncronos](../../Ejercicios/Intermedio/02-resultados-asincronos/index.html), que conserva el ejercicio original y añade una solución separada. Desde la raíz de una copia del repositorio en Git Bash, ejecuta:

```bash
cd NODE/Ejercicios/Intermedio/02-resultados-asincronos
node concurrencia.cjs
node --test concurrencia.test.cjs
```

La demostración devuelve éxito de inventario, error de conexión ficticio y éxito de precios. Las pruebas crean promesas controladas por el alumno: liberan B antes que A y verifican que nunca hay más de dos activas y que los resultados conservan su orden. No utilizan la latencia de una API como criterio. La lista de funciones debe ser un arreglo denso de invocables: un hueco o un elemento no invocable invalida todo el contrato antes de iniciar trabajo. Esto difiere del proyecto de objetos, que registra errores de cada elemento.

### Cancelación, plazos y resultados

Una promesa rechazada no detiene automáticamente a las demás. Un temporizador que gana `Promise.race` tampoco cancela la operación restante. Cuando la API lo soporta, propaga una señal de abortar y distingue un fallo real de una cancelación solicitada. El ejemplo de concurrencia no implementa cancelación: todas las funciones admitidas terminan y cada resultado queda registrado. Si una función nunca se resuelve, el conjunto continúa pendiente. En sistemas reales añade plazos coherentes con la operación y no reintentes automáticamente operaciones con efectos no idempotentes.

El Event Loop tiene fases y colas. El orden A-B-C-D del ejemplo anterior es correcto para ese programa; no generalices a cualquier combinación de microtareas, `process.nextTick`, `setImmediate` y temporizadores. En particular, el contexto de módulos ES y CommonJS puede influir en la ejecución de microtareas. Consulta la [explicación oficial del Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick).

### Diagnóstico y criterio de dominio

1. Predice qué ocurre al usar límite 1 y límite mayor que la cantidad de funciones.
2. Invierte el orden de las respuestas sin modificar el orden esperado del resultado.
3. Introduce una excepción inmediata y un rechazo asíncrono; confirma que las otras operaciones terminan.
4. Comprueba que un límite 0 y una lista con un valor no invocable se rechazan antes de iniciar trabajo.
5. **Reto:** describe (sin implementarlo todavía) cómo agregarías cancelación de tareas pendientes y distinguirías «cancelado» de «error».

**Referencias:** [Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick), [API de temporizadores](https://nodejs.org/api/timers.html) y [AbortController de Node](https://nodejs.org/api/globals.html#class-abortcontroller).

## Intermedio · Orden de ejecución

El bucle de eventos puede atender otras tareas mientras se completa una lectura. await suspende esa función. Una multiplicación extensa sigue ocupando el hilo.

### Ejercicio guiado

En un archivo ejecuta console.log('A'), luego setTimeout(() => console.log('B'), 0), Promise.resolve().then(() => console.log('C')) y por último console.log('D'), cada expresión en su propia línea.

### Solución razonada

A y D son síncronas. La microtarea C se procesa antes del temporizador B. El retraso cero no da prioridad al temporizador.

### Reto autónomo

Reemplaza la microtarea por una lectura de disco. Explica por qué el orden relativo con el temporizador deja de estar garantizado.
