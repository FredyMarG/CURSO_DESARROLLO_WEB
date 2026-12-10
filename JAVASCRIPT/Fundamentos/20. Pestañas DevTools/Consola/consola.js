// DevTools Lab — Pestaña Console

// Referencia el nodo "consoleMirror" en consoleMirror para leer entradas o reflejar cambios en pantalla.
const consoleMirror = document.getElementById("consoleMirror");
// Constante usuarios: inicializa el arreglo de elementos ([).
const usuarios = [
    { id: 1, nombre: "Ana", nivel: "Senior" },
    { id: 2, nombre: "Luis", nivel: "Mid" }
];

document.querySelectorAll("[data-cmd]").forEach((btn) => {
    // Escucha el evento "click" en btn para actualizar el estado y la vista ante la interacción.
    btn.addEventListener("click", () => {
        // Lee el metadato HTML data-* asociado en cmd para decidir la variante a ejecutar.
        const cmd = btn.dataset.cmd;

        // Compara valor y tipo sin coerción implícita (cmd === "log").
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
            // Valor numérico inicial total (0) usado como punto de partida o límite.
            let total = 0;
            // Itera paso a paso sobre la colección o rango hasta agotar la condición.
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
