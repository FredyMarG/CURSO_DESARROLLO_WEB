/**
 * Propósito: impedir nuevas dependencias visuales independientes en las vistas registradas.
 * Depende de Git, Node.js nativo y el tokenizador compartido. El inventario histórico es deuda,
 * no una aprobación de estilos. El control visual y las pruebas de comportamiento siguen siendo obligatorios.
 */
'use strict';
const fs = require('node:fs'); // Lee las vistas en el checkout.
const path = require('node:path'); // Resuelve rutas locales de forma portable.
const vm = require('node:vm'); // Ejecuta únicamente el registro de datos versionado.
const { execFileSync } = require('node:child_process'); // Recupera la línea base sin usar shell.
const { Page, ROOT } = require('./check-links.cjs'); // Reutiliza el tokenizador que distingue ejemplos literales.
const BASE = '4c290e5c659ee9ce03fdccc65be0dfbd4e37cb6f'; // Fija la línea base aprobada para no aceptar deuda nueva.
const REGISTRY = 'RESOURCES COURSE/config/courses.js'; // Identifica el registro que consume la academia.
const SHEET = 'RESOURCES COURSE/css/academy.css'; // Única hoja estructural permitida.
const MOTOR = 'RESOURCES COURSE/js/academy.js'; // Motor de navegación y montaje compartido.
const PORTAL_MOTOR = 'RESOURCES COURSE/js/portal.js'; // Motor especializado de la portada general.
const DOCS_MOTOR = 'RESOURCES COURSE/js/documentation.js'; // Motor común de los cinco lectores.
const COURSES = {git:'GIT y GITHUB',html:'HTML',css:'CSS',js:'JAVASCRIPT',node:'NODE'}; // Rutas canónicas actuales.
const MIGRATED_JS_ROUTES = new Map([
    ['JAVASCRIPT/Avanzado/01. Modo Estricto/index.html', 'JAVASCRIPT/Fundamentos/01. Modo Estricto/index.html'],
    ['JAVASCRIPT/Intermedio/07. Switch/index.html', 'JAVASCRIPT/Fundamentos/07. Switch/index.html'],
    ['JAVASCRIPT/Avanzado/02. Operador Ternario/index.html', 'JAVASCRIPT/Fundamentos/02. Operador Ternario/index.html'],
    ['JAVASCRIPT/Avanzado/03. Funciones Flecha/index.html', 'JAVASCRIPT/Fundamentos/03. Funciones Flecha/index.html'],
    ['JAVASCRIPT/Intermedio/20. Pestañas DevTools/index.html', 'JAVASCRIPT/Fundamentos/20. Pestañas DevTools/index.html'],
    ['JAVASCRIPT/Avanzado/04. Prototipos/index.html', 'JAVASCRIPT/Intermedio/04. Prototipos/index.html'],
    ['JAVASCRIPT/Avanzado/06. Objeto Date/index.html', 'JAVASCRIPT/Intermedio/06. Objeto Date/index.html'],
    ['JAVASCRIPT/Avanzado/07. Objeto Screen/index.html', 'JAVASCRIPT/Intermedio/07. Objeto Screen/index.html'],
    ['JAVASCRIPT/Avanzado/08. Navigator/index.html', 'JAVASCRIPT/Intermedio/08. Navigator/index.html']
]);
const RENAMED_JS_EXERCISES = new Map([
    ['GIT y GITHUB/Ejercicios/Fundamentos/20-seleccion-de-fragmentos/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04a-seleccion-de-fragmentos/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/23-interpretacion-de-estados/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04b-interpretacion-de-estados/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/24-commits-atomicos/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04c-commits-atomicos/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/25-inspeccion-de-instantaneas/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04d-inspeccion-de-instantaneas/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/26-repositorio-desordenado/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04e-repositorio-desordenado/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/27-auditoria-de-rastreo/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/04f-auditoria-de-rastreo/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/28-configuracion-de-remotos/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/05a-configuracion-de-remotos/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/29-clonacion-y-seguimiento/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/05b-clonacion-y-seguimiento/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/30-inspector-de-sincronizacion/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/05c-inspector-de-sincronizacion/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/31-diagnostico-de-push-rechazado/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/05d-diagnostico-de-push-rechazado/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/32-autenticacion-y-publicacion-segura/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/05e-autenticacion-y-publicacion-segura/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/33-administracion-de-ramas/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06a-administracion-de-ramas/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/34-inspector-de-head/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06b-inspector-de-head/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/35-prediccion-de-grafos/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06c-prediccion-de-grafos/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/36-integracion-fast-forward/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06d-integracion-fast-forward/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/37-integracion-divergente/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06e-integracion-divergente/index.html'],
    ['GIT y GITHUB/Ejercicios/Fundamentos/38-eliminacion-segura-de-ramas/index.html', 'GIT y GITHUB/Ejercicios/Fundamentos/06f-eliminacion-segura-de-ramas/index.html'],
    ['GIT y GITHUB/Ejercicios/Intermedio/21-revision-de-pull-request/index.html', 'GIT y GITHUB/Ejercicios/Intermedio/14-revision-de-pull-request/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/15-investigacion-con-blame-y-grep/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/16-cherry-pick-y-git-bisect/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/16-proteccion-de-secretos/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/17-proteccion-de-secretos/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/18-diagnostico-de-github-actions/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/18-objetos-internos-de-git/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/19-objetos-internos-de-git/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/20-diagnostico-de-staging-remoto-y-worktree/index.html'],
    ['GIT y GITHUB/Ejercicios/Avanzado/22-investigacion-de-regresiones-no-clasificables/index.html', 'GIT y GITHUB/Ejercicios/Avanzado/21-investigacion-de-regresiones-no-clasificables/index.html'],
    ['CSS/Ejercicios/Fundamentos/04-colores-y-unidades/index.html', 'CSS/Ejercicios/Fundamentos/03a-colores-y-unidades/index.html'],
    ['CSS/Ejercicios/Fundamentos/04. Box Model y Especificidad CSS/index.html', 'CSS/Ejercicios/Fundamentos/04-box-model-y-especificidad/index.html'],
    ['CSS/Ejercicios/Fundamentos/06-tipografia/index.html', 'CSS/Ejercicios/Fundamentos/04a-tipografia/index.html'],
    ['CSS/Ejercicios/Fundamentos/07-fondos-bordes-y-sombras/index.html', 'CSS/Ejercicios/Fundamentos/04b-fondos-bordes-y-sombras/index.html'],
    ['CSS/Ejercicios/Intermedio/05. Position y Z-Index/index.html', 'CSS/Ejercicios/Intermedio/05-position-y-z-index/index.html'],
    ['CSS/Ejercicios/Intermedio/01. Reto Flexbox y Grid/index.html', 'CSS/Ejercicios/Intermedio/06-reto-flexbox-y-grid/index.html'],
    ['CSS/Ejercicios/Intermedio/08. Responsive Media y Clamp/index.html', 'CSS/Ejercicios/Intermedio/07-responsive-media-y-clamp/index.html'],
    ['CSS/Ejercicios/Avanzado/06. Variables CSS y Modo Oscuro/index.html', 'CSS/Ejercicios/Avanzado/08-variables-css-y-modo-oscuro/index.html'],
    ['CSS/Ejercicios/Avanzado/07. Transiciones y Keyframes/index.html', 'CSS/Ejercicios/Avanzado/09-transiciones-y-keyframes/index.html'],
    ['CSS/Ejercicios/Avanzado/09. Container Queries y Selector Has/index.html', 'CSS/Ejercicios/Avanzado/10-container-queries-y-has/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/1 Helados y Precios/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/2 Fiesta y Entrada/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/3 Asistencia/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/4 Calculadora Básica/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/04 Calculadora Básica/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/5 Celular Nuevo/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/05 Celular Nuevo/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/6 Apps Celular Nuevo/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/06 Apps Celular Nuevo/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/7 Calculadora Avanzada/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/07 Calculadora Avanzada/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/8 Materias y Profesores/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/08 Materias y Profesores/index.html'],
    ['JAVASCRIPT/Ejercicios/Fundamentos/9 Inscripción de Materias/index.html', 'JAVASCRIPT/Ejercicios/Fundamentos/09 Inscripción de Materias/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/1 Comprar Computador/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/01 Comprar Computador/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/2 Mostrar Datos Web/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/02 Mostrar Datos Web/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/3 Materia Pendiente/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/03 Materia Pendiente/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/4 Recuperacion de Materia por Docente/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/04 Recuperacion de Materia por Docente/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/5 Promedio de Notas Corrección/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/6 Metodos de Arrays e Inmutabilidad/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/06 Metodos de Arrays e Inmutabilidad/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/6 Notas de Cofla/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/7 Compañeros de Cofla Htdocs/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/08 Compañeros de Cofla Htdocs/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/7 Delegacion de Eventos y Closest/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/09 Delegacion de Eventos y Closest/index.html'],
    ['JAVASCRIPT/Ejercicios/Intermedio/8 Fetch y Estados de UI/index.html', 'JAVASCRIPT/Ejercicios/Intermedio/10 Fetch y Estados de UI/index.html'],
    ['JAVASCRIPT/Laboratorios/Intermedio/04-eventos-y-formularios/index.html', 'JAVASCRIPT/Laboratorios/Intermedio/05-eventos-y-formularios/index.html'],
    ['JAVASCRIPT/Laboratorios/Intermedio/05-promesas-json-fetch/index.html', 'JAVASCRIPT/Laboratorios/Intermedio/06-promesas-json-fetch/index.html'],
    ['JAVASCRIPT/Laboratorios/Avanzado/06-persistencia-local/index.html', 'JAVASCRIPT/Laboratorios/Avanzado/09-persistencia-local/index.html']
]);
const MIGRATED_JS_REVERSE = new Map([
    ...[...MIGRATED_JS_ROUTES.entries()].map(([oldPath, newPath]) => [newPath, oldPath]),
    ...[...RENAMED_JS_EXERCISES.entries()].map(([oldPath, newPath]) => [newPath, oldPath])
]);
const git = args => execFileSync('git',args,{cwd:ROOT,encoding:'utf8',maxBuffer:32*1024*1024}); // Respeta rutas con espacios.
const normalize = value => value.replace(/\r\n/g,'\n').trim(); // Evita diferencias falsas por CRLF.
function resolveRef(file, raw) {
    if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(raw)) return raw; // Conserva externas como referencias independientes.
    try {
        const value = decodeURIComponent(raw.split(/[?#]/,1)[0]); // Elimina fragmentos de navegación.
        return value.startsWith('/') ? path.posix.normalize(value.slice(1)) : path.posix.normalize(path.posix.join(path.posix.dirname(file),value));
    } catch { return raw; } // La comprobación de enlaces informa URLs inválidas.
}
class TemplatePage extends Page {
    handleStartTag(tag, attrs, line) {
        // El constructor de Page llama a estos métodos durante su análisis; inicializa de forma perezosa.
        this.styles ??= []; this.motors ??= []; this.inline ??= [];
        if (!this.literal.length) {
            if (tag === 'link' && (attrs.rel || '').toLowerCase().split(/\s+/).includes('stylesheet') && attrs.href) this.styles.push(attrs.href); // Cuenta hojas reales.
            if (tag === 'script' && attrs.src) this.motors.push(attrs.src); // Cuenta los motores cargados.
            if (attrs.style && !['pre','code','textarea'].includes(tag)) this.inline.push('attribute:'+normalize(attrs.style)); // Registra estilo real, no ejemplo literal.
            if (tag === 'style') this.currentStyle = ''; // Comienza un bloque CSS real.
        }
        super.handleStartTag(tag,attrs,line); // Preserva la lógica de análisis existente.
    }
    handleData(data,line) {
        if (this.block === 'style' && typeof this.currentStyle === 'string') this.currentStyle += data; // Acumula CSS, no código mostrado al alumno.
        super.handleData(data,line);
    }
    handleEndTag(tag) {
        if (tag === 'style' && typeof this.currentStyle === 'string') {
            this.inline.push('block:'+normalize(this.currentStyle)); // Compara el contenido, no solo el número de bloques.
            this.currentStyle = undefined;
        }
        super.handleEndTag(tag);
    }
}
function expectedMotor(file) {
    if (file === 'index.html') return PORTAL_MOTOR; // El portal no monta actividades individuales.
    if (Object.values(COURSES).some(folder => file === folder + '/Documentacion/index.html')) return DOCS_MOTOR; // Los lectores usan un único motor compartido.
    return MOTOR; // Las demás vistas conservan academy.js.
}
function signature(file,content) {
    const page = new TemplatePage(content); // Analiza solo marcado real.
    const styles = (page.styles || []).map(href=>resolveRef(file,href)); // Resuelve dependencias físicas.
    const scripts = (page.motors || []).map(src=>resolveRef(file,src)); // Resuelve el controlador compartido.
    return {sheet:styles.filter(x=>x===SHEET).length,motor:scripts.filter(x=>x===expectedMotor(file)).length,other:styles.filter(x=>x!==SHEET),inline:page.inline||[]}; // Firma del contrato.
}
function excess(current, previous) {
    const remaining = previous.slice(); // Permite retirar deuda sin introducir declaraciones adicionales.
    return current.filter(item=>{const i=remaining.indexOf(item);if(i<0)return true;remaining.splice(i,1);return false;}); // Compara multiconjuntos.
}
function routes(source) {
    const context = vm.createContext({window:{}}); // El registro funciona sin navegador.
    vm.runInContext(source,context,{timeout:5000}); // Evita ejecución indefinida de datos.
    const registry = context.window.ACADEMY_PORTAL_REGISTRY; // Recupera catálogo y secuencias.
    const result = new Set(['index.html']); // Incluye el portal principal.
    for (const item of registry.resources) if (COURSES[item.courseId] && /\.html(?:[?#]|$)/i.test(item.href)) result.add(item.href.split(/[?#]/,1)[0]); // Incluye recursos publicados.
    for (const [id,folder] of Object.entries(COURSES)) {
        for (const view of ['index.html','Documentacion/index.html','Ejercicios/index.html','Evaluaciones/index.html','Laboratorios/index.html','Proyectos/index.html']) result.add(folder+'/'+view); // Incluye centros aunque no tengan ficha.
        for (const section of Object.values(registry.activitySequences[id]||{})) {
            if (section.indexRoute) result.add(folder+'/'+section.indexRoute); // Conserva índices declarados.
            for (const item of section.items||[]) if (item.route) result.add(folder+'/'+item.route); // Incluye evaluaciones y actividades secuenciales.
        }
    }
    return result; // El catálogo no se reemplaza por una lista manual de ejemplos.
}
function violations(current, previous) {
    const errors = []; // Registra solo regresiones respecto a la línea base.
    if (current.sheet > 1 || (previous ? previous.sheet===1 && current.sheet!==1 : current.sheet!==1)) errors.push('academy.css debe cargarse una sola vez');
    if (current.motor > 1 || (previous ? previous.motor===1 && current.motor!==1 : current.motor!==1)) errors.push('el controlador compartido correspondiente debe cargarse una sola vez');
    if (excess(current.other,previous?.other||[]).length) errors.push('nueva dependencia de estilos independiente');
    if (excess(current.inline,previous?.inline||[]).length) errors.push('nuevo estilo inline o bloque style; aislar demostración o migrar a la plantilla');
    return errors; // Los estilos históricos aún requieren migración.
}
function run() {
    const currentRoutes = routes(fs.readFileSync(path.join(ROOT,REGISTRY),'utf8')); // Recupera la cobertura actual.
    const baseRoutes = routes(git(['show',BASE+':'+REGISTRY])); // Conserva la cobertura original.
    const baseFiles = new Set(git(['ls-tree','-r','--name-only','-z',BASE]).split('\0').filter(Boolean)); // No intenta abrir archivos inexistentes.
    const tracked = new Set(git(['ls-files','-z']).split('\0').filter(Boolean)); // Contrasta con el árbol versionado.
    const errors = []; const debt = []; // Separa regresiones de deuda heredada.
    for (const file of currentRoutes) {
        if (!tracked.has(file)) { errors.push(file+': ruta registrada no versionada'); continue; } // No acepta recursos fantasma.
        const current = signature(file,fs.readFileSync(path.join(ROOT,file),'utf8')); // Lee la página actual.
        const baselineFile = MIGRATED_JS_REVERSE.get(file) || file.replace(/^NODE\/Principiante\//, 'NODE/Fundamentos/'); // Conserva la deuda histórica del mismo módulo Node.
        const previous = baseFiles.has(baselineFile) ? signature(baselineFile,git(['show',BASE+':'+baselineFile])) : null; // Recupera solo deuda existente.
        for (const problem of violations(current,previous)) errors.push(file+': '+problem);
        if (expectedMotor(file) !== MOTOR && current.motor !== 1) errors.push(file+': falta o se duplica el motor especializado compartido'); // No permite ocultar deuda mediante una excepción.
        // CSS ya migró sus vistas registradas: no puede recuperar deuda visual histórica.
        if (file.startsWith('CSS/') && (current.sheet!==1 || current.other.length || current.inline.length)) {
            errors.push(file+': CSS exige una sola hoja global y cero estilos estáticos independientes');
        }
        // Los 16 proyectos JS migrados no pueden recuperar hojas locales ni remotas.
        if (/^JAVASCRIPT\/Proyectos\/[^/]+\/index\.html$/.test(file) && (current.sheet!==1 || current.other.length)) {
            errors.push(file+': proyecto JavaScript exige academy.css como única hoja');
        } // Bloquea regresiones.
        // Las actividades JS avanzadas migradas y el proyecto Node comparten una sola hoja y motor.
        if ((/^JAVASCRIPT\/Ejercicios\/Avanzado\//.test(file) || file === 'NODE/Proyectos/Tareas/public/index.html') && (current.sheet!==1 || current.other.length || current.inline.length || current.motor!==1)) errors.push(file+': ejercicio avanzado o backend requiere infraestructura común sin estilos estáticos independientes');
        if (current.other.length || current.inline.length || current.sheet!==1 || current.motor!==1) debt.push({file,other:current.other,inline:current.inline.length,sheet:current.sheet,motor:current.motor}); // No declara la deuda cerrada.
    }
    for (const file of baseRoutes) {
        const renamedTarget = RENAMED_JS_EXERCISES.get(file);
        if (renamedTarget) {
            if (!currentRoutes.has(renamedTarget)) errors.push(file+': falta ruta renombrada en el registro');
            continue;
        }
        const migratedTarget = MIGRATED_JS_ROUTES.get(file) || (file.startsWith('NODE/Fundamentos/') ? file.replace('NODE/Fundamentos/', 'NODE/Principiante/') : null);
        if (migratedTarget) {
            if (!currentRoutes.has(migratedTarget) || (!tracked.has(file) && require('./node-legacy-routes.cjs').destination(file) !== migratedTarget)) {
                errors.push(file+': falta ruta migrada o enlace de compatibilidad');
            }
            continue;
        }
        if (!currentRoutes.has(file)) errors.push(file+': ruta retirada del registro; revisar migración y compatibilidad'); // No oculta problemas retirando cobertura.
    }
    const report={baseline:BASE,routes:currentRoutes.size,errors,debt}; // Informe auditable.
    if(process.argv[2]) fs.writeFileSync(process.argv[2],JSON.stringify(report,null,2)+'\n'); // Artefacto CI.
    console.log('Contrato: '+currentRoutes.size+' rutas, '+errors.length+' regresiones, '+debt.length+' rutas con deuda.');
    for (const error of errors) console.error(error); // Evidencia por ruta.
    process.exitCode=errors.length?1:0; // Impide incorporar regresiones.
}
if(require.main===module) run(); // Solo ejecuta el inventario cuando se invoca como herramienta.
module.exports={signature,violations,excess,routes}; // Permite probar las reglas de detección en aislamiento.
