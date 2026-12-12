/**
 * Propósito: Casos de prueba en Chrome real para el curso completo de HTML5 (`--html`).
 * Responsabilidades: Verificar responsive (320–1920 px), tema naranja (#f97316), lector de documentación
 *   offline, motor de diapositivas, ejercicios interactivos, evaluaciones y aislamiento de progreso frente a Git.
 * Dependencias: Ejecutado desde `scripts/browser-smoke.cjs --html`.
 */
'use strict';

module.exports = async function visitHtml({ go, page, browser, frame, check, waitFor }) {
    const widths = [320, 375, 390, 768, 1024, 1366, 1920];
    const checkWidths = async (label, checkContent) => {
        for (const width of widths) {
            frame.style.width = width + 'px';
            await new Promise((r) => setTimeout(r, 40));
            const doc = page().documentElement;
            check(`${label} sin desbordamiento a ${width} px`, doc.scrollWidth <= doc.clientWidth + 1);
            if (checkContent) checkContent(width, doc); // Mide contenido que cambia sin recargar el módulo.
        }
        frame.style.width = '1366px';
        await new Promise((r) => setTimeout(r, 40));
    };

    // 1. Índice del curso HTML
    await go('HTML/index.html');
    const modLinks = [...page().querySelectorAll('.course-module-grid li > a')];
    // Conserva los destinos del índice antes de navegar por cada presentación.
    const moduleRoutes = modLinks.map((link) => 'HTML/' + link.getAttribute('href'));
    check('HTML: índice muestra los 15 módulos', modLinks.length === 15);
    // Distingue la publicación del curso del avance de lectura guardado en este navegador.
    const readingStatus = page().getElementById('html-reading-status');
    check('HTML: explica los estados de lectura personal', Boolean(readingStatus?.textContent.includes('avance personal de lectura') && readingStatus.textContent.includes('no el estado de desarrollo') && modLinks.every(link => link.querySelector('[data-course-progress]'))));
    check('HTML: tema naranja (#f97316) activo',
        browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim().toLowerCase() === '#f97316');
    await checkWidths('HTML índice');

    // 2. Documentación offline (15 guías Markdown)
    await go('HTML/Documentacion/index.html');
    await waitFor('HTML docs: no cargó el listado de guías', () => page().querySelectorAll('#docList .doc-item').length === 15);
    check('HTML: 15 guías en el visor de documentación', page().querySelectorAll('#docList .doc-item').length === 15);
    await checkWidths('HTML documentación');

    // 3. Recorre las 15 presentaciones publicadas desde el índice.
    for (const route of moduleRoutes) {
        await go(route);
        const label = page().title;
        check(`${label}: carga con tema html y slides.js`,
            page().body.dataset.tech === 'html' && Boolean(page().getElementById('btnNext')));
        // Comprueba el color aplicado a un control visible, además del token del tema.
        check(`${label}: barra de progreso naranja`,
            browser().getComputedStyle(page().getElementById('progressBar')).backgroundImage.includes('rgb(249, 115, 22)'));
        // El marcado original incluye portada, laboratorio y autoevaluación.
        const slides = [...page().querySelectorAll('.slide[data-slide]')];
        const expected = route.includes('/01-introduccion-al-desarrollo-web/') ? 10 : 9;
        check(`${label}: cantidad de secciones en el marcado`, slides.length === expected);
        check(`${label}: numeración consecutiva`, slides.every((slide, index) => Number(slide.dataset.slide) === index + 1));
        // Recorre el carrusel que muestra la plantilla después de montar el módulo.
        const theory = page().getElementById('jrSlidesBody');
        const panes = [...theory.querySelectorAll('.jr-doc-slide')];
        const theoryCount = expected - 3; // La portada, el laboratorio y el quiz se montan fuera del carrusel.
        check(`${label}: cantidad de diapositivas visibles en el carrusel`, panes.length === theoryCount);
        const theoryPrevious = page().getElementById('jrPrevBtn');
        const theoryNext = page().getElementById('jrNextBtn');
        const theoryIndicator = page().getElementById('jrSlideInd');
        const checkTheoryPosition = index => {
            const visible = panes.filter(pane => pane.getClientRects().length > 0);
            check(`${label}: carrusel en posición ${index + 1}`,
                visible.length === 1 && visible[0] === panes[index] && panes[index].classList.contains('active') &&
                theoryIndicator.textContent.trim() === `Diapositiva ${index + 1} / ${theoryCount}` &&
                theoryPrevious.disabled === (index === 0) && theoryNext.disabled === (index === theoryCount - 1));
        };
        checkTheoryPosition(0); // Confirma la primera lámina visible y su contador.
        for (let index = 1; index < theoryCount; index++) {
            theoryNext.click(); // Usa el botón visible para avanzar.
            checkTheoryPosition(index);
        }
        for (let index = theoryCount - 2; index >= 0; index--) {
            theoryPrevious.click(); // Usa el botón visible para regresar a la portada teórica.
            checkTheoryPosition(index);
        }
        // Comprueba también el motor original y sus controles de respaldo.
        const previous = page().getElementById('btnPrev');
        const next = page().getElementById('btnNext');
        const indicator = page().getElementById('slideIndicator');
        const progress = page().getElementById('progressBar');
        const checkPosition = (index, action) => {
            const active = page().querySelectorAll('.slide.active');
            check(`${label}: ${action} en diapositiva ${index + 1}`,
                active.length === 1 && active[0] === slides[index] &&
                indicator.textContent.trim() === `${index + 1} / ${expected}` &&
                Math.abs(parseFloat(progress.style.width) - (index + 1) / expected * 100) < 0.01 &&
                previous.disabled === (index === 0) && next.disabled === (index === expected - 1));
        };
        // La primera posición y los límites también deben estar sincronizados al cargar.
        checkPosition(0, 'inicio');
        for (let index = 1; index < slides.length; index++) {
            next.click(); // Verifica el botón en todas las transiciones hacia delante.
            checkPosition(index, 'avance');
        }
        next.click(); // Un botón deshabilitado mantiene la última posición.
        checkPosition(expected - 1, 'límite final');
        for (let index = slides.length - 2; index >= 0; index--) {
            previous.click(); // Verifica el botón en todas las transiciones hacia atrás.
            checkPosition(index, 'retroceso');
        }
        previous.click(); // Un botón deshabilitado mantiene la primera posición.
        checkPosition(0, 'límite inicial');
        // Envía eventos del documento de la presentación para probar los atajos del motor.
        const pressArrow = key => page().dispatchEvent(new (browser().KeyboardEvent)('keydown', { key }));
        for (let index = 1; index < expected; index++) {
            pressArrow('ArrowRight');
            checkPosition(index, 'flecha derecha');
        }
        for (let index = expected - 2; index >= 0; index--) {
            pressArrow('ArrowLeft');
            checkPosition(index, 'flecha izquierda');
        }
        // El índice debe enlazar a cada lámina, incluida la del cuestionario.
        const overview = page().getElementById('overviewModal');
        const overviewItems = [...overview.querySelectorAll('.overview-item')];
        check(`${label}: índice de diapositivas completo`, overviewItems.length === expected);
        for (const [index, item] of overviewItems.entries()) {
            page().getElementById('btnOverview').click();
            check(`${label}: índice abierto para diapositiva ${index + 1}`, overview.classList.contains('open'));
            item.click();
            checkPosition(index, 'salto desde el índice');
            check(`${label}: índice cerrado tras el salto ${index + 1}`, !overview.classList.contains('open'));
        }
        // La plantilla monta el cuestionario como tarjeta independiente de ancho completo.
        const quiz = page().querySelector('.jr-main-grid .quiz-box');
        check(`${label}: autoevaluación visible en la plantilla`, Boolean(quiz?.getClientRects().length));
        const questions = [...quiz.querySelectorAll('.quiz-question')];
        const incorrect = [...questions[0].querySelectorAll('.quiz-option')]
            .find(option => option.dataset.opt !== questions[0].dataset.answer);
        incorrect.click();
        check(`${label}: autoevaluación explica el error`,
            incorrect.classList.contains('is-wrong') && questions[0].querySelector('.quiz-feedback').classList.contains('err'));
        const resetQuiz = quiz.querySelector('.quiz-reset-btn');
        resetQuiz.click(); // Restablece las opciones para el intento completo.
        for (const question of questions) {
            const correct = [...question.querySelectorAll('.quiz-option')]
                .find(option => option.dataset.opt === question.dataset.answer);
            correct.click();
            check(`${label}: autoevaluación acepta la respuesta correcta`,
                correct.classList.contains('is-correct') && question.querySelector('.quiz-feedback').classList.contains('ok'));
        }
        check(`${label}: puntaje de la autoevaluación`,
            quiz.querySelector('.quiz-score').textContent.includes(`${questions.length} / ${questions.length}`));
        resetQuiz.click();
        check(`${label}: reinicio de la autoevaluación`, [...quiz.querySelectorAll('.quiz-option')].every(option => !option.disabled));
        overviewItems[0].click(); // Recupera la lámina inicial antes de medir el diseño.
        // La plantilla conserva esta lista, la solución nativa y los enlaces de cada práctica.
        const steps = page().querySelector('.glass-card:has(> .lab-panel) > h3 + ol:has(+ details)');
        check(`${label}: bloque de ejercicios de aplicación montado`, Boolean(steps));
        const solution = steps.nextElementSibling;
        const destinations = steps.parentElement.querySelector('h3 + ol + details ~ p:has(> :is(.nav-btn, .academy-pill-btn))');
        check(`${label}: solución y destinos de la práctica`, Boolean(solution.querySelector('summary') && destinations));
        solution.querySelector('summary').click(); // Mide el reflujo con la explicación visible.
        await checkWidths(label, (width, doc) => {
            const buttonsStyle = browser().getComputedStyle(destinations);
            const listStyle = browser().getComputedStyle(steps);
            const rowBounds = destinations.getBoundingClientRect();
            // Cada botón debe dejar sitio a su contorno incluso si empieza una fila nueva.
            const completeBorders = [...destinations.children].every(button => {
                const bounds = button.getBoundingClientRect();
                const style = browser().getComputedStyle(button);
                return parseFloat(style.borderInlineStartWidth) > 0 &&
                    bounds.left >= rowBounds.left + 5 && bounds.right <= rowBounds.right - 5 &&
                    bounds.top >= rowBounds.top + 5 && bounds.bottom <= rowBounds.bottom - 5;
            });
            check(`${label}: espaciado de ejercicios de aplicación a ${width} px`,
                solution.open && listStyle.listStyleType === 'decimal' && parseFloat(listStyle.marginBlockEnd) > 0 &&
                buttonsStyle.display === 'flex' && buttonsStyle.flexWrap === 'wrap' && parseFloat(buttonsStyle.gap) > 0 &&
                completeBorders && destinations.scrollWidth <= destinations.clientWidth + 1);
            // Cambia de diapositiva desde los controles reales antes de medir el reflujo.
            overviewItems[0].click();
            for (let index = 0; index < expected; index++) {
                check(`${label}: diapositiva ${index + 1} sin desbordamiento a ${width} px`,
                    doc.scrollWidth <= doc.clientWidth + 1);
                next.click();
            }
        });
        solution.querySelector('summary').click(); // Devuelve el desplegable a su estado inicial.
    }

    // Comprueba el contrato funcional de las 28 prácticas en Chrome, usando el catálogo real.
    const registry = browser().ACADEMY_PORTAL_REGISTRY;
    for (const courseId of ['git', 'html']) {
        const modules = registry.resources.filter(item => item.courseId === courseId && item.kind === 'module');
        for (const module of modules) {
            await go(module.href);
            const selector = '[data-git-lesson], [data-academy-guided-lesson]';
            const host = () => page().querySelector(selector);
            await waitFor('Práctica no montada: ' + module.href, () => host()?.querySelector('.git-lesson-reset'));
            const number = Number(host().dataset.academyGuidedLesson || host().dataset.gitLesson);
            const scenario = registry.guidedLessons[courseId][number - 1];
            const label = courseId + ' práctica ' + number;
            const read = cls => host().querySelector(cls).textContent;
            const options = () => [...host().querySelectorAll('.git-lesson-actions button')];
            const choose = text => options().find(button => button.textContent === text).click();
            const reset = () => host().querySelector('.git-lesson-reset').click();
            const progress = n => read('.git-lesson-progress') === n + ' de ' + scenario.steps.length + ' pasos completados';
            reset();
            check(label + ': estado inicial', progress(0) && read('.git-lesson-state') === 'Estado: ' + scenario.initial);
            for (const [index, step] of scenario.steps.entries()) {
                for (const [wrong, explanation] of scenario.distractors) {
                    if (wrong === step[1]) continue;
                    choose(wrong);
                    check(label + ': distractor paso ' + (index + 1) + ' / ' + wrong,
                        progress(index) && read('.git-lesson-feedback') === explanation);
                }
                choose(step[1]);
                check(label + ': decisión correcta ' + (index + 1),
                    progress(index + 1) && read('.git-lesson-feedback') === step[3] &&
                    read('.git-lesson-state') === 'Estado: ' + step[2]);
                if (index === 0) {
                    await go(module.href);
                    await waitFor(label + ': recarga', () => host()?.querySelector('.git-lesson-reset'));
                    check(label + ': persistencia parcial', progress(1));
                }
            }
            check(label + ': finalización', options().every(button => button.disabled) &&
                read('.git-lesson-goal') === 'Práctica guiada completada.');
            await go(module.href);
            await waitFor(label + ': recarga final', () => host()?.querySelector('.git-lesson-reset'));
            check(label + ': persistencia final', progress(scenario.steps.length) && options().every(button => button.disabled));
            reset();
            check(label + ': reinicio', progress(0) && options().every(button => !button.disabled) &&
                read('.git-lesson-feedback') === 'Estado inicial restaurado.');
            const style = browser().getComputedStyle(host());
            const button = options()[0];
            const buttonStyle = browser().getComputedStyle(button);
            check(label + ': estilos globales y tema', style.display === 'grid' &&
                style.getPropertyValue('--academy-accent').trim() === style.getPropertyValue('--tech-accent').trim() &&
                parseFloat(buttonStyle.borderRadius) > 0 && parseFloat(buttonStyle.minHeight) >= 44);
            button.focus();
            check(label + ': foco y región de estado', page().activeElement === button &&
                host().querySelector('.git-lesson-feedback').getAttribute('role') === 'status' &&
                options().every(option => option.textContent.trim() && option.type === 'button'));
            await checkWidths(label);
            await go(module.href);
            await waitFor(label + ': recarga del reinicio', () => host()?.querySelector('.git-lesson-reset'));
            check(label + ': reinicio persistido', progress(0));
        }
    }

    // 4. Ejercicio interactivo (verifica editor + iframe sandbox + feedback)
    await go('HTML/Ejercicios/Fundamentos/01-primera-pagina-y-devtools/index.html');
    const editor = page().querySelector('[data-html-editor]');
    const runBtn = page().querySelector('[data-html-run]');
    const fb = page().querySelector('[data-html-feedback]');
    // Los comentarios, el texto escapado y los elementos vacíos no acreditan la práctica.
    const initialPractice = browser().localStorage.getItem('html_practice_done');
    for (const invalidContent of ['<!-- <h1>Hola</h1> -->', '&lt;h1&gt;Hola&lt;/h1&gt;', '<h1> </h1>']) {
        editor.value = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Ok</title></head><body>${invalidContent}<p>Prueba</p></body></html>`;
        runBtn.click();
        check(`HTML Ejercicio 01: rechaza ${invalidContent}`,
            /Faltan requisitos/.test(fb.textContent) && browser().localStorage.getItem('html_practice_done') === initialPractice);
    }
    editor.value = "<!DOCTYPE HTML><HTML LANG = 'ES'><head><meta CHARSET = 'utf-8'><title>Ok</title></head><body><H1>Hola</H1><p>Prueba</p></body></html>";
    runBtn.click();
    check('HTML Ejercicio 01: validador interactivo aprueba solución válida',
        /Correcto/i.test(fb.textContent) && Boolean(browser().localStorage.getItem('html_practice_done')));
    // Restaurar el borrador limpia la vista previa y conserva el progreso.
    const savedPractice = browser().localStorage.getItem('html_practice_done');
    page().querySelector('[data-html-reset]').click();
    const preview = page().querySelector('[data-html-frame]');
    check('HTML Ejercicio 01: restaura código y foco con vista previa aislada',
        editor.value === editor.defaultValue && page().activeElement === editor &&
        preview.hasAttribute('sandbox') && !preview.srcdoc &&
        browser().localStorage.getItem('html_practice_done') === savedPractice);
    await checkWidths('HTML Ejercicio 01');

    // Abre el catálogo y comprueba que cada solucionario satisface las reglas de su editor.
    await go('HTML/Ejercicios/index.html');
    const exerciseRoutes = [...page().querySelectorAll('a.academy-exercise-card')]
        .map((link) => 'HTML/Ejercicios/' + link.getAttribute('href'));
    check('HTML: catálogo enlaza los 15 editores', exerciseRoutes.length === 15);
    // Cada fallo conserva los demás requisitos del ejemplo y aísla el criterio que debe rechazar el editor.
    const incorrectSolutions = {
        '08': ['colspan="2"', 'colspan="1"'],
        '09': ['list="paises"', 'list="lista-inexistente"'],
        '10': ['step="1"', 'step="0"'],
        '11': ['type="button" popovertarget', 'type="submit" popovertarget'],
        '12': ['type="search"', 'type="hidden"'],
        '13': ['index, follow', 'noindex, nofollow'],
        '14': ['fetchpriority="high"', 'fetchpriority="high" loading="lazy"'],
        '15': ['<meta charset="utf-8">', '<meta charset="windows-1252">']
    };
    for (const route of exerciseRoutes) {
        await go(route);
        const solution = page().querySelector('[data-hc-solution]');
        const invalidReplacement = incorrectSolutions[route.match(/\/(\d{2})-/)?.[1]]; // Selecciona el fallo de este módulo.
        if (invalidReplacement) {
            const modified = solution.textContent.replace(...invalidReplacement); // Cambia una sola característica del solucionario.
            page().querySelector('[data-html-editor]').value = modified;
            page().querySelector('[data-html-run]').click();
            check(`${route}: rechaza la solución con el criterio incumplido`, modified !== solution.textContent &&
                /Faltan requisitos/.test(page().querySelector('[data-html-feedback]').textContent));
        }
        if (route.includes('/06-galeria-con-figure-y-alt/')) {
            // Prueba el corrector real con dimensiones que el selector anterior aceptaba.
            for (const invalid of ['-640', '640px', '1.5', '00', '  ', '1e3']) {
                page().querySelector('[data-html-editor]').value = solution.textContent.replace('width="640"', `width="${invalid}"`);
                page().querySelector('[data-html-run]').click();
                check(`HTML Ejercicio 06: rechaza width="${invalid}"`,
                    /Faltan requisitos/.test(page().querySelector('[data-html-feedback]').textContent));
            }
        }
        if (route.includes('/07-reproductor-multimedia-y-subtitulos/')) {
            // La pista debe pertenecer al reproductor configurado y el marco debe permanecer aislado.
            const invalidVariants = [
                solution.textContent.replace('<track ', '</video><video><track '),
                solution.textContent.replace('srclang="es"', 'srclang="en"'),
                solution.textContent.replace('sandbox=""', 'sandbox="allow-forms"')
            ];
            for (const [index, invalid] of invalidVariants.entries()) {
                page().querySelector('[data-html-editor]').value = invalid;
                page().querySelector('[data-html-run]').click();
                check(`HTML Ejercicio 07: rechaza la variante inválida ${index + 1}`,
                    /Faltan requisitos/.test(page().querySelector('[data-html-feedback]').textContent));
            }
        }
        page().querySelector('[data-html-editor]').value = solution.textContent;
        page().querySelector('[data-html-run]').click();
        const feedback = page().querySelector('[data-html-feedback]').textContent;
        check(`${route}: acepta el solucionario (${feedback})`, /^¡Correcto!/.test(feedback));
    }

    // Comprueba el destino de cada laboratorio, los estilos del índice y su distribución en los siete anchos.
    await go('HTML/Laboratorios/index.html');
    const labGridStyle = browser().getComputedStyle(page().querySelector('.course-module-grid'));
    const labPillStyle = browser().getComputedStyle(page().querySelector('.academy-pill-btn'));
    check('HTML: el índice de laboratorios aplica rejilla y píldoras sin subrayado',
        labGridStyle.display === 'grid' && labPillStyle.textDecorationLine === 'none');
    // Comprueba el mismo contrato que utiliza el centro de Git.
    const labHeader = page().querySelector('[data-academy-lab-header]');
    const labNav = [...labHeader.querySelectorAll('[data-academy-lab-nav] a')];
    // La marca del curso debe ser un recurso SVG local, no un emoji de libros.
    const coursePortalMark = labNav.find(link => link.textContent.trim() === 'Portal del curso')?.querySelector('img');
    // Comprueba que el matraz compartido use una máscara local y el color del curso.
    const laboratoryMark = labNav.find(link => link.textContent.trim() === 'Laboratorios')?.querySelector('svg.academy-card-icon');
    check('HTML: el icono de laboratorio utiliza el acento tecnológico', Boolean(laboratoryMark && laboratoryMark.getAttribute('stroke') === 'currentColor' && laboratoryMark.querySelector('path') && browser().getComputedStyle(laboratoryMark).color === "rgb(249, 115, 22)"));
    check('HTML: Portal del curso utiliza la marca tecnológica local', Boolean(coursePortalMark && coursePortalMark.src.endsWith('/assets/icons/html5.svg') && coursePortalMark.complete && coursePortalMark.naturalWidth > 0));
    check('HTML: cabecera y navegación universales del centro',
        labNav.map(link => link.textContent.trim()).join('|') === 'Portal principal|Portal del curso|Documentación|Ejercicios|Evaluaciones|Laboratorios|Proyectos' &&
        labNav.every(link => Boolean(link.querySelector('svg, img, .academy-nav-symbol, .academy-lab-mark'))) &&
        page().querySelector('[data-academy-lab-index]').dataset.mounted === 'true' &&
        page().body.dataset.tech === 'html');
    check('HTML: rejillas y etiquetas compartidas de los laboratorios',
        page().querySelectorAll('[data-academy-lab-index] .course-module-grid').length === 3 &&
        page().querySelectorAll('[data-academy-lab-index] .course-level').length === 15);
    await checkWidths('Centro universal de laboratorios HTML');
    const labRoutes = [...page().querySelectorAll('.course-module-grid li > a')]
        .map((link) => 'HTML/Laboratorios/' + link.getAttribute('href'));
    check('HTML: el centro enlaza los 15 laboratorios', labRoutes.length === 15);
    for (const route of labRoutes) {
        await go(route);
        check(`${route}: abre el laboratorio identificado`, Boolean(page().querySelector('main h1')));
        if (route.includes('06-lab-optimizacion-y-formatos-de-imagen')) {
            const topLabels = [...page().querySelectorAll('[data-academy-practice-nav] .academy-activity-rail-links > a')].map(a => a.textContent.trim()); // Verifica los recursos en el menú lateral actual.
            const pager = page().querySelector('.academy-activity-selector-bar'); // La progresión es independiente del menú.
            const hudLabels = [...page().querySelectorAll('.academy-hud a')].map((a) => a.textContent.trim());
            check('HTML Lab 06: botonera superior respeta el contrato universal',
                topLabels.join('|') === 'Portal principal|Portal del curso|Documentación|Ejercicios|Evaluaciones|Laboratorios|Proyectos' && Boolean(pager?.querySelector('a[aria-label^="Anterior"]') && pager.querySelector('a[aria-label^="Siguiente"]') && pager.querySelector('select')));
            check('HTML Lab 06: HUD inferior permite navegar Anterior / Índice / Siguiente',
                hudLabels.some(t => /^(?:←\s*)?Anterior: Lab 05$/.test(t)) && hudLabels.includes('Índice de laboratorios') && hudLabels.some(t => /^Siguiente: Lab 07(?:\s*→)?$/.test(t)));
        }
        if (route.includes('15-lab-auditoria-final')) check('HTML: último laboratorio continúa a exhibición', [...page().querySelectorAll('.academy-hud a')].some(a => a.textContent.includes('Siguiente:') && a.href.endsWith('/HTML/Proyectos/index.html')));
        await checkWidths(page().title);
    }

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

    // Comprueba las exigencias concretas de los dos niveles restantes y el reinicio del formulario.
    for (const [level, choices, correct, incorrect] of [
        ['intermedio', ['b', 'c', 'a', 'b', 'c'], [
            "<TH SCOPE = 'COL'>Precio</TH>", "<input minlength='5' required>",
            "<figure><img src='diagrama.svg' alt='Flujo de la solicitud' width='640' height='360'><figcaption>Flujo HTTP</figcaption></figure>",
            "<video controls><source src='clase.mp4'><track kind='captions' src='clase-es.vtt' srclang='es'></video><details><summary>Transcripción</summary><p>[Suena el timbre]</p></details>"
        ], ["<!-- <th scope='col'>Precio</th> -->", "<input required minlength='1'>", "", ""]],
        ['avanzado', ['b', 'a', 'c', 'b', 'c', 'a', 'b'], [
            "<link href='https://ejemplo.com/guia.html' rel='canonical'>",
            "<div id='ayuda' popover>Ayuda</div><button popovertarget='ayuda'>Abrir</button>",
            "<!doctype html><html lang='es'><main><a href='guias/guia.html'>Guía</a></main></html>"
        ], ["<link rel='canonical' href='https://ejemplo.com/otra.html'>", "<button popovertarget='ayuda'>Abrir</button><div id='otro' popover>Ayuda</div>", ""]],
    ]) {
        await go('HTML/Evaluaciones/' + level + '.html');
        const quiz = page().querySelector('[data-html-quiz]');
        choices.forEach((value, index) => {
            const question = quiz.querySelectorAll('[data-kind="choice"]')[index];
            question.querySelector(`input[value="${value}"]`).checked = true;
        });
        const written = [...quiz.querySelectorAll('[data-kind="code"] :is(input[type="text"], textarea)')];
        const summary = quiz.querySelector('[data-html-quiz-summary]');
        const total = choices.length + correct.length; // Cuenta las preguntas del nivel, incluidas las evidencias.
        const missingEvidence = [...correct.slice(0, -1), '']; // Deja una entrega vacía pese a superar el umbral.
        for (const [answers, count, passed] of [[incorrect, choices.length, false], [missingEvidence, total - 1, false], [correct, total, true]]) {
            written.forEach((input, index) => { input.value = answers[index]; });
            quiz.querySelector('button[type="submit"]').click();
            const result = JSON.parse(browser().localStorage.getItem('html_assessments'))[level]; // Comprueba también el estado guardado.
            check(`HTML evaluación ${level}: puntúa ${count}/${total} con aprobación ${passed}`,
                summary.textContent.includes(`${count}/${total}`) && result.passed === passed);
        }
        const savedScore = browser().localStorage.getItem('html_assessments');
        quiz.querySelector('button[type="reset"]').click();
        check(`HTML evaluación ${level}: reinicia respuestas y conserva el resultado guardado`,
            written.every((input) => !input.value) && !quiz.querySelector('input:checked') &&
            !summary.textContent.includes(`${total}/${total}`) && browser().localStorage.getItem('html_assessments') === savedScore);
        await checkWidths('HTML Evaluación ' + level);
    }

    // 6. Comprueba que las nueve fichas enlacen soluciones con navegación propia.
    const solutionRoot = 'HTML/Proyectos/Avanzado/04-proyecto-integrador-final-html/solucion/';
    await go('HTML/Proyectos/index.html');
    check('HTML: Portal del curso en exhibición usa su marca tecnológica', [...page().querySelectorAll('[data-exhibition-continuation] a')].some(link => link.textContent.trim() === 'Portal del curso' && link.querySelector('img.course-tech-mark')?.src.endsWith('/assets/icons/html5.svg')));
    check('HTML: exhibición inicia proyectos y continúa al módulo 01 de CSS', Boolean(page().querySelector('[data-exhibition-continuation]')) && [...page().querySelectorAll('[data-exhibition-continuation] a')].some(a => a.textContent.includes('Comenzar proyectos')) && [...page().querySelectorAll('[data-exhibition-continuation] a')].some(a => a.textContent.includes('Siguiente curso:') && decodeURIComponent(new URL(a.href).pathname).endsWith('/CSS/Fundamentos/01. Inicio/index.html')));
    const projects = [...page().querySelectorAll('.course-module-grid li > a')]
        .map((link) => new URL(link.href).pathname.slice('/curso/'.length));
    // Orden curricular explícito: los identificadores históricos de carpeta no son números de estudio.
    const expectedProjects = [
        'Fundamentos/01-sitio-informativo-personal',
        'Fundamentos/05-restaurante',
        'Intermedio/06-portafolio-fotografico',
        'Intermedio/07-portal-noticias',
        'Intermedio/02-portal-academico-multimedia-y-formularios',
        'Intermedio/08-portal-eventos',
        'Avanzado/03-portal-documental-accesible-y-seo',
        'Avanzado/09-biblioteca-digital',
        'Avanzado/04-proyecto-integrador-final-html'
    ].map(route => 'HTML/Proyectos/' + route + '/index.html'); // Conserva rutas y orden aprobados.
    check('HTML: el centro enlaza los nueve proyectos en orden curricular',
        projects.length === expectedProjects.length && projects.every((route,index) => decodeURIComponent(route) === expectedProjects[index]));
    for (const route of projects) {
        await go(route);
        await checkWidths(page().title);
        const solutionLink = page().querySelector('a[href="solucion/index.html"]');
        check(`${route}: tiene una solución navegable`, Boolean(solutionLink));
        const styledViewerLink = page().querySelector('a[href^="../../visor-solucion.html?proyecto="]');
        check(`${route}: enlaza al visor estilizado de la academia`, Boolean(styledViewerLink));
        const guideLink = page().querySelector('a[href="documentacion/01-guia-construccion.md"]');
        if (guideLink) {
            const guideColor = browser().getComputedStyle(guideLink).color;
            check(`${route}: enlace de guía con color de tema y no azul por defecto`, guideColor !== 'rgb(0, 0, 238)');
        }
        const solution = new URL(solutionLink.href).pathname.slice('/curso/'.length);
        await go(solution);
        const linkedPages = [...page().querySelectorAll('nav a')].map((link) => new URL(link.href).pathname.slice('/curso/'.length));
        for (const linkedPage of linkedPages) {
            if (linkedPage === solutionRoot + 'multimedia.html') {
                // La navegación verifica el documento y su imagen. Los controles con preload="none" esperan la acción del usuario.
                await go(linkedPage, doc => {
                    const image = doc.querySelector('picture img');
                    return Boolean(doc.querySelector('main h1') && image?.complete && image.naturalWidth > 0);
                });
                check('HTML multimedia: conserva los recursos y el aislamiento de la nota',
                    Boolean(page().querySelector('video[controls] source[src$="flores.mp4"]') &&
                    page().querySelector('video track[src$="flores-es.vtt"]') &&
                    page().querySelector('audio[controls][src$="dos-tonos.wav"]') &&
                    page().querySelector('iframe[sandbox][srcdoc]')));
            } else {
                await go(linkedPage);
            }
            check(`${linkedPage}: abre el documento de referencia`, Boolean(page().querySelector('main h1')));
            const activeLink = page().querySelector('nav a[aria-current="page"]');
            check(`${linkedPage}: marca su ruta activa`, new URL(activeLink.href).pathname.endsWith(linkedPage));
        }
    }

    // Verifica el visor externo estilizado para las soluciones en HTML puro de los proyectos.
    await go('HTML/Proyectos/visor-solucion.html?proyecto=Avanzado/04-proyecto-integrador-final-html');
    await checkWidths('Visor de solución HTML');
    const viewerTabs = [...page().querySelectorAll('#solutionFileTabs button')];
    check('HTML visor solución: carga las 4 páginas del proyecto integrador', viewerTabs.length === 4);
    // Los resultados autónomos cargan la hoja compartida directamente, sin inyección en el iframe.
    await waitFor('Visor de solución no cargó el resultado con CSS compartido', () => {
        const doc = page().getElementById('solutionFrame')?.contentDocument; // Espera al documento real.
        return Boolean(doc && doc.readyState === 'complete' &&
            doc.location.pathname.endsWith('/04-proyecto-integrador-final-html/resultado/index.html') &&
            doc.documentElement.hasAttribute('data-project-preview') &&
            [...doc.styleSheets].some(sheet => sheet.href?.endsWith('/css/project-preview.css')));
    });
    check('HTML visor solución: resultado independiente con estilo compartido', true);
    page().getElementById('modeRawBtn').click(); // Cambia de documento de forma asíncrona.
    await waitFor('Visor de solución no cargó el HTML puro', () => {
        const doc = page().getElementById('solutionFrame')?.contentDocument;
        return Boolean(doc && doc.readyState === 'complete' &&
            doc.location.pathname.endsWith('/04-proyecto-integrador-final-html/solucion/index.html') &&
            doc.querySelector('main h1') && !doc.documentElement.hasAttribute('data-project-preview') &&
            doc.styleSheets.length === 0 && !doc.querySelector('style,link[rel="stylesheet"]'));
    });
    check('HTML visor solución: permite alternar a HTML puro sin CSS', true);
    page().getElementById('modeSourceBtn').click();
    await waitFor('Visor de solución no mostró el código fuente', () =>
        (page().getElementById('solutionSourceCode').textContent || '').includes('<!doctype html>'));
    check('HTML visor solución: muestra el código fuente HTML puro', true);

    // Comprueba la interacción nativa y la navegación del integrador.
    await go(solutionRoot + 'index.html');
    // Ejecuta la apertura y el cierre nativos que enseña el módulo 11.
    const openDialog = page().querySelector('button[command="show-modal"]');
    const dialog = page().getElementById('orientacion');
    openDialog.focus();
    openDialog.click();
    check('HTML integrador: el botón abre el diálogo modal', dialog.matches(':modal'));
    dialog.querySelector('button').click();
    check('HTML integrador: el formulario cierra el diálogo y devuelve el foco', !dialog.open && page().activeElement === openDialog);
    const solutionRoutes = [...page().querySelectorAll('nav a')].map((link) => link.getAttribute('href'));
    check('HTML: la solución del integrador enlaza sus cuatro páginas', new Set(solutionRoutes).size === 4);

    // 7. Comprueba el orden en el portal para filtros HTML (evaluaciones al cierre de cada nivel y proyectos 01-09).
    await go('index.html?filter=ejercicios');
    await waitFor('Portal ejercicios no cargó tarjetas HTML', () => page().querySelectorAll('#portalContent a.card').length > 0);
    const htmlExerciseCards = [...page().querySelectorAll('#portalContent a.card')]
        .filter((a) => decodeURIComponent(a.getAttribute('href') || '').startsWith('HTML/'))
        .map((a) => decodeURIComponent(a.getAttribute('href') || ''));
    const expectedLevels = ['Fundamentos','Intermedio','Avanzado']; // Cada nivel tiene cinco ejercicios y su evaluación.
    check('Portal filtro ejercicios: evaluaciones HTML al cierre de cada nivel',
        htmlExerciseCards.length === 18 && expectedLevels.every((level, index) =>
            htmlExerciseCards.slice(index*6,index*6+5).every((href,j) =>
                href.startsWith('HTML/Ejercicios/'+level+'/'+String(index*5+j+1).padStart(2,'0')+'-')) &&
            htmlExerciseCards[index*6+5] === 'HTML/Evaluaciones/'+level.toLowerCase()+'.html'));
    await go('index.html?filter=proyectos');
    await waitFor('Portal proyectos no cargó tarjetas HTML', () => page().querySelectorAll('#portalContent a.card').length > 0);
    const htmlProjectCards = [...page().querySelectorAll('#portalContent a.card')]
        .filter((a) => decodeURIComponent(a.getAttribute('href') || '').startsWith('HTML/Proyectos/'))
        .map((a) => decodeURIComponent(a.getAttribute('href') || ''));
    // El exhibidor es un acceso independiente, obligatorio antes de los nueve proyectos numerados.
    check('Portal filtro proyectos: exhibidor HTML único y primero',
        htmlProjectCards.length === expectedProjects.length + 1 &&
        htmlProjectCards[0] === 'HTML/Proyectos/index.html' &&
        htmlProjectCards.filter(href => href === 'HTML/Proyectos/index.html').length === 1);
    // Se mantiene la comprobación estricta de cantidad y orden de los nueve proyectos reales.
    const numberedHtmlProjects = htmlProjectCards.filter(href => href !== 'HTML/Proyectos/index.html');
    check('Portal filtro proyectos: proyectos HTML ordenados 01 a 09',
        numberedHtmlProjects.length === expectedProjects.length &&
        numberedHtmlProjects.every((href, index) => href === expectedProjects[index]));

    // El índice debe recuperar una evaluación guardada, no mostrar siempre el texto inicial.
    await go('HTML/Evaluaciones/index.html');
    check('Índice HTML carga el evaluador central', typeof browser().AcademyHtmlEvaluator?.renderAssessmentBadges === 'function');

    // 8. Regresión de equivalencia visual estructural entre Git y HTML (índices, módulos y laboratorios).
    const measureView = async (route, selectors) => {
        await go(route);
        const out = {};
        for (const [key, sel] of Object.entries(selectors)) {
            const el = page().querySelector(sel);
            if (!el) { out[key] = null; continue; }
            const cs = browser().getComputedStyle(el);
            out[key] = {
                fontFamily: cs.fontFamily,
                borderRadius: cs.borderRadius,
                borderTopWidth: cs.borderTopWidth,
                paddingTop: cs.paddingTop
            };
        }
        return out;
    };

    const gitIdxMetrics = await measureView('GIT y GITHUB/index.html', { topbar: '.academy-topbar', pill: '.academy-pill-btn' });
    const htmlIdxMetrics = await measureView('HTML/index.html', { topbar: '.academy-topbar', pill: '.academy-pill-btn' });
    check('Equivalencia visual índices Git y HTML: topbar y píldoras idénticas',
        !!gitIdxMetrics.topbar && !!htmlIdxMetrics.topbar && !!gitIdxMetrics.pill && !!htmlIdxMetrics.pill &&
        gitIdxMetrics.topbar?.borderRadius === htmlIdxMetrics.topbar?.borderRadius &&
        gitIdxMetrics.pill?.fontFamily === htmlIdxMetrics.pill?.fontFamily &&
        gitIdxMetrics.pill?.borderRadius === htmlIdxMetrics.pill?.borderRadius);

    const gitModMetrics = await measureView('GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html', { topNav: '.jr-top-nav', hero: '.jr-hero', dock: '.academy-module-dock' });
    const htmlModMetrics = await measureView('HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html', { topNav: '.jr-top-nav', hero: '.jr-hero', dock: '.academy-module-dock' });
    check('Equivalencia visual módulos Git y HTML: jr-top-nav, jr-hero y dock idénticos',
        !!gitModMetrics.topNav && !!htmlModMetrics.topNav && !!gitModMetrics.hero && !!htmlModMetrics.hero && !!gitModMetrics.dock && !!htmlModMetrics.dock &&
        gitModMetrics.topNav?.borderRadius === htmlModMetrics.topNav?.borderRadius &&
        gitModMetrics.hero?.borderRadius === htmlModMetrics.hero?.borderRadius &&
        gitModMetrics.dock?.borderRadius === htmlModMetrics.dock?.borderRadius);

    const gitLabMetrics = await measureView('GIT y GITHUB/Laboratorios/Fundamentos/01-lab-fundamentos/index.html', { header: '.academy-practice-header', btn: '.academy-practice-menu a', hud: '.academy-hud' });
    const htmlLabMetrics = await measureView('HTML/Laboratorios/Fundamentos/01-lab-entorno-vscode-y-live-server/index.html', { header: '.academy-practice-header', btn: '.academy-practice-menu a', hud: '.academy-hud' });
    check('Equivalencia visual laboratorios Git y HTML: cabecera, botones y HUD idénticos',
        !!gitLabMetrics.header && !!htmlLabMetrics.header && !!gitLabMetrics.btn && !!htmlLabMetrics.btn && !!gitLabMetrics.hud && !!htmlLabMetrics.hud &&
        gitLabMetrics.header?.borderRadius === htmlLabMetrics.header?.borderRadius &&
        gitLabMetrics.btn?.borderRadius === htmlLabMetrics.btn?.borderRadius &&
        gitLabMetrics.hud?.borderRadius === htmlLabMetrics.hud?.borderRadius);
};
