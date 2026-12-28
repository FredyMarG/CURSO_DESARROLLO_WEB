/**
 * Consulta informacion.txt con HTTP (Fetch o Axios opcional) y renderiza contadores.
 * Un fallo conserva la demostración mediante datos ficticios, sin confundirlos con la respuesta.
 */
const aprobados = document.querySelector(".aprobados"); // Contador de aprobados.
const desaprobados = document.querySelector(".desaprobados"); // Contador de desaprobados.
const solucion = document.querySelector(".solucion"); // Panel de demostración.
const aceptar = document.querySelector("#aceptar"); // Revela la práctica.
const botonInfo = document.querySelector("#getInfo"); // Dispara la consulta.
const errorMsg = document.querySelector(".error-msg"); // Región viva de estado.

aceptar.addEventListener("click", () => {
    solucion.hidden = false; // Revela el panel sin mover el foco.
});

// Datos ficticios equivalentes al archivo local; no prueban que una petición haya funcionado.
const RESPALDO_OFFLINE = { aprobados: 1456, desaprobados: 34 };

/** Solicita el archivo; distingue HTTP, red, sintaxis JSON y contrato. */
async function consultarContadores() {
    let data; // Contendrá el JSON de la respuesta.
    const transporte = typeof axios !== "undefined" ? "Axios" : "Fetch"; // Axios no es necesario para ejecutar la práctica.
    if (transporte === "Axios") {
        let respuesta; // Axios rechaza las respuestas HTTP no exitosas por defecto.
        try {
            respuesta = await axios.get("informacion.txt");
        } catch (error) {
            throw new Error(error.response ? "HTTP " + error.response.status : "No se recibió respuesta HTTP (red o acceso local).");
        }
        try {
            data = typeof respuesta.data === "string" ? JSON.parse(respuesta.data) : respuesta.data;
        } catch {
            throw new Error("JSON inválido en la respuesta.");
        }
    } else {
        let respuesta; // Fetch rechaza fallos de red, no todos los estados HTTP.
        try {
            respuesta = await fetch("informacion.txt");
        } catch {
            throw new Error("No se recibió respuesta HTTP (red o acceso local).");
        }
        if (!respuesta.ok) throw new Error("HTTP " + respuesta.status); // 404/500 no son datos exitosos.
        try {
            data = await respuesta.json();
        } catch {
            throw new Error("JSON inválido en la respuesta.");
        }
    }
    // Rechaza cantidades no representables exactamente y tipos distintos de número.
    if (![data?.aprobados, data?.desaprobados].every(n => Number.isSafeInteger(n) && n >= 0)) {
        throw new Error("Datos inválidos: se requieren dos contadores enteros no negativos y seguros.");
    }
    return { data, transporte }; // Propaga el origen real de los datos.
}

/** Presenta el conteo como texto, nunca como HTML recibido. */
function mostrarContador(panel, etiqueta, cantidad) {
    panel.replaceChildren(etiqueta); // Sustituye la cifra de la consulta anterior.
    const total = document.createElement("b"); // Resalta el número sin interpretar los datos.
    total.textContent = cantidad;
    panel.append(total); // Agrega el contador al panel correspondiente.
}

botonInfo.addEventListener("click", async () => {
    if (botonInfo.disabled) return; // Impide solicitudes simultáneas.
    botonInfo.disabled = true; // Conserva una única consulta activa.
    botonInfo.textContent = "Consultando…";
    errorMsg.className = "error-msg academy-feedback-result academy-feedback-warning"; // El estado previo deja de ser éxito.
    errorMsg.textContent = "Consultando datos…";
    errorMsg.setAttribute("aria-busy", "true");
    let data; // Resultado que se representará al resolver o recuperar el fallo.
    try {
        const resultado = await consultarContadores();
        data = resultado.data;
        errorMsg.className = "error-msg academy-feedback-result academy-feedback-success";
        errorMsg.textContent = "Datos recibidos correctamente mediante " + resultado.transporte + ".";
    } catch (error) {
        data = RESPALDO_OFFLINE; // Mantiene accesible la demostración sin atribuir cifras al servidor.
        errorMsg.className = "error-msg academy-feedback-result academy-feedback-warning";
        errorMsg.textContent = error.message + " Modo offline: se muestran datos ficticios del respaldo; la consulta no fue exitosa.";
    } finally {
        mostrarContador(aprobados, "Aprobados: ", data.aprobados);
        mostrarContador(desaprobados, "Desaprobados: ", data.desaprobados);
        errorMsg.setAttribute("aria-busy", "false"); // Anuncia el resultado final.
        botonInfo.disabled = false; // Permite volver a consultar tanto en éxito como en error.
        botonInfo.textContent = "Obtener Info";
    }
});
