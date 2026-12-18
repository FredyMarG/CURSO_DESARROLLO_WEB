'use strict'; // Mantiene reglas estrictas de ejecución.
const test = require('node:test'); // Registra pruebas nativas.
const assert = require('node:assert/strict'); // Compara resultados sin coerción.
const { mkdtemp, writeFile, rm } = require('node:fs/promises'); // Prepara archivos de prueba aislados.
const { tmpdir } = require('node:os'); // Obtiene la carpeta temporal del sistema.
const { join } = require('node:path'); // Construye rutas portables.
const { leerInventario } = require('./solucion.cjs'); // Importa la función bajo prueba.
async function preparar(t, contenido) {
    const dir = await mkdtemp(join(tmpdir(), 'node-inventario-')); // Crea una carpeta exclusiva.
    t.after(() => rm(dir, { recursive: true, force: true })); // Retira solo la carpeta temporal creada por la prueba.
    const ruta = join(dir, 'inventario.json'); // Define la ruta controlada.
    if (contenido !== undefined) await writeFile(ruta, contenido, 'utf8'); // Deja el archivo ausente si se solicita.
    return ruta; // Entrega la ruta del caso.
}
test('inventario válido', async t => {
    const datos = [{ nombre: 'Lápiz', cantidad: 3 }]; // Incluye texto Unicode y una cantidad válida.
    assert.deepEqual(await leerInventario(await preparar(t, JSON.stringify(datos))), datos); // Conserva valores.
});
test('lista vacía', async t => {
    assert.deepEqual(await leerInventario(await preparar(t, '[]')), []); // Acepta cero registros.
});
test('archivo ausente', async t => {
    await assert.rejects(leerInventario(await preparar(t)), { code: 'ENOENT' }); // Identifica la ausencia real.
});
test('JSON incorrecto', async t => {
    await assert.rejects(leerInventario(await preparar(t, '{')), SyntaxError); // Distingue sintaxis de datos.
});
test('contrato inválido', async t => {
    await assert.rejects(leerInventario(await preparar(t, '[{"nombre":"A","cantidad":-1}]')), TypeError); // Rechaza negativos.
});

test('límites válidos y contratos que parecen correctos', async t => {
    const extremos = [{ nombre: 'A', cantidad: 0 }, { nombre: 'B', cantidad: Number.MAX_SAFE_INTEGER }];
    const ruta = await preparar(t, JSON.stringify(extremos)); // Los dos extremos son válidos.
    assert.deepEqual(await leerInventario(ruta), extremos);
    for (const registro of [null, { nombre: '   ', cantidad: 1 }, { nombre: 'X', cantidad: '3' },
        { nombre: 'X', cantidad: 0.5 }, { nombre: 'X', cantidad: Number.MAX_SAFE_INTEGER + 1 }]) {
        // Un segundo registro inválido debe impedir que se entregue una lista parcial.
        await writeFile(ruta, JSON.stringify([extremos[0], registro]), 'utf8');
        await assert.rejects(leerInventario(ruta), TypeError, JSON.stringify(registro));
    }
    await writeFile(ruta, '{}', 'utf8'); // Un objeto válido en JSON no es una lista.
    await assert.rejects(leerInventario(ruta), TypeError);
});

test('la terminal distingue datos, errores y códigos de salida', async t => {
    const { spawnSync } = require('node:child_process'); // Ejecuta el mismo Node que corre las pruebas.
    for (const [texto, error] of [['[]', null], [undefined, 'ENOENT'], ['{', 'SyntaxError'], ['{}', 'TypeError']]) {
        const ruta = await preparar(t, texto);
        const proceso = spawnSync(process.execPath, [join(__dirname, 'solucion.cjs'), ruta], { encoding: 'utf8' });
        assert.ifError(proceso.error);
        assert.equal(proceso.status, error ? 1 : 0);
        if (error) {
            assert.equal(proceso.stdout, ''); // Un consumidor de stdout no recibe resultados ficticios.
            assert.ok(proceso.stderr.startsWith(error), proceso.stderr);
        } else {
            assert.deepEqual(JSON.parse(proceso.stdout), []);
            assert.equal(proceso.stderr, '');
        }
    }
});
