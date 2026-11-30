const fs = require('node:fs');
const crypto = require('node:crypto');
const os = require('node:os');
const path = require('node:path');

const root = 'GIT y GITHUB/';
const files = fs.readdirSync(root, { recursive: true }).map(name => root + name.split(path.sep).join('/'))
    .filter(name => fs.statSync(name).isFile());
const inventory = 'Documentacion/Gestion/INVENTARIO_GIT.md';
const resources = new Map(files.map(file => [file, fs.readFileSync(file)]));
const implementation = files.filter(file => /\.(html|css|js)$/.test(file));
const generic = /\b(?:Actualiza el texto visible como texto plano|Actualiza el estado que leerán|Entrega al llamador el resultado de esta rama|Aplica la clase asociada al estado actual|Resuelve la decisión por separado|Protege el recorrido de operaciones del navegador|Mont[a-z]+ los nodos preparados|Calcula \S+ a partir del estado disponible)\b/g;
const counts = new Map(implementation.map(file => [file, (resources.get(file).toString().match(generic) || []).length]));
const hashCount = new Set([...resources.values()].map(bytes => crypto.createHash('sha256').update(bytes).digest('hex'))).size;
const checked = new Set();

if (process.argv.includes('--browser')) {
    const load = name => JSON.parse(fs.readFileSync(path.join(os.tmpdir(), 'codex-git-cierre-7799ca2', name + '.json')));
    for (const name of ['before', 'after']) {
        const data = load(name);
        const records = Object.entries(data);
        const fails = new Map();
        let eligible = 0;
        let complex = 0;
        for (const [route, page] of records) {
            eligible += page.desktop.pairs.length;
            complex += page.desktop.complex;
            for (const pair of page.desktop.pairs) {
                if (pair.ratio >= pair.need) continue;
                const key = pair.selector + '|' + pair.fg + '|' + pair.bg;
                const record = fails.get(key);
                if (record) record.count++;
                else fails.set(key, { route, ...pair, count: 1 });
            }
        }
        console.log(name, records.length, 'pares', eligible, 'composiciones no calculadas', complex, 'alertas', fails.size);
        console.log(JSON.stringify([...fails.values()].sort((a,b)=>b.count-a.count).slice(0,15)));
        console.log('reflujo', JSON.stringify(records.filter(([,p]) => p.narrow?.scroll > 321).map(([r,p])=>[r,p.narrow.scroll])));
    }
    process.exit();
}

function auditResource(p) {
    if (p.endsWith('/docs-data.js')) return 'Generado propio. Guías Markdown empaquetadas para abrir por file://.';
    if (p.endsWith('.woff2') || p.endsWith('OFL-Outfit.txt')) return 'Tercero. Outfit y su licencia SIL OFL 1.1.';
    const content = resources.get(p).toString();
    if (p.endsWith('.html')) {
        const styles = (content.match(/<link\b[^>]*rel="stylesheet"/g) || []).length;
        const scripts = (content.match(/<script\b[^>]*\bsrc="/g) || []).length;
        const comments = (content.match(/<!--/g) || []).length;
        return 'Propio. ' + styles + ' hojas, ' + scripts + ' scripts con src y ' + comments + ' comentarios. Apertura individual por HTTP.';
    }
    if (p.endsWith('.css')) {
        const imports = (content.match(/^[ \t]*@import\b/gm) || []).length;
        const declarations = (content.match(/^[ \t]*(?:--)?[\w-]+\s*:[^;\r\n]+;/gm) || []).length;
        return 'Propio. ' + declarations + ' líneas detectadas con declaraciones y ' + imports + ' importaciones.';
    }
    if (p.endsWith('.js')) {
        const comments = (content.match(/^[ \t]*\/\/[^\r\n]*/gm) || []).length;
        const remaining = counts.get(p);
        return 'Propio. ' + comments + ' comentarios de línea' + (remaining ? ', ' + remaining + ' de patrones genéricos' : '') + '.';
    }
    return 'Material o rúbrica del inventario previo.';
}

const old = fs.readFileSync(inventory, 'utf8');
const nl = old.includes('\r\n') ? '\r\n' : '\n';
const header = 'Cierre desde 7799ca2';
let onTable = false;
const closable = old.split(/\r?\n/).map(line => {
    if (/^\| Archivo \| Responsabilidad y evidencia \| Comprobaci.n actual por archivo \|$/.test(line) ||
        /^\| Archivo \| Responsabilidad y comprobaci.n \| Comprobaci.n actual por archivo \|$/.test(line) ||
        line.startsWith('| # | Archivo | Tipo |')) {
        onTable = true;
        return line + ' ' + header + ' |';
    }
    if (onTable && /^\|---(?:\|---)+\|$/.test(line)) return line + '---|';
    if (!line.startsWith('|')) onTable = false;
    const match = line.match(/^\|\s*(?:\d+\s*\|\s*)?\x60(GIT y GITHUB\/[^\x60]+)\x60\s*\|/);
    if (!onTable || !match) return line;
    const p = match[1];
    if (!resources.has(p)) throw new Error('El inventario refiere a una ruta no localizada: ' + p);
    if (checked.has(p)) throw new Error('Hay una ruta duplicada en el inventario: ' + p);
    checked.add(p);
    return line + ' ' + auditResource(p) + ' |';
});
for (const p of resources.keys()) if (!checked.has(p)) throw new Error('Ruta sin registro: ' + p);
if (process.argv.includes('--write')) fs.writeFileSync(inventory, closable.join(nl));
console.log(JSON.stringify({
    files: resources.size, hashCount, html: implementation.filter(p => p.endsWith('.html')).length,
    css: implementation.filter(p => p.endsWith('.css')).length, js: implementation.filter(p => p.endsWith('.js')).length,
    generic: [...counts.values()].reduce((sum,n) => sum+n,0), affected: [...counts.values()].filter(Boolean).length,
    top: [...counts].sort((a,b) => b[1]-a[1]).slice(0,5)
}, null, 2));
