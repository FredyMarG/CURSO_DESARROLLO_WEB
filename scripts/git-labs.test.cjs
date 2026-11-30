const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const inspector = require('../GIT y GITHUB/Recursos/JS/git-inspector.js');

function lab(t) {
    const temp = fs.realpathSync(os.tmpdir());
    const root = fs.mkdtempSync(path.join(temp, 'curso-git-lab-'));
    const env = {
        ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: path.join(root, 'config-vacia'),
        GIT_TERMINAL_PROMPT: '0', GIT_EDITOR: 'true', GIT_CONFIG_COUNT: '0'
    };
    for (const key of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_COMMON_DIR', 'GIT_CONFIG',
        'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES']) delete env[key];
    t.after(() => {
        assert.equal(path.dirname(fs.realpathSync(root)), temp);
        assert.match(path.basename(root), /^curso-git-lab-/);
        fs.rmSync(root, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    });
    const run = (cwd, ...args) => {
        const result = spawnSync('git', ['-C', cwd, ...args], { env, encoding: 'utf8' });
        if (result.error) throw result.error;
        return result;
    };
    const git = (cwd, ...args) => {
        const result = run(cwd, ...args);
        assert.equal(result.status, 0, args.join(' ') + '\n' + result.stderr);
        return result.stdout.trim();
    };
    const configure = cwd => {
        git(cwd, 'config', '--local', 'user.name', 'Estudiante del laboratorio');
        git(cwd, 'config', '--local', 'user.email', 'laboratorio@example.invalid');
        git(cwd, 'config', '--local', 'core.autocrlf', 'false');
    };
    const file = (cwd, name, contents) => fs.writeFileSync(path.join(cwd, name), contents + '\n');
    const commit = (cwd, name, contents, label = name) => {
        file(cwd, name, contents);
        git(cwd, 'add', '--', name);
        git(cwd, 'commit', '-m', label);
        return git(cwd, 'rev-parse', 'HEAD');
    };
    const repo = path.join(root, 'repo');
    fs.mkdirSync(repo);
    git(repo, 'init', '-b', 'main');
    configure(repo);
    return { root, repo, git, run, file, commit, configure };
}

test('Configuración local, índice independiente y restauración de staging', t => {
    const { repo, git, file, commit } = lab(t);
    assert.match(git(repo, 'config', '--show-scope', '--get', 'user.email'), /^local\s+laboratorio@example\.invalid$/);
    commit(repo, 'app.txt', 'base');
    file(repo, 'app.txt', 'preparado');
    git(repo, 'add', '--', 'app.txt');
    file(repo, 'app.txt', 'borrador');
    assert.match(git(repo, 'status', '--short'), /^MM app\.txt$/);
    git(repo, 'restore', '--worktree', '--', 'app.txt');
    assert.equal(fs.readFileSync(path.join(repo, 'app.txt'), 'utf8'), 'preparado\n');
    git(repo, 'restore', '--staged', '--', 'app.txt');
    assert.match(git(repo, 'diff', '--name-status'), /^M\s+app\.txt$/);
});

test('dos clones divergen, el remoto rechaza el push y una integración conserva ambos cambios', t => {
    const { root, repo, git, run, commit, configure } = lab(t);
    const remote = path.join(root, 'origin.git');
    const other = path.join(root, 'dev-b');
    git(root, 'init', '--bare', '-b', 'main', remote);
    commit(repo, 'base.txt', 'base');
    git(repo, 'remote', 'add', 'origin', remote);
    git(repo, 'push', '-u', 'origin', 'main');
    git(root, 'clone', remote, other);
    configure(other);
    commit(other, 'b.txt', 'B');
    git(other, 'push', 'origin', 'main');
    commit(repo, 'a.txt', 'A');
    assert.notEqual(run(repo, 'push', 'origin', 'main').status, 0);
    git(repo, 'fetch', 'origin');
    assert.equal(git(repo, 'rev-list', '--left-right', '--count', 'HEAD...origin/main'), '1\t1');
    const divergent = git(repo, 'rev-parse', 'HEAD');
    assert.notEqual(run(repo, 'merge', '--ff-only', 'origin/main').status, 0);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), divergent);
    git(repo, 'merge', '--no-edit', 'origin/main');
    git(repo, 'push', 'origin', 'main');
    assert.equal(git(repo, 'ls-tree', '--name-only', 'HEAD'), 'a.txt\nb.txt\nbase.txt');
});

test('el portafolio personal integra dos commits y conserva el borrador fuera del remoto', t => {
    const { root, repo, git, file, commit } = lab(t);
    const verification = path.join(root, 'verificacion');
    file(repo, '.gitignore', '*.tmp');
    file(repo, 'notas.tmp', 'borrador');
    assert.match(git(repo, 'check-ignore', '-v', '--', 'notas.tmp'), /\*\.tmp/);
    git(repo, 'add', '--', '.gitignore');
    commit(repo, 'README.md', '# Mi portafolio');
    git(repo, 'switch', '-c', 'docs/mejora');
    const expected = commit(repo, 'README.md', '# Mi portafolio\nExplicación del objetivo');
    git(repo, 'switch', 'main');
    git(repo, 'merge', '--ff-only', 'docs/mejora');
    git(repo, 'init', '--bare', '--initial-branch=main', '../central.git');
    git(repo, 'remote', 'add', 'origin', '../central.git');
    git(repo, 'push', '-u', 'origin', 'main');
    git(repo, 'clone', '../central.git', verification);
    // El clon independiente prueba lo que se publicó y no depende del árbol de trabajo original.
    assert.equal(git(verification, 'rev-parse', 'HEAD'), expected);
    assert.equal(git(verification, 'branch', '--show-current'), 'main');
    assert.equal(git(verification, 'rev-list', '--count', 'HEAD'), '2');
    assert.equal(git(verification, 'ls-files'), '.gitignore\nREADME.md');
    assert.equal(fs.existsSync(path.join(repo, 'notas.tmp')), true);
});

test('el submódulo guarda una revisión exacta en lugar de copiar los archivos', t => {
    const { root, repo, git, commit, configure } = lab(t);
    const library = path.join(root, 'biblioteca');
    fs.mkdirSync(library);
    git(library, 'init', '-b', 'main');
    configure(library);
    const fixed = commit(library, 'manual.txt', 'Versión inicial');
    commit(repo, 'README.md', 'Aplicación');

    // Solo se permite transporte de archivos para esta dependencia de confianza creada por la prueba.
    git(repo, '-c', 'protocol.file.allow=always', 'submodule', 'add', '../biblioteca', 'dependencias/biblioteca');
    assert.equal(git(repo, 'ls-files', '--stage', '--', 'dependencias/biblioteca'),
        '160000 ' + fixed + ' 0\tdependencias/biblioteca');
    git(repo, 'commit', '-m', 'fija la dependencia');
    commit(library, 'manual.txt', 'Versión posterior');
    assert.match(git(repo, 'submodule', 'status'), new RegExp('^' + fixed + ' '));
});

test('un hook local que falla conserva el cambio en staging', t => {
    const { repo, git, run, file, commit } = lab(t);
    commit(repo, 'README.md', 'base');
    fs.mkdirSync(path.join(repo, 'hooks-practica'));
    const hook = path.join(repo, 'hooks-practica', 'pre-commit');
    const prepare = status => {
        fs.writeFileSync(hook, '#!/bin/sh\nexit ' + status + '\n', { mode: 0o755 });
        fs.chmodSync(hook, 0o755);
    };
    git(repo, 'config', '--local', 'core.hooksPath', 'hooks-practica');
    file(repo, 'README.md', 'edición');
    git(repo, 'add', '--', 'README.md');
    prepare(1);
    assert.notEqual(run(repo, 'commit', '-m', 'requiere corregir el control').status, 0);
    assert.match(git(repo, 'diff', '--cached', '--name-status'), /^M\s+README\.md$/);
    prepare(0);
    git(repo, 'commit', '-m', 'controle superado');
    assert.equal(git(repo, 'diff', '--cached', '--name-only'), '');
});

test('merge no-ff y squash producen distintos números de padres', t => {
    const { repo, git, commit } = lab(t);
    const base = commit(repo, 'base.txt', 'base');
    git(repo, 'switch', '-c', 'feature');
    const tip = commit(repo, 'feature.txt', 'nueva capacidad');
    git(repo, 'switch', '-c', 'ff', base);
    git(repo, 'merge', '--ff-only', 'feature');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), tip);
    git(repo, 'switch', '-c', 'con-merge', base);
    git(repo, 'merge', '--no-ff', '--no-edit', 'feature');
    assert.equal(git(repo, 'show', '-s', '--format=%P', 'HEAD').split(' ').length, 2);
    git(repo, 'switch', '-c', 'squash', base);
    git(repo, 'merge', '--squash', 'feature');
    git(repo, 'commit', '-m', 'integración squash');
    assert.equal(git(repo, 'show', '-s', '--format=%P', 'HEAD'), base);
});

for (const type of ['contenido', 'add/add', 'modify/delete']) {
    test('conflicto de ' + type + ' expone etapas verificables y acepta una resolución preparada', t => {
        const { repo, git, run, commit, file } = lab(t);
        commit(repo, 'base.txt', 'base');
        if (type !== 'add/add') commit(repo, 'conflict.txt', 'base');
        git(repo, 'switch', '-c', 'incoming');
        if (type === 'modify/delete') {
            git(repo, 'rm', 'conflict.txt');
            git(repo, 'commit', '-m', 'elimina');
        } else {
            commit(repo, 'conflict.txt', 'entrante');
        }
        git(repo, 'switch', 'main');
        commit(repo, 'conflict.txt', 'actual');
        assert.notEqual(run(repo, 'merge', '--no-edit', 'incoming').status, 0);
        const stages = git(repo, 'ls-files', '-u').split('\n').map(line => Number(line.split(/\s+/)[2]));
        assert.deepEqual(stages, { 'contenido': [1, 2, 3], 'add/add': [2, 3], 'modify/delete': [1, 2] }[type]);
        file(repo, 'conflict.txt', 'acordado');
        git(repo, 'add', 'conflict.txt');
        assert.equal(git(repo, 'ls-files', '-u'), '');
        git(repo, 'commit', '-m', 'resuelve');
        assert.equal(git(repo, 'show', 'HEAD:conflict.txt'), 'acordado');
    });
}

test('stash incluye archivos nuevos y el reflog conserva el commit anterior al reset', t => {
    const { repo, git, file, commit } = lab(t);
    commit(repo, 'app.txt', 'base');
    file(repo, 'app.txt', 'borrador');
    file(repo, 'notas.txt', 'anotación');
    git(repo, 'stash', 'push', '-u', '-m', 'lab');
    assert.equal(git(repo, 'status', '--short'), '');
    git(repo, 'stash', 'apply');
    assert.match(git(repo, 'stash', 'list'), /lab/);
    assert.equal(fs.readFileSync(path.join(repo, 'notas.txt'), 'utf8'), 'anotación\n');
    const tip = commit(repo, 'app.txt', 'siguiente');
    git(repo, 'reset', '--mixed', 'HEAD~1');
    assert.match(git(repo, 'reflog', '--format=%H'), new RegExp(tip));
    git(repo, 'branch', 'rescate', tip);
    assert.equal(git(repo, 'rev-parse', 'rescate'), tip);
});

test('rebase recrea el commit sobre main y conserva los cambios de ambos lados', t => {
    const { repo, git, commit } = lab(t);
    commit(repo, 'base.txt', 'base');
    git(repo, 'switch', '-c', 'tema');
    const old = commit(repo, 'tema.txt', 'tema');
    git(repo, 'switch', 'main');
    const base = commit(repo, 'main.txt', 'main');
    git(repo, 'switch', 'tema');
    git(repo, '-c', 'sequence.editor=true', 'rebase', '-i', 'main');
    assert.notEqual(git(repo, 'rev-parse', 'HEAD'), old);
    assert.equal(git(repo, 'rev-parse', 'HEAD^'), base);
    assert.equal(git(repo, 'ls-tree', '--name-only', 'HEAD'), 'base.txt\nmain.txt\ntema.txt');
});

test('bisect identifica la regresión; worktree y cherry-pick reproducen una corrección', t => {
    const { root, repo, git, commit } = lab(t);
    const good = commit(repo, 'estado.txt', 'pasa');
    const regression = commit(repo, 'estado.txt', 'falla');
    const later = commit(repo, 'notas.txt', 'resto');
    git(repo, 'bisect', 'start', later, good);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), regression);
    assert.match(git(repo, 'bisect', 'bad'), new RegExp(regression));
    git(repo, 'bisect', 'reset');
    const sibling = path.join(root, 'hotfix');
    git(repo, 'worktree', 'add', '-b', 'hotfix/practica', sibling, 'main');
    const fix = commit(sibling, 'estado.txt', 'pasa', 'fix: regresión');
    git(repo, 'cherry-pick', fix);
    assert.equal(git(repo, 'show', 'HEAD:estado.txt'), 'pasa');
});

test('ignore y rastreo son independientes; un objeto blob puede tener dos nombres', t => {
    const { repo, git, file, commit } = lab(t);
    const base = commit(repo, 'a.txt', 'igual');
    file(repo, 'b.txt', 'igual');
    file(repo, '.env', 'MARCADOR_FICTICIO');
    file(repo, '.gitignore', '.env');
    assert.match(git(repo, 'check-ignore', '-v', '--no-index', '.env'), /\.gitignore:1:\.env/);
    assert.equal(git(repo, 'ls-files', '--', '.env'), '');
    git(repo, 'add', '.');
    git(repo, 'commit', '-m', 'segundo archivo sin credencial');
    const blobA = git(repo, 'rev-parse', 'HEAD:a.txt');
    assert.equal(blobA, git(repo, 'rev-parse', 'HEAD:b.txt'));
    assert.equal(git(repo, 'cat-file', '-t', blobA), 'blob');
    assert.equal(git(repo, 'rev-parse', 'HEAD^'), base);
    git(repo, 'tag', '-a', 'v1.0.0', '-m', 'inicio');
    assert.equal(git(repo, 'cat-file', '-t', 'v1.0.0'), 'tag');
    assert.equal(git(repo, 'rev-parse', 'v1.0.0^{commit}'), git(repo, 'rev-parse', 'HEAD'));
});

test('el subconjunto del inspector coincide con Git para anclaje, negación y reglas por nivel', t => {
    const { repo, git, run, file } = lab(t);
    const basic = '/dist/\n!dist/keep.txt\n*.log\n!keep.log';
    const scoped = '!local.log';
    fs.mkdirSync(path.join(repo, 'src'));
    file(repo, '.gitignore', basic);
    file(repo, 'src/.gitignore', scoped);
    const rules = [...inspector.compile(basic), ...inspector.compile(scoped, 'src')];
    for (const target of ['dist/keep.txt', 'sub/dist/keep.txt', 'debug.log', 'keep.log', 'src/local.log', 'src/debug.log']) {
        const native = run(repo, 'check-ignore', '--no-index', '--', target);
        assert.ok([0, 1].includes(native.status), native.stderr);
        assert.equal(inspector.inspect(target, rules).ignored, native.status === 0, target);
    }
    assert.equal(git(repo, 'ls-files'), '');
});

test('pipeline local reproduce un enlace roto y comprueba que corregirlo restaura la salida 0', t => {
    const { repo, file } = lab(t);
    const checker = path.join(__dirname, 'check-links.cjs');
    const validate = () => spawnSync(process.execPath, [checker, '--root', repo],
        { encoding: 'utf8' });
    file(repo, 'index.html', '<a href="detalle.html">Detalle</a>');
    const failed = validate();
    assert.equal(failed.status, 1, failed.stderr);
    assert.match(failed.stdout, /detalle\.html/);
    file(repo, 'detalle.html', '<title>Detalle</title>');
    assert.equal(validate().status, 0);
});

