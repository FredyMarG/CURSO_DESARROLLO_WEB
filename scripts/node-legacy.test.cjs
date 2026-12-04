/**
 * Verifica la migración histórica de Node sin retirar contenido pedagógico.
 * La base inmutable contiene las presentaciones previas al traslado de sus rutas.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const ROOT = path.resolve(__dirname, '..');
const BASE = '609a631690f818c673513ae08b2484189994746b';
const NAMES = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
const level = n => n <= 8 ? 'Fundamentos' : n <= 14 ? 'Intermedio' : 'Avanzado';
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const original = p => execFileSync('git', ['show', BASE + ':' + p], {cwd: ROOT, encoding: 'utf8'});
const blocks = source => [...source.matchAll(/<(p|li|pre|h[1-6]|textarea)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m => m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()).filter(text => text.length > 30);
const scripts = source => [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1].trim()).filter(Boolean);
for (const [i, name] of NAMES.entries()) {
    test('Ruta histórica Node: ' + name, () => {
        const oldPath = 'NODE/' + name + '/index.html';
        const newPath = 'NODE/' + level(i + 1) + '/' + name + '/index.html';
        const old = original(oldPath);
        const canonical = read(newPath);
        const alias = read(oldPath);
        const href = alias.match(/data-legacy-destination href="([^"]+)"/)?.[1];
        assert.ok(href, 'Falta enlace accesible de compatibilidad');
        assert.equal(path.posix.normalize(path.posix.join(path.posix.dirname(oldPath), decodeURIComponent(href))), newPath);
        assert.match(alias, /RESOURCES%20COURSE\/js\/legacy-route\.js/);
        assert.doesNotMatch(alias, /plantilla\/|fonts\.googleapis/);
        assert.match(canonical, /data-course-progress-key=/);
        const available = new Set(blocks(canonical));
        for (const text of blocks(old)) assert.ok(available.has(text), 'Bloque educativo ausente: ' + text.slice(0, 100));
        for (const script of scripts(old)) assert.ok(scripts(canonical).includes(script), 'Simulador histórico no conservado íntegramente');
    });
}
