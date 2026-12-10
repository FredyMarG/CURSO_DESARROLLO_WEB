/**
 * GUÍA INTERACTIVA: CONSOLE API Y DEBUGGING
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (liveConsole) para leer o actualizar su estado en la interfaz.
const liveConsole = document.getElementById("live-console");
// Inicializa contadorClicks con el valor 0 (estado reasignable) en 12. Console.log.
let contadorClicks = 0;

// Función registrar (recibiendo (mensaje, tipo = "ok")): encapsula esta lógica de 12. Console.log.
function registrar(mensaje, tipo = "ok") {
    // Crea dinámicamente un elemento DOM en linea para insertarlo sin inyectar HTML inseguro.
    const linea = document.createElement("div");
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Actualiza contenido en el DOM
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight;
}

// Constante usuariosDemo: inicializa el arreglo de elementos ([).
const usuariosDemo = [
    { id: 1, nombre: "Alice", rol: "Admin" },
    { id: 2, nombre: "Bob", rol: "Editor" },
    { id: 3, nombre: "Carla", rol: "Viewer" }
];

document.querySelectorAll("[data-con]").forEach((btn) => {
    // Registra el manejador del evento "click" sobre btn para responder a la interacción sin bloquear el hilo.
    btn.addEventListener("click", () => {
        // Asigna a cmd el resultado de btn.dataset.con para su uso en 12. Console.log.
        const cmd = btn.dataset.con;

        // Comprueba la igualdad estricta (cmd === "log") evitando coerciones implícitas.
        if (cmd === "log") {
            // Constante estado: construye el objeto de configuración o estado para 12. Console.log.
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
            // Asigna a inicio el resultado de performance.now() para su uso en 12. Console.log.
            const inicio = performance.now();
            console.time("bucle-500k"); // Imprime salida en consola
            // Inicializa suma con el valor 0 (estado reasignable) en 12. Console.log.
            let suma = 0;
            // Recorre la secuencia (let i = 0; i < 500_000; i++) aplicando la lógica por iteración.
            for (let i = 0; i < 500_000; i++) suma += i;
            console.timeEnd("bucle-500k"); // Imprime salida en consola
            // Calcula el valor numérico ms a partir de (performance.now() - inicio).toFixed(2).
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
