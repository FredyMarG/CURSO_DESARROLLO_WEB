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
        GIT_TERMINAL_PROMPT: '0', GIT_EDITOR: 'true', GIT_CONFIG_COUNT: '0', GIT_ALLOW_PROTOCOL: 'file', LC_ALL: 'C'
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
        assert.equal(result.status, 0, args.join(' ') + '\n' + result.stdout + '\n' + result.stderr);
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

test('M09: una publicación explícita de etiqueta excluye ramas homónimas y demás etiquetas', t => {
    const { root, repo, git, run, commit } = lab(t); // Usa repositorios desechables y configuración aislada.
    commit(repo, 'release.txt', 'Entrega inicial'); // Da a la rama y a ambas etiquetas un commit alcanzable.
    const remote = path.join(root, 'publicacion.git'); // Conserva el remoto de ensayo junto a la copia local.
    git(root, 'init', '--bare', remote); // Inicializa el destino vacío.
    git(repo, 'remote', 'add', 'origin', remote); // Publica siempre hacia el destino desechable.
    git(repo, 'branch', 'v1.0.0'); // Crea una rama con el mismo nombre que la versión.
    git(repo, 'tag', '-a', 'v1.0.0', '-m', 'Entrega inicial'); // Crea la etiqueta que sí corresponde enviar.
    git(repo, 'tag', '-a', 'v0.9.0', '-m', 'Ensayo'); // Crea otra etiqueta anotada que puede enviar followTags.
    git(repo, 'config', '--local', 'push.followTags', 'true'); // Reproduce una configuración que publica etiquetas alcanzables.
    assert.match(run(repo, 'push', 'origin', 'v1.0.0').stderr, /matches more than one/); // El nombre corto resulta ambiguo.
    git(repo, 'push', '--no-follow-tags', 'origin', 'refs/tags/v1.0.0'); // Ejecuta la orden del simulador.
    assert.equal(git(remote, 'for-each-ref', '--format=%(refname)'), 'refs/tags/v1.0.0'); // Acredita la única referencia publicada.
});

test('M06: reset por ruta y restore staged respetan la fuente sin mover HEAD ni modificar el disco', t => {
    // Aísla la práctica de la configuración y los archivos reales del estudiante.
    const { repo, git, file, commit } = lab(t);
    // Confirma contenidos distintos para poder identificar la revisión que alimenta el índice.
    commit(repo, 'texto.txt', 'padre');
    const head = commit(repo, 'texto.txt', 'actual');
    // Prepara una tercera versión para que el disco difiera de los dos commits.
    file(repo, 'texto.txt', 'borrador');
    git(repo, 'add', '--', 'texto.txt');

    // La fuente explícita HEAD~1 deja una diferencia preparada contra el commit actual.
    git(repo, 'reset', 'HEAD~1', '--', 'texto.txt');
    assert.equal(git(repo, 'show', ':texto.txt'), 'padre');
    assert.equal(git(repo, 'diff', '--staged', '--name-only'), 'texto.txt');

    // Restore toma HEAD por defecto. Vuelve a preparar el borrador para probar reset desde un estado equivalente.
    git(repo, 'restore', '--staged', '--', 'texto.txt');
    assert.equal(git(repo, 'show', ':texto.txt'), 'actual');
    assert.equal(git(repo, 'diff', '--staged', '--name-only'), '');
    git(repo, 'add', '--', 'texto.txt');
    git(repo, 'reset', 'HEAD', '--', 'texto.txt');

    // La versión de HEAD coincide con el índice, y el borrador queda únicamente en el disco.
    assert.equal(git(repo, 'show', ':texto.txt'), 'actual');
    assert.equal(git(repo, 'status', '--porcelain').trimEnd(), 'M texto.txt');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), head);
    assert.equal(fs.readFileSync(path.join(repo, 'texto.txt'), 'utf8'), 'borrador\n');
});

test('M10: cherry-pick independiente aplica y un parche dependiente permite volver al estado inicial', t => {
    // Prepara una rama donante cuyos cambios independientes tienen rutas distintas.
    const { repo, git, run, commit } = lab(t);
    commit(repo, 'base.txt', 'base');
    git(repo, 'switch', '-c', 'parche');
    commit(repo, 'notas.txt', 'primero');
    const independent = commit(repo, 'arreglo.txt', 'segundo');
    git(repo, 'switch', 'main');
    git(repo, 'cherry-pick', independent);
    assert.equal(git(repo, 'show', '--name-only', '--format=', 'HEAD'), 'arreglo.txt');

    // El segundo parche necesita un archivo que la rama de destino carece.
    const before = git(repo, 'rev-parse', 'HEAD');
    git(repo, 'switch', '-c', 'dependiente');
    commit(repo, 'dependencia.txt', 'primero');
    const dependent = commit(repo, 'dependencia.txt', 'segundo');
    git(repo, 'switch', 'main');
    assert.equal(run(repo, 'cherry-pick', dependent).status, 1);
    assert.match(git(repo, 'status', '--short'), /^DU dependencia\.txt$/);
    git(repo, 'cherry-pick', '--abort');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), before);
    assert.equal(git(repo, 'status', '--short'), '');
});

test('M13: fsck deja de listar un blob inalcanzable cuando el índice lo referencia', t => {
    // Escribe un blob en la base de objetos sin indexarlo ni confirmarlo.
    const { repo, git, file, commit } = lab(t);
    commit(repo, 'base.txt', 'base');
    const head = git(repo, 'rev-parse', 'HEAD');
    file(repo, 'prueba.txt', 'objeto nuevo');
    const object = git(repo, 'hash-object', '-w', '--', 'prueba.txt');
    const unreachable = 'unreachable blob ' + object;
    assert.ok(git(repo, 'fsck', '--unreachable').split(/\r?\n/).includes(unreachable));

    // Repite la misma inspección tras preparar el blob y comprueba que sigue protegido sin reflogs.
    git(repo, 'add', '--', 'prueba.txt');
    assert.equal(git(repo, 'rev-parse', ':prueba.txt'), object);
    assert.ok(!git(repo, 'fsck', '--unreachable').split(/\r?\n/).includes(unreachable));
    assert.ok(!git(repo, 'fsck', '--unreachable', '--no-reflogs').split(/\r?\n/).includes(unreachable));
    assert.equal(git(repo, 'rev-parse', 'HEAD'), head);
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

// Comprueba la selección de fragmentos con Git real, sin modificar el repositorio del curso.
test('la selección parcial conserva una modificación sin confirmar', t => {
    const { repo, git, file, commit } = lab(t);
    // Las veinte líneas separan las dos modificaciones en fragmentos independientes.
    const lines = Array.from({ length: 20 }, (_, i) => 'linea ' + (i + 1));
    commit(repo, 'manual.txt', lines.join('\n'));
    // Modifica la segunda línea y la penúltima, conservando el contexto intermedio.
    lines[1] = 'introduccion corregida';
    lines[18] = 'borrador pendiente';
    file(repo, 'manual.txt', lines.join('\n'));
    // Simula las respuestas del estudiante a los dos fragmentos de git add -p.
    const result = spawnSync('git', ['-C', repo, 'add', '-p', '--', 'manual.txt'], {
        input: 'y\nn\n', encoding: 'utf8', env: { ...process.env, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: path.join(repo, '..', 'config-vacia'), GIT_CONFIG_COUNT: '0', GIT_TERMINAL_PROMPT: '0' }
    });
    assert.equal(result.status, 0, result.stderr);
    // Cada comparación debe mostrar exclusivamente la modificación de su estado.
    const staged = git(repo, 'diff', '--staged');
    const pending = git(repo, 'diff');
    assert.match(staged, /introduccion corregida/);
    assert.doesNotMatch(staged, /borrador pendiente/);
    assert.match(pending, /borrador pendiente/);
    // El commit registra únicamente lo preparado y mantiene la edición pendiente.
    git(repo, 'commit', '-m', 'docs: corrige introduccion');
    assert.match(git(repo, 'show', 'HEAD:manual.txt'), /introduccion corregida/);
    assert.doesNotMatch(git(repo, 'show', 'HEAD:manual.txt'), /borrador pendiente/);
    assert.match(git(repo, 'status', '--porcelain'), /M manual\.txt/);
});

// Comprueba que una revisión imposible de probar no se clasifica artificialmente.
test('bisect skip conserva la incertidumbre entre candidatos', t => {
    const { repo, git, run, commit } = lab(t);
    // Construye un historial lineal con un límite conocido y un candidato indeterminado.
    const first = commit(repo, 'estado.txt', 'OK');
    // Un cambio documental permite crear una segunda revisión buena sin un commit vacío.
    commit(repo, 'notas.txt', 'segunda revision correcta');
    const unknown = commit(repo, 'estado.txt', 'INDETERMINADO');
    const bad = commit(repo, 'estado.txt', 'ERROR');
    const tip = commit(repo, 'notas.txt', 'ultima revision');
    git(repo, 'bisect', 'start', tip, first);
    // Clasifica por contenido real y detén la búsqueda cuando Git informe ambigüedad.
    let ambiguous = false;
    for (let attempt = 0; attempt < 6; attempt++) {
        const value = git(repo, 'show', 'HEAD:estado.txt');
        const classification = value === 'INDETERMINADO' ? 'skip' : value === 'OK' ? 'good' : 'bad';
        const result = run(repo, 'bisect', classification);
        const output = result.stdout + result.stderr;
        if (result.status === 2) {
            assert.ok(output.includes(unknown), output);
            assert.ok(output.includes(bad), output);
            ambiguous = true;
            break;
        }
        assert.equal(result.status, 0, output);
    }
    // No debe anunciarse un único culpable cuando dos revisiones siguen siendo posibles.
    assert.equal(ambiguous, true);
    git(repo, 'bisect', 'reset');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), tip);
});

test('bisect run conserva los límites tras un fallo fatal de la prueba', t => {
    const { repo, git, run, commit } = lab(t);
    const good = commit(repo, 'sistema.txt', 'estado=OK');
    const pending = commit(repo, 'notas.txt', 'revision intermedia');
    const bad = commit(repo, 'sistema.txt', 'estado=ERROR');
    git(repo, 'bisect', 'start', bad, good);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), pending);
    const before = git(repo, 'bisect', 'log');
    const result = run(repo, 'bisect', 'run', 'sh', '-c', 'exit 128');
    assert.notEqual(result.status, 0);
    assert.match(result.stderr + result.stdout, /128/);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), pending);
    assert.equal(git(repo, 'bisect', 'log'), before);
    git(repo, 'bisect', 'reset');
    assert.equal(git(repo, 'symbolic-ref', '--short', 'HEAD'), 'main');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), bad);
});

// Reproduce el objetivo central del proyecto de mantenimiento multiversión.
test('worktree y cherry-pick mantienen dos versiones con correcciones selectivas', t => {
    const { root, repo, git, commit } = lab(t);
    // La versión inicial comparte el manual que después requerirá una corrección.
    const initial = commit(repo, 'manual.txt', 'errata');
    git(repo, 'tag', '-a', 'v1.0.0', '-m', 'inicio');
    git(repo, 'branch', 'mantenimiento/1.x', initial);
    // La rama principal añade una capacidad exclusiva de la versión siguiente.
    commit(repo, 'novedades.txt', 'capacidad exclusiva');
    git(repo, 'tag', '-a', 'v2.0.0', '-m', 'segunda version');
    const maintenance = path.join(root, 'mantenimiento');
    git(repo, 'worktree', 'add', maintenance, 'mantenimiento/1.x');
    // Confirma la corrección en main y aplica únicamente ese parche en mantenimiento.
    const fix = commit(repo, 'manual.txt', 'corregido', 'fix: corrige errata');
    git(maintenance, 'cherry-pick', fix);
    assert.notEqual(git(maintenance, 'rev-parse', 'HEAD'), fix);
    assert.equal(git(maintenance, 'show', 'HEAD:manual.txt'), 'corregido');
    assert.equal(git(repo, 'show', 'HEAD:manual.txt'), 'corregido');
    assert.equal(git(maintenance, 'ls-files', '--', 'novedades.txt'), '');
    assert.equal(git(repo, 'ls-files', '--', 'novedades.txt'), 'novedades.txt');
    // Las etiquetas nuevas conservan el estado de cada versión sin alterar las anteriores.
    git(maintenance, 'tag', '-a', 'v1.0.1', '-m', 'correccion');
    git(repo, 'tag', '-a', 'v2.0.1', '-m', 'correccion');
    assert.equal(git(repo, 'rev-parse', 'v1.0.0^{commit}'), initial);
    assert.equal(git(repo, 'show', 'v1.0.1:manual.txt'), 'corregido');
    assert.equal(git(repo, 'show', 'v2.0.1:novedades.txt'), 'capacidad exclusiva');
    // Retira exclusivamente el árbol temporal tras comprobar que está limpio.
    git(repo, 'worktree', 'remove', maintenance);
});

// Cada prueba crea un escenario distinto del guion. Los cambios de rama, historial o remoto ocurren en el recinto de lab().
const modes = ['semiguiada', 'autónoma'];

function localRemote(labState) {
    const { root, repo, git } = labState;
    const remote = path.join(root, 'central.git');
    // El remoto bare guarda referencias sin tener un árbol de trabajo que pueda recibir ediciones accidentales.
    git(root, 'init', '--bare', '-b', 'main', remote);
    git(repo, 'remote', 'add', 'origin', remote);
    git(repo, 'push', '-u', 'origin', 'main');
    return remote;
}

function validateLinks(repo) {
    return spawnSync(process.execPath, [path.join(__dirname, 'check-links.cjs'), '--root', repo], { encoding: 'utf8' });
}

for (const mode of modes) {
    const autonomous = mode === 'autónoma';

    test('P01 variante ' + mode + ': separa aportes y verifica el clon', t => {
        const fixture = lab(t);
        const { root, repo, git, file, commit } = fixture;
        file(repo, '.gitignore', '*.tmp');
        file(repo, 'borrador.tmp', 'anotaciones privadas de la práctica');
        git(repo, 'add', '.gitignore');
        commit(repo, 'README.md', '# Manual incompleto');
        const remote = localRemote(fixture);
        git(repo, 'switch', '-c', 'docs/bienvenida');
        const welcome = commit(repo, 'README.md', '# Manual\nBienvenida al equipo', 'docs: completa la bienvenida');
        git(repo, 'switch', 'main');
        git(repo, 'merge', '--ff-only', 'docs/bienvenida');
        assert.equal(git(repo, 'rev-parse', 'HEAD'), welcome);
        if (autonomous) {
            git(repo, 'switch', '-c', 'docs/contactos');
            commit(repo, 'contactos.md', 'Canal general del equipo', 'docs: agrega contactos');
            git(repo, 'switch', 'main');
            git(repo, 'merge', '--ff-only', 'docs/contactos');
        }
        git(repo, 'push', 'origin', 'main');
        const clone = path.join(root, 'revisor');
        git(root, 'clone', remote, clone);
        assert.equal(git(clone, 'rev-parse', 'HEAD'), git(repo, 'rev-parse', 'HEAD'));
        assert.match(git(clone, 'show', 'HEAD:README.md'), /Bienvenida/);
        assert.equal(git(clone, 'rev-list', '--count', 'HEAD'), autonomous ? '3' : '2');
        assert.equal(git(clone, 'ls-files', '--', 'borrador.tmp'), '');
        assert.ok(fs.existsSync(path.join(repo, 'borrador.tmp')));
    });

    test('P02 variante ' + mode + ': conserva el log local y aplica excepciones', t => {
        const { repo, git, file, commit } = lab(t);
        fs.mkdirSync(path.join(repo, 'logs'));
        const tracked = autonomous ? 'logs/privado.log' : 'logs/antiguo.log';
        commit(repo, tracked, 'registro ficticio inicialmente rastreado');
        file(repo, '.gitignore', autonomous ? 'logs/\n!logs/conservar.log' : 'logs/*.log\n!logs/conservar.log');
        file(repo, 'logs/ruido.log', 'temporal');
        file(repo, 'logs/conservar.log', 'bitácora de muestra');
        assert.match(git(repo, 'ls-files', '--', tracked), /\.log$/);
        // Git no evalúa una excepción dentro de una carpeta excluida: hay que excluir su contenido.
        if (autonomous) {
            assert.match(git(repo, 'check-ignore', '-v', 'logs/conservar.log'), /^\.gitignore:1:logs\//);
            file(repo, '.gitignore', 'logs/*\n!logs/conservar.log');
        }
        git(repo, 'rm', '--cached', '--', tracked);
        git(repo, 'add', '.gitignore', 'logs/conservar.log');
        git(repo, 'commit', '-m', 'fix: ajusta la politica de registros');
        assert.equal(git(repo, 'ls-files', '--', 'logs'), 'logs/conservar.log');
        assert.match(git(repo, 'status', '--short', '--ignored'), /!! logs\/ruido\.log/);
        assert.ok(fs.existsSync(path.join(repo, tracked)));
        for (const [type, breaking, message, bump] of [
            ['fix', false, 'fix: corrige salida', 'PATCH'],
            ['feat', false, 'feat: agrega informe', 'MINOR'],
            ['feat', true, 'feat!: retira una opcion publica', 'MAJOR'],
        ]) {
            const result = inspector.generateCommit(type, '', message.split(': ')[1], breaking);
            assert.deepEqual(result, { ok: true, message, bump });
        }
    });

    test('P03 variante ' + mode + ': propaga la corrección por las líneas correctas', t => {
        const fixture = lab(t);
        const { root, repo, git, commit } = fixture;
        commit(repo, 'manual.txt', 'manual inicial');
        git(repo, 'tag', '-a', 'v1.0.0', '-m', 'primera entrega');
        if (autonomous) localRemote(fixture);
        git(repo, 'switch', '-c', 'develop');
        git(repo, 'switch', '-c', 'feature/manual');
        const improvement = commit(repo, 'ejemplos.txt', 'ejemplo compatible', 'feat: agrega ejemplos');
        git(repo, 'switch', 'develop');
        git(repo, 'merge', '--no-ff', '--no-edit', 'feature/manual');
        if (!autonomous) {
            git(repo, 'switch', '-c', 'release/1.1.0');
            commit(repo, 'version.txt', '1.1.0', 'chore: prepara entrega');
            git(repo, 'switch', 'main');
            git(repo, 'merge', '--no-ff', '--no-edit', 'release/1.1.0');
            git(repo, 'tag', '-a', 'v1.1.0', '-m', 'entrega compatible');
        }
        git(repo, 'switch', 'main');
        git(repo, 'switch', '-c', 'hotfix/manual');
        const fix = commit(repo, 'manual.txt', 'manual corregido', 'fix: corrige el manual');
        git(repo, 'switch', 'main');
        git(repo, 'merge', '--no-ff', '--no-edit', 'hotfix/manual');
        const version = autonomous ? 'v1.0.1' : 'v1.1.1';
        git(repo, 'tag', '-a', version, '-m', 'parche urgente');
        if (autonomous) {
            git(repo, 'push', 'origin', 'main', version);
            assert.match(git(repo, 'ls-remote', '--tags', 'origin'), /refs\/tags\/v1\.0\.1/);
            assert.equal(git(repo, 'ls-tree', '--name-only', version, '--', 'ejemplos.txt'), '');
        }
        git(repo, 'switch', 'develop');
        git(repo, 'merge', '--no-ff', '--no-edit', 'main');
        assert.equal(git(repo, 'show', 'HEAD:manual.txt'), 'manual corregido');
        git(repo, 'merge-base', '--is-ancestor', improvement, 'develop');
        git(repo, 'merge-base', '--is-ancestor', fix, version);
    });

    test('P04 variante ' + mode + ': la integración corresponde al cambio revisado', t => {
        const fixture = lab(t);
        const { root, repo, git, run, commit, configure } = fixture;
        commit(repo, 'README.md', 'Instalación: pendiente\nSeguridad: mantener');
        const remote = localRemote(fixture);
        const reviewer = path.join(root, 'revisor');
        git(root, 'clone', remote, reviewer);
        configure(reviewer);
        git(repo, 'switch', '-c', 'docs/propuesta');
        const first = commit(repo, 'README.md', 'Instalacion: git --version', 'docs: propone instrucciones');
        git(repo, 'push', 'origin', 'docs/propuesta');
        git(reviewer, 'fetch', 'origin');
        assert.match(git(reviewer, 'diff', 'origin/main...origin/docs/propuesta'), /^-Seguridad/m);
        const reviewed = commit(repo, 'README.md', 'Instalacion: git --version\nSeguridad: mantener', 'docs: reincorpora la seccion observada');
        git(repo, 'push', 'origin', 'docs/propuesta');
        git(reviewer, 'fetch', 'origin');
        assert.notEqual(first, reviewed);
        assert.equal(git(reviewer, 'rev-parse', 'origin/docs/propuesta'), reviewed);
        if (autonomous) {
            commit(reviewer, 'README.md', 'Instalacion: comprueba la terminal\nSeguridad: mantener', 'docs: aclara la terminal');
            assert.equal(run(reviewer, 'merge', '--no-ff', 'origin/docs/propuesta').status, 1);
            assert.match(git(reviewer, 'ls-files', '-u'), /README\.md/);
            commit(reviewer, 'README.md', 'Instalacion: comprueba la terminal y ejecuta git --version\nSeguridad: mantener', 'merge: conserva las dos instrucciones');
        } else {
            git(reviewer, 'merge', '--no-ff', '--no-edit', 'origin/docs/propuesta');
        }
        assert.equal(git(reviewer, 'rev-parse', 'HEAD^2'), reviewed);
        assert.match(git(reviewer, 'show', 'HEAD:README.md'), /git --version\nSeguridad: mantener/);
        git(reviewer, 'push', 'origin', 'main');
        assert.equal(git(reviewer, 'status', '--short'), '');
    });

    test('P05 variante ' + mode + ': rescata referencias y localiza la regresión', t => {
        const { repo, git, file, commit } = lab(t);
        const good = commit(repo, 'estado.txt', 'OK inicial');
        commit(repo, 'estado.txt', 'OK antes de la regresion');
        const bad = commit(repo, 'estado.txt', 'ERROR primer fallo');
        commit(repo, 'estado.txt', 'ERROR segundo fallo');
        const last = commit(repo, 'estado.txt', 'ERROR actual');
        git(repo, 'branch', 'respaldo');
        if (autonomous) {
            git(repo, 'switch', '-c', 'hotfix', good);
            commit(repo, 'correccion.txt', 'mitigacion puntual', 'fix: prepara mitigacion');
            git(repo, 'switch', 'main');
        }
        file(repo, 'borrador.txt', 'borrador sin seguimiento');
        git(repo, 'stash', 'push', '-u', '-m', 'borrador de rescate');
        git(repo, 'reset', '--hard', 'HEAD~1');
        assert.equal(git(repo, 'rev-parse', 'HEAD@{1}'), last);
        git(repo, 'branch', 'rescate', 'HEAD@{1}');
        git(repo, 'switch', 'rescate');
        git(repo, 'bisect', 'start', last, good);
        let candidates = [];
        for (let probe = 0; probe < 4; probe++) {
            git(repo, 'bisect', git(repo, 'show', 'HEAD:estado.txt').startsWith('OK') ? 'good' : 'bad');
            // Las referencias conservan las revisiones comprobadas y permiten ignorar variaciones del mensaje de Git.
            const passed = git(repo, 'for-each-ref', '--format=%(objectname)', 'refs/bisect/good-*').split(/\r?\n/);
            candidates = git(repo, 'rev-list', 'refs/bisect/bad', '--not', ...passed).split(/\r?\n/);
            if (candidates.length === 1) break;
        }
        assert.deepEqual(candidates, [bad]);
        git(repo, 'bisect', 'reset');
        git(repo, 'stash', 'apply', 'stash@{0}');
        assert.equal(fs.readFileSync(path.join(repo, 'borrador.txt'), 'utf8').trim(), 'borrador sin seguimiento');
        assert.match(git(repo, 'stash', 'list'), /borrador de rescate/);
        if (autonomous) {
            git(repo, 'cherry-pick', 'hotfix');
            assert.equal(git(repo, 'show', 'HEAD:correccion.txt'), 'mitigacion puntual');
        }
        assert.equal(git(repo, 'rev-parse', 'respaldo'), last);
    });

    test('P06 variante ' + mode + ': valida la revisión que etiqueta', t => {
        const fixture = lab(t);
        const { repo, git, file, commit } = fixture;
        file(repo, '.gitignore', '.env.ficticio');
        file(repo, '.env.ficticio', 'TOKEN=DEMO_SIN_VALOR');
        git(repo, 'add', '.gitignore');
        commit(repo, 'index.html', '<a href="index.html">Inicio</a>');
        const remote = localRemote(fixture);
        git(repo, 'switch', '-c', 'docs/entrega');
        const failed = commit(repo, 'index.html', '<a href="manual.html">Manual</a>', 'docs: agrega acceso al manual');
        assert.equal(validateLinks(repo).status, 1);
        const repaired = commit(repo, 'manual.html', '<title>Manual</title>', 'fix: incorpora el destino');
        assert.notEqual(repaired, failed);
        git(repo, 'switch', 'main');
        if (autonomous) commit(repo, 'FAQ.md', '# Preguntas independientes');
        git(repo, 'merge', '--no-ff', '--no-edit', 'docs/entrega');
        assert.equal(validateLinks(repo).status, 0);
        git(repo, 'tag', '-a', 'v1.1.0', '-m', 'publica el manual compatible');
        const released = git(repo, 'rev-parse', 'HEAD');
        git(repo, 'push', 'origin', 'main', 'v1.1.0');
        assert.equal(git(remote, 'rev-parse', 'v1.1.0^{commit}'), released);
        assert.equal(git(repo, 'ls-files', '--', '.env.ficticio'), '');
        if (autonomous) {
            commit(repo, 'manual.html', '<title>Manual revisado</title>', 'fix: corrige titulo');
            assert.equal(validateLinks(repo).status, 0);
            git(repo, 'tag', '-a', 'v1.1.1', '-m', 'parche de documentacion');
            assert.equal(git(repo, 'rev-parse', 'v1.1.0^{commit}'), released);
            assert.notEqual(git(repo, 'rev-parse', 'v1.1.1^{commit}'), released);
        }
    });

    test('P07 variante ' + mode + ': distingue los fallos por causa y SHA', t => {
        const { root, repo, git, commit } = lab(t);
        const baseline = commit(repo, 'portal.html', '<a href="portal.html">Portal</a>');
        assert.equal(validateLinks(repo).status, 0);
        const defective = commit(repo, 'portal.html', '<a href="guia-omitida.html">Guia</a>');
        const failure = validateLinks(repo);
        assert.equal(failure.status, 1);
        assert.match(failure.stdout, /portal\.html:1: guia-omitida\.html/);
        if (!autonomous) {
            assert.notEqual(validateLinks(path.join(root, 'no-es-la-raiz')).status, 0);
            assert.equal(spawnSync(path.join(root, 'node-inexistente'), []).error?.code, 'ENOENT');
        }
        const fixed = autonomous
            ? commit(repo, 'guia-omitida.html', '<title>Guia de la entrega</title>', 'fix: incorpora recurso omitido')
            : commit(repo, 'portal.html', '<a href="portal.html">Portal</a>', 'fix: restablece el destino');
        assert.equal(new Set([baseline, defective, fixed]).size, 3);
        assert.equal(validateLinks(repo).status, 0);
        assert.equal(git(repo, 'rev-parse', 'HEAD'), fixed);
    });

    test('P08 variante ' + mode + ': verificación remota del parche selectivo', t => {
        const fixture = lab(t);
        const { root, repo, git, commit } = fixture;
        const old = commit(repo, 'manual.txt', autonomous ? 'Instalador: omite paso esencial' : 'Manual: instalcion');
        git(repo, 'branch', 'mantenimiento', old);
        git(repo, 'tag', '-a', 'v1.0.0', '-m', 'version anterior');
        const exclusive = autonomous ? 'instalador-nuevo.txt' : 'novedades.txt';
        commit(repo, exclusive, 'mejora exclusiva de la linea 2');
        git(repo, 'tag', '-a', 'v2.0.0', '-m', 'version nueva');
        const remote = localRemote(fixture);
        const worktree = path.join(root, 'mantenimiento');
        git(repo, 'worktree', 'add', worktree, 'mantenimiento');
        const text = autonomous ? 'Instalador: documenta el paso esencial' : 'Manual: instalacion';
        const fix = commit(repo, 'manual.txt', text, 'fix: corrige las instrucciones');
        git(worktree, 'cherry-pick', fix);
        git(repo, 'tag', '-a', 'v2.0.1', '-m', 'correccion nueva');
        git(worktree, 'tag', '-a', 'v1.0.1', '-m', 'correccion anterior');
        git(repo, 'push', 'origin', 'main', 'mantenimiento', 'v1.0.0', 'v1.0.1', 'v2.0.0', 'v2.0.1');
        const clone = path.join(root, 'verificacion');
        git(root, 'clone', remote, clone);
        assert.equal(git(clone, 'show', 'v1.0.1:manual.txt'), text);
        assert.equal(git(clone, 'show', 'v2.0.1:manual.txt'), text);
        assert.equal(git(clone, 'ls-tree', '--name-only', 'v1.0.1', '--', exclusive), '');
        assert.equal(git(clone, 'ls-tree', '--name-only', 'v2.0.1', '--', exclusive), exclusive);
        assert.equal(git(clone, 'rev-parse', 'v1.0.0^{commit}'), old);
        assert.notEqual(git(clone, 'rev-parse', 'origin/mantenimiento'), git(clone, 'rev-parse', 'origin/main'));
        git(repo, 'worktree', 'remove', worktree);
    });
}

test('retos de Fundamentos, Configuración e Historial: estados del índice, error de clave y referencia', t => {
    const { repo, git, run, commit, file } = lab(t);
    const first = commit(repo, 'README.md', 'original');
    file(repo, 'README.md', 'version preparada');
    git(repo, 'add', 'README.md');
    file(repo, 'README.md', 'version pendiente');
    assert.match(git(repo, 'status', '--short'), /^MM README\.md$/);
    git(repo, 'commit', '-m', 'docs: registra la version preparada');
    const after = git(repo, 'rev-parse', 'HEAD');
    assert.equal(git(repo, 'show', 'HEAD:README.md'), 'version preparada');
    assert.match(git(repo, 'diff', '--', 'README.md'), /\+version pendiente/);
    assert.equal(git(repo, '-c', 'user.name=Temporal', 'config', '--get', 'user.name'), 'Temporal');
    assert.equal(git(repo, 'config', '--local', '--get', 'user.name'), 'Estudiante del laboratorio');
    const missing = run(repo, 'config', '--get', 'curso.clave-inexistente');
    assert.equal(missing.status, 1);
    assert.equal(missing.stdout, '');
    assert.notEqual(run(repo, 'rev-parse', '--verify', 'HEAD~2').status, 0);
    assert.equal(git(repo, 'rev-parse', '--verify', 'HEAD~1'), first);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), after);
});

test('reto Remotos: publica sin configurar upstream y restablece el seguimiento', t => {
    const { root, repo, git, run, commit } = lab(t);
    const sha = commit(repo, 'README.md', 'manual');
    const bare = path.join(root, 'sin-seguimiento.git');
    git(root, 'init', '--bare', '-b', 'main', bare);
    git(repo, 'remote', 'add', 'origin', bare);
    git(repo, '-c', 'push.autoSetupRemote=false', 'push', 'origin', 'main');
    assert.notEqual(run(repo, 'rev-parse', '--verify', '@{upstream}').status, 0);
    git(repo, 'branch', '--set-upstream-to=origin/main', 'main');
    assert.equal(git(repo, 'rev-parse', '@{upstream}'), sha);
    assert.match(git(repo, 'branch', '-vv'), /\[origin\/main\]/);
});

test('reto Ramas: el rechazo ff-only preserva la punta y el merge conserva ambos padres', t => {
    const { repo, git, run, commit } = lab(t);
    commit(repo, 'base.txt', 'base común');
    git(repo, 'switch', '-c', 'feature');
    const feature = commit(repo, 'manual.txt', 'manual');
    git(repo, 'switch', 'main');
    const main = commit(repo, 'indice.txt', 'índice');
    assert.notEqual(run(repo, 'merge', '--ff-only', 'feature').status, 0);
    assert.equal(git(repo, 'rev-parse', 'HEAD'), main);
    git(repo, 'merge', '--no-edit', 'feature');
    assert.equal(git(repo, 'show', '-s', '--format=%P', 'HEAD'), main + ' ' + feature);
    assert.equal(git(repo, 'ls-tree', '--name-only', 'HEAD'), 'base.txt\nindice.txt\nmanual.txt');
});

test('reto Conflictos: aborta un add/add y después integra conservando ambas aportaciones', t => {
    const { repo, git, run, commit } = lab(t);
    commit(repo, 'base.txt', 'base');
    git(repo, 'switch', '-c', 'feature');
    const incoming = commit(repo, 'config.txt', 'cache=on');
    git(repo, 'switch', 'main');
    const before = commit(repo, 'config.txt', 'tema=oscuro');
    assert.equal(run(repo, 'merge', 'feature').status, 1);
    assert.deepEqual(git(repo, 'ls-files', '-u').split('\n').map(line => line.split(/\s+/)[2]), ['2', '3']);
    git(repo, 'merge', '--abort');
    assert.equal(git(repo, 'status', '--short'), '');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), before);
    assert.equal(run(repo, 'merge', 'feature').status, 1);
    commit(repo, 'config.txt', 'tema=oscuro\ncache=on', 'merge: conserva ambas preferencias');
    assert.equal(git(repo, 'ls-files', '-u'), '');
    assert.equal(git(repo, 'rev-parse', 'HEAD^2'), incoming);
    assert.equal(git(repo, 'show', 'HEAD:config.txt'), 'tema=oscuro\ncache=on');
});

test('reto Recuperación: reset soft conserva el árbol y reflog identifica la punta', t => {
    const { repo, git, commit } = lab(t);
    const before = commit(repo, 'app.txt', 'A');
    const restored = commit(repo, 'app.txt', 'B');
    git(repo, 'branch', 'respaldo');
    git(repo, 'reset', '--soft', 'HEAD~1');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), before);
    assert.equal(git(repo, 'rev-parse', 'HEAD@{1}'), restored);
    assert.equal(git(repo, 'show', ':app.txt'), 'B');
    assert.equal(fs.readFileSync(path.join(repo, 'app.txt'), 'utf8').trim(), 'B');
    git(repo, 'reset', '--soft', 'respaldo');
    assert.equal(git(repo, 'status', '--short'), '');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), restored);
});

test('retos Internos y Entrega: objeto inválido y etiqueta de prueba corregida', t => {
    const { repo, git, run, commit } = lab(t);
    const first = commit(repo, 'manual.txt', 'contenido inicial');
    const next = commit(repo, 'manual.txt', 'contenido revisado');
    assert.notEqual(run(repo, 'cat-file', '-t', 'referencia-inexistente').status, 0);
    const blob = git(repo, 'rev-parse', 'HEAD:manual.txt');
    assert.equal(git(repo, 'cat-file', '-t', blob), 'blob');
    assert.equal(git(repo, 'cat-file', '-p', blob), 'contenido revisado');
    git(repo, 'tag', '-a', 'v1.0.0', '-m', 'ensayo', first);
    assert.equal(git(repo, 'rev-list', '-n', '1', 'v1.0.0'), first);
    git(repo, 'tag', '-d', 'v1.0.0');
    git(repo, 'tag', '-a', 'v1.0.0', '-m', 'ensayo corregido', next);
    assert.equal(git(repo, 'cat-file', '-t', 'v1.0.0'), 'tag');
    assert.equal(git(repo, 'rev-list', '-n', '1', 'v1.0.0'), next);
});

test('E13: combina dos commits privados y aborta otro rebase conservando su punta', t => {
    const {root, repo, git, run, commit} = lab(t);
    const base = commit(repo, 'manual.txt', 'base de práctica');
    git(repo, 'switch', '-c', 'docs/serie');
    commit(repo, 'manual.txt', 'primera mejora', 'docs: agrega la sección');
    commit(repo, 'manual.txt', 'mejora corregida', 'docs: ajusta la sección');
    commit(repo, 'referencia.md', '# Referencia', 'docs: agrega referencia');
    git(repo, 'branch', 'respaldo');
    const editor = path.join(root, 'orden-de-practica.cjs');
    // Automatiza solo el gesto del estudiante en el editor del plan para probar Git real sin abrir una ventana.
    fs.writeFileSync(editor, [
        "const fs = require('node:fs');",
        "const plan = process.argv[2];",
        "let pick = 0;",
        "const source = fs.readFileSync(plan, 'utf8').replace(/^pick /gm, command => ++pick === 2 ? 'fixup ' : command);",
        "fs.writeFileSync(plan, source);",
    ].join('\n'));
    const command = '"' + process.execPath.replaceAll('\\', '/') + '" "' + editor.replaceAll('\\', '/') + '"';
    git(repo, '-c', 'sequence.editor=' + command, 'rebase', '-i', 'HEAD~3');
    assert.equal(git(repo, 'rev-list', '--count', base + '..HEAD'), '2');
    assert.equal(git(repo, 'diff', 'respaldo', 'HEAD'), '');
    assert.notEqual(git(repo, 'rev-parse', 'HEAD'), git(repo, 'rev-parse', 'respaldo'));
    git(repo, 'switch', 'main');
    commit(repo, 'manual.txt', 'redacción incompatible de main');
    git(repo, 'switch', 'docs/serie');
    const before = git(repo, 'rev-parse', 'HEAD');
    assert.equal(run(repo, 'rebase', 'main').status, 1);
    assert.match(git(repo, 'ls-files', '-u'), /manual\.txt/);
    git(repo, 'rebase', '--abort');
    assert.equal(git(repo, 'rev-parse', 'HEAD'), before);
    assert.equal(git(repo, 'status', '--short'), '');
});

test('E16 y E20: contrasta comandos equivalentes y separa tres contenidos de una misma ruta', t => {
    const {repo, git, file, commit} = lab(t);
    const lines = Array.from({length: 15}, (_, index) => index === 9 ? 'TIMEOUT=10' : 'línea ' + (index + 1));
    commit(repo, 'config.txt', lines.join('\n'));
    commit(repo, 'copia.txt', lines.join('\n'));
    const confirmed = git(repo, 'rev-parse', 'HEAD:config.txt');
    assert.equal(confirmed, git(repo, 'rev-parse', 'HEAD:copia.txt'));
    assert.equal(git(repo, 'grep', '-n', 'TIMEOUT'), git(repo, 'grep', '-n', '--', 'TIMEOUT'));
    assert.equal(git(repo, 'blame', '-L', '10,12', 'config.txt'), git(repo, 'blame', '-L', '10,12', '--', 'config.txt'));
    lines[9] = 'TIMEOUT=20';
    file(repo, 'config.txt', lines.join('\n'));
    git(repo, 'add', '--', 'config.txt');
    const staged = git(repo, 'rev-parse', ':config.txt');
    lines[9] = 'TIMEOUT=30';
    file(repo, 'config.txt', lines.join('\n'));
    const disk = git(repo, 'hash-object', 'config.txt');
    assert.equal(new Set([confirmed, staged, disk]).size, 3);
    assert.match(git(repo, 'diff', '--staged'), /\+TIMEOUT=20/);
    assert.match(git(repo, 'diff'), /\+TIMEOUT=30/);
    git(repo, 'fsck');
});

// M02: comprueba los casos nuevos contra Git real en repositorios aislados.
test('M02: AM, MM, eliminación, ignorados y tres instantáneas', t => {
    const {repo,git,file,commit} = lab(t); // Usa configuración ficticia y limpieza controlada.
    commit(repo,'base.txt','V1'); // Registra una primera instantánea.
    commit(repo,'eliminado.txt','original'); // Registra la ruta que se eliminará.
    file(repo,'base.txt','V2'); // Edita la versión rastreada.
    git(repo,'add','--','base.txt'); // Prepara V2.
    file(repo,'base.txt','V3'); // Conserva V3 únicamente en disco.
    file(repo,'nuevo.txt','A'); // Crea una ruta nueva.
    git(repo,'add','--','nuevo.txt'); // Prepara su versión inicial.
    file(repo,'nuevo.txt','B'); // Edita nuevamente tras preparar.
    fs.unlinkSync(path.join(repo,'eliminado.txt')); // Elimina exclusivamente la ruta ficticia.
    file(repo,'.gitignore','*.log'); // Excluye los registros nuevos.
    file(repo,'borrador.log','ficticio'); // Crea un registro ignorado.
    const status = git(repo,'status','--short','--ignored'); // Inspecciona los dos ámbitos.
    for (const expected of ['MM base.txt','AM nuevo.txt',' D eliminado.txt','?? .gitignore','!! borrador.log']) assert.ok(status.includes(expected),status);
    assert.equal(git(repo,'show',':base.txt'),'V2'); // Comprueba el índice.
    assert.equal(git(repo,'show','HEAD:base.txt'),'V1'); // Comprueba el historial.
    assert.equal(fs.readFileSync(path.join(repo,'base.txt'),'utf8'),'V3\n'); // Comprueba el disco.
    git(repo,'add','--','eliminado.txt'); // Prepara la eliminación.
    assert.match(git(repo,'diff','--staged','--name-status'),/D\teliminado\.txt/); // Verifica el cambio de ámbito.
});
test('P09: tres commits independientes y borrador excluido', t => {
    const {repo,git,file} = lab(t); // Prepara un proyecto de documentación temporal.
    file(repo,'README.md','Manual'); file(repo,'instalacion.txt','Instalación'); file(repo,'.gitignore','*.tmp'); file(repo,'notas.tmp','ficticio'); // Crea los cuatro recursos.
    git(repo,'add','--','README.md','instalacion.txt','.gitignore'); git(repo,'commit','-m','docs: inicia manual'); // Confirma la base.
    file(repo,'README.md','Manual ampliado'); file(repo,'instalacion.txt','Instalación ampliada'); // Simula dos solicitudes independientes.
    git(repo,'add','--','README.md'); git(repo,'commit','-m','docs: explica objetivo'); // Confirma la primera mejora.
    git(repo,'add','--','instalacion.txt'); git(repo,'commit','-m','docs: amplía instalación'); // Confirma la segunda mejora.
    assert.equal(git(repo,'rev-list','--count','HEAD'),'3'); // Comprueba el historial.
    assert.equal(git(repo,'diff-tree','--no-commit-id','--name-only','-r','HEAD'),'instalacion.txt'); // Comprueba el alcance del último commit.
    assert.equal(git(repo,'diff-tree','--no-commit-id','--name-only','-r','HEAD~1'),'README.md'); // Comprueba la primera mejora.
    assert.equal(git(repo,'ls-files','--','notas.tmp'),''); // El borrador no está rastreado.
    assert.equal(git(repo,'status','--short','--ignored'),'!! notas.tmp'); // El único pendiente es ignorado.
});
test('P10: conserva cambios pendientes y retira un registro sin borrar el historial', t => {
    const {repo,git,file} = lab(t); // Aísla la auditoría del repositorio del curso.
    file(repo,'manual.txt','Inicial'); file(repo,'legacy.log','ficticio'); file(repo,'obsoleto.txt','Anterior'); // Crea la base.
    git(repo,'add','--','manual.txt','legacy.log','obsoleto.txt'); git(repo,'commit','-m','docs: base'); // Confirma los archivos originales.
    file(repo,'manual.txt','Autorizado'); git(repo,'add','--','manual.txt'); file(repo,'manual.txt','Autorizado\nPendiente'); // Separa dos ediciones.
    fs.unlinkSync(path.join(repo,'obsoleto.txt')); file(repo,'nuevo.txt','Propuesta'); file(repo,'.gitignore','*.log'); file(repo,'temporal.log','ficticio'); // Genera pendientes y exclusiones.
    git(repo,'rm','--cached','--','legacy.log'); git(repo,'add','--','.gitignore'); git(repo,'commit','-m','docs: entrega mejora y exclusión'); // Confirma únicamente lo autorizado.
    assert.equal(git(repo,'show','HEAD:manual.txt'),'Autorizado'); // Comprueba la versión registrada.
    assert.equal(fs.readFileSync(path.join(repo,'manual.txt'),'utf8'),'Autorizado\nPendiente\n'); // Conserva la edición pendiente.
    assert.equal(git(repo,'show','HEAD~1:legacy.log'),'ficticio'); // Conserva el historial anterior.
    assert.ok(fs.existsSync(path.join(repo,'legacy.log'))); assert.equal(git(repo,'ls-files','--','legacy.log'),''); // Conserva el disco, no el seguimiento.
    const status = git(repo,'status','--short','--ignored'); // Comprueba los pendientes sin incluirlos en el commit.
    assert.match(status, /M manual\.txt/); assert.ok(status.includes(' D obsoleto.txt')); assert.ok(status.includes('?? nuevo.txt')); assert.ok(status.includes('!! temporal.log')); // Verifica todos los pendientes.
});

// M03: valida la corrección de URL y la separación entre descarga e integración.
test('M03: corrige origin sin alterar HEAD y sincroniza dos clones', t => {
    const {root,repo,git,run,commit,configure} = lab(t); // Entorno aislado de Git real.
    const remote = path.join(root,'remoto.git'); // Remoto de práctica.
    git(root,'init','--bare','-b','main',remote);
    const initial = commit(repo,'README.md','Base');
    git(repo,'remote','add','origin',path.join(root,'incorrecto.git'));
    assert.notEqual(run(repo,'fetch','origin').status,0); // Error esperado.
    git(repo,'remote','set-url','origin',remote);
    assert.equal(git(repo,'rev-parse','HEAD'),initial);
    git(repo,'push','-u','origin','main');
    const peer = path.join(root,'clon-b');
    git(root,'clone',remote,peer); configure(peer);
    const advanced = commit(peer,'README.md','Base y aporte B');
    git(peer,'push','origin','main');
    assert.equal(git(repo,'rev-parse','origin/main'),initial);
    git(repo,'fetch','origin');
    assert.equal(git(repo,'rev-parse','HEAD'),initial);
    assert.equal(git(repo,'rev-parse','origin/main'),advanced);
    git(repo,'pull','--ff-only');
    assert.equal(git(repo,'rev-parse','HEAD'),advanced);
    assert.equal(git(repo,'status','--short'),'');
    commit(repo,'local.txt','Aporte A');
    commit(peer,'equipo.txt','Aporte B');
    git(peer,'push','origin','main');
    const local = git(repo,'rev-parse','HEAD');
    assert.notEqual(run(repo,'push','origin','main').status,0);
    git(repo,'fetch','origin');
    assert.match(git(repo,'rev-list','--left-right','--count','HEAD...origin/main'),/^1\s+1$/);
    assert.equal(git(repo,'rev-parse','HEAD'),local); // Conserva ambas puntas para M04.
});

// M04: compara los resultados reales de las estrategias sin perder trabajo.
test('M04: avance rápido, merge explícito, squash y borrado seguro', t => {
    const {repo,git,run,commit} = lab(t); // Aísla la práctica de otros repositorios.
    const initial = commit(repo,'README.md','Base');
    for (const branch of ['escenario-ff','escenario-merge','escenario-squash']) git(repo,'branch',branch);
    git(repo,'switch','-c','feature');
    const tip = commit(repo,'mejora.txt','Mejora');
    git(repo,'switch','main');
    assert.notEqual(run(repo,'branch','-d','feature').status,0); // Protege el aporte no integrado.
    git(repo,'switch','--detach',initial);
    assert.equal(git(repo,'branch','--show-current'),'');
    git(repo,'switch','escenario-ff');
    git(repo,'merge','--ff-only','feature');
    assert.equal(git(repo,'rev-parse','HEAD'),tip);
    git(repo,'switch','escenario-merge');
    git(repo,'merge','--no-ff','feature','-m','merge: mejora');
    assert.equal(git(repo,'show','-s','--format=%P','HEAD').split(/\s+/).length,2);
    git(repo,'switch','escenario-squash');
    git(repo,'merge','--squash','feature');
    git(repo,'commit','-m','docs: mejora');
    assert.equal(git(repo,'show','-s','--format=%P','HEAD').split(/\s+/).length,1);
    assert.equal(git(repo,'diff','escenario-ff','escenario-merge'),'');
    assert.equal(git(repo,'diff','escenario-ff','escenario-squash'),'');
    git(repo,'switch','main');
    git(repo,'merge','--ff-only','feature');
    git(repo,'branch','-d','feature');
    assert.equal(git(repo,'rev-parse','HEAD'),tip);
});
