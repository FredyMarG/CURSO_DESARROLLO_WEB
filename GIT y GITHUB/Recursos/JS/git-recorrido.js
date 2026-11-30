/*
 * Módulo compartido: git-recorrido.js
 * Propósito: registrar el último módulo visitado en Git y GitHub, migrar datos históricos en localStorage
 *   hacia las rutas canónicas actuales sin pérdida ni colisiones, y mostrar el estado de evaluaciones.
 * Responsabilidades:
 *   1. Traducir rutas históricas de módulos, ejercicios, proyectos y evaluación final a rutas canónicas.
 *   2. Migrar claves históricas en curso_web_progress, curso_web_last_module y curso_git_ultimo_modulo de forma idempotente.
 *   3. Conservar intacto el progreso de otros cursos (HTML y CSS, JavaScript, Node.js) y datos válidos existentes.
 *   4. Actualizar el enlace de reanudación [data-git-resume] y los estados [data-git-assessment-result] en el DOM.
 * Dependencias: atributos data-git-module, data-git-resume, data-course-progress y data-git-assessment-result.
 */
(function (root) {
    // Activa el modo estricto para evitar variables globales implícitas o errores silenciosos.
    'use strict';

    // Clave donde se persiste la ruta del último módulo visitado dentro del curso Git y GitHub.
    const resumeKey = 'curso_git_ultimo_modulo';

    // Mapa centralizado que traduce todas las rutas históricas retiradas a sus equivalentes canónicos actuales.
    const LEGACY_TO_CANONICAL = {
        '01. Introduccion y Configuracion/index.html': 'Fundamentos/01-introduccion-y-configuracion/index.html',
        '02. Primer Repositorio y Commits/index.html': 'Fundamentos/02-primer-repositorio-y-commits/index.html',
        '03. Repositorios Remotos y GitHub/index.html': 'Fundamentos/03-repositorios-remotos-y-github/index.html',
        '04. Ramas y Merge/index.html': 'Fundamentos/04-ramas-y-merge/index.html',
        '05. Resolucion de Conflictos/index.html': 'Intermedio/05-resolucion-de-conflictos/index.html',
        '06. Deshacer Cambios y Stash/index.html': 'Intermedio/06-deshacer-cambios-y-stash/index.html',
        '07. Rebase e Historial Limpio/index.html': 'Intermedio/07-rebase-e-historial-limpio/index.html',
        '08. Pull Requests y Colaboracion/index.html': 'Intermedio/08-pull-requests-y-colaboracion/index.html',
        '09. Flujos de Trabajo y Versionado/index.html': 'Intermedio/09-flujos-de-trabajo-y-versionado/index.html',
        '10. Git Avanzado/index.html': 'Avanzado/10-git-avanzado/index.html',
        '11. Seguridad y Buenas Practicas/index.html': 'Avanzado/11-seguridad-y-buenas-practicas/index.html',
        '12. GitHub Actions y CI/index.html': 'Avanzado/12-github-actions-y-ci/index.html',
        '13. Funcionamiento Interno/index.html': 'Avanzado/13-funcionamiento-interno/index.html',
        'Ejercicios/01. Simulador Terminal Git/index.html': 'Ejercicios/Fundamentos/03-simulador-terminal-git/index.html',
        'Ejercicios/02. Resuelve el Conflicto/index.html': 'Ejercicios/Intermedio/09-resolucion-de-conflictos/index.html',
        'Ejercicios/03. Rescate con Stash y Reset/index.html': 'Ejercicios/Intermedio/11-recuperacion-con-stash-reset-y-reflog/index.html',
        'Ejercicios/04. Rebase y Pull Request/index.html': 'Ejercicios/Intermedio/12-rebase-y-preparacion-de-pull-requests/index.html',
        'Ejercicios/05. Cherry-Pick y Git Bisect/index.html': 'Ejercicios/Avanzado/15-cherry-pick-y-git-bisect/index.html',
        'Ejercicios/06. Diagnostico e Internos Git/index.html': 'Ejercicios/Avanzado/19-diagnostico-de-staging-remoto-y-worktree/index.html',
        'Ejercicios/07. Configuración de Git/index.html': 'Ejercicios/Fundamentos/01-configuracion-de-git/index.html',
        'Ejercicios/08. Dominio del Staging Area/index.html': 'Ejercicios/Fundamentos/02-dominio-del-staging-area/index.html',
        'Ejercicios/09. Archivos Ignorados y Rastreados/index.html': 'Ejercicios/Fundamentos/04-archivos-ignorados-y-rastreados/index.html',
        'Ejercicios/12. Ramas Divergentes/index.html': 'Ejercicios/Intermedio/08-ramas-divergentes/index.html',
        'Ejercicios/13. Fetch Pull y Push/index.html': 'Ejercicios/Fundamentos/05-fetch-pull-y-push/index.html',
        'Ejercicios/14. Estrategias de Merge/index.html': 'Ejercicios/Intermedio/07-estrategias-de-merge/index.html',
        'Ejercicios/18. Investigación con Blame y Grep/index.html': 'Ejercicios/Avanzado/14-investigacion-con-blame-y-grep/index.html',
        'Ejercicios/19. Comparación de Versiones/index.html': 'Ejercicios/Fundamentos/06-comparacion-de-versiones/index.html',
        'Ejercicios/20. Conventional Commits y SemVer/index.html': 'Ejercicios/Intermedio/13-conventional-commits-y-semver/index.html',
        'Ejercicios/21. Protección de Secretos/index.html': 'Ejercicios/Avanzado/16-proteccion-de-secretos/index.html',
        'Ejercicios/22. Diagnóstico de GitHub Actions/index.html': 'Ejercicios/Avanzado/17-diagnostico-de-github-actions/index.html',
        'Ejercicios/23. Rechazo de Push/index.html': 'Ejercicios/Intermedio/10-rechazo-de-push/index.html',
        'Ejercicios/24. Objetos Internos de Git/index.html': 'Ejercicios/Avanzado/18-objetos-internos-de-git/index.html',
        'Ejercicios/evaluacion-final.html': 'Evaluaciones/avanzado.html',
        'Proyectos/02. Simulador de Git Flow/index.html': 'Proyectos/Intermedio/03-simulador-de-git-flow/index.html',
        'Proyectos/03. Inspector de .gitignore y Conventional Commits/index.html': 'Proyectos/Intermedio/02-inspector-de-gitignore-y-conventional-commits/index.html',
        'Proyectos/04. Centro de Laboratorios Git/index.html': 'Laboratorios/index.html',
        'Proyectos/05. GitHub Team Collaboration Studio/index.html': 'Proyectos/Intermedio/04-github-team-collaboration-studio/index.html',
        'Proyectos/06. Git Rescue Center/index.html': 'Proyectos/Avanzado/05-git-rescue-center/index.html',
        'Proyectos/Flujo GitHub Completo/index.html': 'Proyectos/Avanzado/06-flujo-github-completo/index.html'
    };

    /**
     * Resuelve cualquier ruta relativa o con prefijo "GIT y GITHUB/" hacia su ruta canónica dentro del curso.
     * @param {string} rutaEntrada Ruta almacenada o proveniente de data-git-module.
     * @returns {string} Ruta canónica relativa a GIT y GITHUB/ o cadena vacía si la entrada no es válida.
     */
    function resolverRutaCanonica(rutaEntrada) {
        // Rechaza valores que no sean cadenas de texto o que solo contengan espacios en blanco.
        if (typeof rutaEntrada !== 'string' || !rutaEntrada.trim()) return '';
        // Elimina espacios extremos y retira el prefijo del curso para consultar el mapa de rutas.
        const sinPrefijo = rutaEntrada.trim().replace(/^GIT y GITHUB\//, '');
        // Retorna la ruta canónica si existe en LEGACY_TO_CANONICAL; de lo contrario conserva la ruta ya limpia.
        return LEGACY_TO_CANONICAL[sinPrefijo] || sinPrefijo;
    }

    /**
     * Ejecuta la migración idempotente de registros históricos en localStorage hacia rutas canónicas.
     * Política de conservación de claves históricas:
     * - En `curso_git_ultimo_modulo` y `curso_web_last_module`, sobrescribe el valor solo si difiere de su ruta canónica.
     * - En `curso_web_progress`, fusiona el estado en la clave canónica (preservando `completed: true` ante colisiones)
     *   y elimina la clave histórica dentro de `curso_web_progress` para garantizar 0 escrituras en ejecuciones posteriores.
     * - Nunca modifica entradas de otros cursos (`HTML y CSS`, `JAVASCRIPT`, `NODE`).
     * @param {Storage} storage Objeto compatible con la interfaz Storage (`getItem`, `setItem`).
     * @returns {{migrated: number}} Cantidad de registros migrados en esta ejecución (0 si ya estaba migrado).
     */
    function migrarProgresoGit(storage) {
        // Verifica que exista un objeto de almacenamiento válido con métodos getItem y setItem.
        if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
            // Sin una interfaz de almacenamiento compatible no hay registros que migrar.
            return { migrated: 0 };
        }
        // Contador de migraciones efectivas realizadas; permanece en 0 si no hubo cambios.
        let migrated = 0;

        // El acceso a Storage puede fallar por permisos o cuota; la migración no debe impedir abrir el curso.
        try {
            // 1. Lee la clave dedicada del último módulo visitado en Git y GitHub.
            const ultimoGit = storage.getItem(resumeKey);
            // Solo procesa cadenas que pertenezcan al curso Git y GitHub.
            if (typeof ultimoGit === 'string' && ultimoGit.startsWith('GIT y GITHUB/')) {
                // Calcula la ruta canónica completa conservando el prefijo del curso.
                const canon = 'GIT y GITHUB/' + resolverRutaCanonica(ultimoGit);
                // Escribe únicamente si la ruta almacenada aún era histórica; en 2.ª ejecución canon === ultimoGit.
                if (canon !== ultimoGit) {
                    // Sustituye el valor histórico sin crear otra clave de almacenamiento.
                    storage.setItem(resumeKey, canon);
                    // Incrementa el contador solo después de una escritura que no lanzó excepción.
                    migrated += 1;
                }
            }

            // 2. Lee la clave compartida del último módulo general del portal.
            const rawPortalLast = storage.getItem('curso_web_last_module');
            // Comprueba que parezca un objeto JSON serializado antes de intentar parsearlo.
            if (typeof rawPortalLast === 'string' && rawPortalLast.trim().startsWith('{')) {
                // Aísla los errores de esta clave para que todavía se pueda migrar el mapa de progreso.
                try {
                    // JSON.parse recupera el valor serializado; el tipo y las propiedades se comprueban antes de usarlo como posición de navegación.
                    const parsed = JSON.parse(rawPortalLast);
                    // Actúa únicamente si la propiedad href existe y pertenece a GIT y GITHUB/.
                    if (parsed && typeof parsed.href === 'string' && parsed.href.startsWith('GIT y GITHUB/')) {
                        // Obtiene el href canónico equivalente.
                        const canonHref = 'GIT y GITHUB/' + resolverRutaCanonica(parsed.href);
                        // Solo actualiza si el href cambió; evita escrituras redundantes en ejecuciones repetidas.
                        if (canonHref !== parsed.href) {
                            // Spread conserva los metadatos del registro y la última propiedad href sustituye la antigua.
                            storage.setItem('curso_web_last_module', JSON.stringify({ ...parsed, href: canonHref }));
                            // Cuenta esta actualización independiente de la clave dedicada del curso.
                            migrated += 1;
                        }
                    }
                } catch {
                    // Ignora JSON corrupto en curso_web_last_module sin destruir otras claves.
                }
            }

            // 3. Lee el mapa general de progreso por página (`curso_web_progress`).
            const rawProgress = storage.getItem('curso_web_progress');
            // Verifica que sea una cadena JSON de objeto antes de parsear.
            if (typeof rawProgress === 'string' && rawProgress.trim().startsWith('{')) {
                // Un JSON de progreso inválido no debe sobrescribirse con un mapa vacío.
                try {
                    // JSON.parse convierte la cadena persistida en un diccionario de rutas; el bloque catch conserva los datos si la cadena es inválida.
                    const progress = JSON.parse(rawProgress);
                    // Valida que el resultado sea un objeto plano y no un arreglo ni null.
                    if (progress && typeof progress === 'object' && !Array.isArray(progress)) {
                        // Bandera que controla si es necesario reescribir `curso_web_progress`.
                        let changed = false;
                        // Recorre una instantánea de las entradas para mutar `progress` de forma segura.
                        for (const [key, value] of Object.entries(progress)) {
                            // Omite cualquier entrada de otros cursos (HTML y CSS, JavaScript, Node.js).
                            if (!key.startsWith('GIT y GITHUB/')) continue;
                            // Calcula la clave canónica equivalente para esta entrada de Git.
                            const canonKey = 'GIT y GITHUB/' + resolverRutaCanonica(key);
                            // Si la clave ya es canónica, no requiere migración ni escritura.
                            if (canonKey === key) continue;
                            // Consulta si ya existía un registro bajo la clave canónica (colisión).
                            const existing = progress[canonKey];
                            // Si no había registro previo válido, mueve el valor tal cual a la clave canónica.
                            if (!existing || typeof existing !== 'object') {
                                // Copia el registro histórico a su ruta vigente sin perder campos de progreso cuando no existe un registro canónico utilizable.
                                progress[canonKey] = value;
                            } else {
                                // Ante colisión, conserva las propiedades nuevas y mantiene `completed: true` si alguna lo era.
                                progress[canonKey] = {
                                    // Primero copia los datos antiguos para conservar campos que no aparezcan en el registro actual.
                                    ...value,
                                    // Las propiedades canónicas prevalecen en conflictos ordinarios.
                                    ...existing,
                                    // La finalización es acumulativa: basta un indicador verdadero en cualquiera de los registros.
                                    completed: Boolean(existing.completed || (value && value.completed))
                                };
                            }
                            // Elimina la clave histórica ya migrada para evitar re-procesarla y garantizar 0 escrituras en la 2.ª ejecución.
                            delete progress[key];
                            // Marca que el diccionario cambió y suma una migración efectiva.
                            changed = true;
                            migrated += 1;
                        }
                        // Persiste `curso_web_progress` únicamente si al menos una clave histórica fue migrada.
                        if (changed) {
                            storage.setItem('curso_web_progress', JSON.stringify(progress));
                        }
                    }
                } catch {
                    // Ignora JSON corrupto en curso_web_progress sin alterar otras claves válidas.
                }
            }
        } catch {
            // Protege contra errores de cuota o acceso restringido a storage.
        }

        // Devuelve el total de migraciones aplicadas para verificación programática.
        return { migrated };
    }

    // Expone las funciones puras en Node.js para ejecutar pruebas reales de migración (H-046 y H-051).
    if (typeof module === 'object' && module.exports) {
        // Node.js importa estas funciones sin crear elementos HTML ni acceder al almacenamiento del navegador.
        module.exports = { LEGACY_TO_CANONICAL, resolverRutaCanonica, migrarProgresoGit };
    }

    // Si se carga fuera de navegador (sin document), termina después de exportar la API de migración.
    if (!root.document) return;

    // El botón inicial comparte la fuente del editor, sin repetir el ejemplo en el HTML.
    const initialPreset = root.document.querySelector('[data-git-initial-example]');
    // El motor de diapositivas usa este atributo al pulsar el preset o restaurarlo.
    // Busca el editor por separado: una vista sin editor no debe interrumpir la reanudación.
    const labEditor = root.document.getElementById('labEditor');
    // Copia el ejemplo únicamente cuando ambos elementos existen en la vista actual.
    if (initialPreset && labEditor) initialPreset.dataset.code = labEditor.defaultValue;

    // Lee el identificador del módulo actual desde el atributo data-git-module del elemento <body>.
    const moduleId = root.document.body.dataset.gitModule;

    // La lectura y escritura del progreso son opcionales: los enlaces funcionan incluso sin almacenamiento.
    try {
        // Ejecuta la migración de claves históricas al cargar cualquier página del curso.
        migrarProgresoGit(root.localStorage);

        // Si la página actual pertenece a un módulo del curso, guarda su identificador canónico en localStorage.
        if (moduleId) {
            // Guarda una ruta canónica relativa al portal: así Continuar no depende del directorio desde el que se abrió el módulo.
            root.localStorage.setItem(resumeKey, 'GIT y GITHUB/' + resolverRutaCanonica(moduleId + '/index.html'));
        }

        // Busca el enlace de reanudación en el índice principal del curso Git y GitHub.
        const resume = root.document.querySelector('[data-git-resume]');
        // Solo el índice que contiene el enlace de reanudación necesita buscar una tarjeta de destino.
        if (resume) {
            // Inicializa la ruta de respaldo proveniente del portal principal.
            let portalHref = '';
            // Si el último enlace del portal no es JSON válido, usa únicamente el registro dedicado de Git.
            try {
                // Lee el último módulo general del portal y extrae su propiedad href si existe.
                portalHref = JSON.parse(root.localStorage.getItem('curso_web_last_module') || 'null')?.href || '';
            } catch {
                // Si el JSON del portal está corrupto, continúa sin respaldo.
                portalHref = '';
            }
            // Prioriza la clave dedicada de Git; si está vacía, recurre al último enlace del portal.
            const last = root.localStorage.getItem(resumeKey) || portalHref;
            // Resuelve la ruta canónica relativa al índice del curso para compararla con las tarjetas.
            const currentPath = resolverRutaCanonica(last);

            // Convierte la NodeList de tarjetas con progreso en un arreglo estándar.
            const cards = [...root.document.querySelectorAll('[data-course-progress]')];
            // find devuelve la primera tarjeta cuya clave de progreso o ruta de enlace coincide con la última visita, o undefined si ya no existe.
            const match = cards.find(card => card.dataset.courseProgress === last ||
                card.closest('a')?.getAttribute('href') === currentPath);
            // closest localiza el enlace ancestro; el encadenamiento opcional evita consultar el DOM si find no encontró ninguna tarjeta.
            const destination = match?.closest('a');

            // Si encuentra un destino válido, actualiza texto, href y visibilidad del botón "Continuar".
            if (destination) {
                // Copia la URL resuelta de la tarjeta existente, sin construir destinos a partir de datos almacenados.
                resume.href = destination.href;
                // El nombre de la tarjeta permite reconocer el módulo antes de continuar; textContent no interpreta HTML.
                resume.textContent = 'Continuar: ' + destination.querySelector('strong').textContent;
                // Hace visible Continuar solo después de asignarle un destino existente.
                resume.hidden = false;
            }
        }

        // Recorre todos los indicadores de estado de evaluación por nivel en la página.
        for (const result of root.document.querySelectorAll('[data-git-assessment-result]')) {
            // Lee el nivel asociado al indicador (`fundamentos`, `intermedio`, `avanzado`).
            const level = result.dataset.gitAssessmentResult;
            // Comprueba en localStorage si la ficha de evaluación fue marcada como `completado`.
            const approved = root.localStorage.getItem('curso_git_ficha_v1_' + level) === 'completado';
            // Muestra el texto de estado correspondiente sin alterar los datos guardados.
            result.textContent = approved ? 'Aprobada' : 'Pendiente de aprobación';
        }
    } catch {
        // La navegación por enlaces sigue disponible si el navegador bloquea el almacenamiento.
    }
})(globalThis);
