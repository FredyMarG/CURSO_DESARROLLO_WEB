/*
 * Módulo compartido: git-recorrido.js
 * Propósito: registrar el último módulo visitado en Git y GitHub, migrar rutas históricas en localStorage
 *   hacia las rutas canónicas actuales y mostrar el estado guardado de las evaluaciones por nivel.
 * Responsabilidades:
 *   1. Guardar la clave curso_git_ultimo_modulo cuando el <body> define data-git-module.
 *   2. Traducir rutas históricas almacenadas en localStorage al enlace canónico correspondiente en index.html.
 *   3. Consultar curso_git_ficha_v1_<nivel> para mostrar "Aprobada" o "Pendiente de aprobación".
 * Dependencias: atributos data-git-module, data-git-resume, data-course-progress y data-git-assessment-result en el DOM.
 */
(function () {
    // Activa el modo estricto para evitar variables globales implícitas o errores silenciosos.
    'use strict';

    // Clave donde se persiste la ruta del último módulo visitado dentro del curso Git y GitHub.
    const resumeKey = 'curso_git_ultimo_modulo';

    // Mapa centralizado que traduce rutas históricas retiradas a sus equivalentes canónicos actuales.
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
        'Ejercicios/evaluacion-final.html': 'Evaluaciones/avanzado.html'
    };

    // Lee el identificador del módulo actual desde el atributo data-git-module del elemento <body>.
    const moduleId = document.body.dataset.gitModule;

    try {
        // Si la página actual pertenece a un módulo del curso, guarda su identificador en localStorage.
        if (moduleId) {
            localStorage.setItem(resumeKey, 'GIT y GITHUB/' + moduleId + '/index.html');
        }

        // Busca el enlace de reanudación en el índice principal del curso Git y GitHub.
        const resume = document.querySelector('[data-git-resume]');
        if (resume) {
            // Lee el último módulo de Git o, como respaldo, el último módulo general del portal.
            const last = localStorage.getItem(resumeKey) ||
                JSON.parse(localStorage.getItem('curso_web_last_module') || 'null')?.href;

            // Elimina el prefijo del curso para comparar rutas relativas dentro de GIT y GITHUB/.
            const rawPath = typeof last === 'string' ? last.replace(/^GIT y GITHUB\//, '') : '';
            // Convierte rutas históricas guardadas previamente al destino canónico actual.
            const currentPath = LEGACY_TO_CANONICAL[rawPath] || rawPath;

            // Recorre las tarjetas de progreso y busca coincidencia por clave histórica o enlace canónico.
            const cards = [...document.querySelectorAll('[data-course-progress]')];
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
        for (const result of document.querySelectorAll('[data-git-assessment-result]')) {
            const level = result.dataset.gitAssessmentResult;
            const approved = localStorage.getItem('curso_git_ficha_v1_' + level) === 'completado';
            result.textContent = approved ? 'Aprobada' : 'Pendiente de aprobación';
        }
    } catch {
        // Si el navegador bloquea localStorage (modo privado estricto), la navegación por enlaces sigue intacta.
    }
})();
