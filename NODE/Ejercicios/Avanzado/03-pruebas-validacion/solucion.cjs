'use strict'; // Evita asignaciones globales accidentales.
// Propósito: validar cantidades de inventario; no requiere dependencias.
function validarCantidad(cantidad) {
    // Los enteros seguros excluyen texto, decimales, NaN e Infinity.
    if (!Number.isSafeInteger(cantidad)) throw new TypeError('Se requiere un entero seguro');
    // Cero representa inventario agotado; los negativos son inválidos.
    if (cantidad < 0) throw new RangeError('Cantidad negativa');
    return cantidad; // Conserva el valor validado.
}
module.exports = { validarCantidad }; // Permite importar la función desde las pruebas.
