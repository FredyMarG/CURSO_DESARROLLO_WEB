/**
 * Propósito: conservar la secuencia del expositor Git durante la sesión de esta pestaña.
 * Dependencias: sessionStorage y el lector de cursoProjectScope en Recursos/JS/git-hud.js.
 */
try {
    // El HUD de cada ficha lee «git» para enlazar los proyectos de este curso en su orden.
    sessionStorage.setItem('cursoProjectScope', 'git');
} catch {
    // Si el navegador bloquea este almacenamiento, todavía se puede acceder a cada ficha por su enlace.
}
