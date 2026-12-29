# GUÍA DE ESTUDIO — Módulo 12: Eventos y Streams en Node.js

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Intermedio  
**Requisitos:** una rama LTS con soporte vigente (consulta M03), módulos M06, asincronía M09, archivos M10 y proceso M11  
**Objetivo:** Dominar `node:events` (`EventEmitter`) y `node:fs` (`createReadStream`, `createWriteStream`) y `node:stream/promises` (`pipeline`) para construir arquitecturas desacopladas y procesar archivos grandes sin saturar la memoria.

---


## 1. `node:events` y `EventEmitter`

En Node.js, gran parte de las APIs internas (`http.Server`, `process`, `fs.ReadStream`) heredan de `EventEmitter`. Este patrón permite que un componente **emita** eventos cuando ocurre algo y otros componentes **reaccionen** sin acoplarse directamente.

```js
import { EventEmitter } from 'node:events';

const bus = new EventEmitter();

// Se ejecuta una sola vez
bus.once('sistema:listo', () => {
  console.log('Sistema inicializado');
});

// Se ejecuta cada vez que se emite el evento
const onPedido = (pedido) => console.log('Pedido recibido:', pedido.id);
bus.on('pedido:creado', onPedido);

bus.emit('sistema:listo');
bus.emit('sistema:listo'); // No vuelve a ejecutarse
bus.emit('pedido:creado', { id: 'ORD-101' });

// Eliminar listener cuando ya no sea necesario
bus.off('pedido:creado', onPedido);
```

---

## 2. Clases con `EventEmitter` y manejo de `'error'`

Puedes extender `EventEmitter` en tus propias clases para emitir eventos de dominio.

```js
import { EventEmitter } from 'node:events';

class GestorTareas extends EventEmitter {
  completar(nombre) {
    if (!nombre) {
      this.emit('error', new Error('Nombre de tarea requerido'));
      return;
    }
    this.emit('tarea:completada', { nombre, fecha: new Date().toISOString() });
  }
}

const gestor = new GestorTareas();
// Regla crítica: siempre registra un listener para 'error'
gestor.on('error', (err) => console.error('Error controlado:', err.message));
gestor.on('tarea:completada', (info) => console.log('Completada:', info.nombre));

gestor.completar('Subir proyecto');
gestor.completar('');
```

> **Advertencia:** Si se emite `'error'` en un `EventEmitter` sin ningún listener registrado, Node.js lanza la excepción de forma síncrona; **si nadie la captura, termina el proceso**. Un `try/catch` alrededor de esa llamada puede capturarla. Un listener asíncrono que rechaza una promesa requiere su propio manejo de errores.

---

## 3. `node:stream`: procesar datos por *chunks*

Leer un archivo de 2 GB con `fs.readFile()` intenta cargarlo completo en RAM. Con un **Stream**, Node.js lee y procesa fragmentos (*chunks*) de forma progresiva con un consumo que suele depender del búfer y del ritmo de procesamiento en lugar del tamaño total. `highWaterMark` es un umbral de contrapresión, no un límite rígido de memoria; acumular todos los fragmentos anula esa ventaja.

| Tipo de Stream | Qué hace | Ejemplo nativo |
|---|---|---|
| **Readable** | Emite datos por fragmentos | `fs.createReadStream('grande.log')` |
| **Writable** | Recibe y escribe fragmentos | `fs.createWriteStream('copia.log')` |
| **Transform** | Modifica fragmentos al paso | `zlib.createGzip()` |
| **Duplex** | Lee y escribe a la vez | `net.Socket` |

```js
import fs from 'node:fs';

const lectura = fs.createReadStream('entrada.txt', { encoding: 'utf8', highWaterMark: 1024 });
lectura.on('data', (chunk) => console.log('Fragmento recibido:', chunk.length, 'caracteres'));
lectura.on('end', () => console.log('Lectura completada'));
lectura.on('error', (err) => console.error('Error en stream:', err.message));
```

---

## 4. `pipeline()` y *backpressure*

Si un stream lector produce datos más rápido de lo que el escritor puede guardar en disco, se produce **backpressure** (contrapresión). Tanto `.pipe()` como `pipeline()` gestionan la contrapresión. `.pipe()` por sí solo no coordina todos los errores y cierres de una cadena. Usa **`pipeline()`** de `node:stream/promises` para que el fallo se propague y se cierren los streams implicados:

```js
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

try {
  await pipeline(
    fs.createReadStream('registros.log'),
    createGzip(),
    fs.createWriteStream('registros.log.gz')
  );
  console.log('Archivo comprimido con éxito');
} catch (error) {
  console.error('Fallo en pipeline:', error.message);
}
```

---

## 5. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Registrar siempre `.on('error', ...)` en `EventEmitter` | Cierre inesperado de toda la aplicación |
| Usar `pipeline()` de `node:stream/promises` | Fugas de memoria y streams abiertos tras fallos |
| Remover listeners temporales con `.off()` o `.once()` | Fugas de memoria (*MaxListenersExceededWarning*) |
| Usar streams para archivos grandes o respuestas HTTP | Agotar la memoria RAM con `readFile()` |

---

## 6. Laboratorio guiado

1. Crea `eventos-demo.js` con `"type": "module"` en `package.json`.
2. Implementa un `EventEmitter` que emita `'archivo:listo'` y `'error'`.
3. Crea un archivo de texto y cópialo usando `pipeline(createReadStream(...), createWriteStream(...))`.
4. Para una ejecución aislada, abre Git Bash, crea una carpeta temporal con `mktemp -d` y entra en ella. La extensión `.mjs` permite reutilizar ESM sin package.json. Guarda el siguiente archivo como `eventos-demo.mjs`; no requiere red ni paquetes:

```js
import { EventEmitter } from 'node:events'; // Avisos síncronos de la aplicación.
import { createReadStream, createWriteStream } from 'node:fs'; // Origen y destino.
import { writeFile, readFile } from 'node:fs/promises'; // Crear y comprobar una entrada pequeña.
import { pipeline } from 'node:stream/promises'; // Coordina el ritmo y los errores de la copia.

const bus = new EventEmitter(); // Los oyentes se registran antes de comenzar.
bus.once('archivo:listo', () => console.log('Copia lista')); // Avisa una única vez.
bus.on('error', err => console.log('Error:', err.code)); // Solo registra el código, no el archivo completo.
await writeFile('entrada.txt', 'café\n'); // Datos ficticios UTF-8, dentro de la carpeta de práctica.
for (const origen of ['entrada.txt', 'ausente.txt']) {
  try {
    await pipeline(createReadStream(origen), createWriteStream('copia.txt')); // Espera el cierre.
    bus.emit('archivo:listo'); // Solo informa éxito si la copia terminó.
    console.log((await readFile('copia.txt', 'utf8')).trim()); // Comprueba la copia pequeña.
  } catch (err) {
    bus.emit('error', err); // ENOENT se notifica sin finalizar abruptamente.
  }
}
```

5. Ejecuta `node eventos-demo.mjs`. Debes observar, en orden, `Copia lista`, `café`, `Error: ENOENT`. Una copia fallida puede dejar un destino vacío o incompleto, por eso no se anuncia éxito. No se ha simulado la entrada de disco.
6. Predice qué ocurre si eliminas el listener de error. Para observar la excepción sin detener la sesión de terminal, ejecuta otra vez el archivo de práctica; el proceso hijo acabará con error. Restaura el listener. Elimina la carpeta temporal cuando termines, no los archivos del curso.

---

## 7. Hoja de trucos (Cheatsheet)

```js
bus.on('ev', fn)           // Escucha continua
bus.once('ev', fn)         // Escucha una única vez
bus.off('ev', fn)          // Desuscribe listener
bus.emit('ev', payload)    // Dispara evento síncronamente
await pipeline(src, dest)  // Conecta streams con manejo de errores y backpressure
```

---

## 8. Resumen técnico y checklist de dominio

- `EventEmitter` desacopla emisores y oyentes en Node.js; los listeners normales se ejecutan de forma síncrona al llamar `emit()`.
- Los **Streams** permiten trabajar con archivos y flujos enormes en pequeños fragmentos (*chunks*).
- `pipeline()` de `node:stream/promises` gestiona automáticamente el *backpressure*, cierre de descriptores y propagación de errores con `async/await`.

## 9. Analogía y diagrama Mermaid

Imagina una **línea de ensamblaje con timbre de avisos**:
- `EventEmitter` es el timbre que avisa cuando llega una caja o ocurre un fallo (`'error'`).
- `Readable` es la cinta que entrega piezas de a poco (*chunks*) sin llenar toda la mesa.
- `pipeline()` coordina la velocidad entre quien entrega y quien empaca (*backpressure*).

```mermaid
flowchart LR
    A[fs.createReadStream] -->|chunks| B[zlib.createGzip]
    B -->|backpressure| C[fs.createWriteStream]
    C -->|fin o error| D[pipeline catch/try]
```

## 10. Proyecto integrador con pruebas (`node --test`)

```js
// test/eventos.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';

test('EventEmitter ejecuta once una sola vez', () => {
  const bus = new EventEmitter();
  let conteo = 0;
  bus.once('listo', () => { conteo += 1; });
  bus.emit('listo');
  bus.emit('listo');
  assert.equal(conteo, 1);
});
```

## 11. Ejercicios por niveles y solucionario

- **Básico:** crea un `EventEmitter` con eventos `'inicio'` (`once`) y `'mensaje'` (`on`).
- **Intermedio:** extiende `EventEmitter` en una clase `Monitor` que emita `'error'` si recibe un valor vacío y captúralo con `.on('error', ...)`.
- **Avanzado:** comprime un archivo de texto usando `await pipeline(createReadStream(...), createGzip(), createWriteStream(...))`.

### Pistas escalonadas (antes de la solución)

1. Distingue un aviso que ocurre una vez de uno que puede repetirse.
2. Usa `EventEmitter`, `once`, `on`, `off` y `pipeline`; registra el listener de error antes de emitir.
3. Emite dos veces cada evento, desuscribe el callback y vuelve a emitir. Para la copia, prepara el archivo antes de abrir el stream y comprueba también el fallo de origen.

### Solucionario rápido (cuarta ayuda)

**Básico:** guarda como `basico.mjs` y ejecuta con Node.

```js
import { EventEmitter } from 'node:events';
const bus = new EventEmitter(); // Emisor aislado.
bus.once('inicio', () => console.log('inicio')); // Se retira tras la primera llamada.
const mensaje = texto => console.log(texto); // Conserva la referencia para poder retirarla.
bus.on('mensaje', mensaje); // Recibe todos los avisos.
bus.emit('inicio'); bus.emit('inicio'); // Una salida.
bus.emit('mensaje', 'uno'); bus.emit('mensaje', 'dos'); // Dos salidas.
bus.off('mensaje', mensaje); // Retira exactamente ese callback.
bus.emit('mensaje', 'tres'); // No añade salida.
```

Espera tres líneas: `inicio`, `uno`, `dos`.

**Intermedio:** guarda como `monitor.mjs` y prueba el valor válido y el vacío.

```js
import { EventEmitter } from 'node:events';
class Monitor extends EventEmitter {
  recibir(valor) { // Separa dato recibido de error del dominio.
    if (typeof valor !== 'string' || !valor.trim()) {
      this.emit('error', new Error('Dato vacío'));
      return; // Detiene esta operación, no el proceso.
    }
    this.emit('dato', valor);
  }
}
const monitor = new Monitor();
monitor.on('error', err => console.log(err.message)); // Registra el motivo conocido.
monitor.on('dato', valor => console.log(valor));
monitor.recibir('listo');
monitor.recibir('');
```

Espera `listo` y `Dato vacío`. Puedes usar callbacks en lugar de una clase si explicas la diferencia.

**Avanzado:** crea `notas.txt` con texto ficticio en la carpeta de práctica. Guarda el código como `comprimir.mjs`, ejecuta `node comprimir.mjs` y comprueba que `notas.txt.gz` se crea. 
```js
import fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import { createGzip } from 'node:zlib';

await pipeline(
  fs.createReadStream('notas.txt'),
  createGzip(),
  fs.createWriteStream('notas.txt.gz')
);
```

## 12. Evaluación y checklist de dominio

- [ ] Sé diferenciar `.on()`, `.once()` y `.off()` en `EventEmitter`.
- [ ] Registro siempre un listener `'error'` para evitar caídas del proceso.
- [ ] Comprendo por qué `createReadStream()` + `pipeline()` evitan saturar la RAM.

## Práctica de transferencia · Consumir eventos una sola vez

**Requisitos previos.** Callbacks y módulos nativos.

¿Cuántas veces se dispara un manejador once? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
import { EventEmitter } from "node:events";
const bus = new EventEmitter();
bus.once("dato", valor => console.log(valor));
bus.emit("dato", 1);
bus.emit("dato", 2);
```

**Resultado esperado**

```text
1
```

**Diagnóstico y variación.** Cambia once por on y obtendrás dos líneas. En un stream que emite varios fragmentos, escuchar solo el primero dejaría la lectura incompleta.

## Intermedio · Procesar por partes

Un fragmento de stream puede contener media línea o varias. readline reconstruye las líneas sin cargar todo el informe.

### Ejercicio guiado

Crea cantidades.txt con 1 y 3 en líneas distintas. Usa createReadStream de node:fs como input de createInterface de node:readline. Recorre con for await (const linea of lector) y suma Number(linea) * 3500.

### Solución razonada

El acumulado es 14000. Comprueba cada línea antes de sumarla. Una línea vacía convertida con Number puede parecer un cero válido. Guarda como `cantidades.mjs`, con `cantidades.txt` en la misma carpeta.

```js
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
const lector = createInterface({ input: createReadStream('cantidades.txt'), crlfDelay: Infinity });
let total = 0; // Acumula solo filas aceptadas.
let fila = 0;
for await (const linea of lector) {
  fila += 1; // Identifica el error sin revelar el contenido completo.
  if (!/^\d+$/.test(linea.trim())) {
    console.log('Fila inválida:', fila);
    continue;
  }
  total += Number(linea) * 3500;
}
console.log('Total:', total);
```

Ejecuta `node cantidades.mjs`. Para 1 y 3 espera `Total: 14000`; agrega texto como tercera fila y espera también `Fila inválida: 3`.

### Reto autónomo

Añade una línea con texto e informa la posición sin registrar el archivo completo.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [API Events: emisión y escucha de eventos](https://nodejs.org/docs/latest-v24.x/api/events.html)
- [API Stream: lectura, escritura y contrapresión](https://nodejs.org/docs/latest-v24.x/api/stream.html)
