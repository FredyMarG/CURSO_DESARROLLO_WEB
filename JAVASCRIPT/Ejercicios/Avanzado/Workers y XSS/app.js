/**
 * Suma primos en un Worker si es posible; identifica el respaldo y muestra texto literal.
 */
(function () {
    const inputN = document.getElementById("ex31c-n");
    const inputTag = document.getElementById("ex31c-tag");
    const btn = document.getElementById("ex31c-run");
    const salida = document.getElementById("ex31c-out");
    if (!btn || !salida) return;
    if (inputTag) inputTag.value = "<img src=x onerror=alert(1)>";

    // Función autosuficiente: se comparte con el Blob sin depender del DOM.
    function sumarPrimos(limite) {
        // Validamos también en el receptor, antes de cualquier cálculo.
        if (!Number.isInteger(limite) || limite < 10 || limite > 5000) throw new RangeError("N inválido");
        let suma = 0; // Acumula primos, no todos los números del rango.
        for (let n = 2; n <= limite; n++) {
            let esPrimo = true; // Basta buscar divisores hasta la raíz cuadrada.
            for (let d = 2; d * d <= n; d++) {
                if (n % d === 0) { esPrimo = false; break; }
            }
            if (esPrimo) suma += n;
        }
        return suma;
    }

    btn.addEventListener("click", async () => {
        if (btn.disabled) return; // Evita envíos concurrentes.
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
        let timer;
        let modo = "Worker real";
        const recuperarFoco = document.activeElement === btn;
        salida.textContent = "Calculando…";
        try {
            const fuente = sumarPrimos.toString() + "\nself.onmessage = e => self.postMessage(sumarPrimos(e.data));";
            url = URL.createObjectURL(new Blob([fuente], { type: "text/javascript" }));
            worker = new Worker(url);
            total = await new Promise((resolve, reject) => {
                worker.onmessage = e => {
                    if (Number.isSafeInteger(e.data) && e.data >= 0) resolve(e.data);
                    else reject(new Error("Respuesta inválida"));
                };
                worker.onerror = e => { e.preventDefault(); reject(new Error("Worker no disponible")); };
                worker.onmessageerror = () => reject(new Error("Error de recepción"));
                timer = setTimeout(() => reject(new Error("Tiempo agotado")), 5000);
                worker.postMessage(limite);
            });
        } catch (_) {
            modo = "Respaldo síncrono (no Worker)";
        } finally {
            // Si hay un Worker, se detiene antes de ejecutar el respaldo.
            clearTimeout(timer);
            if (worker) worker.terminate();
            if (url) URL.revokeObjectURL(url);
        }
        if (modo !== "Worker real") total = sumarPrimos(limite); // Rango validado.
        btn.disabled = false;
        if (recuperarFoco && document.activeElement === document.body) btn.focus();
        salida.className = "output academy-feedback-result academy-feedback-success"; // Identifica el estado de la práctica con la plantilla global.
        salida.textContent = `Primos <= ${limite}: suma = ${total} | Etiqueta segura: ${etiqueta} | Modo: ${modo}`;
    });
})();
