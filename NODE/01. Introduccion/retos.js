// Archivo: retos.js
// Descripción: Ejercicios prácticos de introducción a Node.js (CLI, objeto process y servidor HTTP).

// Importamos `log` del módulo nativo `node:console` (aunque en este archivo usamos `console.log` directamente).
import { log } from "node:console";
// Importamos el módulo nativo `node:http` para poder crear un servidor web en Node.js.
import http from "node:http";

// ============================================================================
// EJERCICIO 1: Leer un argumento de la terminal e imprimir un saludo
// ============================================================================
console.log("EJERCICIO1: Imprimir NOMBRE");

// `process.argv` es un arreglo con los argumentos recibidos al ejecutar el comando:
// [0] -> Ruta del ejecutable de Node.js (ej. node.exe)
// [1] -> Ruta del archivo ejecutado (ej. retos.js)
// [2] -> Primer argumento ingresado por el usuario en la terminal
const primerArgumento = process.argv[2];

// El operador `??` (nullish coalescing) asigna 'Fredy' si no se pasó ningún argumento
// (es decir, si `primerArgumento` es `undefined` o `null`).
const nombre = primerArgumento ?? 'Fredy';

// Template literal (comillas invertidas ``) para interpolar la variable `nombre` dentro del texto.
console.log(`¡Hola, ${nombre}!`);

// Ejemplos de ejecución en la terminal:
// node retos.js Ana  -> ¡Hola, Ana!
// node retos.js      -> ¡Hola, Fredy!

// ============================================================================
// EJERCICIO 2: Mostrar versión de Node.js, sistema operativo y ruta actual
// ============================================================================
console.log("EJERCICIO2: Imprimir la version de node, el proceso y la carpeta actual");

// `process.version` devuelve la versión de Node.js instalada (ej. "v22.x.x").
const nodev = process.version;
// `process.platform` indica el sistema operativo donde corre Node (ej. "win32", "linux", "darwin").
const plataforma = process.platform;
// `process.cwd()` (Current Working Directory) devuelve la carpeta desde donde se ejecutó el comando.
const carpetaActual = process.cwd();

// Imprimimos los tres valores usando un template literal.
console.log(`La version de node es: ${nodev}, la plataforma es: ${plataforma} y la carpeta actual es: ${carpetaActual}`);

// ============================================================================
// EJERCICIO 3: Crear un servidor HTTP básico que responda en JSON
// ============================================================================
console.log("EJERCICIO3: Servidor Http");

// `http.createServer` crea el servidor y recibe un callback que se ejecuta en cada petición:
// - `req` (request): información de la petición entrante (URL, método, cabeceras, etc.).
// - `res` (response): objeto para construir y enviar la respuesta al cliente.
const server = http.createServer((req, res) => {
  // Definimos el código de estado HTTP 200 (OK) y la cabecera Content-Type para indicar respuesta JSON en UTF-8.
  res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
  // Convertimos el objeto JS a texto JSON con `JSON.stringify` y cerramos la respuesta con `res.end`.
  // Incluimos un mensaje de éxito junto con `ok: true` y `req.url` (la ruta solicitada, ej. "/" o "/usuarios").
  res.end(JSON.stringify({
    ok: true,
    mensaje: '¡Conexión exitosa con el servidor en el puerto 3000 con Node.js!',
    ruta: req.url
  }));
});

// Ponemos el servidor a escuchar peticiones en el puerto 3000 y mostramos un aviso cuando esté listo.
server.listen(3000, () => console.log('Servidor en http://localhost:3000'));


