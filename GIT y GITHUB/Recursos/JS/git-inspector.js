/* Subconjunto de gitignore y Conventional Commits usado por el inspector. */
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
        // Avanza por índice porque la posición permite calcular el siguiente elemento.
        for (let index = 0; index < pattern.length; index += 1) {
            // Calcula char a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            const char = pattern[index];
            // Un asterisco se queda dentro de un segmento. Un doble asterisco puede cruzar directorios.
            if (char === '*') {
                // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
                if (pattern[index + 1] === '*') {
                    index += 1;
                    // Una barra después de ** forma parte del grupo opcional para admitir cero niveles.
                    if (pattern[index + 1] === '/') { expression += '(?:.*/)?'; index += 1; }
                    else expression += '.*';
                } else expression += '[^/]*';
            } else if (char === '?') expression += '[^/]';
            else if (char === '\\' && index + 1 < pattern.length) {
                expression += pattern[++index].replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
            } else expression += char.replace(/[.*+?^\${}()|[\]\\]/g, '\\$&');
        }
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return new RegExp('^' + expression + '$');
    }

    /**
     * Convierte líneas escritas por el estudiante en reglas reutilizables con su posición original.
     * @param {string} text Contenido de un archivo de exclusiones.
     * @param {string} scope Directorio relativo que contiene ese archivo, o vacío para la raíz.
     * @returns {object[]} Reglas ordenadas por aparición.
     */
    function compile(text, scope = '') {
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return text.split(/\r?\n/).flatMap((line, index) => {
            // Los espacios escapados son parte del nombre y los demás espacios finales se descartan.
            const rule = line.replace(/(?<!\\) +$/, '');
            // Comprueba este requisito antes de seguir para conservar un estado válido de reglas de exclusión y mensajes de commit.
            if (!rule || rule.startsWith('#') || rule === '!' || rule === '/') return [];
            // Calcula negate a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            const negate = rule.startsWith('!');
            // Calcula pattern a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            let pattern = negate ? rule.slice(1) : rule;
            // Calcula directory a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            const directory = pattern.endsWith('/');
            // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
            if (directory) pattern = pattern.slice(0, -1);
            // Una barra inicial o intermedia compara contra la ruta completa dentro del alcance.
            const anchored = pattern.startsWith('/') || pattern.includes('/');
            // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
            if (pattern.startsWith('/')) pattern = pattern.slice(1);
            // Comprueba este requisito antes de seguir para conservar un estado válido de reglas de exclusión y mensajes de commit.
            if (!pattern) return [];
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Calcula parts a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
        const parts = file.split('/');
        // Establece el valor inicial de decision antes de procesar las decisiones de reglas de exclusión y mensajes de commit.
        let decision = null;
        // Git decide primero si entra en cada directorio. Si lo excluye, sus reglas hijas no se visitan.
        for (let length = 1; length <= parts.length; length += 1) {
            // Calcula name a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            const name = parts.slice(0, length).join('/');
            // Calcula isDirectory a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
            const isDirectory = length < parts.length;
            // Procesa cada elemento de la colección en orden para mantener las asociaciones del escenario.
            for (const rule of rules) {
                // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
                if (rule.directory && !isDirectory) continue;
                // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
                if (rule.scope && !name.startsWith(rule.scope + '/')) continue;
                // Calcula local a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
                const local = rule.scope ? name.slice(rule.scope.length + 1) : name;
                // La coincidencia posterior reemplaza la anterior al evaluar la misma ruta.
                if (rule.matches.test(rule.anchored ? local : parts[length - 1])) decision = rule;
            }
            // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
            if (isDirectory && decision && !decision.negate) break;
            // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
            if (isDirectory) decision = null;
        }
        // El patrón ayuda a explicar el diagnóstico incluso cuando el índice conserva la ruta.
        const matched = !!decision && !decision.negate;
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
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
        // Calcula validType a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
        const validType = /^(feat|fix|docs|chore|refactor|test|ci|build|perf|style|revert)$/.test(type);
        // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
        if (!validType || (scope && !/^[A-Za-z0-9-]+$/.test(scope)) || !description.trim() || /[\r\n]/.test(description)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { ok: false, message: 'Indica un tipo permitido, un scope alfanumérico opcional y una descripción de una línea.' };
        }
        // Los paréntesis solo aparecen si declaraste ámbito. Una incompatibilidad prima sobre el tipo.
        const message = type + (scope ? '(' + scope + ')' : '') + (breaking ? '!' : '') + ': ' + description.trim();
        // Calcula bump a partir del estado disponible para reutilizar el resultado de reglas de exclusión y mensajes de commit.
        const bump = breaking ? 'MAJOR' : type === 'feat' ? 'MINOR' : type === 'fix' ? 'PATCH' : 'Sin incremento automático';
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return { ok: true, message, bump };
    }

    // Agrupa valores de api que se consultan juntos durante el recorrido.
    const api = { compile, inspect, generateCommit };
    // Resuelve la decisión por separado porque el efecto depende del estado actual de reglas de exclusión y mensajes de commit.
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.CursoGitInspector = api;
})(globalThis);
