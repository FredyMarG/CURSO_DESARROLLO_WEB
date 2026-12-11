/**
 * Resuelve configuración de usuario usando Optional Chaining (?.) y Nullish Coalescing (??).
 * Propósito: demostrar por qué ?? respeta 0 y false mientras || los sobrescribe.
 */
(function () {
    // Selecciona los controles de entrada y salida del ejercicio.
    const inputIntentos = document.getElementById("ex12a-intentos");
    const inputCiudad = document.getElementById("ex12a-ciudad");
    const btnRun = document.getElementById("ex12a-run");
    const salida = document.getElementById("ex12a-out");
    if (!btnRun || !salida) return;

    /**
     * Calcula los valores efectivos con ?? y ?. a partir de entradas crudas.
     * @param {string} rawIntentos - Texto recibido del campo intentos.
     * @param {string} rawCiudad - Texto recibido del campo ciudad.
     * @returns {{ intentosNullish: number, intentosOr: number, ciudad: string }}
     */
    function resolverConfig(rawIntentos, rawCiudad) {
        const texto = String(rawIntentos ?? "").trim();
        const numero = texto === "" ? null : Number(texto);
        if (numero !== null && !Number.isFinite(numero)) {
            throw new Error("El límite de intentos debe ser un número válido o vacío.");
        }
        // Construye un objeto simulando ausencia de dirección cuando el campo está vacío.
        const usuario = {
            config: { intentos: numero },
            direccion: String(rawCiudad ?? "").trim() ? { ciudad: rawCiudad.trim() } : null
        };
        // ?? solo aplica el respaldo cuando el valor es null o undefined (respeta 0).
        const intentosNullish = usuario.config?.intentos ?? 3;
        // || reemplaza erróneamente 0 por 3 al considerarlo falsy.
        const intentosOr = usuario.config?.intentos || 3;
        // ?. evita TypeError cuando direccion es null.
        const ciudad = usuario.direccion?.ciudad ?? "Sin registrar";
        return { intentosNullish, intentosOr, ciudad };
    }

    btnRun.addEventListener("click", () => {
        try {
            const res = resolverConfig(inputIntentos.value, inputCiudad.value);
            salida.className = "output academy-feedback-result academy-feedback-success";
            salida.textContent = `Con ??: ${res.intentosNullish} | Con || (error en 0): ${res.intentosOr} | Ciudad: ${res.ciudad}`;
        } catch (err) {
            salida.className = "output academy-feedback-result academy-feedback-error";
            salida.textContent = "Error: " + err.message;
        }
    });
})();
