/**
 * Práctica 31A · Inspecciona MediaQueryList y Page Visibility sin sondeo.
 * Depende de dos controles del HTML y de las APIs nativas del navegador.
 */
(function () {
    'use strict';
    const btn = document.getElementById('ex31a-check'); // Permite una lectura voluntaria.
    const salida = document.getElementById('ex31a-out'); // Región de estado accesible.
    if (!btn || !salida) return;

    // Conservamos las instancias para usar tanto la lectura inicial como sus eventos.
    const mqMobile = window.matchMedia('(max-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const read = () => ({
        ancho: mqMobile.matches,
        movimiento: mqReduced.matches,
        visibilidad: document.visibilityState
    });
    let anterior = read(); // Una primera lectura no constituye una transición.
    const cambios = {ancho:0,movimiento:0,visibilidad:0};

    function actualizarEstado(origen, contar) {
        const actual = read();
        // Una consulta manual informa, pero no incrementa contadores de eventos.
        if (contar) {
            for (const clave of Object.keys(cambios)) {
                if (anterior[clave] !== actual[clave]) cambios[clave]++;
            }
            anterior = actual;
        }
        // Se muestra el valor del sensor y cuántas transiciones observó el manejador.
        salida.className = 'output academy-feedback-result academy-feedback-success';
        salida.textContent = [
            'Origen: ' + origen,
            'Ancho <=768px: ' + actual.ancho,
            'Movimiento reducido: ' + actual.movimiento,
            'Visibilidad: ' + actual.visibilidad,
            'Cambios observados: ancho ' + cambios.ancho +
                ', movimiento ' + cambios.movimiento + ', visibilidad ' + cambios.visibilidad
        ].join(' | ');
    }

    // Las suscripciones observan el estado sin crear intervalos ni interpretar HTML.
    btn.addEventListener('click', () => actualizarEstado('consulta manual',false));
    mqMobile.addEventListener('change', () => actualizarEstado('cambio de viewport',true));
    mqReduced.addEventListener('change', () => actualizarEstado('cambio de movimiento reducido',true));
    document.addEventListener('visibilitychange', () => actualizarEstado('visibilitychange',true));
    actualizarEstado('inicio',false); // Sincroniza antes de que se produzca el primer evento.
})();
