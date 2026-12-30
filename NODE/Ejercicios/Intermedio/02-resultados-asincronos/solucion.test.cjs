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

test('rechaza lista no densa o no invocable antes de iniciar trabajo', async () => {
    let llamadas = 0; // Si la validación es correcta, ninguna de estas consultas comienza.
    const tarea = () => { llamadas++; return 1; };
    for (const lista of [null, {}, [tarea, null], [tarea, 4], [tarea, , tarea]]) {
        await assert.rejects(resumir(lista), /lista de funciones/);
    }
    assert.equal(llamadas, 0);
});
test('acepta valores síncronos y normaliza rechazos que no son Error', async () => {
    assert.deepEqual(await resumir([() => 0, () => { throw null; }, () => Promise.reject('fallo')]),
        [{ estado: 'ok', valor: 0 }, { estado: 'error', mensaje: 'null' }, { estado: 'error', mensaje: 'fallo' }]);
});
