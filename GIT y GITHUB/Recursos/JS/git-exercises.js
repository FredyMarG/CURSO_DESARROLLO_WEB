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
        "git config --get --show-origin user.name"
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
        "python -B scripts/check-frontend-syntax.py"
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
    cases.final = {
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
        solution: 'El índice se restaura desde HEAD sin tocar el disco. Fetch separa diagnóstico e integración. El merge requiere un índice sin conflictos. Revocar y revisar contiene una exposición. Diagnostica el paso de CI, incrementa PATCH para una corrección compatible y reconoce el blob como contenido reutilizable.',
        variant: 'Reproduce las tres primeras evidencias en un repositorio temporal del Centro de Laboratorios.'
    };
    // El banco por nivel se carga únicamente en evaluaciones. Las fichas conservan sus casos propios.
    const assessments = typeof module === 'object' && module.exports
        ? require('../Datos/evaluaciones.js')
        : root.CursoGitAssessments;
    Object.assign(cases, assessments);

    /**
     * Evalúa las respuestas según el significado del control.
     * @param {Array[]} fields Preguntas con tipo, valor esperado y opciones.
     * @param {Array<string|string[]>} answers Valores recogidos en el mismo orden.
     * @returns {boolean[]} Resultado independiente por pregunta.
     */
    function evaluate(fields, answers) {
        // Recorre cada pregunta definida en `fields` y la compara contra la respuesta en el mismo índice.
        return fields.map((field, index) => {
            // Desestructura tipo de control (`kind`), respuesta esperada (`expected`) y variantes alternativas (`options`).
            const [, kind, expected, ...options] = field;
            const answer = answers[index];
            // Una secuencia (`order`) exige coincidencia exacta en el orden de sus elementos.
            if (kind === 'order') return JSON.stringify(answer) === JSON.stringify(expected);
            // Una selección múltiple (`checks`) exige el mismo conjunto de valores sin importar el orden.
            if (kind === 'checks') return Array.isArray(answer) &&
                JSON.stringify([...answer].sort()) === JSON.stringify([...expected].sort());
            // En comparaciones de comandos de texto, normaliza espacios repetidos entre argumentos.
            const value = String(answer ?? '').replace(/\s+/g, ' ').trim();
            // Un selector (`select`) compara el valor elegido exactamente contra la opción esperada.
            if (kind === 'select') return answer === expected;
            // En texto libre o numérico, acepta el valor esperado o cualquiera de las variantes válidas en `options`.
            return [expected, ...(kind === 'text' ? options : [])].includes(value);
        });
    }
    // Expone `cases` y `evaluate` para las pruebas unitarias en Node.js.
    if (typeof module === 'object' && module.exports) module.exports = { cases, evaluate };
    // Si no hay DOM (ejecución en Node), termina aquí.
    if (!root.document) return;
    // Busca el contenedor del ejercicio o evaluación en la página actual.
    const host = document.querySelector('[data-git-exercise]');
    const id = host?.dataset.gitExercise;
    // Verifica con `Object.hasOwn` que el identificador pertenezca al catálogo propio de `cases`.
    const exercise = Object.hasOwn(cases, id) ? cases[id] : null;
    if (!exercise) return;

    /** Crea un elemento HTML y asigna texto plano seguro mediante `textContent`. */
    function node(tag, text) {
        const element = document.createElement(tag);
        if (text !== undefined) element.textContent = text;
        return element;
    }

    /** Construye un bloque `<details>` colapsable para pista, solución o variante de práctica. */
    function details(title, text) {
        const element = node('details');
        element.append(node('summary', title), node('p', text));
        return element;
    }

    // Crea el formulario principal, la lista de lectores/reiniciadores de controles y el mensaje de estado.
    const form = node('form');
    const controls = [];
    const feedback = node('p');
    feedback.setAttribute('role', 'status');
    // Clave única en `localStorage` para recordar si la ficha o evaluación ya fue superada.
    const storageKey = 'curso_git_ficha_v1_' + id;
    // Distingue las evaluaciones por nivel (`data-git-assessment`) de las fichas de práctica.
    const isAssessment = host.hasAttribute('data-git-assessment');
    let complete = false;
    try { complete = localStorage.getItem(storageKey) === 'completado'; } catch {}
    // Cada pregunta aporta el lector (`read`) y el reinicio (`reset`) que necesita su control nativo.
    for (const [index, field] of exercise.fields.entries()) {
        const [label, kind, expected, ...options] = field;
        // Agrupa cada pregunta dentro de `<fieldset>` con su `<legend>` para accesibilidad de teclado y lectores.
        const wrapper = node('fieldset');
        wrapper.append(node('legend', label));
        const info = node('p');
        const control = { info };
        if (kind === 'order') {
            // Lista ordenada con botones "Subir" para reordenar pasos sin arrastrar con el ratón.
            const list = node('ol');
            for (const item of options[0]) {
                const entry = node('li', item + ' ');
                entry.dataset.value = item;
                const up = node('button', 'Subir');
                up.type = 'button';
                up.setAttribute('aria-label', 'Subir: ' + item);
                up.addEventListener('click', () => {
                    // Mover la entrada real actualiza de una vez el orden visual y el que lee el formulario.
                    if (entry.previousElementSibling) list.insertBefore(entry, entry.previousElementSibling);
                    // Mantiene el foco en el botón para facilitar varios desplazamientos seguidos por teclado.
                    up.focus();
                });
                entry.append(up);
                list.append(entry);
            }
            wrapper.append(list);
            control.read = () => [...list.children].map(entry => entry.dataset.value);
            control.reset = () => options[0].forEach(item => list.append([...list.children].find(entry => entry.dataset.value === item)));
        } else if (kind === 'checks') {
            // Casillas de verificación múltiple en orden invertido para no mostrar siempre primero las correctas.
            const inputs = [];
            for (const value of [...expected, ...options].reverse()) {
                const choice = node('label');
                const input = node('input');
                input.type = 'checkbox';
                input.value = value;
                choice.append(input, ' ' + value);
                wrapper.append(choice, node('br'));
                inputs.push(input);
            }
            control.read = () => inputs.filter(input => input.checked).map(input => input.value);
            control.reset = () => inputs.forEach(input => { input.checked = false; });
        } else {
            // Selector `<select>` o campo `<input>` (texto/número) con validación nativa obligatoria.
            const input = node(kind === 'select' ? 'select' : 'input');
            input.id = 'respuesta-' + index;
            input.setAttribute('aria-label', label);
            input.required = true;
            if (kind === 'select') {
                input.append(new Option('Selecciona una opción', ''));
                const choices = [expected, ...options];
                // Rota las opciones según el identificador o índice para evitar patrones predecibles.
                const offset = (Number(id) || index) % choices.length;
                for (const value of [...choices.slice(offset), ...choices.slice(0, offset)].reverse()) {
                    input.append(new Option(value, value));
                }
            } else {
                input.type = kind === 'number' ? 'number' : 'text';
                input.autocomplete = 'off';
                if (kind !== 'number') input.maxLength = 512;
            }
            wrapper.append(input);
            control.read = () => input.value;
            control.reset = () => { input.value = ''; };
        }
        wrapper.append(info);
        controls.push(control);
        form.append(wrapper);
    }
    // Botones de comprobación y reinicio del formulario.
    const submit = node('button', 'Comprobar');
    const reset = node('button', 'Reiniciar');
    reset.type = 'button';
    form.append(submit, reset, feedback);
    // Si ya figuraba como completado en `localStorage`, muestra el recordatorio inicial.
    if (complete) feedback.textContent = isAssessment ? 'Evaluación aprobada anteriormente.' : 'Ya verificaste este ejercicio.';
    // Al enviar el formulario, evalúa todas las preguntas y guarda el logro si todas son correctas.
    form.addEventListener('submit', event => {
        event.preventDefault();
        // Los lectores devuelven datos simples; la evaluación no depende del DOM y puede probarse por separado.
        const results = evaluate(exercise.fields, controls.map(control => control.read()));
        const score = results.filter(Boolean).length;
        controls.forEach((control, index) => { control.info.textContent = results[index] ? 'Correcto' : 'Revisa este resultado'; });
        feedback.textContent = score + ' / ' + results.length + ' verificaciones superadas.';
        if (score === results.length) {
            if (isAssessment) feedback.textContent += ' Evaluación aprobada. Conserva la evidencia de Git real por separado.';
            try { localStorage.setItem(storageKey, 'completado'); } catch {}
        }
    });
    // Limpia las respuestas y mensajes individuales al reiniciar.
    reset.addEventListener('click', () => {
        for (const control of controls) { control.reset(); control.info.textContent = ''; }
        feedback.textContent = 'Estado inicial restaurado.';
    });
    // Inserta el formulario junto con las secciones colapsables de ayuda y práctica adicional.
    host.append(form, details('Pista', exercise.hint), details('Solución explicada', exercise.solution),
        details('Variante de práctica', exercise.variant));
})(globalThis);

