// Guía Interactiva — Try, Catch, Finally y Error({ cause })

class ValidationError extends Error { // Define clase
    constructor(message, options) {
        super(message, options);
        this.name = "ValidationError";
    }
}

// Referencia el nodo "jsonInput" en jsonInput para leer entradas o reflejar cambios en pantalla.
const jsonInput = document.getElementById("jsonInput");
// Referencia el nodo "jsonOutput" en jsonOutput para leer entradas o reflejar cambios en pantalla.
const jsonOutput = document.getElementById("jsonOutput");
// Referencia el nodo "edadInput" en edadInput para leer entradas o reflejar cambios en pantalla.
const edadInput = document.getElementById("edadInput");
// Referencia el nodo "errorOutput" en errorOutput para leer entradas o reflejar cambios en pantalla.
const errorOutput = document.getElementById("errorOutput");
// Referencia el nodo "traceTerminal" en traceTerminal para leer entradas o reflejar cambios en pantalla.
const traceTerminal = document.getElementById("traceTerminal");

// Función addTrace (recibiendo (texto, clase = "")): encapsula esta lógica de 08. Try-Catch.
function addTrace(texto, clase = "") {
    // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
    const div = document.createElement("div");
    div.className = clase;
    div.textContent = `[${new Date().toLocaleTimeString()}] ${texto}`; // Actualiza contenido en el DOM
    traceTerminal.appendChild(div);
    traceTerminal.scrollTop = traceTerminal.scrollHeight;
}

document.getElementById("btnBreakJson").addEventListener("click", () => {
    jsonInput.value = "{'curso': 'JS', activo: true,}";
});

document.getElementById("btnParseJson").addEventListener("click", () => {
    traceTerminal.innerHTML = ""; // Actualiza contenido en el DOM
    addTrace("try { JSON.parse(...) }");
    try { // Inicia bloque protegido contra errores
        // Convierte la cadena JSON en estructura JavaScript accesible dentro de parsed.
        const parsed = JSON.parse(jsonInput.value);
        jsonOutput.className = "output ok";
        jsonOutput.textContent = `JSON válido: ${JSON.stringify(parsed)}`; // Actualiza contenido en el DOM
        addTrace("Éxito: JSON deserializado correctamente.", "ok");
    } catch (err) {
        jsonOutput.className = "output err";
        jsonOutput.textContent = `${err.name}: ${err.message}`; // Actualiza contenido en el DOM
        addTrace(`catch (${err.name}): ${err.message}`, "err");
    } finally {
        addTrace("finally: Limpieza ejecutada siempre.", "warn");
    }
});

document.getElementById("btnValidarEdad").addEventListener("click", () => {
    traceTerminal.innerHTML = ""; // Actualiza contenido en el DOM
    // Captura el valor actual ingresado en el control para procesarlo en edad.
    const edad = Number(edadInput.value);
    addTrace(`try { validarEdad(${edad}) }`);

    try { // Inicia bloque protegido contra errores
        // Bifurca la lógica cuando se cumple (Number.isNaN(edad) || edad < 0).
        if (Number.isNaN(edad) || edad < 0) {
            throw new TypeError("La edad debe ser un número positivo."); // Lanza excepción controlada
        }
        // Bifurca la lógica cuando se cumple (edad < 18).
        if (edad < 18) {
            throw new ValidationError("Acceso denegado: debes ser mayor de 18 años."); // Lanza excepción controlada
        }
        errorOutput.className = "output ok";
        errorOutput.textContent = `Edad válida (${edad} años). Acceso permitido.`; // Actualiza contenido en el DOM
        addTrace("Validación superada sin excepciones.", "ok");
    } catch (err) {
        errorOutput.className = "output err";
        errorOutput.textContent = `[${err.name}] ${err.message}`; // Actualiza contenido en el DOM
        addTrace(`catch capturó ${err.name}: ${err.message}`, "err");
    } finally {
        addTrace("finally: Recursos liberados.", "warn");
    }
});

document.getElementById("btnErrorCausa").addEventListener("click", () => {
    traceTerminal.innerHTML = ""; // Actualiza contenido en el DOM
    try { // Inicia bloque protegido contra errores
        try { // Inicia bloque protegido contra errores
            JSON.parse("{corrupto}");
        } catch (origen) {
            throw new Error("Fallo al cargar la configuración del usuario", { cause: origen }); // Lanza excepción controlada
        }
    } catch (err) {
        errorOutput.className = "output err";
        errorOutput.textContent = `${err.message} | Causa raíz (${err.cause.name}): ${err.cause.message}`; // Actualiza contenido en el DOM
        addTrace(`Error principal: ${err.message}`, "err");
        addTrace(`err.cause: ${err.cause.name} -> ${err.cause.message}`, "warn");
    }
});
