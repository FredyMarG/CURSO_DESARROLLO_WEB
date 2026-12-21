import { once } from 'node:events';
import { aplicacion } from './servidor';
import { memoria } from './memoria';
import { registrar } from './pedidos';

test.each([0, -1, 51, 1.5, '3', null])('rechaza %p antes de escribir', async cantidad => {
  const repo = memoria();
  expect((await registrar(repo, 'a', cantidad)).tipo).toBe('invalido');
  expect(await repo.buscar('a')).toBeUndefined();
});

test('dos entregas simultáneas conservan un único importe', async () => {
  const repo = memoria();
  const duplicados = await Promise.all([registrar(repo,'a',50), registrar(repo,'a',50)]);
  expect(duplicados.map(r => r.tipo).sort()).toEqual(['creado','repetido']);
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

test('una entrada inválida no llega al almacenamiento', async () => {
  const repo = { insertar: jest.fn(), buscar: jest.fn() };
  expect(await registrar(repo,'',3)).toEqual({tipo:'invalido'});
  expect(repo.insertar).not.toHaveBeenCalled();
  expect(repo.buscar).not.toHaveBeenCalled();
});

test('un fallo de escritura no produce una confirmación', async () => {
  const repo = memoria();
  repo.insertar = async () => { throw new Error('Sin conexión'); };
  await expect(registrar(repo,'a',3)).rejects.toThrow('Sin conexión');
});

test('la repetición recupera el precio original y el conflicto no lo cambia', async () => {
  const repo = memoria();
  const original = {id:'a',cantidad:3,total:9000};
  await repo.insertar(original);
  expect(await registrar(repo,'a',3)).toEqual({tipo:'repetido',pedido:original});
  expect(await registrar(repo,'a',4)).toEqual({tipo:'conflicto'});
  expect(await repo.buscar('a')).toEqual(original);
});

test('el proceso sigue vivo durante una caída del repositorio y recupera la lectura', async () => {
  const repo = memoria();
  const buscar = repo.buscar;
  const servidor = aplicacion(repo).listen(0,'127.0.0.1');
  try {
    await once(servidor,'listening');
    const dir = servidor.address();
    if (!dir || typeof dir === 'string') throw new Error('Falta el puerto TCP');
    const base = 'http://127.0.0.1:' + dir.port;
    const estado = async (ruta:string) => (await fetch(base+ruta)).status;
    expect(await estado('/disponible')).toBe(200);
    repo.buscar = async () => { throw new Error('Lectura interrumpida'); };
    expect(await estado('/salud')).toBe(200);
    expect(await estado('/disponible')).toBe(503);
    repo.buscar = buscar;
    expect(await estado('/disponible')).toBe(200);
  } finally {
    servidor.close();
    await once(servidor,'close');
  }
});
