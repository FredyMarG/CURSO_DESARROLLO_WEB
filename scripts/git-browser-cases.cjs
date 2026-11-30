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

    /** Verifica que los controles conectan las fichas en el orden que se muestra en los índices. */
    function checkNeighbors(paths, index, label) {
        const before = get('.ej-hud a[title^="Anterior:"]');
        const after = get('.ej-hud a[title^="Siguiente:"]');
        check('Git: navegación de ' + label, pathOf(before) === (paths[index - 1] ?? null) &&
            (!paths[index + 1] || pathOf(after) === paths[index + 1]));
    }

    /** Comprueba el documento entero sin confundir el scroll previsto dentro de un ejemplo con desbordamiento de página. */
    async function responsive(name) {
        for (const width of [320, 375, 768, 1024, 1440]) {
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
    const pages = [...page().querySelectorAll('section ol a')].map(link => link.getAttribute('href'));
    check('Git: índice de 13 módulos', pages.length === 13);
    check('Git: ruta separada y niveles coherentes', Boolean(get('#ruta')) &&
        new Set([...page().querySelectorAll('.course-module-grid .course-level')].map(label => label.textContent)).size === 3);
    await go(course + 'Fundamentos/01-introduccion-y-configuracion/index.html?ref=marcador#labEditor');
    await waitFor('No cargó el módulo canónico 01', () =>
        browser().location.pathname.endsWith('/Fundamentos/01-introduccion-y-configuracion/index.html') && get('#labEditor'));
    check('Git: el módulo canónico conserva parámetros y fragmento',
        browser().location.search === '?ref=marcador' && browser().location.hash === '#labEditor');
    await go(course + 'index.html');
    await responsive('índice');
    await go(course + 'Documentacion/index.html');
    const documents = [...page().querySelectorAll('#docList button')].map(button => button.querySelector('strong').textContent);
    check('Git: 13 guías en el visor', documents.length === 13);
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
        tables += get('#docContent table') ? 1 : 0;
        diagrams += get('#docContent .mermaid ul li') ? 1 : 0;
        await responsive('visor de ' + name);
    }
    check('Git: el visor presenta tablas y diagramas', tables > 0 && diagrams === 13);
    for (const [index, href] of pages.entries()) {
        await go(course + href);
        await waitFor('Falta la práctica del módulo ' + (index + 1), () => get('[data-git-lesson] h3'));
        check('Git: el módulo ' + (index + 1) + ' expone requisitos y práctica asociada',
            Boolean(get('.course-learning-guide a')) && get('.course-learning-guide').getClientRects().length > 0 &&
            read('.course-learning-guide').includes('Antes:'));
        const before = read('[data-git-lesson] h3');
        click('[data-git-lesson] > div button');
        check('Git: transición del módulo ' + (index + 1),
            read('[data-git-lesson] h3') !== before && Boolean(read('[data-git-lesson] [role=status]')));
        // La interfaz unificada (slides-engine + course-polish) mueve la teoría al carrusel y deja portada, laboratorio y quiz visibles en los 13 módulos.
        const slides = [...page().querySelectorAll('.jr-doc-slide')];
        check('Git: portada del módulo ' + (index + 1), Boolean(get('.jr-hero h1')?.textContent.trim()));
        check('Git: presentación ' + (index + 1) + ' contiene siete láminas de teoría', slides.length === 7);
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
    click('#remPull');
    click('#remPush');
    check('Git: la demostración remota integra antes de publicar', read('#remStage').includes('El remoto simulado avanzó'));

    await go(course + 'Intermedio/08-pull-requests-y-colaboracion/index.html');
    check('Git: el borrador de PR no inventa pruebas aprobadas', read('#prPreview').includes('[ ]'));
    value('#prIssue', '0');
    check('Git: el borrador de PR omite un issue inválido', !read('#prPreview').includes('Closes #'));
    value('#prIssue', '25');
    click('#prVerified');
    check('Git: el borrador distingue un resultado declarado y vincula el issue válido',
        read('#prPreview').includes('[x]') && read('#prPreview').includes('Closes #25'));

    await go(course + 'Fundamentos/04-ramas-y-merge/index.html');
    click('#brCommitFeat');
    click('#brCommitMain');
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

    await go(course + 'Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html');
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

    await go(course + 'Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html');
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

    await go(course + 'Ejercicios/index.html');
    const groups = [...page().querySelectorAll('main ol')];
    const exerciseCards = groups.flatMap(group => [...group.querySelectorAll('li a')]);
    const exercisePaths = exerciseCards.map(pathOf);
    exercisePaths.push(pathOf(get('#evaluacion + p a')));
    let runningNumber = 1;
    check('Git: 19 ejercicios con numeración continua por etapa',
        exerciseCards.length === 19 && groups.every(group => {
            const startsAtExpected = group.start === runningNumber &&
                browser().getComputedStyle(group).listStyleType === 'decimal-leading-zero';
            runningNumber += group.querySelectorAll('li').length;
            return startsAtExpected;
        }));
    await responsive('índice de ejercicios');
    let worksheets = 0;
    for (const [index, link] of exerciseCards.entries()) {
        await go(course + 'Ejercicios/' + link.getAttribute('href'));
        const number = String(index + 1).padStart(2, '0');
        check('Git: ficha del ejercicio ' + number + ' conserva el número del índice',
            read('.ej-hud-title').includes(number + '. ') && Boolean(get('main')));
        checkNeighbors(exercisePaths, index, 'ejercicio ' + number);
        if (get('[data-git-exercise]')) {
            await waitFor('Falta una ficha en ' + link.textContent, () => get('fieldset'));
            check('Git: controles y solucionario en ' + link.textContent, Boolean(get('details:nth-of-type(2)')));
            worksheets += 1;
        }
    }
    check('Git: se recorrieron 13 fichas de respuestas', worksheets === 13);
    await go(course + 'Evaluaciones/avanzado.html');
    await waitFor('Falta la evaluación', () => page().querySelectorAll('fieldset').length === 7);
    check('Git: evaluación integradora con solucionario separado', Boolean(get('details:nth-of-type(2)')));
    checkNeighbors(exercisePaths, exercisePaths.length - 1, 'evaluación final');
    for (const level of ['fundamentos', 'intermedio']) {
        await go(course + 'Evaluaciones/' + level + '.html');
        check('Git: evaluación de ' + level + ' tiene cinco decisiones y solucionario plegado',
            page().querySelectorAll('fieldset').length === 5 && get('details:nth-of-type(2)')?.open === false);
        submit('main form');
        const assessmentKey = 'curso_git_ficha_v1_' + level;
        check('Git: abrir o enviar en blanco no acredita ' + level, browser().localStorage.getItem(assessmentKey) === null);
        click('main form > button[type=button]');
        check('Git: se puede reiniciar la evaluación de ' + level, read('main form [role=status]').includes('Estado inicial'));
    }

    await go('index.html?filter=ejercicios');
    const shownExercises = [...page().querySelectorAll('#portalContent a.card')].map(pathOf)
        .filter(path => /\/GIT y GITHUB\/(Ejercicios|Evaluaciones)\//.test(path));
    check('Git: el portal conserva la secuencia y coloca la evaluación al final',
        JSON.stringify(shownExercises) === JSON.stringify(exercisePaths));

    await go(course + 'Proyectos/index.html');
    const projectCards = [...page().querySelectorAll('a.card')];
    const projectPaths = projectCards.map(pathOf);
    check('Git: seis proyectos numerados del 01 al 06',
        projectCards.length === 6 && projectCards.every((link, index) =>
            link.querySelector('.card-title').textContent.startsWith('0' + (index + 1) + '. ')));
    await responsive('índice de proyectos');
    for (const [index, link] of projectCards.entries()) {
        await go(course + 'Proyectos/' + link.getAttribute('href'));
        const number = '0' + (index + 1);
        checkNeighbors(projectPaths, index, 'proyecto ' + number);
        check('Git: proyecto ' + number + ' alinea título, encabezado y rúbrica',
            page().title.includes(number) && read('main h1').includes(number) &&
            Boolean(get('main a[href="rubrica.json"]')));
    }
    await go('index.html?filter=proyectos');
    const shownProjects = [...page().querySelectorAll('#portalContent a.card')].map(pathOf)
        .filter(path => path.includes('/GIT y GITHUB/Proyectos/') && !path.endsWith('/Proyectos/index.html'));
    check('Git: el portal conserva la secuencia de proyectos',
        JSON.stringify(shownProjects) === JSON.stringify(projectPaths));

    await go(course + 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html');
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
    check('Git: el centro ofrece comandos individuales de 12 prácticas', page().querySelectorAll('section .copy-btn').length > 40);
    await responsive('centro de laboratorios');
    // Recoge todas las páginas desbordadas para corregirlas en un mismo lote y conserva el fallo final.
    check('Git: ninguna página del recorrido desborda. ' + overflows.join(' · '), overflows.length === 0);
};
