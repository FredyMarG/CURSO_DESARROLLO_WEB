/** Simulador educativo: el motor común gestiona la navegación y evaluación. */
(function () {
    'use strict';
    const SoundFX = {
        ctx: null,
        beep(f1, f2, dur) {
            if (!window.AcademySlides.isSoundEnabled()) return; // Evalúa condición lógica
            const AudioCtx = window.AudioContext || window.webkitAudioContext; // Declara e inicializa variable local
            if (!AudioCtx) return; // Evalúa condición lógica
            if (!this.ctx) this.ctx = new AudioCtx(); // Evalúa condición lógica
            if (this.ctx.state === 'suspended') this.ctx.resume(); // Evalúa condición lógica

            const osc = this.ctx.createOscillator(); // Declara e inicializa variable local
            const gain = this.ctx.createGain(); // Declara e inicializa variable local
            const now = this.ctx.currentTime; // Declara e inicializa variable local
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f1, now);
            osc.frequency.exponentialRampToValueAtTime(f2, now + dur);
            gain.gain.setValueAtTime(0.05, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + dur);
        }
    };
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
        SoundFX.beep(520, 680, 0.09);
    });

    document.getElementById('btnCopyScreen')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        navigator.clipboard?.writeText(JSON.stringify(ultimoReporte, null, 2));
        SoundFX.beep(600, 760, 0.08);
    });

    window.addEventListener('resize', actualizarMetricasScreen);
    screen.orientation?.addEventListener('change', actualizarMetricasScreen);
    actualizarMetricasScreen();
})();
