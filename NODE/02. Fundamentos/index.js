// ============================================================================
// MÓDULO 02: FUNDAMENTOS DE NODE.JS — PRIMER PROGRAMA EN CONSOLA
// Archivo: index.js
// Cómo ejecutarlo en la terminal: node index.js
// ============================================================================

// `const` declara constantes (variables cuyo valor no se va a reasignar).
// Guardamos el nombre del curso como texto (string) y el total de módulos como número.
const curso = "Fundamentos de Node.js";
const totalModulos = 26;

// Declaramos la función `presentarCurso` con dos PARÁMETROS: `nombre` y `cantidad`.
// Los parámetros actúan como variables locales que reciben valores según su posición al llamar la función.
function presentarCurso(nombre, cantidad) {
  // Las comillas invertidas (``) crean un "template literal", que permite insertar
  // variables o expresiones dentro del texto usando `${...}`.
  // `return` devuelve el texto construido al lugar desde donde se llamó la función.
  return `Bienvenido a ${nombre}. El programa tiene ${cantidad} módulos.`;
}

// `console.log()` imprime mensajes en la terminal.
// 1) Imprimimos un texto fijo de bienvenida.
console.log("Bienvenido al curso de Node.js");

// 2) Podemos pasar varios argumentos separados por coma; `console.log` los muestra con un espacio entre ellos.
console.log("Curso:", curso);

// 3) Llamamos a `presentarCurso` pasando los ARGUMENTOS `curso` y `totalModulos`:
//    - `curso` se asigna al parámetro `nombre` (1.ª posición)
//    - `totalModulos` se asigna al parámetro `cantidad` (2.ª posición)
//    El texto que retorna la función se imprime directamente en la consola.
console.log(presentarCurso(curso, totalModulos));

const http = require('node:http');
const PUERTO = 3000;

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'GET' && url.pathname === '/api/bienvenida') {
    res.writeHead(200);
    return res.end(JSON.stringify({
      mensaje: 'Bienvenido al curso de Node.js',
      moduloActual: 'Fundamentos de Node.js'
    }));
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

servidor.listen(PUERTO, () => console.log(`API en http://localhost:${PUERTO}`));