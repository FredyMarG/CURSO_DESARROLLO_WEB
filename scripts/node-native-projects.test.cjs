'use strict';
// Infraestructura auxiliar: contrasta las dos rúbricas con procesos, disco y HTTP reales, sin paquetes externos.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const vm = require('node:vm');
const { once } = require('node:events');
const root = path.resolve(__dirname, '../NODE/Proyectos');
const inventario = path.join(root, 'Fundamentos/informe-inventario');
const catalogo = path.join(root, 'Intermedio/api-catalogo');
const { resumir } = require(path.join(inventario, 'informe.cjs'));
const { crearServidor } = require(path.join(catalogo, 'servidor.cjs'));
const productos = require(path.join(catalogo, 'productos.json'));

test('Inventario c1/c2: CommonJS y JSON locales, resultado exacto sin mutar la entrada', () => {
    const original = require(path.join(inventario, 'inventario.json'));
    const antes = JSON.stringify(original);
    assert.deepEqual(resumir(original), { productos: 3, unidades: 18, bajos: ['Cuaderno'] });
    assert.equal(JSON.stringify(original), antes);
    const paquete = require(path.join(inventario, 'package.json'));
    assert.equal(paquete.scripts.start, 'node cli.cjs');
    assert.deepEqual(paquete.dependencies || {}, {});
});

test('Inventario c2: colección vacía y fronteras de stock bajo', () => {
    assert.deepEqual(resumir([]), { productos: 0, unidades: 0, bajos: [] });
    const datos = [{ nombre: 'A', cantidad: 0 }, { nombre: 'B', cantidad: 4 }, { nombre: 'C', cantidad: 5 }];
    datos.forEach(Object.freeze);
    assert.deepEqual(resumir(Object.freeze(datos)), { productos: 3, unidades: 9, bajos: ['A', 'B'] });
});

test('Inventario c3: ningún registro inválido se oculta ni convierte implícitamente', () => {
    for (const dato of [null, {}, 'texto', [{ nombre: '', cantidad: 0 }], [{ nombre: '  ', cantidad: 0 }], [{ nombre: 1, cantidad: 0 }], [{ nombre: 'A', cantidad: -1 }], [{ nombre: 'A', cantidad: 1.5 }], [{ nombre: 'A', cantidad: '2' }], [{ nombre: 'A', cantidad: Number.MAX_SAFE_INTEGER + 1 }]]) {
        assert.throws(() => resumir(dato), TypeError);
    }
    assert.throws(() => resumir([{ nombre: 'A', cantidad: Number.MAX_SAFE_INTEGER }, { nombre: 'B', cantidad: 1 }]), RangeError);
});

test('Inventario c3/c4: CLI real, stdout/stderr, códigos de salida y archivo intacto', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'inventario-test-'));
    try {
        for (const archivo of ['cli.cjs', 'informe.cjs', 'package.json', 'inventario.json']) {
            fs.copyFileSync(path.join(inventario, archivo), path.join(tmp, archivo));
        }
        const archivo = path.join(tmp, 'inventario.json');
        const casos = [
            { data: fs.readFileSync(archivo, 'utf8'), code: 0, out: 'Productos: 3\nUnidades: 18\nStock bajo: Cuaderno' },
            { data: '[]', code: 0, out: 'Productos: 0\nUnidades: 0\nStock bajo: Ninguno' },
            { data: '[{"nombre":"Cuaderno","cantidad":0},{"nombre":"Carpeta","cantidad":5}]', code: 0, out: 'Productos: 2\nUnidades: 5\nStock bajo: Cuaderno' },
            { data: '[{"nombre":"A","cantidad":1},{"nombre":"B","cantidad":-1}]', code: 1, error: /Producto inválido/ },
            { data: '[{"nombre":"A","cantidad":2.5}]', code: 1, error: /Producto inválido/ },
            { data: '[{"nombre":"A","cantidad":9007199254740991},{"nombre":"B","cantidad":1}]', code: 1, error: /Total fuera de rango/ },
            { data: '[{"nombre":"A","cantidad":2},]', code: 1, error: /Error:/ }
        ];
        for (const caso of casos) {
            fs.writeFileSync(archivo, caso.data);
            const resultado = spawnSync(process.execPath, ['cli.cjs'], { cwd: tmp, encoding: 'utf8', timeout: 10000 });
            assert.ifError(resultado.error);
            assert.equal(resultado.status, caso.code);
            assert.equal(fs.readFileSync(archivo, 'utf8'), caso.data);
            if (caso.code === 0) {
                assert.equal(resultado.stdout.trim().replace(/\r\n/g, '\n'), caso.out);
                assert.equal(resultado.stderr, '');
            } else {
                assert.equal(resultado.stdout, '');
                assert.match(resultado.stderr, caso.error);
            }
        }
    } finally {
        fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
    }
});

test('Catálogo c1/c2/c3/c4: servidor nativo, JSON y paridad de diez solicitudes del simulador', async () => {
    const original = fs.readFileSync(path.join(catalogo, 'productos.json'), 'utf8');
    const paquete = require(path.join(catalogo, 'package.json'));
    assert.equal(paquete.scripts.start, 'node servidor.cjs');
    assert.deepEqual(paquete.dependencies || {}, {});
    const servidor = crearServidor();
    servidor.listen(0, '127.0.0.1'); // Puerto efímero local.
    try {
        await once(servidor, 'listening');
        assert.equal(servidor.address().address, '127.0.0.1');
        const base = 'http://127.0.0.1:' + servidor.address().port;
        // Ejecuta el script original de la vista; Chrome valida además DOM, foco y reflujo.
        const html = fs.readFileSync(path.join(catalogo, 'index.html'), 'utf8');
        const script = html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
        const controles = Object.fromEntries(['apiCatalogMethod', 'apiCatalogRoute', 'apiCatalogStatus', 'apiCatalogOutput', 'apiCatalogSend'].map(id => [id, {}]));
        controles.apiCatalogSend.addEventListener = (event, callback) => {
            assert.equal(event, 'click');
            controles.apiCatalogSend.click = callback;
        };
        vm.runInNewContext(script, { document: { getElementById: id => controles[id] } });
        const rutas = ['/productos', '/productos/1', '/productos/2', '/productos/99', '/no-existe'];
        for (const method of ['GET', 'POST']) {
            for (const ruta of rutas) {
                const recurso = ruta === '/productos' ? productos : productos.find(p => ruta === '/productos/' + p.id);
                const estado = !recurso ? 404 : method === 'GET' ? 200 : 405;
                const datos = estado === 200 ? recurso : { error: estado === 404 ? 'Recurso no encontrado' : 'Método no permitido' };
                const response = await fetch(base + ruta, { method });
                assert.equal(response.status, estado, method + ' ' + ruta);
                assert.equal(response.headers.get('content-type'), 'application/json; charset=utf-8');
                assert.equal(response.headers.get('allow'), estado === 405 ? 'GET' : null);
                assert.deepEqual(await response.json(), datos);
                controles.apiCatalogMethod.value = method;
                controles.apiCatalogRoute.value = ruta;
                controles.apiCatalogSend.click();
                assert.equal(controles.apiCatalogStatus.textContent, 'Estado HTTP simulado: ' + estado);
                const [headers, json] = controles.apiCatalogOutput.textContent.split('\n\n');
                assert.equal(headers.split('\n')[0], 'HTTP ' + estado);
                assert.match(headers, /Content-Type: application\/json; charset=utf-8/);
                assert.equal(headers.includes('Allow: GET'), estado === 405);
                assert.deepEqual(JSON.parse(json), datos);
            }
        }
        const query = await fetch(base + '/productos/2?origen=prueba');
        assert.equal(query.status, 200);
        assert.deepEqual(await query.json(), productos[1]);
        for (const ruta of ['/productos/0', '/productos/01', '/productos/1abc', '/productos/999999999999999999999']) {
            const response = await fetch(base + ruta);
            assert.equal(response.status, 404);
            assert.deepEqual(await response.json(), { error: 'Recurso no encontrado' });
        }
        const final = await fetch(base + '/productos');
        assert.deepEqual(await final.json(), productos);
        assert.equal(fs.readFileSync(path.join(catalogo, 'productos.json'), 'utf8'), original);
    } finally {
        if (servidor.listening) await new Promise((resolve, reject) => servidor.close(error => error ? reject(error) : resolve()));
    }
});
