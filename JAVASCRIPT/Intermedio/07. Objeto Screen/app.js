/** Inspector Screen: lee valores reportados de navegador, depende de index.html. No transmite datos. */
(function () {
    "use strict";
    const mTotal = document.getElementById("mTotal"); // Dimensiones reportadas total.
    const mAvail = document.getElementById("mAvail"); // Dimensiones disponibles.
    const mColorOrient = document.getElementById("mColorOrient"); // Profundidad y orientación.
    const screenConsole = document.getElementById("screenConsole"); // Reporte seleccionable.
    const status = document.getElementById("screenCopyStatus"); // Feedback de portapapeles.
    let ultimoReporte = {}; // Última instantánea, no almacenamiento persistente.
    function actualizarMetricasScreen() {
        const dpr = window.devicePixelRatio || 1; // Relación píxeles físicos/CSS de la página; puede variar.
        const diffH = screen.height - screen.availHeight; // No identifica barra del sistema individual.
        const diffW = screen.width - screen.availWidth;
        const orient = screen.orientation?.type || "no disponible";
        const angle = screen.orientation?.angle ?? null; // Ausente no significa 0 grados.
        const orientation = orient + " (" + (angle === null ? "ángulo no disponible" : angle + "°") + ")";
        ultimoReporte = {
            screen: { // Datos informados en píxeles CSS y bits, no inventario de hardware.
                width: screen.width,
                height: screen.height,
                availWidth: screen.availWidth,
                availHeight: screen.availHeight,
                colorDepth: screen.colorDepth,
                pixelDepth: screen.pixelDepth,
                orientation
            },
            window: { // Referencia diferente a screen; puede cambiar con la ventana.
                innerWidth: window.innerWidth,
                innerHeight: window.innerHeight,
                outerWidth: window.outerWidth,
                outerHeight: window.outerHeight,
                devicePixelRatio: dpr
            },
            productoScreenPorDPRNoEsHardware: Math.round(screen.width * dpr) + " × " + Math.round(screen.height * dpr) + " px",
            diferenciaTotalDisponible: diffW + "px CSS ancho / " + diffH + "px CSS alto"
        };
        mTotal.textContent = screen.width + " × " + screen.height + " px CSS";
        mAvail.textContent = screen.availWidth + " × " + screen.availHeight + " px CSS";
        mColorOrient.textContent = screen.colorDepth + " bits · " + orientation;
        screenConsole.textContent = JSON.stringify(ultimoReporte, null, 2); // Texto literal seleccionable.
        status.textContent = ""; // No atribuye la copia de un reporte anterior al nuevo.
    }
    document.getElementById("btnRefreshScreen").addEventListener("click", actualizarMetricasScreen);
    document.getElementById("btnCopyScreen").addEventListener("click", async () => {
        const snapshot = JSON.stringify(ultimoReporte, null, 2); // Copia la instantánea visible, no la actualiza a mitad.
        try {
            if (!navigator.clipboard?.writeText) throw new Error("API no disponible");
            await navigator.clipboard.writeText(snapshot); // Puede rechazarse por permisos o contexto.
            status.textContent = "Reporte copiado.";
        } catch {
            status.textContent = "No se pudo copiar automáticamente. Selecciona el reporte y cópialo manualmente.";
        }
    });
    window.addEventListener("resize", actualizarMetricasScreen); // Actualiza viewport del contexto.
    screen.orientation?.addEventListener("change", actualizarMetricasScreen); // API opcional.
    actualizarMetricasScreen();
})();
