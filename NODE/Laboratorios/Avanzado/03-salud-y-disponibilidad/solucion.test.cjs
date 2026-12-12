'use strict'; // Mantiene las pruebas en modo estricto.
const test = require('node:test'); // Ejecuta pruebas nativas.
const assert = require('node:assert/strict'); // Comprueba valores y estructuras.
const { once } = require('node:events'); // Espera el evento de inicio del servidor.
const { crearServicio } = require('./solucion.cjs'); // Importa la fábrica del servicio.
test('salud, disponibilidad y drenaje', async t => {
    const servicio = crearServicio(); // Prepara una instancia independiente.
    const { servidor } = servicio;
    servidor.listen(0, '127.0.0.1'); // Usa un puerto libre y escucha solo localmente.
    await once(servidor, 'listening'); // Espera la disponibilidad del puerto.
    t.after(() => new Promise((resolve, reject) => servidor.close(error => error ? reject(error) : resolve()))); // Libera el servidor al terminar.
    const base = 'http://127.0.0.1:' + servidor.address().port; // Obtiene el puerto asignado.
    const health = await fetch(base + '/health'); // Comprueba que el proceso responde.
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), { estado: 'vivo' });
    const ready = await fetch(base + '/ready'); // Comprueba disponibilidad inicial.
    assert.equal(ready.status, 200);
    assert.deepEqual(await ready.json(), { listo: true });
    servicio.prepararCierre(); // Simula el inicio del drenaje sin detener el proceso.
    const draining = await fetch(base + '/ready'); // Comprueba rechazo temporal de trabajo nuevo.
    assert.equal(draining.status, 503);
    assert.deepEqual(await draining.json(), { listo: false });
    const stillAlive = await fetch(base + '/health'); // El proceso continúa vivo.
    assert.equal(stillAlive.status, 200);
    await stillAlive.json();
    const absent = await fetch(base + '/otra'); // Comprueba una ruta desconocida.
    assert.equal(absent.status, 404);
    await absent.json();
    const method = await fetch(base + '/ready', { method: 'POST' }); // Comprueba el método no permitido.
    assert.equal(method.status, 405);
    assert.equal(method.headers.get('Allow'), 'GET');
    await method.json();
});
