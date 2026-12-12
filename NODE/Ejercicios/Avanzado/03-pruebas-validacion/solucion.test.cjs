'use strict'; // Comprueba el contrato sin coerción.
// Propósito: verificar cantidades normales, límites y errores.
const test = require('node:test'); // Registra pruebas nativas.
const assert = require('node:assert/strict'); // Proporciona aserciones estrictas.
const { validarCantidad } = require('./solucion.cjs'); // Importa la función.
test('cantidad normal', () => {
    assert.equal(validarCantidad(12), 12); // Conserva la cantidad.
});
test('límites válidos', () => {
    assert.equal(validarCantidad(0), 0); // Acepta inventario agotado.
    assert.equal(validarCantidad(Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER); // Límite seguro.
});
test('cantidad negativa', () => {
    assert.throws(() => validarCantidad(-1), RangeError); // Distingue el error de rango.
});
test('representaciones inválidas', () => {
    for (const valor of ['12', 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) { // Casos de tipo y precisión.
        assert.throws(() => validarCantidad(valor), TypeError); // No convierte ni redondea.
    }
});
