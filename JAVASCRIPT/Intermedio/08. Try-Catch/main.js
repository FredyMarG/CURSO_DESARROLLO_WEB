/**
 * Prácticas de M22: JSON.parse, excepción de validación y cadena de causas.
 * Usa exclusivamente los controles de index.html; no hay servicios ni datos personales.
 */
class ValidationError extends Error {
    constructor(message, options) {
        super(message, options); // Hereda message y conserva cause cuando se proporciona.
        this.name = "ValidationError"; // Diferencia un rechazo de dominio de un TypeError.
    }
}

const jsonInput = document.getElementById("jsonInput"); // Texto editable en el laboratorio.
const jsonOutput = document.getElementById("jsonOutput"); // Resultado de análisis sin HTML.
const edadInput = document.getElementById("edadInput"); // Entrada para la regla ficticia de edad.
const errorOutput = document.getElementById("errorOutput");
const traceTerminal = document.getElementById("traceTerminal"); // Traza de la última ejecución.

function addTrace(texto, clase = "") {
    const div = document.createElement("div");
    div.className = clase; // Clase de estado compartida; el mensaje también informa con texto.
    div.textContent = texto; // No ejecuta datos de JSON ni mensajes de excepción.
    traceTerminal.appendChild(div);
    traceTerminal.scrollTop = traceTerminal.scrollHeight;
}

// La validación distingue ausencia y dato inválido de una restricción de dominio.
function validarEdad(raw) {
    const edad = Number(raw);
    if (typeof raw !== "string" || raw.trim() === "" || !Number.isSafeInteger(edad) || edad < 0) {
        throw new TypeError("La edad debe ser un entero no negativo.");
    }
    if (edad < 18) throw new ValidationError("Acceso denegado: se requieren 18 años o más.");
    return edad;
}

document.getElementById("btnBreakJson").addEventListener("click", () => {
    jsonInput.value = "{'curso': 'JS', activo: true,}"; // JSON exige comillas dobles y no admite coma final.
    jsonInput.focus(); // Permite inspeccionar la entrada y corregirla.
});
document.getElementById("btnParseJson").addEventListener("click", () => {
    traceTerminal.replaceChildren();
    addTrace("try: JSON.parse");
    try {
        const parsed = JSON.parse(jsonInput.value);
        jsonOutput.className = "output ok";
        jsonOutput.textContent = "JSON válido: " + JSON.stringify(parsed);
        addTrace("Éxito: JSON deserializado.", "ok");
    } catch (err) {
        if (!(err instanceof SyntaxError)) throw err; // No convierte una falla inesperada en un dato inválido.
        jsonOutput.className = "output err";
        jsonOutput.textContent = err.name + ": " + err.message;
        addTrace("catch: " + err.name, "err");
    } finally {
        addTrace("finally: fin del intento, no hay recursos externos que cerrar.", "warn");
    }
});
document.getElementById("btnValidarEdad").addEventListener("click", () => {
    traceTerminal.replaceChildren();
    addTrace("try: validarEdad");
    try {
        const edad = validarEdad(edadInput.value);
        errorOutput.className = "output ok";
        errorOutput.textContent = "Edad válida (" + edad + " años). Acceso permitido.";
        edadInput.setAttribute("aria-invalid", "false");
        addTrace("Validación superada sin excepciones.", "ok");
    } catch (err) {
        if (!(err instanceof TypeError || err instanceof ValidationError)) throw err;
        errorOutput.className = "output err";
        errorOutput.textContent = "[" + err.name + "] " + err.message;
        edadInput.setAttribute("aria-invalid", "true");
        addTrace("catch: " + err.name, "err");
    } finally {
        addTrace("finally: fin del intento.", "warn");
    }
});
document.getElementById("btnErrorCausa").addEventListener("click", () => {
    traceTerminal.replaceChildren();
    try {
        try {
            JSON.parse("{corrupto}");
        } catch (origen) {
            throw new Error("Fallo al cargar la configuración ficticia", { cause: origen });
        }
    } catch (err) {
        errorOutput.className = "output err";
        errorOutput.textContent = err.message + " | Causa raíz: " + err.cause.name + ": " + err.cause.message;
        addTrace("Error principal: " + err.message, "err");
        addTrace("err.cause: " + err.cause.name + " → " + err.cause.message, "warn");
    }
});
