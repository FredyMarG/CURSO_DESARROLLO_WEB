# GUÍA DE ESTUDIO — Módulo 10: Módulos nativos y archivos

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Intermedio  
**Modalidad:** Autodidacta y práctica sin conexión  
**Requisitos:** una rama LTS con soporte vigente (consulta M03), Git Bash, módulos M06 (módulos), M08 (JSON) y M09 (asincronía); VS Code es el editor recomendado  
**Objetivo:** Comprender y aplicar `node:fs`, `node:path` y `node:os` para construir componentes mantenibles de una plataforma de aprendizaje. Usar `node:process`, `node:console` y temporizadores como apoyo; `node:events` y `node:crypto` se muestran como integración guiada anticipatoria de M12 y M13, no prerrequisitos implícitos.

> **Alcance:** Guía didáctica con un proyecto local ejecutable. El almacenamiento JSON sirve para practicar; no sustituye una base de datos transaccional ni un sistema de autenticación de producción.


## 1. Preparación y definición

Los **módulos nativos** son bibliotecas incluidas en Node.js que permiten acceder a funciones del entorno sin instalar paquetes adicionales. Se recomienda usar el prefijo `node:` para distinguirlos de paquetes de terceros.

```bash
node -v
npm -v
mkdir archivos-nativos
cd archivos-nativos
code .
```

Si `code .` no funciona, abre VS Code manualmente y selecciona **Archivo > Abrir carpeta**. El proyecto usa **ECMAScript Modules (ESM)**: `import` y `export`, configurados con `"type": "module"` en `package.json`. Los ejemplos independientes se guardan como .mjs; los de require como .cjs. Ejecuta desde una carpeta de práctica nueva, no desde el repositorio de la academia. Los ejemplos de escritura se refieren a datos ficticios; no pruebes con archivos personales.

**Relación con CURSO_DESARROLLO_WEB:** una plataforma puede guardar apuntes, generar identificadores, localizar archivos y notificar eventos cuando se crea contenido. En este módulo simularemos esas necesidades sin una base de datos externa.

## 2. `node:fs`: leer y escribir archivos

`fs` permite consultar, crear, leer, modificar y borrar archivos y directorios. Existen variantes síncronas, con callbacks y basadas en promesas. Para operaciones de E/S en aplicaciones Node.js, suele convenir `node:fs/promises`.

### 2.1 Leer un archivo

Crea `lectura.mjs`:

```js
import { writeFile, readFile } from 'node:fs/promises';

await writeFile('saludo.txt', 'Hola, estudiante de Node.js', 'utf8');
const texto = await readFile('saludo.txt', 'utf8');
console.log(texto);
```

Ejecuta `node lectura.mjs`. **Resultado esperado:** `Hola, estudiante de Node.js`.

### 2.2 Crear directorios y escribir JSON

Guarda como `escribir.mjs` y ejecuta `node escribir.mjs` en tu carpeta de práctica. Imprime Node.js y crea datos/cursos.json.

```js
import { mkdir, writeFile, readFile } from 'node:fs/promises';

await mkdir('datos', { recursive: true });
const cursos = [{ id: 1, titulo: 'Node.js' }];
await writeFile('datos/cursos.json', JSON.stringify(cursos, null, 2), 'utf8');
const recuperados = JSON.parse(await readFile('datos/cursos.json', 'utf8'));
console.log(recuperados[0].titulo);
```

**Advertencia:** `JSON.parse` lanza un error cuando el archivo no contiene JSON válido. `writeFile` reemplaza el contenido existente: lee y valida antes de modificar datos importantes.

### 2.3 Manejar archivos inexistentes

Guarda como `ausencia.mjs` y ejecuta `node ausencia.mjs` en una carpeta sin no-existe.txt. Si lo creas, mostrará su texto. El caso ENOENT esperado no es un fallo del programa; cualquier otro error se propaga.

```js
import { readFile } from 'node:fs/promises';
try {
  console.log(await readFile('no-existe.txt', 'utf8'));
} catch (error) {
  if (error.code === 'ENOENT') console.log('El archivo no existe');
  else throw error;
}
```

**Preguntas:** ¿qué ocurre si faltan permisos? ¿qué sucede si dos operaciones escriben al mismo tiempo? ¿por qué no es recomendable bloquear el servidor con lecturas síncronas grandes?

### 2.4 Práctica de las API nativas publicadas

Desde la raíz de una copia del repositorio en Git Bash, ejecuta los scripts de ejemplo ya incluidos, sin copiar ni modificar archivos de la academia:

```bash
node "NODE/Intermedio/10. ArchivosNativos/fs.js"
node "NODE/Intermedio/10. ArchivosNativos/os.js"
node "NODE/Intermedio/10. ArchivosNativos/process.js" Ana
node "NODE/Intermedio/10. ArchivosNativos/timers.js"
```

fs.js lee el fs.html que está junto a él; demuestra callback, promesas y funciones síncronas. Para crear, añadir, renombrar y eliminar utiliza directorios temporales nuevos con mkdtemp y mkdtempSync, no nombres fijos en el repositorio. En el resultado deben verse dos líneas de cada experimento y el tamaño en bytes de fs.html. El orden entre la lectura por callback y la lectura por promesas no está garantizado. Para observar ENOENT copia fs.js y fs.html a una carpeta de práctica nueva, cambia temporalmente el nombre del HTML y vuelve a invocar la copia del script: debe indicar el error y terminar con código 1. No compartas el nombre de usuario, hostname, rutas privadas ni argumentos de diagnóstico. En timers.js observa suma 7, tres repeticiones y la ausencia de la tarea cancelada; no uses los tiempos exactos como requisito.

## 3. `node:path`: rutas portables

`path` construye y analiza rutas sin concatenar separadores manualmente. Es útil porque Windows y otros sistemas operativos pueden utilizar convenciones diferentes. El comportamiento de path corresponde al sistema anfitrión: para analizar una ruta Windows en Linux usa path.win32, no asumas que una barra invertida siempre es separador. Guarda como rutas.mjs y ejecuta node rutas.mjs.

```js
import path from 'node:path';

console.log(path.join('datos', 'cursos.json'));
console.log(path.extname('leccion.md')); // .md
console.log(path.basename('contenido/leccion.md')); // leccion.md
console.log(path.resolve('datos', 'cursos.json'));
```

- `join`: une segmentos y normaliza separadores.
- `resolve`: produce una ruta absoluta a partir de los segmentos y el directorio actual.
- `dirname`: devuelve el directorio de una ruta.
- `basename`: obtiene el último componente.
- `extname`: extrae la extensión.

En ESM, para localizar archivos **relativos al propio módulo**, usa `import.meta.url`. Guarda como ubicacion.mjs. Ejecuta node ubicacion.mjs y luego ejecútalo desde otra carpeta indicando su ruta: la ubicación absoluta del archivo seguirá siendo la misma.

```js
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const archivoActual = fileURLToPath(import.meta.url);
const carpetaActual = path.dirname(archivoActual);
console.log(path.join(carpetaActual, 'datos', 'cursos.json'));
```

**Seguridad:** no uses directamente una ruta proporcionada por un usuario para leer archivos del servidor. Valida el nombre y restringe el acceso a un directorio permitido.

## 4. `node:os`: información del sistema

`os` permite consultar información del equipo donde se ejecuta Node.js. `os.freemem()` y `os.totalmem()` devuelven bytes; dividir entre 1024² convierte a mebibytes (MiB). Para megabytes decimales (MB), divide entre 1 000 000. Guarda como sistema.mjs y ejecuta node sistema.mjs. El número de CPUs lógicas puede ser cero si el sistema no ofrece información; os.availableParallelism() es más adecuado para estimar paralelismo disponible.

```js
import os from 'node:os';
console.log('Sistema:', os.platform());
console.log('Arquitectura:', os.arch());
console.log('Memoria libre (MiB):', Math.round(os.freemem() / 1024 ** 2));
console.log('Directorio temporal:', os.tmpdir());
console.log('CPUs lógicas:', os.cpus().length);
```

**Aplicación:** registrar diagnósticos de un proceso o elegir una ubicación temporal. La memoria libre cambia constantemente; no es una medida permanente del rendimiento. Evita registrar información privada del equipo innecesariamente.

## 5. `node:events` y `node:crypto` (adelanto guiado; módulos dedicados)

Por su importancia en arquitecturas reales y seguridad backend, **`node:events` (junto con `node:stream`)** y **`node:crypto`** cuentan con sus propias guías completas e independientes. Aquí basta con entender que un emisor notifica a funciones registradas después de guardar y que randomUUID produce un identificador, mientras createHash calcula una huella del texto. No es obligatorio implementar seguridad ni eventos avanzados para demostrar dominio de fs/path/os:
- **Módulo 12:** [EVENTOS Y STREAMS.md](./EVENTOS%20Y%20STREAMS.md) (`EventEmitter`, manejo de `'error'`, `Readable`/`Writable` y `pipeline()`).
- **Módulo 13:** [CRYPTO Y SEGURIDAD.md](./CRYPTO%20Y%20SEGURIDAD.md) (`randomUUID`, `randomBytes`, `SHA-256`, `HMAC`, `scrypt` y `timingSafeEqual`).

## 6. `node:process`, `node:console` y `node:timers/promises`

Además de archivos y sistema, Node.js expone módulos nativos esenciales para controlar el proceso, depurar salidas y programar esperas asíncronas:

- **`node:process`:** permite leer variables de entorno (`process.env`), el directorio de trabajo (`process.cwd()`), el ID del proceso (`process.pid`), el uso de memoria (`process.memoryUsage()`) y definir el código de salida (`process.exitCode = 1`).
- **`node:console`:** ofrece utilidades de depuración más allá de `console.log()`, como `console.table()` para arreglos/objetos, `console.time()` / `console.timeEnd()` para medir tiempos, `console.warn()` y `console.error()`.
- **`node:timers` / `node:timers/promises`:** permite usar `setTimeout`, `setInterval` y `setImmediate`; con `node:timers/promises` puedes esperar con `await setTimeout(500)` directamente en ESM sin envolver callbacks. Guarda como diagnostico.mjs y ejecuta node diagnostico.mjs. Se imprimen datos locales y una duración orientativa; no publiques rutas ni identificadores privados. La espera no es una garantía exacta de duración.

```js
import process from 'node:process';
import console from 'node:console';
import { setTimeout as esperar } from 'node:timers/promises';

console.time('tarea');
console.log('PID:', process.pid, '| Carpeta:', process.cwd());
console.table([{ modulo: 'fs', estado: 'listo' }, { modulo: 'timers', estado: 'listo' }]);

await esperar(200);
console.timeEnd('tarea');
```

## 7. Analogía y diagramas

Imagina una **biblioteca educativa**: `fs` es el archivador donde se guardan los apuntes; `path` es el sistema de direcciones que indica dónde está cada documento; `os` describe las instalaciones y recursos de la biblioteca; `events` es el timbre que avisa de un nuevo material; `crypto` coloca una etiqueta única y una huella de integridad.

### Diagrama: flujo del gestor

```mermaid
flowchart TD
    A[Usuario solicita crear apunte] --> B{¿Título y contenido válidos?}
    B -- No --> C[Mostrar error sin guardar]
    B -- Sí --> D[crypto genera UUID y hash]
    D --> E[path localiza el archivo JSON]
    E --> F[fs lee y escribe los datos]
    F --> G[events emite apunte:creado]
    G --> H[Mostrar confirmación]
```

### Diagrama: ciclo de aprendizaje

```text
Definir necesidad -> Implementar -> Ejecutar -> Comprobar
                                          |          |
                                       Error       Éxito
                                          |          |
                                       Depurar   Documentar
                                          \         /
                                        Siguiente reto
```

## 8. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Usar `node:fs/promises` con `await` | Bloqueos innecesarios en operaciones de E/S |
| Construir rutas con `path.join` | Separadores incompatibles |
| Resolver archivos desde `import.meta.url` | Depender de la carpeta desde la que se ejecuta Node |
| Validar entradas antes de guardar | Archivos con contenido inválido |
| Capturar y clasificar errores | Ocultar problemas de permisos o JSON corrupto |
| Separar almacenamiento, lógica y CLI | Código difícil de mantener |
| Probar datos válidos e inválidos | Falsas expectativas de funcionamiento |
| Mantener `.env` y secretos fuera de Git | Exposición de credenciales |
| No guardar contraseñas con SHA-256 simple | Almacenamiento inseguro de contraseñas |
| No usar JSON como base concurrente de producción | Pérdida de actualizaciones ante escrituras simultáneas |

**Errores típicos y diagnóstico:**

- `ENOENT`: ruta o archivo inexistente; imprime la ruta resuelta y comprueba la carpeta.
- `EACCES` / `EPERM`: permisos insuficientes; revisa permisos, ubicación y bloqueos del sistema.
- `SyntaxError: Unexpected token ...`: JSON inválido; inspecciona el contenido antes de analizarlo.
- `Cannot use import statement outside a module`: falta `"type": "module"` o extensión `.mjs`.
- `ERR_MODULE_NOT_FOUND`: nombre, extensión o ruta de importación incorrectos.

## 9. Laboratorio guiado: primer gestor de apuntes

**Objetivo:** crear y recuperar un apunte guardado en JSON usando Node.js nativo.

1. En Git Bash usa la carpeta de práctica archivos-nativos creada en la sección 1; no repitas mkdir si ya existe.
2. Crea laboratorio.mjs con el código siguiente (la extensión permite ESM sin package.json).
3. Ejecuta node laboratorio.mjs: si falta el archivo, crea una muestra y la lee.
4. Abre datos/laboratorio.json; cambia exclusivamente su campo titulo y vuelve a ejecutar. Debe mostrar el nuevo título sin sobrescribirlo.
5. Haz una copia del JSON de práctica (cp datos/laboratorio.json datos/laboratorio.respaldo.json). Sustituye temporalmente su contenido por una llave abierta, ejecuta node laboratorio.mjs y luego echo $?; debe fallar y conservar el texto. Restaura con mv datos/laboratorio.respaldo.json datos/laboratorio.json.
6. Anota en BITACORA.md comando, resultado, canal (stdout o stderr), código de salida y dificultad.

```js
import { mkdir, writeFile, readFile } from 'node:fs/promises'; // E/S asíncrona.
import path from 'node:path'; // Rutas según el sistema anfitrión.
import { fileURLToPath } from 'node:url'; // Convierte URL del módulo a ruta.
import { randomUUID } from 'node:crypto'; // Identificador preparado; M13 profundiza.

const carpeta = path.dirname(fileURLToPath(import.meta.url)); // No depende de cwd.
const datos = path.join(carpeta, 'datos'); // Directorio exclusivo de esta práctica.
const archivo = path.join(datos, 'laboratorio.json'); // Archivo de ejemplo.
try {
  await mkdir(datos, { recursive: true }); // Prepara el directorio sin vaciarlo.
  try {
    const apunte = { id: randomUUID(), titulo: 'Mi primer apunte', contenido: 'Aprendí fs y path' };
    // wx crea solo si no existe; un archivo anterior se conserva.
    await writeFile(archivo, JSON.stringify(apunte, null, 2), { encoding: 'utf8', flag: 'wx' });
  } catch (error) {
    if (error.code !== 'EEXIST') throw error; // Los otros errores de creación son fallos reales.
  }
  const recuperado = JSON.parse(await readFile(archivo, 'utf8')); // Lee y analiza; no reemplaza JSON corrupto.
  if (!recuperado || typeof recuperado.titulo !== 'string' || !recuperado.titulo.trim()) {
    throw new TypeError('Título inválido'); // Distingue estructura inválida de sintaxis.
  }
  console.log('Apunte recuperado:', recuperado.titulo); // Confirma la lectura del dato persistido.
} catch (error) {
  console.error('Error de laboratorio:', error.code ?? error.name, error.message); // Conserva la causa.
  process.exitCode = 1; // Estado de fallo para Git Bash.
}
```

**Criterios de aceptación:** crea el archivo, lee el contenido correcto, identifica errores y documenta el procedimiento. Este laboratorio conserva el archivo existente y detecta corrupción; el proyecto siguiente permite gestionar varios apuntes. wx evita sobrescritura accidental al crear, no vuelve seguro el acceso concurrente a datos arbitrarios.

## 10. Proyecto integrador: gestor de apuntes local

### 10.1 Objetivo y alcance

Construir una herramienta de terminal para **crear, listar, consultar y eliminar apuntes** asociados a cursos. Se guardarán en `datos/apuntes.json`. Se usará `fs` para persistencia, `path` para rutas y `os` para diagnóstico. El código preparado integra `events` para notificaciones y `crypto` para UUID y hash como adelanto de M12/M13. No se evalúa su implementación interna todavía; basta con reproducir y explicar el flujo de archivos y rutas.

**Limitación deliberada:** es un proyecto de un solo proceso y usuario. No ejecutes varias instancias modificando el mismo JSON al mismo tiempo; para producción se necesitaría una base de datos y control de concurrencia.

### 10.2 Estructura

```text
archivos-nativos/
├── package.json
├── app.js
├── src/
│   ├── almacenamiento.js
│   ├── apuntes.js
│   └── eventos.js
├── datos/                 # Se crea automáticamente
│   └── apuntes.json
├── test/
│   └── apuntes.test.js
├── README.md
└── BITACORA.md
```

### 10.3 `package.json`

Desde archivos-nativos ejecuta `mkdir -p src test`. Crea cada archivo con el nombre exacto indicado; no instales paquetes. Las pruebas preparadas son apoyo de comprobación (Testing M15); no es un prerrequisito escribirlas desde cero.

```json
{
  "name": "archivos-nativos-apuntes",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node app.js",
    "test": "node --test"
  }
}
```

### 10.4 `src/almacenamiento.js`

```js
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const archivoDatos = path.join(raiz, 'datos', 'apuntes.json');

// Comprueba el contrato de datos persistidos antes de que otra operación los utilice.
function validarLista(datos) {
  if (!Array.isArray(datos)) throw new TypeError('El archivo debe contener un arreglo');
  const ids = new Set(); // Detecta identificadores repetidos dentro de la lista.
  for (const apunte of datos) {
    // Cada registro creado por el gestor contiene seis campos de texto no vacíos.
    if (!apunte || typeof apunte !== 'object' || Array.isArray(apunte) ||
        !['id', 'curso', 'titulo', 'contenido', 'hash', 'creadoEn'].every(
          campo => typeof apunte[campo] === 'string' && apunte[campo].trim()
        ) || ids.has(apunte.id)) {
      throw new TypeError('Registro de apunte inválido o ID duplicado');
    }
    ids.add(apunte.id); // Reserva el ID solo después de validar el registro.
  }
  return datos; // Es una comprobación de estructura, no criptográfica.
}

export async function leerApuntes(archivo = archivoDatos) {
  try {
    const contenido = await readFile(archivo, 'utf8');
    const datos = JSON.parse(contenido);
    return validarLista(datos); // No se acepta un arreglo con registros inválidos.
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

export async function guardarApuntes(apuntes, archivo = archivoDatos) {
  validarLista(apuntes); // Rechaza una lista inválida antes de crear o escribir archivos.
  await mkdir(path.dirname(archivo), { recursive: true });
  await writeFile(archivo, JSON.stringify(apuntes, null, 2) + '\n', 'utf8');
}
```

**Explicación:** la función lectora devuelve `[]` solamente cuando el archivo no existe. Si está corrupto o sus registros no respetan el contrato (incluidos IDs duplicados), el error se propaga para evitar reemplazar silenciosamente información dañada. Validar la forma no verifica la autenticidad del hash ni garantiza durabilidad. La escritura sencilla presupone una sola instancia, como se explica en la sección 17.

### 10.5 `src/eventos.js`

```js
import { EventEmitter } from 'node:events'; // API nativa; se profundiza en M12.
export const eventos = new EventEmitter(); // Un emisor compartido por el proyecto.
```

### 10.6 `src/apuntes.js`

```js
import { randomUUID, createHash } from 'node:crypto';
import { leerApuntes, guardarApuntes } from './almacenamiento.js';
import { eventos } from './eventos.js';

export function validarTexto(valor, campo) {
  if (typeof valor !== 'string' || !valor.trim()) {
    throw new TypeError(`${campo} debe ser texto no vacío`);
  }
  return valor.trim();
}

export async function crearApunte(curso, titulo, contenido, archivo) {
  const cursoValido = validarTexto(curso, 'curso');
  const tituloValido = validarTexto(titulo, 'titulo');
  const contenidoValido = validarTexto(contenido, 'contenido');
  const apuntes = await leerApuntes(archivo);
  const apunte = {
    id: randomUUID(),
    curso: cursoValido,
    titulo: tituloValido,
    contenido: contenidoValido,
    hash: createHash('sha256').update(contenidoValido).digest('hex'),
    creadoEn: new Date().toISOString()
  };
  apuntes.push(apunte);
  await guardarApuntes(apuntes, archivo);
  eventos.emit('apunte:creado', apunte);
  return apunte;
}

export async function listarApuntes(archivo) {
  return leerApuntes(archivo);
}

export async function buscarApunte(id, archivo) {
  id = validarTexto(id, 'id'); // Una consulta sin identificador no es válida.
  const apuntes = await leerApuntes(archivo);
  return apuntes.find((apunte) => apunte.id === id) ?? null;
}

export async function eliminarApunte(id, archivo) {
  id = validarTexto(id, 'id'); // Rechaza un comando sin argumento antes de tocar datos.
  const apuntes = await leerApuntes(archivo);
  const restantes = apuntes.filter((apunte) => apunte.id !== id);
  if (restantes.length === apuntes.length) return false;
  await guardarApuntes(restantes, archivo);
  eventos.emit('apunte:eliminado', { id });
  return true;
}
```

**Diseño:** cada operación usa un archivo opcional para facilitar pruebas aisladas. La validación ocurre antes de escribir. Los eventos se emiten **después** de guardar correctamente.

### 10.7 `app.js`: interfaz de terminal

```js
import os from 'node:os';
import { crearApunte, listarApuntes, buscarApunte, eliminarApunte } from './src/apuntes.js';
import { eventos } from './src/eventos.js';

eventos.on('apunte:creado', (apunte) => console.log('Evento: creado', apunte.id));
eventos.on('apunte:eliminado', ({ id }) => console.log('Evento: eliminado', id));

const [comando, ...args] = process.argv.slice(2);

async function ejecutar() {
  switch (comando) {
    case 'crear': {
      const [curso, titulo, contenido] = args;
      const apunte = await crearApunte(curso, titulo, contenido);
      console.log('Apunte guardado:', apunte.id);
      break;
    }
    case 'listar':
      console.table((await listarApuntes()).map(({ id, curso, titulo }) => ({ id, curso, titulo })));
      break;
    case 'ver':
      console.log((await buscarApunte(args[0])) ?? 'Apunte no encontrado');
      break;
    case 'eliminar':
      console.log((await eliminarApunte(args[0])) ? 'Eliminado' : 'No encontrado');
      break;
    case 'sistema':
      console.log({ plataforma: os.platform(), arquitectura: os.arch(), cpus: os.cpus().length });
      break;
    default:
      if (comando !== undefined && comando !== 'ayuda') process.exitCode = 1; // Comando desconocido.
      console.log('Uso: node app.js crear "Curso" "Título" "Contenido"');
      console.log('     node app.js listar | ver ID | eliminar ID | sistema');
  }
}

try {
  await ejecutar();
} catch (error) {
  console.error('Error:', error.message);
  process.exitCode = 1;
}
```

### 10.8 Ejecutar y comprobar

Desde la raíz del proyecto:

```bash
node app.js crear "Node.js" "Módulos nativos" "Aprendí a usar fs, path y events"
node app.js crear "JavaScript" "Objetos" "Los objetos tienen propiedades"
node app.js listar
node app.js sistema
```

Copia un `id` real de la tabla y ejecuta:

```bash
node app.js ver "PEGA_AQUI_UN_ID_REAL"
node app.js eliminar "PEGA_AQUI_UN_ID_REAL"
node app.js listar
```

**Resultado esperado en una carpeta de práctica sin datos/apuntes.json previo:** dos apuntes aparecen en la lista inicial; `ver` recupera el seleccionado y `eliminar` hace que deje de aparecer. Los UUID y la fecha varían en cada ejecución.

### 10.9 Pruebas automatizadas: `test/apuntes.test.js`

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { crearApunte, listarApuntes, buscarApunte, eliminarApunte } from '../src/apuntes.js';

async function entornoPrueba(t) {
  const carpeta = await mkdtemp(path.join(os.tmpdir(), 'apuntes-test-'));
  t.after(async () => rm(carpeta, { recursive: true, force: true }));
  return path.join(carpeta, 'datos', 'apuntes.json');
}

test('crea, lista, consulta y elimina un apunte', async (t) => {
  const archivo = await entornoPrueba(t);
  const creado = await crearApunte('Node.js', 'fs', 'Guardar archivos', archivo);
  assert.ok(creado.id);
  assert.equal((await listarApuntes(archivo)).length, 1);
  assert.equal((await buscarApunte(creado.id, archivo)).titulo, 'fs');
  assert.equal(await eliminarApunte(creado.id, archivo), true);
  assert.equal((await listarApuntes(archivo)).length, 0);
});

test('rechaza entradas vacías sin guardar', async (t) => {
  const archivo = await entornoPrueba(t);
  await assert.rejects(crearApunte('Node.js', '', 'Texto', archivo), TypeError);
  assert.deepEqual(await listarApuntes(archivo), []);
});

test('no elimina un ID inexistente', async (t) => {
  const archivo = await entornoPrueba(t);
  assert.equal(await eliminarApunte('inexistente', archivo), false);
});

test('JSON roto o registros inválidos no se sobrescriben', async (t) => {
  const archivo = await entornoPrueba(t);
  await mkdir(path.dirname(archivo), { recursive: true });
  for (const texto of ['{', '[null]', '[{}]']) {
    await writeFile(archivo, texto, 'utf8'); // Escribe una muestra deliberadamente inválida.
    await assert.rejects(crearApunte('Node.js', 'fs', 'Texto', archivo));
    assert.equal(await readFile(archivo, 'utf8'), texto); // Ninguna modificación silenciosa.
  }
});

test('consulta y borrado requieren un ID no vacío', async (t) => {
  const archivo = await entornoPrueba(t);
  await assert.rejects(buscarApunte(undefined, archivo), TypeError);
  await assert.rejects(eliminarApunte('  ', archivo), TypeError);
});
```

Ejecuta `npm test`. **Resultado esperado:** cinco pruebas aprobadas y cero fallos en una instalación compatible de Node.js.

### 10.10 Modalidades y entregables

- **Guiada:** reproduce cada archivo anterior, ejecuta crear/listar/ver/eliminar y conserva captura de consola o texto en la bitácora. Explica qué ruta usa el almacenamiento.
- **Semiguiada:** implementa contar y filtrarPorCurso a partir de los requisitos de los ejercicios 7 y 8; predice salidas con cero apuntes y con varios cursos. Consulta pistas antes de copiar una solución.
- **Autónoma:** entrega un gestor que conserve los apuntes al iniciar otra instancia de la CLI después de terminar la anterior. Demuestra que un archivo ausente permite crear, uno corrupto no se reemplaza, un ID inválido no modifica el archivo y una consulta inexistente devuelve el aviso previsto. Evalúa con la rúbrica del apartado 13 y explica por qué no ejecutas escritores simultáneos. Los eventos y hash preparados son transferencia guiada, no criterio de dominio de M12/M13.

### Entregables y mejoras

Entrega `package.json`, `app.js`, `src/`, `test/`, `README.md` y `BITACORA.md`. Incluye comandos exactos y evidencia de pruebas. No incluyas datos personales ni credenciales. Como mejoras futuras: editar apuntes, buscar por curso, exportar Markdown, validar integridad del hash y sustituir JSON por una base de datos para accesos simultáneos.

## 11. Ejercicios por niveles

**Nivel 1 — Comprensión**

1. Crea `mensaje.txt` con una frase y léela usando `node:fs/promises`.
2. Obtén con `path` el nombre y extensión de `lecciones/tema-01.md`.
3. Muestra plataforma, arquitectura y directorio temporal con `os`.

**Nivel 2 — Aplicación**

4. Guarda un arreglo de dos cursos en `cursos.json` y recupéralo.
5. (Transferencia guiada opcional, M12) Crea un `EventEmitter` que anuncie cuando se inscribe un estudiante.
6. (Transferencia guiada opcional, M13) Genera un UUID y el SHA-256 del texto `Node.js`.

**Nivel 3 — Integración**

7. Añade al gestor un comando `contar` que imprima el número de apuntes.
8. Añade una función que filtre apuntes por nombre de curso, ignorando mayúsculas.
9. Gestiona explícitamente el caso de un archivo JSON corrupto sin borrar su contenido.

Antes de consultar el solucionario, predice la salida, ejecuta y registra resultados en `BITACORA.md`.

### Ayudas progresivas (aplicar antes de abrir el solucionario)

1. Concepto: separa ubicación, lectura, análisis de texto y validación.
2. Herramienta: usa path, readFile/writeFile, JSON.parse y la clasificación de error; para contar o filtrar, usa length y filter.
3. Procedimiento: predice el resultado con archivo ausente, datos válidos y datos inválidos, ejecuta y compara; en el gestor lee antes de modificar y conserva el archivo si la lectura falla.
4. Solución razonada: consulta el apartado siguiente después del intento; prueba una variante, por ejemplo un nombre Unicode o una consulta inexistente.

## 12. Solucionario paso a paso

### Ejercicio 1

```js
import { writeFile, readFile } from 'node:fs/promises';
await writeFile('mensaje.txt', 'Estoy aprendiendo Node.js', 'utf8');
console.log(await readFile('mensaje.txt', 'utf8'));
```

La primera operación crea el archivo; la segunda lo lee como texto UTF-8.

### Ejercicio 2

```js
import path from 'node:path';
const ruta = 'lecciones/tema-01.md';
console.log(path.basename(ruta)); // tema-01.md
console.log(path.extname(ruta)); // .md
```

`basename` devuelve el último segmento y `extname` la extensión.

### Ejercicio 3

```js
import os from 'node:os';
console.log(os.platform(), os.arch(), os.tmpdir());
```

La salida depende del sistema operativo.

### Ejercicio 4

```js
import { writeFile, readFile } from 'node:fs/promises';
const cursos = [{ id: 1, titulo: 'Node.js' }, { id: 2, titulo: 'HTML' }];
await writeFile('cursos.json', JSON.stringify(cursos, null, 2));
const resultado = JSON.parse(await readFile('cursos.json', 'utf8'));
console.log(resultado.length); // 2
```

`JSON.stringify` convierte objetos a texto y `JSON.parse` los reconstruye.

### Ejercicio 5

```js
import { EventEmitter } from 'node:events';
const emisor = new EventEmitter();
emisor.on('inscripcion', ({ nombre }) => console.log(`${nombre} inscrito`));
emisor.emit('inscripcion', { nombre: 'Ana' });
```

La emisión invoca el listener registrado.

### Ejercicio 6

```js
import { randomUUID, createHash } from 'node:crypto';
console.log(randomUUID());
console.log(createHash('sha256').update('Node.js').digest('hex'));
```

El UUID cambia; el hash de la misma cadena es determinista.

### Ejercicio 7

En `app.js`, añade dentro del `switch`:

```js
case 'contar':
  console.log('Total de apuntes:', (await listarApuntes()).length);
  break;
```

Prueba `node app.js contar` antes y después de crear un apunte.

### Ejercicio 8

Añade en `src/apuntes.js`:

```js
export async function filtrarPorCurso(curso, archivo) {
  const consulta = validarTexto(curso, 'curso').toLocaleLowerCase();
  return (await leerApuntes(archivo)).filter(
    (apunte) => apunte.curso.toLocaleLowerCase() === consulta
  );
}
```

Importa la función en `app.js` y agrega un caso `curso` para mostrar los resultados. Comprueba que `node.js` y `NODE.JS` encuentran los mismos apuntes.

### Ejercicio 9

En `src/almacenamiento.js`, la lectura ya propaga los errores de `JSON.parse`. En la interfaz `app.js`, mejora el bloque final:

```js
try {
  await ejecutar();
} catch (error) {
  if (error instanceof SyntaxError) {
    console.error('El JSON está corrupto. Corrige o restaura una copia; no se sobrescribió.');
  } else {
    console.error('Error:', error.message);
  }
  process.exitCode = 1;
}
```

**Prueba:** cambia `datos/apuntes.json` por `esto no es json`, ejecuta `node app.js listar` y verifica que el archivo conserva exactamente ese contenido. Restáuralo después. No ejecutes esta prueba sobre datos importantes sin respaldo.

## 13. Evaluación y criterios de aprobación

**Parte A — Conceptos (25 puntos):** define `fs`, `path`, `os`, `process` y `timers`; indica una aplicación de cada uno (5 puntos por concepto). Eventos y crypto quedan como transferencia opcional en sus módulos dedicados.

**Parte B — Implementación (35 puntos):** construye un gestor que cree (10), liste (8), consulte (7) y elimine (10) apuntes.

**Parte C — Pruebas (25 puntos):** demuestra casos válidos (10), entradas vacías (5), ID inexistente (5) y archivo corrupto (5).

**Parte D — Documentación (15 puntos):** instrucciones reproducibles (7), bitácora de resultados (5) y limitaciones/mejoras (3).

**Aprobación recomendada:** 80/100. Si no alcanzas el mínimo, repite los ejercicios correspondientes y vuelve a ejecutar las pruebas.

**Preguntas de reflexión:** ¿qué responsabilidad corresponde al servidor? ¿por qué `path.join` es preferible a concatenar barras? ¿qué sucede si falla una escritura? ¿cuándo se debe sustituir un archivo JSON por una base de datos?

## 14. Hoja de trucos (Cheatsheet)

| Necesidad | API / comando |
|---|---|
| Versión de Node.js | `node -v` |
| Ejecutar archivo | `node app.js` |
| Ejecutar pruebas | `npm test` |
| Leer texto | `await readFile(ruta, 'utf8')` |
| Escribir texto | `await writeFile(ruta, texto, 'utf8')` |
| Crear carpeta | `await mkdir(ruta, { recursive: true })` |
| Convertir a JSON | `JSON.stringify(datos, null, 2)` |
| Leer JSON | `JSON.parse(texto)` |
| Unir rutas | `path.join(a, b)` |
| Obtener ruta absoluta | `path.resolve(ruta)` |
| Extensión | `path.extname(ruta)` |
| Plataforma | `os.platform()` |
| Directorio temporal | `os.tmpdir()` |
| Escuchar evento | `emisor.on('evento', callback)` |
| Emitir evento | `emisor.emit('evento', datos)` |
| Generar UUID | `randomUUID()` |
| Hash SHA-256 | `createHash('sha256').update(texto).digest('hex')` |

## 15. Resumen técnico y checklist

Los módulos nativos de Node.js permiten interactuar con archivos, rutas, información del sistema, eventos y funciones criptográficas sin paquetes externos. En CURSO_DESARROLLO_WEB, estos conceptos sirven para prototipar almacenamiento de contenido, crear identificadores, detectar eventos y organizar responsabilidades.

**Checklist de finalización:**

- [ ] Puedo explicar las funciones de `fs`, `path`, `os`, `process` y temporizadores. (En M12/M13 ampliaré eventos y crypto).
- [ ] Sé crear, leer y analizar un archivo JSON.
- [ ] Sé usar rutas portables con `path`.
- [ ] Puedo registrar y emitir un evento.
- [ ] Sé distinguir UUID, hash y contraseña.
- [ ] Implementé el laboratorio guiado.
- [ ] Construí el gestor de apuntes local.
- [ ] Ejecuté las pruebas con `npm test`.
- [ ] Resolví los ejercicios de tres niveles.
- [ ] Documenté mis resultados en `BITACORA.md`.
- [ ] Alcancé al menos 80/100 en la evaluación.

**Siguiente paso sugerido:** conectar el gestor de apuntes a un servidor HTTP en un módulo posterior, manteniendo separadas la lógica de negocio y la persistencia.

---

*Material ampliado a partir de la guía suministrada del Módulo 05. Los ejemplos y el proyecto desarrollados aquí son material adicional didáctico. No se requieren dependencias externas.*

## Práctica de transferencia · Clasificar errores de lectura

**Requisitos previos.** Promesas, archivos y JSON.

¿Es lo mismo un archivo ausente que un JSON inválido? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
import { readFile } from "node:fs/promises";
try {
  await readFile(new URL("./ausente.json", import.meta.url), "utf8");
} catch (error) {
  console.log(error.code);
}
```

**Resultado esperado**

```text
ENOENT
```

**Diagnóstico y variación.** Ejecuta en una carpeta sin ausente.json. Luego crea el archivo con una llave abierta y analiza su contenido con JSON.parse. La lectura tiene éxito pero el análisis produce SyntaxError.


## 16. Rutas de archivos: normalización frente a ruta real

**Prerrequisitos:** rutas relativas, path.resolve, archivos asíncronos y excepciones. **Objetivo:** distinguir un archivo admitido, un archivo inexistente y un intento de abandonar el directorio permitido.

`path.resolve` calcula una ruta absoluta y normaliza sus componentes; no consulta si un enlace simbólico redirige al archivo situado en otra carpeta. Comprobar únicamente que el destino empieza por el nombre de una carpeta puede confundir una carpeta pública con una hermana de prefijo parecido. Incluso con el separador correcto, una comprobación léxica no impide que un enlace apunte fuera.

El ejemplo publicado en la presentación introduce el límite léxico. La ampliación de este laboratorio utiliza `path.relative` para comparar componentes, `realpath` para resolver destinos existentes y `stat` para distinguir un archivo regular de un directorio. Valida tanto la ruta normalizada como la ruta real. Utiliza nombres ficticios y carpetas administradas en las pruebas.

```text
Nombre solicitado → validar formato → resolver ruta → validar componentes
                                               ↓
                                   realpath → validar ruta real
                                               ↓
                                      archivo regular → lectura
```

No conviertas todas las excepciones en un resultado vacío. Una ruta rechazada, una ruta ausente y un archivo ilegible son situaciones distintas. Este ejemplo es **didáctico y de lectura en un directorio administrado**: si otra persona puede cambiar enlaces o directorios entre la comprobación y la lectura, existe una carrera (TOCTOU). No se presenta como una frontera de seguridad completa de un servidor público. En producción aísla el almacenamiento, restringe permisos, utiliza identificadores generados por el servidor, limita tamaño y aplica controles específicos del entorno.

### Laboratorio real

Revisa la ampliación del [laboratorio Lectura y validación JSON](../../Laboratorios/Intermedio/02-lectura-validacion-json/index.html). Desde la raíz, en Git Bash:

```bash
cd NODE/Laboratorios/Intermedio/02-lectura-validacion-json
node --test lectura-confinada.test.cjs
```

La suite crea una carpeta pública y una hermana con prefijo parecido, ambas en un directorio temporal. Comprueba un archivo anidado, el rechazo de una ruta exterior, una ruta permitida pero ausente, un enlace hacia el exterior y un enlace hacia otro archivo permitido. En Windows usa una junction de directorio; en Linux y macOS, un enlace simbólico de directorio. No consulta información personal.

## 17. Persistencia local: lectura, modificación y escritura sin perder actualizaciones

Un repositorio JSON necesita preservar el estado entre ejecuciones. Guardar varios registros a la vez no consiste en iniciar un `writeFile` para cada uno. Por ejemplo, dos operaciones leen el mismo arreglo vacío. Las dos agregan un pedido y escriben; la última versión puede ocultar la primera. No basta con esperar únicamente a su propia escritura: hay que serializar la operación completa o usar una base de datos que aplique las garantías necesarias.

| Método | Ventaja | Límite |
|---|---|---|
| writeFile directo | Sencillo para un programa sin acceso concurrente | Puede truncar el destino mientras se escribe |
| Cola de lectura-modificación-escritura | Evita actualizaciones perdidas dentro de una instancia | No coordina otros procesos |
| Archivo temporal y rename | Permite un reemplazo completo en sistemas locales que lo soportan | No implica durabilidad ante apagones ni transacciones |
| Base de datos | Índices, unicidad y operaciones concurrentes según su motor | Requiere un servicio o motor y configuración |

En el proyecto de pedidos se implementa un adaptador intercambiable: valida el formato persistido, adquiere su turno en una cola, lee el archivo, comprueba la identidad del pedido, escribe un temporal exclusivo en la misma carpeta, cierra el descriptor y reemplaza el fichero. Si el documento original tiene JSON inválido, se rechaza sin reemplazarlo. Si falta, se comienza con una lista vacía. **No utilices dos instancias o procesos concurrentes que escriban el mismo archivo:** una cola en memoria no los coordina. La durabilidad real exige otras garantías (por ejemplo, sincronización de datos y metadatos y una estrategia de recuperación); para múltiples escritores utiliza una base de datos.

Consulta la extensión del [proyecto Pedidos](../../Proyectos/Tareas/pedidos/index.html). Su dominio conserva las reglas sin importar fs ni los clientes HTTP; el adaptador de archivo se selecciona en el arranque. Esta conexión refuerza los módulos de Promesas, FileSystem, Process y Testing; el uso de arquitectura se completa tras estudiar HTTP y pruebas.

**Transferencia:** explica por qué bloquear solo la escritura no evita que dos operaciones lean el mismo estado, predice qué sucede con dos IDs iguales y comprueba que un fallo anterior no bloquea el turno siguiente. Contrasta con el repositorio en memoria y con una futura base de datos.

**Referencias:** [Sistema de archivos](https://nodejs.org/docs/latest-v22.x/api/fs.html), [Rutas](https://nodejs.org/docs/latest-v22.x/api/path.html).

## Intermedio · Del JSON al archivo

Leer, interpretar y validar son operaciones distintas. Conserva la causa del fallo para saber cuál debes reparar.

### Ejercicio guiado

Guarda el programa siguiente como leer.mjs dentro de una carpeta nueva y prepara en esa misma carpeta pedido.json con el contenido {"cantidad":2}. Ejecuta node leer.mjs (7000 en stdout). Arráncalo desde otra carpeta indicando la ruta de leer.mjs. Cambia temporalmente el nombre de pedido.json, luego prueba { como texto y finalmente {"cantidad":0}; registra el código de salida. Restaura los datos de ejemplo.

### Laboratorio — leer.mjs

```js
import { readFile } from 'node:fs/promises';
try {
  // La ruta depende del archivo del programa y no de la terminal.
  const texto = await readFile(new URL('./pedido.json', import.meta.url), 'utf8');
  const cantidad = JSON.parse(texto)?.cantidad;
  if (!Number.isSafeInteger(cantidad) || cantidad < 1 || !Number.isSafeInteger(cantidad * 3500)) {
    throw new RangeError('Cantidad inválida');
  }
  console.log(cantidad * 3500);
} catch (error) {
  console.error(error.code ?? error.name);
  process.exitCode = 1;
}
```

### Solución razonada

La URL relativa al módulo mantiene la ubicación del archivo. La ausencia produce ENOENT, el JSON roto produce SyntaxError y el cero incumple el dominio.

### Reto autónomo

Entrega el código de salida y el canal utilizado en cada caso.
