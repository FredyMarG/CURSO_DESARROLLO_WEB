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
        "HTML/index.html",
        "HTML/Ejercicios/index.html",
        "HTML/Laboratorios/index.html",
        "HTML/Evaluaciones/index.html",
        "HTML/Evaluaciones/fundamentos.html",
        "HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html",
        "HTML/Ejercicios/Fundamentos/01-introduccion-web/index.html",
        "HTML/Ejercicios/Fundamentos/02-url-http-y-devtools/index.html",
        "HTML/PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/index.html",
        "CSS/index.html",
        "CSS/Documentacion/index.html",
        "CSS/Ejercicios/index.html",
        "CSS/Laboratorios/index.html",
        "CSS/PROYECTOS/index.html",
        "CSS/Evaluaciones/index.html",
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

    const courseIndex = read("HTML/index.html");
    assert.match(courseIndex, /01\. Introducción al desarrollo web/);
    assert.match(courseIndex, /15\. Validación y publicación HTML/);
    // M02–M15 deben figurar como En construcción, nunca declarados completos antes de tiempo.
    assert.equal((courseIndex.match(/En construcción/g) || []).length, 14);

    const cssIndex = read("CSS/index.html");
    assert.match(cssIndex, /01\. Introducción a CSS/);
    assert.match(cssIndex, /24\. Publicación web/);
    assert.equal((cssIndex.match(/En construcción/g) || []).length, 24);
});

test("Etapa B: docs-data.js incluye el apunte oficial M01 y las referencias verificadas", () => {
    const md = read("HTML/Documentacion/apuntes/01-introduccion-al-desarrollo-web.md");
    assert.match(md, /2026-12-01/);
    assert.match(md, /developer\.mozilla\.org/);
    assert.match(md, /web\.dev/);
    assert.match(md, /html\.spec\.whatwg\.org/);

    const docsData = read("HTML/Documentacion/docs-data.js");
    assert.match(docsData, /01-introduccion-al-desarrollo-web\.md/);
    const cssDocsData = read("CSS/Documentacion/docs-data.js");
    assert.match(cssDocsData, /CSS\.md/);
});

test("Etapa B: M01 cubre sus 14 diapositivas, 6 laboratorios, 2 ejercicios, evaluación y rúbrica acumulativa", () => {
    const m01 = read("HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html");
    assert.equal((m01.match(/data-slide="/g) || []).length, 14);

    const labs = read("HTML/Laboratorios/index.html");
    assert.match(labs, /1\. Flujo cliente-servidor/);
    assert.match(labs, /6\. Archivo local vs Servidor HTTP/);

    const evalHtml = read("HTML/Evaluaciones/fundamentos.html");
    assert.equal((evalHtml.match(/<fieldset\b/g) || []).length, 6);
    assert.match(evalHtml, /data-hc-solution/);

    const rubric = JSON.parse(read("HTML/PROYECTOS/Fundamentos/01-portafolio-entorno-inicial/rubrica.json"));
    assert.equal(rubric.modulo, "M01");
    assert.equal(rubric.criterios.length, 4);
});

test("Centralización: recursos compartidos autónomos, sin adaptadores obsoletos y módulo ficticio reutilizable", () => {
    assert.equal(fs.existsSync(path.join(root, "HTML y CSS")), false);
    assert.equal(fs.existsSync(path.join(root, "HTML/Recursos")), false);
    assert.equal(fs.existsSync(path.join(root, "CSS/Recursos")), false);
    assert.equal(fs.existsSync(path.join(root, "GIT y GITHUB/Recursos/Fuentes")), false);
    assert.equal(fs.existsSync(path.join(root, "RESOURCES COURSE/assets/fonts/outfit-latin.woff2")), true);
    assert.equal(fs.existsSync(path.join(root, "RESOURCES COURSE/assets/fonts/OFL-Outfit.txt")), true);

    const sharedFiles = [
        "RESOURCES COURSE/plantilla/academy-card-labels.css",
        "RESOURCES COURSE/plantilla/academy-portal.css",
        "RESOURCES COURSE/plantilla/academy-practice.css",
        "RESOURCES COURSE/plantilla/course-labels.css",
        "RESOURCES COURSE/plantilla/tech-themes.css",
        "RESOURCES COURSE/portal/style.css",
        "RESOURCES COURSE/academy/course-hud.js",
        "RESOURCES COURSE/academy/course-resume.js",
    ];
    for (const rel of sharedFiles) {
        const content = read(rel);
        assert.equal(/GIT y GITHUB\/|HTML y CSS\//.test(content), false, `${rel} no debe depender de rutas particulares de un curso`);
    }

    // Prueba real de reutilización creando un módulo ficticio con otra tecnología sin CSS propio.
    const tmpDir = path.join(root, "__tmp_reuse_check__");
    try {
        fs.mkdirSync(tmpDir, { recursive: true });
        const dummyHtml = [
            "<!doctype html><html lang=\"es\"><head><meta charset=\"utf-8\">",
            "<link rel=\"stylesheet\" href=\"../RESOURCES%20COURSE/plantilla/tech-themes.css\">",
            "<link rel=\"stylesheet\" href=\"../RESOURCES%20COURSE/plantilla/academy-card-labels.css\">",
            "<link rel=\"stylesheet\" href=\"../RESOURCES%20COURSE/plantilla/academy-portal.css\">",
            "<script src=\"../RESOURCES%20COURSE/academy/course-resume.js\" defer></script></head>",
            "<body class=\"course-page\" data-tech=\"js\" data-course-module=\"01. Prueba JS\">",
            "<main class=\"academy-portal-main\"><section class=\"course-surface\"><h1 class=\"hc-card-title\">Prueba</h1></section></main></body></html>",
        ].join("");
        fs.writeFileSync(path.join(tmpDir, "index.html"), dummyHtml);
        const refs = [...dummyHtml.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => decodeURIComponent(m[1]));
        for (const ref of refs) {
            assert.equal(fs.existsSync(path.resolve(tmpDir, ref)), true, `Falta recurso compartido para módulo ficticio: ${ref}`);
        }
    } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    }
});
