/**
 * Compatibilidad con direcciones históricas de módulos trasladados.
 * Usa el enlace visible como destino único; funciona en HTTP y file://.
 */
'use strict';
const legacyDestination = document.querySelector('a[data-legacy-destination]'); // Recupera la ruta canónica visible.
if (legacyDestination) { // No navega si la página no declara un destino.
    const next = new URL(legacyDestination.href); // Resuelve la ruta relativa con el navegador.
    if (next.protocol === location.protocol && next.origin === location.origin) { // Solo admite el mismo origen.
        next.search = location.search; // Conserva parámetros de enlaces anteriores.
        next.hash = location.hash; // Conserva el fragmento solicitado.
        location.replace(next.href); // Evita un bucle al usar Atrás.
    }
}
