/**
 * Propósito: Simulador de flujo de trabajo colaborativo y de entrega continua para los proyectos 04 y 06.
 * Responsabilidades: Modelar transiciones con control de roles (`Líder`, `Autor`, `Revisor`,
 * `Responsable de entrega`), validar precondiciones de ramas/PR/CI/tags/releases/hotfix, reconstruir
 * sesiones desde `localStorage` (`replay`) y renderizar el tablero interactivo en `[data-git-workflow]`.
 * Dependencias: `CursoGit` (`./git-simulator.js`), DOM (`[data-git-workflow]`) y `localStorage`.
 * Nota: Dos vistas del mismo ciclo simulado: colaboración (`team`) y entrega.
 */
(function (root) {
    // Activa el modo estricto para evitar variables implícitas.
    'use strict';
    // Carga el simulador base de Git desde Node (pruebas) o desde `window.CursoGit` (navegador).
    const git = typeof module === 'object' && module.exports ? require('./git-simulator.js') : root.CursoGit;
    /** Crea el estado inicial limpio del tablero de flujo de trabajo y su repositorio interno. */
    const initial = () => ({
        repo: git.initial(), issue: null, branch: null, remote: null, tracking: null, pr: null,
        check: 'pendiente', review: 'pendiente', conversation: null, release: null, tags: {}, log: [],
        strategy: 'GitHub Flow', issueNumber: 0, issues: [], hotfix: false, tagForIssue: null, releases: []
    });
    // La tabla concentra quién puede ejecutar cada transición y también alimenta el selector de la interfaz.
    const roles = {
        strategy: 'Líder', init: 'Líder', issue: 'Líder', activate: 'Líder', assign: 'Líder', branch: 'Autor', edit: 'Autor',
        stage: 'Autor', commit: 'Autor', push: 'Autor', fetch: 'Autor', request: 'Autor',
        changes: 'Revisor', reply: 'Autor', approve: 'Revisor', ci: 'Líder',
        merge: 'Líder', tag: 'Responsable de entrega', release: 'Responsable de entrega',
        rollback: 'Responsable de entrega', hotfix: 'Responsable de entrega'
    };
    // Etiquetas legibles que se muestran en el `<select>` de acciones y en el historial de actividad.
    const titles = {
        strategy: 'Elegir estrategia de ramas', init: 'Inicializar repositorio', issue: 'Crear issue',
        activate: 'Activar issue pendiente por número',
        assign: 'Asignar issue al autor', branch: 'Abrir rama de tarea', edit: 'Editar app.js',
        stage: 'Preparar app.js', commit: 'Confirmar snapshot', push: 'Publicar rama simulada', fetch: 'Actualizar referencias',
        request: 'Abrir pull request', changes: 'Solicitar cambios con comentario', reply: 'Responder y cerrar conversación',
        approve: 'Aprobar revisión', ci: 'Ejecutar verificación simulada', merge: 'Integrar a main',
        tag: 'Etiquetar revisión comprobada', release: 'Publicar lanzamiento simulado', rollback: 'Volver al artefacto anterior',
        hotfix: 'Abrir ciclo de hotfix'
    };
    /**
     * Simula una acción y comprueba sus permisos y dependencias antes de publicar el estado nuevo.
     * @param {object} state Repositorio, cola de issues y datos de revisión.
     * @param {{role: string, action: string, value?: string}} request Acción y dato del formulario.
     * @param {boolean} replaying Permite recuperar etiquetas antiguas al reconstruir una sesión.
     * @returns {{ok: boolean, state: object, message: string}} Resultado de la transición.
     */
    function operate(state, { role, action, value = '' }, replaying = false) {
        // Helper local para devolver el estado intacto junto con un mensaje de error claro.
        const fail = message => ({ ok: false, state, message });
        // Verifica que la acción exista en `titles` y que el rol seleccionado tenga permiso para ejecutarla.
        if (roles[action] !== role || !Object.hasOwn(titles, action)) return fail('Selecciona la acción y el rol que tiene autoridad para ella.');
        // Limita la entrada opcional a cadenas de hasta 500 caracteres para evitar abusos en memoria/DOM.
        if (typeof value !== 'string' || value.length > 500) return fail('La entrada debe tener como máximo 500 caracteres.');
        // Las operaciones construyen una copia profunda; si falla un requisito, el llamador conserva el original.
        const next = structuredClone(state);
        /** Reinicia los campos del ciclo activo al cambiar o iniciar un issue. */
        function startIssue(issue) {
            Object.assign(next, {
                issue, branch: null, remote: null, tracking: null, pr: null,
                check: 'pendiente', review: 'pendiente', conversation: null, tagForIssue: null
            });
        }
        // El modelo Git calcula el efecto; el flujo decide en qué momento y con qué rol permite pedirlo.
        const gitCommand = command => {
            // Envía la orden al modelo Git local y recibe un estado independiente para esta acción.
            const result = git.execute(next.repo, command);
            // Si el modelo rechaza el paso, conserva su mensaje y deja el borrador sin cambios.
            if (!result.ok) return result.message;
            // Solo se incorpora el repositorio devuelto por una orden exitosa.
            next.repo = result.state;
            // Null indica que el paso no produjo un error de Git simulado.
            return null;
        };
        // Almacena el primer mensaje de error devuelto por el simulador Git subyacente.
        let error;
        // La estrategia determina los nombres y los roles durante el primer ciclo del ejercicio.
        if (action === 'strategy') {
            // Permite elegir flujo de ramas únicamente antes de inicializar el repositorio.
            if (next.repo.initialized || !['GitHub Flow', 'Git Flow', 'Trunk-Based'].includes(value)) {
                // Bloquea el primer paso si aún falta elegir el tipo de flujo.
                return fail('Elige una estrategia antes de iniciar el ejercicio.');
            }
            // Guarda la estrategia seleccionada (`GitHub Flow`, `Git Flow` o `Trunk-Based`).
            next.strategy = value;
        } else if (action === 'init') {
            // Impide reinicializar si el repositorio ya fue creado.
            if (next.repo.initialized) return fail('El repositorio ya existe.');
            // Inicializa el repo, prepara archivos base y crea el primer commit `chore: base`.
            error = gitCommand('git init') || gitCommand('git add .') || gitCommand('git commit -m "chore: base"');
            // Registra la versión inicial `v1.0.0` como entrega activa y etiqueta el commit base.
            next.release = { active: 'v1.0.0', notes: 'Versión base' };
            next.releases.push(next.release);
            next.tags['v1.0.0'] = git.head(next.repo);
        } else if (action === 'issue') {
            // Exige repositorio iniciado y descripción no vacía para crear un issue.
            if (!next.repo.initialized || !value.trim()) return fail('Inicia el repositorio y describe el criterio del issue.');
            // Incrementa el número correlativo y agrega el issue a la cola.
            next.issueNumber += 1;
            // Asigna una identidad al issue y deja su base pendiente hasta que se asigne la tarea.
            const issue = { id: next.issueNumber, text: value.trim(), assigned: false, closed: false, base: null };
            next.issues.push(issue);
            // Si no había ningún issue activo, selecciona este automáticamente.
            if (!next.issue) next.issue = issue;
        } else if (action === 'activate') {
            // Busca un issue abierto cuyo número coincida con `value` y no sea el actualmente activo.
            const issue = next.issues.find(candidate => String(candidate.id) === value.trim() && !candidate.closed);
            // Solo se puede asignar una tarea disponible desde main, con el ciclo anterior integrado si ya existía.
            if (!issue || (next.branch && !next.pr?.merged) || next.repo.branch !== 'main' ||
                issue.id === next.issue?.id) return fail('Selecciona otro issue pendiente y termina primero cualquier rama activa.');
            // Limpia los campos de rama/PR/revisión del ciclo previo y activa el nuevo issue.
            startIssue(issue);
        } else if (action === 'assign') {
            // Requiere un issue activo que aún no haya sido asignado al autor.
            if (!next.issue || next.issue.assigned) return fail('No hay issue sin asignar.');
            // Registra la asignación antes de abrir una rama para que exista un issue vinculado.
            next.issue.assigned = true;
        } else if (action === 'branch') {
            // Exige issue asignado y ausencia de rama activa previa para esa tarea.
            if (!next.issue?.assigned || next.branch) return fail('Asigna el issue antes de crear su rama.');
            // Registra el commit base para calcular luego el rango de commits del PR y el SemVer.
            next.issue.base = git.head(next.repo);
            // Elige el prefijo de rama según hotfix o estrategia (`feature` en Git Flow, `feat` en el resto).
            const prefix = next.hotfix ? 'hotfix' : next.strategy === 'Git Flow' ? 'feature' : 'feat';
            // Combina el prefijo de la estrategia con el número de issue para identificar el trabajo.
            next.branch = prefix + '/issue-' + next.issue.id;
            // Crea y activa esa referencia en el repositorio local antes de empezar las ediciones.
            error = gitCommand('git switch -c ' + next.branch);
        } else if (action === 'edit') {
            // Solo permite editar `app.js` mientras el repositorio esté posicionado en la rama de tarea.
            if (!next.branch || next.repo.branch !== next.branch || !value.trim()) return fail('Edita contenido en la rama de tarea activa.');
            // La edición cambia el archivo en disco. La acción stage lo incorporará al índice por separado.
            next.repo = git.edit(next.repo, 'app.js', value);
        } else if (action === 'stage') {
            // Prepara `app.js` en el índice si la rama de tarea está activa.
            error = next.repo.branch === next.branch && next.branch ? gitCommand('git add app.js') : 'Activa la rama de tarea.';
        } else if (action === 'commit') {
            // Exige formato Conventional Commit (`feat:` o `fix:`) en una sola línea sobre la rama de tarea.
            if (!next.branch || next.repo.branch !== next.branch || !/^(feat|fix)(?:\([a-z0-9-]+\))?!?: [^"\r\n]+$/.test(value)) {
                // Un mensaje inválido o una rama equivocada mantienen la tarea en el estado previo.
                return fail('Usa un mensaje feat: o fix: de una línea en la rama activa.');
            }
            // Confirma únicamente lo que ya se encuentra listo en el índice del simulador.
            error = gitCommand('git commit -m "' + value + '"');
        } else if (action === 'push') {
            // Verifica que exista al menos un commit `feat`/`fix` nuevo respecto a la base y distinto del último push.
            if (!next.branch || next.repo.branch !== next.branch || next.pr?.merged || git.head(next.repo) === next.issue.base
                    || !git.history(next.repo).some(commit => /^(feat|fix)/.test(commit.message)) ||
                    git.head(next.repo) === next.remote) return fail('Confirma un cambio nuevo antes de publicar.');
            // Al publicar un commit nuevo, reinicia revisión y CI porque los resultados previos quedaron obsoletos.
            next.remote = git.head(next.repo);
            // Un push nuevo invalida la aprobación porque el revisor vio otro snapshot.
            next.review = 'pendiente';
            // El resultado previo de CI perdió vigencia por el mismo cambio de SHA.
            next.check = 'pendiente';
            // Si ya existía un PR abierto, actualiza su punta al nuevo commit publicado.
            if (next.pr) next.pr.tip = next.remote;
        } else if (action === 'fetch') {
            // Actualiza la referencia local descargada (`tracking`) solo si ya hay un commit publicado en remoto.
            if (!next.remote) return fail('Todavía no hay una referencia publicada.');
            // Fetch guarda localmente la revisión publicada y deja intacto el directorio de trabajo.
            next.tracking = next.remote;
        } else if (action === 'request') {
            // Abre un PR sobre el snapshot publicado en `next.remote` si aún no existe uno.
            if (!next.remote || next.pr) return fail('Publica la rama antes de abrir un PR.');
            // El PR simulado comienza en la punta publicada y todavía no está integrado.
            next.pr = { tip: next.remote, merged: false };
        } else if (action === 'changes') {
            // El revisor registra una solicitud de cambios vinculada a la punta actual del PR (`next.pr.tip`).
            if (!next.pr || next.pr.merged || !value.trim()) return fail('Comenta un PR abierto y describe el cambio requerido.');
            // Conserva el texto y el SHA del comentario para exigir respuesta sobre una revisión posterior.
            next.conversation = { text: value.trim(), tip: next.pr.tip, reply: null };
            // El estado de la revisión refleja que el autor tiene cambios que atender.
            next.review = 'cambios solicitados';
        } else if (action === 'reply') {
            // El autor solo puede responder después de publicar un commit más nuevo que el comentado (`tip !== conversation.tip`).
            if (!next.conversation || next.conversation.reply || next.pr.tip === next.conversation.tip || !value.trim()) {
                // La respuesta requiere otra revisión publicada y una explicación, no solo prometer cambios.
                return fail('Publica un commit nuevo y explica cómo atendiste la solicitud.');
            }
            // Guarda el texto de la respuesta ligado a la conversación que la motivó.
            next.conversation.reply = value.trim();
        } else if (action === 'approve') {
            // Impide aprobar si el PR está cerrado o si hay una conversación abierta sin respuesta del autor.
            if (!next.pr || next.pr.merged || (next.conversation && !next.conversation.reply)) return fail('El PR requiere una respuesta y revisión.');
            // La aprobación se asocia a la punta actual y se reiniciará ante otro push.
            next.review = 'aprobado';
        } else if (action === 'ci') {
            // La comprobación necesita un PR abierto para identificar la revisión a leer.
            if (!next.pr || next.pr.merged) return fail('Abre un PR con un snapshot publicado.');
            // CI lee exclusivamente la revisión publicada del PR y no borradores locales sin subir.
            const content = git.snapshot(next.repo, next.pr.tip)['app.js'] || '';
            // Exige `const version = 2;` (y además `const estable = true;` en hotfix) y ausencia de `TODO`.
            const required = next.hotfix ? 'const estable = true;' : 'const version = 2;';
            // El resultado describe el requisito concreto de esta simulación y no ejecuta el contenido de app.js.
            next.check = /\bTODO\b/.test(content) || !content.includes(required) || !content.includes('const version = 2;')
                ? 'falló: requiere ' + required + ' sin TODO' : 'correcto';
        } else if (action === 'merge') {
            // Exige rama protegida: punta sincronizada con PR, revisión aprobada, CI correcto y conversación resuelta.
            if (!next.pr || next.pr.merged || next.pr.tip !== git.head(next.repo) || next.review !== 'aprobado' ||
                next.check !== 'correcto' || (next.conversation && !next.conversation.reply)) {
                // Una revisión incompleta no cambia main: falta asociar aprobación, conversación y CI al mismo SHA.
                return fail('Main está protegida. Verifica el snapshot publicado, la revisión, la conversación y el check.');
            }
            // Integra hacia `main` con `--no-ff`, marca el PR como integrado y cierra el issue vinculado.
            error = gitCommand('git switch main') || gitCommand('git merge --no-ff ' + next.branch);
            // Con el merge exitoso el tablero deja de aceptar nuevas acciones sobre este PR.
            next.pr.merged = true;
            // La tarea se cierra al completar la integración que resolvió su issue.
            next.issue.closed = true;
        } else if (action === 'tag') {
            // Solo la revisión integrada puede etiquetarse, una vez por entrega.
            if (!next.pr?.merged || next.tagForIssue) return fail('Integra el PR antes de etiquetar y añade solo un tag por entrega.');
            // Sigue la cadena de padres entre el PR y su base para decidir el incremento SemVer adecuado.
            const changes = [];
            // Sigue los primeros padres del trabajo hasta su base para considerar solo los mensajes de esta tarea.
            for (let id = next.pr.tip; id && id !== next.issue.base; id = next.repo.commits[id].parent) {
                changes.push(next.repo.commits[id].message);
            }
            // at(-1) obtiene la última entrega, slice retira v, split separa los componentes y map(Number) los convierte antes de aplicar aritmética SemVer.
            const [major, minor, patch] = next.releases.at(-1).active.slice(1).split('.').map(Number);
            // La ruptura se marca en la cabecera, después del tipo y el ámbito opcional. La puntuación de la descripción no cuenta.
            const majorTag = 'v' + (major + 1) + '.0.0';
            const appropriate = changes.some(message => /^(feat|fix)(?:\([a-z0-9-]+\))?!: /.test(message)) ? majorTag
                : changes.some(message => message.startsWith('feat')) ? 'v' + major + '.' + (minor + 1) + '.0'
                    : 'v' + major + '.' + minor + '.' + (patch + 1);
            // Conserva etiquetas antiguas ya emitidas con la regla anterior al leer sesiones guardadas.
            const previousMajor = replaying && value === majorTag && changes.some(message => message.includes('!:'));
            if ((value !== appropriate && !previousMajor) || next.tags[value]) return fail('La etiqueta esperada según los commits de la tarea es ' + appropriate + '.');
            next.tags[value] = git.head(next.repo);
            // Guarda la etiqueta asociada al issue para que la fase de publicación use la revisión correcta.
            next.tagForIssue = value;
        } else if (action === 'release') {
            // La release toma la etiqueta de esta tarea ya validada en la fase anterior.
            const tag = next.tagForIssue;
            // Verifica que la etiqueta exista, sea nueva y tenga notas visibles para quien reciba la entrega.
            if (!tag || !value.trim() || next.releases.some(release => release.active === tag)) {
                // El rechazo conserva el historial de entregas y pide identificar la versión con sus notas.
                return fail('Verifica el tag e incluye notas para una entrega nueva.');
            }
            // Conserva el nombre de la release activa y el texto que la describe.
            next.release = { active: tag, notes: value.trim() };
            next.releases.push(next.release);
        } else if (action === 'rollback') {
            // findIndex obtiene la posición de la entrega activa; devuelve -1 cuando no hay coincidencia.
            const position = next.releases.findIndex(release => release.active === next.release?.active);
            // El historial de releases debe contener una entrega anterior disponible para activar.
            if (position <= 0) return fail('Publica primero una nueva versión que puedas revertir.');
            // Cambia qué artefacto queda activo. Los commits y tags siguen disponibles para auditoría.
            next.release = { active: next.releases[position - 1].active, notes: 'Artefacto anterior restaurado; historial conservado.' };
        } else if (action === 'hotfix') {
            // Hotfix necesita una entrega estable de referencia y un árbol en la rama principal.
            if (!next.tagForIssue || next.releases.at(-1).active !== next.tagForIssue || next.repo.branch !== 'main') {
                // La práctica exige cerrar el ciclo anterior antes de abrir la corrección urgente.
                return fail('Completa la entrega anterior antes de abrir un ciclo de corrección.');
            }
            startIssue(null);
            // Marca el nuevo ciclo para cambiar los requisitos del check y el prefijo de rama.
            next.hotfix = true;
        }
        // Un error del modelo impide publicar el resto del borrador de la operación.
        if (error) return fail(error);
        // La comprobación de CI añade su resultado al mensaje para distinguir fallo técnico de acción inválida.
        const message = titles[action] + (action === 'ci' ? ' · ' + next.check : '');
        next.log.push(role + ' · ' + message);
        // Devuelve el tablero y su historial ya actualizados como una sola transición.
        return { ok: true, state: next, message };
    }

    /**
     * Restaura el tablero a partir de acciones que siguen siendo válidas.
     * @param {string|null} raw Registro JSON recuperado del almacenamiento.
     * @returns {{state: object, journal: object[]}} Estado reconstruido y acciones aceptadas.
     */
    function replay(raw) {
        // Parte siempre desde un estado limpio inicial.
        let state = initial();
        // Bitácora depurada con las acciones que superaron la validación al reproducirse.
        const journal = [];
        // Aísla el acceso al almacenamiento local para conservar el funcionamiento aunque el navegador lo bloquee.
        try {
            // Parsea el JSON guardado en `localStorage`.
            const saved = JSON.parse(raw);
            // Acepta solo arreglos de hasta 100 comandos para evitar bloqueos por registros alterados.
            if (Array.isArray(saved) && saved.length <= 100) {
                // Reconstruye el tablero aplicando las acciones guardadas en el orden original.
                for (const command of saved) {
                    // Ignora entradas nulas o que no sean objetos.
                    if (!command || typeof command !== 'object') continue;
                    // Extrae solo los tres campos que entiende el validador de acciones del flujo.
                    const { role, action, value } = command;
                    // Exige tipos válidos en rol y acción antes de intentar aplicar la transición.
                    if (typeof action !== 'string' || typeof role !== 'string') continue;
                    // Copia la forma mínima de la operación para no persistir propiedades que no usa el modelo.
                    const entry = { role, action, value };
                    // Revalida el paso y permite recuperar entregas antiguas emitidas con la regla previa de SemVer.
                    const result = operate(state, entry, true);
                    // Solo agrega acciones que siguen siendo válidas según las reglas actuales.
                    if (result.ok) { state = result.state; journal.push(entry); }
                }
            }
        } catch { /* Recupera el estado inicial ante JSON corrupto. */ }
        // Devuelve el estado reconstruido y la bitácora válida resultante.
        return { state, journal };
    }

    // Expone las funciones puras en CommonJS para pruebas unitarias en Node.js.
    if (typeof module === 'object' && module.exports) module.exports = { initial, operate, replay };
    // Si no existe `document` (entorno Node), finaliza antes de inicializar la interfaz.
    if (!root.document) return;
    // Busca el contenedor del simulador de flujo de trabajo en la página.
    const host = document.querySelector('[data-git-workflow]');
    // Se puede cargar el módulo para pruebas o vistas que no contienen este tablero.
    if (!host) return;
    // Determina si la vista corresponde al modo de colaboración en equipo (`team`) o al flujo de entrega.
    const collaboration = host.dataset.gitWorkflow === 'team';
    // Clave de almacenamiento local específica para cada variante de vista.
    const key = 'curso_git_workflow_v1_' + host.dataset.gitWorkflow;
    // null representa la ausencia de una sesión persistida y permite reconstruir el estado inicial.
    let stored = null;
    // Lee el historial de acciones persistido sin fallar si el navegador restringe `localStorage`.
    try { stored = localStorage.getItem(key); } catch {}
    // Reconstruye el estado actual validando cada entrada guardada.
    let { state, journal } = replay(stored);

    /** Crea un elemento HTML con contenido de texto plano (`textContent`). */
    function element(tag, text) {
        // Construye el tipo de elemento solicitado por el renderizador sin interpretar HTML.
        const node = document.createElement(tag);
        // Asigna la etiqueta al nodo como texto literal, incluso si contiene caracteres de marcado.
        node.textContent = text;
        // Devuelve el control antes de insertarlo para asociarle atributos o acciones.
        return node;
    }

    /** Envuelve un control de formulario dentro de su `<label>` accesible. */
    function field(label, control) {
        // La etiqueta visible describe el control y le da un nombre accesible al envolverlo.
        const wrapper = element('label', label + ' ');
        // Al envolver el control, el navegador asocia su etiqueta sin necesitar un identificador adicional.
        wrapper.append(control);
        // Entrega la etiqueta completa para mantener nombre y control juntos en el formulario.
        return wrapper;
    }

    // Construye los controles del formulario del simulador.
    const form = document.createElement('form');
    // Crea el selector del participante que realizará la siguiente operación simulada.
    const role = document.createElement('select');
    // Crea el selector de la acción que se incorporará al flujo colaborativo.
    const action = document.createElement('select');
    // Crea el campo que permite indicar el argumento de la acción elegida.
    const value = document.createElement('input');
    // Limita la longitud en el DOM en coherencia con la validación de `operate`.
    value.maxLength = 500;
    // Evita sugerencias antiguas al escribir comandos, notas o contenido para un issue distinto.
    value.autocomplete = 'off';
    // Párrafo de estado accesible para anunciar resultados de acciones.
    const status = element('p', '');
    // La región de estado anuncia el resultado de cada acción sin obligar a cambiar el foco del formulario.
    status.setAttribute('role', 'status');
    // Bloque `<pre>` que muestra el resumen completo del tablero y el historial.
    const summary = element('pre', '');
    // Identifica el resumen textual para distinguirlo de la retroalimentación de una acción concreta.
    summary.setAttribute('aria-label', 'Estado e historial del proyecto');
    // Botones de envío y reinicio explícito.
    const submit = element('button', 'Aplicar acción');
    // El reinicio constituye una acción separada de la ejecución del formulario.
    const reset = element('button', 'Reiniciar escenario');
    // Un botón de tipo button evita que reiniciar dispare la acción seleccionada.
    reset.type = 'button';
    // Object.values recupera los autores de las acciones y Set evita repetir una misma opción cuando varias acciones comparten rol.
    for (const author of new Set(Object.values(roles))) role.append(new Option(author, author));
    // La comparación de políticas tiene su simulador propio; se conserva la acción en `replay`
    // para poder restaurar los registros creados con la interfaz anterior.
    const hidden = collaboration ? new Set(['strategy', 'tag', 'release', 'rollback', 'hotfix']) : new Set(['activate', 'strategy']);
    // Agrega al `<select>` únicamente las acciones visibles en la vista activa.
    for (const name of Object.keys(roles)) {
        // Omite acciones que el escenario actual no ofrece para reducir las decisiones ajenas a su objetivo.
        if (!hidden.has(name)) action.append(new Option(titles[name], name));
    }

    /** Renderiza el resumen textual del repositorio, PR, CI, tags, entrega y últimas acciones. */
    function render() {
        // Lee los commits alcanzables de la rama activa para describir el estado del tablero.
        const history = git.history(state.repo);
        // Los datos de issues, conversaciones y commits pueden contener texto escrito por el estudiante; `textContent` lo mantiene seguro.
        summary.textContent = [
            ...(collaboration ? ['Tablero de issues: ' + (state.issues.map(issue => '#' + issue.id + ' ' + issue.text + ' [' +
                (issue.closed ? 'cerrado' : issue.id === state.issue?.id ? 'activo' : 'pendiente') + ']').join(' · ') || '(vacío)')] : []),
            'Issue: ' + (state.issue ? state.issue.text + (state.issue.closed ? ' (cerrado)' : state.issue.assigned ? ' (asignado)' : '') : 'sin crear'),
            'HEAD: ' + (state.repo.branch || '(detached)') + ' · ' + (git.head(state.repo) || '(sin commit)'),
            'Índice: ' + Object.keys(state.repo.index).join(', ') + ' · Cambios: ' + (git.status(state.repo).join(', ') || 'ninguno'),
            'Rama publicada: ' + (state.remote || 'ninguna') + ' · Referencia descargada: ' + (state.tracking || 'ninguna'),
            'PR: ' + (state.pr ? state.pr.merged ? 'integrado' : 'abierto' : 'sin PR') + ' · Revisión: ' + state.review + ' · CI: ' + state.check,
            'Conversación: ' + (state.conversation ? state.conversation.text + ' · ' + (state.conversation.reply || 'pendiente') : 'ninguna'),
            'Historial: ' + history.map(commit => commit.id + ' ' + commit.message +
                ' [' + [commit.parent, commit.mergeParent].filter(Boolean).join(', ') + ']').join(' → '),
            ...(!collaboration ? ['Flujo de entrega: rama corta, revisión y CI · Tags: ' + Object.keys(state.tags).join(', '),
                'Entrega activa: ' + (state.release ? state.release.active + ' · ' + state.release.notes : 'pendiente'),
                'Ciclo: ' + (state.hotfix ? 'hotfix. CI exige const estable = true;' : 'entrega. CI exige const version = 2;')] : []),
            'Actividad:', ...state.log.slice(-12)
        ].join('\n');
    }

    /** Persiste la bitácora de acciones válidas en `localStorage`. */
    function save() {
        // Guarda el diario de acciones y avisa si el navegador solo permite conservarlo durante la sesión.
        try { localStorage.setItem(key, JSON.stringify(journal)); } catch { status.textContent += ' El progreso solo quedó en esta sesión.'; }
    }

    // Ensambla el formulario y lo inserta junto con el resumen y el estado en el contenedor principal.
    form.append(field('Rol', role), field('Acción', action), field('Dato opcional', value), submit, reset);
    // Monta controles, información del repositorio y región viva en el orden de uso.
    host.append(form, summary, status);
    // Maneja cada transición enviada desde el formulario.
    form.addEventListener('submit', event => {
        // Cancela el envío HTML: las transiciones del tablero se calculan localmente sin enviar datos a GitHub.
        event.preventDefault();
        // Acota el diario a 100 operaciones aceptadas para limitar el tamaño persistido y el trabajo de reconstrucción al recargar.
        if (journal.length >= 100) { status.textContent = 'Escenario lleno. Reinicia para repetir la práctica.'; return; }
        // Construye la entrada con rol, acción y dato opcional.
        const entry = { role: role.value, action: action.value, value: value.value };
        // operate valida el permiso del rol, los prerrequisitos del flujo y la transición Git antes de devolver un nuevo estado.
        const result = operate(state, entry);
        // Informa al usuario el resultado de la operación.
        status.textContent = result.message;
        // Una acción rechazada solo comunica el motivo; no entra al diario ni altera las referencias del repositorio simulado.
        if (!result.ok) return;
        // Aplica el nuevo estado, guarda la acción en el diario, limpia el campo y actualiza vista.
        state = result.state;
        // Registra exclusivamente acciones aceptadas para reconstruir la sesión validando de nuevo cada transición.
        journal.push(entry);
        // Limpia el argumento para evitar reutilizar accidentalmente el dato de la acción anterior.
        value.value = '';
        // Persiste la bitácora aceptada antes de actualizar el resumen visible del tablero.
        save();
        // Vuelve a representar el estado resultante; el DOM no es la fuente de verdad del repositorio.
        render();
    });
    // Reinicia el escenario y vacía la bitácora persistida.
    reset.addEventListener('click', () => {
        // Recrea el repositorio simulado inicial para abandonar las decisiones de esta sesión.
        state = initial();
        // Vacía el historial en el mismo arreglo que se utiliza al preparar la persistencia.
        journal.length = 0;
        // Confirma que el tablero volvió al estado inicial, sin presentar el reinicio como una entrega aprobada.
        status.textContent = 'Escenario reiniciado.';
        save();
        render();
    });
    // Pinta el estado inicial o restaurado al cargar el script.
    render();
})(globalThis);
