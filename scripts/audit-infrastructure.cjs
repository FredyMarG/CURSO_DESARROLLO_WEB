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
// Clasificación diagnóstica: las familias del registro no modifican las rutas ni claves de progreso.
const { routes } = require('./check-template-contract.cjs'); // Reutiliza la cobertura real del contrato.
const active = routes(fs.readFileSync(path.join(ROOT,'RESOURCES COURSE/config/courses.js'),'utf8')); // Vistas registradas.
const catalogPaths = new Set(catalogEntries.map(item => item.path)); // Contenido declarado.
const inbound = new Map(); // Registra referencias estáticas entrantes, sin afirmar cobertura dinámica.
for (const dep of dependencies) if (dep.status === 'tracked') {
    if (!inbound.has(dep.target)) inbound.set(dep.target, new Set());
    inbound.get(dep.target).add(dep.source);
}
const vm = require('node:vm'); // Recupera la clasificación de la configuración que consume el portal.
const familyContext = vm.createContext({window:{}});
vm.runInContext(fs.readFileSync(path.join(ROOT,'RESOURCES COURSE/config/courses.js'),'utf8'),familyContext,{timeout:5000});
const familyByRoot = Object.fromEntries(familyContext.window.ACADEMY_PORTAL_REGISTRY.courseFamilies.flatMap(item=>item.roots.map(root=>[root,item.label])));
familyByRoot['RESOURCES COURSE'] = 'Infraestructura compartida';
const family = root => familyByRoot[root] || 'Gestión e infraestructura';
const shaGroups = new Map(); // Iguales en Git, no necesariamente intercambiables en ejecución.
const staged = execFileSync('git',['ls-files','--stage','-z'],{cwd:ROOT,maxBuffer:16*1024*1024}).toString('utf8').split('\0').filter(Boolean);
for (const line of staged) {
    const match = line.match(/^\d+ ([a-f0-9]+) 0\t([\s\S]+)$/); // Solo archivos normales del índice.
    if (!match) continue;
    if (!shaGroups.has(match[1])) shaGroups.set(match[1],[]);
    shaGroups.get(match[1]).push(match[2]);
}
const duplicateGroups = [...shaGroups].filter(([,files])=>files.length>1).map(([sha,files])=>({sha,files,decision:'review-not-delete'}));
const classifications = entries.map(entry => {
    const {file,root,ext} = entry; // Conserva la ruta original.
    const references = [...(inbound.get(file)||[])].sort(); // Incluye origen de cada arista detectada.
    let role = 'review-unclassified'; // No autoriza borrado cuando faltan referencias.
    if (active.has(file)) role = 'registered-view';
    else if (catalogPaths.has(file)) role = 'catalog-content';
    else if (/^NODE\/\d[^/]*\/index\.html$/.test(file) && fs.readFileSync(path.join(ROOT,file),'utf8').includes('data-legacy-destination')) role = 'compatibility-route';
    else if (root === 'RESOURCES COURSE') role = 'shared-infrastructure';
    else if (root === 'scripts' || root === 'Documentacion' || root === '.github') role = 'management-infrastructure';
    else if (ext === '.css') role = references.length ? 'local-css-referenced' : 'local-css-review';
    else if (references.length) role = 'referenced-resource';
    return {file,family:family(root),role,references}; // Requiere revisar documentación y usos dinámicos antes de retirar.
});
const familyTotals = {};
for (const item of classifications) {
    familyTotals[item.family] ??= {};
    familyTotals[item.family][item.role] = (familyTotals[item.family][item.role] || 0) + 1;
}
const output = process.argv[2] || path.join(ROOT,'infrastructure-report.json'); // Permite guardar el informe fuera del árbol educativo.
const summary = {files:entries.length,totals,dependencies:dependencies.length,unresolved:dependencies.filter(x=>x.status==='review-unresolved').length,candidates:review.length,catalogEntries:catalogEntries.length,catalogUntracked:catalogEntries.filter(x=>!x.tracked).length,familyTotals,duplicateGroups:duplicateGroups.length}; // Separa conteos de la evaluación de calidad.
fs.writeFileSync(output,JSON.stringify({summary,entries,dependencies,review,catalogEntries,classifications,duplicateGroups},null,2)+'\n'); // Evidencia reproducible por archivo.
console.log(JSON.stringify(summary,null,2)); // Resumen visible en Actions.
