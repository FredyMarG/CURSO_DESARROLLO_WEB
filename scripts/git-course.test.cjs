const test = require('node:test');
const assert = require('node:assert/strict');
const git = require('../GIT y GITHUB/Recursos/JS/git-simulator.js');
// Prueba el motor universal y el catálogo real sin iniciar el DOM.
const guidedFs = require('node:fs');
const guidedPath = require('node:path');
const guidedVm = require('node:vm');
const guidedRoot = guidedPath.join(__dirname, '..', 'RESOURCES COURSE');
const guidedRegistry = guidedFs.readFileSync(guidedPath.join(guidedRoot, 'config/courses.js'), 'utf8');
const guidedSource = guidedFs.readFileSync(guidedPath.join(guidedRoot, 'js/academy.js'), 'utf8');
const guidedMarker = '/* Motor universal de práctica guiada por decisiones. */';
assert.ok(guidedSource.includes(guidedMarker), 'Falta el motor de prácticas guiadas');
const guidedSandbox = {};
guidedSandbox.window = guidedSandbox;
guidedVm.runInNewContext(guidedRegistry + '\n' + guidedSource.slice(guidedSource.indexOf(guidedMarker)), guidedSandbox);
const scenarios = guidedSandbox.ACADEMY_PORTAL_REGISTRY.guidedLessons.git;
const { advance } = guidedSandbox.AcademyGuidedLesson;
assert.ok(guidedSandbox.AcademyExercise, 'Falta el motor global de ejercicios');
const { cases } = require('../GIT y GITHUB/Recursos/JS/git-exercises.js');
const { evaluate } = guidedSandbox.AcademyExercise; // Las pruebas existentes ejercitan ahora el corrector global.
const inspector = require('../GIT y GITHUB/Recursos/JS/git-inspector.js');
const workflow = require('../GIT y GITHUB/Recursos/JS/git-workflow.js');
const { cases: incidents } = require('../GIT y GITHUB/Recursos/JS/git-rescue.js');
const deck = require('../RESOURCES COURSE/js/slides.js');

function commands(state, ...list) {
    for (const command of list) {
        const result = git.execute(state, command);
        assert.ok(result.ok, command + ': ' + result.message);
        state = result.state;
    }
    return state;
}

test('un commit toma una copia del índice y deja pendientes en disco', () => {
    let state = commands(git.initial(), 'git init', 'git add index.html');
    state = git.edit(state, 'index.html', 'nuevo');
    assert.deepEqual(git.status(state), ['?? app.js', 'AM index.html']);
    state = commands(state, 'git commit -m "portada"');
    assert.equal(git.snapshot(state)['index.html'], '<h1>Portada</h1>');
    assert.equal(state.disk['index.html'], 'nuevo');
    assert.deepEqual(git.status(state), ['?? app.js', ' M index.html']);
});

test('retirar una ruta del índice no borra el archivo físico', () => {
    let state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"', 'git rm --cached app.js');
    assert.match(git.execute(state, 'git diff --cached --name-status').message, /D\tapp\.js/);
    assert.match(git.execute(state, 'git diff --staged --name-status').message, /D\tapp\.js/);
    assert.match(git.execute(state, 'git diff --staged').message, /app\.js/);
    assert.ok(state.disk['app.js']);
    state = commands(state, 'git restore --staged -- app.js');
    assert.deepEqual(git.status(state), []);
    state = commands(git.edit(state, 'app.js', null), 'git add -A', 'git commit -m "retira archivo"');
    assert.ok(!Object.hasOwn(git.snapshot(state), 'app.js'));
});

test('ramas, historial y detached HEAD siguen el commit que referencia cada punta', () => {
    let state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"', 'git switch -c tema');
    state = commands(git.edit(state, 'app.js', 'tema'), 'git add app.js', 'git commit -m "tema"', 'git switch main');
    assert.deepEqual(git.history(state).map(c => c.message), ['base']);
    assert.equal(state.disk['app.js'], 'const version = 1;');
    state = commands(state, 'git switch --detach c002');
    assert.equal(state.branch, null);
    state = commands(git.edit(state, 'app.js', 'rescate'), 'git add app.js', 'git commit -m "rescate"', 'git switch -c rescate');
    assert.equal(state.branches.rescate, 'c003');
    assert.equal(state.branches.tema, 'c002');
});

test('sintaxis incompleta, rutas inválidas y ramas duplicadas conservan el estado', () => {
    const state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"');
    for (const command of ['git add index.html no-existe.txt', 'git log basura', 'git switch -c main',
        'git switch -c __proto__', 'git commit -m "texto" sobrante', 'git init sobrante']) {
        const result = git.execute(state, command);
        assert.equal(result.ok, false, command);
        assert.equal(result.state, state);
        assert.deepEqual(git.status(state), []);
    }
});

test('las trece prácticas verifican elecciones correctas y dejan el estado intacto al equivocarse', () => {
    assert.equal(scenarios.length, 13);
    for (const scenario of scenarios) {
        let position = 0;
        for (const step of scenario.steps) {
            assert.equal(advance(scenario, position, scenario.distractors[0][0]).position, position);
            assert.equal(advance(scenario, position, step[1]).position, position + 1);
            position += 1;
        }
        assert.equal(advance(scenario, position, 'acción fuera de orden').position, position);
    }
});

test('stash guarda archivos nuevos y admite una recuperación sin retirar el respaldo', () => {
    let state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"');
    state = git.edit(git.edit(state, 'app.js', 'borrador'), 'notas.txt', 'pendiente');
    state = commands(state, 'git stash push -u');
    assert.deepEqual(git.status(state), []);
    assert.equal(state.stashes.length, 1);
    state = commands(state, 'git stash apply');
    assert.equal(state.disk['notas.txt'], 'pendiente');
    assert.equal(state.stashes.length, 1);
    assert.equal(git.execute(state, 'git stash pop').state, state);
});

test('reset, reflog y revert conservan los commits de recuperación', () => {
    let state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"');
    state = commands(git.edit(state, 'app.js', 'defecto'), 'git add app.js', 'git commit -m "defecto"');
    const hard = commands(state, 'git reset --hard HEAD~1');
    assert.deepEqual(git.status(hard), []);
    assert.equal(git.head(hard), 'c001');
    assert.match(git.execute(hard, 'git reflog').message, /c002 → c001/);
    assert.equal(commands(hard, 'git switch --detach c002', 'git switch -c rescate').branches.rescate, 'c002');
    const soft = commands(state, 'git reset --soft HEAD~1');
    assert.deepEqual(git.status(soft), ['M  app.js']);
    const mixed = commands(state, 'git reset --mixed HEAD~1');
    assert.deepEqual(git.status(mixed), [' M app.js']);
    const reverted = commands(state, 'git revert HEAD');
    assert.equal(git.history(reverted)[0].parent, 'c002');
    assert.equal(reverted.disk['app.js'], 'const version = 1;');
});

test('merge conflictivo requiere una resolución y conserva dos padres al confirmar', () => {
    let state = commands(git.initial(), 'git init', 'git add .', 'git commit -m "base"', 'git switch -c tema');
    state = commands(git.edit(state, 'app.js', 'rama'), 'git add app.js', 'git commit -m "tema"', 'git switch main');
    state = commands(git.edit(state, 'app.js', 'principal'), 'git add app.js', 'git commit -m "principal"');
    assert.equal(git.execute(state, 'git merge --ff-only tema').state, state);
    let conflicted = commands(state, 'git merge tema');
    assert.deepEqual(conflicted.merge.conflicts, ['app.js']);
    assert.equal(git.execute(conflicted, 'git add app.js').state, conflicted);
    assert.equal(commands(conflicted, 'git merge --abort').disk['app.js'], 'principal');
    conflicted = commands(git.edit(conflicted, 'app.js', 'consenso'), 'git add app.js', 'git merge --continue');
    assert.deepEqual([conflicted.commits.c004.parent, conflicted.commits.c004.mergeParent], ['c003', 'c002']);
    assert.equal(git.snapshot(conflicted)['app.js'], 'consenso');
});

test('ejercicios y evaluación aceptan el resultado de cada control y rechazan respuestas vacías', () => {
    assert.equal(Object.keys(cases).length, 32);
    assert.deepEqual(['fundamentos', 'intermedio', 'final'].map(level => cases[level].fields.length), [18, 5, 7]);
    for (const exercise of Object.values(cases)) {
        const answers = exercise.fields.map(([, , expected]) => expected);
        assert.ok(evaluate(exercise.fields, answers).every(Boolean));
        assert.ok(evaluate(exercise.fields, []).every(result => !result));
    }
});

test('cada pregunta acepta sus equivalencias y rechaza tipos, secuencias y comandos incorrectos', () => {
    for (const [id, exercise] of Object.entries(cases)) {
        for (const field of exercise.fields) {
            const [label, kind, expected, ...options] = field;
            const check = (answer, valid) => assert.equal(evaluate([field], [answer])[0], valid, `${id} ${label}: ${JSON.stringify(answer)}`);
            if (kind === 'select') for (const option of options) check(option, false);
            if (kind === 'checks' || kind === 'order') {
                check(JSON.stringify(expected), false);
                check(expected.slice(1), false);
                check([...expected, 'extra'], false);
                check([...expected].reverse(), kind === 'checks');
            } else if (kind === 'number') {
                check(`0${expected}.0`, true);
                check(`${expected}e0`, false);
                check(`${expected}.1`, false);
                check([expected], false);
            } else if (kind === 'text') {
                for (const option of [expected, ...options]) check(option, true);
                check([expected], false);
                check(`${expected}\n`, false);
                check(`${expected}; git status`, false);
                if (expected.includes(' ')) {
                    const last = expected.lastIndexOf(' ');
                    check(`${expected.slice(0, last)}\t"${expected.slice(last + 1)}"`, true);
                    check(expected.toUpperCase(), false);
                }
            }
        }
    }
});

test('el inspector respeta precedencia, directorios excluidos, alcance y rastreo previo', () => {
    const rules = [...inspector.compile('/dist/\n!dist/keep.txt\n*.log\n!keep.log'),
        ...inspector.compile('!local.log', 'src')];
    assert.equal(inspector.inspect('dist/keep.txt', rules).ignored, true);
    assert.equal(inspector.inspect('nested/dist/keep.txt', rules).ignored, false);
    assert.equal(inspector.inspect('src/local.log', rules).ignored, false);
    assert.equal(inspector.inspect('local.log', rules).ignored, true);
    assert.equal(inspector.inspect('debug.log', rules, true).ignored, false);
    assert.equal(inspector.inspect('keep.log', rules).rule, '!keep.log');
    assert.equal(inspector.generateCommit('feat', 'api', 'agrega acceso', false).bump, 'MINOR');
    assert.equal(inspector.generateCommit('fix', '', 'retira acceso', true).bump, 'MAJOR');
    assert.equal(inspector.generateCommit('fix', 'varios espacios', 'describe', false).ok, false);
});

test('el flujo protege la rama, invalida verificaciones al publicar y conserva el historial en rollback', () => {
    let current = workflow.initial();
    const journal = [];
    const apply = (role, action, value) => {
        const entry = { role, action, value };
        const result = workflow.operate(current, entry);
        assert.ok(result.ok, action + ': ' + result.message);
        current = result.state;
        journal.push(entry);
    };
    apply('Líder', 'init');
    apply('Líder', 'issue', 'Cambiar la versión');
    apply('Líder', 'assign');
    apply('Autor', 'branch');
    apply('Autor', 'edit', 'const version = 2; // TODO');
    apply('Autor', 'stage');
    apply('Autor', 'commit', 'feat: muestra aviso !: en el ejemplo');
    apply('Autor', 'push');
    apply('Autor', 'request');
    apply('Revisor', 'changes', 'Elimina TODO');
    assert.equal(workflow.operate(current, { role: 'Autor', action: 'approve' }).state, current);
    assert.equal(workflow.operate(current, { role: 'Líder', action: 'merge' }).state, current);
    apply('Líder', 'ci');
    assert.match(current.check, /^falló/);
    apply('Autor', 'edit', 'const version = 2;');
    apply('Autor', 'stage');
    apply('Autor', 'commit', 'fix: completa revisión');
    apply('Autor', 'push');
    assert.equal(current.check, 'pendiente');
    apply('Autor', 'reply', 'Retiré el marcador');
    apply('Revisor', 'approve');
    apply('Líder', 'ci');
    apply('Líder', 'merge');
    assert.ok(current.issue.closed);
    const major = { role: 'Responsable de entrega', action: 'tag', value: 'v2.0.0' };
    assert.equal(workflow.operate(current, major).ok, false);
    const legacy = workflow.replay(JSON.stringify([...journal, major]));
    assert.equal(legacy.state.tagForIssue, 'v2.0.0');
    const breakingJournal = journal.map(entry => entry.value?.startsWith('feat: muestra')
        ? { ...entry, value: 'feat(api)!: cambia el contrato' } : entry);
    assert.equal(workflow.operate(workflow.replay(JSON.stringify(breakingJournal)).state, major).ok, true);
    apply('Responsable de entrega', 'tag', 'v1.1.0');
    apply('Responsable de entrega', 'release', 'Cambio compatible');
    const tip = current.repo.branches.main;
    apply('Responsable de entrega', 'rollback');
    assert.equal(current.release.active, 'v1.0.0');
    assert.equal(current.repo.branches.main, tip);
    apply('Responsable de entrega', 'hotfix');
    apply('Líder', 'issue', 'Estabiliza la entrega');
    apply('Líder', 'assign');
    apply('Autor', 'branch');
    assert.match(current.branch, /^hotfix\//);
    apply('Autor', 'edit', 'const version = 2;\nconst estable = true;');
    apply('Autor', 'stage');
    apply('Autor', 'commit', 'fix: estabiliza entrega');
    apply('Autor', 'push');
    apply('Autor', 'request');
    apply('Revisor', 'approve');
    apply('Líder', 'ci');
    apply('Líder', 'merge');
    apply('Responsable de entrega', 'tag', 'v1.1.1');
    apply('Responsable de entrega', 'release', 'Entrega estabilizada');
    assert.equal(current.release.active, 'v1.1.1');
});

test('cherry-pick conflictivo recrea el cambio con un solo padre', () => {
    const state = incidents.conflict.init();
    const before = commands(state, 'git merge --abort');
    const conflicted = commands(before, 'git cherry-pick c002');
    assert.equal(conflicted.merge.kind, 'cherry-pick');
    assert.equal(commands(conflicted, 'git cherry-pick --abort').disk['app.js'], before.disk['app.js']);
    const fixed = commands(git.edit(conflicted, 'app.js', 'ambos'), 'git add app.js', 'git cherry-pick --continue');
    assert.equal(fixed.commits.c004.parent, 'c003');
    assert.equal(fixed.commits.c004.mergeParent, null);
    assert.equal(git.snapshot(fixed)['app.js'], 'ambos');
});

test('los nueve incidentes del centro verifican el resultado y el rechazo conserva el remoto', () => {
    assert.equal(Object.keys(incidents).length, 9);
    const paths = {
        branch: ['git branch rescate', 'git reset --hard HEAD~1'],
        detached: ['git switch -c rescate'],
        disk: ['git restore -- app.js'],
        reset: ['git switch --detach c002', 'git switch -c rescate'],
        rebase: ['git rebase --abort'],
        stash: ['git stash apply'],
        rejected: ['git fetch origin', 'git merge origin/main', 'git push origin main'],
        staged: ['git restore --staged -- app.js'],
    };
    for (const [id, incident] of Object.entries(incidents)) {
        let state = incident.init();
        assert.equal(incident.check(state), false, id);
        if (id === 'rejected') {
            assert.equal(git.execute(state, 'git push origin main').state, state);
        }
        state = id === 'conflict'
            ? commands(git.edit(state, 'app.js', 'mi cambio local + cambio del compañero'),
                'git add app.js', 'git merge --continue')
            : commands(state, ...paths[id]);
        assert.ok(incident.check(state), id);
    }
});

test('la persistencia del flujo recupera el estado inicial y descarta acciones inválidas', () => {
    assert.deepEqual(workflow.replay('{').state, workflow.initial());
    const journal = [
        null,
        { role: 'Líder', action: 'init' },
        { role: 'Autor', action: 'approve' },
        { role: 'Líder', action: 'issue', value: 'Cambio compatible' }
    ];
    const recovered = workflow.replay(JSON.stringify(journal));
    assert.equal(recovered.journal.length, 2);
    assert.equal(recovered.state.repo.branches.main, 'c001');
    assert.equal(recovered.state.issue.text, 'Cambio compatible');
    assert.deepEqual(workflow.replay(JSON.stringify(recovered.journal)).state, recovered.state);
});

test('el tablero activa otro issue sin alterar una tarea con rama en curso', () => {
    let state = workflow.initial();
    const move = (role, action, value) => {
        const result = workflow.operate(state, { role, action, value });
        assert.ok(result.ok, result.message);
        state = result.state;
    };
    move('Líder', 'init');
    move('Líder', 'issue', 'Primer cambio');
    move('Líder', 'issue', 'Segundo cambio');
    move('Líder', 'activate', '2');
    move('Líder', 'assign');
    move('Autor', 'branch');
    assert.deepEqual(state.issues.map(issue => issue.assigned), [false, true]);
    assert.equal(state.branch, 'feat/issue-2');
    assert.equal(workflow.operate(state, { role: 'Líder', action: 'activate', value: '1' }).state, state);
});

test('el lector compartido conserva la posición sin alterar las claves de progreso existentes', () => {
    const data = new Map([['curso_web_progress', '{"otra-guia":{"completed":true}}']]);
    const fakeStorage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
    deck.save(fakeStorage, 'curso/modulo/index.html', { index: 3, complete: false });
    assert.deepEqual(deck.load(fakeStorage, 'curso/modulo/index.html', 5), { index: 3, complete: false });
    assert.deepEqual(deck.load(fakeStorage, 'curso/modulo/index.html', 2), { index: 0, complete: false });
    assert.equal(data.get('curso_web_progress'), '{"otra-guia":{"completed":true}}');
    data.set('curso_presentacion_v1:invalido', '{');
    assert.deepEqual(deck.load(fakeStorage, 'invalido', 5), { index: 0, complete: false });
});

const fs = require('node:fs');
const path = require('node:path');
const modulo01Simulador = require('../GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/actividad.js');

test('el simulador del Módulo 01 diferencia ejemplos de personalizados, separa SSH y escapa comillas/Unicode en Git Bash', () => {
    const ejemplo = modulo01Simulador.construirComandosGit({
        nombre: 'Ana García',
        correo: 'ana@ejemplo.com',
        rama: 'main',
        terminal: 'bash'
    });
    assert.equal(ejemplo.valido, true);
    assert.equal(ejemplo.esEjemplo, true);
    assert.ok(ejemplo.textoComandos.includes('Ejemplo pedagógico inicial'));
    assert.equal(ejemplo.textoComandos.includes('ssh-keygen'), false);
    assert.ok(ejemplo.textoSshOpcional.includes('ssh-keygen'));

    const bash = modulo01Simulador.construirComandosGit({
        nombre: 'José O\'Connor "Ñoño"',
        correo: 'jose@ejemplo.com',
        rama: 'main',
        terminal: 'bash'
    });
    assert.equal(bash.valido, true);
    assert.equal(bash.esEjemplo, false);
    assert.ok(bash.textoComandos.includes('Comandos personalizados válidos'));
    assert.ok(bash.textoComandos.includes(`user.name 'José O'\\''Connor "Ñoño"'`));

    assert.ok(bash.textoSshOpcional.includes('ls -la ~/.ssh'));
    const noAdmitida = modulo01Simulador.construirComandosGit({ nombre: 'Ana García', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'powershell' });
    assert.equal(noAdmitida.valido, false);
});

test('el simulador del Módulo 01 rechaza entradas inválidas sin generar comandos listos para ejecutar', () => {
    const casosInvalidos = [
        { nombre: '   ', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: '--exec=calc', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana\nrm -rf /', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana ‘Tipográfica’', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: '-correo@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'correo-sin-arroba', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'ana@@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'ana@correo@ejemplo.com', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'ana@ejemplo.com@otro', rama: 'main', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'ana@ejemplo.com', rama: 'rama-invalida', terminal: 'bash' },
        { nombre: 'Ana García', correo: 'ana@ejemplo.com', rama: 'main', terminal: 'terminal-desconocida' }
    ];
    for (const caso of casosInvalidos) {
        const res = modulo01Simulador.construirComandosGit(caso);
        assert.equal(res.valido, false);
        assert.ok(res.errores.length > 0);
        assert.equal(res.textoComandos.includes('git config'), false);
        assert.equal(res.textoSshOpcional.includes('ssh-keygen'), false);
    }
});

test('el HTML del Módulo 01 carga la hoja común y carece de atributos style en línea', () => {
    const htmlModulo01 = fs.readFileSync(
        path.join(__dirname, '..', 'GIT y GITHUB', 'Fundamentos', '01-introduccion-y-configuracion', 'index.html'),
        'utf8'
    );
    assert.equal(/\sstyle\s*=/.test(htmlModulo01), false);
    assert.match(htmlModulo01, /href="\.\.\/\.\.\/\.\.\/RESOURCES%20COURSE\/css\/academy\.css"/);
});

test('el HTML del Módulo 02 carga la hoja común y prioriza terminal Git', () => {
    const htmlModulo02 = fs.readFileSync(
        path.join(__dirname, '..', 'GIT y GITHUB', 'Fundamentos', '02-primer-repositorio-y-commits', 'index.html'),
        'utf8'
    );
    assert.equal(/\sstyle\s*=/.test(htmlModulo02), false);
    assert.match(htmlModulo02, /href="\.\.\/\.\.\/\.\.\/RESOURCES%20COURSE\/css\/academy\.css"/);
    assert.ok(htmlModulo02.includes('git diff --staged'));
    assert.ok(htmlModulo02.includes('Ampliación opcional: visor técnico interno'));
});

test('la migración de Auditoría 08 eliminó rutas duplicadas y separó Proyecto 01 Repositorio personal', () => {
    const repoRoot = path.join(__dirname, '..');
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/01. Introduccion y Configuracion')), false);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Ejercicios/evaluacion-final.html')), false);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Recursos/JS/git-route.js')), false);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/index.html')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Proyectos/Fundamentos/01-repositorio-personal/rubrica.json')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/cherry-pick.js')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'GIT y GITHUB/estilos.css')), false);
    assert.equal(fs.existsSync(path.join(repoRoot, 'RESOURCES COURSE/css/academy.css')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'Documentacion/Gestion/MATRIZ_PEDAGOGICA_GIT.md')), true);
    assert.equal(fs.existsSync(path.join(repoRoot, 'Documentacion/Gestion/INVENTARIO_GIT.md')), true);
});

test('H-030 y H-044: ningún HTML de GIT y GITHUB conserva style= en línea ni dependencias CDN externas', () => {
    const gitRoot = path.join(__dirname, '..', 'GIT y GITHUB');
    const stack = [gitRoot];
    const htmlWithStyle = [];
    const htmlWithCdn = [];
    while (stack.length > 0) {
        const dir = stack.pop();
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                stack.push(full);
            } else if (entry.name.endsWith('.html')) {
                const html = fs.readFileSync(full, 'utf8');
                if (/\sstyle\s*=/.test(html)) htmlWithStyle.push(full);
                if (/https?:\/\/(fonts\.googleapis|cdn\.|unpkg\.com|cdnjs\.)/i.test(html)) htmlWithCdn.push(full);
            }
        }
    }
    assert.deepEqual(htmlWithStyle, []);
    assert.deepEqual(htmlWithCdn, []);
});

test('H-035 y H-046: migrarProgresoGit ejecuta migración real en localStorage, maneja colisiones, inválidos y otros cursos', () => {
    const vm = require('node:vm'); // Ejecuta el código real de compatibilidad global.
    const root = path.join(__dirname, '..');
    const registry = fs.readFileSync(path.join(root, 'RESOURCES COURSE/config/courses.js'), 'utf8');
    const academy = fs.readFileSync(path.join(root, 'RESOURCES COURSE/js/academy.js'), 'utf8').replace(/\r\n/g, '\n');
    const marker = '/*\n * Compatibilidad histórica de progreso Git en el motor central';
    assert.ok(academy.includes(marker), 'Falta la migración histórica global');
    const sandbox = { module: { exports: {} } };
    sandbox.window = sandbox; // El registro y el motor usan el mismo ámbito global.
    vm.runInNewContext(registry + '\n' + academy.slice(academy.indexOf(marker)), sandbox);
    const recorrido = sandbox.module.exports;
    const store = new Map([
        ['curso_git_ultimo_modulo', 'GIT y GITHUB/01. Introduccion y Configuracion/index.html'],
        ['curso_web_last_module', JSON.stringify({ href: 'GIT y GITHUB/Proyectos/02. Simulador de Git Flow/index.html', title: 'Flow' })],
        ['curso_web_progress', JSON.stringify({
            'GIT y GITHUB/02. Primer Repositorio y Commits/index.html': { completed: true },
            'GIT y GITHUB/Ejercicios/07. Configuración de Git/index.html': { completed: true },
            'GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html': { completed: false },
            'GIT y GITHUB/Ejercicios/evaluacion-final.html': { completed: true },
            'HTML y CSS/01. HTML/index.html': { completed: true },
            'JAVASCRIPT/Proyectos/Kanban/index.html': { completed: false }
        })],
        ['curso_git_ficha_v1_fundamentos', 'completado']
    ]);
    let writeCalls = 0;
    const fakeStorage = {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => { writeCalls += 1; store.set(k, String(v)); },
        removeItem: (k) => { writeCalls += 1; store.delete(k); }
    };

    const firstRun = recorrido.migrarProgresoGit(fakeStorage);
    assert.equal(firstRun.migrated, 5);
    assert.ok(writeCalls > 0);
    assert.equal(fakeStorage.getItem('curso_git_ultimo_modulo'), 'GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html');
    assert.equal(JSON.parse(fakeStorage.getItem('curso_web_last_module')).href, 'GIT y GITHUB/Proyectos/Intermedio/03-simulador-de-git-flow/index.html');

    const progress = JSON.parse(fakeStorage.getItem('curso_web_progress'));
    // Módulo migrado y clave histórica eliminada dentro de curso_web_progress
    assert.equal(progress['GIT y GITHUB/Fundamentos/02-primer-repositorio-y-commits/index.html'].completed, true);
    assert.equal(Object.hasOwn(progress, 'GIT y GITHUB/02. Primer Repositorio y Commits/index.html'), false);
    // Colisión entre clave antigua (completed: true) y nueva (completed: false) conserva completed: true
    assert.equal(progress['GIT y GITHUB/Ejercicios/Fundamentos/01-configuracion-de-git/index.html'].completed, true);
    assert.equal(Object.hasOwn(progress, 'GIT y GITHUB/Ejercicios/07. Configuración de Git/index.html'), false);
    // Evaluación final migrada a Evaluaciones/avanzado.html
    assert.equal(progress['GIT y GITHUB/Evaluaciones/avanzado.html'].completed, true);
    assert.equal(Object.hasOwn(progress, 'GIT y GITHUB/Ejercicios/evaluacion-final.html'), false);
    // Progreso de otros cursos y ficha de evaluación intactos
    assert.equal(progress['HTML y CSS/01. HTML/index.html'].completed, true);
    assert.equal(progress['JAVASCRIPT/Proyectos/Kanban/index.html'].completed, false);
    assert.equal(fakeStorage.getItem('curso_git_ficha_v1_fundamentos'), 'completado');

    // Idempotencia estricta (H-051): la segunda ejecución produce 0 escrituras y almacenamiento idéntico
    const snapshotBeforeSecond = [...store.entries()];
    writeCalls = 0;
    const secondRun = recorrido.migrarProgresoGit(fakeStorage);
    assert.equal(secondRun.migrated, 0);
    assert.equal(writeCalls, 0);
    assert.deepEqual([...store.entries()], snapshotBeforeSecond);

    // Datos inválidos / JSON corrupto no lanzan excepciones
    const corruptStore = new Map([
        ['curso_web_last_module', '{corrupto'],
        ['curso_web_progress', '{corrupto']
    ]);
    const corruptStorage = {
        getItem: (k) => (corruptStore.has(k) ? corruptStore.get(k) : null),
        setItem: (k, v) => corruptStore.set(k, String(v))
    };
    assert.doesNotThrow(() => recorrido.migrarProgresoGit(corruptStorage));
    assert.equal(recorrido.resolverRutaCanonica(null), '');
});

// Protege la coherencia entre los apuntes editables y su copia disponible sin red.
test('el paquete offline contiene exactamente los trece apuntes actuales', () => {
    // Las dependencias nativas permiten verificar archivos sin instalar paquetes externos.
    const fs = require('node:fs');
    const path = require('node:path');
    // Resuelve la carpeta desde el archivo de pruebas, independientemente del directorio de ejecución.
    const docs = path.join(__dirname, '../GIT y GITHUB/Documentacion');
    // El paquete generado tiene una asignación fija alrededor de un objeto JSON.
    const bundle = fs.readFileSync(path.join(docs, 'docs-data.js'), 'utf8').trim();
    // Extrae exclusivamente JSON; no ejecuta el JavaScript leído del disco.
    const map = JSON.parse(bundle.replace(/^\/\*[\s\S]*?\*\/\s*/, '').replace(/^window\.DOCS_CONTENT\s*=\s*/, '').replace(/;$/, ''));
    // Obtiene los nombres reales de los apuntes sin depender del orden del sistema de archivos.
    const files = fs.readdirSync(path.join(docs, 'apuntes')).filter(name => name.endsWith('.md')).sort();
    // Comprueba que cada módulo conserva su guía y que no existen claves huérfanas.
    assert.equal(files.length, 13);
    assert.deepEqual(Object.keys(map).sort(), files);
    // Compara cada contenido completo, normalizando únicamente los finales de línea entre Windows y Linux.
    for (const name of files) {
        const normalize = value => value.replace(/\r\n/g, '\n');
        assert.equal(normalize(map[name]), normalize(fs.readFileSync(path.join(docs, 'apuntes', name), 'utf8')), name);
        assert.match(map[name], /Ampliación de dominio/);
    }
});

// Evita que una actividad nueva quede accesible solo desde una ruta secundaria.
test('las actividades nuevas conservan catálogo, portal, índice y HUD', () => {
    const fs = require('node:fs'); // Lee los archivos de la plataforma sin iniciar un navegador.
    const path = require('node:path'); // Compone rutas portables en ambos sistemas operativos.
    const root = path.join(__dirname, '..'); // Localiza la raíz a partir del archivo de prueba.
    const read = file => fs.readFileSync(path.join(root, file), 'utf8'); // Carga texto UTF-8.
    const catalog = JSON.parse(read('RESOURCES COURSE/config/catalog.json')); // Catálogo educativo oficial.
    const portal = read('RESOURCES COURSE/config/courses.js'); // Datos de las tarjetas visibles en el buscador.
    const hud = read('RESOURCES COURSE/config/courses.js'); // Secuencia de navegación.
    // Cada ruta identifica una actividad independiente de las ampliaciones recientes.
    const activities = [
        'Ejercicios/Fundamentos/04a-seleccion-de-fragmentos',
        'Ejercicios/Intermedio/14-revision-de-pull-request',
        'Ejercicios/Avanzado/21-investigacion-de-regresiones-no-clasificables',
        'Proyectos/Avanzado/07-auditoria-de-integracion-continua',
        'Proyectos/Avanzado/08-mantenimiento-de-multiples-versiones',
        'Ejercicios/Fundamentos/04b-interpretacion-de-estados',
        'Ejercicios/Fundamentos/04c-commits-atomicos',
        'Ejercicios/Fundamentos/04d-inspeccion-de-instantaneas',
        'Ejercicios/Fundamentos/04e-repositorio-desordenado',
        'Ejercicios/Fundamentos/04f-auditoria-de-rastreo',
        'Proyectos/Fundamentos/09-documentacion-versionada',
        'Proyectos/Fundamentos/10-auditoria-repositorio-local',
    ];
    for (const activity of activities) {
        const relative = activity + '/index.html'; // Ruta desde la raíz del curso.
        const full = 'GIT y GITHUB/' + relative; // Ruta desde la raíz de la academia.
        const section = activity.split('/')[0]; // Distingue índices de proyectos y ejercicios.
        // Exige una única entrada en el catálogo y destinos presentes en todas las superficies de navegación.
        assert.equal(catalog.filter(item => item.path === full).length, 1, full);
        assert.ok(portal.includes(full), full + ' falta en portal');
        assert.ok(hud.includes(relative), full + ' falta en HUD');
        assert.ok(read('GIT y GITHUB/' + section + '/index.html').includes(relative.slice(section.length + 1)), full + ' falta en índice');
        // Comprueba existencia y criterios explícitos de la actividad.
        const html = read(full);
        assert.match(html, /Solución razonada/);
        assert.match(html, /<details>/);
        // Los proyectos además necesitan una guía y una rúbrica con evidencias.
        if (section === 'Proyectos') {
            const rubric = JSON.parse(read('GIT y GITHUB/' + activity + '/rubrica.json'));
            assert.ok(rubric.criterios.length > 0);
            assert.ok(rubric.criterios.every(item => item.evidencia));
            assert.match(read('GIT y GITHUB/' + activity + '/documentacion/01-guia-construccion.md'), /Modalidad autónoma/);
        }
    }
});


// Ejecuta los controladores reales del HUD con un DOM mínimo y verifica los destinos que producen.
test('navegación de Git: 38 ejercicios, tres evaluaciones y transición a Laboratorios Git', () => {
    const vm = require('node:vm'); // Ejecuta los scripts de navegación sin dependencias externas.
    const root = path.join(__dirname, '..'); // Raíz física de los destinos.
    const git = 'GIT y GITHUB/'; // Prefijo de las páginas Git.
    const registrySource = fs.readFileSync(path.join(root, 'RESOURCES COURSE/config/courses.js'), 'utf8');
    const academySource = fs.readFileSync(path.join(root, 'RESOURCES COURSE/js/academy.js'), 'utf8').replace(/\r\n/g, '\n');
    const marker = "/*\n * Adaptador transitorio de actividades Git en el motor central"; // Ejecuta el adaptador real del motor global.
    assert.ok(academySource.includes(marker), 'Falta el adaptador de actividades');
    const linkStart = academySource.indexOf('// Constructor común de enlaces:');
    const linkEnd = academySource.indexOf('/* Navegación superior universal', linkStart);
    assert.ok(linkStart >= 0 && linkEnd > linkStart, 'Falta el constructor común de enlaces');
    const iconStart = academySource.indexOf('function createAcademyInlineSvgIcon(');
    const source = registrySource + '\n' + academySource.slice(iconStart, linkEnd) + '\n' + academySource.slice(academySource.indexOf(marker));
    // El orden esperado procede del índice visible, no del mismo catálogo JavaScript que se prueba.
    const exerciseIndex = fs.readFileSync(path.join(root, git, 'Ejercicios/index.html'), 'utf8');
    const numbers = [...exerciseIndex.matchAll(/href="(?:Fundamentos|Intermedio|Avanzado)\/[^"]+\/index\.html"><span class="git-guide-number">(\d{2}[A-F]?)\. <\/span>/g)];
    assert.deepEqual(numbers.map(([, number]) => number), ['01','02','03','04','04A','04B','04C','04D','04E','04F','05','05A','05B','05C','05D','05E','06','06A','06B','06C','06D','06E','06F', ...Array.from({length:15}, (_,i)=>String(i+7).padStart(2,'0'))]);
    const routes = [...exerciseIndex.matchAll(/href="((?:Fundamentos|Intermedio|Avanzado)\/[^"\n]+\/index\.html|\.\.\/Evaluaciones\/(?:fundamentos|intermedio|avanzado)\.html)"/g)]
        .map(([, href]) => new URL(href, 'https://local.invalid/' + encodeURI(git + 'Ejercicios/index.html')).pathname.slice(1))
        .map(decodeURIComponent);
    assert.equal(routes.filter(route => route.includes('/Ejercicios/')).length, 38);
    assert.deepEqual(routes.filter(route => route.includes('/Evaluaciones/')).map(route => path.basename(route)),
        ['fundamentos.html', 'intermedio.html', 'avanzado.html']);
    routes.push(git + 'Laboratorios/Fundamentos/01-lab-fundamentos/index.html');
    // El DOM simulado conserva los enlaces creados por el código real, sin sustituir su lógica.
    function render(page, script) {
        const links = [];
        const makeNode = () => {
            // Los controladores montan nodos y suscriben eventos también en imágenes y enlaces de favicon.
            const children = [];
            const events = new EventTarget();
            return {
                children,
                querySelector(selector) { return children.find(node => node && typeof node === 'object' && selector.split(',').some(part => part.trim() === node.tagName)) || null; }, // Detecta los iconos nativos montados por el constructor.
                appendChild(node) { children.push(node); return node; },
                append(...nodes) { children.push(...nodes); },
                prepend(...nodes) { children.unshift(...nodes); },
                style: {setProperty() {}},
                // Registra con EventTarget nativo los escuchadores del HUD de HTML/CSS.
                addEventListener: events.addEventListener.bind(events),
                get textContent() { return children.map(child => child.textContent).join(''); },
                set textContent(text) { children.splice(0, children.length, {textContent: text}); },
                setAttribute(name, value) { this[name] = value; },
                classList: {add() {}},
                dataset: {},
            };
        };
        const body = makeNode();
        body.hasAttribute = name => name === 'data-global-activity-nav'; // Simula el consumidor migrado.
        const head = makeNode();
        const document = {body, head, title: page, querySelector: () => null,
            createElementNS(namespace, tag) { assert.equal(namespace, 'http://www.w3.org/2000/svg'); return this.createElement(tag); }, // Simula la API SVG que usa el constructor real.
            createTextNode: textContent => ({textContent}), createElement(tag) {
            const node = makeNode();
            node.tagName = tag; // Conserva el tipo de elemento para las consultas del DOM simulado.
            if (tag === 'a') links.push(node);
            return node;
        }};
        const location = new URL(encodeURI(page), 'https://local.invalid/'); // Simula una ruta real.
        vm.runInNewContext(script, {document, URL, location, window: {location}, sessionStorage: {getItem: () => null}});
        return links.map(link => ({
            text: link.textContent,
            target: decodeURIComponent(new URL(link.href, 'https://local.invalid/' + encodeURI(page)).pathname.slice(1)),
            doc: new URL(link.href, 'https://local.invalid/' + encodeURI(page)).searchParams.get('doc'),
            title: link.title || '',
            // Las flechas son imágenes decorativas y su dirección ya no forma parte de textContent.
            icon: link.children.find(child => child.alt === '')?.src
        }));
    }
    // Valida cada acceso generado, incluyendo apuntes, índices, portal, anterior y siguiente.
    routes.slice(0, -1).forEach((page, i) => {
        const links = render(page, source);
        for (const link of links) {
            assert.ok(fs.existsSync(path.join(root, link.target)), page + ' -> ' + link.target);
            if (link.doc && page.startsWith(git)) assert.ok(fs.existsSync(path.join(root, git, 'Documentacion/apuntes', link.doc)), link.doc);
            if (link.icon) {
                const asset = new URL(link.icon, 'https://local.invalid/' + encodeURI(page));
                assert.equal(asset.origin, 'https://local.invalid');
                assert.ok(fs.existsSync(path.join(root, decodeURIComponent(asset.pathname.slice(1)))), asset.pathname);
            }
        }
        if (i > 0) assert.equal(links.find(link => link.title.startsWith('Anterior:'))?.target, routes[i - 1], page + ' anterior');
        if (i < routes.length - 1) assert.equal(links.find(link => link.title.startsWith('Siguiente:'))?.target, routes[i + 1], page + ' siguiente');
    });
});


// Verifica también el enlace estático de respaldo, sin depender de que se ejecute el HUD.
test('evaluación final ofrece un enlace HTML directo al primer laboratorio de Git', () => {
    const root = path.join(__dirname, '..'); // Raíz de la academia.
    const page = 'GIT y GITHUB/Evaluaciones/avanzado.html'; // Evaluación integradora.
    const source = fs.readFileSync(path.join(root, page), 'utf8'); // Lee su marcado real.
    const link = source.match(/class="academy-assessment-next-primary" href="([^"]+)"/); // Captura la acción de continuación.
    assert.ok(link, 'Falta el enlace de continuación estático');
    const target = decodeURIComponent(new URL(link[1], 'https://local.invalid/' + encodeURI(page)).pathname.slice(1));
    assert.equal(target, 'GIT y GITHUB/Laboratorios/Fundamentos/01-lab-fundamentos/index.html');
    assert.ok(fs.existsSync(path.join(root, target)));
});


// Modela el Range aplicado para probar el respaldo real con ambos controladores.
function mockCopySelection(document, onSelect) {
    let current;
    document.createRange = () => ({
        selectNodeContents(node) { this.node = node; },
        compareBoundaryPoints(_, other) { return this.node === other.node ? 0 : 1; },
        toString() { return this.node.textContent; },
    });
    document.defaultView = {
        Range: { START_TO_START: 0, END_TO_END: 2 },
        getSelection: () => ({
            get rangeCount() { return current ? 1 : 0; },
            getRangeAt: () => current,
            removeAllRanges() { current = null; onSelect(null); },
            addRange(range) { current = range; onSelect(range.node); },
        }),
    };
}

const clipboardSource = fs.readFileSync(path.join(__dirname, '../RESOURCES COURSE/js/clipboard.js'), 'utf8');

// Ejecuta el controlador real del kit con un portapapeles controlable, sin permisos del sistema.
test('P06: confirma copia, ofrece selección manual y descarta resultados anteriores', async () => {
    const vm = require('node:vm');
    const source = fs.readFileSync(path.join(__dirname, '../GIT y GITHUB/Proyectos/Avanzado/06-flujo-github-completo/actividad.js'), 'utf8');
    const fields = Object.fromEntries(['projName','projStack','kitOut','copyKit','copyMsg'].map(id => [id, {value: '', textContent: '', addEventListener(type, handler) { this[type] = handler; }}]));
    const requests = [];
    const timers = new Map();
    let timerId = 0;
    let selected = null;
    const navigator = {clipboard: {writeText(text) { return new Promise((resolve, reject) => requests.push({text, resolve, reject})); }}};
    const document = {getElementById: id => fields[id]};
    mockCopySelection(document, node => { selected = node; });
    fields.kitOut.ownerDocument = document;
    vm.runInNewContext(clipboardSource + '\n' + source, {document, navigator, setTimeout(fn) {timers.set(++timerId, fn); return timerId;}, clearTimeout(id) {timers.delete(id);}});
    for (const [stack, expected, excluded] of [['web', '.vscode/', 'node_modules/'], ['node', 'node_modules/', '.vscode/']]) {
        fields.projStack.value = stack;
        // Evalúa el resultado de cambiar el selector antes de probar el flujo de copia.
        fields.projStack.input();
        const [ignore] = fields.kitOut.textContent.split('=== README.md ===');
        assert.ok(ignore.split('\n').includes('.env'));
        assert.ok(ignore.split('\n').includes('.env.local'));
        assert.ok(ignore.split('\n').includes(expected));
        assert.ok(!ignore.split('\n').includes(excluded));
        assert.match(fields.kitOut.textContent, /git add -- \.gitignore README\.md\ngit diff --cached\ngit commit/);
    }
    const first = fields.copyKit.onclick();
    assert.match(fields.copyMsg.textContent, /Copiando/);
    assert.equal(requests[0].text, fields.kitOut.textContent);
    const second = fields.copyKit.onclick();
    requests[1].resolve();
    await second;
    assert.match(fields.copyMsg.textContent, /copiado al portapapeles/);
    requests[0].reject(new Error('permiso denegado'));
    await first;
    assert.match(fields.copyMsg.textContent, /copiado al portapapeles/);
    assert.equal(selected, null);
    const third = fields.copyKit.onclick();
    requests[2].reject(new Error('permiso denegado'));
    await third;
    assert.equal(selected, fields.kitOut);
    assert.match(fields.copyMsg.textContent, /seleccionado/);
    delete navigator.clipboard;
    await fields.copyKit.onclick();
    assert.match(fields.copyMsg.textContent, /seleccionado/);
    assert.equal(timers.size, 1);
    [...timers.values()][0]();
    assert.equal(fields.copyMsg.textContent, '');
});


// Comprueba que el laboratorio no anuncia ni selecciona una copia rechazada que ya quedó obsoleta.
test('laboratorios: el último intento controla el anuncio y la selección', async () => {
    const vm = require('node:vm');
    const source = fs.readFileSync(path.join(__dirname, '../GIT y GITHUB/Laboratorios/actividad.js'), 'utf8');
    const feedback = {textContent: ''};
    const requests = [];
    const selected = [];
    let click;
    const document = {addEventListener(type, fn) {click = fn;}, getElementById: () => feedback};
    mockCopySelection(document, node => {
        selected.length = 0;
        if (node) selected.push(node);
    });
    const navigator = {clipboard: {writeText(text) {return new Promise((resolve, reject) => requests.push({text, resolve, reject}));}}};
    vm.runInNewContext(clipboardSource + '\n' + source, {document, navigator, setTimeout: () => 1, clearTimeout() {}});
    const button = text => ({textContent: 'Copiar', previousElementSibling: {textContent: text, ownerDocument: document}});
    const first = button('git status');
    const second = button('git log');
    const invoke = node => click({target: {closest: selector => selector === '.copy-btn' ? node : null}});
    const old = invoke(first);
    const recent = invoke(second);
    requests[1].resolve();
    await recent;
    requests[0].reject(new Error('permiso'));
    await old;
    assert.equal(feedback.textContent, 'Comando copiado.');
    assert.equal(second.textContent, 'Copiado');
    assert.equal(first.textContent, 'No copiado');
    assert.equal(selected.length, 0);
    const fallback = invoke(second);
    requests[2].reject(new Error('permiso'));
    await fallback;
    assert.equal(selected[0], second.previousElementSibling);
    assert.match(feedback.textContent, /Comando seleccionado/);
});

// Protege los resultados esperados de todas las fichas tras retirar el corrector anterior.
test('el motor universal conserva la corrección de las 16 fichas Git', () => {
    for (const exercise of Object.values(cases)) {
        const answers = exercise.fields.map(([, kind, expected]) => kind === 'number' ? String(expected) : expected);
        assert.ok(evaluate(exercise.fields, answers).every(Boolean));
        assert.ok(evaluate(exercise.fields, []).every(result => !result));
    }
});


test('el simulador M01 valida puntos y etiquetas del dominio sin bloquear alias válidos', () => {
    // Contrasta formatos aceptados y rechazados mediante el generador real.
    const casos = [
    [
        "ana@ejemplo.com",
        true
    ],
    [
        "ana+git@ejemplo.com",
        true
    ],
    [
        "ana@@ejemplo.com",
        false
    ],
    [
        "ana@correo@ejemplo.com",
        false
    ],
    [
        "ana@ejemplo.com@otro",
        false
    ],
    [
        "ana@.ejemplo.com",
        false
    ],
    [
        "ana..a@ejemplo.com",
        false
    ],
    [
        "ana@ejemplo..com",
        false
    ],
    [
        ".ana@ejemplo.com",
        false
    ],
    [
        "ana.@ejemplo.com",
        false
    ],
    [
        "ana@-ejemplo.com",
        false
    ],
    [
        "ana@ejemplo-.com",
        false
    ],
    [
        "ana@ejemplo.com.",
        false
    ],
    [
        "ana@sub.ejemplo.com",
        true
    ],
    [
        "ana@mi-dominio.com",
        true
    ],
    [
        "ana@mañana.com",
        true
    ]
];
    // Comprueba cada resultado y que los casos inválidos no produzcan órdenes ejecutables.
    for (const [correo, esperado] of casos) {
        const resultado = modulo01Simulador.construirComandosGit({ nombre: 'Ana García', correo, rama: 'main', terminal: 'bash' });
        assert.equal(resultado.valido, esperado, correo);
        if (!esperado) assert.equal(resultado.textoComandos.includes('git config'), false, correo);
    }
});
