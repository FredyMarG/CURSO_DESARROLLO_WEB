import { once } from 'node:events';
import { aplicacion } from './servidor';
import { memoria, registrar } from './pedidos';

test.each([0, -1, 51, 1.5, '3', null])('rechaza %p antes de escribir', async cantidad => {
  const repo = memoria();
  expect((await registrar(repo, 'a', cantidad)).estado).toBe(400);
  expect(await repo.buscar('a')).toBeUndefined();
});

test('dos entregas simultáneas conservan un único importe', async () => {
  const repo = memoria();
  const duplicados = await Promise.all([registrar(repo,'a',50), registrar(repo,'a',50)]);
  expect(duplicados.map(r => r.estado).sort()).toEqual([200,201]);
  expect((await repo.buscar('a'))?.total).toBe(175000);
});

test('HTTP distingue creación, reintento, conflicto, consulta y cuerpo roto', async () => {
  const servidor = aplicacion(memoria()).listen(0, '127.0.0.1');
  try {
    await once(servidor, 'listening');
    const direccion = servidor.address();
    if (!direccion || typeof direccion === 'string') throw new Error('Se esperaba TCP');
    const url = 'http://127.0.0.1:' + direccion.port + '/pedidos/demo';
    const enviar = (body: string) => fetch(url, {method:'PUT', headers:{'Content-Type':'application/json'}, body});
    expect((await fetch(url)).status).toBe(404);
    expect((await enviar('{')).status).toBe(400);
    expect((await enviar('{"cantidad":1}')).status).toBe(201);
    expect((await enviar('{"cantidad":1}')).status).toBe(200);
    expect((await enviar('{"cantidad":2}')).status).toBe(409);
    expect(await (await fetch(url)).json()).toEqual({id:'demo',cantidad:1,total:3500});
  } finally {
    servidor.close();
    await once(servidor, 'close');
  }
});
