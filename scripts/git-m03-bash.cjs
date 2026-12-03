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
    assert.ok(result, 'No se encontró el bloque publicado');
    return result[1].trim();
};
const guide = block(read('Documentacion/apuntes/REMOTOS Y GITHUB.md'), /### Git Bash[\s\S]*?```bash\n([\s\S]*?)```/);
const slide = decode(block(read('Fundamentos/03-repositorios-remotos-y-github/index.html'), /<pre[^>]*><code>(# Git Bash \(carpeta única con mktemp\)[\s\S]*?)<\/code><\/pre>/));
const lab = [...read('Laboratorios/Fundamentos/04-lab-remotos/index.html').matchAll(/<div class="command"><code>(.*?)<\/code>/g)].map(match => decode(match[1])).join('\n');
const project = folder => block(read('Proyectos/Fundamentos/' + folder + '/documentacion/01-guia-construccion.md'), /## Modalidad guiada\s*```bash\n([\s\S]*?)```/);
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
console.log('set -euo pipefail\nexport LC_ALL=C GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_COUNT=0 GIT_TERMINAL_PROMPT=0 GIT_ALLOW_PROTOCOL=file\nunset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_CONFIG GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES\nsandbox=$(mktemp -d)\ntrap \'rm -rf -- "$sandbox"\' EXIT\nexport TMPDIR="$sandbox"\ntouch "$sandbox/config-vacia"\nif command -v cygpath >/dev/null 2>&1; then export GIT_CONFIG_GLOBAL="$(cygpath -m "$sandbox/config-vacia")"; else export GIT_CONFIG_GLOBAL="$sandbox/config-vacia"; fi\ngit --version\nuname -s');
for (const [name, commands] of scenarios) {
    console.log('\necho "Validando ' + name + '"\n(\ncd "$sandbox"\n' + commands + '\n)\necho "OK: ' + name + '"');
}
