# GUÍA DE ESTUDIO — Módulo 11: Control del Proceso (`node:process`)

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Intermedio  
**Requisitos:** una rama LTS con soporte vigente compatible con los ejemplos (consulta M03), Git Bash, módulos M06, archivos M10 y asincronía M09  
**Objetivo:** Dominar **`node:process`** para conectar aplicaciones Node.js con el sistema operativo: leer variables de entorno (`.env` nativo), parsear argumentos CLI (`process.argv` y `util.parseArgs`), usar los streams `stdin`/`stdout`/`stderr`, diagnosticar memoria y tiempos, manejar errores globales y aplicar *graceful shutdown* con `SIGINT`/`SIGTERM`.

---

## 1. ¿Qué es `node:process`?

**`process`** es un objeto global en Node.js (también importable explícitamente como `import process from 'node:process'`) que representa el **proceso actual en ejecución** y actúa como puente directo con el sistema operativo.

Además, **`process` hereda de `EventEmitter`**, por lo que emite eventos de ciclo de vida (`'exit'`, `'SIGINT'`, `'SIGTERM'`, `'uncaughtException'`, `'unhandledRejection'`).

---

## 2. Variables de entorno (`process.env`) y `.env` nativo

`process.env` es un objeto con todas las variables de entorno del sistema (puertos, URLs de base de datos, modo `NODE_ENV`, claves secretas). Cada variable presente se lee como `string`; una propiedad ausente devuelve `undefined`.

### Cargar archivos `.env` sin instalar `dotenv`

El flag apareció en Node.js 20.6 (dato histórico, no recomendación de instalación). Si el archivo existe y guardaste el ejemplo posterior como `config.mjs`, puedes cargarlo desde la terminal:
```bash
node --env-file=.env config.mjs
```

`process.loadEnvFile()` llegó en Node 20.12/21.7; utiliza una rama LTS con soporte vigente. A diferencia de comprobar si existe un archivo, llamar a esta API con un archivo ausente lanza `ENOENT`. En este ejemplo el archivo es opcional: se ignora únicamente ese diagnóstico y se validan los datos antes de iniciar un servicio.

```js
import process from 'node:process';

// El archivo local es opcional; cualquier error distinto de ausencia se propaga.
try {
  process.loadEnvFile('.env');
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

// Usa el valor por defecto solo si la variable no existe; texto vacío no es ausencia.
const puertoTexto = process.env.PORT ?? '3000';
// Convierte el texto una vez; rechaza abajo las formas y los valores no admitidos.
const PORT = Number(puertoTexto);
// Exige dígitos y un entero de 1 a 65535 para esta configuración de puerto fijo.
if (!/^\d+$/.test(puertoTexto) || !Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error('PORT debe ser un entero de 1 a 65535.');
}
// Selecciona el modo solo por ausencia; no se interpreta como booleano.
const ENV = process.env.NODE_ENV ?? 'development';
// Muestra únicamente configuración no secreta en este ejemplo local.
console.log({ PORT, ENV });
```

Prueba en una carpeta temporal de Git Bash: guarda el código como `config.mjs`; ejecuta `unset PORT NODE_ENV` en esa sesión de práctica y luego `node config.mjs` sin archivo (3000), `PORT=4000 node config.mjs` (4000), `PORT=abc node config.mjs` y `PORT='' node config.mjs` (error y estado distinto de cero). Escribe `PORT=5000` como contenido de .env y ejecuta de nuevo sin PORT (5000); `PORT=4000 node config.mjs` conserva la variable externa. No imprimas secretos. La expresión regular comprueba que la cadena contiene exclusivamente cifras; la condición siguiente valida el valor y sus límites.

> **Seguridad:** Nunca subas archivos `.env` con contraseñas o API keys a Git. Agrégalo siempre a `.gitignore` y sube solo un `.env.example` sin valores reales.

---

## 3. Argumentos de consola (`process.argv` y `node:util` `parseArgs`)

`process.argv` es un arreglo con:
- `process.argv[0]`: ruta del ejecutable `node`
- `process.argv[1]`: ruta del archivo `.js` ejecutado
- `process.argv.slice(2)`: argumentos reales escritos por el usuario

```js
import process from 'node:process';
import { parseArgs } from 'node:util';

// Ejemplo: node cli.js --port 4000 --watch src/index.js
const { values, positionals } = parseArgs({
  args: process.argv.slice(2),
  options: {
    port: { type: 'string', short: 'p', default: '3000' },
    watch: { type: 'boolean', short: 'w', default: false },
  },
  allowPositionals: true,
});

console.log('Opciones:', values, 'Archivos:', positionals);
```

---

## 4. Streams estándar: `stdin`, `stdout` y `stderr`

Un proceso iniciado en una terminal normalmente dispone de tres canales estándar:

| Stream | Dirección | Uso habitual |
|---|---|---|
| `process.stdin` | Entrada (Readable) | Leer texto del teclado o datos encadenados con `\|` (*pipe*) |
| `process.stdout` | Salida normal (Writable) | Salida estándar (`console.log()` escribe aquí) |
| `process.stderr` | Salida de errores (Writable) | Errores y diagnósticos (`console.error()` escribe aquí) |

```js
import process from 'node:process';

process.stdout.write('Escribe tu nombre: ');
for await (const chunk of process.stdin) {
  const nombre = chunk.toString().trim();
  process.stdout.write(`Hola, ${nombre}\n`);
  break;
}
```

---

> Un chunk no equivale necesariamente a una línea o un mensaje completo; este ejemplo introductorio consume un único fragmento. Para texto delimitado por líneas usa `node:readline` o procesa todo el flujo antes de interpretar el contenido.

## 5. `process.exitCode` vs `process.exit()`

- **`process.exit(1)`:** termina el proceso **inmediatamente**, sin esperar a que terminen escrituras pendientes en disco o mensajes en `stdout`.
- **`process.exitCode = 1` (recomendado):** indica que el programa falló, pero permite que el Event Loop termine sus operaciones pendientes antes de salir de forma natural.

| Código | Significado estándar |
|---|---|
| `0` | Éxito (valor por defecto) |
| `1` | Error general o fallo de validación |
| `> 1` | Códigos específicos (ej. `2` uso incorrecto de CLI) |

---

## 6. Señales del SO (`SIGINT`, `SIGTERM`) y *Graceful Shutdown*

En Git Bash, Ctrl+C normalmente genera `SIGINT`; en sistemas compatibles, un supervisor puede solicitar el apagado con `SIGTERM`. Windows no implementa las señales POSIX de la misma manera: aquí se practica Ctrl+C. Los contenedores son un contexto de aplicación, no un requisito del módulo.

Sin un cierre coordinado, el proceso puede finalizar con solicitudes pendientes. Este ejemplo adelanta HTTP de M14: copia y ejecuta el servidor preparado, no se exige construirlo todavía. El cierre deja de aceptar conexiones y espera las activas; en producción también hay que acotar el plazo de espera y cerrar otros recursos.

```js
import http from 'node:http';
import process from 'node:process';

const server = http.createServer((_req, res) => res.end('OK'));
server.listen(3000);

function apagarLimpiamente(senal) {
  console.log(`\nRecibida señal ${senal}. Cerrando servidor...`);
  server.close(() => {
    console.log('Conexiones cerradas correctamente.');
    process.exitCode = 0;
  });
}

process.on('SIGINT', () => apagarLimpiamente('SIGINT'));
process.on('SIGTERM', () => apagarLimpiamente('SIGTERM'));
```

---

## 7. Eventos globales de error (`uncaughtException` y `unhandledRejection`)

- `'uncaughtException'`: notifica excepciones que llegan al Event Loop sin tratar, incluidas determinadas promesas rechazadas según la política del runtime. Instalar un listener de este evento cambia el comportamiento de terminación por defecto.
- `'unhandledRejection'`: notifica el rechazo de una promesa sin manejador en un turno del Event Loop. Instalar su listener también puede alterar la terminación por defecto.

> **Regla de oro:** no se debe continuar ejecutando después de un fallo fatal. `process.exitCode = 1` por sí solo no detiene un proceso con trabajo activo. Para observar el error sin interceptar la salida natural del runtime, usa `uncaughtExceptionMonitor`. Guarda como `fallo.mjs` y ejecuta `node fallo.mjs`: se imprime el diagnóstico y termina con código distinto de cero.

```js
import process from 'node:process';

// Observa el fallo sin sustituir el manejo fatal predeterminado.
process.on('uncaughtExceptionMonitor', (error, origen) => {
  // Registra solo el diagnóstico de este ejemplo, no datos del entorno.
  console.error(origen, error.message);
});
// Provoca un error sin manejar en una iteración posterior del Event Loop.
setImmediate(() => { throw new Error('Fallo de práctica'); });
```

En una variante sustituye la línea de setImmediate por `Promise.reject(new Error('Fallo de práctica'))`. Con la política predeterminada de Node moderno también termina con error. En un servicio real el reinicio es responsabilidad de un supervisor externo, no de la función que falló.

---

## 8. Diagnóstico del proceso y métricas

| Propiedad / Método | Qué devuelve |
|---|---|
| `process.cwd()` | Carpeta actual desde donde se ejecutó `node` |
| `process.pid` / `process.ppid` | ID del proceso actual y del proceso padre |
| `process.version` / `process.platform` / `process.arch` | Versión de Node, SO (`win32`, `linux`, `darwin`) y CPU (`x64`, `arm64`) |
| `process.uptime()` | Segundos que lleva encendido el proceso |
| `process.memoryUsage()` | Memoria usada en bytes (`rss`, `heapTotal`, `heapUsed`, `external`) |
| `process.hrtime.bigint()` | Reloj de alta precisión en nanosegundos para benchmarks |

---

## 9. Analogía visual y flujo de cierre limpio

```mermaid
flowchart LR
    A["App Node.js escuchando<br/>puerto 3000"] -->|"Ctrl+C (SIGINT) o Docker (SIGTERM)"| B["Listener en process.on()"]
    B -->|"server.close()"| C["Deja de aceptar nuevas peticiones<br/>y termina las activas"]
    C -->|"Cierra DB / logs"| D["Salida limpia (exitCode = 0)"]
```

---

## 10. Pruebas, ejercicios y solucionario

El ejemplo de pruebas es una introducción guiada al runner de M15; no se exige implementarlo todavía.

### Prueba con `node --test`

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs } from 'node:util';

test('parseArgs lee --port y --watch correctamente', () => {
  const { values } = parseArgs({
    args: ['--port', '4000', '--watch'],
    options: {
      port: { type: 'string', default: '3000' },
      watch: { type: 'boolean', default: false },
    },
  });
  assert.equal(values.port, '4000');
  assert.equal(values.watch, true);
});
```

### Ejercicios

1. Imprime la memoria `heapUsed` en MB usando `process.memoryUsage().heapUsed`.
2. Crea un script que acepte `--name Ana` con `parseArgs()` y salude en `process.stdout`.
3. Mide cuántos milisegundos tarda un bucle usando `process.hrtime.bigint()`.

### Solucionario

```js
import process from 'node:process';
import { parseArgs } from 'node:util';

// 1. Memoria en MB
const mb = (process.memoryUsage().heapUsed / 1024 ** 2).toFixed(2);
console.log(`Heap usado: ${mb} MB`);

// 2. Flag --name con parseArgs
const { values } = parseArgs({
  args: process.argv.slice(2),
  options: { name: { type: 'string', default: 'Mundo' } },
});
process.stdout.write(`Hola, ${values.name}\n`);

// 3. Medición en nanosegundos -> milisegundos
const inicio = process.hrtime.bigint();
for (let i = 0; i < 1e6; i++) {}
const ms = Number(process.hrtime.bigint() - inicio) / 1e6;
console.log(`Duración: ${ms.toFixed(2)} ms`);
```

---

## ✅ Checklist de dominio del módulo

- [ ] Diferenciar `process.env`, `node --env-file=.env` y `process.loadEnvFile()`.
- [ ] Parsear argumentos de consola con `process.argv` y `util.parseArgs()`.
- [ ] Distinguir `process.stdin`, `process.stdout` y `process.stderr`.
- [ ] Preferir `process.exitCode = 1` frente a `process.exit(1)`.
- [ ] Implementar *graceful shutdown* escuchando `SIGINT` y `SIGTERM`.
- [ ] Consultar métricas con `process.memoryUsage()`, `process.uptime()` y `process.hrtime.bigint()`.


---

## ❌ Errores Comunes con `process`

1. **Llamar `process.exit(1)` abruptamente:** Corta respuestas HTTP pendientes y escrituras a disco/BD sin cerrarlas limpiamente. Prefiere `process.exitCode = 1` o cerrar conexiones antes de salir.
2. **Interceptar fallos fatales y continuar:** la política predeterminada de Node moderno termina ante un rechazo no manejado; usa manejo de errores en el punto de fallo, observa con el monitor y no mantengas un proceso inconsistente.
3. **Asumir que `process.env.PUERTO` es número:** Todas las variables de entorno en `process.env` son `string` (o `undefined`); aplica el ejemplo validado de la sección 2: decide ausencia con `??`, comprueba formato y rango antes de usar el número.
4. **Subir `.env` con secretos al repositorio:** Añade `.env` a `.gitignore` y usa `.env.example` como plantilla.

---

## ✅ Buenas Prácticas Profesionales

- Usa `node --env-file=.env app.js` (nativo desde Node 20.6+) en lugar de depender siempre de librerías externas para desarrollo local.
- Escucha `SIGINT` (Ctrl+C) y `SIGTERM` (Docker/Kubernetes) para cerrar servidores HTTP, pools de base de datos y streams antes de salir.
- Usa `process.hrtime.bigint()` para medir latencias con precisión de nanosegundos sin depender del reloj del sistema.

---

## Hoja de Trucos (Cheatsheet) — Módulo `process`

| Propiedad / Método | Uso Principal |
| :--- | :--- |
| `process.env` | Variables presentes como texto; ausentes como `undefined` |
| `process.argv` | Argumentos recibidos por CLI (`slice(2)` para los del usuario) |
| `process.cwd()` | Directorio de trabajo actual desde donde se ejecutó `node` |
| `process.exitCode = 1` | Define el código de salida sin cortar tareas pendientes |
| `process.on('SIGTERM', fn)` | Captura señal de apagado para *graceful shutdown* |
| `process.memoryUsage()` | Consumo actual de memoria (`rss`, `heapUsed`, `heapTotal`) |

## Práctica de transferencia · Validar argumentos de consola

**Requisitos previos.** Conversiones numéricas y terminal.

¿Cómo distinguir el argumento omitido del cero? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
const texto = process.argv[2];
console.log(texto === undefined ? "falta" : Number(texto));
```

**Resultado esperado**

```text
falta
```

**Diagnóstico y variación.** Ejecuta node prueba.mjs 0 y después node prueba.mjs abc. Obtendrás 0 y NaN. Añade una validación para impedir que una cadena vacía se interprete como cero.

## Intermedio · Salida para otros programas

stdout permite encadenar resultados y stderr conserva diagnósticos. process.exitCode deja terminar las escrituras pendientes.

### Ejercicio guiado

Guarda como `leer.mjs` en tu carpeta temporal:

```js
// Lee el primer argumento; exige una cantidad entera positiva y segura.
const cantidad = Number(process.argv[2]);
if (!Number.isSafeInteger(cantidad) || cantidad <= 0 || !Number.isSafeInteger(cantidad * 2)) {
  // No escribas un resultado ficticio: separa diagnóstico y código de salida.
  console.error('Cantidad inválida');
  process.exitCode = 1;
} else {
  // Un resultado válido se puede redirigir o consumir desde otro programa.
  console.log(cantidad * 2);
}
```

En Git Bash ejecuta `node leer.mjs 3 > resultado.txt 2> errores.txt` y en la siguiente línea `echo $?`. Revisa ambos archivos con `cat`. Repite con `-1`.

### Solución razonada

El caso válido devuelve 0 y escribe el total. El inválido devuelve 1 y deja vacío resultado.txt. Cada redirección reemplaza la captura anterior.

### Reto autónomo

Conserva capturas separadas para el caso válido y el error.

## Laboratorio de procesos y entornos

Un proceso hijo tiene su propio identificador y memoria. Un worker de node:worker_threads trabaja en un hilo del mismo proceso y resulta útil para repartir cálculo intensivo. Una lectura asíncrona normal de archivos ya puede dejar libre el hilo principal sin que programes un worker para cada lectura.

Guarda este ejemplo como procesos.mjs y ejecuta node procesos.mjs.

```js
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const ejecutar = promisify(execFile);
// El hijo recibe un programa fijo. No se evalúa texto de un usuario.
const { stdout } = await ejecutar(process.execPath, ['-p', 'process.pid']);
console.log('Procesos distintos', Number(stdout) !== process.pid);
```

Debes obtener Procesos distintos true. El padre recoge el texto de salida cuando termina el hijo. Cambia la expresión fija a process.ppid. Ahora el hijo comunica el identificador de su padre y la comparación devuelve false.

**Comparación de entornos.** Node.js, Deno y Bun son entornos de ejecución diferentes. Una operación de JavaScript puro como calcular un total se puede separar de las API específicas del entorno. En este laboratorio process.execPath, la opción -p y los módulos node: forman parte del contrato que probamos con Node.js. Para migrar, identifica las dependencias del sistema, los permisos y la manera de iniciar el proceso. Prueba primero el cálculo puro y luego cada integración en el entorno elegido. No se ha comprobado el ejemplo en Deno ni Bun.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [API Process: argumentos, entorno y códigos de salida](https://nodejs.org/docs/latest-v24.x/api/process.html)
- [Variables de entorno](https://nodejs.org/docs/latest-v24.x/api/environment_variables.html)
