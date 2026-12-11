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
const configGuide = read('Documentacion/apuntes/INTRODUCCION Y CONFIGURACION.md'); // Usa los fragmentos publicados de M01.
const configLab = block(configGuide, /```bash\n([^`]*lab=\$\(mktemp -d -t lab-git-config-[\s\S]*?)```/); // Extrae la creación y la lectura de la identidad local.
const configFingerprint = block(configGuide, /```bash\n(huella_global\(\) \{[\s\S]*?)```/); // Conserva el manejo de errores de la guía.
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
    // Verifica el entorno local y que la guía no cambia el archivo global aislado.
    ['Guía M01 · configuración local', configLab + '\ntest "$(git branch --show-current)" = main\ntest "$(git config --local --get user.name)" = "Perfil Practica"\ntest "$(git config --local --get user.email)" = practica@ejemplo.local\ntest ! -s "$GIT_CONFIG_GLOBAL"'],
    // La comprobación de huella solo puede aprobar cuando Git consigue leer ambas veces.
    ['Guía M01 · huella global', configFingerprint + '\ntest -n "$antes"\ntest "$antes" = "$despues"'],
    ['Guía M01 · global ausente', 'export GIT_CONFIG_GLOBAL="$GIT_CONFIG_GLOBAL.ausente"\n' + configFingerprint + '\ntest -z "$antes"\ntest -z "$despues"\ntest ! -e "$GIT_CONFIG_GLOBAL"'],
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
let eA = exercise('06a-administracion-de-ramas');
eA = after(eA,'git branch docs','test "$(git branch --show-current)" = main\n'+same('main','docs')+'\ninitial=$(git rev-parse main)');
eA += '\ntest "$(git rev-parse main)" = "$initial"\ntest "$(git rev-parse docs)" != "$initial"';
let eB = after(exercise('06b-inspector-de-head'),'git rev-parse main','initial=$(git rev-parse main)');
eB = after(eB,'git switch --detach HEAD~1','test -z "$(git branch --show-current)"');
eB += '\ntest "$(git rev-parse main)" = "$initial"\n'+same('consulta','main~1');
let eC = after(exercise('06c-prediccion-de-grafos'),'git commit -m "docs: base"','initial=$(git rev-parse HEAD)');
eC += '\ntest "$(git merge-base main feature)" = "$initial"';
const eD = exercise('06d-integracion-fast-forward')+'\n'+same('HEAD','feature')+'\n'+parents(1);
let eE = inject(exercise('06e-integracion-divergente'),'git merge --ff-only feature','initial=$(git rev-parse HEAD)\n'+expectFailure('git merge --ff-only feature')+'\ntest "$(git rev-parse HEAD)" = "$initial"');
eE += '\n'+parents(2)+'\ntest -f main.txt\ntest -f feature.txt\n'+clean;
let eF = inject(exercise('06f-eliminacion-segura-de-ramas'),'git branch -d feature',expectFailure('git branch -d feature'));
eF += '\ntest "$(git branch --show-current)" = main\ntest "$(git branch --list | wc -l | xargs)" = 1\n'+clean;
// La guía del proyecto integrador tiene cinco bloques Bash consecutivos.
const portfolio = [...read('Proyectos/Fundamentos/01-repositorio-personal/documentacion/01-guia-construccion.md').matchAll(/```bash\n([\s\S]*?)```/g)].map(match => match[1].trim());
assert.equal(portfolio.length,5,'Cambió el itinerario del proyecto integrador');
const p01checks = 'test "$(git -C portafolio rev-parse HEAD)" = "$(git -C clon-verificacion rev-parse HEAD)"\ntest "$(git -C portafolio rev-list --count HEAD)" = 2\ntest -f portafolio/notas.tmp\ntest ! -e clon-verificacion/notas.tmp\ntest -z "$(git -C portafolio ls-files -- notas.tmp)"';
scenarios.push(['Guía M04',g4],['M04 diapositiva 10',slide4+'\n'+parents(2)+'\n'+clean],['Laboratorio 05',l4],['Proyecto 13',p13],['Proyecto 14',p14],['M04 ejercicio 06A',eA],['M04 ejercicio 06B',eB],['M04 ejercicio 06C',eC],['M04 ejercicio 06D',eD],['M04 ejercicio 06E',eE],['M04 ejercicio 06F',eF],['Proyecto integrador 01',portfolio.join('\n')+'\n'+p01checks]);


// Intermedio y Avanzado: verifica los bloques reales, sin reescribir las recetas.
const remaining = [
    ['05','RESOLUCION DE CONFLICTOS','Intermedio/05-resolucion-de-conflictos','grep -Fx "timeout=20" config.txt\n'+parents(2)+'\n'+clean,'grep -Fx "host=localhost" config.txt\ngrep -Fx "puerto=8080" config.txt\n'+parents(2)+'\n'+clean],
    ['06','DESHACER Y STASH','Intermedio/06-deshacer-cambios-y-stash','test "$(git show rescate:app.txt)" = borrador\ntest "$(git show rescate:notas.txt)" = pendiente\ntest -n "$(git stash list)"','grep -Fx v2 app.txt\ngrep -Fx wip borrador.txt\ntest -z "$(git stash list)"'],
    ['07','REBASE E HISTORIAL','Intermedio/07-rebase-e-historial-limpio','git merge-base --is-ancestor main HEAD\ngit diff --exit-code respaldo HEAD -- api.txt\n'+clean,'git merge-base --is-ancestor main HEAD\ntest -f feat.txt\ntest -f hotfix.txt\n'+clean],
    ['08','PULL REQUESTS','Intermedio/08-pull-requests-y-colaboracion',parents(2)+'\n'+same('HEAD','origin/main')+'\ngrep -Fx listo estado.txt','test "$(git show origin/feat/pr-docs:guia.md)" = "guia pr"\ntest "$(git rev-list --count main..origin/feat/pr-docs)" = 1'],
    ['09','FLUJOS Y VERSIONADO','Intermedio/09-flujos-de-trabajo-y-versionado','test "$(git cat-file -t v1.1.1)" = tag\n'+same('HEAD','v1.1.1^{commit}')+'\ntest "$(git tag -l | wc -l | xargs)" = 3','test "$(git cat-file -t v1.0.0)" = tag\n'+same('HEAD','v1.0.0^{commit}')+'\ntest -n "$(git ls-remote --tags origin v1.0.0)"'],
    ['10','GIT AVANZADO','Avanzado/10-git-avanzado','test "$(git branch --show-current)" = main\ntest ! -d "$lab/wt-hotfix"\n'+clean,'test "$(git branch --show-current)" = main\ntest ! -d "$lab/hotfix-m10"\n'+clean],
    ['11','SEGURIDAD Y BUENAS PRACTICAS','Avanzado/11-seguridad-y-buenas-practicas','test -f .env\ntest -z "$(git ls-files -- .env)"\ngit check-ignore -q -- .env\ntest -n "$(git log --format=%H -- .env)"\n'+clean,'test -f .env\ntest -z "$(git ls-files -- .env)"\ngit check-ignore -q -- .env\ntest -n "$(git log --format=%H -- .env)"'],
    ['12','GITHUB ACTIONS Y CI','Avanzado/12-github-actions-y-ci','',''],
    ['13','FUNCIONAMIENTO INTERNO','Avanzado/13-funcionamiento-interno','test "$(git rev-parse HEAD~1:a.txt)" = "$(git rev-parse HEAD~1:b.txt)"\ntest "$(git rev-parse HEAD:a.txt)" != "$(git rev-parse HEAD:b.txt)"\ngit fsck','test "$(git rev-parse HEAD:a.txt)" = "$(git rev-parse HEAD:b.txt)"\ngit fsck']
];
const publishedGuide = name => block(read('Documentacion/apuntes/'+name+'.md'), /### Git Bash[\s\S]*?```bash\n([\s\S]*?)```/);
const publishedSlide = folder => decode(block(read(folder+'/index.html'), /<pre[^>]*><code>(# Git Bash \([^\n]*\)[\s\S]*?)<\/code><\/pre>/));
for(const [id,name,folder,guideChecks,slideChecks] of remaining){
    let g=publishedGuide(name);
    let h=publishedSlide(folder);
    // Las guías envuelven la sesión en una subshell: inserta la evidencia antes del cierre.
    if(id==='12'){
        g='cd "$course_root"\n'+g;
        h='cd "$course_root"\n'+inject(h,'node scripts/check-links.cjs --root "$tmp" || echo "Codigo fallo: $?"',expectFailure('node scripts/check-links.cjs --root "$tmp"'));
    } else {
        assert.ok(g.endsWith('\n)'), 'Falta subshell de M'+id);
        g=g.slice(0,-2)+'\n'+guideChecks+'\n)';
        h+='\n'+slideChecks;
    }
    if(id==='05') h=inject(h,'git merge feat/puerto',expectFailure('git merge feat/puerto')+'\ntest -n "$(git ls-files -u -- config.txt)"');
    if(id==='10'){
        // El log de bisect debe identificar el primer commit malo, no solo finalizar.
        g=after(g,'git bisect log','test "$(git rev-parse refs/bisect/bad)" = "$(git rev-parse main~1)"');
        h=after(h,'git bisect log','test "$(git rev-parse refs/bisect/bad)" = "$(git rev-parse main~1)"');
    }
    scenarios.push(['Guía M'+id,g],['Presentación M'+id,h]);
}
const publishedLab = folder => [...read('Laboratorios/'+folder+'/index.html').matchAll(/<div class="command"><code>(.*?)<\/code>/g)].map(m=>decode(m[1])).join('\n');
let l6=inject(publishedLab('Intermedio/06-lab-conflictos'),'git merge --no-edit feature',expectFailure('git merge --no-edit feature')+'\ntest "$(git ls-files -u | wc -l | xargs)" = 2');
scenarios.push(['Laboratorio 06',l6+'\n'+parents(2)+'\n'+clean+'\ngrep -Fx "host=localhost" config.txt\ngrep -Fx "puerto=8080" config.txt']);
scenarios.push(['Laboratorio 07',publishedLab('Intermedio/07-lab-recuperacion')+'\n'+clean+'\ntest -f app.js\ntest "$(git ls-files -- app.js)" = app.js']);
let l8=after(publishedLab('Intermedio/08-lab-colaboracion'),'git rev-list --left-right --count HEAD...origin/main','test "$(git rev-list --left-right --count HEAD...origin/main | xargs)" = "1 1"');
scenarios.push(['Laboratorio 08',l8+'\n'+sync+'\ntest -f local.txt\ntest -f equipo.txt']);
scenarios.push(['Laboratorio 09',publishedLab('Avanzado/09-lab-seguridad')+'\ngit check-ignore -q -- .env\ntest -z "$(git ls-files -- .env)"']);
let l10=inject(publishedLab('Avanzado/10-lab-automatizacion'),'node scripts/check-links.cjs --root "$tmp"\necho $?',expectFailure('node scripts/check-links.cjs --root "$tmp"'));
scenarios.push(['Laboratorio 10','cd "$course_root"\n'+l10]);
scenarios.push(['Laboratorio 11',publishedLab('Avanzado/11-lab-internos')+'\ntest "$(git rev-parse HEAD:a.txt)" = "$(git rev-parse HEAD:b.txt)"']);
scenarios.push(['Laboratorio 12',publishedLab('Avanzado/12-lab-entrega')+'\n'+same('HEAD','v1.0.0^{commit}')+'\ntest "$(git cat-file -t v1.0.0)" = tag']);
const projectBlocks=folder=>[...read('Proyectos/'+folder+'/documentacion/01-guia-construccion.md').matchAll(/```bash\n([\s\S]*?)```/g)].map(m=>m[1].trim()).join('\n');
scenarios.push(['Proyecto 02',projectBlocks('Intermedio/02-inspector-de-gitignore-y-conventional-commits')+'\ntest -f legacy.log\ntest -z "$(git ls-files -- legacy.log)"\ngit check-ignore -q -- .env\ntest "$(git ls-files -- .env.example)" = .env.example']);
scenarios.push(['Proyecto 03',projectBlocks('Intermedio/03-simulador-de-git-flow')+'\ngit merge-base --is-ancestor hotfix/1.1.1 main\ngit merge-base --is-ancestor hotfix/1.1.1 develop\n'+same('main','v1.1.1^{commit}')]);
scenarios.push(['Proyecto 04',projectBlocks('Intermedio/04-github-team-collaboration-studio')+'\n'+parents(2)+'\n'+same('HEAD','origin/main')+'\ngrep -Fx "cambio revisado" entrega.txt']);
scenarios.push(['Proyecto 05',projectBlocks('Avanzado/05-git-rescue-center')+'\n'+same('HEAD','backup-rescate')+'\ngrep -Fx v2 app.txt']);
scenarios.push(['Proyecto 06',projectBlocks('Avanzado/06-flujo-github-completo')+'\ngrep -Fx "ok=true" servicio.txt\n'+same('HEAD','v1.0.1^{commit}')+'\ntest -z "$(git ls-files -- .env)"']);
let p07=projectBlocks('Avanzado/07-auditoria-de-integracion-continua');
p07=inject(p07,'git commit -m \'docs: reproduce un enlace roto\'\ngit rev-parse HEAD\nnode scripts/check-links.cjs\necho "$?"','git commit -m \'docs: reproduce un enlace roto\'\ngit rev-parse HEAD\n'+expectFailure('node scripts/check-links.cjs'));
scenarios.push(['Proyecto 07','cd "$course_root"\n'+p07+'\n'+clean]);
scenarios.push(['Proyecto 08',projectBlocks('Avanzado/08-mantenimiento-de-multiples-versiones')+'\ntest "$(git show v1.0.1:manual.txt)" = "$(git show v2.0.1:manual.txt)"\ntest "$(git show v1.0.1:version.txt)" = 1.0.1\ntest "$(git show v2.0.1:version.txt)" = 2.0.1\ntest -z "$(git ls-tree --name-only v1.0.1 -- novedades.txt)"\ntest "$(git ls-tree --name-only v2.0.1 -- novedades.txt)" = novedades.txt\ntest "$(git -C ../verificacion tag -l | wc -l | xargs)" = 4\ntest ! -d ../manual-mantenimiento']);

console.log('set -euo pipefail\nexport LC_ALL=C GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_COUNT=0 GIT_TERMINAL_PROMPT=0 GIT_ALLOW_PROTOCOL=file\nunset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_CONFIG GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES\ncourse_root=$PWD\nsandbox=$(mktemp -d)\ntrap \'rm -rf -- "$sandbox"\' EXIT\nexport TMPDIR="$sandbox"\ntouch "$sandbox/config-vacia"\nif command -v cygpath >/dev/null 2>&1; then export GIT_CONFIG_GLOBAL="$(cygpath -m "$sandbox/config-vacia")"; else export GIT_CONFIG_GLOBAL="$sandbox/config-vacia"; fi\ngit --version\nuname -s');
for (const [name, commands] of scenarios) {
    console.log('\necho "Validando ' + name + '"\n(\ncd "$sandbox"\n' + commands + '\n)\necho "OK: ' + name + '"');
}
