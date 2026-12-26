'use strict'; // Activa las comprobaciones del modo estricto.
// Propósito: adaptar el cálculo a la consola; depende del módulo de negocio y del JSON local.
const { resumir } = require('./informe.cjs'); // Importa la función de negocio del módulo local.
try { // Captura tanto errores de JSON como errores de validación.
    const productos = require('./inventario.json'); // Carga los datos JSON relativos a este archivo.
    const informe = resumir(productos); // Calcula el resumen sin escribir en el archivo.
    console.log('Productos:', informe.productos); // Muestra el número de registros.
    console.log('Unidades:', informe.unidades); // Muestra el total de existencias.
    console.log('Stock bajo:', informe.bajos.join(', ') || 'Ninguno'); // Presenta nombres o un mensaje vacío explícito.
} catch (error) { // Informa de cualquier entrada inválida.
    console.error('Error:', error.message); // Explica el fallo por la salida de error.
    process.exitCode = 1; // Señala que la ejecución no fue satisfactoria.
}
