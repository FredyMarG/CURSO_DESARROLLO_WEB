'use strict';
// Comprueba las rutas antiguas en navegador real, incluidos parámetros y fragmentos.
module.exports = async function visitCompatibility({go,page,browser,frame,check,waitFor}) {
    const names = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
    for (const [i,name] of names.entries()) {
        const level = i < 8 ? 'Principiante' : i < 14 ? 'Intermedio' : 'Avanzado';
        const old = 'NODE/' + name + '/index.html';
        const canonical = 'NODE/' + level + '/' + name + '/index.html';
        const suffix = '?compat=1#compatibility';
        frame.style.width = '1366px';
        frame.src = new URL(old+suffix,location.origin+'/curso/').href;
        const expected = new URL(canonical+suffix,location.origin+'/curso/').href;
        await waitFor('Redirección ' + name,()=>page()?.URL===expected && !!browser().AcademySlides);
        check('Node: destino, parámetros y ancla ' + name, page().URL===expected);
        if (i < 8) {
            // Prueba también la ruta canónica anterior sin cambiar la clave de progreso.
            const secondSuffix = '?compat=2#compatibility';
            const secondExpected = new URL(canonical + secondSuffix, location.origin+'/curso/').href;
            frame.src = new URL('NODE/Fundamentos/' + name + '/index.html' + secondSuffix, location.origin+'/curso/').href;
            await waitFor('Redirección Fundamentos ' + name,()=>page()?.URL===secondExpected && !!browser().AcademySlides);
            check('Node: compatibilidad Fundamentos ' + name, page().URL===secondExpected);
            check('Node: clave histórica ' + name, page().body.dataset.courseProgressKey === 'NODE/Fundamentos/' + name + '/index.html');
        }
        check('Node: única hoja y tema ' + name, page().querySelectorAll('link[rel="stylesheet"]').length===1 && browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim()==='#10b981');
        // El carrusel reconstruido es la interfaz final, no las diapositivas de la fuente.
        await waitFor('Node: carrusel canónico ' + name, () => !!page()?.getElementById('jrNextBtn') && !!page().querySelector('.jr-slide-index'));
        const doc = page();
        const panes = [...doc.querySelectorAll('.jr-doc-slide')];
        const index = doc.querySelector('.jr-slide-index');
        const indexButton = [...doc.querySelectorAll('button[aria-haspopup="dialog"]')].find(button => button.textContent === 'Índice de diapositivas');
        const choices = [...index.querySelectorAll('li button')];
        const current = () => panes.findIndex(pane => pane.classList.contains('active'));
        const accessibleState = active => panes.every((pane, i) => pane.inert === (i !== active) && pane.getAttribute('aria-hidden') === String(i !== active));
        check('Node: inicio y estados accesibles ' + name, panes.length > 1 && choices.length === panes.length && current() === 0 && accessibleState(0));
        // Confirma que los controles de simulación se vinculan a las etiquetas de la fuente.
        const controls = [...doc.querySelectorAll('.sim-controls input,.sim-controls select,#labEditor')];
        check('Node: nombres accesibles de simulación y editor ' + name, controls.every(control => control.getAttribute('aria-label') || [...(control.labels || [])].some(label => label.textContent.trim())));
        // Comprueba la primera diapositiva en las siete anchuras de V1.0.
        for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width+'px';
            await waitFor(name+' viewport '+width,()=>browser().innerWidth===width);
            check('Node: sin desbordamiento '+name+' a '+width,doc.documentElement.scrollWidth<=width+1);
        }
        frame.style.width = '1366px';
        doc.getElementById('jrNextBtn').click();
        check('Node: siguiente y estado inerte ' + name, current() === 1 && accessibleState(1));
        doc.getElementById('jrPrevBtn').click();
        check('Node: anterior y estado inerte ' + name, current() === 0 && accessibleState(0));
        // El índice nativo informa la posición actual, permite el salto y devuelve el foco.
        indexButton.focus();
        indexButton.click();
        check('Node: índice modal y posición actual ' + name, index.open && choices[0].getAttribute('aria-current') === 'step');
        choices[1].click();
        await waitFor('Node: devolución de foco ' + name, () => !index.open && doc.activeElement === indexButton);
        check('Node: salto por índice y devolución de foco ' + name, current() === 1 && choices[1].getAttribute('aria-current') === 'step' && accessibleState(1));
        doc.getElementById('jrPrevBtn').click();
        // El lector integrado recupera la guía asociada sin dependencias de Internet.
        const guide = doc.getElementById('jrMdToggleBtn');
        guide.click();
        await waitFor('Node: guía integrada ' + name, () => !!doc.querySelector('#jrMdBody h2') && !!browser().DOCS_CONTENT?.[doc.body.dataset.courseDocFile]);
        check('Node: guía asociada visible ' + name, guide.getAttribute('aria-expanded') === 'true' && !!doc.querySelector('#jrMdToc button'));
        guide.click();
        check('Node: cierre accesible del lector ' + name, guide.getAttribute('aria-expanded') === 'false');
        if (name === '17. DespliegueProduccion') {
            // La plantilla convierte la portada en cabecera y separa laboratorio y quiz del carrusel.
            // Recorre las nueve láminas teóricas por su título, incluida la transferencia nueva de M17.
            const titles = [
                'Localhost vs Servidor en Producción', 'Variables de Entorno (.env y --env-file)',
                'Endpoint de Salud (/health)', 'Graceful Shutdown (SIGTERM y SIGINT)',
                'Dockerfile Mínimo para Node.js', 'Logging Estructurado y HTTPS',
                'Checklist Pre-Despliegue', 'Próximo Paso: Proyectos Full Stack', 'Disponibilidad y reversión'
            ];
            check('Node M17: nueve láminas teóricas e índice exacto',
                panes.length === titles.length && choices.length === titles.length &&
                choices.every((choice, position) => choice.textContent === titles[position]));
            // Las otras tres secciones de la fuente deben seguir visibles fuera del índice, no desaparecer.
            const hero = doc.querySelector('.jr-app-shell > .jr-hero');
            const editor = doc.querySelector('.jr-main-grid #labEditor');
            const lab = editor?.closest('.jr-card');
            const quiz = doc.querySelector('.jr-main-grid .quiz-container');
            const quizCard = quiz?.closest('.jr-card');
            const visible = element => !!element?.getClientRects().length && !element.closest('[inert],[aria-hidden="true"]');
            check('Node M17: portada, laboratorio y autoevaluación fuera de teoría',
                visible(hero) && hero.querySelector('h1')?.textContent.includes('Producción') &&
                visible(lab) && visible(quizCard) && lab !== quizCard &&
                lab.querySelector('h2')?.textContent.includes('Despliegue y Producción') &&
                quizCard.querySelector('h2')?.textContent.includes('Despliegue y Producción') &&
                quiz.querySelectorAll('.quiz-question').length === 3);
            for (let n = 0; n < titles.length; n++) {
                frame.style.width = '1366px';
                await waitFor('Node M17 viewport índice', () => browser().innerWidth === 1366);
                indexButton.focus();
                indexButton.click();
                choices[n].click();
                await waitFor('Node M17 índice y foco ' + (n + 1), () => !index.open && doc.activeElement === indexButton);
                check('Node M17: teoría, título e inercia ' + (n + 1),
                    current() === n && accessibleState(n) && choices[n].getAttribute('aria-current') === 'step' &&
                    !!panes[n].querySelector('h2')?.textContent.trim());
                for (const width of [320,375,390,768,1024,1366,1920]) {
                    frame.style.width = width + 'px';
                    await waitFor('Node M17 teoría ' + (n + 1) + ' viewport ' + width, () => browser().innerWidth === width);
                    check('Node M17: teoría ' + (n + 1) + ' y regiones activas sin desbordamiento a ' + width,
                        doc.documentElement.scrollWidth <= width + 1 && visible(panes[n]) &&
                        visible(hero) && visible(lab) && visible(quizCard));
                }
            }
            frame.style.width = '1366px';
            await waitFor('Node M17 viewport laboratorio', () => browser().innerWidth === 1366);
            // El laboratorio conserva editor, acción real e iframe aislado; la suite nativa contrasta la salida literal.
            const preview = lab.querySelector('#labPreview');
            const preset = lab.querySelector('.preset-btn[data-code]');
            preset.click();
            lab.querySelector('.lab-run-btn').click();
            check('Node M17: ejecutar preset en marco aislado',
                preview.getAttribute('sandbox') === 'allow-scripts' && editor.value === preset.dataset.code &&
                preview.srcdoc.includes(editor.value) && lab.querySelector('.lab-run-status').textContent.includes('Ejecutado'));
            // Comprueba feedback y restablecimiento sin guardar un resultado completo de evaluación.
            const question = quiz.querySelector('.quiz-question');
            const firstWrong = [...question.querySelectorAll('.quiz-option')].find(option => option.dataset.opt !== question.dataset.answer);
            const correct = [...question.querySelectorAll('.quiz-option')].find(option => option.dataset.opt === question.dataset.answer);
            const reset = quiz.querySelector('.quiz-reset-btn');
            firstWrong.click();
            check('Node M17: error con retroalimentación y marcador',
                question.querySelector('.quiz-feedback').classList.contains('err') &&
                !!question.querySelector('.quiz-feedback').textContent.trim() &&
                quiz.querySelector('.quiz-score').textContent.includes('0 / 3 (1 respondidas)'));
            reset.click();
            correct.click();
            check('Node M17: acierto con retroalimentación y marcador',
                question.querySelector('.quiz-feedback').classList.contains('ok') &&
                !!question.querySelector('.quiz-feedback').textContent.trim() &&
                quiz.querySelector('.quiz-score').textContent.includes('1 / 3 (1 respondidas)'));
            reset.click();
            check('Node M17: reinicio de autoevaluación',
                !correct.disabled && !question.querySelector('.quiz-feedback').textContent &&
                quiz.querySelector('.quiz-score').textContent.includes('0 / 3 (0 respondidas)'));
        }
        if (name === '06. Modulos') {
            // Entrada de texto inocua con marcado y caracteres que antes rompían el ejemplo.
            const input = doc.getElementById('nodeModArg');
            const mode = doc.getElementById('nodeModType');
            const system = doc.getElementById('nodeModSys');
            const stage = doc.getElementById('nodeModStage');
            const code = doc.getElementById('nodeModCode');
            const marker = '<b data-node-test>O\'Neil\\prueba</b>';
            input.value = marker;
            for (const variant of ['esm', 'cjs']) {
                system.value = variant;
                for (const origin of ['local', 'path']) {
                    mode.value = origin;
                    input.dispatchEvent(new (browser().Event)('input', {bubbles: true}));
                    const literal = JSON.stringify(marker + (origin === 'path' ? '.js' : ''));
                    check('Node: entrada literal segura ' + variant + '/' + origin, !stage.querySelector('[data-node-test]') && stage.textContent.includes(literal) && code.textContent.includes(literal));
                }
            }
        }
    }
    // La evaluación integral Node conserva la nota del núcleo y excluye la autoevaluación complementaria.
    frame.style.width = '1366px';
    const evaluationRoute = 'NODE/Evaluaciones/avanzado.html';
    await go(evaluationRoute, doc => !!doc.querySelector('[data-academy-quiz="avanzado"] progress'));
    const storage = browser().localStorage; // Solo el almacenamiento de la instancia de prueba en Chrome.
    const formerResult = storage.getItem('node_assessments');
    storage.removeItem('node_assessments');
    try {
        const doc = page();
        const form = doc.querySelector('[data-academy-quiz="avanzado"]');
        const questions = [...form.querySelectorAll('[data-question]')];
        const optional = doc.querySelector('[aria-labelledby="ampliacion-node"]');
        const summary = form.querySelector('[data-academy-quiz-summary]');
        const submit = form.querySelector('button[type="submit"]');
        const progress = form.querySelector('progress');
        check('Node Eval: 18 preguntas calificables y cinco autoevaluaciones separadas', questions.length === 18 && progress.max === 18 && optional?.querySelectorAll(':scope > details').length === 5 && !optional.querySelector('input,[data-question]'));
        // Abre el enunciado y su solución de forma independiente; no cambia el progreso ni la nota.
        const firstOptional = optional.querySelector(':scope > details');
        firstOptional.querySelector(':scope > summary').click();
        const solution = firstOptional.querySelector(':scope > details');
        solution.querySelector(':scope > summary').click();
        check('Node Eval: solución complementaria visible sin calificar', firstOptional.open && solution.open && progress.value === 0 && storage.getItem('node_assessments') === null);
        // Comprueba la vista con la solución abierta en las siete resoluciones del estándar.
        for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width + 'px';
            await waitFor('Node Eval viewport ' + width, () => browser().innerWidth === width);
            check('Node Eval: sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
        }
        frame.style.width = '1366px';
        // Una entrega vacía conserva el estado inicial; las respuestas incorrectas no aprueban.
        submit.click();
        check('Node Eval: respuestas vacías sin calificación', storage.getItem('node_assessments') === null);
        for (const question of questions) [...question.querySelectorAll('input[type="radio"]')].find(input => input.value !== question.dataset.answer).click();
        submit.click();
        const wrong = JSON.parse(storage.getItem('node_assessments') || '{}').avanzado;
        check('Node Eval: 0/18 sin aprobación', wrong?.score === 0 && wrong.total === 18 && wrong.passed === false && /0\/18 \(0%\)/.test(summary.textContent));
        // Seleccionar los aciertos actualiza el contador y guarda el resultado del núcleo.
        for (const question of questions) [...question.querySelectorAll('input[type="radio"]')].find(input => input.value === question.dataset.answer).click();
        submit.click();
        const right = JSON.parse(storage.getItem('node_assessments') || '{}').avanzado;
        check('Node Eval: 18/18 y 100% sin responder ampliaciones', progress.value === 18 && right?.score === 18 && right.total === 18 && right.passed === true && /18\/18 \(100%\)/.test(summary.textContent));
        await go(evaluationRoute, doc => !!doc.querySelector('[data-academy-quiz="avanzado"] progress'));
        const reloaded = page().querySelector('[data-academy-quiz="avanzado"]');
        reloaded.querySelector('button[type="reset"]').click();
        await waitFor('Node Eval reinicio del contador', () => reloaded.querySelector('progress').value === 0);
        check('Node Eval: reiniciar conserva la calificación persistida', !reloaded.querySelector('input:checked') && JSON.parse(browser().localStorage.getItem('node_assessments') || '{}').avanzado?.score === 18);
    } finally {
        // Restaura el estado original del navegador de pruebas, no el progreso de un estudiante.
        if (formerResult === null) browser().localStorage.removeItem('node_assessments');
        else browser().localStorage.setItem('node_assessments', formerResult);
    }


    // Contrasta el umbral y la independencia de las evidencias de los tres niveles, sin alterar progreso real.
    const previousNode = browser().localStorage.getItem('node_assessments');
    const previousJs = browser().localStorage.getItem('js_assessments');
    browser().localStorage.removeItem('node_assessments');
    const complete = {};
    try {
        for (const [level, total, minimum] of [['fundamentos',11,9], ['intermedio',9,8], ['avanzado',18,15]]) {
            frame.style.width = '1366px';
            const route = 'NODE/Evaluaciones/' + level + '.html';
            await go(route, doc => !!doc.querySelector('[data-academy-quiz] progress') && !!doc.getElementById('solucion-practica'));
            const doc = page();
            const form = doc.querySelector('[data-academy-quiz]');
            const questions = [...form.querySelectorAll('[data-question]')];
            const tracker = form.querySelector('progress');
            const submit = form.querySelector('button[type="submit"]');
            const summary = form.querySelector('[data-academy-quiz-summary]');
            const solution = doc.getElementById('solucion-practica');
            const summaryButton = solution.querySelector('summary');
            summaryButton.focus();
            summaryButton.click();
            check('Node evaluación ' + level + ': solución separada y foco', solution.open && doc.activeElement === summaryButton && !form.contains(solution) && tracker.max === total && tracker.value === 0 && questions.length === total && !solution.querySelector('[data-question],input'));
            const before = browser().localStorage.getItem('node_assessments');
            submit.click();
            check('Node evaluación ' + level + ': incompleta no persiste', browser().localStorage.getItem('node_assessments') === before);
            for (const width of [320,375,390,768,1024,1366,1920]) {
                frame.style.width = width + 'px';
                await waitFor('Node evaluación ' + level + ' viewport ' + width, () => browser().innerWidth === width);
                check('Node evaluación ' + level + ': solución abierta sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
            }
            frame.style.width = '1366px';
            for (const count of [minimum - 1, minimum, total]) {
                for (const [index, question] of questions.entries()) {
                    const options = [...question.querySelectorAll('input[type="radio"]')];
                    options.find(input => index < count ? input.value === question.dataset.answer : input.value !== question.dataset.answer).click();
                }
                submit.click();
                const state = JSON.parse(browser().localStorage.getItem('node_assessments') || '{}');
                const record = state[level];
                const percent = Math.round(count / total * 100);
                check('Node evaluación ' + level + ': ' + count + '/' + total + ' umbral y feedback', record?.score === count && record.total === total && record.percent === percent && record.passed === (count >= minimum) && summary.textContent.includes(count + '/' + total + ' (' + percent + '%)') && tracker.value === total && questions.every((q, i) => q.querySelector('[data-question-feedback]').textContent.startsWith(i < count ? 'Correcto.' : 'Revisar.')));
                check('Node evaluación ' + level + ': no sobrescribe otros niveles ni JS', Object.entries(complete).every(([key, value]) => JSON.stringify(state[key]) === value) && browser().localStorage.getItem('js_assessments') === previousJs);
                if (count === total) complete[level] = JSON.stringify(record);
            }
            await go(route, loaded => !!loaded.querySelector('[data-academy-quiz] progress'));
            const reloaded = page().querySelector('[data-academy-quiz]');
            reloaded.querySelector('button[type="reset"]').click();
            await waitFor('Node evaluación ' + level + ': contador reiniciado', () => reloaded.querySelector('progress').value === 0);
            check('Node evaluación ' + level + ': persistencia tras recarga y reinicio', !reloaded.querySelector('input:checked') && JSON.stringify(JSON.parse(browser().localStorage.getItem('node_assessments'))[level]) === complete[level]);
        }
    } finally {
        if (previousNode === null) browser().localStorage.removeItem('node_assessments');
        else browser().localStorage.setItem('node_assessments', previousNode);
    }

    // Actividades independientes Node: se comprueban sus siete anchos y el resultado de sus simulaciones.
    for (const [name, route] of [
        ['E01', 'NODE/Ejercicios/Fundamentos/01-primer-programa/index.html'],
        ['E01A', 'NODE/Ejercicios/Fundamentos/01A-modulos-y-exportaciones/index.html'],
        ['E02', 'NODE/Ejercicios/Intermedio/02-resultados-asincronos/index.html'],
        ['E03', 'NODE/Ejercicios/Avanzado/03-pruebas-validacion/index.html'],
        ['L01', 'NODE/Laboratorios/Fundamentos/01-entorno-y-cli/index.html'],
        ['L02', 'NODE/Laboratorios/Intermedio/02-lectura-validacion-json/index.html'],
        ['L03', 'NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad/index.html']
    ]) {
        frame.style.width = '1366px';
        await go(route, doc => !!doc.querySelector('details > summary') && !!doc.querySelector('[data-academy-practice-nav]'));
        const doc = page();
        const hint = doc.querySelector('details > summary');
        hint.focus();
        hint.click();
        check('Node actividad ' + name + ': ayuda, foco y hoja única', doc.querySelectorAll('details').length >= 4 && hint.parentElement.open && doc.activeElement === hint && doc.querySelectorAll('link[rel="stylesheet"]').length === 1);
        if (name === 'E01') {
            const input = doc.getElementById('nodeNameInput');
            const button = doc.getElementById('btnRunNode');
            const out = doc.getElementById('nodeSimOut');
            button.focus();
            for (const [value, expected] of [['  Ana  ','Hola, Ana'],['   ','Ingresa un nombre válido.'],['<b>Literal</b>','Hola, <b>Literal</b>']]) {
                input.value = value;
                button.click();
                check('Node E01: resultado literal ' + expected, out.textContent === '$ node hola.js -> ' + expected && !out.querySelector('b') && doc.activeElement === button);
            }
            doc.getElementById('btnResetNode').click();
            check('Node E01: reinicio y nombre accesible', input.value === 'estudiante' && input.labels.length === 1 && out.getAttribute('role') === 'status');
        } else if (name === 'E01A') {
            const scenario = doc.getElementById('moduleScenario');
            const form = doc.getElementById('modulePrediction');
            const result = doc.getElementById('moduleResult');
            for (const [value, expected] of [['cjs','ok'],['alias','type'],['esm','ok'],['extension','missing']]) {
                scenario.value = value;
                scenario.dispatchEvent(new (browser().Event)('change', { bubbles: true }));
                const radios = [...form.querySelectorAll('input[name="prediction"]')];
                check('Node E01A: cambio limpia ' + value, radios.every(input => !input.checked));
                radios.find(input => input.value === expected).click();
                form.querySelector('button[type="submit"]').click();
                check('Node E01A: diagnóstico ' + value, result.textContent.startsWith('Correcto.'));
            }
            form.querySelector('input[value="ok"]').click();
            form.querySelector('button[type="submit"]').click();
            check('Node E01A: predicción incorrecta', result.textContent.startsWith('Revisa tu predicción.'));
            form.querySelector('button[type="reset"]').click();
            check('Node E01A: reinicio', scenario.value === 'cjs' && !form.querySelector('input:checked'));
        } else if (name === 'E02') {
            const mode = doc.getElementById('modo');
            const result = doc.getElementById('resultado');
            for (const [value, expected] of [['error',[{estado:'ok',valor:'inventario'},{estado:'error',mensaje:'sin conexión'}]],['ok',[{estado:'ok',valor:'inventario'},{estado:'ok',valor:'precios'}]],['vacio',[]]]) {
                mode.value = value;
                doc.getElementById('ejecutar').click();
                await waitFor('Node E02 ' + value, () => result.textContent.trim() === JSON.stringify(expected,null,2));
                check('Node E02: resultados parciales ' + value, result.textContent.trim() === JSON.stringify(expected,null,2));
            }
        } else if (name === 'E03') {
            const input = doc.getElementById('entrada');
            const result = doc.getElementById('resultado');
            for (const [value, expected] of [['normal','Aceptada: 12'],['cero','Aceptada: 0'],['negativo','RangeError:'],['texto','TypeError:'],['decimal','TypeError:'],['maximo','Aceptada: 9007199254740991'],['inseguro','TypeError:']]) {
                input.value = value;
                doc.getElementById('comprobar').click();
                check('Node E03: contrato ' + value, result.textContent.startsWith(expected));
            }
        }
        for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width + 'px';
            await waitFor('Node actividad ' + name + ' viewport ' + width, () => browser().innerWidth === width);
            check('Node actividad ' + name + ': sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
        }
    }

    // Proyectos iniciales: guía, rúbrica, simulador y reflujo en la plantilla común.
    for (const [project, route] of [
        ['Inventario', 'NODE/Proyectos/Fundamentos/informe-inventario/index.html'],
        ['Catálogo', 'NODE/Proyectos/Intermedio/api-catalogo/index.html']
    ]) {
        frame.style.width = '1366px';
        await go(route, doc => !!doc.querySelector('[data-academy-practice-nav]') && !!doc.querySelector('a[href="rubrica.json"]'));
        const doc = page();
        const firstHint = doc.querySelector('details > summary');
        firstHint.focus();
        firstHint.click();
        check('Node proyecto ' + project + ': pista accesible y foco', firstHint.parentElement.open && doc.activeElement === firstHint);
        check('Node proyecto ' + project + ': guía, rúbrica y hoja única', !!doc.querySelector('a[href="documentacion/01-guia-construccion.md"]') && !!doc.querySelector('a[href="rubrica.json"]') && doc.querySelectorAll('link[rel="stylesheet"]').length === 1);
        if (project === 'Catálogo') {
            const method = doc.getElementById('apiCatalogMethod');
            const routeControl = doc.getElementById('apiCatalogRoute');
            const send = doc.getElementById('apiCatalogSend');
            const status = doc.getElementById('apiCatalogStatus');
            const output = doc.getElementById('apiCatalogOutput');
            check('Node catálogo: nombres accesibles y aviso vivo', method.labels.length === 1 && routeControl.labels.length === 1 && status.getAttribute('role') === 'status');
            send.focus();
            for (const [verb, target, code, allow] of [['GET','/productos',200,false],['GET','/productos/2',200,false],['GET','/productos/99',404,false],['POST','/productos',405,true],['POST','/no-existe',404,false]]) {
                method.value = verb;
                routeControl.value = target;
                send.click();
                check('Node catálogo: ' + verb + ' ' + target, status.textContent === 'Estado HTTP simulado: ' + code && output.textContent.includes('Allow: GET') === allow && doc.activeElement === send);
            }
        }
        for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width + 'px';
            await waitFor('Node proyecto ' + project + ' viewport ' + width, () => browser().innerWidth === width);
            check('Node proyecto ' + project + ': sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
        }
    }

    // Pedidos: el itinerario obligatorio no depende de paquetes de terceros.
    frame.style.width = '1366px';
    await go('NODE/Proyectos/Tareas/pedidos/index.html', doc => !!doc.getElementById('pedidos-nativo') && !!doc.getElementById('pedidos-complemento'));
    {
        const doc = page();
        const native = doc.getElementById('pedidos-nativo');
        const optional = doc.getElementById('pedidos-complemento');
        const nativeSection = native.closest('section');
        const optionalSection = optional.closest('section');
        const nativeLink = nativeSection.querySelector('a[href="cli-nativa.js"]');
        check('Node pedidos: núcleo antes de ampliación y comandos sin instalación', !!(native.compareDocumentPosition(optional) & 4) && nativeSection.textContent.includes('node cli-nativa.js 1 2') && !nativeSection.textContent.includes('npm ci') && optionalSection.textContent.includes('npm ci --ignore-scripts'));
        check('Node pedidos: fuentes de CLI y pruebas nativas enlazadas', !!nativeLink && !!nativeSection.querySelector('a[href="pruebas-nativas.test.js"]') && !!nativeSection.querySelector('a[href="repositorio.test.js"]'));
        nativeLink.focus();
        check('Node pedidos: foco del enlace y secciones con nombre', doc.activeElement === nativeLink && nativeSection.getAttribute('aria-labelledby') === native.id && optionalSection.getAttribute('aria-labelledby') === optional.id);
        check('Node pedidos: plantilla y tema únicos', doc.querySelectorAll('link[rel="stylesheet"]').length === 1 && browser().getComputedStyle(doc.body).getPropertyValue('--tech-accent').trim() === '#10b981');
        for (const width of [320,375,390,768,1024,1366,1920]) {
            frame.style.width = width + 'px';
            await waitFor('Node pedidos viewport ' + width, () => browser().innerWidth === width);
            check('Node pedidos: sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
        }
    }

    // No emula APIs externas: valida presentación y controles de los cuatro simuladores.
    const paths = ["JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/index.html","JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html"];
    for (const path of paths) {
        frame.style.width='1366px';
        await go(path,doc=>!!doc.querySelector('.jr-main-grid [data-js-http-demo]') && !!doc.getElementById('jrNextBtn') && !!browser().AcademySlides);
        const doc=page();
        check('HTTP complementario: hoja única '+path,doc.querySelectorAll('link[rel="stylesheet"]').length===1 && doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css'));
        // academy.js reconstruye el módulo y traslada los controles; prueba la interfaz realmente visible.
        const demo=doc.querySelector('.jr-main-grid [data-js-http-demo]');
        const controls=[...demo.querySelectorAll('button,input,select')];
        check('HTTP complementario: simulador visible y controles '+path,demo.getBoundingClientRect().height>0 && controls.some(el=>el.getBoundingClientRect().width>0 && el.getBoundingClientRect().height>0));
        check('HTTP complementario: ámbito único '+path,doc.querySelectorAll('[data-js-http-demo]').length===1);
        // El recorrido usa red externa bloqueada; no se falsean respuestas reales.
        if (path.includes('/Axios Editor/')) {
            const status=doc.getElementById('axiosConnectionStatus');
            await waitFor('Axios: aviso offline',()=>status?.textContent.includes('Axios no está disponible'));
            for (const id of ['runAxiosConsole','runAxiosBtn','runConfigBtn']) {
                doc.getElementById(id).click();
                check('Axios: acción '+id+' informa dependencia ausente sin bloquear controles',status.textContent.includes('Axios no está disponible') && !doc.getElementById(id).disabled);
            }
        }
        check('HTTP complementario: tema '+path,browser().getComputedStyle(doc.body).getPropertyValue('--tech-accent').trim()==='#facc15');
        for (const width of [375,1366]) {
            frame.style.width=width+'px';
            await waitFor(path+' viewport '+width,()=>browser().innerWidth===width);
            check('HTTP complementario: sin desbordamiento '+path+' a '+width,doc.documentElement.scrollWidth<=width+1);
        }
        const panes=[...doc.querySelectorAll('.jr-doc-slide')];
        const current=()=>panes.findIndex(pane=>pane.classList.contains('active'));
        check('HTTP complementario: teoría inicial '+path,panes.length>1 && current()===0);
        doc.getElementById('jrNextBtn').click();
        check('HTTP complementario: navegación siguiente '+path,current()===1);
        doc.getElementById('jrPrevBtn').click();
        check('HTTP complementario: navegación anterior '+path,current()===0);
    }
};
