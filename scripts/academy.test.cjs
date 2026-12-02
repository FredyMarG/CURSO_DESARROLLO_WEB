/**
 * Verifica los contratos de la infraestructura activa que utiliza el navegador.
 * Usa Node.js nativo para revisar enlaces, ámbitos visuales y configuración local.
 */
'use strict';

const assert = require('node:assert/strict'); // Falla si alguna vista vuelve a depender de una hoja retirada.
const fs = require('node:fs'); // Lee los recursos publicados en su ubicación real.
const path = require('node:path'); // Resuelve rutas desde cada HTML en Windows y Linux.
const test = require('node:test'); // Integra las comprobaciones con la suite de Node.js.
const root = path.resolve(__dirname, '..'); // La prueba puede ejecutarse desde cualquier directorio.
const sheet = path.join(root, 'RESOURCES COURSE', 'css', 'academy.css'); // Identifica la hoja de infraestructura.
const read = file => fs.readFileSync(file, 'utf8'); // El repositorio guarda código y HTML en UTF-8.

test('las vistas que usan estilos enlazan una sola vez academy.css y declaran un ámbito válido', () => {
    const css = read(sheet); // Comprueba el CSS servido al navegador.
    assert.doesNotMatch(css, /^\s*@import\b/m); // Una sola petición entrega todos los estilos generales.
    assert.equal(fs.existsSync(path.join(root, 'RESOURCES COURSE/assets/fonts/OFL-Outfit.txt')), true);
    const views = [
        ['index.html'], // Incluye la entrada del portal.
        ...['GIT y GITHUB', 'RESOURCES COURSE/plantilla'].map(directory =>
            fs.readdirSync(path.join(root, directory), { recursive: true })
                .filter(file => file.endsWith('.html')).map(file => path.join(directory, file))),
    ].flat(); // Recorre los consumidores canónicos y las plantillas.
    for (const file of views) {
        const html = read(path.join(root, file)); // Examina el enlace declarado por la vista.
        const rootTag = html.match(/<html\b[^>]*>/i)?.[0] || ''; // El atributo visual pertenece a la raíz.
        const links = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/gi)];
        if (!links.length) continue; // Las redirecciones sin estilo pueden cargar sin peticiones de CSS.
        const scope = rootTag.match(/data-academy-view="([\w-]+)"/)?.[1];
        assert.ok(scope && css.includes(`[data-academy-view~="${scope}"]`), `Ámbito sin reglas en ${file}`);
        assert.equal(links.length, 1, `Más de una hoja de estilos en ${file}`);
        const href = decodeURIComponent(links[0][1]); // Normaliza enlaces con espacios codificados.
        assert.equal(path.resolve(root, path.dirname(file), href), sheet, `Hoja ajena a la academia en ${file}`);
    }
});

test('los temas locales conservan su acento cromático', () => {
    const css = read(sheet); // Contrasta los valores de diseño aprobados con las reglas consolidadas.
    for (const [tech, color] of Object.entries({ git: '#f05032', html: '#f97316', css: '#38bdf8', js: '#facc15', node: '#10b981' })) {
        assert.match(css, new RegExp(`data-tech="${tech}"[^{}]*\\{[^{}]*--tech-accent:\\s*${color}`, 'i'));
    }
});
