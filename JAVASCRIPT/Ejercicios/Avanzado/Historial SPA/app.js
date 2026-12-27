/**
 * Contrasta History API nativa en una vista SPA: URL como fuente de vista,
 * estado asociado a cada entrada, y controles propios de index.html.
 */
(function () {
    const salida = document.getElementById("ex31b-out"); // Informa resultado o error.
    const botones = [...document.querySelectorAll("[data-ex31b-view]")]; // Vistas admitidas.
    const normalizar = document.getElementById("ex31b-replace");
    if (!salida || !botones.length || !normalizar) return; // No instalar en otra página.

    function leerVista() {
        // Reconoce únicamente las vistas ofrecidas por los controles.
        const vista = new URLSearchParams(window.location.search).get("vista");
        return botones.some(btn => btn.dataset.ex31bView === vista) ? vista : "inicial";
    }

    function mostrarVista(mensaje = "") {
        const vista = leerVista(); // La URL sigue siendo válida tras recarga o acceso directo.
        botones.forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.ex31bView === vista)));
        salida.className = "output academy-feedback-result academy-feedback-success";
        salida.textContent = `Vista activa: ${vista} | Query actual: ${window.location.search || "(ninguno)"} | Entradas: ${history.length}${mensaje ? " | " + mensaje : ""}`;
    }

    function actualizar(vista, reemplazar = false) {
        const url = new URL(window.location.href); // Conserva la ruta, otros parámetros y fragmento.
        url.searchParams.set("vista", vista);
        // No añade otra entrada para una URL ya activa.
        if (!reemplazar && url.href === window.location.href) {
            mostrarVista("La vista ya estaba activa; sin nueva entrada");
            return;
        }
        try {
            // La URL absoluta conserva también una unidad de Windows, sin reconstruir pathname.
            if (reemplazar) history.replaceState({ vista }, "", url.href);
            else history.pushState({ vista }, "", url.href);
            // Ninguna de las dos llamadas dispara popstate directamente.
            mostrarVista(reemplazar ? "Entrada reemplazada" : "Entrada añadida");
        } catch (error) {
            // Algunos navegadores restringen History API bajo file://. No fingimos una navegación.
            salida.className = "output academy-feedback-result academy-feedback-error";
            salida.textContent = "No se actualizó el historial (" + error.name + "). Abre la actividad desde un servidor HTTP local.";
        }
    }

    botones.forEach(btn => btn.addEventListener("click", () => actualizar(btn.dataset.ex31bView)));
    normalizar.addEventListener("click", () => actualizar(leerVista(), true));
    // No prioriza estado antiguo sobre la URL al volver atrás o adelante.
    window.addEventListener("popstate", () => mostrarVista("Navegación restaurada"));
    mostrarVista(); // Primera carga antes de cualquier evento.
})();
