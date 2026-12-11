/**
 * Simula navegación SPA conservando la ruta del archivo y actualizando ?vista=.
 */
(function () {
    const salida = document.getElementById("ex31b-out");
    const botones = [...document.querySelectorAll("[data-ex31b-view]")];
    if (!salida || !botones.length) return;

    function mostrarVista(vista) {
        salida.textContent = `Vista activa: ${vista} | Query actual: ${window.location.search || "(ninguno)"}`;
    }

    botones.forEach((btn) => {
        btn.addEventListener("click", () => {
            const vista = btn.dataset.ex31bView;
            const url = new URL(window.location.href);
            url.searchParams.set("vista", vista);
            // Usa ?vista= para no romper rutas relativas ni recargar en file:///HTTP.
            window.history.pushState({ vista }, "", url.pathname + url.search);
            mostrarVista(vista);
        });
    });

    window.addEventListener("popstate", (ev) => {
        const params = new URLSearchParams(window.location.search);
        const vista = ev.state?.vista || params.get("vista") || "inicial";
        mostrarVista(vista);
    });
})();
