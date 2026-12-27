'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { protocol } = require('./chrome-real-clock.cjs');

// Transporte simulado exclusivamente para probar el protocolo, no el navegador.
class Transport extends EventTarget {
  sent = [];
  send(value) { this.sent.push(JSON.parse(value)); }
  receive(value) { this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(value) })); }
}
test('DevTools correlaciona respuestas fuera de orden y eventos', async () => {
  const transport = new Transport();
  const send = protocol(transport, 100);
  const first = send('Page.enable'), second = send('Runtime.evaluate', { expression: '1+1' });
  assert.deepEqual(transport.sent.map(x => [x.id, x.method]), [[1, 'Page.enable'], [2, 'Runtime.evaluate']]);
  transport.receive({ method: 'Page.loadEventFired' });
  transport.receive({ id: 2, result: { value: 2 } });
  transport.receive({ id: 1, result: {} });
  assert.deepEqual(await first, {});
  assert.deepEqual(await second, { value: 2 });
});
test('DevTools informa errores y cierre del transporte', async () => {
  const transport = new Transport(), send = protocol(transport, 100);
  const first = assert.rejects(send('Page.navigate'), /URL inválida/);
  transport.receive({ id: 1, error: { message: 'URL inválida' } });
  await first;
  const second = assert.rejects(send('Runtime.evaluate'), /cerró la conexión/);
  transport.dispatchEvent(new Event('close'));
  await second;
});
test('DevTools no deja pendientes al fallar el envío o vencer el límite', async () => {
  const transport = new Transport(), send = protocol(transport, 15);
  await assert.rejects(send('Runtime.evaluate'), /no respondió a Runtime.evaluate/);
  transport.send = () => { throw new Error('socket no disponible'); };
  await assert.rejects(send('Page.enable'), /socket no disponible/);
});
