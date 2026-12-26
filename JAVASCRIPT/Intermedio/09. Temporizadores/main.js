/** Laboratorio M31: controla intervalos, tareas únicas y orden de ejecución.
 * Depende de los controles de index.html y del cambio de clase de slides.js; no requiere red. */
(function () {
    "use strict"; // Detecta asignaciones accidentales a variables no declaradas.
    const get = (id) => document.getElementById(id); // Recupera los controles de la presentación por ID.
    const slider = get("tmMs"); // El estudiante elige el periodo solicitado.
    const stage = get("simStage"); // Muestra estado, ticks y medida.
    const code = get("simCode"); // Ejemplo generado con el periodo seleccionado.
    const timeoutOutput = get("timeoutOutput"); // Estado de tarea única.
    const cancel = get("btnCancelTimeout"); // Se habilita solo mientras hay una tarea.
    const loop = get("loopOutput"); // Lista de mensajes de orden de ejecución.
    const status = get("tmStatus"); // Anuncia acciones, no cada tick de alta frecuencia.
    let interval = null, timeout = null, loopId = null; // Identificadores independientes; null significa inactivo.
    let revision = 0, ticks = 0, started = 0, elapsed = 0; // Versión de prueba, conteo y tiempo monotónico (ms).

    // Cancela el identificador anterior y conserva la última medida.
    function stopInterval() {
        if (interval !== null) {
            clearInterval(interval); // Evita futuras llamadas del intervalo actual.
            elapsed = performance.now() - started; // Mide tiempo, no lo deduce del número de callbacks.
            interval = null; // Permite identificar que ya no hay intervalo activo.
        }
    }
    // Actualiza solo texto; message agrega contexto opcional de una acción.
    function render(message = "") {
        get("tmMsVal").textContent = slider.value + " ms"; // Etiqueta del control.
        stage.textContent = (interval === null ? "Detenido" : "Activo") + " · Ticks: " + ticks +
            " · Tiempo medido: " + (elapsed / 1000).toFixed(2) + " s" + (message ? " · " + message : "");
        // El código generado no se evalúa, se muestra como referencia.
        code.textContent = "const id = setInterval(() => ticks++, " + slider.value +
            ");\nclearInterval(id); // al detener";
    }
    get("tmStart").addEventListener("click", () => {
        stopInterval(); // Reiniciar no acumula intervalos.
        ticks = 0; // El nuevo experimento comienza sin ticks.
        elapsed = 0; // Reinicia la medida mostrada.
        started = performance.now(); // Punto de referencia monotónico.
        interval = setInterval(() => {
            ticks += 1; // Cuenta una ejecución efectiva del callback.
            elapsed = performance.now() - started; // Mide tiempo, no lo deduce del número de callbacks.
            render();
        }, Number(slider.value)); // El valor de input es cadena; se convierte a ms.
        render();
        status.textContent = "Intervalo iniciado.";
    });
    get("tmStop").addEventListener("click", () => { stopInterval(); render(); status.textContent = "Intervalo detenido."; });
    slider.addEventListener("input", () => {
        stopInterval();
        render("Nuevo periodo; pulsa Iniciar para aplicarlo.");
        status.textContent = "Intervalo detenido; nuevo periodo seleccionado.";
    });

    // Cancela la tarea única, distinta del intervalo.
    function stopTimeout() {
        if (timeout !== null) clearTimeout(timeout); // Una tarea ya ejecutada no se puede deshacer.
        timeout = null; // Restablece la marca de tarea pendiente.
        cancel.disabled = true; // Ya no hay una tarea que cancelar.
    }
    get("btnStartTimeout").addEventListener("click", () => {
        stopTimeout();
        const input = get("delayInput");
        const ms = input.valueAsNumber; // Vacío o texto inválido se representa con NaN.
        if (!Number.isInteger(ms) || ms < 0 || ms > 5000) { // Rango de la práctica (incluye 0).
            timeoutOutput.textContent = "Indica un entero de 0 a 5000 ms.";
            input.setAttribute("aria-invalid", "true");
            return; // No programa un callback inválido.
        }
        input.removeAttribute("aria-invalid");
        const begin = performance.now(); // Mide desde la solicitud.
        timeoutOutput.textContent = "Programado: " + ms + " ms.";
        cancel.disabled = false; // Ahora existe una tarea cancelable.
        timeout = setTimeout(() => {
            timeout = null; // Restablece la marca de tarea pendiente.
            cancel.disabled = true; // Ya no hay una tarea que cancelar.
            timeoutOutput.textContent = "Ejecutado; retardo solicitado " + ms +
                " ms, tiempo medido " + Math.round(performance.now() - begin) + " ms.";
        }, ms);
    });
    cancel.addEventListener("click", () => {
        stopTimeout();
        timeoutOutput.textContent = "Temporizador cancelado.";
    });

    // Cada ejecución invalida las microtareas y el timer de la demostración anterior.
    get("btnEventLoop").addEventListener("click", () => {
        if (loopId !== null) clearTimeout(loopId);
        const current = ++revision; // Token que distingue clics rápidos.
        loop.replaceChildren(); // Comienza una traza nueva.
        const line = (text) => {
            if (current !== revision) return; // Descarta resultados de experimentos anteriores.
            const row = document.createElement("div"); // Crea una fila sin interpretar marcado.
            row.textContent = text; // Inserta texto literal.
            loop.append(row); // Conserva el orden de ejecución observado.
        };
        line("1. Inicio síncrono");
        loopId = setTimeout(() => {
            loopId = null;
            line("4. Tarea: setTimeout");
        }, 0);
        Promise.resolve().then(() => line("3. Microtarea: Promesa")); // Ampliación M33: se procesa antes de la siguiente tarea timer.
        line("2. Fin síncrono");
    });
    // Salir de la práctica cancela intervalos y tareas pendientes; el token invalida microtareas.
    function limpiar() {
        stopInterval();
        render();
        stopTimeout();
        timeoutOutput.textContent = "Sin tarea pendiente.";
        ++revision;
        if (loopId !== null) clearTimeout(loopId);
        loopId = null;
        status.textContent = "Intervalo detenido.";
    }
    window.addEventListener("pagehide", limpiar); // Libera al salir del documento.
    // La plantilla real mueve los controles a una tarjeta continua (.jr-card);
    // en el modo heredado sí puede existir una sección .slide. No se observa null.
    const slide = stage.closest(".slide");
    if (slide && typeof MutationObserver === "function") {
        new MutationObserver(() => {
            if (!slide.classList.contains("active")) limpiar();
        }).observe(slide, {attributes:true, attributeFilter:["class"]});
    }
    // En ambos modos, al ocultar el documento se descarta toda tarea pendiente.
    document.addEventListener("visibilitychange", () => { if (document.hidden) limpiar(); });
    render();
})();
