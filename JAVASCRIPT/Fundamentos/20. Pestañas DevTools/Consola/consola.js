// DevTools Lab — Pestaña Console

// Obtiene la referencia DOM (consoleMirror) para leer o actualizar su estado en la interfaz.
const consoleMirror = document.getElementById("consoleMirror");
// Declara la constante usuarios con su valor inicial para utilizarla en este bloque lógico.
const usuarios = [
    { id: 1, nombre: "Ana", nivel: "Senior" },
    { id: 2, nombre: "Luis", nivel: "Mid" }
];

document.querySelectorAll("[data-cmd]").forEach((btn) => {
    // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
    btn.addEventListener("click", () => {
        // Declara la constante cmd con su valor inicial para utilizarla en este bloque lógico.
        const cmd = btn.dataset.cmd;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (cmd === "log") {
            console.log("Log informativo:", { fecha: new Date().toISOString() }); // Imprime salida en consola
            consoleMirror.textContent = "console.log() enviado a DevTools."; // Imprime salida en consola
        } else if (cmd === "warn") {
            console.warn("Advertencia: Este endpoint se deprecará pronto."); // Imprime salida en consola
            consoleMirror.textContent = "console.warn() enviado (resaltado en amarillo)."; // Imprime salida en consola
        } else if (cmd === "error") {
            console.error("Error simulado: Fallo de validación."); // Imprime salida en consola
            consoleMirror.textContent = "console.error() enviado con stack trace."; // Imprime salida en consola
        } else if (cmd === "table") {
            console.table(usuarios); // Imprime salida en consola
            consoleMirror.textContent = `console.table() enviado:\n${JSON.stringify(usuarios, null, 2)}`; // Imprime salida en consola
        } else if (cmd === "time") {
            console.time("calculo"); // Imprime salida en consola
            // Declara la variable total con su valor inicial para utilizarla en este bloque lógico.
            let total = 0;
            // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
            for (let i = 0; i < 100000; i++) total += i;
            console.timeEnd("calculo"); // Imprime salida en consola
            consoleMirror.textContent = `Medición completada (ver tiempo exacto en Console). Suma: ${total}`; // Actualiza contenido en el DOM
        } else if (cmd === "group") {
            console.groupCollapsed("Grupo de Autenticación"); // Imprime salida en consola
            console.log("Paso 1: Validar token"); // Imprime salida en consola
            console.log("Paso 2: Cargar permisos"); // Imprime salida en consola
            console.groupEnd(); // Imprime salida en consola
            consoleMirror.textContent = "Grupo colapsado creado en Console."; // Actualiza contenido en el DOM
        }
    });
});
