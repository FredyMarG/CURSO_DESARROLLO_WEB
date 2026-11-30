/**
 * Propósito: Motor de práctica guiada por decisiones simuladas para los 13 módulos de Git y GitHub.
 * Responsabilidades: Definir 13 escenarios progresivos (uno por módulo), evaluar cada acción elegida
 * mediante la función pura `advance`, persistir el avance por módulo en `localStorage` y renderizar
 * controles accesibles en el contenedor `[data-git-lesson]`.
 * También anuncia la posición del carrusel de lectura cuando la plantilla lo presenta.
 * Dependencias: DOM del módulo (`[data-git-lesson]` y atributo `data-git-lesson="1..13"`),
 * `localStorage` opcional (con tolerancia a fallos) y entorno Node opcional para pruebas unitarias.
 * Nota: Escenarios acotados; las acciones son operaciones simuladas, sin acceso a Git real.
 */
(function (root) {
    // Activa el modo estricto para evitar variables globales implícitas y errores silenciosos.
    'use strict';
    // Catálogo ordenado de 13 escenarios; cada entrada corresponde al número de módulo (índice = módulo - 1).
    // Cada paso sigue la tupla: [objetivoParaEstudiante, etiquetaBoton, estadoResultante, retroalimentacion].
    const scenarios = [
        {
            // Módulo 01: jerarquía de configuración local vs global y origen efectivo.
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
            // Módulo 02: preparación selectiva de un archivo en el índice sin incluir el segundo.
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
            // Módulo 03: separación entre fetch, merge y push cuando el remoto avanzó.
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
            // Módulo 04: merge explícito (--no-ff) para conservar el punto de integración con dos padres.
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
            // Módulo 05: inspección de etapas 1, 2, 3, preparación de la resolución y cierre del merge.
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
            // Módulo 06: respaldo temporal de archivos rastreados y no rastreados con stash -u y apply.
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
            // Módulo 07: limpieza de rama privada con rama de respaldo, rebase con fixup y diff final.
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
            // Módulo 08: ciclo de revisión en Pull Request diferenciando resolver conversación de aprobar.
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
            // Módulo 09: incremento SemVer PATCH, tag anotado y preparación de Release.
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
            // Módulo 10: búsqueda binaria con bisect sin culpar a la última edición de blame.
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
            // Módulo 11: contención de credenciales expuestas (revocar primero, auditar y excluir .env).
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
            // Módulo 12: diagnóstico de CI leyendo el primer fallo y reproduciendo con permisos mínimos.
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
            // Módulo 13: trazado interno HEAD -> rama -> commit -> tree -> blob deduplicado.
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
     * @param {number} position Pasos ya verificados (índice actual dentro de `scenario.steps`).
     * @param {string} action Etiqueta de la decisión seleccionada por el estudiante.
     * @returns {{position: number, message: string}} Nueva posición y retroalimentación contextual.
     */
    function advance(scenario, position, action) {
        // Obtiene el paso actual según el contador de pasos ya superados.
        const step = scenario.steps[position];
        // Si no existe paso pendiente, la práctica ya finalizó y se mantiene la posición actual.
        if (!step) return { position, message: 'La práctica ya está completada. Puedes reiniciarla.' };
        // Si la acción coincide con la esperada (índice 1), avanza un paso y devuelve la explicación (índice 3).
        if (step[1] === action) return { position: position + 1, message: step[3] };
        // find devuelve la primera alternativa cuya etiqueta coincide exactamente; si no existe, devuelve undefined y se usa la orientación general.
        const distractor = scenario.distractors.find(option => option[0] === action);
        // Mantiene la posición actual y muestra la razón del distractor o un mensaje genérico de guía.
        return { position, message: distractor ? distractor[1] : 'Esta operación no satisface la comprobación actual. Revisa el estado anterior.' };
    }

    // Expone `scenarios` y `advance` en CommonJS para ejecutar pruebas unitarias en Node.js.
    if (typeof module === 'object' && module.exports) module.exports = { scenarios, advance };
    // Si se ejecuta fuera del navegador (por ejemplo en Node.js), detiene aquí la inicialización del DOM.
    if (!root.document) return;
    // Localiza el contenedor de la práctica guiada en la página del módulo actual.
    const host = root.document.querySelector('[data-git-lesson]');
    // Si la página no declara el contenedor `[data-git-lesson]`, sale sin modificar el DOM.
    if (!host) return;
    // La plantilla cambia el texto del indicador al avanzar o retroceder. La región comunica
    // la posición nueva sin volver a leer toda la diapositiva ni mover el foco del control.
    const slideIndicator = root.document.getElementById('jrSlideInd');
    // El encadenamiento opcional evita una excepción en páginas sin indicador de diapositivas.
    slideIndicator?.setAttribute('role', 'status');
    // dataset expone los atributos data-* como cadenas; Number convierte el identificador a número y después se resta uno para indexar desde cero.
    const number = Number(host.dataset.gitLesson);
    // Selecciona el escenario correspondiente al módulo actual.
    const scenario = scenarios[number - 1];
    // Si el número no corresponde a ningún escenario válido, evita errores de referencia.
    if (!scenario) return;
    // Construye la clave única de almacenamiento local para conservar el avance de esta lección.
    const key = 'curso_git_leccion_v1_' + number;
    // Inicializa la posición en 0 (ningún paso completado todavía).
    let position = 0;
    // Aísla la lectura y conversión del dato persistido: un error de acceso o JSON inválido deja position en cero.
    try {
        // getItem devuelve una cadena o null; JSON.parse recupera el valor y la comprobación siguiente rechaza tipos y posiciones no válidos.
        const saved = JSON.parse(root.localStorage.getItem(key));
        // Valida que el dato recuperado sea un entero dentro del rango válido de pasos del escenario.
        if (Number.isInteger(saved) && saved >= 0 && saved <= scenario.steps.length) position = saved;
    } catch { /* El ejercicio puede completarse con almacenamiento bloqueado o JSON inválido. */ }

    /**
     * Crea un elemento HTML con texto plano seguro (`textContent`) para evitar inyección HTML.
     * @param {string} tag Nombre de la etiqueta HTML a crear.
     * @param {string} text Texto visible inicial del elemento.
     * @returns {HTMLElement} Nodo DOM creado.
     */
    function element(tag, text) {
        // Crea el nodo en el documento del navegador.
        const node = root.document.createElement(tag);
        // Asigna el contenido como texto literal, sin interpretarlo como HTML.
        node.textContent = text;
        // Devuelve el elemento listo para insertarse en el DOM.
        return node;
    }
    // Párrafo que muestra el estado simulado actual del repositorio.
    const state = element('p', '');
    // Encabezado que indica el objetivo actual que debe resolver el estudiante.
    const goal = element('h3', '');
    // Párrafo de retroalimentación tras cada intento del estudiante.
    const feedback = element('p', '');
    // Marca la región como `role="status"` para que lectores de pantalla anuncien cambios de estado.
    feedback.setAttribute('role', 'status');
    // Contenedor que agrupará los botones de acciones y distractores.
    const actions = element('div', '');
    // Botón para reiniciar la práctica desde el estado inicial.
    const reset = element('button', 'Reiniciar práctica');
    // Define `type="button"` para evitar envíos accidentales si estuviera dentro de un formulario.
    reset.type = 'button';
    // Inserta en orden semántico el título, subtítulo, estado, objetivo, acciones, feedback y reinicio.
    const heading = element('header', ''); // Agrupa el título y la descripción del escenario.
    heading.className = 'git-lesson-heading';
    const related = host.querySelector('a[href*="Ejercicios/"]'); // Selecciona el ejercicio real, no los enlaces de navegación.
    const eyebrow = element('span', 'PRÁCTICA GUIADA'); // Identifica la actividad dentro del módulo.
    eyebrow.className = 'git-lesson-eyebrow';
    heading.append(eyebrow, element('h2', scenario.title), element('p', 'Práctica de decisiones simuladas.'));
    const progress = element('p', ''); // Informa cuántas decisiones se han superado.
    progress.className = 'git-lesson-progress';
    state.className = 'git-lesson-state'; // Destaca la evidencia del repositorio simulado.
    goal.className = 'git-lesson-goal'; // Distingue el objetivo pendiente.
    actions.className = 'git-lesson-actions'; // Agrupa las decisiones en una rejilla adaptable.
    feedback.className = 'git-lesson-feedback'; // Identifica la respuesta pedagógica.
    reset.className = 'git-lesson-reset'; // Distingue la acción secundaria.
    const footer = element('footer', ''); // Reúne reinicio y acceso al ejercicio.
    footer.className = 'git-lesson-footer';
    footer.append(reset);
    if (related) { related.classList.add('git-lesson-related'); footer.append(related); } // Mueve el enlace sin cambiar su destino.
    host.append(heading, progress, state, goal, actions, feedback, footer);
    const shell = root.document.querySelector('.jr-app-shell'); // Localiza el contenedor común del módulo.
    const grid = shell?.querySelector('.jr-main-grid'); // Localiza la rejilla que contiene la evaluación del módulo.
    const evaluation = Array.from(grid?.children || []).find(card => card.querySelector('.quiz-container, .quiz-box')); // Identifica la tarjeta de evaluación sin modificar sus preguntas.
    if (grid && evaluation) {
        grid.classList.add('git-lesson-grid'); // Activa la distribución vertical de tarjetas de ancho completo.
        grid.insertBefore(host, evaluation); // Coloca la práctica inmediatamente antes de la evaluación.
    } else if (shell && !shell.contains(host)) {
        shell.append(host); // Conserva la práctica visible si el módulo no ofrece evaluación.
    }

    /** Guarda la posición actual en `localStorage` tolerando entornos con almacenamiento restringido. */
    function save() {
        // Storage guarda cadenas; JSON.stringify conserva el número como dato serializable y el catch mantiene la práctica en memoria.
        try { root.localStorage.setItem(key, JSON.stringify(position)); } catch { /* Mantiene la sesión actual. */ }
    }

    /** Muestra la evidencia del último paso superado junto con el objetivo del siguiente. */
    function render() {
        // Si hay pasos superados muestra el estado del último paso; en caso contrario muestra el estado inicial.
        progress.textContent = position + ' de ' + scenario.steps.length + ' pasos completados'; // Refleja el avance real sin depender del color.
        state.textContent = 'Estado: ' + (position ? scenario.steps[position - 1][2] : scenario.initial);
        // Obtiene el siguiente paso pendiente (o `undefined` si ya se completó todo).
        const step = scenario.steps[position];
        // Actualiza el objetivo visible o declara la competencia verificada al completar los 3 pasos.
        goal.textContent = step ? step[0] : 'Competencia verificada: práctica completada.';
        // Deshabilita los botones de decisión cuando la práctica ya terminó para evitar clics redundantes.
        actions.querySelectorAll('button').forEach(button => { button.disabled = !step; });
    }

    // map extrae las etiquetas de ambos arreglos, ... combina los resultados y Set conserva solo la primera aparición de cada texto.
    const labels = new Set([...scenario.steps.map(step => step[1]), ...scenario.distractors.map(option => option[0])]);
    // Crea un botón interactivo por cada decisión disponible en el escenario.
    for (const label of labels) {
        // Crea el botón con la etiqueta textual de la operación.
        const button = element('button', label);
        // Evita comportamiento de submit por defecto.
        button.type = 'button';
        // Al hacer clic, evalúa la decisión, actualiza estado, guarda progreso y re-renderiza la interfaz.
        button.addEventListener('click', () => {
            // Calcula la nueva posición y mensaje usando la función pura `advance`.
            const result = advance(scenario, position, label);
            // Actualiza el contador de progreso en memoria.
            position = result.position;
            // Muestra la retroalimentación pedagógica del intento.
            feedback.textContent = result.message;
            // Persiste el nuevo avance en `localStorage`.
            save();
            // Refresca el estado, objetivo y estado habilitado de los botones.
            render();
            // Al deshabilitar las decisiones finales, lleva el foco a la próxima práctica o al control de reinicio.
            if (position === scenario.steps.length) (related || reset).focus();
        });
        // Añade el botón al contenedor de acciones.
        actions.append(button);
    }
    // Permite reiniciar la práctica a cero en cualquier momento.
    reset.addEventListener('click', () => {
        // Restablece el índice de pasos completados a 0.
        position = 0;
        // Informa al estudiante que el escenario volvió al punto de partida.
        feedback.textContent = 'Estado inicial restaurado.';
        // Persiste el reinicio en `localStorage`.
        save();
        // Actualiza la vista con el estado inicial y habilita nuevamente los botones.
        render();
    });
    // Renderiza la vista inicial al cargar la página.
    render();
})(globalThis);

