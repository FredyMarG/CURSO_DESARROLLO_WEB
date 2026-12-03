/**
 * Propósito: activar el botón para volver al inicio del portal o del lector.
 * Responsabilidades: sincronizar visibilidad, foco y preferencia de movimiento.
 * Dependencias: un botón de la vista y las API de desplazamiento del navegador.
 */
function mountAcademyScrollTop(button, threshold) {
    function updateVisibility() {
        const visible = window.scrollY > threshold; // La vista conserva su umbral aprobado en píxeles.
        button.classList.toggle('visible', visible); // Cambia la posición y opacidad definidas en academy.css.
        button.tabIndex = visible ? 0 : -1; // Retira del recorrido por teclado un control que no puede verse.
    }

    button.addEventListener('click', () => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; // Respeta la preferencia del sistema.
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' }); // Vuelve al inicio con el movimiento permitido.
    });
    document.body.appendChild(button); // Inserta el control al final de la vista correspondiente.
    window.addEventListener('scroll', updateVisibility, { passive: true }); // Actualiza la visibilidad sin interceptar el desplazamiento.
    updateVisibility(); // Sincroniza también cuando el navegador restaura la posición anterior.
}
