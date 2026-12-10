/** Simulador educativo: el motor común gestiona la navegación y evaluación. */
(function () {
    'use strict';
    // LABORATORIO EN VIVO DE window.screen
    // =========================================================================
    const mTotal = document.getElementById('mTotal'); // Declara e inicializa variable local
    const mAvail = document.getElementById('mAvail'); // Declara e inicializa variable local
    const mColorOrient = document.getElementById('mColorOrient'); // Declara e inicializa variable local
    const screenConsole = document.getElementById('screenConsole'); // Declara e inicializa variable local
    let ultimoReporte = {}; // Declara e inicializa variable local

    function actualizarMetricasScreen() { // Define función reutilizable
        const dpr = window.devicePixelRatio || 1; // Declara e inicializa variable local
        const barraH = screen.height - screen.availHeight; // Declara e inicializa variable local
        const barraW = screen.width - screen.availWidth; // Declara e inicializa variable local
        const orient = screen.orientation?.type || 'no disponible'; // Declara e inicializa variable local
        const angulo = screen.orientation?.angle ?? 0; // Declara e inicializa variable local

        ultimoReporte = {
            screen: {
                width: screen.width,
                height: screen.height,
                availWidth: screen.availWidth,
                availHeight: screen.availHeight,
                colorDepth: screen.colorDepth,
                pixelDepth: screen.pixelDepth,
                orientation: `${orient} (${angulo}°)`
            },
            window: {
                innerWidth: window.innerWidth,
                innerHeight: window.innerHeight,
                outerWidth: window.outerWidth,
                outerHeight: window.outerHeight,
                devicePixelRatio: dpr
            },
            hardwareFisicoEstimado: `${Math.round(screen.width * dpr)} x ${Math.round(screen.height * dpr)} px`,
            espacioBarraSO: `${barraW}px ancho / ${barraH}px alto`
        };

        if (mTotal) mTotal.textContent = `${screen.width} × ${screen.height} px`; // Evalúa condición lógica
        if (mAvail) mAvail.textContent = `${screen.availWidth} × ${screen.availHeight} px`; // Evalúa condición lógica
        if (mColorOrient) mColorOrient.textContent = `${screen.colorDepth} bits · ${orient} (${angulo}°)`; // Evalúa condición lógica
        if (screenConsole) screenConsole.textContent = JSON.stringify(ultimoReporte, null, 2); // Evalúa condición lógica
    }

    document.getElementById('btnRefreshScreen')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        actualizarMetricasScreen();
    });

    document.getElementById('btnCopyScreen')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        navigator.clipboard?.writeText(JSON.stringify(ultimoReporte, null, 2));
    });

    // Registra el manejador del evento "resize" sobre window para responder a la interacción sin bloquear el hilo.
    window.addEventListener('resize', actualizarMetricasScreen);
    screen.orientation?.addEventListener('change', actualizarMetricasScreen);
    actualizarMetricasScreen();
})();
