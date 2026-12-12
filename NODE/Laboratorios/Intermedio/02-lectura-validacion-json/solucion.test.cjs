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
