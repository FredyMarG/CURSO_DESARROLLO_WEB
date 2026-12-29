# Introducción a Node.js — CURSO_DESARROLLO_WEB

> **Nivel:** Fundamentos | **Modalidad:** Teoría + práctica | **Requisitos:** Conocimientos básicos de JavaScript | **Entorno:** Windows/Linux/macOS, Node.js LTS, Git Bash en Windows o Bash, VS Code

## Objetivos de aprendizaje

Al terminar podrás explicar qué es Node.js, distinguir el lenguaje y las APIs de cada entorno, y ejecutar un programa CLI después de instalar las herramientas. La instalación se practica en M03. Las secciones 7, 10, 14 y 15 son una primera demostración guiada que podrás retomar tras M06 (módulos), M07 (npm), M08 (JSON) y M14 (HTTP nativo). No se exige conocer Express, TypeScript ni bases de datos para empezar.

## 1. Definición: ¿Qué es Node.js?

**Node.js** es un entorno de ejecución de JavaScript fuera del navegador, construido sobre el motor V8. Permite desarrollar aplicaciones de servidor, herramientas de línea de comandos y procesos automatizados. No es un lenguaje de programación, un navegador ni un framework.

```bash
node --version
node -e "console.log('Hola desde Node.js')"
```

**Comprueba:** debe aparecer la versión instalada y el saludo. Si aún no instalaste Node, predice las salidas y ejecuta tras M03; la simulación web no instala ni ejecuta el runtime.

## 2. Backend y frontend

- **Frontend:** interfaz con la que interactúa una persona; normalmente HTML, CSS y JavaScript en el navegador.
- **Backend:** recibe solicitudes, aplica reglas de negocio, consulta datos y responde.
- **Base de datos:** almacena información persistente; puede ser usada por el backend. PostgreSQL y MongoDB son motores de bases de datos, no partes de Node.js. Prisma es un ORM que, entre otros motores compatibles, puede trabajar con PostgreSQL; Mongoose es un ODM para MongoDB; Express simplifica el manejo de HTTP; TypeScript añade comprobación estática de tipos a JavaScript. Son herramientas complementarias: primero el lenguaje, el runtime, HTTP nativo y los conceptos de datos; no necesitas instalarlas para estas prácticas.

| Característica | Frontend | Backend |
|---|---|---|
| Se ejecuta habitualmente en | Navegador | Servidor |
| Responsabilidad | Presentación e interacción | Reglas, seguridad y datos |
| Ejemplo | Formulario de registro | Validar y registrar usuario |
| Acceso a secretos | Nunca | Mediante configuración segura |

**Ejemplo:** al presionar «Ver cursos», el frontend hace una petición; el backend obtiene los cursos y devuelve JSON.

## 3. Principales usos de Node.js

1. APIs REST y servicios web.
2. Aplicaciones en tiempo real, como chats.
3. Herramientas de terminal y automatización.
4. Procesamiento de archivos y tareas de integración.
5. Servidores de aplicaciones y microservicios.
6. Herramientas de construcción y desarrollo frontend.

**Importante:** las tareas de CPU intensiva pueden bloquear el hilo principal si no se delegan a procesos o workers.

## 4. JavaScript en navegador vs. Node.js

| Navegador | Node.js |
|---|---|
| `document`, `window`, DOM | `process`, `node:fs`, `node:http` |
| Interacción con la página | Archivos, red y procesos |
| APIs web como `fetch` | También dispone de `fetch` en versiones modernas |
| Seguridad limitada por sandbox | Permisos del sistema operativo y configuración del proceso |

Ambos ejecutan JavaScript, pero sus APIs disponibles son diferentes.

```js
// En Node.js
console.log(process.platform);
console.log(process.version);
```

## 5. Arquitectura cliente-servidor y petición HTTP

Una petición HTTP contiene un método (`GET`, `POST`, etc.), una ruta, cabeceras y, opcionalmente, un cuerpo. La respuesta contiene código de estado, cabeceras y cuerpo.

```mermaid
sequenceDiagram
    participant C as Cliente / navegador
    participant S as Servidor Node.js
    C->>S: GET /api/bienvenida
    S->>S: Validar ruta y preparar datos
    S-->>C: 200 OK + JSON
    C->>C: Mostrar resultado
```

**Códigos frecuentes:** `200` correcto; `201` creado; `400` petición inválida; `404` recurso inexistente; `405` método no permitido, con cabecera Allow que indica los métodos admitidos; `500` error interno.

## 6. Componentes: V8, runtime, APIs y Event Loop

- **V8:** compila y ejecuta JavaScript.
- **Runtime:** integra V8 con APIs de Node.js y bibliotecas necesarias.
- **APIs nativas:** módulos como `node:http`, `node:fs`, `node:path`.
- **Event Loop:** coordina callbacks y la ejecución de operaciones asíncronas cuando están listas.
- **libuv:** facilita el bucle de eventos y diversas operaciones de E/S; algunas usan un pool de hilos.

```mermaid
flowchart TD
    A[Código JavaScript] --> B[V8]
    A --> C[APIs Node.js]
    C --> D[Operaciones de E/S]
    D --> E[Resultados listos]
    E --> F[Event Loop]
    F --> A
```

**Ejemplo de asincronía:**

```js
console.log('Inicio');
setTimeout(() => console.log('Temporizador'), 0);
console.log('Fin');
// Inicio, Fin, Temporizador
```

El temporizador no interrumpe el código síncrono en ejecución.

## 7. Node.js, npm, paquetes y package.json

**npm** es un gestor de paquetes habitual en Node.js. Un **paquete** agrupa código y metadatos; `package.json` declara nombre, versión, scripts y dependencias.

```bash
mkdir curso-node
cd curso-node
npm init -y
npm pkg set type=module
npm pkg set scripts.start="node src/server.js"
```

Ejemplo de `package.json`:

```json
{
  "name": "curso-desarrollo-web-api",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "node src/server.js"
  }
}
```

`npm install paquete` agrega una dependencia. `package-lock.json` registra las versiones resueltas: conviene incluirlo en Git en aplicaciones. Nunca subas `node_modules` al repositorio.

## 8. Preparar el entorno en Windows

1. Descarga la versión **LTS** desde https://nodejs.org/.
2. Instala Node.js y asegúrate de que npm esté incluido.
3. Abre una terminal nueva (Git Bash o Bash integrado en VS Code).
4. Comprueba:

```bash
node -v
npm -v
```

5. Instala VS Code desde https://code.visualstudio.com/.
6. Abre la carpeta de trabajo: **Archivo → Abrir carpeta**.
7. Abre **Terminal → Nuevo terminal**.

**Si `node` no se reconoce:** reinicia la terminal; comprueba la instalación y la variable PATH. Si npm falla, comprueba su ubicación con `type -a npm` en Git Bash.

## 9. Primer programa con Node.js

Crea `hola.js`:

```js
const estudiante = 'Estudiante';
console.log(`¡Hola, ${estudiante}! Bienvenido a Node.js.`);
console.log(`Versión: ${process.version}`);
```

Ejecuta:

```bash
node hola.js
```

**Reto:** sustituye el nombre por una variable obtenida desde `process.argv[2]`:

```js
const nombre = process.argv[2] ?? 'Estudiante'; // Si falta el argumento, usa Estudiante.
console.log(`¡Hola, ${nombre}!`); // Muestra el saludo por la salida estándar.
```

Prueba `node hola.js Ana` (¡Hola, Ana!), `node hola.js` (¡Hola, Estudiante!) y `node hola.js ""` (¡Hola, !). El argumento vacío es una cadena presente; ?? solo aplica el respaldo si el valor es null o undefined. Si tu programa exige un nombre no vacío, deberá validarlo por separado.

## 10. Primer servidor HTTP

Crea `servidor.js` en el proyecto ESM de la sección 7 (o `servidor.mjs` en una carpeta de práctica). Es un ejemplo mínimo que responde 200 a cualquier ruta; la selección de rutas y métodos viene después.

```js
import http from 'node:http'; // Módulo incluido en Node.

const servidor = http.createServer((req, res) => { // Callback por petición.
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); // Estado y cabecera.
  res.end('Hola desde mi primer servidor Node.js'); // Escribe el cuerpo y termina la respuesta.
});

servidor.listen(3000, '127.0.0.1', () => { // Solo acepta conexiones locales.
  console.log('Servidor en http://127.0.0.1:3000'); // Informa cuando ya escucha.
});
```

**Nota:** el ejemplo utiliza ESM. Asegúrate de configurar `"type": "module"` en `package.json` o cambia la extensión a `.mjs`.

Ejecuta `node servidor.js`, visita `http://127.0.0.1:3000` y detén con **Ctrl+C**.

## 11. Analogías del mundo real

Imagina un restaurante:

- **Cliente:** persona que solicita un plato.
- **Petición HTTP:** pedido entregado al mesero.
- **Servidor:** cocina que recibe pedidos.
- **Lógica de negocio:** receta y reglas de preparación.
- **Respuesta HTTP:** plato servido con un resultado.
- **Event Loop:** coordinación que permite atender pedidos sin esperar inmóvil cada operación.

La analogía simplifica la implementación: el Event Loop no ejecuta automáticamente todo el trabajo en paralelo.

## 12. Diagrama de flujo general

```mermaid
flowchart TD
    A[Usuario abre aplicación] --> B[Frontend solicita /api/cursos]
    B --> C[Servidor Node.js recibe petición]
    C --> D{Ruta y método válidos?}
    D -- Sí --> E[Procesar y construir JSON]
    E --> F[Responder 200]
    D -- No --> G[Responder 400, 404 o 405 según el problema]
    F --> H[Frontend presenta datos]
    G --> H
```

## 13. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Usar Node.js LTS | Incompatibilidades por versiones experimentales |
| Separar rutas y lógica | Archivos gigantes difíciles de mantener |
| Validar entradas | Datos inesperados y errores de ejecución |
| Usar códigos HTTP correctos | Respuestas ambiguas |
| Responder JSON con cabecera adecuada | Clientes que interpretan mal la respuesta |
| Capturar errores esperados | Caídas y mensajes confusos |
| No incluir secretos en código | Filtraciones de credenciales |
| No bloquear el Event Loop | Lentitud en peticiones concurrentes |
| Mantener un `README.md` | Dificultad para ejecutar el proyecto |

**Errores típicos:** `EADDRINUSE` indica puerto ocupado; `ERR_MODULE_NOT_FOUND` indica importación incorrecta o dependencia ausente; `Cannot use import statement outside a module` suele indicar configuración ESM incompatible; `404` indica ruta inexistente.

## 14. Laboratorio guiado: servidor con rutas

**Meta:** crear dos endpoints HTTP con Node.js puro.

**Paso 1.** Crea carpeta `laboratorio-http` e inicializa:

```bash
mkdir laboratorio-http
cd laboratorio-http
npm init -y
npm pkg set type=module
```

**Paso 2.** Crea `app.js`:

```js
import http from 'node:http'; // HTTP nativo, sin paquetes externos.

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  // El laboratorio admite objetivos de origen (/ruta?consulta), no URLs absolutas ni proxies.
  let url;
  try {
    if (!req.url.startsWith('/') || req.url.startsWith('//') || /[\\#]/.test(req.url)) {
      throw new Error('Objetivo no admitido');
    }
    url = new URL(req.url, 'http://localhost'); // Base fija; no se confía en la cabecera Host.
  } catch {
    res.writeHead(400); // Rechazo de entrada sin terminar el proceso.
    return res.end(JSON.stringify({ error: 'Objetivo HTTP inválido' }));
  }
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' }); // Esta API de consulta solo admite GET.
    return res.end(JSON.stringify({ error: 'Método no permitido' }));
  }
  if (url.pathname === '/') {
    res.writeHead(200);
    return res.end(JSON.stringify({ mensaje: 'API funcionando' }));
  }
  if (url.pathname === '/salud') {
    res.writeHead(200);
    return res.end(JSON.stringify({ estado: 'ok' }));
  }
  res.writeHead(404); // Objetivo válido y método GET, pero ruta desconocida.
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

server.listen(3000, '127.0.0.1', () => { // El laboratorio escucha solo en este equipo.
  console.log(`Visita http://127.0.0.1:${server.address().port}`); // Puerto real.
});
```

**Paso 3.** Ejecuta `node app.js`.

**Paso 4.** Abre `/`, `/salud` y `/inexistente`. Observa la respuesta.

**Paso 5.** En otra terminal:

```bash
curl -i http://127.0.0.1:3000/salud
```

**Resultado esperado:** HTTP `200` y `{"estado":"ok"}`. La ruta GET inexistente debe devolver `404`; `curl -i -X POST http://127.0.0.1:3000/salud` devuelve 405 con Allow: GET. Verifica que GET siga funcionando después. Si el puerto está ocupado, detén el servidor anterior o elige uno libre. El laboratorio funciona en Node real (no en el iframe de la presentación).

## 15. Proyecto integrador: API de bienvenida para CURSO_DESARROLLO_WEB

### Objetivo y requisitos

Construir una API HTTP sin dependencias externas que permita consultar la bienvenida, listar cursos y personalizar un saludo. Utilizaremos módulos ESM, validación simple, rutas y JSON. Es una práctica guiada anticipatoria; HTTP, métodos y cabeceras se estudian en profundidad en M14. Usa únicamente datos ficticios y localhost; no es un servidor de producción ni una implementación de todos los métodos HTTP.

**Endpoints:**

| Método | Ruta | Función |
|---|---|---|
| GET | `/` | Información de la API |
| GET | `/api/bienvenida` | Saludo con parámetro `nombre` opcional |
| GET | `/api/cursos` | Lista de cursos |
| GET | `/api/salud` | Estado del servicio |
| GET | Otra ruta válida | Error 404 |
| Otro método | Objetivo de origen válido | Error 405, Allow: GET (se comprueba el método antes de buscar la ruta) |
| Cualquiera | Objetivo no admitido o inválido | Error 400, si la petición alcanza el callback |

### Estructura

```text
api-bienvenida/
├── package.json
├── README.md
└── src/
    ├── server.js
    ├── data/
    │   └── cursos.js
    └── utils/
        └── responder.js
```

### Paso 1. Crear proyecto

```bash
mkdir api-bienvenida
cd api-bienvenida
npm init -y
npm pkg set type=module
npm pkg set scripts.start="node src/server.js"
mkdir src
mkdir src/data
mkdir src/utils
```

### Paso 2. Crear `src/data/cursos.js`

```js
// Datos ficticios en memoria, separados del servidor. No necesitas una base de datos.
export const cursos = [
  { id: 1, titulo: 'Fundamentos de JavaScript', nivel: 'básico' },
  { id: 2, titulo: 'Introducción a Node.js', nivel: 'básico' },
  { id: 3, titulo: 'APIs con Node.js', nivel: 'intermedio' }
];
```

### Paso 3. Crear `src/utils/responder.js`

```js
// Helper compartido de las respuestas del proyecto (M06 y M08).
export function responderJSON(res, estado, datos, cabeceras = {}) {
  res.writeHead(estado, {
    ...cabeceras, // Permite incluir Allow en la respuesta 405.
    'Content-Type': 'application/json; charset=utf-8', // Tipo de contenido.
    'Cache-Control': 'no-store' // El cliente no debe almacenar esta respuesta.
  });
  res.end(JSON.stringify(datos)); // Convierte el objeto en JSON y termina la respuesta.
}
```

### Paso 4. Crear `src/server.js`

```js
import http from 'node:http';
import { cursos } from './data/cursos.js';
import { responderJSON } from './utils/responder.js';

const puertoTexto = process.env.PORT ?? '3000'; // Solo ausencia de PORT usa 3000.
const puerto = Number(puertoTexto); // Convierte a número; se valida antes de escuchar.
const host = '127.0.0.1'; // Limita esta práctica al equipo local.

const servidor = http.createServer((req, res) => {
  // La API admite /ruta?consulta (objetivo de origen). No actúa como proxy.
  let url;
  try {
    if (!req.url.startsWith('/') || req.url.startsWith('//') || /[\\#]/.test(req.url)) {
      throw new Error('Objetivo no admitido');
    }
    url = new URL(req.url, 'http://localhost'); // Base fija, independiente de Host y PORT.
  } catch {
    return responderJSON(res, 400, { error: 'Objetivo HTTP inválido' }); // No detener el servidor.
  }

  if (req.method !== 'GET') { // Contrato: primero objetivo, luego método y después ruta.
    return responderJSON(res, 405, { error: 'Método no permitido' }, { Allow: 'GET' });
  }

  if (url.pathname === '/') {
    return responderJSON(res, 200, {
      aplicacion: 'CURSO_DESARROLLO_WEB',
      version: '1.0.0',
      endpoints: ['/api/bienvenida', '/api/cursos', '/api/salud']
    });
  }

  if (url.pathname === '/api/bienvenida') {
    const nombre = (url.searchParams.get('nombre') ?? 'estudiante').trim(); // Ausente: estudiante; vacío: inválido.
    if (!nombre || nombre.length > 60) { // Límite didáctico de 1–60 unidades UTF-16.
      return responderJSON(res, 400, { error: 'Nombre inválido (longitud de 1 a 60)' });
    }
    return responderJSON(res, 200, {
      mensaje: `¡Bienvenido, ${nombre}, a CURSO_DESARROLLO_WEB!`,
      siguientePaso: 'Aprender rutas, módulos y APIs'
    });
  }

  if (url.pathname === '/api/cursos') {
    return responderJSON(res, 200, { total: cursos.length, cursos });
  }

  if (url.pathname === '/api/salud') {
    return responderJSON(res, 200, { estado: 'ok' });
  }

  return responderJSON(res, 404, { error: 'Ruta no encontrada' });
});

servidor.on('error', (error) => {
  console.error('No se pudo iniciar el servidor:', error.message);
  process.exitCode = 1;
});

// Contrato de configuración: dígitos decimales, 0–65535; cero pide un puerto libre.
if (!/^\d+$/.test(puertoTexto) || !Number.isInteger(puerto) || puerto > 65535) {
  console.error('PORT inválido: escribe un entero de 0 a 65535'); // Diagnóstico de configuración.
  process.exitCode = 1; // No inicia la escucha; Node termina con código de error.
} else {
  servidor.listen(puerto, host, () => {
    console.log(`API disponible en http://${host}:${servidor.address().port}`); // Puerto asignado.
  });
}
```

### Paso 5. Ejecutar

```bash
npm start
```

### Paso 6. Probar con navegador y terminal

```bash
curl -i http://127.0.0.1:3000/
curl -i "http://127.0.0.1:3000/api/bienvenida?nombre=Laura"
curl -i http://127.0.0.1:3000/api/cursos
curl -i http://127.0.0.1:3000/api/salud
curl -i http://127.0.0.1:3000/no-existe
curl -i -X POST http://127.0.0.1:3000/api/cursos
```

**Resultados esperados:** `200` en las primeras cuatro solicitudes; `404` para GET desconocido; `405` para POST con cabecera Allow: GET. Comprueba `curl -i "http://127.0.0.1:3000/api/bienvenida?nombre=%20"` (400). La API devuelve JSON en las respuestas propias; para HEAD, Node omite el cuerpo según HTTP, y el parser nativo puede rechazar solicitudes mal formadas antes del callback.

**Configuración verificable en Git Bash:** detén la ejecución anterior. `PORT=abc npm start` y `PORT="" npm start` deben terminar con código 1 y mensaje PORT inválido (consulta `echo $?`). `PORT=0 npm start` elige un puerto libre, imprime su número real; reemplaza 3000 en las URLs por dicho número. `PORT=3000 npm start` usa el puerto indicado. La gestión de configuración se profundiza en M11.

**Comprobar un objetivo no admitido:** con la API escuchando en 3000, ejecuta `curl -i --request-target 'http://[' http://127.0.0.1:3000/` (400 si llega al callback; si el parser HTTP la rechaza antes, también es un error de petición). Después consulta /api/salud: debe continuar respondiendo 200. No uses URLs ni servidores de terceros para esta prueba.

### Paso 7. Crear README.md

Documenta requisitos, `npm start`, URL base, tabla de rutas y ejemplos de prueba. Detén el servidor con **Ctrl+C**.

### Paso 8. Retos de ampliación

1. Añadir `/api/acerca-de` con autor y propósito.
2. Permitir filtrar `/api/cursos?nivel=básico`.
3. Agregar una ruta `/api/cursos/2`.
4. Extraer las rutas a otro módulo para reducir el tamaño de `server.js`.

**Modalidad semiguiada:** añade la ruta acerca-de y el filtro del reto 2 usando la estructura ya creada. Pistas: 1) define rutas y resultados antes del código; 2) reutiliza url.pathname, searchParams y responderJSON; 3) comprueba una consulta que devuelva lista vacía y una que devuelva dos cursos. 4) contrasta con el solucionario I3/A1 solo tras intentar resolverlo.

**Modalidad autónoma:** partiendo de la misma estructura, recrea una API de consulta de temas con al menos dos rutas GET y datos ficticios; prueba ruta existente, inexistente, argumento inválido y método no admitido. Pistas: 1) escribe los estados esperados; 2) separa datos y respuesta; 3) ejecuta curl -i y revisa encabezado Allow. 4) solución de referencia: reutiliza la arquitectura del proyecto, cambia el conjunto de datos y aplica los contratos de respuesta de esta sección; no requiere un framework.

**Criterios de entrega:** arranque sin errores, cuatro rutas correctas, validación del nombre y puerto, método con Allow, rechazo de objetivo inválido sin caída, códigos HTTP apropiados, módulos separados y README reproducible. Retos 1–3 tienen soluciones I3/A1/A2; para 4 mueve la función callback a rutas.js e impórtala como se explica en M06.

## 16. Resumen técnico

Node.js ejecuta JavaScript fuera del navegador usando V8. Permite crear servidores HTTP con `node:http`; las peticiones tienen método y ruta y las respuestas códigos de estado y contenido. El Event Loop ayuda a coordinar trabajo asíncrono; npm gestiona paquetes y `package.json` documenta el proyecto. El backend implementa reglas y responde a clientes, mientras que el frontend muestra e interactúa con los resultados.

## 17. Ejercicios por niveles

### Nivel básico

**B1.** Explica con tus palabras qué es Node.js y menciona dos cosas que no es.

**B2.** Crea `datos.js` que imprima tu nombre, `process.version` y `process.platform`.

**B3.** Describe qué representan cliente, servidor, solicitud y respuesta en una API de cursos.

### Nivel intermedio

**I1.** Crea un servidor que responda `200` con JSON en `/hola` y `404` en las demás rutas.

**I2.** Añade un script `dev` en `package.json` que ejecute `node --watch src/server.js` (en una versión moderna de Node.js).

**I3.** Añade a la API del proyecto `/api/acerca-de`, con campos `nombre` y `objetivo`.

### Nivel avanzado

**A1.** Implementa filtro por nivel en `/api/cursos?nivel=basico` (elige y documenta una convención de valores).

**A2.** Implementa `/api/cursos/:id`, validando que el ID sea un entero positivo y devolviendo `400`, `404` o `200` según corresponda.

**A3.** Explica qué ocurre si un servidor ejecuta un bucle síncrono muy costoso y propone una solución.

## 18. Solucionario paso a paso

### Soluciones de los tres retos de la presentación

**Básico.** Guarda como `saludo.js`. Invoca la función con un nombre, luego cambia el argumento:

```js
function saludar(nombre) { // Recibe el nombre como parámetro.
  return `¡Hola, ${nombre}!`; // Construye y devuelve el texto.
}
console.log(saludar('Ana')); // Imprime ¡Hola, Ana!
```

**Intermedio.** Retoma el ejemplo CLI de la sección 9 (sin argumento, con Ana y con cadena vacía). El respaldo solo se aplica cuando falta el argumento.

**Avanzado.** Crea `entorno.js`:

```js
console.log('Versión:', process.version); // Versión del runtime que ejecuta el archivo.
console.log('Sistema:', process.platform); // Identificador de plataforma, p. ej. win32 o linux.
console.log('Carpeta:', process.cwd()); // Ruta desde la que lanzaste Node.
```

Ejecuta `node entorno.js`: tres líneas con datos del equipo, no las rutas simuladas de la presentación. Cambia la carpeta de ejecución y ejecuta el archivo por ruta absoluta; cwd cambia aunque el archivo sea el mismo.

### B1. Solución

Node.js es un entorno de ejecución de JavaScript fuera del navegador. No es un lenguaje nuevo ni un framework. Verifica que la respuesta diferencie lenguaje y entorno.

### B2. Solución

```js
const nombre = 'Ana';
console.log('Nombre:', nombre);
console.log('Node:', process.version);
console.log('Sistema:', process.platform);
```

Ejecuta `node datos.js`; comprueba tres líneas.

### B3. Solución

El navegador es el cliente; envía `GET /api/cursos` al servidor; Node.js procesa la petición y responde con un estado `200` y JSON. El cliente utiliza el resultado.

### I1. Solución

```js
import http from 'node:http';
http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method === 'GET' && req.url === '/hola') {
    res.writeHead(200);
    return res.end(JSON.stringify({ mensaje: 'Hola' }));
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: 'No encontrado' }));
}).listen(3001, '127.0.0.1');
```

Ejecuta en un proyecto ESM y visita `http://127.0.0.1:3001/hola`.

### I2. Solución

```bash
npm pkg set scripts.dev="node --watch src/server.js"
npm run dev
```

Al modificar y guardar el archivo, el modo watch reinicia el proceso cuando detecta cambios compatibles con su seguimiento.

### I3. Solución

En `src/server.js`, antes del `404`, agrega:

```js
if (url.pathname === '/api/acerca-de') {
  return responderJSON(res, 200, {
    nombre: 'CURSO_DESARROLLO_WEB',
    objetivo: 'Aprender desarrollo web con proyectos prácticos'
  });
}
```

Prueba con `curl -i http://127.0.0.1:3000/api/acerca-de`.

### A1. Solución

Sustituye el bloque de `/api/cursos` por:

```js
if (url.pathname === '/api/cursos') {
  const nivel = url.searchParams.get('nivel');
  const normalizar = (valor) => valor.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filtrados = nivel
    ? cursos.filter(curso => normalizar(curso.nivel) === normalizar(nivel))
    : cursos;
  return responderJSON(res, 200, { total: filtrados.length, cursos: filtrados });
}
```

Prueba `?nivel=basico`, `?nivel=intermedio` y sin parámetro. Esta solución acepta niveles con o sin tilde.

### A2. Solución

Agrega este bloque antes de la respuesta final `404`:

```js
const coincidencia = url.pathname.match(/^\/api\/cursos\/([^/]+)$/);
if (coincidencia) {
  const idTexto = coincidencia[1];
  if (!/^[1-9]\d*$/.test(idTexto) || !Number.isSafeInteger(Number(idTexto))) {
    return responderJSON(res, 400, { error: 'ID inválido' });
  }
  const curso = cursos.find(c => c.id === Number(idTexto));
  if (!curso) return responderJSON(res, 404, { error: 'Curso no encontrado' });
  return responderJSON(res, 200, curso);
}
```

Prueba `/api/cursos/1` (200), `/api/cursos/999` (404), `/api/cursos/abc` (400).

### A3. Solución

Un cálculo síncrono muy costoso ocupa el hilo JavaScript principal e impide que el Event Loop atienda oportunamente otros callbacks. Para trabajos intensivos, usa `worker_threads`, procesos separados o una cola de trabajos; para E/S, prefiere APIs asíncronas.

## 19. Hoja de trucos (Cheatsheet)

| Acción | Comando o código |
|---|---|
| Ver Node.js | `node -v` |
| Ver npm | `npm -v` |
| Ejecutar archivo | `node archivo.js` |
| Crear proyecto | `npm init -y` |
| Configurar ESM | `npm pkg set type=module` |
| Ejecutar script start | `npm start` |
| Ejecutar script dev | `npm run dev` |
| Instalar paquete | `npm install nombre-paquete` |
| Crear servidor | `http.createServer(callback)` |
| Escuchar puerto | `server.listen(3000)` |
| Responder JSON | `res.end(JSON.stringify(datos))` |
| Consultar parámetro | `url.searchParams.get('nombre')` |
| Importar módulo nativo | `import http from 'node:http'` |
| Detener servidor | `Ctrl+C` |
| Probar respuesta HTTP | `curl -i URL` |

## 20. Evaluación y criterios de aprobación

**Duración sugerida:** 60–90 minutos. **Total:** 100 puntos. **Aprobación:** 80 puntos, con el proyecto funcionando.

### Parte A — Teoría (30 puntos, 5 cada una)

1. Define Node.js y menciona una aplicación práctica.
2. Diferencia frontend y backend con un ejemplo.
3. ¿Qué es una petición HTTP y qué devuelve una respuesta?
4. ¿Qué función cumple V8?
5. ¿Por qué conviene evitar operaciones síncronas costosas en el servidor?
6. ¿Para qué sirven npm y `package.json`?

### Parte B — Práctica (40 puntos)

1. Crear proyecto y configurar ESM (10).
2. Crear servidor que responda JSON en `/api/salud` (10).
3. Crear `/api/bienvenida?nombre=...` con valor predeterminado (10).
4. Devolver `404` para rutas desconocidas y probar con `curl` en Git Bash (10).

### Parte C — Proyecto (30 puntos)

1. API CURSO_DESARROLLO_WEB inicia correctamente (10).
2. Endpoints y códigos HTTP correctos (10).
3. Estructura modular, validación y README (10).

### Guía de corrección

**Teoría:** 1) runtime JS fuera del navegador, útil para APIs; 2) interfaz vs lógica/servidor; 3) método/ruta y estado/cuerpo; 4) ejecutar JavaScript; 5) bloquean atención de otras tareas; 6) gestionar dependencias y metadatos/scripts.

**Práctica:** compara con los ejemplos de las secciones 10, 14 y 15; cada ruta debe responder según su contrato. Comprueba también la cabecera Allow en 405 y que una petición con objetivo inválido no interrumpa el servicio. **Proyecto:** aplica los criterios de entrega de la sección 15 y comprueba respuestas `200`, `400`, `404` y `405` cuando correspondan.

### Lista de verificación final

- [ ] Puedo definir Node.js correctamente.
- [ ] Distingo frontend, backend y base de datos.
- [ ] Explico la secuencia petición-respuesta HTTP.
- [ ] Reconozco V8, APIs, libuv y Event Loop.
- [ ] Verifico Node.js y npm en Windows.
- [ ] Creo y ejecuto archivos JavaScript.
- [ ] Configuro un proyecto ESM con `package.json`.
- [ ] Creo un servidor HTTP sin frameworks.
- [ ] Respondo JSON y utilizo códigos HTTP adecuados.
- [ ] Pruebo rutas con navegador y `curl` en Git Bash.
- [ ] Completo la API de CURSO_DESARROLLO_WEB.
- [ ] Resuelvo ejercicios básicos, intermedios y avanzados.

---

**Siguiente módulo recomendado:** Fundamentos y entorno de desarrollo. Después de la instalación podrás ejecutar los ejemplos.

## Ayudas graduadas para las prácticas

Intenta cada ejercicio antes de consultar la sección 18. Para B1–B3: 1) ubica el entorno y el objetivo; 2) identifica runtime, process o HTTP; 3) compara las salidas mediante node y tu esquema cliente-servidor; 4) revisa la solución correspondiente. Para I1–I3: 1) escribe la ruta o comando esperado; 2) reutiliza createServer, scripts o responderJSON; 3) prueba la ruta correcta y una diferente o vuelve a guardar un archivo; 4) consulta I1–I3. Para A1–A3: 1) define qué debe ocurrir al faltar o ser inválido el dato; 2) usa searchParams, expresiones regulares, find o el modelo del Event Loop; 3) contrasta entrada válida, inválida y ausencia (o predice el orden de tareas); 4) contrasta con A1–A3. No copies el proyecto antes de formular tu predicción.

## Práctica de transferencia · Distinguir entorno y lenguaje

**Requisitos previos.** JavaScript básico. Si aún no instalaste Node, predice el resultado y vuelve después del módulo 3.

¿Qué objeto pertenece a una página web? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
console.log(typeof process, typeof document);
```

**Resultado esperado**

```text
object undefined
```

**Diagnóstico y variación.** En Node sin extensiones existe process. El DOM pertenece al navegador. Cambia document por globalThis y explica por qué ahora aparece object.


## Pedido de cuadernos · Paso 1 de 8

Una tienda vende cuadernos a 3500 pesos. Tu programa recibirá una cantidad y devolverá el total en pesos enteros. Antes de instalar nada, escribe qué debe pasar con 3, 0 y −1. Aceptaremos cero como pedido vacío y rechazaremos cantidades negativas.

**Comprueba tu predicción.** Los resultados son 10500, 0 y un error de cantidad. Este primer cálculo puede ejecutarse sin navegador, servidor HTTP ni base de datos. Conserva estas entradas para los siguientes módulos. La API de bienvenida de esta guía es una ampliación para retomar después de HTTP.

## Principiante · Del navegador a la terminal

El motor interpreta JavaScript. El entorno decide qué recursos puedes usar. Node expone process y el navegador ofrece document.

### Ejercicio guiado

En Git Bash ejecuta node -p "typeof process" y node -p "typeof document". Predice ambos resultados antes de pulsar Enter.

### Solución razonada

Obtienes object y undefined. Si una función usa document, separa el cálculo del código que muestra el resultado.

### Reto autónomo

Explica cómo compartirías el cálculo de un pedido con una página web.

## Referencias oficiales de consulta

Estas referencias complementan la guía local; no requieren conexión para ejecutar los ejemplos ni leer el material descargado. Consulta la edición de la API correspondiente a tu versión de Node.js.

- [Introducción a Node.js y primer servidor HTTP](https://nodejs.org/learn/getting-started/introduction-to-nodejs)
- [Opciones de la línea de comandos de Node.js](https://nodejs.org/docs/latest-v24.x/api/cli.html)
- [API HTTP: peticiones, respuestas y cabeceras](https://nodejs.org/docs/latest-v24.x/api/http.html)
- [Documentación de Node.js](https://nodejs.org/docs/latest-v24.x/api/)
