/**
 * GUÍA INTERACTIVA: CONSOLE API Y DEBUGGING
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (liveConsole) para leer o actualizar su estado en la interfaz.
const liveConsole = document.getElementById("live-console");
// Declara la variable contadorClicks con su valor inicial para utilizarla en este bloque lógico.
let contadorClicks = 0;

// Función registrar(mensaje, tipo = "ok"): ejecuta esta operación dentro de console.log.js.
function registrar(mensaje, tipo = "ok") {
    // Crea dinámicamente un elemento DOM en linea para insertarlo sin inyectar HTML inseguro.
    const linea = document.createElement("div");
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Actualiza contenido en el DOM
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight;
}

// Declara la constante usuariosDemo con su valor inicial para utilizarla en este bloque lógico.
const usuariosDemo = [
    { id: 1, nombre: "Alice", rol: "Admin" },
    { id: 2, nombre: "Bob", rol: "Editor" },
    { id: 3, nombre: "Carla", rol: "Viewer" }
];

document.querySelectorAll("[data-con]").forEach((btn) => {
    // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
    btn.addEventListener("click", () => {
        // Declara la constante cmd con su valor inicial para utilizarla en este bloque lógico.
        const cmd = btn.dataset.con;

        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (cmd === "log") {
            // Declara la constante estado con su valor inicial para utilizarla en este bloque lógico.
            const estado = { usuario: "Alice", activo: true };
            console.log("Estado actual:", estado); // Imprime salida en consola
            document.getElementById("out-con-niveles").textContent = `console.log("Estado actual:", ${JSON.stringify(estado)})`; // Imprime salida en consola
            registrar(`console.log -> ${JSON.stringify(estado)}`, "ok"); // Imprime salida en consola
        } else if (cmd === "warn") {
            console.warn("Advertencia: método próximo a deprecarse."); // Imprime salida en consola
            document.getElementById("out-con-niveles").textContent = "⚠️ console.warn() emitido en amarillo."; // Imprime salida en consola
            registrar("console.warn -> Advertencia emitida.", "warn"); // Imprime salida en consola
        } else if (cmd === "error") {
            console.error("Error simulado: No se pudo conectar al servidor."); // Imprime salida en consola
            document.getElementById("out-con-niveles").textContent = "❌ console.error() emitido en rojo con stack trace."; // Imprime salida en consola
            registrar("console.error -> Error simulado emitido.", "err"); // Imprime salida en consola
        } else if (cmd === "assert") {
            console.assert(5 < 4, "Fallo de aserción: 5 no es menor que 4"); // Imprime salida en consola
            document.getElementById("out-con-niveles").textContent = "console.assert(5 < 4, ...) -> Condición falsa: registró error."; // Imprime salida en consola
            registrar("console.assert(5 < 4) falló y emitió error.", "err"); // Imprime salida en consola
        } else if (cmd === "table") {
            console.table(usuariosDemo, ["nombre", "rol"]); // Imprime salida en consola
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            document.getElementById("out-con-estruc").textContent =
                "Tabla enviada a DevTools:\n" + usuariosDemo.map((u) => `${u.id} | ${u.nombre} | ${u.rol}`).join("\n");
            registrar("console.table(usuariosDemo) renderizada en DevTools."); // Imprime salida en consola
        } else if (cmd === "group") {
            console.group("Proceso de Carga"); // Imprime salida en consola
            console.log("1. Validando sesión..."); // Imprime salida en consola
            console.log("2. Descargando perfil..."); // Imprime salida en consola
            console.groupEnd(); // Imprime salida en consola
            document.getElementById("out-con-estruc").textContent = "Grupo 'Proceso de Carga' creado y cerrado con groupEnd()."; // Actualiza contenido en el DOM
            registrar("console.group('Proceso de Carga') ejecutado."); // Imprime salida en consola
        } else if (cmd === "css") {
            console.log(
                "%c JS JUNIOR %c Consola estilizada con %c ",
                "background:#06b6d4;color:#083344;font-weight:bold;padding:2px 6px;border-radius:4px;",
                "color:#94a3b8;",
                "color:#34d399;font-weight:bold;"
            );
            document.getElementById("out-con-estruc").textContent = "Mensaje estilizado con %c enviado a DevTools."; // Actualiza contenido en el DOM
            registrar("console.log('%c...') con CSS enviado a DevTools."); // Imprime salida en consola
        } else if (cmd === "time") {
            // Declara la constante inicio con su valor inicial para utilizarla en este bloque lógico.
            const inicio = performance.now();
            console.time("bucle-500k"); // Imprime salida en consola
            // Declara la variable suma con su valor inicial para utilizarla en este bloque lógico.
            let suma = 0;
            // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
            for (let i = 0; i < 500_000; i++) suma += i;
            console.timeEnd("bucle-500k"); // Imprime salida en consola
            // Declara la constante ms con su valor inicial para utilizarla en este bloque lógico.
            const ms = (performance.now() - inicio).toFixed(2);
            document.getElementById("out-con-perf").textContent = `Bucle 500,000 iteraciones: ${ms} ms (suma=${suma})`; // Actualiza contenido en el DOM
            registrar(`console.timeEnd('bucle-500k'): ${ms} ms`); // Imprime salida en consola
        } else if (cmd === "count") {
            contadorClicks++;
            console.count("Botón count"); // Imprime salida en consola
            document.getElementById("out-con-perf").textContent = `Botón count: ${contadorClicks} ejecuciones`; // Actualiza contenido en el DOM
            registrar(`console.count('Botón count'): ${contadorClicks}`); // Imprime salida en consola
        } else if (cmd === "trace") {
            console.trace("Trazado de pila desde guía interactiva"); // Imprime salida en consola
            document.getElementById("out-con-perf").textContent = "console.trace() enviado a DevTools (muestra la pila de llamadas)."; // Imprime salida en consola
            registrar("console.trace() emitido en DevTools."); // Imprime salida en consola
        }
    });
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => {
    console.clear(); // Imprime salida en consola
    liveConsole.replaceChildren();
    registrar("Consola limpiada.");
});

registrar("Laboratorio de Console API listo.");
