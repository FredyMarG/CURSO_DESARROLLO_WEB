/**
 * Propósito: Motor de evaluación y renderizado interactivo para las fichas de ejercicios y evaluaciones por nivel.
 * Responsabilidades: Definir los casos de lectura/diagnóstico (`cases`), combinarlos con el banco
 * de evaluaciones (`../Datos/evaluaciones.js` / `CursoGitAssessments`), evaluar respuestas (`evaluate`)
 * y construir formularios accesibles con pistas, solución explicada, variante y guardado en `localStorage`.
 * Dependencias: `../Datos/evaluaciones.js` (en Node) o `window.CursoGitAssessments` (en navegador),
 * DOM (`[data-git-exercise]`) y `localStorage`.
 */
(function (root) {
    // Activa el modo estricto para evitar fugas al ámbito global.
    'use strict';
    // Diccionario de casos independientes indexados por el identificador numérico de la ficha (`7`, `8`, `9`, etc.).
    const cases = {
  "7": {
    "hint": "En repositorios con varios valores, consulta alcance y origen antes de cambiarlo.",
    "fields": [
      [
        "Valor efectivo en repo-a",
        "select",
        "Equipo A",
        "Ana",
        "No hay valor"
      ],
      [
        "Alcance del valor efectivo",
        "select",
        "local",
        "global",
        "system"
      ],
      [
        "Comando para comprobar origen",
        "text",
        "git config --show-origin --get user.name",
        "git config --get --show-origin user.name",
        // Mostrar el ámbito añade una columna y conserva la consulta del origen y del valor.
        "git config --show-scope --show-origin --get user.name",
        "git config --show-origin --show-scope --get user.name",
        "git config --show-origin --show-scope user.name"
      ]
    ],
    "solution": "La configuración local prevalece sobre la global para este valor. --show-origin identifica el archivo.",
    "variant": "Vuelve a predecir el origen en un repositorio sin configuración local."
  },
  "8": {
    "hint": "Prepara la validación sin incluir los documentos. Usa la terminal como modelo del índice.",
    "fields": [
      [
        "Archivos que deben quedar preparados",
        "checks",
        ["app.js"],
        "docs.md"
      ],
      [
        "Estado corto de docs.md",
        "select",
        " M",
        "M ",
        "MM",
        "??"
      ],
      [
        "Comando para comprobar lo preparado",
        "text",
        "git diff --cached",
        "git diff --staged"
      ]
    ],
    "solution": "Solo app.js pertenece al snapshot. La modificación de docs.md permanece en disco.",
    "variant": "Si solo la mitad de app.js pertenece a la tarea, practica git add -p en una carpeta independiente."
  },
  "9": {
    "hint": "Una regla no cambia una entrada que ya está en el índice.",
    "fields": [
      [
        "Archivos que Git debe omitir al preparar archivos nuevos",
        "checks",
        ["new.log"],
        "old.log",
        "README.md"
      ],
      [
        "Estado de old.log",
        "select",
        "Rastreado",
        "Ignorado y sin rastrear",
        "Eliminado en HEAD"
      ],
      [
        "Comando de diagnóstico para old.log",
        "text",
        "git ls-files -- old.log",
        "git ls-files old.log"
      ]
    ],
    "solution": "new.log está sin rastrear y coincide. old.log sigue rastreado. README.md queda disponible para preparar.",
    "variant": "Agrega !new.log y revisa el efecto de la última regla en la guía."
  },
  "12": {
    "hint": "La primera columna describe la referencia de la izquierda.",
    "fields": [
      [
        "Commits exclusivos de tu rama",
        "number",
        "2"
      ],
      [
        "Commits exclusivos de origin/main",
        "number",
        "1"
      ],
      [
        "Integración que conserva ambos linajes",
        "select",
        "Merge desde origin/main",
        "Fast-forward directo",
        "Sobrescribir el remoto"
      ]
    ],
    "solution": "El grafo diverge. Si la política pide historia lineal, coordina antes un rebase de commits privados.",
    "variant": "Interpreta 0 y 3 y decide si ff-only es posible."
  },
  "13": {
    "hint": "Separa primero la observación del remoto de la integración.",
    "fields": [
      [
        "Actualiza solo origin/main",
        "select",
        "fetch",
        "push",
        "pull"
      ],
      [
        "Integra después sin commit de mezcla",
        "select",
        "merge --ff-only origin/main",
        "push origin main",
        "fetch"
      ],
      [
        "Operación para publicar un commit local posterior",
        "select",
        "push",
        "fetch",
        "status"
      ]
    ],
    "solution": "Fetch actualiza la referencia de seguimiento, merge adelanta main y push actualiza la referencia remota.",
    "variant": "Describe qué pasaría con pull --ff-only si hubieras confirmado otro cambio local."
  },
  "14": {
    "hint": "Verifica después el número de padres con git show -s --format=%P HEAD.",
    "fields": [
      [
        "Punta tras --ff-only",
        "select",
        "C",
        "A",
        "Un merge de dos padres"
      ],
      [
        "Padres del commit tras --no-ff",
        "number",
        "2"
      ],
      [
        "Padres del commit posterior a --squash",
        "number",
        "1"
      ]
    ],
    "solution": "FF mueve una referencia. El merge de dos padres registra ambas puntas y squash deja un commit ordinario.",
    "variant": "Repite la predicción si la rama de destino avanzó hacia un commit D."
  },
  "18": {
    "hint": "Identifica el aporte de una revisión sin atribuir todavía el defecto.",
    "fields": [
      [
        "Búsqueda con número de línea",
        "text",
        "git grep -n TIMEOUT",
        "git grep -n -- TIMEOUT"
      ],
      [
        "Inspección de líneas 10 a 12",
        "text",
        "git blame -L 10,12 -- app.js",
        "git blame -L 10,12 app.js"
      ],
      [
        "Qué demuestra blame",
        "select",
        "Último cambio registrado de la línea",
        "Quién introdujo el defecto",
        "Qué archivo nunca cambió"
      ]
    ],
    "solution": "grep localiza usos en el snapshot. blame muestra origen registrado; lee el parche y reproduce el fallo.",
    "variant": "Compara después git log -S TIMEOUT y git log -G TIMEOUT."
  },
  "19": {
    "hint": "Cada diff compara dos snapshots distintos.",
    "fields": [
      [
        "Comparación disco frente al índice",
        "select",
        "git diff",
        "git diff --cached",
        "git log"
      ],
      [
        "Comparación índice frente a HEAD",
        "select",
        "git diff --cached",
        "git diff",
        "git blame"
      ],
      [
        "Comparación al proponer un PR sobre origin/main",
        "select",
        "git diff origin/main...HEAD",
        "git diff --cached",
        "git show-ref"
      ]
    ],
    "solution": "En este contexto ... usa el ancestro común de las referencias como base para ver la propuesta.",
    "variant": "Predice por qué git diff origin/main HEAD puede dar un resultado distinto."
  },
  "20": {
    "hint": "Se evalúa el impacto observable, no solo el prefijo escrito.",
    "fields": [
      [
        "Corrección compatible",
        "text",
        "2.4.8"
      ],
      [
        "Nueva capacidad compatible",
        "text",
        "2.5.0"
      ],
      [
        "Eliminación de una opción pública",
        "text",
        "3.0.0"
      ],
      [
        "Marca explícita de ruptura en un Conventional Commit",
        "select",
        "! o pie BREAKING CHANGE",
        "chore siempre",
        "El scope por sí solo"
      ]
    ],
    "solution": "PATCH corrige, MINOR amplía y MAJOR rompe el contrato. Una ruptura puede estar marcada con ! o con un pie.",
    "variant": "Determina la precedencia de 3.0.0-rc.1 y 3.0.0."
  },
  "21": {
    "hint": "Usa solo valores ficticios durante la práctica.",
    "fields": [
      [
        "Primera acción en un incidente real",
        "select",
        "Revocar y rotar",
        "Borrar el archivo actual únicamente",
        "Cambiar el nombre de la rama"
      ],
      [
        "Evidencias y acciones posteriores",
        "checks",
        ["Revisar uso y alcance", "Coordinar limpieza si procede"],
        "Publicar la credencial en el informe"
      ],
      [
        "Qué resuelve .gitignore",
        "select",
        "Prevención de adiciones accidentales futuras",
        "Revocación en el proveedor",
        "Desaparición automática del historial"
      ]
    ],
    "solution": "La revocación corta el acceso. La revisión y la limpieza coordinada atienden el alcance y las copias.",
    "variant": "Vuelve a resolver el caso cuando el valor solo está en el índice."
  },
  "22": {
    "hint": "Evita aumentar permisos antes de entender la capa del fallo.",
    "fields": [
      [
        "Primer elemento a inspeccionar",
        "select",
        "Log del paso de sintaxis",
        "Token con permisos de escritura",
        "Registros de despliegue"
      ],
      [
        "Comando local del curso",
        "text",
        "node scripts/check-frontend-syntax.cjs"
      ],
      [
        "Permiso suficiente para un checkout de solo lectura",
        "select",
        "contents: read",
        "contents: write",
        "administración"
      ]
    ],
    "solution": "Reproduce el comando exacto en una copia de práctica. Consulta el primer fallo y conserva permisos mínimos.",
    "variant": "Contrasta este diagnóstico con un YAML que no llega a crear ningún job."
  },
  "23": {
    "hint": "Ordena tres operaciones que conservan el trabajo de ambos.",
    "fields": [
      [
        "Orden de recuperación",
        "order",
        [
          "Fetch e inspeccionar",
          "Integrar los dos linajes",
          "Probar y hacer push"
        ],
        [
          "Probar y hacer push",
          "Integrar los dos linajes",
          "Fetch e inspeccionar"
        ]
      ]
    ],
    "solution": "Descarga e inspecciona antes de integrar. Publica solo después de verificar el árbol y los commits.",
    "variant": "Reproduce el caso con el remoto bare del centro de laboratorios."
  },
  "24": {
    "hint": "Asigna a cada objeto la responsabilidad que tiene en el snapshot.",
    "fields": [
      [
        "Objeto C",
        "select",
        "Commit",
        "Blob",
        "Tree",
        "Tag anotado"
      ],
      [
        "Objeto T",
        "select",
        "Tree",
        "Commit",
        "Blob",
        "Tag anotado"
      ],
      [
        "Objeto B",
        "select",
        "Blob",
        "Commit",
        "Tree",
        "Tag anotado"
      ],
      [
        "Comando de inspección del blob B",
        "select",
        "git cat-file -p B",
        "git switch B",
        "git push B"
      ]
    ],
    "solution": "El commit enlaza un árbol; el árbol guarda nombres y el blob contiene bytes compartidos.",
    "variant": "Predice qué identificadores cambiarán si renombras solo b.txt."
  }
};
    // Asocia el caso integrador a final, que es el identificador de la página y de su progreso persistido.
    cases.final = {
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: 'Diagnostica las referencias, el índice y los síntomas de CI como evidencias independientes.',
        fields: [
            ['Fundamentos. Retira del índice una eliminación de app.js y conserva el archivo físico', 'text',
                'git restore --staged -- app.js', 'git reset HEAD -- app.js'],
            ['Intermedio. El push falla y la rama diverge. ¿Qué haces primero?', 'select',
                'Hacer fetch e inspeccionar el grafo', 'Forzar el push', 'Borrar la rama del compañero'],
            ['Intermedio. Existe un conflicto. ¿Qué salida debe quedar vacía antes de continuar?', 'text',
                'git ls-files -u', 'git diff --name-only --diff-filter=U'],
            ['Avanzado. La credencial era real y se publicó. ¿Qué acciones iniciales aplican?', 'checks',
                ['Revocar y rotar', 'Revisar uso y alcance'], 'Borrar solo el último archivo'],
            ['Avanzado. ¿Qué observa un check de sintaxis que sale con 1?', 'select',
                'El primer error reproducible en el log del paso', 'La falta de permisos de escritura por defecto'],
            ['Entrega. La corrección es compatible y la versión es 3.4.5', 'text', '3.4.6'],
            ['Internos. Dos nombres contienen los mismos bytes. ¿Qué puede reutilizar Git?', 'select',
                'Un blob', 'Un nombre de archivo', 'Dos referencias HEAD']
        ],
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: 'El índice se restaura desde HEAD sin tocar el disco. Fetch separa diagnóstico e integración. El merge requiere un índice sin conflictos. Revocar y revisar contiene una exposición. Diagnostica el paso de CI, incrementa PATCH para una corrección compatible y reconoce el blob como contenido reutilizable.',
        variant: 'Reproduce las tres primeras evidencias en un repositorio temporal del Centro de Laboratorios.'
    };
    // El banco por nivel se carga únicamente en evaluaciones. Las fichas conservan sus casos propios.
    const assessments = typeof module === 'object' && module.exports
        ? require('../Datos/evaluaciones.js')
        : root.CursoGitAssessments;
    Object.assign(cases, assessments);

    // Cada clave de ficha conserva sus dos ayudas intermedias separadas del diagnóstico y del solucionario.
    const steps = {
        7: ['Usa las opciones --show-scope y --show-origin de git config.', 'Compara primero el valor efectivo con --get y después su archivo de origen.'],
        8: ['Contrasta git diff con git diff --staged.', 'Registra qué versión está en cada lado antes de preparar únicamente app.js.'],
        9: ['Usa git ls-files para el índice y git check-ignore -v para la regla.', 'Comprueba por separado old.log y new.log. Una coincidencia de patrón no basta para saber si un archivo ya está rastreado.'],
        12: ['Consulta git rev-list --left-right --count HEAD...origin/main.', 'Asocia la primera cantidad con HEAD y la segunda con origin/main. Antes de integrar, comprueba si una punta contiene la otra.'],
        13: ['Distingue git fetch, git merge y git push.', 'Actualiza las referencias de seguimiento, confirma que main puede avanzar y comprueba el historial antes de publicar.'],
        14: ['Usa git show -s --format=%P HEAD para contar padres.', 'Dibuja la punta antes y después de cada estrategia. Para squash, cuenta los padres del commit que confirmas después.'],
        18: ['Consulta git grep -n y git blame -L.', 'Busca TIMEOUT y acota después el historial a las líneas pedidas. Formula una hipótesis que puedas verificar con git show.'],
        19: ['Compara las formas de git diff con --cached y con tres puntos.', 'Escribe los dos estados que quieres comparar en cada caso. Para la propuesta, parte del ancestro común.'],
        20: ['Aplica MAJOR, MINOR o PATCH a cada cambio por separado.', 'Parte de 2.4.7 en cada caso. Reinicia los campos menores cuando corresponda y distingue la decisión de versión de la sintaxis del mensaje.'],
        21: ['Consulta el proveedor de la credencial y distingue revocación, exclusión y limpieza.', 'Rota la credencial primero, registra la exposición sin copiarla y decide con el equipo si corresponde limpiar el historial.'],
        22: ['Compara el log del paso, el código de salida y permissions.', 'Identifica primero el paso que falló. Reproduce su comando en una copia del SHA y revisa los permisos solo si el mensaje los señala.'],
        23: ['Distingue git fetch, git merge y git push.', 'Inspecciona ambas puntas antes de integrar. Comprueba que el árbol conserva los dos cambios y solo entonces publica.'],
        24: ['Usa git cat-file -t para el tipo y git cat-file -p para el contenido.', 'Sigue la referencia desde el commit a su árbol y de cada entrada a los bytes del blob.'],
        fundamentos: ['Relaciona git diff, git diff --staged, git fetch y git merge con su ámbito.', 'Separa disco, índice e historial. Para avanzar una rama comprueba primero si la punta destino es ancestro.'],
        intermedio: ['Consulta git add, git revert y git stash apply y distingue revisión de entrega.', 'Identifica las operaciones sobre historia pública y el SHA que se revisó. Calcula la versión a partir de la compatibilidad del cambio.'],
        final: ['Inspecciona el índice, el grafo, el log del paso y el tipo del objeto Git.', 'Resuelve la exposición primero. Para la integración, descarga referencias, comprueba el conflicto y asocia la validación al SHA que vas a entregar.'],
    };

    // Acepta tanto argumentos simples entre comillas como los mismos argumentos sin comillas en ambas consolas.
    function comparableText(text) {
        // Un control de texto admite una respuesta de una línea; los saltos no deben convertir dos órdenes en una.
        if (typeof text !== 'string' || /[\r\n]/.test(text)) return null;
        // Limita la equivalencia a tokens sin expansión ni espacios internos y preserva mayúsculas y rutas.
        return text.trim().replace(/([ \t])(['"])([a-zA-Z0-9_./:%=,-]+)\2(?=[ \t]|$)/g, '$1$3')
            .replace(/[ \t]+/g, ' ');
    }

    /**
     * Evalúa las respuestas según el significado del control.
     * @param {Array[]} fields Preguntas con tipo, valor esperado y opciones.
     * @param {Array<string|string[]>} answers Valores recogidos en el mismo orden.
     * @returns {boolean[]} Resultado independiente por pregunta.
     */
    function evaluate(fields, answers) {
        // map genera un booleano por pregunta sin modificar fields; el índice vincula cada definición con su respuesta.
        return fields.map((field, index) => {
            // Desestructura tipo de control (`kind`), respuesta esperada (`expected`) y variantes alternativas (`options`).
            const [, kind, expected, ...options] = field;
            // El índice empareja una respuesta con su pregunta aunque falte alguna al final.
            const answer = answers[index];
            // Una secuencia (`order`) exige coincidencia exacta en el orden de sus elementos.
            if (kind === 'order') return Array.isArray(answer) && answer.length === expected.length &&
                expected.every((step, position) => answer[position] === step);
            // Una selección múltiple (`checks`) exige el mismo conjunto de valores sin importar el orden.
            if (kind === 'checks') return Array.isArray(answer) && answer.length === expected.length &&
                expected.every(choice => answer.includes(choice));
            // Un selector (`select`) compara el valor elegido exactamente contra la opción esperada.
            if (kind === 'select') return answer === expected;
            // Los conteos son enteros en decimal. 02 y 2.0 expresan la misma cantidad, pero 2e0 o 2.5 quedan fuera.
            if (kind === 'number') return typeof answer === 'string' && /^\d+(?:\.0+)?$/.test(answer.trim()) &&
                Number(answer) === Number(expected);
            // Solo se comparan las alternativas que la pregunta declara equivalentes; el texto nunca se ejecuta.
            const value = comparableText(answer);
            return kind === 'text' && value !== null && [expected, ...options].some(option => comparableText(option) === value);
        });
    }
    // Expone `cases` y `evaluate` para las pruebas unitarias en Node.js.
    if (typeof module === 'object' && module.exports) module.exports = { cases, evaluate };
    // Si no hay DOM (ejecución en Node), termina aquí.
    if (!root.document) return;
    // Busca el contenedor del ejercicio o evaluación en la página actual.
    const host = document.querySelector('[data-git-exercise]');
    // dataset convierte data-git-exercise en gitExercise; su valor une el HTML con la ficha y con el progreso guardado.
    const id = host?.dataset.gitExercise;
    // Verifica con `Object.hasOwn` que el identificador pertenezca al catálogo propio de `cases`.
    const exercise = Object.hasOwn(cases, id) ? cases[id] : null;
    // Detiene el montaje si la página comparte el script pero carece de una ficha registrada.
    if (!exercise) return;

    // Delega la interfaz al motor universal cuando la página lo solicita.
    if (host.hasAttribute('data-academy-exercise')) {
        if (!root.AcademyExercise) throw new Error('Falta el motor global de ejercicios');
        root.AcademyExercise.mount(host, exercise, {id, hints: steps[id], storageKey: 'curso_git_ficha_v1_' + id, isAssessment: host.hasAttribute('data-git-assessment'), legacyGit: true});
        return;
    }
    /** Crea un elemento HTML y asigna texto plano seguro mediante `textContent`. */
    function node(tag, text) {
        // Crea un nodo desconectado para que el llamador pueda configurarlo antes de mostrarlo.
        const element = document.createElement(tag);
        // Permite crear nodos vacíos y evita que un argumento ausente se convierta en el texto «undefined».
        if (text !== undefined) element.textContent = text;
        // Devuelve el nodo para que el llamador decida en qué padre insertarlo.
        return element;
    }

    /** Construye un bloque `<details>` colapsable para pista, solución o variante de práctica. */
    function details(title, text) {
        // details empieza plegado; el estudiante decide cuándo consultar la ayuda.
        const element = node('details');
        // summary funciona con teclado de forma nativa y su texto identifica la ayuda sin abrirla.
        element.append(node('summary', title), node('p', text));
        // El llamador coloca la ayuda junto al formulario de su propia ficha.
        return element;
    }

    // Crea el formulario principal, la lista de lectores/reiniciadores de controles y el mensaje de estado.
    const form = node('form');
    // El índice de cada control coincide con el de su pregunta y permite asignarle su propia corrección.
    const controls = [];
    // Reserva un párrafo independiente para comunicar el resultado global.
    const feedback = node('p');
    // role=status permite anunciar el resultado sin sacar el foco del botón de comprobación.
    feedback.setAttribute('role', 'status');
    // Clave única en `localStorage` para recordar si la ficha o evaluación ya fue superada.
    const storageKey = 'curso_git_ficha_v1_' + id;
    // Distingue las evaluaciones por nivel (`data-git-assessment`) de las fichas de práctica.
    const isAssessment = host.hasAttribute('data-git-assessment');
    // En un perfil nuevo o sin almacenamiento disponible, el formulario parte sin aprobación previa.
    let complete = false;
    // La lectura puede lanzar una excepción según el origen o la política de privacidad; la ficha sigue siendo utilizable.
    try { complete = localStorage.getItem(storageKey) === 'completado'; } catch {}
    // Cada pregunta aporta el lector (`read`) y el reinicio (`reset`) que necesita su control nativo.
    for (const [index, field] of exercise.fields.entries()) {
        // La desestructuración separa enunciado, tipo y respuesta; el operador rest reúne las opciones adicionales.
        const [label, kind, expected, ...options] = field;
        // Agrupa cada pregunta dentro de `<fieldset>` con su `<legend>` para accesibilidad de teclado y lectores.
        const wrapper = node('fieldset');
        // legend nombra el grupo completo, incluso cuando la pregunta presenta varios controles.
        wrapper.append(node('legend', label));
        // Este párrafo muestra la corrección junto a la pregunta a la que pertenece.
        const info = node('p');
        // El identificador une la explicación con el grupo semántico aunque el enfoque esté en uno de sus controles.
        info.id = 'resultado-' + index;
        // Referencia el párrafo por ID para que la descripción del grupo incluya la corrección asociada.
        wrapper.setAttribute('aria-describedby', info.id);
        // Cada rama agrega read y reset con la misma interfaz, aunque sus controles HTML sean diferentes.
        const control = { info };
        // En una pregunta de orden, el dato que importa es la secuencia de los elementos.
        if (kind === 'order') {
            // Lista ordenada con botones "Subir" para reordenar pasos sin arrastrar con el ratón.
            const list = node('ol');
            // Anuncia el nuevo lugar tras mover una fila; el botón enfocado sigue siendo el mismo nodo.
            info.setAttribute('role', 'status');
            // options[0] contiene la secuencia inicial que se muestra y se recupera al reiniciar.
            for (const item of options[0]) {
                // El nodo de texto deja un espacio antes del botón y mantiene la instrucción como texto plano.
                const entry = node('li', item + ' ');
                // Guarda la instrucción sin el espacio ni el texto del botón, para comparar solo la respuesta.
                entry.dataset.value = item;
                // Un botón nativo permite cambiar la secuencia con teclado, ratón o toque.
                const up = node('button', 'Subir');
                // type=button evita que ajustar un paso envíe y califique el formulario.
                up.type = 'button';
                // El nombre accesible incluye el paso para distinguir varios botones que visualmente dicen «Subir».
                up.setAttribute('aria-label', 'Subir: ' + item);
                // El cierre conserva entry y list de esta iteración para mover siempre el paso correspondiente.
                up.addEventListener('click', () => {
                    // Mover la entrada real actualiza de una vez el orden visual y el que lee el formulario.
                    if (entry.previousElementSibling) {
                        // insertBefore mueve el nodo existente delante de su hermano; no crea una copia ni pierde listeners.
                        list.insertBefore(entry, entry.previousElementSibling);
                        // El índice visual se cuenta desde uno para coincidir con la lista ordenada.
                        info.textContent = item + '. Posición ' + ([...list.children].indexOf(entry) + 1) + ' de ' + list.children.length + '.';
                    }
                    // Mantiene el foco en el botón para facilitar varios desplazamientos seguidos por teclado.
                    up.focus();
                });
                // El botón viaja con su instrucción cuando se mueve la entrada.
                entry.append(up);
                // Agrega el paso en el orden inicial elegido por el ejercicio.
                list.append(entry);
            }
            // Presenta la secuencia dentro del grupo que identifica su pregunta.
            wrapper.append(list);
            // Lee el orden actual de los nodos tras los movimientos y extrae solo las instrucciones guardadas.
            control.read = () => [...list.children].map(entry => entry.dataset.value);
            // append mueve cada nodo existente al final en el orden original, conservando su botón y su evento.
            control.reset = () => options[0].forEach(item => list.append([...list.children].find(entry => entry.dataset.value === item)));
        } else if (kind === 'checks') {
            // Casillas de verificación múltiple en orden invertido para no mostrar siempre primero las correctas.
            const inputs = [];
            // Combina respuestas y distractores antes de invertir su orden de presentación.
            for (const value of [...expected, ...options].reverse()) {
                // Envuelve casilla y texto para que ambos puedan seleccionarse con el mismo gesto.
                const choice = node('label');
                // Crea el control nativo que permite seleccionar varias respuestas en este grupo.
                const input = node('input');
                // Las casillas son independientes y permiten comprobar conjuntos sin depender del orden.
                input.type = 'checkbox';
                // El valor interno identifica la alternativa aunque cambie su posición visual.
                input.value = value;
                // Asocia la descripción a la casilla al situar ambos dentro de su etiqueta.
                choice.append(input, ' ' + value);
                // El salto separa visualmente las opciones de un mismo grupo.
                wrapper.append(choice, node('br'));
                // Conserva una referencia a cada casilla para leer checked y restaurarlo sin buscar otra vez en el DOM.
                inputs.push(input);
            }
            // Lee el valor original de cada casilla marcada sin incluir las opciones descartadas.
            control.read = () => inputs.filter(input => input.checked).map(input => input.value);
            // Devuelve todas las casillas al estado inicial sin cambiar su orden.
            control.reset = () => inputs.forEach(input => { input.checked = false; });
        } else {
            // Selector `<select>` o campo `<input>` (texto/número) con validación nativa obligatoria.
            const input = node(kind === 'select' ? 'select' : 'input');
            // Incluye el índice en el identificador para distinguir preguntas de la misma ficha.
            input.id = 'respuesta-' + index;
            // Proporciona al control un nombre accesible a partir del enunciado de la pregunta.
            input.setAttribute('aria-label', label);
            // Los campos individuales deben contener una respuesta para que el navegador permita enviar.
            input.required = true;
            // El selector ofrece valores previstos y los demás tipos dejan al estudiante producir su respuesta.
            if (kind === 'select') {
                // La opción vacía orienta y mantiene el selector sin respuesta hasta una elección real.
                input.append(new Option('Selecciona una opción', ''));
                // Reúne la respuesta y los distractores como opciones del mismo control.
                const choices = [expected, ...options];
                // Rota las opciones según el identificador o índice para evitar patrones predecibles.
                const offset = (Number(id) || index) % choices.length;
                // Rota y revierte la lista para distribuir la opción esperada en distintas posiciones.
                for (const value of [...choices.slice(offset), ...choices.slice(0, offset)].reverse()) {
                    // La opción muestra el texto y devuelve exactamente el mismo valor al corrector.
                    input.append(new Option(value, value));
                }
            } else {
                // Distingue un conteo decimal de una orden o una versión que deba permanecer como texto.
                input.type = kind === 'number' ? 'number' : 'text';
                // Evita que respuestas de otras fichas aparezcan como sugerencias del navegador.
                input.autocomplete = 'off';
                // Acota la respuesta textual al tamaño de una orden o versión de práctica.
                if (kind !== 'number') input.maxLength = 512;
            }
            // Coloca el control dentro del grupo identificado por el enunciado.
            wrapper.append(input);
            // Entrega el valor real para decidir equivalencias sin consultar otra vez el DOM.
            control.read = () => input.value;
            // Restablece el campo vacío sin eliminar su nodo ni el logro persistido de intentos anteriores.
            control.reset = () => { input.value = ''; };
        }
        // Muestra el resultado junto al grupo al que se refiere la corrección.
        wrapper.append(info);
        // Mantiene la correspondencia por índice entre campos, lectores, reinicios y resultados.
        controls.push(control);
        // Deja los grupos en el mismo orden que los datos de la ficha.
        form.append(wrapper);
    }
    // Botones de comprobación y reinicio del formulario.
    const submit = node('button', 'Comprobar');
    // El reinicio limpia los controles de este intento sin borrar logros ya guardados.
    const reset = node('button', 'Reiniciar');
    // Usa un botón independiente para que reiniciar no envíe el formulario.
    reset.type = 'button';
    // Sitúa las acciones al final de las preguntas y reserva la región global para el resultado.
    form.append(submit, reset, feedback);
    // Si ya figuraba como completado en `localStorage`, muestra el recordatorio inicial.
    if (complete) feedback.textContent = isAssessment ? 'Cuestionario automático aprobado anteriormente.' : 'Ya verificaste este ejercicio.';
    // Al enviar el formulario, evalúa todas las preguntas y guarda el logro si todas son correctas.
    form.addEventListener('submit', event => {
        // Impide el envío HTTP y la recarga: el corrector trabaja localmente con las respuestas de esta ficha.
        event.preventDefault();
        // Los lectores devuelven datos simples; la evaluación no depende del DOM y puede probarse por separado.
        const results = evaluate(exercise.fields, controls.map(control => control.read()));
        // filter(Boolean) conserva solo los resultados verdaderos y length obtiene su cantidad; no confunde una respuesta escrita con una respuesta correcta.
        const score = results.filter(Boolean).length;
        // Asocia el resultado de cada índice con su grupo, sin cambiar la respuesta que el estudiante escribió.
        controls.forEach((control, index) => { control.info.textContent = results[index] ? 'Correcto' : 'Revisa este resultado'; });
        // Expone cuántas comprobaciones se lograron y cuántas se evaluaron.
        feedback.textContent = score + ' / ' + results.length + ' verificaciones superadas.';
        // Solo una ficha completamente correcta genera la marca de finalización.
        if (score === results.length) {
            // Distingue la acreditación automática de la evidencia práctica que revisa una persona.
            if (isAssessment) feedback.textContent += ' Cuestionario automático aprobado. Conserva la evidencia de Git real por separado.';
            // Guarda solo la aprobación completa; si storage está bloqueado, el resultado sigue visible pero no se promete persistencia.
            try { localStorage.setItem(storageKey, 'completado'); } catch {}
        }
    });
    // Limpia las respuestas y mensajes individuales al reiniciar.
    reset.addEventListener('click', () => {
        // Llama al reinicio específico de cada control y quita su mensaje del intento anterior.
        for (const control of controls) { control.reset(); control.info.textContent = ''; }
        // El estado global informa de la restauración incluso si alguna respuesta ya estaba vacía.
        feedback.textContent = 'Estado inicial restaurado.';
    });
    // Construye un bloque con el cuestionario y sus ayudas antes de modificar el DOM.
    const guided = document.createDocumentFragment();
    // El título distingue las respuestas automáticas de las evidencias manuales de Git real.
    guided.append(node('h2', isAssessment ? 'Evaluación automática' : 'Práctica interactiva'));
    // Desestructura las pistas de herramienta y procedimiento en dos variables para insertarlas después de la pista conceptual.
    const [tool, procedure] = steps[id];
    // La solución es un desplegable separado de las pistas; abrirlo no cambia la puntuación.
    const solution = details('4. Solución razonada', exercise.solution);
    // El atributo permite probar y localizar el solucionario aunque cambien los títulos o las ayudas anteriores.
    solution.dataset.gitSolution = '';
    // Agrupa formulario, ayudas graduadas y variante en un fragmento antes de insertarlos en la página.
    guided.append(form, details('1. Pista conceptual', exercise.hint), details('2. Pista de herramienta', tool),
        details('3. Pista de procedimiento', procedure), solution, details('Variante de práctica', exercise.variant));
    // Busca la ampliación manual dentro de esta ficha; las páginas antiguas pueden no contenerla.
    const manual = host.querySelector('section[aria-labelledby="reto-autonomo"], section[aria-labelledby="evaluacion-practica"]');
    // Inserta antes de la actividad autónoma para respetar la progresión guiada → autónoma.
    if (manual && manual.parentNode === host) host.insertBefore(guided, manual);
    // Si no hay ampliación, conserva el comportamiento anterior al final de la ficha.
    else host.append(guided);
})(globalThis);

