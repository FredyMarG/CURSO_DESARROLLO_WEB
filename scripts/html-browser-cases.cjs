/**
 * Propósito: Casos de prueba en Chrome real para el curso completo de HTML5 (`--html`).
 * Responsabilidades: Verificar responsive (320–1920 px), tema naranja (#f97316), lector de documentación
 *   offline, motor de diapositivas, ejercicios interactivos, evaluaciones y aislamiento de progreso frente a Git.
 * Dependencias: Ejecutado desde `scripts/browser-smoke.cjs --html`.
 */
'use strict';

module.exports = async function visitHtml({ go, page, browser, frame, check, waitFor }) {
    const widths = [320, 375, 390, 768, 1024, 1366, 1920];
    const checkWidths = async (label) => {
        for (const width of widths) {
            frame.style.width = width + 'px';
            await new Promise((r) => setTimeout(r, 40));
            const doc = page().documentElement;
            check(`${label} sin desbordamiento a ${width} px`, doc.scrollWidth <= doc.clientWidth + 1);
        }
        frame.style.width = '1366px';
        await new Promise((r) => setTimeout(r, 40));
    };

    // 1. Índice del curso HTML
    await go('HTML/index.html');
    const modLinks = [...page().querySelectorAll('.course-module-grid li > a')];
    check('HTML: índice muestra los 15 módulos', modLinks.length === 15);
    check('HTML: tema naranja (#f97316) activo',
        browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim().toLowerCase() === '#f97316');
    await checkWidths('HTML índice');

    // 2. Documentación offline (15 guías Markdown)
    await go('HTML/Documentacion/index.html');
    await waitFor('HTML docs: no cargó el listado de guías', () => page().querySelectorAll('#docList .doc-item').length === 15);
    check('HTML: 15 guías en el visor de documentación', page().querySelectorAll('#docList .doc-item').length === 15);
    await checkWidths('HTML documentación');

    // 3. Módulos representativos de los 3 niveles
    for (const [label, route] of [
        ['HTML M01 Fundamentos', 'HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html'],
        ['HTML M06 Intermedio', 'HTML/Intermedio/06-imagenes-y-figuras/index.html'],
        ['HTML M15 Avanzado', 'HTML/Avanzado/15-validacion-y-publicacion-web/index.html'],
    ]) {
        await go(route);
        check(`${label}: carga con tema html y slides.js`,
            page().body.dataset.tech === 'html' && Boolean(page().getElementById('btnNext')));
        await checkWidths(label);
    }

    // 4. Ejercicio interactivo (verifica editor + iframe sandbox + feedback)
    await go('HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html');
    const editor = page().querySelector('[data-html-editor]');
    const runBtn = page().querySelector('[data-html-run]');
    const fb = page().querySelector('[data-html-feedback]');
    editor.value = '<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Ok</title></head><body><h1>Hola</h1><p>Prueba</p></body></html>';
    runBtn.click();
    check('HTML Ejercicio 01: validador interactivo aprueba solución válida',
        /Correcto/i.test(fb.textContent) && Boolean(browser().localStorage.getItem('html_practice_done')));
    await checkWidths('HTML Ejercicio 01');

    // 5. Evaluación de nivel
    await go('HTML/Evaluaciones/fundamentos.html');
    page().querySelector('input[name="q1"][value="b"]').checked = true;
    page().querySelector('input[name="q2"][value="c"]').checked = true;
    page().querySelector('input[name="q3"][value="a"]').checked = true;
    page().querySelector('[data-question="4"] textarea').value = '<main><article><h2>Demo</h2></article></main>';
    page().querySelector('[data-question="5"] input').value = '../index.html';
    page().querySelector('[data-html-quiz] button[type="submit"]').click();
    check('HTML Evaluación Fundamentos: califica 5/5 (100%) y guarda en html_assessments',
        /5\/5 \(100%\)/.test(page().querySelector('[data-html-quiz-summary]').textContent) &&
        Boolean(browser().localStorage.getItem('html_assessments')));
    await checkWidths('HTML Evaluación Fundamentos');

    // 6. Proyecto Integrador Final
    await go('HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/index.html');
    await checkWidths('HTML Proyecto Integrador Final');
};
