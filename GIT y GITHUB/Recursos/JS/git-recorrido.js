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

    // Resuelve cualquier ruta relativa o con prefijo "GIT y GITHUB/" hacia su ruta canónica dentro del curso.
    function resolverRutaCanonica(rutaEntrada) {
        // Descarta valores nulos o no textuales sin lanzar excepciones.
        if (typeof rutaEntrada !== 'string' || !rutaEntrada.trim()) return '';
        // Retira el prefijo del curso si viene de curso_git_ultimo_modulo o curso_web_progress.
        const sinPrefijo = rutaEntrada.trim().replace(/^GIT y GITHUB\//, '');
        // Devuelve la ruta migrada si coincide en la tabla o la ruta limpia original.
        return LEGACY_TO_CANONICAL[sinPrefijo] || sinPrefijo;
    }

    // Ejecuta la migración idempotente de registros históricos de localStorage hacia rutas canónicas.
    function migrarProgresoGit(storage) {
        // Si no hay almacenamiento disponible, sale sin efecto secundario.
        if (!storage || typeof storage.getItem !== 'function' || typeof storage.setItem !== 'function') {
            return { migrated: 0 };
        }
        let migrated = 0;

        try {
            // 1. Migra la clave del último módulo de Git si apunta a una ruta histórica.
            const ultimoGit = storage.getItem(resumeKey);
            if (typeof ultimoGit === 'string' && ultimoGit.startsWith('GIT y GITHUB/')) {
                const canon = 'GIT y GITHUB/' + resolverRutaCanonica(ultimoGit);
                if (canon !== ultimoGit) {
                    storage.setItem(resumeKey, canon);
                    migrated += 1;
                }
            }

            // 2. Migra el enlace del último módulo general del portal solo si pertenece a Git y GitHub.
            const rawPortalLast = storage.getItem('curso_web_last_module');
            if (typeof rawPortalLast === 'string' && rawPortalLast.trim().startsWith('{')) {
                try {
                    const parsed = JSON.parse(rawPortalLast);
                    if (parsed && typeof parsed.href === 'string' && parsed.href.startsWith('GIT y GITHUB/')) {
                        const canonHref = 'GIT y GITHUB/' + resolverRutaCanonica(parsed.href);
                        if (canonHref !== parsed.href) {
                            storage.setItem('curso_web_last_module', JSON.stringify({ ...parsed, href: canonHref }));
                            migrated += 1;
                        }
                    }
                } catch {
                    // Ignora JSON corrupto en curso_web_last_module sin destruir otras claves.
                }
            }

            // 3. Migra entradas históricas de Git dentro de curso_web_progress preservando colisiones y otros cursos.
            const rawProgress = storage.getItem('curso_web_progress');
            if (typeof rawProgress === 'string' && rawProgress.trim().startsWith('{')) {
                try {
                    const progress = JSON.parse(rawProgress);
                    if (progress && typeof progress === 'object' && !Array.isArray(progress)) {
                        let changed = false;
                        for (const [key, value] of Object.entries(progress)) {
                            if (!key.startsWith('GIT y GITHUB/')) continue;
                            const canonKey = 'GIT y GITHUB/' + resolverRutaCanonica(key);
                            if (canonKey === key) continue;
                            // En caso de colisión, conserva estado completado si cualquiera de los dos lo estaba.
                            const existing = progress[canonKey];
                            if (!existing || typeof existing !== 'object') {
                                progress[canonKey] = value;
                            } else {
                                progress[canonKey] = {
                                    ...value,
                                    ...existing,
                                    completed: Boolean(existing.completed || (value && value.completed))
                                };
                            }
                            changed = true;
                            migrated += 1;
                        }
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

        return { migrated };
    }

    // Expone las funciones puras en Node.js para ejecutar pruebas reales de migración (H-046).
    if (typeof module === 'object' && module.exports) {
        module.exports = { LEGACY_TO_CANONICAL, resolverRutaCanonica, migrarProgresoGit };
    }

    // Si se carga fuera de navegador (sin document), termina después de exportar la API de migración.
    if (!root.document) return;

    // Lee el identificador del módulo actual desde el atributo data-git-module del elemento <body>.
    const moduleId = root.document.body.dataset.gitModule;

    try {
        // Ejecuta la migración de claves históricas al cargar cualquier página del curso.
        migrarProgresoGit(root.localStorage);

        // Si la página actual pertenece a un módulo del curso, guarda su identificador en localStorage.
        if (moduleId) {
            root.localStorage.setItem(resumeKey, 'GIT y GITHUB/' + resolverRutaCanonica(moduleId + '/index.html'));
        }

        // Busca el enlace de reanudación en el índice principal del curso Git y GitHub.
        const resume = root.document.querySelector('[data-git-resume]');
        if (resume) {
            // Lee el último módulo de Git o, como respaldo, el último módulo general del portal.
            let portalHref = '';
            try {
                portalHref = JSON.parse(root.localStorage.getItem('curso_web_last_module') || 'null')?.href || '';
            } catch {
                portalHref = '';
            }
            const last = root.localStorage.getItem(resumeKey) || portalHref;
            // Resuelve la ruta canónica para enlazar siempre al destino vigente.
            const currentPath = resolverRutaCanonica(last);

            // Recorre las tarjetas de progreso y busca coincidencia por clave histórica o enlace canónico.
            const cards = [...root.document.querySelectorAll('[data-course-progress]')];
            const match = cards.find(card => card.dataset.courseProgress === last ||
                card.closest('a')?.getAttribute('href') === currentPath);
            const destination = match?.closest('a');

            // Si encuentra destino válido, actualiza el enlace "Continuar: ..." y lo hace visible.
            if (destination) {
                resume.href = destination.href;
                resume.textContent = 'Continuar: ' + destination.querySelector('strong').textContent;
                resume.hidden = false;
            }
        }

        // Actualiza los badges de estado de cada evaluación por nivel sin modificar las claves guardadas.
        for (const result of root.document.querySelectorAll('[data-git-assessment-result]')) {
            const level = result.dataset.gitAssessmentResult;
            const approved = root.localStorage.getItem('curso_git_ficha_v1_' + level) === 'completado';
            result.textContent = approved ? 'Aprobada' : 'Pendiente de aprobación';
        }
    } catch {
        // La navegación por enlaces sigue disponible si el navegador bloquea el almacenamiento.
    }
})(globalThis);
