/**
 * Inventario de retirada conservadora. No elimina archivos ni interpreta igualdad de SHA como permiso.
 * Lee el informe de CI y coteja los candidatos Node con el árbol y referencias textuales.
 */
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {signature,ROOT:unused}=require('./check-template-contract.cjs');
const ROOT=path.resolve(__dirname,'..');
const report=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const tracked=execFileSync('git',['ls-files','-z'],{cwd:ROOT}).toString().split('\0').filter(Boolean);
const htmls=tracked.filter(file=>file.endsWith('.html'));
const textFiles=tracked.filter(file=>/\.(html|js|cjs|mjs|css|json|md|txt|yml|yaml)$/i.test(file)&&!file.startsWith('Documentacion/Gestion/')&&file!=='scripts/cleanup-preflight.cjs');
const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8');
const oldNode=file=>/^NODE\/\d[^/]*\//.test(file);
const groups=report.duplicateGroups.map(group=>{
    const old=group.files.filter(oldNode), canonical=group.files.filter(file=>/^NODE\/(Principiante|Intermedio|Avanzado)\//.test(file));
    const kind=old.length&&canonical.length?'node-historical-copy':group.files.some(file=>file.endsWith('.ttf'))?'educational-font':group.files.some(file=>/\.(jpg|png)$/i.test(file))?'educational-image':'independent-demo-data';
    const candidates=old.map(file=>{
        const other=canonical.find(item=>item.slice(item.indexOf('/',5)+1)===file.slice(5));
        const references=report.dependencies.filter(dep=>dep.target===file&&dep.status==='tracked'&&!oldNode(dep.source)).map(dep=>dep.source);
        const literal=textFiles.filter(source=>!oldNode(source)&&source!==file).filter(source=>{const c=read(source);return c.includes(file)||c.includes(encodeURI(file));});
        return {file,canonical:other||null,externalStaticReferences:references,explicitPathReferences:literal};
    });
    return {sha:group.sha,kind,files:group.files,candidates,decision:kind==='node-historical-copy'?'review-direct-cli-compatibility-before-delete':'retain-independent-educational-resources'};
});
const activeSheets=new Map();
for(const file of htmls){
    const sig=signature(file,read(file));
    for(const sheet of sig.other) if(!/^[a-z][a-z\d+.-]*:/i.test(sheet)){
        if(!activeSheets.has(sheet))activeSheets.set(sheet,[]);
        activeSheets.get(sheet).push(file);
    }
}
const sheets=report.classifications.filter(item=>item.file.endsWith('.css')).map(item=>({file:item.file,activeConsumers:activeSheets.get(item.file)||[],staticReferences:item.references,decision:item.file==='RESOURCES COURSE/css/academy.css'?'keep-global':activeSheets.has(item.file)?'migrate-active-consumer':item.references.length?'retain-linked-study-source':'retain-until-source-and-dynamic-review'}));
const pending=report.dependencies.filter(dep=>dep.status==='review-unresolved').map(dep=>({...dep,classification:(dep.source==='NODE/Documentacion/docs-data.js'||(dep.source==='JAVASCRIPT/Documentacion/docs-data.js'&&dep.raw==='./math-utils.js'))?'generated-documentation-example':dep.source==='scripts/validators.test.cjs'&&dep.raw==='./dependencia.mjs'?'intentional-negative-fixture':'review'}));
for(const file of ["JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/index.html","JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html"]){
    const sig=signature(file,read(file));
    assert.equal(sig.sheet,1,file);assert.equal(sig.motor,1,file);assert.equal(sig.other.length,0,file);assert.equal(sig.inline.length,0,file);
}
const result={sheets,groups,pending};
fs.writeFileSync(process.argv[3],JSON.stringify(result,null,2)+'\n');
console.log('Revisión CSS: '+sheets.length+' hojas; '+sheets.filter(s=>s.activeConsumers.length).length+' con carga local activa.');
console.log('Duplicados: '+groups.length+' grupos; '+groups.filter(g=>g.kind==='node-historical-copy').length+' grupos Node históricos.');
console.log('Referencias pendientes por tipo: '+JSON.stringify(pending.reduce((all,x)=>(all[x.classification]=(all[x.classification]||0)+1,all),{})));
for(const group of groups)for(const candidate of group.candidates)console.log(JSON.stringify(candidate));
