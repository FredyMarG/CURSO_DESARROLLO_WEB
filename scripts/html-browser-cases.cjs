/**
 * Recorrido automatizado en navegador real para HTML y CSS (Etapa A + M01).
 * Verifica diseño responsivo (320-1920 px), identidad cromática HTML/CSS,
 * laboratorio URL en M01, visor Markdown con un único <h1>, centro de laboratorios,
 * ejercicios, evaluación acreditable en localStorage, HUD y portafolio acumulativo.
 */
module.exports = async function visitHtmlCss({ go, page, browser, frame, check, waitFor, navigate }) {
    const get = selector => page().querySelector(selector);
    const getAll = selector => [...page().querySelectorAll(selector)];
    const widths = [320, 375, 390, 768, 1024, 1366, 1920];

    // 1. Portal del curso HTML: 15 módulos, identidad naranja y cero desbordamiento.
    await go('HTML/index.html');
    await waitFor('No se cargó el portal de HTML', () => getAll('.hc-planned-card').length >= 14);
    const orangeCard = get('[data-tech="html"]');
    check('HTML: el portal usa identidad naranja HTML5', Boolean(orangeCard));
    check('HTML: el portal conserva los 15 módulos planificados',
        Boolean(get('.course-module-grid a[href*="01-introduccion-al-desarrollo-web"]')) &&
        getAll('.hc-planned-card').length === 15);

    // Comprueba que ninguna tarjeta se superponga vertical ni horizontalmente con otra en el portal.
    frame.style.width = '1366px';
    await new Promise(resolve => setTimeout(resolve, 60));
    const cardBoxes = getAll('.course-module-grid li > a, .course-module-grid li > article').map(el => el.getBoundingClientRect());
    let overlapped = false;
    for (let i = 0; i < cardBoxes.length; i += 1) {
        for (let j = i + 1; j < cardBoxes.length; j += 1) {
            const a = cardBoxes[i];
            const b = cardBoxes[j];
            if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1) {
                overlapped = true;
            }
        }
    }
    check('HTML/CSS: tarjetas del portal sin superposición entre filas o columnas', !overlapped);

    const overflows = [];
    for (const width of widths) {
        frame.style.width = width + 'px';
        await new Promise(resolve => setTimeout(resolve, 60));
        const docEl = page().documentElement;
        if (docEl.scrollWidth > docEl.clientWidth + 2) {
            overflows.push(width + 'px (' + docEl.scrollWidth + '>' + docEl.clientWidth + ')');
        }
    }
    frame.style.width = '1366px';
    check('HTML/CSS: portal sin desbordamiento horizontal en 320-1920 px', overflows.length === 0);

    // 2. Módulo 01 (diapositivas + laboratorio URL + HUD + reanudación de recorrido).
    await go('HTML/Fundamentos/01-introduccion-al-desarrollo-web/index.html');
    await waitFor('No se cargó M01', () => getAll('.slide').length === 14);
    const slideH1Count = getAll('.slide h1').length;
    const slideCount = getAll('.slide').length;
    if (slideH1Count !== 1 || slideCount !== 14) {
        throw new Error(`M01 inesperado: slideH1=${slideH1Count}, slides=${slideCount}`);
    }
    check('HTML/CSS: M01 tiene exactamente un <h1> de diapositiva y 14 diapositivas', true);
    check('HTML/CSS: M01 incluye HUD progresivo centralizado', Boolean(get('.hc-hud')));

    const urlInput = get('#m01UrlInput');
    const urlBtn = get('#m01UrlBtn');
    const urlOut = get('#m01UrlOutput');
    if (!urlInput || !urlBtn || !urlOut) throw new Error('Falta el inspector de URL en M01');
    urlInput.value = 'https://developer.mozilla.org:443/es/docs/Web?tema=http#estado';
    urlBtn.click();
    await waitFor('El inspector URL de M01 no respondió', () => urlOut.textContent.includes('developer.mozilla.org'));
    check('HTML/CSS: el inspector URL interactivo de M01 descompone esquema, host y ruta',
        urlOut.textContent.includes('https:') && urlOut.textContent.includes('/es/docs/Web'));

    // Verifica que course-resume.js haya guardado M01 y habilitado el enlace "Continuar".
    await go('HTML/index.html');
    await waitFor('No se activó el enlace de reanudación en el portal HTML', () => {
        const resume = get('#courseResumeLink');
        return resume && !resume.hidden && resume.getAttribute('href')?.includes('01-introduccion-al-desarrollo-web');
    });
    check('HTML: course-resume.js activa el enlace para continuar en M01', true);

    // 3. Visor de Documentación: apunte M01 con un único <h1> (HC-012).
    await go('HTML/Documentacion/index.html?doc=01-introduccion-al-desarrollo-web.md');
    await waitFor('No se cargó el apunte M01 en el visor Markdown', () => get('#docContent h2'));
    check('HTML/CSS: Documentacion/index.html mantiene un único <h1> tras renderizar Markdown',
        getAll('h1').length === 1 && get('#docTitle')?.textContent.includes('01'));

    // 4. Centro de Laboratorios: distribución horizontal y simuladores.
    await go('HTML/Laboratorios/index.html');
    await waitFor('No se cargó el centro de laboratorios', () => getAll('.hc-horizontal-grid .hc-card-panel').length === 6);
    get('#labDomainInput').value = 'curso.local';
    get('#labClientServerBtn').click();
    await waitFor('El laboratorio 1 no generó salida', () => get('#labClientServerOut').textContent.includes('curso.local'));
    get('#labUrlBtn').click();
    await waitFor('El laboratorio 2 no generó salida', () => get('#labUrlOut').textContent.includes('Esquema'));
    check('HTML/CSS: 6 laboratorios horizontales y simuladores interactivos operativos', true);

    // 5. Ejercicios M01: índice, 4 niveles de pistas, solución separada y verificación.
    await go('HTML/Ejercicios/index.html');
    check('HTML: índice de ejercicios incluye los 2 de M01',
        Boolean(get('a[href="Fundamentos/01-introduccion-web/index.html"]')) &&
        Boolean(get('a[href="Fundamentos/02-url-http-y-devtools/index.html"]')));

    await go('HTML/Ejercicios/Fundamentos/01-introduccion-web/index.html');
    check('HTML: Ejercicio 01 M01 tiene pistas y solucionario separado',
        getAll('.hc-hints-list details').length >= 4 && Boolean(get('[data-hc-solution]')));

    // 6. Evaluación acreditable M01 y persistencia en localStorage.
    await go('HTML/Evaluaciones/fundamentos.html');
    const answers = { q1: 'a', q2: 'a', q3: 'b', q4: 'b', q5: 'a', q6: 'a' };
    for (const [name, value] of Object.entries(answers)) {
        const radio = get(`input[name="${name}"][value="${value}"]`);
        if (!radio) throw new Error('Falta opción ' + name + '=' + value);
        radio.checked = true;
    }
    get('#hcEvalForm').dispatchEvent(new (browser().Event)('submit', { bubbles: true, cancelable: true }));
    await waitFor('La evaluación M01 no mostró resultado aprobado', () =>
        get('#hcEvalFeedback')?.textContent.includes('6/6'));
    check('HTML/CSS: evaluación M01 califica 6/6 y guarda estado acreditado',
        browser().localStorage.getItem('hc_assessments')?.includes('"passed":true'));

    const evidenceBoxes = getAll('[data-hc-evidence]');
    check('HTML/CSS: evaluación Fundamentos exige 8 evidencias prácticas además de la teoría',
        evidenceBoxes.length === 8);
    evidenceBoxes[0].checked = true;
    evidenceBoxes[0].dispatchEvent(new (browser().Event)('change', { bubbles: true }));
    await waitFor('No se actualizó el contador de evidencias prácticas', () =>
        get('#hcEvidenceStatus')?.textContent.includes('1/8'));
    check('HTML/CSS: persistencia de evidencias prácticas en hc_practice_evidence',
        browser().localStorage.getItem('hc_practice_evidence')?.includes('"1":true'));

    await navigate(() => get('a[href="index.html"]').click());
    await waitFor('El índice de evaluaciones no reflejó la acreditación guardada', () =>
        get('[data-hc-assessment-result="m01-fundamentos"]')?.textContent.includes('Teoría aprobada (6/6)'));
    check('HTML/CSS: Evaluaciones/index.html muestra la acreditación persistida', true);

    // 7. Proyectos y entrega acumulativa M01 + Curso CSS independiente.
    await go('HTML/Proyectos/index.html');
    check('HTML: PROYECTOS/index.html usa <main> y enlaza el portafolio M01',
        Boolean(get('main')) && Boolean(get('a[href*="01-portafolio-entorno-inicial"]')));
    await go('HTML/Proyectos/Fundamentos/01-portafolio-entorno-inicial/index.html');
    check('HTML: ficha del proyecto acumulativo M01 accesible',
        Boolean(get('h1')) && Boolean(get('a[href="rubrica.json"]')));

    await go('CSS/index.html');
    await waitFor('No se cargó el portal de CSS', () => getAll('.hc-planned-card').length >= 24);
    check('CSS: el portal distingue tarjetas CSS azul y los 24 módulos planificados',
        Boolean(get('[data-tech="css"]')) && getAll('.hc-planned-card').length === 24);
    await go('CSS/Documentacion/index.html?doc=CSS.md');
    await waitFor('No se cargó el visor Markdown de CSS', () => get('#docContent h2'));
    check('CSS: Documentacion/index.html mantiene un único <h1> tras renderizar Markdown',
        getAll('h1').length === 1);

    await go('CSS/Laboratorios/index.html');
    await waitFor('No se cargó el centro de laboratorios CSS', () => getAll('.hc-horizontal-grid .hc-card-panel').length === 3);
    get('#cssLabBoxBtn').click();
    await waitFor('El laboratorio Box Model CSS no respondió', () => get('#cssLabBoxOut')?.textContent.includes('240 px'));
    get('#cssLabSpecBtn').click();
    await waitFor('El laboratorio Especificidad CSS no respondió', () => get('#cssLabSpecOut')?.textContent.includes('Especificidad'));
    check('CSS: centro de laboratorios horizontal y simuladores operativos', true);
};
