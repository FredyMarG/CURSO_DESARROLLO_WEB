/**
 * Propósito: inventariar la infraestructura versionada, incluidos NODE y ejemplos históricos.
 * Dependencias: Git, Node.js nativo y el tokenizador existente de check-links.cjs.
 * Informe diagnóstico: las referencias dinámicas y los límites entre demo e interfaz necesitan revisión.
 */
'use strict';
const fs = require('node:fs'); // Lee únicamente archivos versionados de texto.
const path = require('node:path'); // Normaliza rutas con independencia del sistema operativo.
const { execFileSync } = require('node:child_process'); // Consulta Git sin interpretar una shell.
const { Page, cssRefs, ROOT } = require('./check-links.cjs'); // Reutiliza el analizador aprobado.
const paths = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, maxBuffer: 16 * 1024 * 1024 }).toString('utf8').split('\0').filter(Boolean); // Incluye todas las tecnologías y conserva espacios.
const tracked = new Set(paths); // Resuelve referencias con sensibilidad a mayúsculas.
const entries = []; // Inventario por archivo.
const dependencies = []; // Aristas estáticas con origen y línea.
const review = []; // Candidatos que no se pueden clasificar automáticamente.
const totals = {}; // Resumen por carpeta y extensión.
const add = (source, line, raw) => {
    const value = String(raw).trim(); // Normaliza espacios sin cambiar el destino.
    if (!value || value.startsWith('#')) return; // Anclas internas no son dependencias de archivo.
    if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(value)) { dependencies.push({source,line,raw:value,status:'external-or-scheme'}); return; } // Registra URLs externas sin solicitarlas.
    if (value.includes('${') || value.includes('{{') || value.includes('<%')) { dependencies.push({source,line,raw:value,status:'dynamic'}); return; } // No inventa destinos.
    let target; // Ruta candidata.
    try { target = decodeURIComponent(value.split(/[?#]/,1)[0]); } catch { dependencies.push({source,line,raw:value,status:'invalid-url'}); return; } // Conserva errores como evidencia.
    if (!target) return; // No hay archivo referenciado.
    target = target.startsWith('/') ? path.posix.normalize(target.slice(1)) : path.posix.normalize(path.posix.join(path.posix.dirname(source),target)); // Resuelve relativo a la ruta física.
    target = target.replace(/\/+$/,''); // Elimina separador final.
    if (target === '.' || !target) target = 'index.html'; // Resuelve raíz.
    if (!tracked.has(target) && tracked.has(target+'/index.html')) target += '/index.html'; // Resuelve índices reales.
    dependencies.push({source,line,raw:value,target,status:tracked.has(target)?'tracked':'review-unresolved'}); // No confunde rutas de ejecución con archivos ausentes.
};
for (const file of paths) {
    const root = file.split('/')[0]; // Agrupa por área real del repositorio.
    const ext = path.extname(file).toLowerCase() || '(sin extensión)'; // Conserva tipos no textuales en el inventario.
    totals[root] ??= {}; totals[root][ext] = (totals[root][ext] || 0) + 1; // Recuento determinista.
    entries.push({file,ext,root}); // Incluye todos los archivos, incluso no analizables.
    if (!['.html','.css','.js','.cjs','.mjs'].includes(ext)) continue; // Evita interpretar binarios como código.
    const content = fs.readFileSync(path.join(ROOT,file),'utf8'); // Lee el contenido real del checkout.
    if (ext === '.html') {
        const page = new Page(content); // Excluye código de ejemplo literal usando el parser existente.
        for (const ref of page.refs) add(file,ref.line,ref.raw); // Referencias HTML y CSS inline.
        for (const ref of page.refs) if (/\.css(?:[?#]|$)/i.test(ref.raw)) review.push({file,line:ref.line,kind:'stylesheet-reference',raw:ref.raw}); // Candidatos de dependencia visual.
        for (const match of content.matchAll(/<style\b|(?:\s)style\s*=/gi)) review.push({file,line:content.slice(0,match.index).split('\n').length,kind:'inline-style-candidate'}); // Puede incluir ejemplos literales: requiere clasificación.
    } else if (ext === '.css') {
        for (const ref of cssRefs(content)) add(file,ref.line,ref.value); // Resuelve url() e imports CSS.
        if (!file.startsWith('RESOURCES COURSE/')) review.push({file,kind:'local-css'}); // No autoriza eliminación.
    } else {
        for (const match of content.matchAll(/(?:\b(?:import|export)\s+(?:[^;\n]*?\s+from\s*)?|\b(?:require|import)\s*\(\s*)['"](\.{1,2}\/[^'"\n]+)['"]/g)) add(file,content.slice(0,match.index).split('\n').length,match[1]); // Candidatos a dependencias JS literales.
    }
}
// Contrasta el catálogo pedagógico con el árbol completo, sin confundir rutas de ejemplo con rutas publicadas.
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT,'RESOURCES COURSE/config/catalog.json'),'utf8')); // Recupera el catálogo versionado.
const catalogEntries = catalog.map(item=>({id:item.id,path:item.path,type:item.type,tracked:tracked.has(item.path)})); // Conserva los identificadores y la existencia exacta.
const output = process.argv[2] || path.join(ROOT,'infrastructure-report.json'); // Permite guardar el informe fuera del árbol educativo.
const summary = {files:entries.length,totals,dependencies:dependencies.length,unresolved:dependencies.filter(x=>x.status==='review-unresolved').length,candidates:review.length,catalogEntries:catalogEntries.length,catalogUntracked:catalogEntries.filter(x=>!x.tracked).length}; // Separa conteos de la evaluación de calidad.
fs.writeFileSync(output,JSON.stringify({summary,entries,dependencies,review,catalogEntries},null,2)+'\n'); // Evidencia reproducible por archivo.
console.log(JSON.stringify(summary,null,2)); // Resumen visible en Actions.
