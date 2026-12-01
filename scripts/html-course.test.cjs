/**
 * ==========================================================================
 * PRUEBAS ESPECÍFICAS DEL CURSO HTML Y CSS (scripts/html-course.test.cjs)
 * --------------------------------------------------------------------------
 * Propósito:
 *   Verifica la infraestructura común (Etapa A) y el Módulo 01 modelo
 *   (Etapa B) sin depender de herramientas externas: ausencia de CDN y
 *   style= en los nuevos archivos, paridad de docs-data.js, identidad
 *   naranja HTML / azul CSS, rúbrica M01 y enlaces entre índices y M01.
 * ==========================================================================
 */

"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

test("Etapa A: índices homologados y nuevos archivos M01 no usan CDN ni estilos inline", () => {
    const newAndUpdatedHtml = [
        "HTML y CSS/index.html",
        "HTML y CSS/Ejercicios/index.html",
        "HTML y CSS/Laboratorios/index.html",
        "HTML y CSS/Evaluaciones/index.html",
        "HTML y CSS/Evaluaciones/fundamentos.html",
        "HTML y CSS/Fundamentos/01-introduccion-al-desarrollo-web/index.html",
        "HTML y CSS/Ejercicios/Fundamentos/01-introduccion-web/index.html",
        "HTML y CSS/Ejercicios/Fundamentos/02-url-http-y-devtools/index.html",
        "HTML y CSS/PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html",
    ];
    for (const rel of newAndUpdatedHtml) {
        const html = read(rel);
        assert.equal(/https?:\/\/(fonts\.googleapis|fonts\.gstatic|cdn-icons-png\.flaticon|picsum\.photos)/i.test(html), false, `${rel} contiene CDN externo`);
        assert.equal(/\sstyle="/i.test(html), false, `${rel} contiene style= en línea`);
        assert.equal(/<main\b/i.test(html), true, `${rel} debe incluir landmark <main>`);
        assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${rel} debe tener exactamente un <h1>`);
    }
});

test("Etapa A: HTML usa identidad naranja y CSS azul en tech-themes.css y en el índice de 18 módulos", () => {
    const themes = read("RESOURCES COURSE/plantilla/tech-themes.css");
    assert.match(themes, /\[data-tech="html"\][\s\S]*--tech-accent:\s*#f97316/);
    assert.match(themes, /\[data-tech="css"\][\s\S]*--tech-accent:\s*#38bdf8/);

    const courseIndex = read("HTML y CSS/index.html");
    assert.match(courseIndex, /01\. Introducción al desarrollo web/);
    assert.match(courseIndex, /18\. Calidad y publicación/);
    // M02–M18 deben figurar como En construcción, nunca declarados completos antes de tiempo.
    assert.equal((courseIndex.match(/En construcción/g) || []).length, 17);
});

test("Etapa B: docs-data.js incluye el apunte oficial M01 y las referencias verificadas", () => {
    const md = read("HTML y CSS/Documentacion/apuntes/01-introduccion-al-desarrollo-web.md");
    assert.match(md, /2026-12-01/);
    assert.match(md, /developer\.mozilla\.org/);
    assert.match(md, /web\.dev/);
    assert.match(md, /html\.spec\.whatwg\.org/);

    const docsData = read("HTML y CSS/Documentacion/docs-data.js");
    assert.match(docsData, /01-introduccion-al-desarrollo-web\.md/);
});

test("Etapa B: M01 cubre sus 14 diapositivas, 6 laboratorios, 2 ejercicios, evaluación y rúbrica acumulativa", () => {
    const m01 = read("HTML y CSS/Fundamentos/01-introduccion-al-desarrollo-web/index.html");
    assert.equal((m01.match(/data-slide="/g) || []).length, 14);

    const labs = read("HTML y CSS/Laboratorios/index.html");
    assert.match(labs, /1\. Flujo cliente-servidor/);
    assert.match(labs, /6\. Archivo local vs Servidor HTTP/);

    const evalHtml = read("HTML y CSS/Evaluaciones/fundamentos.html");
    assert.equal((evalHtml.match(/<fieldset\b/g) || []).length, 6);
    assert.match(evalHtml, /data-hc-solution/);

    const rubric = JSON.parse(read("HTML y CSS/PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/rubrica.json"));
    assert.equal(rubric.modulo, "M01");
    assert.equal(rubric.criterios.length, 4);
});
