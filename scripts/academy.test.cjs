/**
 * Verifica los contratos de la infraestructura activa que utiliza el navegador.
 * Usa Node.js nativo para revisar enlaces, ámbitos visuales y configuración local.
 */
'use strict';

const assert = require('node:assert/strict'); // Falla si alguna vista vuelve a depender de una hoja retirada.
const fs = require('node:fs'); // Lee los recursos publicados en su ubicación real.
const path = require('node:path'); // Resuelve rutas desde cada HTML en Windows y Linux.
const vm = require('node:vm'); // Evalúa archivos de datos clásicos sin depender de DOM ni HTTP.
const test = require('node:test'); // Integra las comprobaciones con la suite de Node.js.
const root = path.resolve(__dirname, '..'); // La prueba puede ejecutarse desde cualquier directorio.
const sheet = path.join(root, 'RESOURCES COURSE', 'css', 'academy.css'); // Identifica la hoja de infraestructura.
const read = file => fs.readFileSync(file, 'utf8'); // El repositorio guarda código y HTML en UTF-8.

test('el analizador Markdown conserva los contratos del lector y de la guía integrada', () => {
    const source = read(path.join(root, 'RESOURCES COURSE/js/markdown.js'));
    const render = vm.runInNewContext(source + '\nrenderAcademyMarkdown;', { URL });
    const note = ['# Apunte', '## `Ejemplo`', '1. **Paso**', '| A |', '|---|', '| <B> |',
        '[local](../index.html)', '[fuera](../../../index.html)', '```js', '<script>', '```'].join('\r\n');
    const reader = render(note, 'file:///curso/Documentacion/index.html');
    const integrated = render(note);
    assert.equal(JSON.stringify(reader.toc), '[{"id":"s-2","lvl":2,"text":"Ejemplo"}]');
    assert.match(reader.html, /<ol><li><strong>Paso<\/strong><\/li><\/ol>/);
    assert.match(reader.html, /href="file:\/\/\/curso\/Documentacion\/index\.html"/);
    assert.match(reader.html, /\[fuera\]\(\.\.\/\.\.\/\.\.\/index\.html\)/);
    assert.match(reader.html, /<button class="copy-btn">Copiar<\/button><pre><code>&lt;script&gt;\n/);
    assert.match(integrated.html, /<h2 data-md-sec="1"><code>Ejemplo<\/code><\/h2>/);
    assert.match(integrated.html, /<ul>\n<li><strong>Paso<\/strong><\/li>\n<\/ul>/);
    assert.match(integrated.html, /\[local\]\(\.\.\/index\.html\)/);
    assert.match(integrated.html, /<pre><code>&lt;script&gt;<\/code><\/pre>/);
    for (const result of [reader, integrated]) assert.match(result.html, /<th>A<\/th>.*<td>&lt;B&gt;<\/td>/s);
});

test('las vistas que usan estilos enlazan una sola vez academy.css y declaran un ámbito válido', () => {
    const css = read(sheet); // Comprueba el CSS servido al navegador.
    assert.doesNotMatch(css, /^\s*@import\b/m); // Una sola petición entrega todos los estilos generales.
    // La interfaz mantiene una sola declaración Outfit; las fuentes educativas consolidadas tienen pesos únicos.
    const faces = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map(match => {
        const block = match[1].replace(/\/\*[\s\S]*?\*\//g, ''); // Ignora los comentarios pedagógicos.
        const family = block.match(/font-family:\s*["']?([^;"']+)["']?\s*;/)?.[1].trim();
        const weight = block.match(/font-weight:\s*([^;]+);/)?.[1].trim();
        return family + ':' + weight; // Identifica cada cara por familia y peso.
    });
    assert.deepEqual(faces.sort(), ['Montserrat:200','Montserrat:400','Montserrat:800','Outfit:300 800'].sort()); // Impide familias o pesos duplicados o no aprobados.
    assert.equal((css.match(/font-family:\s*["']Outfit["']\s*;/g) || []).length >= 1, true);
    assert.doesNotMatch(css, /["'](?:Academia Outfit|Outfit Git|Outfit HC)["']/); // Detecta alias tipográficos retirados.
    assert.equal(fs.existsSync(path.join(root, 'RESOURCES COURSE/assets/fonts/OFL-Outfit.txt')), true);
    const views = [
        ['index.html'], // Incluye la entrada del portal.
        ...['GIT y GITHUB', 'HTML', 'RESOURCES COURSE/templates'].map(directory =>
            fs.readdirSync(path.join(root, directory), { recursive: true })
                .filter(file => file.endsWith('.html')).map(file => path.join(directory, file))),
    ].flat(); // Recorre los consumidores canónicos y las plantillas.
    for (const file of views) {
        const html = read(path.join(root, file)); // Examina el enlace declarado por la vista.
        const rootTag = html.match(/<html\b[^>]*>/i)?.[0] || ''; // El atributo visual pertenece a la raíz.
        const links = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"/gi)];
        if (!links.length) continue; // Las redirecciones sin estilo pueden cargar sin peticiones de CSS.
        // Los resultados visuales HTML son documentos aislados, no vistas de la academia.
        if (file.split(path.sep).join('/').startsWith('HTML/Proyectos/') && file.split(path.sep).includes('resultado') && /data-project-preview="[^"]+"/.test(rootTag)) {
            assert.equal(links.length, 1, file + ' hoja de vista previa única');
            assert.equal(path.resolve(root, path.dirname(file), decodeURIComponent(links[0][1])), path.join(root,'RESOURCES COURSE/css/project-preview.css'), file + ' hoja de vista previa compartida');
            continue;
        }
        const scopes = (rootTag.match(/data-academy-view="([^"]+)"/)?.[1] || '').trim().split(/\s+/); // El atributo admite varios ámbitos CSS independientes.
        assert.ok(scopes.every(scope => /^[\w-]+$/.test(scope) && css.includes(`[data-academy-view~="${scope}"]`)), `Ámbito sin reglas en ${file}`); // Verifica cada ámbito, sin aceptar nombres desconocidos.
        assert.equal(links.length, 1, `Más de una hoja de estilos en ${file}`);
        const href = decodeURIComponent(links[0][1]); // Normaliza enlaces con espacios codificados.
        assert.equal(path.resolve(root, path.dirname(file), href), sheet, `Hoja ajena a la academia en ${file}`);
    }
});

test('las rutas publicadas de práctica coinciden con el catálogo pedagógico', () => {
    const shared = path.join(root, 'RESOURCES COURSE'); // Ambos inventarios se mantienen junto a sus consumidores.
    const context = vm.createContext({ window: {} }); // Carga el registro clásico igual que el portal.
    vm.runInContext(read(path.join(shared, 'config', 'courses.js')), context);
    const catalog = JSON.parse(read(path.join(shared, 'config', 'catalog.json'))); // Lee los metadatos pedagógicos.
    const registered = new Set(context.window.ACADEMY_PORTAL_REGISTRY.resources.map(item => item.href)); // Indexa destinos exactos.
    for (const item of catalog.filter(item => item.type !== 'documentación')) {
        assert.ok(registered.has(item.path), `El portal no registra ${item.path}`); // Los apuntes abren mediante el lector compartido.
    }
});

test('los temas locales conservan su acento cromático', () => {
    const css = read(sheet); // Contrasta los valores de diseño aprobados con las reglas consolidadas.
    for (const [tech, color] of Object.entries({ git: '#f05032', html: '#f97316', css: '#38bdf8', js: '#facc15', node: '#10b981' })) {
        assert.match(css, new RegExp(`data-tech="${tech}"[^{}]*\\{[^{}]*--tech-accent:\\s*${color}`, 'i'));
    }
});

test('cada módulo de Git vincula su apunte canónico y su contenido offline', () => {
    const sharedRegistry = path.join(root, 'RESOURCES COURSE', 'config', 'courses.js');
    const gitDocs = path.join(root, 'GIT y GITHUB', 'Documentacion');
    const context = vm.createContext({ window: {} }); // Separa ambos archivos de datos del proceso de pruebas.
    vm.runInContext(read(sharedRegistry), context); // Carga el registro igual que un script clásico.
    vm.runInContext(read(path.join(gitDocs, 'docs-data.js')), context); // Carga el paquete generado desde los apuntes originales.
    const modules = context.window.ACADEMY_PORTAL_REGISTRY.resources.filter(item => item.courseId === 'git' && item.kind === 'module');
    const notes = new Set(); // Impide asignar el mismo apunte a dos módulos.
    for (const module of modules) {
        assert.ok(module.docFile && module.docTitle, `Faltan datos de la guía de ${module.href}`);
        assert.ok(!notes.has(module.docFile), `Guía repetida ${module.docFile}`);
        const markdown = read(path.join(gitDocs, 'apuntes', module.docFile)); // Valida el archivo de origen.
        const packaged = context.window.DOCS_CONTENT[module.docFile]; // Acepta los saltos de línea propios de cada plataforma.
        assert.ok(packaged?.replace(/\r\n/g, '\n') === markdown.replace(/\r\n/g, '\n'), `Paquete desactualizado para ${module.docFile}`);
        notes.add(module.docFile);
    }
    assert.deepEqual([...notes].sort(), Object.keys(context.window.DOCS_CONTENT).sort()); // El registro cubre todo el paquete.
});

test('FASE 09: curso temporal aislado reutiliza plantillas, CSS y JS sin interferir con Git', () => {
    const tmpCourse = path.join(root, '__tmp_reuse_course__');
    const templatesDir = path.join(root, 'RESOURCES COURSE', 'templates');
    try {
        fs.mkdirSync(tmpCourse, { recursive: true });
        const templateFiles = ['course.html', 'module.html', 'documentation.html', 'practice.html'];
        for (const tplName of templateFiles) {
            let html = read(path.join(templatesDir, tplName));
            // Instancia la plantilla con tecnología distinta (js #facc15) y curso aislado.
            html = html
                .replace(/data-tech="[^"]*"/g, 'data-tech="js"')
                .replace(/data-course-id="[^"]*"/g, 'data-course-id="demo-reuso"')
                .replace(/\.\.\/(css|js|config|assets)\//g, '../RESOURCES%20COURSE/$1/');
            const outFile = path.join(tmpCourse, tplName);
            fs.writeFileSync(outFile, html, 'utf8');
            const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)]
                .map(m => decodeURIComponent(m[1]))
                .filter(ref => ref.startsWith('../RESOURCES COURSE/'));
            assert.ok(refs.length >= 2, `Faltan recursos compartidos en ${tplName}`);
            for (const ref of refs) {
                assert.equal(fs.existsSync(path.resolve(tmpCourse, ref)), true, `Recurso inexistente en ${tplName}: ${ref}`);
            }
        }
        // Verifica aislamiento de progreso en CursoProgress y clave de reanudación respecto a Git.
        const storeMap = new Map([['curso_git_ultimo_modulo', 'GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html']]);
        const fakeStorage = {
            get length() { return storeMap.size; },
            key: i => [...storeMap.keys()][i] ?? null,
            getItem: k => (storeMap.has(k) ? storeMap.get(k) : null),
            setItem: (k, v) => storeMap.set(k, String(v)),
        };
        const ctx = vm.createContext({ window: {}, localStorage: fakeStorage, globalThis: {} });
        ctx.window = ctx;
        ctx.globalThis = ctx;
        vm.runInContext(read(path.join(root, 'RESOURCES COURSE', 'js', 'academy.js')), ctx);
        ctx.CursoProgress.setItemState('demo-reuso/01', 'practicando');
        assert.equal(fakeStorage.getItem('curso_git_ultimo_modulo'), 'GIT y GITHUB/Fundamentos/01-introduccion-y-configuracion/index.html');
        assert.equal(ctx.CursoProgress.getItemState('demo-reuso/01'), 'practicando');
    } finally {
        fs.rmSync(tmpCourse, { recursive: true, force: true });
    }
});

// Comprueba la progresión por nivel en cada curso publicado, sin depender de conteos fijos.
test('los recursos curriculares conservan nivel y secuencia de aprendizaje', () => {
    const context = vm.createContext({window:{}}); // Carga el registro real.
    vm.runInContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry = context.window.ACADEMY_PORTAL_REGISTRY;
    const levelOf = route => ({Fundamentos:0,Intermedio:1,Avanzado:2})[route.match(/(?:^|\/)(Fundamentos|Intermedio|Avanzado)(?:\/|$)/)?.[1]];
    for (const [courseId,sections] of Object.entries(registry.activitySequences)) {
        for (const key of ['activities','laboratories','projects']) {
            const section = sections[key]; // Admite listas y registros con items.
            const entries = Array.isArray(section) ? section : section?.items || [];
            const levels = entries.map(item=>{
                const route=item.path || item.route || '';
                const resource=registry.resources.find(r=>r.courseId===courseId&&r.href.endsWith('/'+route));
                if(key==='projects'&&resource?.exhibition) return registry.curricularLevel(resource);
                return levelOf(route);
            }).filter(level=>level!==undefined);
            assert.ok(levels.every((level,i)=>i===0 || level>=levels[i-1]),courseId+' / '+key+' desordenado por nivel');
        }
        const projects = registry.resources.filter(item=>item.courseId===courseId && item.cat==='proyectos' && item.kind!=='exhibition' && item.exhibition);
        for (const project of projects) {
            const folderLevel=levelOf(project.href);
            const declared=({fundamentos:0,intermedio:1,avanzado:2})[project.exhibition.level];
            assert.notEqual(declared,undefined,project.href+' nivel no declarado');
            assert.equal(registry.curricularLevel(project),declared,project.href+' nivel incompatible');
            if(folderLevel!==undefined) assert.equal(declared,folderLevel,project.href+' carpeta incompatible');
            else {
                const page=read(path.join(root,project.href));
                assert.ok(page.includes('data-level="'+project.exhibition.level+'"'),project.href+' etiqueta visible incompatible');
            }
        }
    }
});

// El listado del portal debe seguir las rutas del índice, también en las fronteras de evaluación.
test('portal e itinerario de actividades coinciden en todos los cursos activos', () => {
    const context=vm.createContext({window:{}});
    vm.runInContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry=context.window.ACADEMY_PORTAL_REGISTRY;
    for(const [id,section] of Object.entries(registry.activitySequences)){
        const home=registry.resources.find(item=>item.courseId===id && item.tag==='Índice');
        const base=home.href.slice(0,home.href.lastIndexOf('/')+1);
        const entries=Array.isArray(section.activities)?section.activities:section.activities.items;
        const expected=Array.from(entries,item=>base+(item.path||item.route));
        const cards=registry.resources.filter(item=>item.courseId===id&&item.cat==='ejercicios'&&expected.includes(item.href)).sort(registry.activityCompare);
        assert.deepEqual(Array.from(cards,item=>item.href),expected,id+' orden de portal');
        const html=read(path.join(root,base,'Ejercicios/index.html'));
        const links=[...html.matchAll(/href="((?:Fundamentos|Intermedio|Avanzado)\/[^"\n]+\/index\.html|\.\.\/Evaluaciones\/(?:fundamentos|intermedio|avanzado)\.html)"/g)].map(([,href])=>path.posix.normalize(base+'Ejercicios/'+decodeURIComponent(href.replaceAll('&amp;', '&'))));
        assert.deepEqual(links,expected,id+' orden de índice');
        const numbers=cards.filter(item=>item.href.includes('/Ejercicios/')).map(item=>item.title.match(/^\d+[A-Z]?/)?.[0]);
        assert.ok(numbers.every((number,i)=>number&&(i===0||number.localeCompare(numbers[i-1], 'en', {numeric:true})>0)),id+' numeración visible decreciente');
        const bases=Array.from(numbers).filter(number=>/^\d+$/.test(number)).map(Number);
        assert.deepEqual(bases,Array.from({length:bases.length},(_,i)=>i+1),id+' numeración base sin saltos');
        for(const [index,number] of numbers.entries()){
            if(!/[A-Z]$/.test(number))continue;
            const previous=numbers[index-1];
            const suffix=number.slice(-1);
            assert.equal(previous,suffix==='A'?number.slice(0,-1):number.slice(0,-1)+String.fromCharCode(suffix.charCodeAt(0)-1),id+' ampliación fuera de orden');
        }
    }
});

// La exhibición, el portal y las fichas deben mostrar una numeración continua y coherente.
test('proyectos: orden curricular y numeración visible consecutiva',()=>{
    const context=vm.createContext({window:{}});
    vm.runInContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry=context.window.ACADEMY_PORTAL_REGISTRY;
    for(const [id,section] of Object.entries(registry.activitySequences)){
        const home=registry.resources.find(item=>item.courseId===id&&item.tag==='Índice');
        const base=home.href.slice(0,home.href.lastIndexOf('/')+1);
        const entries=Array.isArray(section.projects)?section.projects:section.projects.items;
        const expected=Array.from(entries,item=>base+(item.path||item.route));
        const cards=registry.resources.filter(item=>item.courseId===id&&item.cat==='proyectos'&&expected.includes(item.href)).sort(registry.curricularCompare);
        assert.deepEqual(Array.from(cards,item=>item.href),expected,id+' orden de proyectos');
        assert.deepEqual(Array.from(cards,item=>Number.parseInt(item.title,10)),Array.from({length:expected.length},(_,i)=>i+1),id+' numeración de proyectos');
        for(const [i,item] of cards.entries()){
            const page=read(path.join(root,item.href));
            const number=String(i+1).padStart(2,'0');
            assert.ok(page.match(/<title>([^<]*)<\/title>/i)?.[1].includes(number),item.href+' título');
            assert.ok(page.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1].includes(number),item.href+' encabezado');
        }
    }
});

// Impide reintroducir la navegación histórica paralela del curso CSS.
test('CSS no depende de los HUD locales retirados', () => {
    const cssRoot = path.join(root, 'CSS'); // Examina todos los recursos del curso.
    const retired = ["CSS/Ejercicios/html-ejercicios-hud.css","CSS/Ejercicios/html-ejercicios-hud.js","CSS/Proyectos/ejercicios-hud.css","CSS/Proyectos/ejercicios-hud.js"]; // Conserva la lista exacta de archivos retirados.
    for (const file of retired) assert.equal(fs.existsSync(path.join(root, file)), false, file); // No admite copias antiguas.
    for (const file of fs.readdirSync(cssRoot, { recursive: true })) {
        if (!/\.(html|js|css)$/i.test(file)) continue; // Examina solo recursos ejecutables o visuales.
        assert.doesNotMatch(read(path.join(cssRoot, file)), /(?:html-)?ejercicios-hud\.(?:css|js)/i, file); // Detecta dependencias obsoletas.
    }
});

// Contrato de cobertura y sincronización de la documentación CSS, sin confundirlo con dominio pedagógico.
test('CSS: 24 módulos canónicos, apuntes offline y actividades iniciales registradas', () => {
    const context = vm.createContext({window:{}});
    vm.runInContext(read(path.join(root, 'RESOURCES COURSE/config/courses.js')), context);
    vm.runInContext(read(path.join(root, 'CSS/Documentacion/docs-data.js')), context);
    const registry = context.window.ACADEMY_PORTAL_REGISTRY;
    const modules = registry.resources.filter(item => item.courseId === 'css' && item.kind === 'module');
    assert.equal(modules.length, 24);
    for (const module of modules) {
        const html = read(path.join(root, module.href));
        const doc = html.match(/data-course-doc-file="([^"]+)"/)?.[1];
        assert.ok(doc, module.href + ' apunte declarado');
        assert.equal(context.window.DOCS_CONTENT[doc]?.replace(/\r\n/g,'\n'), read(path.join(root,'CSS/Documentacion/apuntes',doc)).replace(/\r\n/g,'\n'), doc);
        assert.match(html, /course-learning-guide/, module.href);
        assert.match(html, /data-lab="true"/, module.href);
    }
    for (const module of modules.slice(0,3)) {
        const html = read(path.join(root,module.href));
        assert.match(html, /href="[^"]*Ejercicios\/Fundamentos\//);
        assert.match(html, /href="[^"]*Laboratorios\/Fundamentos\//);
        assert.match(html, /<iframe[^>]*sandbox/);
        assert.ok((html.match(/class="quiz-question"/g)||[]).length > 1);
    }
    assert.equal(registry.activitySequences.css.laboratories.items.length >= 3, true);
});


test('La plantilla no genera una consola de navegación y CSS ordena simuladores por módulo', () => {
    const engine = read(path.join(root, 'RESOURCES COURSE/js/academy.js'));
    assert.doesNotMatch(engine, /jrConsoleLog|jrClearLog|jr-console-panel/);
    const labs = read(path.join(root, 'CSS/Laboratorios/index.html'));
    const order = ['lab-especificidad', 'lab-caja', 'lab-flex'].map(id => labs.indexOf('id="' + id + '"'));
    assert.ok(order.every((position, index) => position >= 0 && (!index || position > order[index - 1])));
});

// Comprueba el itinerario completo sin exigir el traslado prematuro de carpetas históricas.
test('JavaScript publica los 60 módulos una sola vez y en el orden curricular', () => {
    const context = {window:{}}; // El registro no necesita el DOM.
    vm.runInNewContext(read(path.join(root, 'RESOURCES COURSE/config/courses.js')), context);
    const registry = context.window.ACADEMY_PORTAL_REGISTRY;
    const entries = registry.resources.filter(item => item.courseId === 'js' && item.kind === 'module').sort(registry.curricularCompare);
    assert.equal(entries.length, 60);
    assert.equal(new Set(entries.map(item => item.href)).size, 60);
    const html = read(path.join(root, 'JAVASCRIPT/index.html'));
    const links = [...html.matchAll(/<li data-tech="js"><a href="([^"]+)"/g)].map(match => 'JAVASCRIPT/' + decodeURIComponent(match[1].replaceAll('&amp;', '&')));
    assert.equal(links.length, 60);
    entries.forEach((item, index) => {
        assert.equal(item.studyOrder, index + 1); // Numeración continua.
        assert.equal(item.href, links[index]); // Guía y catálogo comparten el orden.
        assert.ok(fs.existsSync(path.join(root, item.href)), item.href); // Ruta canónica existente.
        assert.equal(item.tag, index < 18 ? 'Fundamentos' : index < 40 ? 'Intermedio' : 'Avanzado');
    });
    for (const id of ['css','js','node']) assert.equal(registry.resources.find(item => item.courseId === id && item.cat === id).tag, 'Índice'); // La guía siempre precede a la teoría.
});

test('JavaScript conecta los 60 módulos y todos los apuntes locales al lector', () => {
    const registryContext = {window:{}};
    vm.runInNewContext(read(path.join(root, 'RESOURCES COURSE/config/courses.js')), registryContext);
    const docsContext = {window:{}};
    vm.runInNewContext(read(path.join(root, 'JAVASCRIPT/Documentacion/docs-data.js')), docsContext);
    const docs = docsContext.window.DOCS_CONTENT;
    const modules = registryContext.window.ACADEMY_PORTAL_REGISTRY.resources.filter(item => item.courseId === 'js' && item.kind === 'module');
    const keys = modules.flatMap(item => [item.docFile, ...(item.supplementalDocs || [])]);
    assert.equal(new Set(modules.map(item => item.docFile)).size, 60);
    assert.deepEqual([...new Set(keys)].sort(), Object.keys(docs).sort());
    keys.forEach(key => assert.ok(docs[key]?.trim(), key));
    const reader = read(path.join(root, 'JAVASCRIPT/Documentacion/index.html'));
    assert.match(reader, /data-academy-view="documentation"/);
    assert.match(reader, /data-tech="js"/);
});

test('JavaScript: los módulos homologados comparten estructura, tema, icono y controles', () => {
    const context = {window:{}};
    vm.runInNewContext(read(path.join(root, 'RESOURCES COURSE/config/courses.js')), context);
    const modules = context.window.ACADEMY_PORTAL_REGISTRY.resources.filter(item => item.courseId === 'js' && item.kind === 'module');
    for (const item of modules.filter(item => [1,2,3,4,6,9,10,11,12,14,15,16,18].includes(item.studyOrder))) {
        const html = read(path.join(root,item.href));
        assert.match(html, /data-academy-view="modulo-template"/);
        assert.match(html, /data-tech="js"/);
        assert.match(html, /assets\/icons\/js\.svg/);
        assert.equal([...html.matchAll(/<link[^>]+rel="stylesheet"/g)].length,1);
        assert.doesNotMatch(html, /course-polish|junior-theme|href="style\.css"/);
        assert.match(html, /data-academy-slide-controls/);
        assert.match(html, /data-lab="true"/);
        assert.match(html, /class="quiz-question"/);
    }
});

// Verifica que el generador conserva apuntes organizados en subcarpetas.
test('el generador Markdown integra los niveles sin sobreescribir nombres', () => {
    const os = require('node:os'); // Prepara un espacio temporal aislado.
    const child = require('node:child_process'); // Ejecuta el generador real.
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'academy-docs-'));
    try {
        const notes = path.join(temp, 'apuntes');
        fs.mkdirSync(path.join(notes, 'Fundamentos'), {recursive:true});
        fs.mkdirSync(path.join(notes, 'Avanzado'), {recursive:true});
        fs.writeFileSync(path.join(notes, 'Fundamentos', 'UNO.md'), '# Uno');
        fs.writeFileSync(path.join(notes, 'Avanzado', 'DOS.md'), '# Dos');
        const generator = path.join(root, 'RESOURCES COURSE/js/docs-data-generator.js');
        child.execFileSync(process.execPath, [generator, temp]);
        const context = {window:{}};
        vm.runInNewContext(read(path.join(temp,'docs-data.js')), context);
        assert.equal(context.window.DOCS_CONTENT['UNO.md'], '# Uno');
        assert.equal(context.window.DOCS_CONTENT['DOS.md'], '# Dos');
        fs.writeFileSync(path.join(notes, 'Avanzado', 'UNO.md'), '# Duplicado');
        assert.throws(() => child.execFileSync(process.execPath, [generator, temp], {stdio:'pipe'}));
    } finally { fs.rmSync(temp, {recursive:true,force:true}); }
});

// Comprueba el contrato de todas las presentaciones publicadas de JavaScript.
test('JavaScript: todos los módulos usan exclusivamente la plantilla central', () => {
    const context = {window:{}};
    vm.runInNewContext(read(path.join(root, 'RESOURCES COURSE/config/courses.js')), context);
    const modules = context.window.ACADEMY_PORTAL_REGISTRY.resources.filter(item => item.courseId === 'js' && item.kind === 'module');
    assert.equal(modules.length,60);
    for (const item of modules) {
        const html = read(path.join(root,item.href));
        assert.match(html,/data-academy-view="modulo-template"/,item.href);
        assert.match(html,/data-tech="js"/,item.href);
        assert.ok(html.includes('assets/icons/js.svg'),item.href+' icono');
        assert.equal([...html.matchAll(/<link[^>]+rel="stylesheet"/g)].length,1,item.href);
        assert.ok(html.includes('css/academy.css'),item.href+' CSS');
        assert.match(html,/data-academy-slide-controls/,item.href);
        assert.doesNotMatch(html,/course-polish|slides-engine|junior-theme|href="style\.css"/,item.href);
        assert.ok(html.includes('data-course-path="'+item.href.replaceAll('&','&amp;')+'"'),item.href+' ruta');
        assert.match(html,/data-lab="true"/,item.href);
    }
});


// Los módulos ya migrados no deben volver a incorporar sus antiguas hojas locales.
test('JavaScript: CSS retirado y recursos offline del Service Worker válidos', () => {
    const retired = [
    "JAVASCRIPT/Avanzado/01. Modo Estricto/style.css",
    "JAVASCRIPT/Avanzado/02. Operador Ternario/style.css",
    "JAVASCRIPT/Avanzado/03. Funciones Flecha/style.css",
    "JAVASCRIPT/Avanzado/04. Prototipos/style.css",
    "JAVASCRIPT/Avanzado/05. Memoization/style.css",
    "JAVASCRIPT/Avanzado/06. Objeto Date/style.css",
    "JAVASCRIPT/Avanzado/07. Objeto Screen/style.css",
    "JAVASCRIPT/Avanzado/08. Navigator/style.css",
    "JAVASCRIPT/Avanzado/09. Matchmedia/style.css",
    "JAVASCRIPT/Avanzado/10. Visibility Change/style.css",
    "JAVASCRIPT/Avanzado/11. Historial/style.css",
    "JAVASCRIPT/Avanzado/12. Geolocalization/style.css",
    "JAVASCRIPT/Avanzado/13. Drag & Drop/style.css",
    "JAVASCRIPT/Avanzado/14. File Reader/style.css",
    "JAVASCRIPT/Avanzado/15. Canvas/style.css",
    "JAVASCRIPT/Avanzado/16. Local Storage/style.css",
    "JAVASCRIPT/Avanzado/17. Cookies/style.css",
    "JAVASCRIPT/Avanzado/18. IndexedDB/style.css",
    "JAVASCRIPT/Avanzado/19. Intersection Observer/style.css",
    "JAVASCRIPT/Avanzado/20. Apis/style.css",
    "JAVASCRIPT/Avanzado/21. Cache/style.css",
    "JAVASCRIPT/Avanzado/22. Notifications/style.css",
    "JAVASCRIPT/Avanzado/23. Web Workers/style.css",
    "JAVASCRIPT/Avanzado/24. Service Workers/style.css",
    "JAVASCRIPT/Fundamentos/01. Variables/style.css",
    "JAVASCRIPT/Fundamentos/02. Operadores/style.css",
    "JAVASCRIPT/Fundamentos/03. Concatenacion/style.css",
    "JAVASCRIPT/Fundamentos/04. Condicionales/style.css",
    "JAVASCRIPT/Fundamentos/05. Arrays/style.css",
    "JAVASCRIPT/Fundamentos/06. Bucles/style.css",
    "JAVASCRIPT/Fundamentos/07. For/style.css",
    "JAVASCRIPT/Fundamentos/08. Funciones/style.css",
    "JAVASCRIPT/Fundamentos/09. POO/style.css",
    "JAVASCRIPT/Fundamentos/10. Cadenas(Metodos)/style.css",
    "JAVASCRIPT/Fundamentos/11. Math/style.css",
    "JAVASCRIPT/Fundamentos/12. Console.log/style.css",
    "JAVASCRIPT/Fundamentos/13. Dom/style.css",
    "JAVASCRIPT/Intermedio/07. Switch/style.css",
    "JAVASCRIPT/Intermedio/08. Try-Catch/style.css",
    "JAVASCRIPT/Intermedio/09. Temporizadores/style.css",
    "JAVASCRIPT/Intermedio/10. Callbacks/style.css",
    "JAVASCRIPT/Intermedio/11. Promesas/style.css",
    "JAVASCRIPT/Intermedio/12. Async y Await/style.css",
    "JAVASCRIPT/Intermedio/13. Datos Estructurados (JSON)/style.css",
    "JAVASCRIPT/Intermedio/15. Peticiones HTTP/style.css",
    "JAVASCRIPT/Intermedio/17. Fetch/style.css",
    "JAVASCRIPT/Intermedio/19. Codigo Obsoleto/style.css"
];
    for (const file of retired) assert.equal(fs.existsSync(path.join(root,file)),false,file);
    const workerPath=path.join(root,"JAVASCRIPT/Avanzado/24. Service Workers/sw.js");
    const source=read(workerPath);
    // M57 resuelve cada URL de precarga respecto del scope real, incluido el prefijo de Pages.
    const prefix='https://academia.invalid/curso-pruebas/';
    const scope=new URL('JAVASCRIPT/Avanzado/24.%20Service%20Workers/',prefix).href;
    const resources=vm.runInNewContext(source+'\nRECURSOS_BASE;', {
        self:{registration:{scope},addEventListener(){}}, URL
    });
    assert.ok(resources.some(resource=>resource.endsWith('/css/academy.css')));
    assert.ok(!resources.some(resource=>resource.endsWith('/style.css')));
    assert.equal(new Set(resources).size,resources.length,'Sin recursos de precarga duplicados');
    for (const resource of resources) {
        assert.ok(resource.startsWith(prefix),'Recurso offline fuera de publicación: '+resource);
        const relative=decodeURIComponent(resource.slice(prefix.length));
        const target=path.resolve(root,relative);
        assert.ok(fs.existsSync(target), 'Recurso offline inexistente: '+resource);
        if (fs.statSync(target).isDirectory()) {
            assert.ok(fs.existsSync(path.join(target,'index.html')), 'Falta index de la URL de directorio: '+resource);
        }
    }
});


// La secuencia JavaScript conecta todas las actividades existentes sin duplicar rutas.
test('JavaScript: itinerario de ejercicios, evaluaciones, laboratorios y proyectos completo', () => {
    const context = {window:{}};
    vm.runInNewContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry=context.window.ACADEMY_PORTAL_REGISTRY;
    const seq=registry.activitySequences.js;
    assert.equal(seq.activities.items.length,40); // 37 ejercicios y 3 evaluaciones.
    assert.equal(seq.laboratories.items.length,12);
    assert.equal(seq.projects.items.length,16);
    const routes=[...seq.activities.items,...seq.laboratories.items,...seq.projects.items].map(item=>item.route);
    assert.equal(new Set(routes).size,routes.length);
    for(const route of routes) assert.ok(fs.existsSync(path.join(root,'JAVASCRIPT',route)),route);
    for(const [stage,section] of [['activities','activities'],['laboratories','laboratories'],['firstProject','projects']]) assert.equal(registry.stageRoute('js',stage).route,seq[section].items[0].route);
    assert.equal(registry.stageRoute('js','projects').route,'Proyectos/index.html');
    assert.ok(registry.stageRoute('js','nextCourse').route.startsWith('../NODE/'));
});


// Comprueba la identidad de las 47 fichas y la eliminación de CSS duplicado de las prácticas BOM.
test('JavaScript: identidad de actividades y demostraciones BOM centralizadas', () => {
    const context={window:{}};
    vm.runInNewContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const seq=context.window.ACADEMY_PORTAL_REGISTRY.activitySequences.js;
    const fichas=[...seq.activities.items.filter(item=>item.route.startsWith('Ejercicios/')),...seq.projects.items];
    assert.equal(fichas.length,53);
    for(const item of fichas) {
        const html=read(path.join(root,'JAVASCRIPT',item.route));
        assert.ok(html.includes('assets/icons/js.svg'),item.route+' icono local');
        assert.ok(html.includes('data-course-route="'+item.route.replaceAll('&','&amp;')+'"'),item.route+' ruta');
        assert.match(html,/data-level="(?:fundamentos|intermedio|avanzado)"/,item.route);
        assert.ok(html.match(/<title>([^<]*)<\/title>/i)?.[1].startsWith(item.label.slice(0,3)),item.route+' número');
    }
    for(const file of ["JAVASCRIPT/Intermedio/01. Window/window.html","JAVASCRIPT/Intermedio/02. Objetos Barprop/objetos.html","JAVASCRIPT/Intermedio/03. Location/location.html","JAVASCRIPT/Intermedio/04. Screen y Scroll/scroll.html","JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.html"]) {
        const html=read(path.join(root,file));
        assert.match(html,/data-academy-view="js-browser-demo"/,file);
        assert.equal([...html.matchAll(/rel="stylesheet"/g)].length,1,file);
        assert.ok(html.includes('css/academy.css') && html.includes('href="index.html"'),file);
    }
});


test('JavaScript: Fundamentos no depende de CSS local y planificación cumple el enunciado', () => {
    const dir=path.join(root,'JAVASCRIPT/Ejercicios/Fundamentos');
    for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
        if(!entry.isDirectory()) continue;
        for(const file of fs.readdirSync(path.join(dir,entry.name))) assert.ok(!file.endsWith('.css'),entry.name+'/'+file);
    }
    const source=read(path.join(dir,'11 Ordenar Tareas/main.js'));
    const plan=vm.runInNewContext(source.slice(0,source.indexOf('const tareas ='))+'\ncrearPlan();',{});
    assert.equal(plan.length,14);
    for(const day of plan) {
        assert.equal(Object.values(day).reduce((a,b)=>a+b,0),8);
        assert.ok(Object.values(day).every(hours=>hours>=0&&hours<=4));
    }
    for(const [name,total] of Object.entries({estudio:24,practicos:24,trabajo:56,casa:8})) assert.equal(plan.reduce((n,day)=>n+day[name],0),total);
});


test('Los centros contienen las prácticas sin perder destinos individuales del registro', () => {
    const context={window:{}};
    vm.runInNewContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry=context.window.ACADEMY_PORTAL_REGISTRY;
    const centers=registry.resources.filter(registry.isLaboratoryCenter);
    assert.equal(centers.length,5);
    const counts={git:12,html:15,css:3,js:12,node:1}; // Cobertura mínima histórica, no máximo curricular.
    for(const center of centers) {
        const html=read(path.join(root,center.href));
        const source=html.match(/<div[^>]*data-academy-lab-index[^>]*>([\s\S]*?)<\/ol>\s*<\/section>\s*<\/div>/)?.[1];
        assert.ok(source,center.href);
        const links=[...source.matchAll(/<li>\s*<a href="([^"]+)"/g)].map(m=>m[1]);
        const children=registry.resources.filter(item=>item.courseId===center.courseId && registry.isLaboratoryChild(item));
        assert.equal(new Set(links).size,links.length,center.href+' contiene destinos duplicados');
        if (center.courseId === 'css') { // CSS tiene un registro individual completo y ampliable.
            assert.ok(links.length>=7,center.href+' pierde cobertura de Fundamentos');
            assert.equal(links.length,children.length,center.href+' debe coincidir con el registro CSS');
        } else if (center.courseId === 'node') { // Node ahora registra todos sus laboratorios independientes.
            assert.ok(links.length >= counts.node,center.href+' pierde la cobertura histórica');
            assert.equal(links.length,children.length,center.href+' debe coincidir con el registro Node');
            for (const level of ['Fundamentos','Intermedio','Avanzado']) { // Conserva la nueva cobertura de los tres niveles.
                assert.ok(links.some(link=>decodeURIComponent(link).startsWith(level+'/')),center.href+' falta '+level);
            }
            assert.ok(links.includes('Fundamentos/01-entorno-y-cli/index.html'),'Se perdió el laboratorio histórico de entorno');
        } else { // Mantiene los contratos históricos de los otros cursos.
            assert.equal(links.length,counts[center.courseId],center.href);
        }
        for(const link of links) assert.ok(fs.existsSync(path.resolve(root,path.dirname(center.href),decodeURIComponent(link))),link);
        for(const child of registry.resources.filter(item=>item.courseId===center.courseId && registry.isLaboratoryChild(item))) {
            assert.ok(links.some(link=>path.posix.join(path.posix.dirname(center.href),decodeURIComponent(link))===child.href),child.href);
        }
    }
});


test('Los módulos se referencian por nombre y nivel y Node usa el itinerario compartido',()=> {
    const context={window:{}};
    vm.runInNewContext(read(path.join(root,'RESOURCES COURSE/config/courses.js')),context);
    const registry=context.window.ACADEMY_PORTAL_REGISTRY;
    assert.equal(registry.moduleReferenceLabel('css',8),'Flujo y Display (Intermedio)');
    assert.equal(registry.moduleReferenceLabel('js',8),'Operador ternario (Fundamentos)');
    assert.match(registry.describeModuleReferences('js','M06–M12'),/Condicionales \(Fundamentos\) a Funciones \(Fundamentos\)/);
    for(const section of Object.values(registry.activitySequences.node)) for(const item of section.items) assert.ok(fs.existsSync(path.join(root,'NODE',item.route)),item.route);
});

test('CSS Laboratorios: especificidad y modelo de caja cubren los 11 casos y bordes', () => {
    const { computeSelectorListSpecificity, computeBoxModel } = require('../CSS/Laboratorios/actividad.js');

    // Los 6 casos ya aprobados que deben conservarse.
    assert.deepEqual(computeSelectorListSpecificity('#id .clase div').items[0].spec, [1, 1, 1]);
    assert.deepEqual(computeSelectorListSpecificity(':where(#id)').items[0].spec, [0, 0, 0]);
    assert.deepEqual(computeSelectorListSpecificity(':is(.a,#b)').items[0].spec, [1, 0, 0]);
    assert.deepEqual(computeSelectorListSpecificity('a::before').items[0].spec, [0, 0, 2]);
    assert.deepEqual(computeSelectorListSpecificity(':not(.a)').items[0].spec, [0, 1, 0]);
    assert.deepEqual(computeSelectorListSpecificity('div:has(> .a)').items[0].spec, [0, 1, 1]);

    // Los 5 casos corregidos de la auditoría.
    assert.deepEqual(computeSelectorListSpecificity(':nth-child(2n of #id)').items[0].spec, [1, 1, 0]);
    assert.deepEqual(computeSelectorListSpecificity('a:before').items[0].spec, [0, 0, 2]);
    assert.equal(computeSelectorListSpecificity('div >'), null);
    const listRes = computeSelectorListSpecificity('#a, div');
    assert.deepEqual(listRes.items.map(i => i.spec), [[1, 0, 0], [0, 0, 1]]);
    assert.equal(computeSelectorListSpecificity(':where()'), null);

    // Casos adicionales: nth-last-child of, atributos con comillas, escapes, combinadores inválidos.
    assert.deepEqual(computeSelectorListSpecificity(':nth-last-child(2n+1 of .activo)').items[0].spec, [0, 2, 0]);
    assert.deepEqual(computeSelectorListSpecificity('input[data-x="a]b,c"].ok').items[0].spec, [0, 2, 1]);
    assert.deepEqual(computeSelectorListSpecificity('.btn\\:hover').items[0].spec, [0, 1, 0]);
    assert.equal(computeSelectorListSpecificity('> div'), null);
    assert.equal(computeSelectorListSpecificity('div > + p'), null);

    // Modelo de caja: content-box, border-box, padding > width y entradas inválidas.
    assert.equal(computeBoxModel(240, 20, 'content-box').outerWidth, 280);
    assert.equal(computeBoxModel(240, 20, 'border-box').outerWidth, 240);
    assert.equal(computeBoxModel(240, 20, 'border-box').contentWidth, 200);
    assert.equal(computeBoxModel(100, 60, 'border-box').outerWidth, 120);
    assert.equal(computeBoxModel(100, 60, 'border-box').contentWidth, 0);
    assert.equal(computeBoxModel(0, 10, 'border-box').valid, false);
    assert.equal(computeBoxModel(100, -5, 'border-box').valid, false);
});

// Verifica las correcciones funcionales de los ejercicios 02 (Fiesta) y 03 (Asistencia 10 %).
test('JavaScript Ejercicios 02 y 03: todas las ramas de acceso y límite real del 10 % en 30 días', () => {
    const { evaluarAsistencia } = require(path.join(root, 'JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/main.js'));
    assert.equal(evaluarAsistencia(30).reprobado, false);
    assert.equal(evaluarAsistencia(27).reprobado, false); // 3 faltas = 10 % exacto en 30 días.
    assert.equal(evaluarAsistencia(27).ausencias, 3);
    assert.equal(evaluarAsistencia(26).reprobado, true); // 4 faltas > 10 % reprueba.
    assert.match(evaluarAsistencia(26).estado, /REPROBADO/);
    assert.equal(evaluarAsistencia(12).reprobado, true);

    const { evaluarEntradaFiesta } = require(path.join(root, 'JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/main.js'));
    assert.equal(evaluarEntradaFiesta(17, 2.5, false).permitido, false);
    assert.equal(evaluarEntradaFiesta(20, 0.2, false).permitido, false);
    assert.equal(evaluarEntradaFiesta(20, 1.5, false).gratis, false);
    assert.equal(evaluarEntradaFiesta(20, 1.5, false).permitido, true);
    const primero = evaluarEntradaFiesta(20, 2.5, false);
    assert.equal(primero.permitido, true);
    assert.equal(primero.gratis, true);
    assert.equal(primero.nuevoFree, true);
    const segundo = evaluarEntradaFiesta(22, 3.0, primero.nuevoFree);
    assert.equal(segundo.permitido, true);
    assert.equal(segundo.gratis, false);
    assert.match(segundo.mensaje, /pase gratuito ya fue otorgado/i);
    assert.equal(evaluarEntradaFiesta(22, 8.0, true).permitido, false);
    assert.equal(evaluarEntradaFiesta(Number.NaN, 2.0, false).permitido, false);
});
