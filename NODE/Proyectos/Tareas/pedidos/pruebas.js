import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import api from '../../Intermedio/api-catalogo/servidor.cjs';
import { prepararPedido } from './dominio.js';
import { conAxios, conFetch, enMemoria } from './adaptadores.js';

test('una cantidad inválida no consulta ni guarda', async () => {
  let llamadas = 0;
  const registrar = prepararPedido({ catalogo: { buscar() { llamadas++; } } });
  for (const n of [0, -1, 1.5, '2', NaN, Number.MAX_SAFE_INTEGER + 1]) {
    await assert.rejects(registrar(1, n), RangeError);
  }
  assert.equal(llamadas, 0);
});

test('una respuesta incoherente no crea pedidos', async () => {
  const repositorio = enMemoria();
  const registrar = prepararPedido({ catalogo: { buscar: async () => ({ id: 2, nombre: 'Otro' }) },
    repositorio, generarId: () => 'fijo' });
  await assert.rejects(registrar(1, 1), /inválida/);
  assert.equal(await repositorio.obtener('fijo'), undefined);
});

test('un fallo de persistencia se propaga al llamador', async () => {
  const registrar = prepararPedido({ catalogo: { buscar: async id => ({ id, nombre: 'A' }) },
    repositorio: { guardar: async () => { throw new Error('Sin espacio'); } }, generarId: () => 'x' });
  await assert.rejects(registrar(1, 1), /Sin espacio/);
});

for (const nombre of ['fetch', 'axios']) {
  test(nombre + ' usa la API real, distingue 404 y conserva el primer registro', async t => {
    const servidor = api.crearServidor();
    servidor.listen(0, '127.0.0.1');
    await once(servidor, 'listening');
    t.after(() => servidor.close());
    const base = 'http://127.0.0.1:' + servidor.address().port;
    const estados = [];
    const catalogo = nombre === 'fetch' ? conFetch(base) : conAxios(base, estado => estados.push(estado));
    const repositorio = enMemoria();
    const registrar = prepararPedido({ catalogo, repositorio, generarId: () => 'control' });
    const creado = await registrar(1, 1);
    assert.deepEqual(creado, { id: 'control', productoId: 1, cantidad: 1, nombre: 'Cuaderno' });
    await assert.rejects(registrar(999999, 1), /inexistente/);
    await assert.rejects(registrar(1, 3), /ID repetido/);
    assert.deepEqual(await repositorio.obtener('control'), creado);
    if (nombre === 'axios') assert.deepEqual(estados, [200, 404, 200]);
  });
}
