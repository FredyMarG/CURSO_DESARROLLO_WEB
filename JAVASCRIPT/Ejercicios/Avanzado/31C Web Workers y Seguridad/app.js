/**
 * Ejecuta cálculo numérico con respaldo seguro y renderiza texto sin riesgo XSS.
 */
(function () {
    const inputN = document.getElementById("ex31c-n");
    const inputTag = document.getElementById("ex31c-tag");
    const btn = document.getElementById("ex31c-run");
    const salida = document.getElementById("ex31c-out");
    if (!btn || !salida) return;
    if (inputTag) inputTag.value = "<img src=x onerror=alert(1)>";

    function sumarPrimos(limite) {
        let suma = 0;
        for (let n = 2; n <= limite; n++) {
            let esPrimo = true;
            for (let d = 2; d * d <= n; d++) {
                if (n % d === 0) { esPrimo = false; break; }
            }
            if (esPrimo) suma += n;
        }
        return suma;
    }

    btn.addEventListener("click", () => {
        const limite = Number(inputN.value);
        if (!Number.isInteger(limite) || limite < 10 || limite > 5000) {
            salida.textContent = "Error: N debe ser un entero entre 10 y 5000.";
            return;
        }
        const etiqueta = String(inputTag.value || "").trim() || "Sin etiqueta";
        // textContent garantiza que cualquier etiqueta HTML se muestre literal sin ejecutarse.
        const total = sumarPrimos(limite);
        salida.textContent = `Primos <= ${limite}: suma = ${total} | Etiqueta segura: ${etiqueta}`;
    });
})();
