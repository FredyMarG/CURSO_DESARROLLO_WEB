// Usa el navegador del recorrido principal para verificar el curso como lo abre un estudiante.
module.exports = async function visitGit({ go, page, browser, frame, check, waitFor, navigate }) {
    const course = 'GIT y GITHUB/';
    const get = selector => page().querySelector(selector);
    const click = selector => get(selector).click();
    const value = (selector, text, type = 'input') => {
        const input = get(selector);
        input.value = text;
        input.dispatchEvent(new (browser().Event)(type, { bubbles: true }));
    };
    const submit = form => get(form).dispatchEvent(new (browser().Event)('submit', { bubbles: true, cancelable: true }));
    const read = selector => get(selector).textContent;
    const overflows = [];
    const pathOf = link => link ? decodeURIComponent(new URL(link.href).pathname) : null;

    /** Calcula el contraste de dos colores RGB opacos serializados por Chrome. */
    function contrast(foreground, background) {
        const luminance = color => {
            const channels = color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(value => Number(value) / 255);
            const linear = channels.map(value => value <= 0.04045
                ? value / 12.92
                : ((value + 0.055) / 1.055) ** 2.4);
            return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
        };
        const colors = [luminance(foreground), luminance(background)];
        return (Math.max(...colors) + 0.05) / (Math.min(...colors) + 0.05);
    }

    /** Comprueba los estilos calculados de los campos de entrada sobre sus fondos sólidos. */
    function checkTextField(label, selector) {
        const input = get(selector);
        input.focus();
        const style = browser().getComputedStyle(input);
        const placeholder = browser().getComputedStyle(input, '::placeholder');
        check('Git: ' + label + ' tiene foco visible', page().activeElement === input &&
            style.outlineStyle === 'solid' && Number.parseFloat(style.outlineWidth) >= 2 &&
            contrast(style.outlineColor, style.backgroundColor) >= 3);
        check('Git: ' + label + ' tiene texto de ejemplo legible', placeholder.opacity === '1' &&
            contrast(placeholder.color, style.backgroundColor) >= 4.5);
    }

    /** Comprueba las posiciones reales sin depender de cómo Chrome serializa las pistas CSS. */
    function checkAssessmentColumns(label, container, selector, columns) {
        const cards = [...container.querySelectorAll(selector)].map(node => node.getBoundingClientRect());
        const nextRow = (first, second) => second.top >= first.bottom - 1;
        const correct = cards.every((card, index) => {
            if (!index) return true;
            const previous = cards[index - 1];
            return columns === 2 && index % 2 === 1
                ? Math.abs(card.top - previous.top) < 1 && card.left >= previous.right
                : nextRow(previous, card);
        });
        const oddFillsRow = columns === 1 || cards.length % 2 === 0 ||
            Math.abs(cards.at(-1).width - cards[0].width - cards[1].width -
                (cards[1].left - cards[0].right)) < 1;
        check('Git: ' + label + ' tiene ' + columns + ' columna(s) de preguntas', cards.length >= 3 && correct && oddFillsRow);
    }

    await go('index.html?filter=git');
    const githubMark = get('.card .tech-icon img[src$="/github.svg"]');
    check('Git: el portal utiliza la imagen local de GitHub', githubMark?.alt === '' &&
        new URL(githubMark.src).origin === browser().location.origin);
    for (const name of ['git', 'github', 'html5', 'css3', 'js', 'node']) {
        const icon = new (browser().Image)();
        icon.src = 'RESOURCES%20COURSE/assets/icons/' + name + '.svg';
        await icon.decode();
        const canvas = page().createElement('canvas');
        canvas.width = canvas.height = 64;
        const pixels = canvas.getContext('2d');
        pixels.drawImage(icon, 0, 0, 64, 64);
        const alpha = pixels.getImageData(0, 0, 64, 64).data;
        check('Git: marca local ' + name + ' cuadrada, visible y con margen transparente',
            icon.naturalWidth === icon.naturalHeight && icon.naturalWidth > 0 &&
            [3, 255, 16131, 16383].every(index => alpha[index] === 0) &&
            alpha.some((value, index) => index % 4 === 3 && value === 255));
    }

    /** Comprueba la tarjeta de referencia con los estilos y la fuente realmente resueltos por Chrome. */
    async function checkCourseCard(label) {
        const badge = [...page().querySelectorAll('.academy-card-heading > .academy-card-label')]
            .find(item => item.textContent.trim() === label);
        const title = badge?.parentElement.querySelector('.academy-card-title');
        await page().fonts.ready;
        const style = badge && browser().getComputedStyle(badge);
        check('Git: tipografía local y cápsula de ' + label,
            style?.fontFamily.includes('Outfit') && style.borderTopStyle === 'solid' &&
            style.borderTopColor === style.color && Number.parseInt(style.borderRadius, 10) >= 12 &&
            title && browser().getComputedStyle(title).fontFamily.includes('Outfit') &&
            [...page().fonts].some(font => font.family === 'Outfit' && font.status === 'loaded'));
    }

    /** Verifica que los controles conectan las fichas en el orden que se muestra en los índices. */
    function checkNeighbors(paths, index, label) {
        const before = get('.academy-hud a[title^="Anterior:"]');
        const after = get('.academy-hud a[title^="Siguiente:"]');
        check('Git: navegación de ' + label, pathOf(before) === (paths[index - 1] ?? null) &&
            (!paths[index + 1] || pathOf(after) === paths[index + 1]));
    }

    /** Comprueba el documento entero sin confundir el scroll previsto dentro de un ejemplo con desbordamiento de página. */
    async function responsive(name) {
        const ambient = browser().getComputedStyle(page().body); // Comprueba la cascada efectiva del documento real.
        check('Git: fondo ambiental uniforme en ' + name,
            ambient.backgroundColor === 'rgb(11, 16, 25)' &&
            ambient.backgroundImage.includes('radial-gradient') &&
            browser().getComputedStyle(page().body, '::before').maskImage.includes('constellation.svg'));
        for (const width of [320, 375, 390, 768, 1024, 1366, 1440, 1920]) {
            frame.style.width = width + 'px';
            await waitFor('Ancho de ' + name + ': ' + width, () => browser().innerWidth === width);
            const size = page().documentElement.scrollWidth;
            if (size <= width + 1) {
                check('Git: ' + name + ' sin desbordamiento a ' + width + ' px', true);
            } else {
                const nodes = [...page().querySelectorAll('body *')].map(element => {
                    const box = element.getBoundingClientRect();
                    return { box, name: element.id || element.getAttribute('class') || element.tagName };
                }).filter(({ box }) => box.right >= size - 1).slice(0, 8);
                const details = nodes.map(({ box, name }) => name + ' x=' + Math.round(box.left) + '→' + Math.round(box.right));
                overflows.push(name + ' a ' + width + ' px (' + size + ' px: ' + details.join(', ') + ')');
            }
        }
    }

    await go(course + 'index.html');
    const moduleCards = [...page().querySelectorAll('section ol a')];
    const pages = moduleCards.map(link => link.getAttribute('href'));
    const moduleDestinations = moduleCards.map(link => link.href); // Resuelve destinos antes de salir del índice.
    check('Git: índice de 13 módulos', pages.length === 13);
    check('Git: ruta separada y niveles coherentes', Boolean(get('#ruta')) &&
        new Set([...page().querySelectorAll('.course-module-grid .course-level')].map(label => label.textContent)).size === 3);
    await go(course + 'Fundamentos/01-introduccion-y-configuracion/index.html?ref=marcador#labEditor');
    await waitFor('No cargó el módulo canónico 01', () =>
        browser().location.pathname.endsWith('/Fundamentos/01-introduccion-y-configuracion/index.html') && get('#labEditor'));
    check('Git: el módulo canónico conserva parámetros y fragmento',
        browser().location.search === '?ref=marcador' && browser().location.hash === '#labEditor');
    check('Git: M01 vincula la preparación del Proyecto 01 de Fundamentos',
        Boolean(get('.course-learning-guide a[href$="/01-repositorio-personal/index.html"]')));
    const simulatorField = (id, value) => {
        const field = page().getElementById(id); // Usa los eventos reales que escucha el simulador.
        field.value = value;
        field.dispatchEvent(new (browser().Event)('input', { bubbles: true }));
        field.dispatchEvent(new (browser().Event)('change', { bubbles: true }));
    };
    simulatorField('gitEmail', 'sin-arroba');
    check('Git M01: rechaza correo inválido', Boolean(read('#gitCfgWarn').trim()) && !read('#gitCfgOut').includes('sin-arroba'));
    simulatorField('gitName', 'Ana Practica');
    simulatorField('gitEmail', 'ana@example.invalid');
    simulatorField('gitBranch', 'master');
    check('Git M01: actualiza las órdenes y mantiene SSH separado',
        read('#gitCfgOut').includes('ana@example.invalid') && read('#gitCfgOut').includes('init.defaultBranch master') &&
        !read('#gitCfgOut').includes('ssh-keygen') && read('#gitSshOut').includes('ssh-keygen'));
    for (const question of page().querySelectorAll('.jr-main-grid .quiz-question')) {
        question.querySelector('[data-opt]:not([data-opt="' + question.dataset.answer + '"])').click();
        check('Git M01: quiz informa una respuesta incorrecta', question.querySelector('.quiz-feedback').textContent.includes(question.dataset.err));
        click('.jr-main-grid .quiz-reset-btn');
        question.querySelector('[data-opt="' + question.dataset.answer + '"]').click();
        check('Git M01: quiz explica la respuesta correcta', question.querySelector('.quiz-feedback').textContent.includes(question.dataset.ok));
        click('.jr-main-grid .quiz-reset-btn');
    }
    await go(course + 'Laboratorios/Fundamentos/02-lab-configuracion/index.html');
    Object.defineProperty(browser().navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject() } });
    click('.command .copy-btn');
    await waitFor('Git M01: el laboratorio no ofrece selección manual', () => read('#copy-state').includes('Comando seleccionado'));
    check('Git M01: la selección manual contiene la orden completa',
        browser().getSelection().toString() === read('.command code'));
    delete browser().navigator.clipboard;
    for (const summary of page().querySelectorAll('main details > summary')) {
        summary.click();
        check('Git M01: se abre la ayuda del laboratorio', summary.parentElement.open);
    }
    await go(course + 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html');
    await waitFor('No cargó el ejercicio de configuración', () => get('main form input[type=text]'));
    const configSelects = [...page().querySelectorAll('main form select')];
    const configInputs = [...page().querySelectorAll('main form input[type=text]')];
    configSelects[0].value = 'Equipo A';
    configSelects[1].value = 'local';
    configSelects[2].value = 'Git rastrea el historial localmente; GitHub aloja remotos en la nube';
    configSelects[3].value = 'git -c user.name=Temporal config --get user.name';
    configSelects[4].value = 'Listar ~/.ssh para verificar si ya existen llaves';
    configInputs[0].value = 'git config --get user.name';
    configInputs[1].value = 'command -v git';
    configInputs[2].value = 'git config --global init.defaultBranch main';
    submit('main form');
    check('Git: el ejercicio rechaza la consulta que omite el origen', read('main form > [role=status]').includes('7 / 8'));
    configInputs[0].value = 'git config --show-scope --show-origin --get user.name';
    submit('main form');
    check('Git: el ejercicio acepta la consulta de origen con ámbito adicional', read('main form > [role=status]').includes('8 / 8'));
    await navigate(() => browser().location.reload());
    check('Git: el ejercicio de configuración recuerda la aprobación',
        read('main form > [role=status]').includes('Ya verificaste este ejercicio'));
    click('main form > button[type=button]');
    check('Git: reiniciar el ejercicio de configuración limpia el campo de comando',
        get('main form input[type=text]').value === '' && read('main form > [role=status]').includes('Estado inicial'));
    await go(course + 'index.html');
    await checkCourseCard('Índice');
    await responsive('índice');
    await go(course + 'Documentacion/index.html');
    await checkCourseCard('Documentación');
    // El navegador headless no presenta el diálogo de permisos. Simula ambos resultados del portapapeles.
    const writeClipboard = () => Promise.resolve();
    Object.defineProperty(browser().navigator, 'clipboard', { configurable: true, value: { writeText: writeClipboard } });
    const copyExample = get('#docContent .copy-btn');
    copyExample.focus();
    copyExample.click();
    await waitFor('El visor no publicó el resultado de copia', () =>
        read('#docCopyStatus') === 'Código copiado.');
    check('Git: el visor anuncia el resultado de copia sin desplazar el foco',
        get('#docCopyStatus').getAttribute('role') === 'status' && page().activeElement === copyExample);
    Object.defineProperty(browser().navigator, 'clipboard', { configurable: true, value: { writeText: () => Promise.reject() } });
    copyExample.click();
    await waitFor('El visor no ofreció copiar manualmente', () => read('#docCopyStatus').startsWith('Código seleccionado.'));
    // El texto de Selection puede incorporar saltos de presentación de un pre según el navegador.
    // Los límites y el texto de Range verifican el contenido exacto sin aceptar nodos vecinos.
    const selectedCode = copyExample.nextElementSibling.querySelector('code');
    const expectedRange = page().createRange();
    expectedRange.selectNodeContents(selectedCode);
    const selection = browser().getSelection();
    const selectedRange = selection.rangeCount ? selection.getRangeAt(0) : null;
    check('Git: el respaldo selecciona solo el código del ejemplo',
        Boolean(selectedRange) && selectedRange.toString() === selectedCode.textContent &&
        selectedRange.compareBoundaryPoints(0, expectedRange) === 0 &&
        selectedRange.compareBoundaryPoints(2, expectedRange) === 0);
    delete browser().navigator.clipboard;
    // Una copia pendiente no debe anunciar resultados cuando se abre otra guía.
    let rejectOldCopy;
    Object.defineProperty(browser().navigator, 'clipboard', { configurable: true, value: { writeText: () => new Promise((resolve, reject) => { rejectOldCopy = reject; }) } });
    copyExample.click();
    const otherDoc = get('#docList button:not([aria-current])');
    otherDoc.click();
    rejectOldCopy(new Error('permiso denegado'));
    await Promise.resolve();
    await Promise.resolve();
    check('Git: cambiar de apunte invalida una copia pendiente', read('#docCopyStatus') === '');
    delete browser().navigator.clipboard;
    const documents = [...page().querySelectorAll('#docList button')].map(button => button.querySelector('strong').textContent);
    check('Git: 13 guías en el visor', documents.length === 13);
    checkTextField('buscador de apuntes', '#docSearch');
    const secondDoc = page().querySelectorAll('#docList button')[1];
    secondDoc.focus();
    secondDoc.click();
    check('Git: cambiar de apunte conserva el foco en el selector activo',
        page().activeElement === get('#docList [aria-current="true"]'));
    let tables = 0;
    let diagrams = 0;
    const normalized = text => text.replace(/\s+/g, '');
    for (const name of documents) {
        const button = [...page().querySelectorAll('#docList button')]
            .find(candidate => normalized(candidate.querySelector('strong')?.textContent || '') === normalized(name));
        if (!button) throw new Error('No aparece la guía ' + name);
        button.click();
        await waitFor('No se seleccionó ' + name, () => normalized(read('#docTitle')) === normalized(name));
        check('Git: lectura y código de ' + name, Boolean(get('#docContent pre code')));
        check('Git: cabecera principal única y ancla histórica en ' + name,
            page().querySelectorAll('h1').length === 1 && get('#docContent h2#s-1') !== null);
        tables += get('#docContent table') ? 1 : 0;
        diagrams += get('#docContent .mermaid ul li') ? 1 : 0;
        await responsive('visor de ' + name);
    }
    check('Git: el visor presenta tablas y diagramas', tables > 0 && diagrams === 13);
    await go(course + 'Documentacion/index.html?doc=RESOLUCION%20DE%20CONFLICTOS.md');
    const linkedExercise = get('#docContent a[href$="/09-resolucion-de-conflictos/index.html"]');
    check('Git: el apunte enlaza con el ejercicio 09 respetando el prefijo de publicación',
        linkedExercise?.textContent.includes('Ejercicio 09') &&
        pathOf(linkedExercise).endsWith('/GIT y GITHUB/Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html'));
    await navigate(() => linkedExercise.click());
    check('Git: el enlace del apunte abre la ficha con su número actual', read('.academy-exercise-badge').includes('EJERCICIO 09'));
    for (const [index, href] of pages.entries()) {
        await go(course + href);
        await waitFor('Falta la práctica del módulo ' + (index + 1), () => get('[data-git-lesson] h3'));
        const practice = get('[data-git-lesson]');
        const quiz = get('.jr-main-grid .quiz-container');
        const related = get('[data-git-lesson] .git-lesson-related');
        check('Git: práctica inmediatamente antes de la evaluación del módulo ' + (index + 1),
            practice.nextElementSibling?.contains(quiz));
        check('Git: acceso al ejercicio real sin flecha en el módulo ' + (index + 1),
            pathOf(related)?.includes('/Ejercicios/') &&
            ['::before', '::after'].every(pseudo => browser().getComputedStyle(related, pseudo).content === 'none'));
        const number = browser().getComputedStyle(get('.git-lesson-actions button'), '::before');
        check('Git: numeración de dos dígitos indivisible del módulo ' + (index + 1),
            number.content.includes('decimal-leading-zero') && number.whiteSpace === 'nowrap' && number.flexShrink === '0');
        for (const [width, columns] of [[320, 1], [390, 1], [1366, 2], [1440, 2]]) {
            frame.style.width = width + 'px';
            await waitFor('Disposición del módulo ' + (index + 1), () => browser().innerWidth === width);
            checkAssessmentColumns('evaluación del módulo ' + (index + 1) + ' a ' + width + ' px', quiz, ':scope > .quiz-question', columns);
            const heading = practice.querySelector('.git-lesson-heading').getBoundingClientRect();
            const goal = practice.querySelector('.git-lesson-goal').getBoundingClientRect();
            check('Git: disposición de práctica del módulo ' + (index + 1) + ' a ' + width + ' px',
                columns === 2 ? goal.left >= heading.right && Math.abs(goal.top - heading.top) < 1 : goal.top >= heading.bottom);
            const options = [...quiz.querySelector('.quiz-options').children].map(node => node.getBoundingClientRect());
            check('Git: respuestas verticales del módulo ' + (index + 1) + ' a ' + width + ' px',
                options.slice(1).every((option, index) => option.top >= options[index].bottom));
        }
        check('Git: el módulo ' + (index + 1) + ' expone requisitos y práctica asociada',
            Boolean(get('.course-learning-guide a')) && get('.course-learning-guide').getClientRects().length > 0 &&
            read('.course-learning-guide').includes('Antes:'));
        const before = read('[data-git-lesson] h3');
        click('[data-git-lesson] > div button');
        check('Git: transición del módulo ' + (index + 1),
            read('[data-git-lesson] h3') !== before && Boolean(read('[data-git-lesson] [role=status]')));
        // Recorre las decisiones de cada paso hasta que avance el contador o se agoten las opciones.
        const options = [...practice.querySelectorAll('.git-lesson-actions button')];
        const totalSteps = Number(read('.git-lesson-progress').split(' de ')[1]?.split(' ')[0]);
        for (let attempt = 0; attempt < totalSteps && options.some(option => !option.disabled); attempt++) {
            const current = read('.git-lesson-progress');
            for (const option of options) {
                option.focus();
                option.click();
                if (read('.git-lesson-progress') !== current) break;
            }
        }
        check('Git: práctica completada y foco en el ejercicio del módulo ' + (index + 1),
            options.length > 0 && options.every(option => option.disabled) && page().activeElement === related &&
            read('.git-lesson-goal') === 'Práctica guiada completada.');
        await navigate(() => browser().location.reload());
        const refreshedOptions = [...page().querySelectorAll('.git-lesson-actions button')];
        check('Git: la práctica completada persiste en el módulo ' + (index + 1),
            refreshedOptions.length === options.length && refreshedOptions.every(option => option.disabled));
        click('.git-lesson-reset');
        check('Git: reinicio y anuncio de la práctica del módulo ' + (index + 1),
            read('.git-lesson-progress').startsWith('0 de') &&
            read('.git-lesson-feedback').includes('Estado inicial restaurado.') &&
            refreshedOptions.every(option => !option.disabled));
        // La interfaz unificada (slides-engine + course-polish) mueve la teoría al carrusel y deja portada, laboratorio y quiz visibles en los 13 módulos.
        const slides = [...page().querySelectorAll('.jr-doc-slide')];
        check('Git: posición del carrusel anunciable en el módulo ' + (index + 1),
            get('#jrSlideInd')?.getAttribute('role') === 'status' &&
            read('#jrSlideInd').startsWith('Diapositiva '));
        check('Git: portada del módulo ' + (index + 1), Boolean(get('.jr-hero h1')?.textContent.trim()));
        const moduleNav = get('nav[aria-label="Navegación entre módulos"]'); // Comprueba las transiciones declaradas en el registro.
        const topModuleNav = get('nav[aria-label="Navegación superior del módulo"]');
        const moduleLinks = [...moduleNav.querySelectorAll('a')];
        const topModuleLinks = [...topModuleNav.querySelectorAll('.jr-nav-right a')]; // Separa la navegación del módulo del selector tecnológico.
        const expectedLabels = [
            ...(index > 0 ? ['Anterior'] : []),
            'Portal principal',
            'Portal del curso',
            'Documentación',
            'Ejercicios',
            'Laboratorios',
            'Siguiente'
        ];
        const previousModule = moduleLinks.find(link => link.textContent.trim() === 'Anterior');
        const nextModule = moduleLinks.find(link => link.textContent.trim() === 'Siguiente');
        const hasNavIcons = links => links.every(l => Boolean(l.querySelector('svg, img, .academy-nav-symbol, .academy-lab-mark')));
        check('Git: anterior y siguiente del módulo ' + (index + 1),
            previousModule?.href === moduleDestinations[index - 1] &&
            nextModule?.href === (moduleDestinations[index + 1] || new URL('../../Ejercicios/Fundamentos/01-configuracion-de-git/index.html', moduleDestinations[0]).href) &&
            moduleLinks.map(l => l.textContent.trim()).join('|') === [...expectedLabels.slice(0, -1), 'Índice de proyectos', 'Siguiente'].join('|') &&
            moduleLinks.some(l => l.textContent.trim() === 'Índice de proyectos' && pathOf(l) === '/curso/' + course + 'Proyectos/index.html') &&
            topModuleLinks.map(l => l.textContent.trim()).join('|') === expectedLabels.join('|') &&
            hasNavIcons(moduleLinks) &&
            hasNavIcons(topModuleLinks));
        check('Git: presentación ' + (index + 1) + ' permite recorrer varias láminas de teoría', slides.length >= 2);
        for (const [step, slide] of slides.entries()) {
            check('Git: módulo ' + (index + 1) + ', teoría ' + (step + 1),
                get('.jr-doc-slide.active') === slide && Boolean(slide.querySelector('h2')?.textContent.trim()));
            if (step < slides.length - 1) click('#jrNextBtn');
        }
        click('#jrPrevBtn');
        check('Git: módulo ' + (index + 1) + ' vuelve a la lámina anterior',
            get('.jr-doc-slide.active') === slides.at(-2));
        const question = get('.jr-main-grid .quiz-question');
        const answer = question.querySelector('[data-opt="' + question.dataset.answer + '"]');
        answer.click();
        check('Git: módulo ' + (index + 1) + ' corrige su pregunta interactiva',
            question.querySelector('.quiz-feedback').textContent.includes(question.dataset.ok));
        click('.jr-main-grid .quiz-reset-btn');
        check('Git: módulo ' + (index + 1) + ' permite repetir su evaluación',
            !answer.disabled && !question.querySelector('.quiz-feedback').textContent);
        const preview = get('#labPreview');
        if (preview) check('Git: vista previa del módulo ' + (index + 1) + ' queda en un origen aislado',
            preview.sandbox.contains('allow-scripts') && !preview.sandbox.contains('allow-same-origin'));
        const preset = get('[data-git-initial-example]');
        if (preset) {
            const editor = get('#labEditor');
            const initial = editor.defaultValue;
            editor.value = 'Edición temporal de prueba';
            preset.click();
            const presetRestores = Boolean(initial) && editor.value === initial;
            editor.value = 'Otra edición de prueba';
            click('.lab-reset-btn');
            check('Git: el preset inicial del módulo ' + (index + 1) + ' recupera el ejemplo único',
                presetRestores && editor.value === initial);
        }
        await responsive('módulo ' + (index + 1));
    }
    await go(course + 'index.html');
    const progressLabels = [...page().querySelectorAll('[data-course-progress]')].map(label => label.textContent);
    check('Git: la ruta refleja lectura en progreso en módulos unificados',
        progressLabels[0] === 'En progreso' && progressLabels[9] === 'En progreso' &&
        progressLabels[12] === 'En progreso');
    const resume = get('[data-git-resume]');
    check('Git: el curso continúa en el último módulo visitado',
        !resume.hidden && pathOf(resume).endsWith('/Avanzado/13-funcionamiento-interno/index.html'));

    await go(course + 'Fundamentos/02-primer-repositorio-y-commits/index.html');
    click('#simEditBtn');
    click('#simAddBtn');
    click('#simEditBtn');
    check('Git: la demostración distingue la versión en disco de la preparada', read('#simRepoState').includes('MM index.html'));
    click('#simCommitBtn');
    check('Git: confirmar no borra la edición posterior', read('#simRepoState').includes('Estado corto:  M index.html'));

    await go(course + 'Fundamentos/03-repositorios-remotos-y-github/index.html');
    click('#remTeamCommit');
    click('#remLocalCommit');
    click('#remPush');
    check('Git: la demostración remota detecta el push rechazado', read('#remStage').includes('non-fast-forward'));
    click('#remFetch');
    click('#remPush');
    check('Git: descargar referencias todavía exige integrar', read('#remStage').includes('non-fast-forward'));
    // La divergencia se diagnostica en M03 sin modificar ninguna de las tres puntas.
    const divergentRefs = read('#remStage').split('\n').slice(0, 3).join('\n');
    click('#remPull');
    check('Git M03: avance rápido rechaza divergencia sin mover referencias',
        read('#remStage').includes('no hay avance rápido') &&
        read('#remStage').split('\n').slice(0, 3).join('\n') === divergentRefs);
    click('#remPush');
    check('Git M03: la publicación sigue rechazada después de diagnosticar', read('#remStage').includes('non-fast-forward'));

    // En una visita nueva solo avanza el otro clon, por lo que la integración sí es posible.
    await go(course + 'Fundamentos/03-repositorios-remotos-y-github/index.html');
    click('#remTeamCommit');
    click('#remFetch');
    click('#remPull');
    check('Git M03: integra por avance rápido cuando solo avanzó el remoto', read('#remStage').includes('Avance rápido'));
    click('#remLocalCommit');
    click('#remPush');
    check('Git M03: publica un commit local sobre el historial integrado', read('#remStage').includes('El remoto simulado avanzó'));

    await go(course + 'Intermedio/08-pull-requests-y-colaboracion/index.html');
    check('Git: el borrador de PR no inventa pruebas aprobadas', read('#prPreview').includes('[ ]'));
    value('#prIssue', '0');
    check('Git: el borrador de PR omite un issue inválido',
        !read('#prPreview').includes('Closes #') && get('#prIssue').getAttribute('aria-invalid') === 'true');
    value('#prIssue', ' 25 ');
    check('Git: la validación del issue con espacios coincide con el patrón del campo',
        get('#prIssue').validity.patternMismatch && get('#prIssue').getAttribute('aria-invalid') === 'true' &&
        read('#prHint').includes('sin espacios') && !read('#prPreview').includes('Closes #'));
    value('#prIssue', '');
    check('Git: dejar vacío el issue opcional limpia el aviso sin añadir un cierre',
        !get('#prIssue').validity.patternMismatch && get('#prIssue').getAttribute('aria-invalid') === 'false' &&
        read('#prHint') === '' && !read('#prPreview').includes('Closes #'));
    value('#prIssue', '25');
    click('#prVerified');
    check('Git: el borrador distingue un resultado declarado y vincula el issue válido',
        read('#prPreview').includes('[x]') && read('#prPreview').includes('Closes #25'));

    await go(course + 'Fundamentos/04-ramas-y-merge/index.html');
    click('#brCommitFeat');
    click('#brFastForward');
    check('Git M04: avance rápido conserva el commit y su padre', /HEAD: main → c002/.test(read('#brOut')) && /Padres de HEAD: c001\n/.test(read('#brOut')));
    click('#brReset');
    click('#brCommitFeat');
    click('#brCommitMain');
    const branchRefs = read('#brOut').split('\n').slice(0, 4).join('\n');
    click('#brFastForward');
    check('Git M04: rechazo de avance rápido conserva ambas puntas', read('#brOut').includes('no hay avance rápido') && read('#brOut').split('\n').slice(0, 4).join('\n') === branchRefs);
    click('#brMerge');
    check('Git: la demostración de ramas conserva los dos padres', /Padres de HEAD: c003, c002/.test(read('#brOut')));

    await go(course + 'Intermedio/05-resolucion-de-conflictos/index.html');
    check('Git: la demostración de conflictos abre una fusión en pausa', read('#confPreview').includes('<<<<<<< HEAD'));
    click('[data-pick=both]');
    click('#confFinish');
    check('Git: editar un archivo todavía exige preparar la resolución', read('#confStatus').includes('sin resolver'));
    click('#confStage');
    click('#confFinish');
    check('Git: la resolución preparada conserva los padres de la fusión', read('#confStatus').includes('padres c004 y c003'));
    click('#confRestart');
    check('Git: el laboratorio de conflictos restaura el caso inicial', read('#confPreview').includes('<<<<<<< HEAD'));

    await go(course + 'Intermedio/06-deshacer-cambios-y-stash/index.html');
    click('[data-undo=mixed]');
    check('Git: reset mixed conserva el disco y actualiza el índice', read('#undoOut').includes('Disco: contenido del segundo commit') &&
        !read('#undoOut').includes('Índice: contenido del segundo commit'));
    click('[data-undo=revert]');
    check('Git: revert registra un tercer commit', read('#undoOut').includes('Historial: c003 ← c002 ← c001'));

    await go(course + 'Intermedio/07-rebase-e-historial-limpio/index.html');
    click('#rbMergeBtn');
    check('Git: comparar merge muestra dos padres', read('#rbOut').includes('c004 ← c003 y c002'));
    click('#rbRebaseBtn');
    check('Git: comparar rebase modifica la rama privada y conserva main',
        read('#rbOut').includes('main: c003') && read('#rbOut').includes('feat/api: c004') &&
        read('#rbOut').includes('c004 ← c003\n'));

    await go(course + 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html');
    await responsive('terminal interactiva');
    checkTextField('comando de la terminal simulada', '#cmdInput');
    checkTextField('filtro del diccionario de comandos', '#dictSearch');
    const runButton = browser().getComputedStyle(get('#cmdForm button[type="submit"]'));
    const gradientStops = runButton.backgroundImage.match(/rgb\([^)]*\)/g) || [];
    check('Git: Ejecutar conserva contraste en los extremos del degradado',
        gradientStops.length === 2 && gradientStops.every(stop => contrast(runButton.color, stop) >= 4.5));
    const terminal = cmd => { value('#cmdInput', cmd); submit('#cmdForm'); };
    click('#resetTerminal');
    terminal('git init');
    terminal('git add index.html');
    terminal('git add ruta-inexistente');
    check('Git: terminal conserva el índice al rechazar una ruta', read('#liveState').includes('Índice: index.html'));
    terminal('git add app.js');
    terminal('git commit -m "portada"');
    terminal('git switch -c feat/ui');
    terminal('git log');
    check('Git: la terminal completa cinco misiones', read('#missionCount') === '5/5');
    const resultLink = get('#winBanner a');
    check('Git: el resultado de la simulación dirige al reto con Git real',
        browser().getComputedStyle(get('#winBanner')).display !== 'none' &&
        read('#winBanner').includes('misiones del simulador') &&
        resultLink?.hash === '#reto-autonomo' && get('#reto-autonomo') !== null &&
        browser().getComputedStyle(resultLink).textDecorationLine.includes('underline') &&
        browser().getComputedStyle(resultLink).color === browser().getComputedStyle(get('#winBanner')).color);
    await navigate(() => browser().location.reload());
    check('Git: terminal conserva el progreso tras recargar', read('#missionCount') === '5/5');
    click('#resetTerminal');
    check('Git: reinicio de terminal', read('#missionCount') === '0/5');

    await go(course + 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html');
    click('[data-case="3"]');
    click('#verifyBtn');
    check('Git: la validación rechaza marcadores', get('#fb').classList.contains('err'));
    value('#editor', 'PORT=3000LOG_LEVEL=info');
    click('#verifyBtn');
    check('Git: la resolución add/add conserva dos variables en líneas distintas', get('#fb').classList.contains('err'));
    click('#pickBoth');
    click('#verifyBtn');
    check('Git: el conflicto add/add se resuelve', get('#fb').classList.contains('ok'));
    click('[data-case="4"]');
    click('#pickIn');
    click('#verifyBtn');
    check('Git: una resolución puede preparar la eliminación', /Eliminación verificada/.test(read('#fb')));
    click('#abortBtn');
    check('Git: abortar restaura ours', get('#editor').value === 'versión=2' && get('#editor').disabled);

    await go(course + 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html');
    for (const command of ['git stash push -u', 'git stash apply']) {
        value('#rescue-command', command);
        submit('#rescue-form');
    }
    check('Git: recuperación conserva el stash como respaldo', read('#rescue-feedback').includes('Objetivo verificado'));

    await go(course + 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html');
    for (const [id, action] of [['#c1', 'pick'], ['#c2', 'fixup'], ['#c3', 'squash'], ['#c4', 'drop']]) value(id, action);
    click('#checkRebase');
    check('Git: rebase conserva los cambios requeridos', get('#rbFb').classList.contains('ok') && read('#rebase-graph').includes('a101′'));
    value('#issueInput', 'Closes #35');
    for (const id of ['#chk1', '#chk2', '#chk3']) click(id);
    click('#checkPr');
    check('Git: el PR verifica el check de la revisión simulada', get('#prFb').classList.contains('ok'));
    value('#c4', 'pick', 'change');
    click('#checkPr');
    check('Git: cambiar el plan invalida la revisión antes de aprobar el PR', get('#prFb').classList.contains('err'));

    await go(course + 'Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html');
    const skip = [...page().querySelectorAll('#bisectList button')].find(button => button.textContent === 'Omitir' && !button.disabled);
    skip.click();
    check('Git: bisect registra revisiones omitidas e intentos', read('#bisectFeedback').includes('Intentos: 1'));
    click('#btnResetBisect');
    check('Git: bisect reinicia las marcas', !read('#bisectList').includes('[SKIP]'));
    click('#pick-conflict');
    check('Git: cherry-pick pausa la aplicación cuando hay conflicto', get('#pick-editor').value.includes('<<<<<<< HEAD'));
    value('#pick-editor', 'const permiso = true;\nconst version = 2;');
    click('#pick-continue');
    check('Git: cherry-pick verificado conserva la corrección y el permiso', read('#pick-progress').includes('Corrección recuperada'));

    await go(course + 'Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html');
    value('.scenario input', 'git restore --staged -- src/app.js otro.js');
    click('[data-check]');
    check('Git: diagnóstico rechaza argumentos sobrantes', read('[data-fb]').includes('no resuelve'));
    value('.scenario input', 'git restore --staged -- src/app.js');
    click('[data-check]');
    check('Git: diagnóstico acepta la recuperación acotada', read('[data-fb]').includes('Correcto'));
    value('.scenario:nth-of-type(4) input', 'git CAT-FILE -p HEAD');
    click('.scenario:nth-of-type(4) [data-check]');
    check('Git: diagnóstico rechaza un subcomando en mayúsculas', read('.scenario:nth-of-type(4) [data-fb]').includes('no resuelve'));
    value('.scenario:nth-of-type(4) input', 'git cat-file -p HEAD');
    click('.scenario:nth-of-type(4) [data-check]');
    check('Git: diagnóstico acepta cat-file con la sintaxis de Git', read('.scenario:nth-of-type(4) [data-fb]').includes('Correcto'));
    for (const [position, command] of [[2, 'git remote set-url origin "https://github.com/equipo/app.git"'],
        [3, 'git checkout -b rescate HEAD'], [4, 'git cat-file commit HEAD'],
        [5, 'git worktree add -b hotfix/practica "../hotfix-dir" HEAD']]) {
        const incident = '.scenario:nth-of-type(' + position + ')';
        value(incident + ' input', command);
        click(incident + ' [data-check]');
        check('Git: el incidente ' + position + ' acepta un comando equivalente', read(incident + ' [data-fb]').includes('Correcto'));
    }
    const incidentHelp = get('.scenario [data-sol]');
    incidentHelp.click();
    check('Git: la solución de incidente comunica su expansión', incidentHelp.getAttribute('aria-expanded') === 'true' &&
        !page().getElementById(incidentHelp.getAttribute('aria-controls')).hidden);

    await go(course + 'Ejercicios/index.html');
    const groups = [...page().querySelectorAll('main ol')];
    const exerciseCards = groups.flatMap(group => [...group.querySelectorAll('li a')]);
    const activityPaths = [...page().querySelectorAll('main section a')].map(pathOf);
    // El número visible se deriva del orden de estudio. Las carpetas mantienen sus nombres para conservar enlaces y progreso.
    const exerciseNumbers = ['01','02','03','04','04A','04B','04C','04D','04E','04F','05','05A','05B','05C','05D','05E','06','06A','06B','06C','06D','06E','06F', ...Array.from({length:15}, (_,i)=>String(i+7).padStart(2,'0'))]; // Conserva identificadores históricos y ampliaciones M02.
    check('Git: 38 ejercicios identificados por nivel',
        exerciseCards.length === 38 && groups.length === 3 && groups.every((group, index) =>
            group.start === [1, 7, 15][index] && group.lastElementChild.textContent.includes('Reto autónomo')) &&
        exerciseCards.every((link, index) => link.textContent.startsWith(exerciseNumbers[index] + '. ')));
    await responsive('índice de ejercicios');
    let worksheets = 0;
    for (const [index, link] of exerciseCards.entries()) {
        await go(course + 'Ejercicios/' + link.getAttribute('href'));
        const currentPath = pathOf(link);
        const number = exerciseNumbers[index];
        check('Git: ficha del ejercicio ' + number + ' muestra el número del índice',
            read('.academy-hud-title').includes(number + '. ') && read('.academy-exercise-badge').includes('EJERCICIO ' + number));
        checkNeighbors(activityPaths, activityPaths.indexOf(currentPath), 'ejercicio ' + number);
        if (get('[data-git-exercise]')) {
            await waitFor('Falta una ficha en ' + link.textContent, () => get('fieldset'));
            check('Git: controles, tres pistas y solucionario plegado en ' + link.textContent,
                get('[data-git-solution]')?.open === false && [...page().querySelectorAll('main form ~ details summary')]
                    .slice(0, 4).every((summary, index) => summary.textContent.startsWith((index + 1) + '. ')));
            worksheets += 1;
        }
        await responsive('ejercicio ' + number);
    }
    check('Git: se recorrieron 29 fichas de respuestas', worksheets === 29);
    await go(course + 'Evaluaciones/avanzado.html');
    await waitFor('Falta la evaluación', () => page().querySelectorAll('fieldset').length === 7);
    check('Git: evaluación integradora con solucionario separado', get('[data-git-solution]')?.open === false);
    checkNeighbors(activityPaths, activityPaths.length - 1, 'evaluación final');
    const nextCourse = get('.academy-hud a[title^="Siguiente:"]');
    check('Git: la evaluación final continúa al primer laboratorio Git',
        pathOf(nextCourse)?.endsWith('/GIT y GITHUB/Laboratorios/Fundamentos/01-lab-fundamentos/index.html'));
    await navigate(() => nextCourse.click());
    check('Git: el enlace abre el primer laboratorio', Boolean(get('#copy-state')));
    await go(activityPaths.at(-1));
    check('Git: regreso a la evaluación integradora', Boolean(get('[data-git-exercise="final"]')));
    // Usa respuestas independientes del banco de datos para comprobar también la puntuación y las alternativas enseñadas.
    const attempts = {
        fundamentos: ['La versión del índice', 'git diff --staged', 'Las referencias descargadas',
            ['Crear el archivo', 'Preparar la ruta', 'Confirmar el snapshot'], 'Avance rápido',
            'La terminal anterior conserva el PATH previo; se comprueba con command -v git',
            'Temporal y después Equipo', 'MM', 'git show :notas.txt', 'git rm --cached -- legacy.log', 'Permanece en el historial anterior', 'git remote -v', 'git branch -vv', 'git pull --ff-only', 'git branch docs', 'git switch --detach HEAD~1', '2', 'git branch -d feature'],
        intermedio: ['git add -- titulo.txt', 'Añadir un commit con revert', 'git stash apply',
            ['Revisión del cambio publicado', 'Checks requeridos de la misma revisión'], 'v2.5.0'],
        final: ['git restore --staged -- app.js', 'Hacer fetch e inspeccionar el grafo', 'git ls-files -u',
            ['Revocar y rotar', 'Revisar uso y alcance'], 'El primer error reproducible en el log del paso', '3.4.6', 'Un blob'],
    };
    await go(course + 'Evaluaciones/index.html');
    check('Git: el índice muestra tres evaluaciones pendientes en un perfil nuevo',
        [...page().querySelectorAll('[data-git-assessment-result]')].filter(result =>
            result.textContent === 'Pendiente de aprobación').length === 3);
    for (const [level, answers] of Object.entries(attempts)) {
        const path = '/Evaluaciones/' + (level === 'final' ? 'avanzado' : level) + '.html';
        await go(course + path.slice(1));
        const assessmentIndex = activityPaths.findIndex(activity => activity.endsWith(path));
        checkNeighbors(activityPaths, assessmentIndex, 'evaluación de ' + level);
        const fields = [...page().querySelectorAll('main form fieldset')];
        check('Git: evaluación de ' + level + ' tiene sus preguntas y un solucionario plegado',
            fields.length === answers.length && get('[data-git-solution]')?.open === false);
        for (const [width, columns] of [[320, 1], [1440, 2]]) {
            frame.style.width = width + 'px';
            await waitFor('Ancho de la evaluación de ' + level, () => browser().innerWidth === width);
            checkAssessmentColumns('evaluación de ' + level + ' a ' + width + ' px', get('main form'), ':scope > fieldset', columns);
            check('Git: evaluación de ' + level + ' sin desbordamiento a ' + width + ' px',
                page().documentElement.scrollWidth <= width + 1);
        }
        const score = 'main form > [role=status]';
        check('Git: el estado de ' + level + ' existe antes de enviar',
            browser().getComputedStyle(get(score)).display !== 'none' && get(score).textContent === '');
        submit('main form');
        const assessmentKey = 'curso_git_ficha_v1_' + level;
        check('Git: abrir o enviar en blanco no acredita ' + level, browser().localStorage.getItem(assessmentKey) === null);
        click('main form > button[type=button]');
        check('Git: se puede reiniciar la evaluación de ' + level, read(score).includes('Estado inicial'));
        fields.forEach((field, index) => {
            const answer = answers[index];
            const order = field.querySelector('ol');
            const options = [...field.querySelectorAll('input[type=checkbox]')];
            if (order) {
                // Subir cada paso hasta el comienzo, desde el último esperado hasta el primero, reproduce el orden final.
                for (const step of [...answer].reverse()) {
                    const entry = [...order.children].find(item => item.dataset.value === step);
                    const up = entry.querySelector('button');
                    while (entry.previousElementSibling) up.click();
                    up.click();
                    check('Git: reordenar una decisión conserva el foco', page().activeElement === up);
                }
                check('Git: reordenar indica su posición en la región viva',
                    field.querySelector('[role=status]').textContent.includes('Posición 1 de '));
            } else if (options.length) {
                for (const option of options) if (answer.includes(option.value)) option.click();
            } else {
                field.querySelector('input, select').value = answer;
            }
        });
        click('main form > button[type=submit], main form > button:not([type])');
        check('Git: aprobación objetiva de ' + level,
            read(score).includes(answers.length + ' / ' + answers.length) &&
            browser().localStorage.getItem(assessmentKey) === 'completado');
        await navigate(() => browser().location.reload());
        check('Git: persiste la aprobación de ' + level,
            read(score).includes('aprobado anteriormente'));
    }
    await go(course + 'Evaluaciones/index.html');
    check('Git: el índice recupera las tres aprobaciones locales',
        [...page().querySelectorAll('[data-git-assessment-result]')].filter(result =>
            result.textContent === 'Aprobada').length === 3);

    await go('index.html?filter=ejercicios');
    const portalExercises = [...page().querySelectorAll('#portalContent a.card')]
        .filter(link => pathOf(link).includes('/GIT y GITHUB/Ejercicios/'));
    const shownExercises = [...page().querySelectorAll('#portalContent a.card')].map(pathOf)
        .filter(path => /\/GIT y GITHUB\/(Ejercicios|Evaluaciones)\//.test(path));
    check('Git: el portal y el índice ofrecen las mismas actividades en orden progresivo',
        JSON.stringify(shownExercises) === JSON.stringify(activityPaths));
    check('Git: el portal muestra la numeración histórica y ampliaciones', portalExercises.length === 38 &&
        portalExercises.every((link, index) => link.querySelector('.card-title').textContent.trim()
            .startsWith(exerciseNumbers[index] + '. ')));

    await go(course + 'Proyectos/index.html');
    const projectCards = [...page().querySelectorAll('a.card')];
    const projectPaths = projectCards.map(pathOf);
    check('Git: el contador público coincide con el catálogo de proyectos',
        Number(read('.section-title .count')) === projectCards.length);
    const projectNumbers = Array.from({length:14},(_,i)=>String(i+1).padStart(2,'0')); // Identidades estables, orden por nivel.
    check('Git: catorce proyectos en orden curricular',
        projectCards.length === 14 && projectCards.every((link, index) =>
            link.querySelector('.card-title').textContent.startsWith(projectNumbers[index] + '. ')));
    check('Git: Portal del curso en exhibición usa su marca tecnológica', [...page().querySelectorAll('[data-exhibition-continuation] a')].some(link => link.textContent.trim() === 'Portal del curso' && link.querySelector('img.course-tech-mark')?.src.endsWith('/assets/icons/git.svg')));
    check('Git: exhibición continúa al primer módulo HTML', [...page().querySelectorAll('[data-exhibition-continuation] a')].some(link => pathOf(link)?.includes('/HTML/Fundamentos/01-')));
    await responsive('índice de proyectos');
    for (const [index, link] of projectCards.entries()) {
        await go(course + 'Proyectos/' + link.getAttribute('href'));
        const number = projectNumbers[index];
        checkNeighbors(projectPaths, index, 'proyecto ' + number);
        check('Git: proyecto ' + number + ' alinea título, encabezado y rúbrica',
            page().title.includes(number) && (read('main h1').includes(number) || [...page().querySelectorAll('main .academy-exercise-badge, main .git-exercise-badge')].some(badge => new RegExp('PROYECTO\\s+' + number + '(?:\\s|$)', 'i').test(badge.textContent))) &&
            Boolean(get('main a[href="rubrica.json"]')));
        if (['02','03','04','05','06','07'].includes(number)) {
            const evidence = get('[data-project-evidence]'); // Comprueba el componente real de registro.
            check('Git: proyecto ' + number + ' ofrece cuatro criterios y bitácora', evidence?.querySelectorAll('input[type=checkbox]').length === 4 && Boolean(evidence.querySelector('textarea')));
            evidence.querySelector('input').checked = true;
            evidence.querySelector('textarea').value = 'Salida ficticia de prueba';
            evidence.querySelector('button[type=submit]').click();
            check('Git: proyecto ' + number + ' guarda evidencias', evidence.querySelector('[role=status]').textContent.includes('Registro guardado'));
            await go(course + 'Proyectos/' + link.getAttribute('href'));
            check('Git: proyecto ' + number + ' recupera su evidencia', get('[data-project-evidence] input').checked && get('[data-project-evidence] textarea').value === 'Salida ficticia de prueba');
            get('[data-project-evidence] button[type=reset]').click();
        }
        await responsive('proyecto ' + number);
    }
    await go('index.html?filter=proyectos');
    const shownProjects = [...page().querySelectorAll('#portalContent a.card')].map(pathOf)
        .filter(path => path.includes('/GIT y GITHUB/Proyectos/') && !path.endsWith('/Proyectos/index.html'));
    check('Git: el portal ofrece los catorce proyectos del índice',
        JSON.stringify(shownProjects) === JSON.stringify(projectPaths));

    await go(course + 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html');
    await responsive('inspector antes de editar');
    value('#igRules', '*.log\n!src/local.log');
    check('Git: inspector excluye por regla y conserva rastreo previo', read('#igResults').includes('debug.logRastreado'));
    value('#ccType', 'feat!');
    value('#ccDesc', 'cambia contrato');
    check('Git: el inspector sugiere MAJOR y genera notas', read('#ccOut').includes('MAJOR') && read('#ccOut').includes('Sin publicar'));
    await responsive('inspector');

    await go(course + 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html');
    click('#btnRelease');
    check('Git: el simulador de flujo rechaza publicar sin integración', read('#gfLog').includes('Integra una funcionalidad'));
    click('#btnFeat');
    click('#btnMergeFeat');
    click('#btnRelease');
    click('#btnHotfix');
    const flowLog = read('#gfLog');
    if (!/v1\.1\.0→c\d+.*v1\.1\.1→c\d+/s.test(flowLog)) throw new Error('Git Flow: ' + flowLog);
    check('Git: release y hotfix etiquetan revisiones', true);
    value('#flow-policy', 'trunk', 'change');
    click('#btnFeat');
    check('Git: el escenario trunk registra un cambio en main', read('#lMain').includes('cambio pequeño'));
    await responsive('simulador de políticas');

    const workflow = async (path, type) => {
        await go(course + 'Proyectos/' + path + '/index.html');
        const host = '[data-git-workflow]';
        await waitFor('Falta el tablero del proyecto', () => get(host + ' form select'));
        const action = (role, operation, input = '') => {
            const [roleSelect, actionSelect] = page().querySelectorAll(host + ' select');
            roleSelect.value = role;
            actionSelect.value = operation;
            value(host + ' input', input);
            submit(host + ' form');
        };
        action('Líder', 'init');
        action('Líder', 'issue', 'Cambiar versión');
        action('Líder', 'assign');
        action('Autor', 'branch');
        action('Autor', 'edit', 'const version = 2;');
        action('Autor', 'stage');
        action('Autor', 'commit', 'feat: cambiar versión');
        action('Autor', 'push');
        action('Autor', 'request');
        action('Líder', 'merge');
        check('Git: ' + type + ' bloquea merge sin aprobación', read(host + ' [role=status]').includes('Main está protegida'));
        action('Revisor', 'approve');
        action('Líder', 'ci');
        action('Líder', 'merge');
        check('Git: ' + type + ' integra después de revisión y CI', read(host + ' pre').includes('PR: integrado'));
        await responsive(type);
        return action;
    };
    const deliver = await workflow('Avanzado/06-flujo-github-completo', 'entrega');
    deliver('Responsable de entrega', 'tag', 'v1.1.0');
    deliver('Responsable de entrega', 'release', 'Ajuste compatible');
    check('Git: entrega publica la versión verificada', read('[data-git-workflow] pre').includes('Entrega activa: v1.1.0'));
    deliver('Responsable de entrega', 'hotfix');
    check('Git: entrega inicia un hotfix sin perder la versión publicada',
        read('[data-git-workflow] pre').includes('Ciclo: hotfix') && read('[data-git-workflow] pre').includes('v1.1.0'));
    await workflow('Intermedio/04-github-team-collaboration-studio', 'colaboración');
    await navigate(() => browser().location.reload());
    await waitFor('Falta el historial de colaboración al recargar', () => get('[data-git-workflow] pre'));
    check('Git: colaboración conserva el PR tras recargar', read('[data-git-workflow] pre').includes('PR: integrado'));

    await go(course + 'Proyectos/Avanzado/05-git-rescue-center/index.html');
    const rescueState = read('#incident-current');
    value('#incident-command', 'git  reset --hard HEAD~1');
    submit('#incident-form');
    check('Git: el rescate exige confirmar el descarte aunque haya espacios adicionales',
        read('#incident-feedback').includes('Confirma') && read('#incident-current') === rescueState);
    const rescue = cmd => { value('#incident-command', cmd); submit('#incident-form'); };
    value('#incident', 'rejected', 'change');
    rescue('git push origin main');
    check('Git: rescate rechaza un push no fast-forward', read('#incident-feedback').includes('non-fast-forward'));
    for (const command of ['git fetch origin', 'git merge origin/main', 'git push origin main']) rescue(command);
    check('Git: rescate conserva el trabajo remoto al publicar', read('#incident-feedback').includes('Objetivo verificado.')
        && read('#incident-current').includes('notas del compañero'));
    value('#incident', 'rebase', 'change');
    rescue('git rebase --abort');
    check('Git: rescate recupera la rama después de un rebase interrumpido', read('#incident-feedback').includes('Objetivo verificado.'));
    await responsive('rescate');

    await go(course + 'Laboratorios/index.html');
    await checkCourseCard('Laboratorios');
    // Comprueba el contrato compartido y la identidad fija del centro.
    const labHeader = get('[data-academy-lab-header]');
    const labNav = [...labHeader.querySelectorAll('[data-academy-lab-nav] a')];
    // La marca del curso debe ser un recurso SVG local, no un emoji de libros.
    const coursePortalMark = labNav.find(link => link.textContent.trim() === 'Portal del curso')?.querySelector('img');
    // Comprueba que el matraz SVG en línea conserve su geometría y el color del curso.
    const laboratoryMark = labNav.find(link => link.textContent.trim() === 'Laboratorios')?.querySelector('svg.academy-card-icon');
    check('Git: el icono de laboratorio utiliza el acento tecnológico', Boolean(laboratoryMark && laboratoryMark.getAttribute('stroke') === 'currentColor' && laboratoryMark.querySelector('path') && browser().getComputedStyle(laboratoryMark).color === "rgb(240, 80, 50)"));
    check('Git: Portal del curso utiliza la marca tecnológica local', Boolean(coursePortalMark && coursePortalMark.src.endsWith('/assets/icons/git.svg') && coursePortalMark.complete && coursePortalMark.naturalWidth > 0));
    check('Git: el centro usa la cabecera y navegación universales',
        labNav.map(link => link.textContent.trim()).join('|') === 'Portal principal|Portal del curso|Documentación|Ejercicios|Evaluaciones|Laboratorios|Proyectos' &&
        labNav.every(link => Boolean(link.querySelector('svg, img, .academy-nav-symbol, .academy-lab-mark'))) &&
        get('[data-academy-lab-index]').dataset.mounted === 'true' &&
        page().body.dataset.tech === 'git');
    check('Git: las tarjetas de laboratorios comparten la rejilla y etiquetas de nivel',
        [...page().querySelectorAll('[data-academy-lab-index] .course-module-grid')].length === 3 &&
        page().querySelectorAll('[data-academy-lab-index] .course-level').length === 12 &&
        browser().getComputedStyle(get('[data-academy-lab-index] .course-module-grid')).display === 'grid');
    // Comprueba los destinos reales del índice, no solamente la existencia de anclas históricas.
    const labRoutes = [...page().querySelectorAll('#indice-practicas a')].map(link => 'Laboratorios/' + link.getAttribute('href'));
    check('Git: el índice enlaza doce laboratorios individuales únicos',
        labRoutes.length === 12 && new Set(labRoutes).size === 12 &&
        labRoutes.every(route => /^Laboratorios\/(Fundamentos|Intermedio|Avanzado)\/\d{2}-lab-[a-z-]+\/index\.html$/.test(route)));
    await responsive('centro de laboratorios');
    for (const [index, route] of labRoutes.entries()) {
        await go(course + route);
        const title = get('main h1');
        const number = String(index + 1).padStart(2, '0');
        check('Git: laboratorio ' + number + ' utiliza la plantilla común', Boolean(title &&
            title.textContent.includes('Lab ' + number) &&
            get('[data-academy-activity-model="laboratory"]')?.dataset.activityMounted === 'true' &&
            page().querySelectorAll('.academy-horizontal-grid > .academy-card-panel').length === 2));
        check('Git: laboratorio ' + number + ' conserva comandos y región de copia',
            Boolean(get('.command code') && get('.command .copy-btn') && get('#copy-state[role="status"]')));
        const hints = [...page().querySelectorAll('details details')];
        check('Git: laboratorio ' + number + ' conserva cuatro ayudas progresivas',
            hints.length === 4 && hints.every((hint, step) => !hint.open &&
                hint.querySelector('summary').textContent.startsWith((step + 1) + '. ')));
        const dock = get('.academy-hud');
        const links = [...dock.querySelectorAll('a')];
        const previous = links.find(link => /^(?:←\s*)?Anterior:/.test(link.textContent.trim()));
        const next = links.find(link => link.textContent.trim().startsWith('Siguiente:'));
        const expected = target => target ? '/curso/' + course + target : null;
        check('Git: laboratorio ' + number + ' conserva título, índice y secuencia inferior',
            dock.querySelector('.academy-hud-title')?.textContent.includes('Lab ' + number) &&
            links.some(link => pathOf(link) === expected('Laboratorios/index.html')) &&
            pathOf(previous) === expected(labRoutes[index - 1]) &&
            pathOf(next) === expected(labRoutes[index + 1] || 'Proyectos/index.html'));
        await responsive('laboratorio Git ' + number);
    }
    // Recoge todas las páginas desbordadas para corregirlas en un mismo lote y conserva el fallo final.
    check('Git: ninguna página del recorrido desborda. ' + overflows.join(' · '), overflows.length === 0);
};
