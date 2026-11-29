/* Escenarios acotados: las acciones son operaciones simuladas, sin acceso a Git real. */
(function (root) {
    'use strict';
    const scenarios = [
        {
            title: 'Confirma el origen de la identidad',
            initial: 'Global: Ana · Local: sin valor',
            steps: [
                ['Muestra el origen del nombre actual', 'Leer configuración con origen', 'Origen: global · Valor: Ana', 'Consultar el origen distingue la configuración efectiva de la identidad de GitHub.'],
                ['Configura el nombre solo para este repositorio', 'Guardar nombre local', 'Global: Ana · Local: Equipo Lab', 'Un valor local puede prevalecer sobre el global.'],
                ['Comprueba el valor efectivo', 'Verificar configuración efectiva', 'Origen: local · Valor: Equipo Lab', 'El cambio queda limitado al repositorio.']
            ],
            distractors: [['Modificar el nombre global', 'Cambiaría la identidad de otros repositorios.'], ['Cambiar la URL de origin', 'La URL del remoto no cambia la identidad de los commits.']]
        },
        {
            title: 'Prepara únicamente la portada',
            initial: 'Disco: index.html y app.js editados · Índice: vacío · HEAD: base',
            steps: [
                ['Selecciona un solo archivo para el próximo commit', 'Preparar index.html', 'Índice: index.html · Disco: app.js sigue editado', 'El índice registra una copia de la portada en el momento de prepararla.'],
                ['Verifica el próximo snapshot', 'Comparar HEAD con el índice', 'Preparado: M index.html', 'El diff preparado separa el cambio que vas a confirmar del cambio pendiente.'],
                ['Crea el snapshot preparado', 'Confirmar el índice', 'HEAD: portada · Cambio sin preparar: app.js', 'El segundo archivo permanece disponible para otro commit.']
            ],
            distractors: [['Preparar todos los archivos', 'Incluiría app.js, que pertenece a otra tarea.'], ['Comparar solo el disco con el índice', 'Eso describe los cambios que seguirán fuera del commit.']]
        },
        {
            title: 'Integra un remoto que avanzó',
            initial: 'main: A–B · origin/main local: A · remoto: A–C',
            steps: [
                ['Actualiza las referencias de seguimiento sin alterar tus commits', 'Descargar con fetch', 'main: A–B · origin/main local: A–C', 'Fetch actualiza la referencia de seguimiento; dos puntas siguen divergiendo.'],
                ['Conserva ambos linajes antes de publicar', 'Integrar origin/main mediante merge', 'main: M, con padres B y C', 'La integración conserva ambos linajes.'],
                ['Publica cuando el remoto sea ancestro', 'Enviar main al remoto simulado', 'main y remoto apuntan a M', 'El remoto puede avanzar desde C hasta M.']
            ],
            distractors: [['Enviar con force', 'Esta operación podría sustituir el trabajo que el remoto guarda en C.'], ['Ejecutar pull --ff-only', 'Las ramas divergen y esta modalidad rechaza la integración.']]
        },
        {
            title: 'Conserva un punto de integración',
            initial: 'main: A · feature: A–B–C',
            steps: [
                ['Identifica la base desde la que creció feature', 'Consultar merge-base', 'Base común: A', 'A es ancestro de ambas puntas.'],
                ['Crea un commit de integración aunque main pueda avanzar directamente', 'Integrar con --no-ff', 'main: M · Padres de M: A y C', 'El commit conserva el punto de integración del trabajo.'],
                ['Comprueba los padres del resultado', 'Mostrar padres de HEAD', 'M tiene dos padres: A y C', 'La topología confirma que se registró un merge.']
            ],
            distractors: [['Integrar con --ff-only', 'Avanzaría main a C sin crear un punto de integración.'], ['Integrar con --squash', 'El commit posterior tendría un solo padre.']]
        },
        {
            title: 'Resuelve un choque de configuración',
            initial: 'conflicto en config.txt · Base: timeout=10 · Ours: timeout=15 · Theirs: timeout=20',
            steps: [
                ['Inspecciona las etapas del índice', 'Consultar archivos sin resolver', 'Etapas presentes: 1, 2, 3', 'Git conserva las tres versiones para compararlas.'],
                ['El equipo acordó 20. Prepara y verifica esa resolución.', 'Guardar timeout=20 y preparar config.txt', 'Índice: config.txt resuelto · Pendientes: 0', 'Preparar la ruta sustituye las etapas de conflicto por una versión resuelta.'],
                ['Finaliza el merge', 'Continuar la fusión', 'Merge completado · timeout=20', 'El merge se puede cerrar cuando no quedan rutas sin resolver.']
            ],
            distractors: [['Conservar timeout=15', 'Incumple el valor acordado para la integración.'], ['Quitar solo los marcadores', 'Aún debes decidir el contenido y preparar la ruta.']]
        },
        {
            title: 'Cambia de tarea y recupera el borrador',
            initial: 'Disco: app.js modificado y notas.txt nuevo · Stash: vacío',
            steps: [
                ['Guarda los dos archivos y despeja el árbol', 'Guardar stash incluyendo no rastreados', 'Disco limpio · Stash: app.js y notas.txt', 'La opción -u incorpora notas.txt.'],
                ['Comprueba que la entrada contiene ambos archivos', 'Inspeccionar la entrada de stash', 'Entrada de respaldo disponible', 'Revisar la entrada permite identificar qué se recuperará.'],
                ['Recupera el borrador conservando respaldo', 'Aplicar stash sin retirarlo', 'Disco: ambos cambios · Stash: conservado', 'Apply permite verificar el resultado antes de retirar el respaldo.']
            ],
            distractors: [['Guardar stash sin -u', 'Dejaría notas.txt fuera del respaldo.'], ['Descartar cambios con reset --hard', 'Puede perder el contenido rastreado que aún no se guardó.']]
        },
        {
            title: 'Ordena una rama privada',
            initial: 'main: A–D · tema: A–B–C · C corrige B',
            steps: [
                ['Conserva una referencia desde la que comparar', 'Crear rama de respaldo', 'Respaldo: C · tema: C', 'La referencia vieja facilita la recuperación.'],
                ['Coloca el cambio sobre D y reúne la corrección de B', 'Reproducir B y absorber C con fixup', 'main: D · tema: D–B′', 'El commit recreado tiene como padre D y conserva ambos cambios.'],
                ['Comprueba la equivalencia de los cambios', 'Comparar las series de commits', 'Serie nueva validada · Respaldo disponible', 'Compara los cambios, no solo los mensajes o los hashes.']
            ],
            distractors: [['Descartar C con drop', 'La corrección de B se perdería.'], ['Reescribir directamente una rama compartida', 'Los colaboradores podrían tener el historial anterior en sus copias.']]
        },
        {
            title: 'Atiende una revisión antes de integrar',
            initial: 'PR borrador · Check pendiente · Sin revisión',
            steps: [
                ['Entrega un cambio comprobable al revisor', 'Añadir evidencia y solicitar revisión', 'PR abierto · Solicitud de cambios: falta prueba de borde', 'Una revisión puede detectar requisitos que CI todavía no cubre.'],
                ['Responde a la solicitud con evidencia nueva', 'Añadir prueba y resolver conversación', 'Checks correctos · Conversación resuelta · Aprobación pendiente', 'Resolver la conversación no equivale a obtener aprobación.'],
                ['Cumple la protección antes de integrar', 'Recibir aprobación y fusionar', 'PR integrado · Checks y revisión registrados', 'El equipo conserva evidencia del criterio aplicado.']
            ],
            distractors: [['Fusionar el borrador', 'El cambio no está listo y aún no cumple las verificaciones.'], ['Marcar aprobado como autor', 'El rol de autor no sustituye la revisión requerida.']]
        },
        {
            title: 'Publica una corrección compatible',
            initial: 'Versión estable: v1.2.0 · Contenido: corrección compatible',
            steps: [
                ['Elige el incremento acorde con el contrato público', 'Seleccionar PATCH 1.2.1', 'Próxima versión: 1.2.1', 'La corrección no agrega ni rompe funcionalidad pública.'],
                ['Fija la revisión comprobada', 'Crear tag anotado v1.2.1', 'Tag v1.2.1 apunta al commit verificado', 'El tag identifica el contenido reproducible.'],
                ['Registra el lanzamiento con su información para usuarios', 'Preparar notas y artefacto del lanzamiento', 'Release preparado para v1.2.1', 'La etiqueta y las notas son piezas separadas del lanzamiento.']
            ],
            distractors: [['Incrementar MAJOR', 'El caso no presenta una ruptura de compatibilidad.'], ['Dar por publicado el Release solo por etiquetar', 'El tag no crea automáticamente las notas ni publica los artefactos.']]
        },
        {
            title: 'Aísla una regresión sin culpar por una línea',
            initial: 'Historial A–B–C–D–E · A pasa · E falla',
            steps: [
                ['Empieza por una revisión intermedia', 'Probar C', 'C pasa · Candidatos: D o E', 'Los límites ahora quedan entre C y E.'],
                ['Prueba la revisión que distingue los candidatos', 'Probar D', 'D falla · Primer defecto reproducible: D', 'El intervalo se reduce a un candidato comprobable.'],
                ['Devuelve la copia de práctica a la rama de partida', 'Cerrar sesión de bisect', 'Rama original restaurada · Hallazgo documentado: D', 'Puedes investigar D sin seguir en la sesión temporal.']
            ],
            distractors: [['Atribuir el defecto por el autor de blame', 'La última edición de una línea no demuestra qué introdujo el fallo.'], ['Marcar bueno un commit no evaluable', 'Un skip conserva la incertidumbre; no cambia artificialmente el límite bueno.']]
        },
        {
            title: 'Contén una exposición de credenciales ficticia',
            initial: 'Marcador ficticio detectado en un commit publicado · Credencial simulada activa',
            steps: [
                ['Elimina la utilidad de la credencial comprometida', 'Revocar la credencial y rotarla', 'Credencial vieja inválida · Sustitución gestionada', 'Retirar el archivo no revoca un valor que ya se copió.'],
                ['Identifica el alcance y los accesos', 'Revisar historial y registros de uso', 'Referencias afectadas documentadas', 'La investigación determina qué referencias y accesos deben revisarse.'],
                ['Corrige el flujo del repositorio', 'Excluir .env y añadir plantilla sin secretos', 'Reglas verificadas · Respuesta documentada', 'Un ejemplo inofensivo permite arrancar sin compartir credenciales.']
            ],
            distractors: [['Agregar .gitignore y dar por resuelto', 'El historial publicado aún puede contener el valor.'], ['Reescribir el remoto sin coordinación', 'Puede romper clones y dejar otras copias intactas.']]
        },
        {
            title: 'Diagnostica el primer fallo del pipeline',
            initial: 'PR externo · Checkout correcto · Verificación de enlaces con salida 1',
            steps: [
                ['Inspecciona el primer paso fallido', 'Leer el log del verificador', 'Causa: ruta interna inexistente', 'El código de salida delimita el problema a la comprobación.'],
                ['Reproduce el fallo con los permisos actuales', 'Ejecutar el verificador en una copia local', 'Fallo reproducido sin credenciales', 'La ejecución local distingue los datos del fallo de infraestructura.'],
                ['Corrige el origen y repite el flujo', 'Arreglar la ruta y repetir las pruebas', 'Salida 0 · Check correcto', 'Mantener permisos mínimos ayuda a conservar el límite de confianza.']
            ],
            distractors: [['Dar acceso de escritura al token', 'La causa es una ruta y no necesita permisos extra.'], ['Ejecutar el código externo en un job privilegiado', 'Combina entradas no confiables con permisos innecesarios.']]
        },
        {
            title: 'Recorre un snapshot hasta sus blobs',
            initial: 'HEAD → main → C · C apunta al árbol T',
            steps: [
                ['Consulta la rama que identifica HEAD', 'Inspeccionar referencia simbólica', 'HEAD → refs/heads/main · main → C', 'HEAD registra una referencia simbólica en una rama activa.'],
                ['Localiza las entradas del snapshot', 'Enumerar el árbol de C', 'T: a.txt → B · b.txt → B', 'El árbol guarda los dos nombres y el mismo identificador de contenido.'],
                ['Explica por qué se reutiliza almacenamiento', 'Inspeccionar B como blob', 'B contiene los bytes compartidos por ambas rutas', 'La identidad de un blob depende del contenido y su representación.']
            ],
            distractors: [['Buscar los nombres dentro del blob', 'Los nombres se registran en el árbol.'], ['Equiparar el índice al árbol de HEAD', 'El índice puede contener cambios preparados para otro snapshot.']]
        }
    ];

    /**
     * Evalúa una decisión y devuelve el paso que debe mostrarse después.
     * @param {object} scenario Secuencia de comprobaciones y alternativas.
     * @param {number} position Pasos ya verificados.
     * @param {string} action Etiqueta de la decisión seleccionada.
     * @returns {{position: number, message: string}} Posición y retroalimentación contextual.
     */
    function advance(scenario, position, action) {
        const step = scenario.steps[position];
        if (!step) return { position, message: 'La práctica ya está completada. Puedes reiniciarla.' };
        // Una decisión apropiada descubre evidencia nueva. Las alternativas permiten volver a intentar.
        if (step[1] === action) return { position: position + 1, message: step[3] };
        const distractor = scenario.distractors.find(option => option[0] === action);
        return { position, message: distractor ? distractor[1] : 'Esta operación no satisface la comprobación actual. Revisa el estado anterior.' };
    }

    if (typeof module === 'object' && module.exports) module.exports = { scenarios, advance };
    if (!root.document) return;
    const host = root.document.querySelector('[data-git-lesson]');
    if (!host) return;
    // data-git-lesson usa la numeración del curso. El array de JavaScript empieza en cero.
    const number = Number(host.dataset.gitLesson);
    const scenario = scenarios[number - 1];
    if (!scenario) return;
    const key = 'curso_git_leccion_v1_' + number;
    let position = 0;
    try {
        const saved = JSON.parse(root.localStorage.getItem(key));
        if (Number.isInteger(saved) && saved >= 0 && saved <= scenario.steps.length) position = saved;
    } catch { /* El ejercicio puede completarse con almacenamiento bloqueado. */ }

    function element(tag, text) {
        const node = root.document.createElement(tag);
        node.textContent = text;
        return node;
    }
    const state = element('p', '');
    const goal = element('h3', '');
    const feedback = element('p', '');
    feedback.setAttribute('role', 'status');
    const actions = element('div', '');
    const reset = element('button', 'Reiniciar práctica');
    reset.type = 'button';
    host.append(element('h2', scenario.title), element('p', 'Práctica de decisiones simuladas.'),
        state, goal, actions, feedback, reset);
    function save() {
        try { root.localStorage.setItem(key, JSON.stringify(position)); } catch { /* Mantiene la sesión actual. */ }
    }
    /** Muestra la evidencia del último paso superado junto con el objetivo del siguiente. */
    function render() {
        state.textContent = 'Estado: ' + (position ? scenario.steps[position - 1][2] : scenario.initial);
        const step = scenario.steps[position];
        goal.textContent = step ? step[0] : 'Competencia verificada: práctica completada.';
        actions.querySelectorAll('button').forEach(button => { button.disabled = !step; });
    }
    // Un conjunto permite que una operación se proponga en varios pasos mediante un solo botón.
    const labels = new Set([...scenario.steps.map(step => step[1]), ...scenario.distractors.map(option => option[0])]);
    for (const label of labels) {
        const button = element('button', label);
        button.type = 'button';
        button.addEventListener('click', () => {
            const result = advance(scenario, position, label);
            position = result.position;
            feedback.textContent = result.message;
            save();
            render();
        });
        actions.append(button);
    }
    reset.addEventListener('click', () => {
        position = 0;
        feedback.textContent = 'Estado inicial restaurado.';
        save();
        render();
    });
    render();
})(globalThis);

