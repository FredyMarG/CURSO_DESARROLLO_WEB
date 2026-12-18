/**
 * Prueba el adaptador real con ficheros aislados y el dominio existente.
 * Sin axios, Winston, Yargs ni servicios externos: la infraestructura se inyecta.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, writeFile, rm, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { repositorioArchivo } from './repositorio-archivo.js';
import { prepararPedido } from './dominio.js';

async function entorno(t) {
    // Un directorio distinto por prueba impide afectar los datos de la academia.
    const carpeta = await mkdtemp(join(tmpdir(), 'academia-pedidos-'));
    t.after(() => rm(carpeta, { recursive: true, force: true }));
    return { carpeta, ruta: join(carpeta, 'pedidos.json') };
}

// Fábrica de registros con IDs conocidos para contrastar contenido y unicidad.
const pedido = id => ({ id, productoId: 1, nombre: 'Lápiz', cantidad: 2 });

test('ausencia y persistencia al abrir una nueva instancia', async t => {
    const { carpeta, ruta } = await entorno(t);
    const primero = repositorioArchivo(ruta);
    assert.equal(await primero.obtener('a'), undefined);
    await primero.guardar(pedido('a'));
    // Un nuevo adaptador no hereda Map ni caché: abre el documento del disco.
    const segundo = repositorioArchivo(ruta);
    assert.deepEqual(await segundo.obtener('a'), pedido('a'));
    assert.deepEqual(JSON.parse(await readFile(ruta, 'utf8')), [pedido('a')]);
    assert.deepEqual(await readdir(carpeta), ['pedidos.json']);
});

test('dos altas concurrentes conservan todos los registros', async t => {
    const { ruta } = await entorno(t);
    const repo = repositorioArchivo(ruta);
    // Se solicitan juntas, pero cada lectura-modificación-escritura pasa por la cola.
    const entradas = Array.from({ length: 8 }, (_, i) => pedido(String(i)));
    await Promise.all(entradas.map(fila => repo.guardar(fila)));
    assert.deepEqual(JSON.parse(await readFile(ruta, 'utf8')), entradas);
});

test('colisión concurrente no altera el primer pedido y la cola se recupera', async t => {
    const { ruta } = await entorno(t);
    const repo = repositorioArchivo(ruta);
    const resultados = await Promise.allSettled([
        repo.guardar(pedido('a')),
        repo.guardar({ ...pedido('a'), cantidad: 9 })
    ]);
    assert.equal(resultados[0].status, 'fulfilled');
    assert.equal(resultados[1].status, 'rejected');
    assert.match(resultados[1].reason.message, /ID repetido/);
    assert.deepEqual(await repo.obtener('a'), pedido('a'));
    await repo.guardar(pedido('b'));
    assert.deepEqual(await repo.obtener('b'), pedido('b'));
});

test('el archivo dañado se rechaza y queda intacto', async t => {
    const { carpeta, ruta } = await entorno(t);
    const repo = repositorioArchivo(ruta);
    for (const texto of ['{', '{}', '[null]', JSON.stringify([pedido('a'), pedido('a')])]) {
        // Simula un fichero externo incorrecto entre ejecuciones del programa.
        await writeFile(ruta, texto, 'utf8');
        await assert.rejects(repo.guardar(pedido('b')));
        assert.equal(await readFile(ruta, 'utf8'), texto);
        assert.deepEqual(await readdir(carpeta), ['pedidos.json']);
    }
});

test('un destino que es directorio no se trata como repositorio vacío', async t => {
    const { ruta } = await entorno(t);
    await mkdir(ruta);
    const repo = repositorioArchivo(ruta);
    await assert.rejects(repo.guardar(pedido('a')));
    // El directorio sigue intacto; el adaptador solo debía manejar un archivo.
    assert.deepEqual(await readdir(ruta), []);
});

test('reglas del dominio y adaptador real colaboran sin paquetes externos', async t => {
    const { ruta } = await entorno(t);
    const repo = repositorioArchivo(ruta);
    let consultas = 0;
    const registrar = prepararPedido({
        catalogo: { buscar: async id => { consultas++; return { id, nombre: 'Lápiz' }; } },
        repositorio: repo,
        generarId: () => 'a'
    });
    await assert.rejects(registrar(1, 0), RangeError);
    assert.equal(consultas, 0);
    assert.deepEqual(await registrar(1, 2), pedido('a'));
    assert.equal(consultas, 1);
    assert.deepEqual(await repositorioArchivo(ruta).obtener('a'), pedido('a'));
});

test('el repositorio no admite registros inválidos ni crea archivos', async t => {
    const { carpeta, ruta } = await entorno(t);
    const repo = repositorioArchivo(ruta);
    for (const fila of [null, pedido(''), { ...pedido('a'), cantidad: 0 }, { ...pedido('a'), nombre: ' ' }]) {
        await assert.rejects(repo.guardar(fila), TypeError);
    }
    assert.deepEqual(await readdir(carpeta), []);
});

test('otro proceso Node recupera el pedido del disco', async t => {
    const { ruta } = await entorno(t);
    await repositorioArchivo(ruta).guardar(pedido('a'));
    // La URL absoluta evita depender del directorio de trabajo del proceso hijo.
    const modulo = new URL('./repositorio-archivo.js', import.meta.url).href;
    const codigo = "import { repositorioArchivo } from " + JSON.stringify(modulo) +
        "; console.log(JSON.stringify(await repositorioArchivo(process.argv[1]).obtener('a')));";
    // Pasamos la ruta como argumento, no interpolada en una orden de shell.
    const hijo = spawnSync(process.execPath, ['--input-type=module', '-e', codigo, ruta], {
        encoding: 'utf8', timeout: 10000
    });
    assert.ifError(hijo.error);
    assert.equal(hijo.status, 0, hijo.stderr);
    assert.deepEqual(JSON.parse(hijo.stdout), pedido('a'));
});
