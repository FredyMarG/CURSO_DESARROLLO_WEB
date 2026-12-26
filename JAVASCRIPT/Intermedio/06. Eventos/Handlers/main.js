/** // Guía Interactiva — Event Handlers Modernos. Usa controles de index.html; no usa red ni modifica progreso. */

const onceOutput = document.getElementById("onceOutput"); // Estado del listener de un solo uso.
const btnOnce = document.getElementById("btnOnce"); // Botón nativo de la primera práctica.

btnOnce.addEventListener("click", () => { // Registra escuchador de evento en el DOM
    onceOutput.className = "output ok";
    onceOutput.textContent = "¡Ejecutado! Este listener ya fue removido automáticamente ({ once: true })."; // Actualiza contenido en el DOM
    btnOnce.textContent = "Listener consumido"; // Actualiza contenido en el DOM
}, { once: true });

// 2. AbortController para remover listeners limpiamente
const btnTarget = document.getElementById("btnTarget"); // Elemento cuya escucha se activa o retira.
const abortOutput = document.getElementById("abortOutput"); // Estado del grupo de listeners.
let clickCount = 0; // Solo aumenta mientras el listener siga conectado.
let controller = null; // No existe grupo hasta activarlo por primera vez.

function activarListener() { // Define función reutilizable
    if (controller) controller.abort(); // Retira el grupo anterior sin duplicar escuchas.
    controller = new AbortController();
    btnTarget.addEventListener("click", () => { // Registra escuchador de evento en el DOM
        clickCount += 1;
        abortOutput.className = "output ok";
        abortOutput.textContent = `Clic #${clickCount} registrado.`; // Actualiza contenido en el DOM
    }, { signal: controller.signal });
    abortOutput.className = "output";
    abortOutput.textContent = "Listener activo: haz clic en \"Botón de Prueba\"."; // Actualiza contenido en el DOM
}

document.getElementById("btnAbort").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    if (controller) controller.abort(); // Retira el grupo anterior sin duplicar escuchas.
    abortOutput.className = "output";
    abortOutput.textContent = "Listener desconectado con controller.abort()."; // Actualiza contenido en el DOM
});

document.getElementById("btnRebind").addEventListener("click", activarListener); // Obtiene referencia al elemento del DOM
activarListener();

// 3. CustomEvent
const customMsgInput = document.getElementById("customMsgInput"); // Dato ficticio del evento personalizado.
const customOutput = document.getElementById("customOutput"); // Salida de detail como texto literal.

document.addEventListener("usuario:notificacion", (e) => { // Registra escuchador de evento en el DOM
    customOutput.className = "output ok";
    customOutput.textContent = `CustomEvent recibido [${e.detail.hora}]: "${e.detail.mensaje}"`; // Actualiza contenido en el DOM
});

document.getElementById("btnDispatchCustom").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    document.dispatchEvent(new CustomEvent("usuario:notificacion", {
        detail: {
            mensaje: customMsgInput.value.trim() || "Sin mensaje",
            hora: new Date().toLocaleTimeString()
        }
    }));
});

