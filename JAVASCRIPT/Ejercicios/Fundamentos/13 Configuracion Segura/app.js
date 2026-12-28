/**
 * Resuelve un perfil opcional con ?. y ??, diferenciando 0 de un valor ausente.
 * La vista valida la entrada antes de construir el perfil; no almacena datos.
 */
(function () {
    const inputIntentos = document.getElementById("ex12a-intentos"); // Campo de límite.
    const inputCiudad = document.getElementById("ex12a-ciudad"); // Campo de dirección.
    const sinPerfil = document.getElementById("ex12a-sin-perfil"); // Simula la ausencia del objeto raíz.
    const btnRun = document.getElementById("ex12a-run"); // Dispara una comparación.
    const salida = document.getElementById("ex12a-out"); // Región viva para resultados.
    if (!btnRun || !salida) return; // La práctica necesita sus controles.
    
    /** Aplica valores por defecto a todo el camino, incluida la raíz. */
    function resolverConfig(usuario) {
        const intentosNullish = usuario?.config?.intentos ?? 3; // Solo null/undefined activan el valor por defecto.
        const intentosOr = usuario?.config?.intentos || 3; // También sustituye cero, aunque sea válido.
        const ciudad = usuario?.direccion?.ciudad ?? "Sin registrar"; // Protege ambos accesos opcionales.
        return { intentosNullish, intentosOr, ciudad }; // Entrega la comparación sin modificar el perfil.
    }

    /** Convierte el texto de la vista en datos válidos o comunica el error. */
    function construirPerfil() {
        if (sinPerfil.checked) return null; // No se consultan campos que no pertenecen a ningún perfil.
        const texto = inputIntentos.value.trim(); // Ignora espacios exteriores.
        const numero = texto === "" ? null : Number(texto); // Vacío representa ausencia; "0" representa cero.
        if (numero !== null && (!/^\d+$/.test(texto) || !Number.isSafeInteger(numero))) {
            throw new RangeError("El límite de intentos debe ser un entero decimal no negativo y seguro, o vacío.");
        }
        const ciudad = inputCiudad.value.trim(); // El ejercicio interpreta vacío como dirección ausente.
        return {
            config: { intentos: numero }, // Conserva el valor validado o null.
            direccion: ciudad ? { ciudad } : null // Crea la dirección únicamente si hay texto.
        };
    }

    sinPerfil.addEventListener("change", () => {
        inputIntentos.disabled = sinPerfil.checked; // No pide intentos para un perfil ausente.
        inputCiudad.disabled = sinPerfil.checked; // Conserva lo escrito para volver a probar el perfil.
        inputIntentos.removeAttribute("aria-invalid"); // El campo deshabilitado no está pendiente de corrección.
    });

    btnRun.addEventListener("click", () => {
        try {
            const res = resolverConfig(construirPerfil()); // Separa validación y acceso opcional.
            inputIntentos.removeAttribute("aria-invalid"); // Recuperación de un error previo.
            salida.className = "output academy-feedback-result academy-feedback-success";
            salida.textContent = `Con ??: ${res.intentosNullish} | Con || (error en 0): ${res.intentosOr} | Ciudad: ${res.ciudad}`; // Texto literal, no HTML.
        } catch (err) {
            if (!(err instanceof RangeError)) throw err; // No encubre errores inesperados de programación.
            inputIntentos.setAttribute("aria-invalid", "true"); // Identifica el campo inválido.
            salida.className = "output academy-feedback-result academy-feedback-error";
            salida.textContent = "Error: " + err.message; // Explica cómo corregir la entrada.
        }
    });
})();
