// Genera un guion de validación desde los comandos publicados, sin duplicarlos.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..', 'GIT y GITHUB');
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const decode = text => text.replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&quot;/g, '"');
const block = (text, regex) => {
    const result = text.match(regex);
    assert.ok(result, 'No se encontró el bloque publicado: ' + regex);
    return result[1].trim();
};
const guide = block(read('Documentacion/apuntes/REMOTOS Y GITHUB.md'), /### Git Bash[\s\S]*?```bash\n([\s\S]*?)```/);
const slide = decode(block(read('Fundamentos/03-repositorios-remotos-y-github/index.html'), /<pre[^>]*><code>(# Git Bash \(carpeta única con mktemp\)[\s\S]*?)<\/code><\/pre>/));
const lab = [...read('Laboratorios/Fundamentos/04-lab-remotos/index.html').matchAll(/<div class="command"><code>(.*?)<\/code>/g)].map(match => decode(match[1])).join('\n');
const project = folder => block(read('Proyectos/Fundamentos/' + folder + '/documentacion/01-guia-construccion.md'), /## Modalidad guiada[^\n]*\n(?:(?!^## )[\s\S])*?^```bash\n([\s\S]*?)^```/m);
const p11 = project('11-sincronizacion-colaboradores');
const p12 = project('12-diagnostico-de-remotos');
// El rechazo esperado debe ser explícito; cualquier otro fallo detiene la prueba.
const expectFailure = command => 'if ' + command + '; then echo "FALLO: debía rechazarse" >&2; exit 1; fi';
const inject = (source, old, replacement) => {
    assert.ok(source.includes(old), 'Cambió el comando publicado: ' + old);
    return source.replace(old, replacement);
};
const sync = [
    'test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"',
    'test "$(git rev-parse HEAD)" = "$(git -C ../clon-b rev-parse HEAD)"',
    'test -z "$(git status --short)"'
].join('\n');
let diagnostic = inject(p12, '# Fallo esperado: la ruta incorrecta no existe.\ngit fetch origin', '# Fallo esperado: la ruta incorrecta no existe.\ninitial=$(git rev-parse HEAD)\n' + expectFailure('git fetch origin'));
diagnostic = inject(diagnostic, 'git remote set-url origin ../remoto.git', 'git remote set-url origin ../remoto.git\ntest "$(git rev-parse HEAD)" = "$initial"');
diagnostic = inject(diagnostic, 'git commit -m "docs: local"\ngit push origin main', 'git commit -m "docs: local"\nlocal_tip=$(git rev-parse HEAD)\n' + expectFailure('git push origin main'));
diagnostic += '\ntest "$(git rev-parse HEAD)" = "$local_tip"\ntest "$(git rev-list --left-right --count HEAD...origin/main | xargs)" = "1 1"\ntest -z "$(git status --short)"';
// Cada escenario usa su propio directorio dentro del recinto temporal.
const scenarios = [
    ['Guía M03', inject(guide, "printf 'Carpeta de práctica:", sync + "\nprintf 'Carpeta de práctica:")],
    ['Diapositiva 10', slide + '\ntest "$(git rev-list --left-right --count HEAD...origin/main | xargs)" = "0 1"'],
    ['Laboratorio 04', lab + '\n' + sync],
    ['Proyecto 11', p11 + '\n' + sync + '\ngrep -Fx "Aporte B" README.md'],
    ['Proyecto 12', diagnostic]
];
assert.ok(lab.includes('git pull --ff-only'), 'Falta el paso de integración del laboratorio');

// M04: reutiliza la extracción y el recinto aislado de las prácticas de remotos.
const guide4 = block(read('Documentacion/apuntes/RAMAS Y MERGE.md'), /### Git Bash[\s\S]*?```bash\n([\s\S]*?)```/);
const slide4 = decode(block(read('Fundamentos/04-ramas-y-merge/index.html'), /<pre[^>]*><code>(# Git Bash \(carpeta única con mktemp\)[\s\S]*?)<\/code><\/pre>/));
const lab4 = [...read('Laboratorios/Fundamentos/05-lab-ramas/index.html').matchAll(/<div class="command"><code>(.*?)<\/code>/g)].map(match => decode(match[1])).join('\n');
// Cuenta los padres del commit actual, no los commits visibles en todo el grafo.
const parents = count => 'test "$(git show -s --format=%P HEAD | wc -w | xargs)" = "' + count + '"';
const clean = 'test -z "$(git status --short)"';
const same = (a,b) => 'test "$(git rev-parse ' + a + ')" = "$(git rev-parse ' + b + ')"';
const after = (source, command, checks) => inject(source, command, command + '\n' + checks);
const before = (source, command, checks) => inject(source, command, checks + '\n' + command);
let g4 = after(guide4,'git merge --ff-only feat/rapida',same('HEAD','feat/rapida')+'\n'+parents(1));
g4 = before(g4,"printf 'Carpeta:",parents(2)+'\n'+clean+'\ntest -f ui.txt');
let l4 = after(lab4,'git merge --ff-only feature',same('HEAD','feature')+'\n'+parents(1));
l4 += '\n'+parents(2)+'\n'+clean+'\ngit diff --exit-code escenario-ff main';
let p13 = after(project('13-gestor-de-ramas'),'git merge --ff-only docs/portada',same('HEAD','docs/portada')+'\n'+parents(1));
p13 = before(p13,'git branch -d docs/contacto',parents(2)+'\ntest -f contacto.txt\ntest -f indice.txt\ntest -f portada.txt');
p13 += '\n'+clean+'\ntest "$(git branch --show-current)" = main\ntest "$(git branch --list | wc -l | xargs)" = 1';
let p14 = after(project('14-integracion-de-versiones'),'git merge --ff-only feature',same('HEAD','feature')+'\n'+parents(1));
p14 = after(p14,'git merge --no-ff feature -m "merge: integra mejora"',parents(2));
p14 = before(p14,'git merge --squash feature','old_tip=$(git rev-parse HEAD)');
p14 = after(p14,'git merge --squash feature','test "$(git rev-parse HEAD)" = "$old_tip"\ntest "$(git diff --staged --name-only)" = mejora.txt');
p14 += '\n'+parents(1)+'\n'+clean+'\ngit diff --exit-code escenario-ff escenario-merge\ngit diff --exit-code escenario-ff escenario-squash';
const exercise = folder => decode(block(read('Ejercicios/Fundamentos/'+folder+'/index.html'), /<pre><code>(base=\$\([\s\S]*?)<\/code><\/pre>/));
let eA = exercise('33-administracion-de-ramas');
eA = after(eA,'git branch docs','test "$(git branch --show-current)" = main\n'+same('main','docs')+'\ninitial=$(git rev-parse main)');
eA += '\ntest "$(git rev-parse main)" = "$initial"\ntest "$(git rev-parse docs)" != "$initial"';
let eB = after(exercise('34-inspector-de-head'),'git rev-parse main','initial=$(git rev-parse main)');
eB = after(eB,'git switch --detach HEAD~1','test -z "$(git branch --show-current)"');
eB += '\ntest "$(git rev-parse main)" = "$initial"\n'+same('consulta','main~1');
let eC = after(exercise('35-prediccion-de-grafos'),'git commit -m "docs: base"','initial=$(git rev-parse HEAD)');
eC += '\ntest "$(git merge-base main feature)" = "$initial"';
const eD = exercise('36-integracion-fast-forward')+'\n'+same('HEAD','feature')+'\n'+parents(1);
let eE = inject(exercise('37-integracion-divergente'),'git merge --ff-only feature','initial=$(git rev-parse HEAD)\n'+expectFailure('git merge --ff-only feature')+'\ntest "$(git rev-parse HEAD)" = "$initial"');
eE += '\n'+parents(2)+'\ntest -f main.txt\ntest -f feature.txt\n'+clean;
let eF = inject(exercise('38-eliminacion-segura-de-ramas'),'git branch -d feature',expectFailure('git branch -d feature'));
eF += '\ntest "$(git branch --show-current)" = main\ntest "$(git branch --list | wc -l | xargs)" = 1\n'+clean;
// La guía del proyecto integrador tiene cinco bloques Bash consecutivos.
const portfolio = [...read('Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md').matchAll(/```bash\n([\s\S]*?)```/g)].map(match => match[1].trim());
assert.equal(portfolio.length,5,'Cambió el itinerario del proyecto integrador');
const p01checks = 'test "$(git -C portafolio rev-parse HEAD)" = "$(git -C clon-verificacion rev-parse HEAD)"\ntest "$(git -C portafolio rev-list --count HEAD)" = 2\ntest -f portafolio/notas.tmp\ntest ! -e clon-verificacion/notas.tmp\ntest -z "$(git -C portafolio ls-files -- notas.tmp)"';
scenarios.push(['Guía M04',g4],['M04 diapositiva 10',slide4+'\n'+parents(2)+'\n'+clean],['Laboratorio 05',l4],['Proyecto 13',p13],['Proyecto 14',p14],['M04 ejercicio 06A',eA],['M04 ejercicio 06B',eB],['M04 ejercicio 06C',eC],['M04 ejercicio 06D',eD],['M04 ejercicio 06E',eE],['M04 ejercicio 06F',eF],['Proyecto integrador 01',portfolio.join('\n')+'\n'+p01checks]);

console.log('set -euo pipefail\nexport LC_ALL=C GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_COUNT=0 GIT_TERMINAL_PROMPT=0 GIT_ALLOW_PROTOCOL=file\nunset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_CONFIG GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES\nsandbox=$(mktemp -d)\ntrap \'rm -rf -- "$sandbox"\' EXIT\nexport TMPDIR="$sandbox"\ntouch "$sandbox/config-vacia"\nif command -v cygpath >/dev/null 2>&1; then export GIT_CONFIG_GLOBAL="$(cygpath -m "$sandbox/config-vacia")"; else export GIT_CONFIG_GLOBAL="$sandbox/config-vacia"; fi\ngit --version\nuname -s');
for (const [name, commands] of scenarios) {
    console.log('\necho "Validando ' + name + '"\n(\ncd "$sandbox"\n' + commands + '\n)\necho "OK: ' + name + '"');
}
