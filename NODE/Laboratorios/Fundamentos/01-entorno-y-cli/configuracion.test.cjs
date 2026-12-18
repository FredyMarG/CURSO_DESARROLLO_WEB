/**
 * Comprueba en procesos Node reales el puerto por defecto, el fichero .env,
 * la precedencia del entorno y los casos inválidos. No necesita red.
 */
'use strict';
// Utilidades nativas para pruebas, aserciones, entorno temporal y procesos hijos.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
// Resolvemos el ejemplo sin depender del directorio desde el que se ejecuten las pruebas.
const programa = path.join(__dirname, 'configuracion.cjs');

// Cada ejecución usa una copia del entorno y elimina el puerto heredado.
function ejecutar(t, contenido, valor) {
    // Directorio aislado para que nunca se sobrescriba un .env del estudiante.
    const carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'academia-config-'));
    // Limpieza al terminar, incluso si una aserción falla.
    t.after(() => fs.rmSync(carpeta, { recursive: true, force: true }));
    // Conservamos las demás variables necesarias para lanzar Node en el sistema.
    const env = { ...process.env };
    for (const nombre of Object.keys(env)) {
        // Windows trata nombres de variables sin distinguir mayúsculas/minúsculas.
        if (['ACADEMIA_PORT', 'NODE_OPTIONS'].includes(nombre.toUpperCase())) delete env[nombre];
    }
    // Añadimos una variable explícita solamente cuando la prueba la solicita.
    if (valor !== undefined) env.ACADEMIA_PORT = valor;
    // El argumento de Node se añade solo en los casos con fichero de entorno.
    const args = [];
    if (contenido !== undefined) {
        // Guardamos configuración ficticia fuera de la carpeta del curso.
        fs.writeFileSync(path.join(carpeta, '.env'), contenido, 'utf8');
        args.push('--env-file=.env');
    }
    // Node interpreta los argumentos de forma directa, sin interpolar una orden de shell.
    const resultado = spawnSync(process.execPath, [...args, programa], {
        cwd: carpeta, env, encoding: 'utf8', timeout: 10000
    });
    // Si no se pudo iniciar el proceso, la prueba debe fallar explícitamente.
    assert.ifError(resultado.error);
    return resultado;
}

// Sin variable definida, el programa usa el valor previsto por defecto.
test('puerto por defecto', t => {
    const r = ejecutar(t);
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), 'Puerto configurado: 3000');
});
// El fichero se carga mediante el flag del runtime (no mediante un sustituto).
test('archivo de entorno', t => {
    const r = ejecutar(t, 'ACADEMIA_PORT=4000\n');
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), 'Puerto configurado: 4000');
});
// Una variable ya definida gana frente al valor del fichero.
test('precedencia del entorno', t => {
    const r = ejecutar(t, 'ACADEMIA_PORT=4000\n', '5000');
    assert.equal(r.status, 0);
    assert.equal(r.stdout.trim(), 'Puerto configurado: 5000');
});
// Probamos ambos extremos permitidos.
test('límites 1 y 65535', t => {
    for (const puerto of ['1', '65535']) {
        const r = ejecutar(t, undefined, puerto);
        assert.equal(r.status, 0);
        assert.equal(r.stdout.trim(), 'Puerto configurado: ' + puerto);
    }
});
// Los valores inválidos deben producir error y no una configuración utilizable.
test('entrada vacía, decimal, fuera de rango y texto', t => {
    for (const puerto of ['', '-1', '1.5', '0', '65536', 'texto', ' 42 ', '0x50']) {
        const r = ejecutar(t, undefined, puerto);
        assert.equal(r.status, 1);
        assert.equal(r.stdout, '');
        assert.match(r.stderr, /^ACADEMIA_PORT debe ser un entero entre 1 y 65535\./);
    }
});
