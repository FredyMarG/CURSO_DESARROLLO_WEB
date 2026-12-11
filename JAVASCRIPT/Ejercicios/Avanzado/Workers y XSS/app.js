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

    btn.addEventListener("click", async () => {
        const limite = Number(inputN.value);
        if (!Number.isInteger(limite) || limite < 10 || limite > 5000) {
            salida.className = "output academy-feedback-result academy-feedback-error"; // Identifica el estado de la práctica con la plantilla global.
            salida.textContent = "Error: N debe ser un entero entre 10 y 5000.";
            return;
        }
        const etiqueta = String(inputTag.value || "").trim() || "Sin etiqueta";
        // textContent garantiza que cualquier etiqueta HTML se muestre literal sin ejecutarse.
        btn.disabled = true; // Impide cálculos simultáneos.
        let total;
        let worker;
        let url;
        try {
            const fuente = sumarPrimos.toString() + "\nself.onmessage = e => self.postMessage(sumarPrimos(e.data));";
            url = URL.createObjectURL(new Blob([fuente], { type: "text/javascript" }));
            worker = new Worker(url);
            total = await new Promise((resolve, reject) => {
                worker.onmessage = e => resolve(e.data);
                worker.onerror = e => { e.preventDefault(); reject(new Error("Worker no disponible")); };
                worker.postMessage(limite);
            });
        } catch (_) {
            total = sumarPrimos(limite); // Respaldo acotado al rango validado.
        } finally {
            if (worker) worker.terminate();
            if (url) URL.revokeObjectURL(url);
            btn.disabled = false;
        }
        salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = `Primos <= ${limite}: suma = ${total} | Etiqueta segura: ${etiqueta}`;
    });
})();
