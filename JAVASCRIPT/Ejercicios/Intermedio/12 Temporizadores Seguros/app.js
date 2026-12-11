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

    btnStart.addEventListener("click", () => {
        const valor = Number(inputSec.value);
        if (!Number.isInteger(valor) || valor < 1 || valor > 30) {
            salida.className = "output academy-feedback-result academy-feedback-error"; // Identifica el estado de la práctica con la plantilla global.
            salida.textContent = "Error: indica un entero entre 1 y 30 segundos.";
            return;
        }
        // Cancela cualquier temporizador previo antes de iniciar otro nuevo.
        limpiar();
        let restante = valor;
        salida.className = "output academy-feedback-result academy-feedback-warning"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = `Restante: ${restante}s`;
        timerId = setInterval(() => {
            restante -= 1;
            if (restante <= 0) {
                limpiar();
                salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
                salida.textContent = "Completado (0s).";
                return;
            }
            salida.className = "output academy-feedback-result academy-feedback-warning"; // Identifica el estado de la práctica con la plantilla global.
            salida.textContent = `Restante: ${restante}s`;
        }, 1000);
    });

    btnStop.addEventListener("click", () => {
        limpiar();
        salida.className = "output academy-feedback-result academy-feedback-warning"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = "Temporizador cancelado.";
    });
})();
