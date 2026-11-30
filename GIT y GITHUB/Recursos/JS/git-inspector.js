/*
 * Propósito: explicar por qué se ignora una ruta y construir mensajes Conventional Commits para prácticas locales.
 * Responsabilidades: compilar el subconjunto de patrones documentado, aplicar precedencia y devolver regla y número de línea.
 * Dependencias: texto del inspector y estado de rastreo declarado. Node importa las funciones para contrastarlas con Git real.
 */
(function (root) {
    // El modo estricto ayuda a detectar asignaciones accidentales al ámbito global.
    'use strict';

    /**
     * Traduce el subconjunto de comodines documentado por el inspector a una expresión regular.
     * @param {string} pattern Patrón relativo sin barra inicial ni final.
     * @returns {RegExp} Comparación de la ruta completa dentro del alcance de la regla.
     */
    function glob(pattern) {
        // Acumula la expresión a medida que distingue comodines, separadores y caracteres literales.
        let expression = '';
        // Usa un índice para poder consumir de una vez un escape, un doble asterisco o la barra que sigue a este.
        for (let index = 0; index < pattern.length; index += 1) {
            // Lee el carácter actual y conserva su posición para inspeccionar el siguiente cuando el patrón lo requiera.
            const char = pattern[index];
            // Un asterisco se queda dentro de un segmento. Un doble asterisco puede cruzar directorios.
            if (char === '*') {
                // Dos asteriscos seguidos admiten separadores, a diferencia del comodín de un solo segmento.
                if (pattern[index + 1] === '*') {
                    // Consume el segundo asterisco para no interpretarlo de nuevo en la siguiente iteración.
                    index += 1;
                    // Una barra después de ** forma parte del grupo opcional para admitir cero niveles.
                    if (pattern[index + 1] === '/') { expression += '(?:.*/)?'; index += 1; }
                    // Sin barra posterior, el doble asterisco admite cualquier secuencia, incluso separadores.
                    else expression += '.*';
                // Un solo asterisco admite cero o más caracteres que no sean una barra.
                } else expression += '[^/]*';
            // La interrogación exige exactamente un carácter dentro del segmento.
            } else if (char === '?') expression += '[^/]';
            else if (char === '\\' && index + 1 < pattern.length) {
                // Consume el carácter escapado y protege sus metacaracteres para compararlo literalmente.
                expression += pattern[++index].replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
            // Un carácter ordinario se añade como literal, no como operador de RegExp.
            } else expression += char.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
        }
        // Los anclajes exigen que coincida toda la parte de la ruta evaluada, incluso con patrones de nombre simple.
        return new RegExp('^' + expression + '$');
    }

    /**
     * Convierte líneas escritas por el estudiante en reglas reutilizables con su posición original.
     * @param {string} text Contenido de un archivo de exclusiones.
     * @param {string} scope Directorio relativo que contiene ese archivo, o vacío para la raíz.
     * @returns {object[]} Reglas ordenadas por aparición.
     */
    function compile(text, scope = '') {
        // flatMap concatena los arreglos devueltos por cada línea: [] descarta comentarios y [regla] conserva una entrada con su número original.
        return text.split(/\r?\n/).flatMap((line, index) => {
            // El lookbehind negativo (?<!\\) exige que el primer espacio de la coincidencia no esté precedido de una barra invertida; $ limita el recorte al final.
            const rule = line.replace(/(?<!\\) +$/, '');
            // Una línea vacía, un comentario o un operador sin patrón no seleccionan ningún archivo.
            if (!rule || rule.startsWith('#') || rule === '!' || rule === '/') return [];
            // El signo inicial invierte la coincidencia y puede volver a incluir una ruta visible desde su carpeta padre.
            const negate = rule.startsWith('!');
            // Quita la negación antes de traducir la expresión que se compara con la ruta.
            let pattern = negate ? rule.slice(1) : rule;
            // Una barra final limita la regla a directorios, aunque exista un archivo con el mismo nombre.
            const directory = pattern.endsWith('/');
            // Guarda la información de directorio aparte. El patrón se compara con rutas sin barra final.
            if (directory) pattern = pattern.slice(0, -1);
            // Una barra inicial o intermedia compara contra la ruta completa dentro del alcance.
            const anchored = pattern.startsWith('/') || pattern.includes('/');
            // Conserva el anclaje semántico sin incluir la barra de raíz en el texto del patrón.
            if (pattern.startsWith('/')) pattern = pattern.slice(1);
            // Descarta un patrón vacío después de normalizar sus delimitadores.
            if (!pattern) return [];
            // Conserva la expresión compilada y los datos que permiten explicar la decisión en la interfaz.
            return [{ rule, index: index + 1, scope, negate, directory, anchored, matches: glob(pattern) }];
        });
    }

    /**
     * Calcula qué regla alcanzó la ruta y si Git dejaría fuera un archivo nuevo.
     * @param {string} file Ruta relativa normalizada, separada por barras.
     * @param {object[]} rules Reglas en orden de precedencia, de raíz a hojas.
     * @param {boolean} tracked Indica si la ruta ya está en el índice.
     * @returns {{tracked: boolean, ignored: boolean, rule?: string, line?: number, scope?: string}} Diagnóstico explicable.
     */
    function inspect(file, rules, tracked = false) {
        // Divide en segmentos para evaluar primero los directorios que Git tendría que atravesar.
        const parts = file.split('/');
        // Mientras ninguna regla coincida, la ruta se considera visible para el índice.
        let decision = null;
        // Git decide primero si entra en cada directorio. Si lo excluye, sus reglas hijas no se visitan.
        for (let length = 1; length <= parts.length; length += 1) {
            // Reconstruye cada ruta padre desde la raíz sin saltarse niveles intermedios.
            const name = parts.slice(0, length).join('/');
            // Todos los niveles salvo el último representan directorios en esta consulta de archivo.
            const isDirectory = length < parts.length;
            // Evalúa en precedencia creciente, porque la última coincidencia aplicable gana.
            for (const rule of rules) {
                // Una regla marcada solo para directorios queda fuera al evaluar el archivo final.
                if (rule.directory && !isDirectory) continue;
                // Una regla de un .gitignore hijo solo alcanza las rutas contenidas en ese directorio.
                if (rule.scope && !name.startsWith(rule.scope + '/')) continue;
                // Quita el directorio de alcance para comparar como si el archivo de exclusiones fuese la raíz.
                const local = rule.scope ? name.slice(rule.scope.length + 1) : name;
                // La coincidencia posterior reemplaza la anterior al evaluar la misma ruta.
                if (rule.matches.test(rule.anchored ? local : parts[length - 1])) decision = rule;
            }
            // Al excluir un directorio, Git deja de recorrer su contenido y las excepciones interiores no se visitan.
            if (isDirectory && decision && !decision.negate) break;
            // Si el directorio sigue visible, vuelve a evaluar las reglas para el siguiente nivel de la ruta.
            if (isDirectory) decision = null;
        }
        // La doble negación convierte decision en booleano; la regla coincide como exclusión únicamente si existe y no es negativa.
        const matched = !!decision && !decision.negate;
        // Una ruta rastreada conserva su entrada aunque su nombre coincida con la regla informada.
        return { tracked, ignored: matched && !tracked, rule: decision?.rule, line: decision?.index, scope: decision?.scope };
    }

    /**
     * Construye una cabecera Conventional Commits y sugiere el efecto SemVer.
     * @param {string} type Tipo que describe el propósito del cambio.
     * @param {string} scope Área opcional afectada.
     * @param {string} description Resumen humano de una línea.
     * @param {boolean} breaking Cambio incompatible documentado.
     * @returns {{ok: boolean, message: string, bump?: string}} Resultado para el panel del inspector.
     */
    function generateCommit(type, scope, description, breaking) {
        // Comprueba el tipo completo contra la lista permitida para evitar aceptar prefijos por coincidencia parcial.
        const validType = /^(feat|fix|docs|chore|refactor|test|ci|build|perf|style|revert)$/.test(type);
        // Rechaza tipos desconocidos, ámbitos inválidos y descripciones vacías o multilínea antes de construir la cabecera.
        if (!validType || (scope && !/^[A-Za-z0-9-]+$/.test(scope)) || !description.trim() || /[\r\n]/.test(description)) {
            // Devuelve un diagnóstico que permite corregir los campos sin emitir una cabecera inválida.
            return { ok: false, message: 'Indica un tipo permitido, un scope alfanumérico opcional y una descripción de una línea.' };
        }
        // Los paréntesis solo aparecen si declaraste ámbito. Una incompatibilidad prima sobre el tipo.
        const message = type + (scope ? '(' + scope + ')' : '') + (breaking ? '!' : '') + ': ' + description.trim();
        // Los ternarios encadenados comprueban primero breaking, después feat y fix. Devuelven una sugerencia, no cambian la versión real.
        const bump = breaking ? 'MAJOR' : type === 'feat' ? 'MINOR' : type === 'fix' ? 'PATCH' : 'Sin incremento automático';
        // Devuelve la cabecera válida junto con el incremento sugerido, sin modificar ningún repositorio.
        return { ok: true, message, bump };
    }

    // Expone las tres operaciones puras para compartirlas entre la interfaz y las pruebas.
    const api = { compile, inspect, generateCommit };
    // En Node usa CommonJS; en el navegador registra el mismo inspector en el ámbito global.
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.CursoGitInspector = api;
})(globalThis);
