'use strict'; // Evita asignaciones globales accidentales.
// Propósito: leer un inventario JSON y validar su contrato antes de usarlo.
const { readFile } = require('node:fs/promises'); // Lee archivos sin bloquear la espera de E/S.
async function leerInventario(ruta) {
    const texto = await readFile(ruta, 'utf8'); // Decodifica el archivo como texto.
    const datos = JSON.parse(texto); // Interpreta JSON; un documento inválido lanza SyntaxError.
    if (!Array.isArray(datos)) throw new TypeError('Se requiere una lista'); // Comprueba la estructura raíz.
    for (const item of datos) { // Revisa cada registro antes de devolverlo.
        if (!item || typeof item.nombre !== 'string' || !item.nombre.trim() ||
            !Number.isSafeInteger(item.cantidad) || item.cantidad < 0) {
            throw new TypeError('Registro inválido'); // Rechaza cantidades y nombres fuera del contrato.
        }
    }
    return datos; // Devuelve solo datos ya comprobados.
}
module.exports = { leerInventario }; // Permite reutilizar la función desde las pruebas.
if (require.main === module) { // Ejecuta la CLI únicamente al invocar este archivo.
    leerInventario(process.argv[2] || 'inventario.json') // Admite una ruta explícita.
        .then(datos => console.log(JSON.stringify(datos, null, 2))) // Imprime el inventario validado.
        .catch(error => { console.error(error.code || error.name, error.message); process.exitCode = 1; }); // Informa y señala el fallo al sistema.
}
