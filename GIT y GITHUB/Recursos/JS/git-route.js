/* Mantiene operativos los enlaces públicos anteriores a la reorganización del curso. */
(function () {
    'use strict';

    // El destino se declara como enlace para que la página también funcione sin JavaScript.
    const link = document.querySelector('[data-git-route]');
    if (!link) return;

    // Conserva el fragmento de una actividad y los parámetros de navegación del enlace original.
    const previous = new URL(window.location.href);
    const next = new URL(link.href);
    next.search = previous.search;
    next.hash = previous.hash;

    // Reemplazar la entrada impide volver a pasar por la redirección al usar Atrás.
    window.location.replace(next.href);
})();
