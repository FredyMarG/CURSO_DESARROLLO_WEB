/**
 * Simula navegación SPA conservando la ruta del archivo y actualizando ?vista=.
 */
(function () {
    const salida = document.getElementById("ex31b-out");
    const botones = [...document.querySelectorAll("[data-ex31b-view]")];
    if (!salida || !botones.length) return;

    function mostrarVista(vista) {
        if (!botones.some(btn => btn.dataset.ex31bView === vista)) vista = "inicial"; // Valida vistas conocidas.
        salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = `Vista activa: ${vista} | Query actual: ${window.location.search || "(ninguno)"}`;
    }

    botones.forEach((btn) => {
        btn.addEventListener("click", () => {
            const vista = btn.dataset.ex31bView;
            const url = new URL(window.location.href);
            url.searchParams.set("vista", vista);
            // Usa ?vista= para no romper rutas relativas ni recargar en file:///HTTP.
            window.history.pushState({ vista }, "", url.pathname + url.search + url.hash);
            mostrarVista(vista);
        });
    });

    mostrarVista(new URLSearchParams(window.location.search).get("vista") || "inicial");
    window.addEventListener("popstate", (ev) => {
        const params = new URLSearchParams(window.location.search);
        const vista = ev.state?.vista || params.get("vista") || "inicial";
        mostrarVista(vista);
    });
})();
