/**
 * Comprobaciones deterministas del límite: las tareas se liberan desde la prueba,
 * no dependen de cuánto tarde un temporizador o una API externa.
 */
'use strict';
const { test } = require('node:test'); // Registra casos reproducibles en Node.
const assert = require('node:assert/strict'); // Comprueba contratos exactos.
const { resumirLimitado } = require('./concurrencia.cjs'); // Importa la ampliación.

test('no supera dos tareas activas y conserva el orden aunque finalicen al revés', async () => {
    const liberadores = new Map(); // Guarda una salida controlada para cada función iniciada.
    const iniciadas = []; // Registra cuándo se admitió cada trabajo.
    let activas = 0; // Cuenta las operaciones que aún no han terminado.
    let maximo = 0; // Mide el pico observado.
    const tareas = [0, 1, 2, 3].map(indice => () => {
        iniciadas.push(indice);
        activas++;
        maximo = Math.max(maximo, activas);
        return new Promise(resolve => {
            liberadores.set(indice, () => {
                activas--;
                resolve(indice);
            });
        });
    });
    // La función inicia dos trabajos, pero quedan pendientes hasta que los liberemos.
    const trabajo = resumirLimitado(tareas, 2);
    assert.deepEqual(iniciadas, [0, 1]);
    librar(1); // Termina antes la segunda tarea.
    await Promise.resolve(); // Permite que el trabajador tome la siguiente.
    assert.deepEqual(iniciadas, [0, 1, 2]);
    librar(2);
    await Promise.resolve();
    assert.deepEqual(iniciadas, [0, 1, 2, 3]);
    librar(3);
    librar(0); // La primera es la última en terminar.
    assert.deepEqual(await trabajo, [0, 1, 2, 3].map(valor => ({ estado: 'ok', valor })));
    assert.equal(maximo, 2); // El límite se verificó durante el trabajo, no solo al final.
    assert.equal(activas, 0);

    function librar(indice) {
        assert.ok(liberadores.has(indice), 'La tarea debe haber iniciado antes de liberarla');
        liberadores.get(indice)();
    }
});

test('captura excepción síncrona, rechazo y continúa', async () => {
    const resultado = await resumirLimitado([
        () => { throw new Error('síncrono'); },
        () => Promise.reject(new Error('rechazo')),
        () => 9
    ], 1);
    assert.deepEqual(resultado, [
        { estado: 'error', mensaje: 'síncrono' },
        { estado: 'error', mensaje: 'rechazo' },
        { estado: 'ok', valor: 9 }
    ]);
});

test('acepta lista vacía y límite mayor que la lista', async () => {
    assert.deepEqual(await resumirLimitado([], 2), []);
    assert.deepEqual(await resumirLimitado([() => 5], 100), [{ estado: 'ok', valor: 5 }]);
});

test('contratos inválidos no inician ninguna tarea', async () => {
    let llamadas = 0;
    const tarea = () => { llamadas++; };
    for (const limite of [0, -1, 1.5, Infinity, '2']) {
        await assert.rejects(resumirLimitado([tarea], limite), RangeError);
    }
    await assert.rejects(resumirLimitado([tarea, null], 1), TypeError);
    await assert.rejects(resumirLimitado([tarea, , tarea], 1), TypeError);
    assert.equal(llamadas, 0);
});

test('conserva lote admitido aunque el llamador cambie la lista original', async () => {
    let liberar;
    const lista = [() => new Promise(resolve => { liberar = resolve; }), () => 2];
    const resultado = resumirLimitado(lista, 1); // Solo la primera se inicia en este momento.
    lista.pop(); // La segunda sigue admitida en la copia del trabajador.
    lista.push(() => 999); // Esta función nueva no forma parte del lote original.
    liberar(1);
    assert.deepEqual(await resultado, [{ estado: 'ok', valor: 1 }, { estado: 'ok', valor: 2 }]);
});
