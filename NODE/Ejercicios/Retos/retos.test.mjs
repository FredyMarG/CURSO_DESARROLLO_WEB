import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import { cotizar } from './principiante.mjs';
import { resumir } from './intermedio.mjs';
import { compartir } from './avanzado.mjs';

test('Principiante · valores frontera', () => {
  assert.deepEqual([1,3,50].map(cotizar),[3500,10500,175000]);
  for (const valor of [0,51,1.5,'3',null]) assert.throws(()=>cotizar(valor),RangeError);
});
test('Intermedio · líneas partidas y finales de Windows', async () => {
  const flujo = Readable.from(['1','0\r','\n3']);
  assert.deepEqual(await resumir(flujo),{fila:2,total:45500});
});
test('Intermedio · identifica la fila inválida', async () => {
  await assert.rejects(resumir(Readable.from(['2\n\n3'])),/Fila 2/);
  await assert.rejects(resumir(Readable.from([])),/Sin pedidos/);
});
test('Avanzado · agrupa por clave y libera al terminar',async () => {
  let visitas=0;
  const consultar=compartir(id=>{ visitas++; return id; });
  assert.deepEqual(await Promise.all([consultar('a'),consultar('a'),consultar('b')]),['a','a','b']);
  assert.equal(visitas,2);
  await consultar('a');
  assert.equal(visitas,3);
});
test('Avanzado · un fallo permite volver a intentar',async () => {
  let intento=0;
  const consultar=compartir(()=>{ if (++intento===1) throw new Error('Temporal'); return 3; });
  await assert.rejects(consultar('a'),/Temporal/);
  assert.equal(await consultar('a'),3);
});
