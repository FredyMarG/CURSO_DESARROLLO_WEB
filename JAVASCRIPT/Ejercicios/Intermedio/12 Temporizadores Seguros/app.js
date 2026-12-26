/**
     * Temporizador con limpieza previa obligatoria para evitar fugas e intervalos duplicados.
     */
(function () {
    const inputSec = document.getElementById("ex22b-sec");
    const btnStart = document.getElementById("ex22b-start");
    const btnStop = document.getElementById("ex22b-stop");
    const salida = document.getElementById("ex22b-out");
    if (!btnStart || !btnStop || !salida) return;

    let timerId = null;

    function limpiar() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
    }

    // El callback recibe el valor restante calculado; no se invoca al registrarlo.
    function mostrarRestante(restante) {
        salida.className = "output academy-feedback-result academy-feedback-warning";
        salida.textContent = "Restante: " + restante + "s";
    }
    function iniciarCuenta(actualizar) {
        // Cualquier nuevo intento cancela el anterior, incluso si es inválido.
        limpiar();
        const valor = inputSec.valueAsNumber;
        if (!Number.isInteger(valor) || valor < 1 || valor > 30) {
            inputSec.setAttribute("aria-invalid", "true");
            salida.className = "output academy-feedback-result academy-feedback-error"; // Identifica el estado de la práctica con la plantilla global.
            salida.textContent = "Error: indica un entero entre 1 y 30 segundos.";
            return;
        }
        inputSec.removeAttribute("aria-invalid");
        // La fecha límite monotónica evita acumular retrasos de los callbacks.
        const fin = performance.now() + valor * 1000;
        let restante = valor;
        actualizar(restante);
        timerId = setInterval(() => {
            restante = Math.max(0, Math.ceil((fin - performance.now()) / 1000));
            if (restante <= 0) {
                limpiar();
                salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
                salida.textContent = "Completado (0s).";
                return;
            }
            actualizar(restante);
        }, 1000);
    }
    btnStart.addEventListener("click", () => iniciarCuenta(mostrarRestante));

    window.addEventListener("pagehide", limpiar);
    btnStop.addEventListener("click", () => {
        limpiar();
        salida.className = "output academy-feedback-result academy-feedback-warning"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = "Temporizador cancelado.";
    });
})();
