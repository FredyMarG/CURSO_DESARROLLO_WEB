/**
 * Propósito: Suite de pruebas automatizadas para el curso completo de HTML5.
 * Responsabilidades:
 *   1. Verificar la existencia y estructura de los 15 módulos, 15 guías, 15 ejercicios, 15 laboratorios, 4 proyectos y 3 evaluaciones.
 *   2. Comprobar que todas las vistas HTML declaran lang="es", viewport, data-tech="html", <main> y cero dependencias CDN externas.
 *   3. Verificar que cada módulo HTML enlaza su apunte canónico en docs-data.js y en Markdown físico.
 * Dependencias: Módulos nativos `node:test`, `node:assert/strict`, `node:fs`, `node:path` y `node:vm`.
 */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const HTML_DIR = path.join(ROOT, 'HTML');
const read = (filePath) => fs.readFileSync(filePath, 'utf8');

test('HTML: estructura completa de 15 módulos, 15 guías, 15 ejercicios, 15 labs, 4 proyectos y 3 evaluaciones', () => {
    const context = vm.createContext({ window: {} });
    vm.runInContext(read(path.join(ROOT, 'RESOURCES COURSE', 'config', 'courses.js')), context);
    vm.runInContext(read(path.join(HTML_DIR, 'Documentacion', 'docs-data.js')), context);

    const htmlResources = context.window.ACADEMY_PORTAL_REGISTRY.resources.filter((r) => r.courseId === 'html');
    const modules = htmlResources.filter((r) => r.kind === 'module');
    assert.equal(modules.length, 15, 'Deben existir exactamente 15 módulos registrados para HTML');

    for (const mod of modules) {
        assert.ok(fs.existsSync(path.join(ROOT, mod.href)), `Falta módulo físico: ${mod.href}`);
        assert.ok(mod.docFile && context.window.DOCS_CONTENT[mod.docFile], `Falta guía offline en docs-data.js: ${mod.docFile}`);
        const guidePath = path.join(HTML_DIR, 'Documentacion', 'apuntes', mod.docFile);
        assert.ok(fs.existsSync(guidePath), `Falta archivo .md: ${mod.docFile}`);
        // Git puede aplicar finales de línea distintos en Windows. Compara el texto de cada guía.
        assert.equal(context.window.DOCS_CONTENT[mod.docFile].replaceAll('\r\n', '\n'),
            read(guidePath).replaceAll('\r\n', '\n'), `La guía offline está desactualizada: ${mod.docFile}`);
    }

    const exercises = fs.readdirSync(path.join(HTML_DIR, 'Ejercicios'), { recursive: true })
        .filter((f) => f.endsWith('index.html') && f !== 'index.html');
    assert.equal(exercises.length, 15, 'Deben existir 15 ejercicios');

    const labs = fs.readdirSync(path.join(HTML_DIR, 'Laboratorios'), { recursive: true })
        .filter((f) => f.endsWith('index.html') && f !== 'index.html');
    assert.equal(labs.length, 15, 'Deben existir 15 laboratorios');

    const projects = fs.readdirSync(path.join(HTML_DIR, 'Proyectos'), { recursive: true })
        // Una ficha de proyecto está directamente bajo el nivel y el directorio del proyecto.
        .filter((f) => f.endsWith('index.html') && f.split(path.sep).length === 3);
    assert.equal(projects.length, 4, 'Deben existir 4 proyectos (3 de nivel + 1 integrador final)');

    for (const proj of projects) {
        const projDir = path.join(HTML_DIR, 'Proyectos', path.dirname(proj));
        assert.ok(fs.existsSync(path.join(projDir, 'documentacion', '01-guia-construccion.md')), `Falta guía en ${projDir}`);
        assert.ok(fs.existsSync(path.join(projDir, 'rubrica.json')), `Falta rubrica.json en ${projDir}`);
    }

    for (const evalFile of ['index.html', 'fundamentos.html', 'intermedio.html', 'avanzado.html']) {
        assert.ok(fs.existsSync(path.join(HTML_DIR, 'Evaluaciones', evalFile)), `Falta evaluación: ${evalFile}`);
    }

    // El proyecto integrador incluye documentos que pueden abrirse directamente en el navegador.
    const solution = path.join(HTML_DIR, 'Proyectos', 'Avanzado', '04-proyecto-integrador-final-html', 'solucion');
    for (const page of ['index.html', 'catalogo.html', 'multimedia.html', 'inscripcion.html']) {
        assert.ok(fs.existsSync(path.join(solution, page)), `Falta la página de referencia ${page}`);
    }
});

test('HTML: las vistas usan lang, viewport y main, y los ejemplos autónomos prescinden de CSS y JavaScript', () => {
    const htmlFiles = fs.readdirSync(HTML_DIR, { recursive: true }).filter((f) => f.endsWith('.html'));
    assert.ok(htmlFiles.length >= 55);

    for (const rel of htmlFiles) {
        const content = read(path.join(HTML_DIR, rel));
        assert.match(content, /<html[^>]*lang="es"/i, `Falta lang="es" en ${rel}`);
        assert.match(content, /<meta[^>]*name="viewport"/i, `Falta viewport en ${rel}`);
        assert.match(content, /<main\b/i, `Falta <main> en ${rel}`);
        if (rel.split(path.sep).includes('solucion')) {
            // JSON-LD se procesa como datos de metadatos y no ejecuta JavaScript.
            const markup = content.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (_, data) => {
                JSON.parse(data);
                return '';
            });
            assert.doesNotMatch(markup, /<script\b|<style\b|rel="stylesheet"|\bstyle=/i, `Dependencia CSS o JS en ${rel}`);
        } else {
            assert.match(content, /<body[^>]*data-tech="html"/i, `Falta data-tech="html" en ${rel}`);
        }
        assert.doesNotMatch(content, /https?:\/\/(?:fonts\.googleapis|cdn\.|unpkg\.com|cdnjs\.)/i, `Dependencia CDN detectada en ${rel}`);
    }
});
