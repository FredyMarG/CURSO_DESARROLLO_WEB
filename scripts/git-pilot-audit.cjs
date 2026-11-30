/** Auditoría reproducible del inventario y patrones de comentarios del piloto.
 * Uso: node scripts/git-pilot-audit.cjs
 * Opcional: --browser antes.json despues.json (mediciones externas con pares de contraste).
 * No certifica calidad pedagógica ni sustituye pruebas de navegador o lector de pantalla.
 */
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');

// Ejecutar desde cualquier directorio; las rutas se resuelven desde la raíz del repositorio.
const callerDirectory = process.cwd(); // Conserva la ubicación desde la que se proporcionan informes externos.
process.chdir(path.resolve(__dirname, '..'));
const root = 'GIT y GITHUB/';
const files = fs.readdirSync(root, { recursive: true }).map(name => root + name.split(path.sep).join('/'))
    .filter(name => fs.statSync(name).isFile());
const inventory = 'Documentacion/Gestion/INVENTARIO_GIT.md';
const resources = new Map(files.map(file => [file, fs.readFileSync(file)]));
const implementation = files.filter(file => /\.(html|css|js)$/.test(file));
const generic = /\b(?:Actualiza el texto visible como texto plano|Actualiza el estado que leerán|Entrega al llamador el resultado de esta rama|Aplica la clase asociada al estado actual|Resuelve la decisión por separado|Protege el recorrido de operaciones del navegador|Mont[a-z]+ los nodos preparados|Calcula \S+ a partir del estado disponible)\b/g;
// Excluye el paquete de apuntes generado: sus textos no son comentarios del código propio.
const counts = new Map(implementation.filter(file => !file.endsWith('/docs-data.js')).map(file => [file, (resources.get(file).toString().match(generic) || []).length]));
const hashCount = new Set([...resources.values()].map(bytes => crypto.createHash('sha256').update(bytes).digest('hex'))).size;
const checked = new Set();
const options = process.argv.slice(2);
if (options.length && (options[0] !== '--browser' || options.length !== 3)) throw new Error('Uso: node scripts/git-pilot-audit.cjs [--browser antes.json despues.json]');

if (process.argv.includes('--browser')) {
    // Las mediciones son entradas explícitas, no archivos de una sesión anterior.
    const args = process.argv.slice(process.argv.indexOf('--browser') + 1);
    if (args.length !== 2) throw new Error('Uso: node scripts/git-pilot-audit.cjs --browser antes.json despues.json');
    const load = name => JSON.parse(fs.readFileSync(path.resolve(callerDirectory, args[name === 'before' ? 0 : 1]), 'utf8'));
    for (const name of ['before', 'after']) {
        const data = load(name);
        // El recorrido de navegador exporta tiempos y recursos; el formato anterior conserva contrastes.
        if (Array.isArray(data.measurements)) {
            const rows = data.measurements;
            if (!rows.length) throw new Error('El informe no contiene navegaciones: ' + name);
            const median = values => { const sorted = values.slice().sort((a,b) => a-b); const mid = Math.floor(sorted.length / 2); return sorted.length % 2 ? sorted[mid] : (sorted[mid-1] + sorted[mid]) / 2; };
            const metrics = ['domContentLoadedMs','loadMs','requests','transferredBytes','domNodes'];
            if (rows.some(row => metrics.some(metric => !Number.isFinite(row[metric]) || row[metric] < 0))) throw new Error('Medición inválida: ' + name);
            console.log(JSON.stringify({ phase: name, navigations: rows.length, median: Object.fromEntries(metrics.map(metric => [metric, median(rows.map(row => row[metric]))])), routes: rows }));
            continue;
        }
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
// La auditoría es de solo lectura: el inventario histórico no se reescribe automáticamente.
if (process.argv.includes('--write')) throw new Error('Actualiza el inventario mediante una revisión humana de los resultados.');
console.log(JSON.stringify({
    files: resources.size, hashCount,
    details: [...checked].map(p => ({path: p, description: auditResource(p)})), html: implementation.filter(p => p.endsWith('.html')).length,
    css: implementation.filter(p => p.endsWith('.css')).length, js: implementation.filter(p => p.endsWith('.js')).length,
    generic: [...counts.values()].reduce((sum,n) => sum+n,0), affected: [...counts.values()].filter(Boolean).length,
    top: [...counts].sort((a,b) => b[1]-a[1]).slice(0,5)
}, null, 2));
