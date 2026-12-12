'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { resumir } = require('./solucion.cjs');
test('conserva éxito y error en orden de entrada', async () => {
    assert.deepEqual(await resumir([() => Promise.resolve(7), () => Promise.reject(new Error('fallo'))]),
        [{ estado: 'ok', valor: 7 }, { estado: 'error', mensaje: 'fallo' }]);
});
test('acepta lista vacía', async () => {
    assert.deepEqual(await resumir([]), []);
});
test('captura errores síncronos y mantiene el orden aunque cambie la finalización', async () => {
    let liberar;
    const lenta = new Promise(resolve => { liberar = resolve; });
    const resultado = resumir([() => lenta, () => { liberar(1); throw new Error('inválido'); }]);
    assert.deepEqual(await resultado, [{ estado: 'ok', valor: 1 }, { estado: 'error', mensaje: 'inválido' }]);
});
