/**
 * Propósito: conservar la secuencia del expositor Git durante la sesión de esta pestaña.
 * Dependencias: sessionStorage y el lector de cursoProjectScope en RESOURCES COURSE/js/academy.js.
 */
try {
    // sessionStorage conserva una cadena durante la sesión de la pestaña y permite al HUD distinguir este expositor del catálogo general; no guarda el avance académico.
    sessionStorage.setItem('cursoProjectScope', 'git');
} catch {
    // Si el navegador bloquea este almacenamiento, todavía se puede acceder a cada ficha por su enlace.
}
