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
    // LABORATORIO INTERACTIVO DE COOKIES (document.cookie + respaldo file://)
    // =========================================================================
    const ckName = document.getElementById('ckName'); // Declara e inicializa variable local
    const ckValue = document.getElementById('ckValue'); // Declara e inicializa variable local
    const ckMaxAge = document.getElementById('ckMaxAge'); // Declara e inicializa variable local
    const ckSameSite = document.getElementById('ckSameSite'); // Declara e inicializa variable local
    const ckEncode = document.getElementById('ckEncode'); // Declara e inicializa variable local
    const ckConsole = document.getElementById('ckConsole'); // Declara e inicializa variable local

    // Almacén espejo en memoria por si el navegador bloquea document.cookie en protocolo file://
    const memoryCookies = new Map(); // Declara e inicializa variable local

    function escribirCookie(nombre, valor, maxAge, sameSite, usarEncode) { // Define función reutilizable
        const k = usarEncode ? encodeURIComponent(nombre) : nombre; // Declara e inicializa variable local
        const v = usarEncode ? encodeURIComponent(valor) : valor; // Declara e inicializa variable local
        const cadena = `${k}=${v}; max-age=${maxAge}; path=/; SameSite=${sameSite}`; // Declara e inicializa variable local
        document.cookie = cadena;

        if (Number(maxAge) <= 0) memoryCookies.delete(k); // Evalúa condición lógica
        else memoryCookies.set(k, v); // Rama alternativa
        return cadena; // Retorna el resultado de la función
    }

    function leerCookiesActuales() { // Define función reutilizable
        const nativas = document.cookie ? document.cookie.split('; ').filter(Boolean) : []; // Declara e inicializa variable local
        if (nativas.length > 0) return nativas.join('; '); // Evalúa condición lógica
        // Si file:// bloquea document.cookie, muestra las del almacén espejo
        return Array.from(memoryCookies.entries()).map(([k, v]) => `${k}=${v}`).join('; '); // Retorna el resultado de la función
    }

    function obtenerPorNombre(nombre) { // Define función reutilizable
        const clave = encodeURIComponent(nombre) + '='; // Declara e inicializa variable local
        const raw = leerCookiesActuales(); // Declara e inicializa variable local
        for (const item of raw.split('; ')) { // Itera sobre elementos o rango
            if (item.startsWith(clave)) return decodeURIComponent(item.slice(clave.length)); // Evalúa condición lógica
            if (item.startsWith(nombre + '=')) return item.slice(nombre.length + 1); // Evalúa condición lógica
        }
        return null; // Retorna el resultado de la función
    }

    function logLab(accion) { // Define función reutilizable
        if (!ckConsole) return; // Evalúa condición lógica
        const actuales = leerCookiesActuales() || '(sin cookies activas)'; // Declara e inicializa variable local
        ckConsole.textContent = `${accion}\n\n📌 document.cookie actual:\n${actuales}`; // Actualiza contenido en el DOM
    }

    document.getElementById('btnSetCookie')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        const n = (ckName.value || '').trim(); // Declara e inicializa variable local
        if (!n) return logLab('⚠️ Ingresa un nombre de cookie.'); // Evalúa condición lógica
        const cadena = escribirCookie(n, ckValue.value, ckMaxAge.value || 3600, ckSameSite.value, ckEncode.checked); // Declara e inicializa variable local
        SoundFX.beep(520, 680, 0.1);
        logLab(`✅ Cookie guardada:\ndocument.cookie = "${cadena}"`);
    });

    document.getElementById('btnGetCookie')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        const n = (ckName.value || '').trim(); // Declara e inicializa variable local
        const val = obtenerPorNombre(n); // Declara e inicializa variable local
        SoundFX.beep(440, 560, 0.08);
        logLab(val !== null ? `🔍 obtenerCookie("${n}") => "${val}"` : `❌ La cookie "${n}" no existe.`);
    });

    document.getElementById('btnDelCookie')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        const n = (ckName.value || '').trim(); // Declara e inicializa variable local
        if (!n) return; // Evalúa condición lógica
        const cadena = escribirCookie(n, '', 0, ckSameSite.value, true); // Declara e inicializa variable local
        SoundFX.beep(260, 180, 0.12);
        logLab(`🗑️ Cookie eliminada:\ndocument.cookie = "${cadena}"`);
    });

    document.getElementById('presetTema')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        ckName.value = 'tema';
        ckValue.value = 'oscuro-neon';
        ckMaxAge.value = '86400';
        ckEncode.checked = true;
        document.getElementById('btnSetCookie').click(); // Obtiene referencia al elemento del DOM
    });

    document.getElementById('presetEspecial')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        ckName.value = 'perfil';
        ckValue.value = 'María José; rol=admin';
        ckMaxAge.value = '3600';
        ckEncode.checked = true;
        document.getElementById('btnSetCookie').click(); // Obtiene referencia al elemento del DOM
    });

    document.getElementById('presetBorrar')?.addEventListener('click', () => { // Registra escuchador de evento en el DOM
        ['tema', 'perfil'].forEach(n => escribirCookie(n, '', 0, 'Lax', true));
        logLab('🧹 Cookies de demostración eliminadas.');
    });

    logLab('💡 Listo para probar document.cookie en tiempo real.');
})();
