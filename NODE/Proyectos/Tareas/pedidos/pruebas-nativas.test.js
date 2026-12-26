// Pruebas del recorrido nativo sin instalar dependencias ni usar servicios externos.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import api from '../../Intermedio/api-catalogo/servidor.cjs';
import { prepararPedido } from './dominio.js';
import { conFetch, conAxios, enMemoria } from './adaptadores.js';
import { repositorioArchivo } from './repositorio-archivo.js';

// Cada servidor utiliza un puerto libre y se libera al terminar la prueba.
async function escuchar(t, servidor) {
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  t.after(() => new Promise((resolve, reject) => servidor.close(error => error ? reject(error) : resolve())));
  return 'http://127.0.0.1:' + servidor.address().port;
}

async function archivoTemporal(t) {
  const carpeta = await mkdtemp(join(tmpdir(), 'pedidos-nativos-'));
  t.after(() => rm(carpeta, { recursive: true, force: true }));
  return join(carpeta, 'pedidos.json');
}

const fila = { id: 'control', productoId: 1, nombre: 'Cuaderno', cantidad: 2 };

test('Fetch consulta la API real y la fábrica Axios no necesita cargar el paquete todavía', async t => {
  const base = await escuchar(t, api.crearServidor());
  assert.equal(typeof conAxios(base, () => {}).buscar, 'function');
  const catalogo = conFetch(base);
  assert.equal((await catalogo.buscar(1)).nombre, 'Cuaderno');
  assert.equal(await catalogo.buscar(999999), null);
  const repo = enMemoria();
  const registrar = prepararPedido({ catalogo, repositorio: repo, generarId: () => 'control' });
  assert.deepEqual(await registrar(1, 2), fila);
  await assert.rejects(registrar(999999, 2), /inexistente/);
  await assert.rejects(registrar(1, 3), /ID repetido/);
  assert.deepEqual(await repo.obtener('control'), fila);
});

test('Fetch conserva estado HTTP si el servidor devuelve texto no JSON', async t => {
  const base = await escuchar(t, createServer((req, res) => {
    res.writeHead(503, { 'Content-Type': 'text/plain' });
    res.end('No disponible');
  }));
  await assert.rejects(conFetch(base).buscar(1), /Catálogo HTTP 503/);
});

test('Fetch no acepta una respuesta 200 con JSON mal formado', async t => {
  const base = await escuchar(t, createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end('{');
  }));
  await assert.rejects(conFetch(base).buscar(1), SyntaxError);
});

test('la entidad no llega al repositorio con una identidad inválida', async () => {
  let escrituras = 0;
  for (const id of ['', ' ', null, 7]) {
    const registrar = prepararPedido({
      catalogo: { buscar: async id => ({ id, nombre: 'Cuaderno' }) },
      repositorio: { guardar: async () => { escrituras++; } },
      generarId: () => id
    });
    await assert.rejects(registrar(1, 2), /Registro de pedido inválido/);
  }
  assert.equal(escrituras, 0);
});

test('memoria y archivo comparten ausencia, validación, unicidad y copias', async t => {
  const ruta = await archivoTemporal(t);
  for (const repo of [enMemoria(), repositorioArchivo(ruta)]) {
    assert.equal(await repo.obtener('control'), undefined);
    for (const invalida of [null, { ...fila, id: '' }, { ...fila, productoId: 0 }, { ...fila, cantidad: 0 }, { ...fila, nombre: ' ' }]) {
      await assert.rejects(repo.guardar(invalida), TypeError);
    }
    const entrada = { ...fila, datoExtra: 'no pertenece al contrato' };
    const guardado = repo.guardar(entrada);
    entrada.cantidad = 99;
    await guardado;
    const resultado = await repo.obtener('control');
    assert.deepEqual(resultado, fila);
    resultado.cantidad = 42;
    await assert.rejects(repo.guardar({ ...fila, cantidad: 9 }), /ID repetido/);
    assert.deepEqual(await repo.obtener('control'), fila);
  }
});

const cli = fileURLToPath(new URL('./cli-nativa.js', import.meta.url));
function ejecutar(...args) {
  const resultado = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', timeout: 15000 });
  assert.ifError(resultado.error);
  return resultado;
}

test('CLI nativa produce un único JSON y permite persistir entre procesos', async t => {
  const ruta = await archivoTemporal(t);
  const pedidos = [];
  for (const cantidad of ['2', '3']) {
    const resultado = ejecutar('1', cantidad, ruta);
    assert.equal(resultado.status, 0, resultado.stderr);
    assert.equal(resultado.stderr, '');
    const pedido = JSON.parse(resultado.stdout);
    assert.equal(pedido.productoId, 1);
    assert.equal(pedido.nombre, 'Cuaderno');
    assert.equal(pedido.cantidad, Number(cantidad));
    assert.ok(pedido.id);
    pedidos.push(pedido);
  }
  assert.notEqual(pedidos[0].id, pedidos[1].id);
  assert.deepEqual(JSON.parse(await readFile(ruta, 'utf8')), pedidos);
  const memoria = ejecutar('1', '2');
  assert.equal(memoria.status, 0, memoria.stderr);
  assert.equal(JSON.parse(memoria.stdout).cantidad, 2);
});

test('CLI nativa rechaza argumentos inválidos y ausencia sin anunciar éxito', () => {
  for (const args of [[], ['1'], ['1', '0'], ['1', '1.5'], ['1', 'x'], ['1', '9007199254740992'], ['999999', '1']]) {
    const resultado = ejecutar(...args);
    assert.equal(resultado.status, 1, resultado.stderr);
    assert.equal(resultado.stdout, '');
    assert.match(resultado.stderr, /entero positivo|Producto inexistente/);
  }
});
