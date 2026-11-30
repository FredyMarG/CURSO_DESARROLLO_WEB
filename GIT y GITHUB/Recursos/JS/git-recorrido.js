/* Registra el último módulo de Git y muestra la evaluación sin mezclarla con la lectura. */
(function () {
    'use strict';

    const resumeKey = 'curso_git_ultimo_modulo';
    // El atributo usa el nombre histórico. La tarjeta puede cambiar de carpeta sin perder esta referencia.
    const moduleId = document.body.dataset.gitModule;
    try {
        if (moduleId) localStorage.setItem(resumeKey, 'GIT y GITHUB/' + moduleId + '/index.html');

        const resume = document.querySelector('[data-git-resume]');
        if (resume) {
            // El último módulo del portal es una alternativa para perfiles que aún no tienen el registro de Git.
            const last = localStorage.getItem(resumeKey) ||
                JSON.parse(localStorage.getItem('curso_web_last_module') || 'null')?.href;
            const currentPath = typeof last === 'string' ? last.replace(/^GIT y GITHUB\//, '') : '';
            const cards = [...document.querySelectorAll('[data-course-progress]')];
            const match = cards.find(card => card.dataset.courseProgress === last ||
                card.closest('a')?.getAttribute('href') === currentPath);
            const destination = match?.closest('a');
            if (destination) {
                resume.href = destination.href;
                resume.textContent = 'Continuar: ' + destination.querySelector('strong').textContent;
                resume.hidden = false;
            }
        }

        for (const result of document.querySelectorAll('[data-git-assessment-result]')) {
            // Leer la evaluación solo consulta su estado. La clave se escribe al comprobar todas las respuestas.
            const level = result.dataset.gitAssessmentResult;
            const approved = localStorage.getItem('curso_git_ficha_v1_' + level) === 'completado';
            result.textContent = approved ? 'Aprobada' : 'Pendiente de aprobación';
        }
    } catch {
        // La navegación por enlaces sigue disponible si el navegador bloquea el almacenamiento.
    }
})();
