/**
 * Pruebas portables de confinamiento: únicamente crean archivos sintéticos
 * dentro de un directorio temporal exclusivo de cada caso.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { mkdtemp, mkdir, writeFile, symlink, rm } = require('node:fs/promises');
const { join } = require('node:path');
const { tmpdir } = require('node:os');
const { leerConfinado } = require('./lectura-confinada.cjs');

async function preparar(t) {
    // La carpeta pública y una hermana con prefijo parecido permanecen dentro del entorno de prueba.
    const carpeta = await mkdtemp(join(tmpdir(), 'academia-rutas-'));
    t.after(() => rm(carpeta, { recursive: true, force: true }));
    const base = join(carpeta, 'public');
    const externa = join(carpeta, 'public-extra');
    await mkdir(join(base, 'sub'), { recursive: true });
    await mkdir(externa, { recursive: true });
    await writeFile(join(base, 'sub', 'curso.txt'), 'Contenido permitido: ñ', 'utf8');
    await writeFile(join(externa, 'privado.txt'), 'Dato ficticio', 'utf8');
    return { base, externa };
}

test('archivo anidado y Unicode', async t => {
    const { base } = await preparar(t);
    assert.equal(await leerConfinado(base, 'sub/curso.txt'), 'Contenido permitido: ñ');
});

test('rechaza salida léxica, prefijo hermano, ruta absoluta, directorios y entrada vacía', async t => {
    const { base, externa } = await preparar(t);
    for (const nombre of ['../public-extra/privado.txt', join(externa, 'privado.txt'),
        './', 'sub', '', '  ', 'C:privado.txt', 'nombre\0.txt']) {
        await assert.rejects(leerConfinado(base, nombre), { code: 'RUTA_NO_PERMITIDA' });
    }
});

test('distingue ruta admitida pero ausente', async t => {
    const { base } = await preparar(t);
    await assert.rejects(leerConfinado(base, 'ausente.txt'), { code: 'ENOENT' });
});

test('rechaza enlace interno que apunta fuera y admite enlace que apunta dentro', async t => {
    const { base, externa } = await preparar(t);
    // En Windows usamos una junction de directorio; en otros sistemas, un enlace simbólico.
    const tipo = process.platform === 'win32' ? 'junction' : 'dir';
    await symlink(externa, join(base, 'enlace-externo'), tipo);
    await symlink(join(base, 'sub'), join(base, 'enlace-interno'), tipo);
    await assert.rejects(leerConfinado(base, 'enlace-externo/privado.txt'), { code: 'RUTA_NO_PERMITIDA' });
    assert.equal(await leerConfinado(base, 'enlace-interno/curso.txt'), 'Contenido permitido: ñ');
});
