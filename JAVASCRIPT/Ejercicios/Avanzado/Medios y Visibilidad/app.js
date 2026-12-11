/**
 * Inspecciona MediaQueryList y Page Visibility API de forma reactiva.
 */
(function () {
    const btn = document.getElementById("ex31a-check");
    const salida = document.getElementById("ex31a-out");
    if (!btn || !salida) return;

    const mqMobile = window.matchMedia("(max-width: 768px)");
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    function actualizarEstado(origen) {
        const estado = [
            `Origen: ${origen}`,
            `Móvil (<=768px): ${mqMobile.matches}`,
            `Movimiento reducido: ${mqReduced.matches}`,
            `Visibilidad: ${document.visibilityState}`
        ].join(" | ");
        salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = estado;
    }

    btn.addEventListener("click", () => actualizarEstado("consulta manual"));
    mqMobile.addEventListener("change", () => actualizarEstado("cambio de viewport"));
    mqReduced.addEventListener("change", () => actualizarEstado("cambio de movimiento reducido"));
    actualizarEstado("inicio");
    document.addEventListener("visibilitychange", () => actualizarEstado("visibilitychange"));
})();
