/**
 * ==============================================================================
 * 🕰️ RELOJ DIGITAL MASTER: DATE, ZONAS HORARIAS, FORMATO 12H/24H Y CRONÓMETRO
 * ==============================================================================
 */
"use strict";

// Declara la constante addZeros con su valor inicial para utilizarla en este bloque lógico.
const addZeros = (n) => String(n).padStart(2, "0");

// Declara la variable use12h con su valor inicial para utilizarla en este bloque lógico.
let use12h = false;
// Declara la variable timeZone con su valor inicial para utilizarla en este bloque lógico.
let timeZone = "local";

// Obtiene la referencia DOM (horaEl) para leer o actualizar su estado en la interfaz.
const horaEl = document.querySelector(".hora");
// Obtiene la referencia DOM (minEl) para leer o actualizar su estado en la interfaz.
const minEl = document.querySelector(".min");
// Obtiene la referencia DOM (segEl) para leer o actualizar su estado en la interfaz.
const segEl = document.querySelector(".seg");
// Obtiene la referencia DOM (fechaEl) para leer o actualizar su estado en la interfaz.
const fechaEl = document.getElementById("relojFecha");
// Obtiene la referencia DOM (btnFormato) para leer o actualizar su estado en la interfaz.
const btnFormato = document.getElementById("btnFormato");
// Obtiene la referencia DOM (zonaSelect) para leer o actualizar su estado en la interfaz.
const zonaSelect = document.getElementById("zonaHoraria");

// Declara la constante actualizarHora con su valor inicial para utilizarla en este bloque lógico.
const actualizarHora = () => {
    // Instancia Date en la constante now para gestionar su ciclo de vida o datos.
    const now = new Date();
    // Declara la variable h con su valor inicial para utilizarla en este bloque lógico.
    let h = now.getHours();
    // Declara la variable m con su valor inicial para utilizarla en este bloque lógico.
    let m = now.getMinutes();
    // Declara la variable s con su valor inicial para utilizarla en este bloque lógico.
    let s = now.getSeconds();

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (timeZone !== "local") {
        // Declara la constante parts con su valor inicial para utilizarla en este bloque lógico.
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        }).formatToParts(now);
        h = Number(parts.find((p) => p.type === "hour").value);
        m = Number(parts.find((p) => p.type === "minute").value);
        s = Number(parts.find((p) => p.type === "second").value);
    }

    // Declara la variable suffix con su valor inicial para utilizarla en este bloque lógico.
    let suffix = "";
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (use12h) {
        suffix = h >= 12 ? " PM" : " AM";
        h = h % 12 || 12;
    }

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    horaEl.textContent = addZeros(h);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    minEl.textContent = addZeros(m);
    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    segEl.textContent = addZeros(s) + suffix;

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (fechaEl) {
        // Declara la constante opts con su valor inicial para utilizarla en este bloque lógico.
        const opts = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (timeZone !== "local") opts.timeZone = timeZone;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        fechaEl.textContent = new Intl.DateTimeFormat("es-ES", opts).format(now);
    }
};

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (btnFormato) {
    // Registra el manejador del evento "click" sobre btnFormato para responder a la interacción sin bloquear el hilo.
    btnFormato.addEventListener("click", () => {
        use12h = !use12h;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        btnFormato.textContent = `Formato: ${use12h ? "12h" : "24h"}`;
        actualizarHora();
    });
}

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (zonaSelect) {
    // Registra el manejador del evento "change" sobre zonaSelect para responder a la interacción sin bloquear el hilo.
    zonaSelect.addEventListener("change", () => {
        timeZone = zonaSelect.value;
        actualizarHora();
    });
}

actualizarHora();
setInterval(actualizarHora, 1000);

// Cronómetro de precisión basado en performance.now()
const cronoDisplay = document.getElementById("cronoDisplay");
// Obtiene la referencia DOM (btnCronoToggle) para leer o actualizar su estado en la interfaz.
const btnCronoToggle = document.getElementById("btnCronoToggle");
// Obtiene la referencia DOM (btnCronoReset) para leer o actualizar su estado en la interfaz.
const btnCronoReset = document.getElementById("btnCronoReset");

// Declara la variable cronoRunning con su valor inicial para utilizarla en este bloque lógico.
let cronoRunning = false;
// Declara la variable cronoStart con su valor inicial para utilizarla en este bloque lógico.
let cronoStart = 0;
// Declara la variable cronoElapsed con su valor inicial para utilizarla en este bloque lógico.
let cronoElapsed = 0;
// Declara la variable cronoTimer con su valor inicial para utilizarla en este bloque lógico.
let cronoTimer = null;

// Función renderCrono(sin parámetros): ejecuta esta operación dentro de main.js.
function renderCrono() {
    // Declara la constante totalMs con su valor inicial para utilizarla en este bloque lógico.
    const totalMs = cronoElapsed + (cronoRunning ? performance.now() - cronoStart : 0);
    // Declara la constante mins con su valor inicial para utilizarla en este bloque lógico.
    const mins = Math.floor(totalMs / 60000);
    // Declara la constante secs con su valor inicial para utilizarla en este bloque lógico.
    const secs = Math.floor((totalMs % 60000) / 1000);
    // Declara la constante tenths con su valor inicial para utilizarla en este bloque lógico.
    const tenths = Math.floor((totalMs % 1000) / 100);
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (cronoDisplay) cronoDisplay.textContent = `${addZeros(mins)}:${addZeros(secs)}.${tenths}`;
}

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (btnCronoToggle) {
    // Registra el manejador del evento "click" sobre btnCronoToggle para responder a la interacción sin bloquear el hilo.
    btnCronoToggle.addEventListener("click", () => {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (cronoRunning) {
            cronoElapsed += performance.now() - cronoStart;
            cronoRunning = false;
            clearInterval(cronoTimer);
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            btnCronoToggle.textContent = "▶ Reanudar";
        } else {
            cronoStart = performance.now();
            cronoRunning = true;
            cronoTimer = setInterval(renderCrono, 100);
            // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
            btnCronoToggle.textContent = "⏸ Pausar";
        }
        renderCrono();
    });
}

// Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
if (btnCronoReset) {
    // Registra el manejador del evento "click" sobre btnCronoReset para responder a la interacción sin bloquear el hilo.
    btnCronoReset.addEventListener("click", () => {
        cronoRunning = false;
        cronoElapsed = 0;
        clearInterval(cronoTimer);
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (btnCronoToggle) btnCronoToggle.textContent = "▶ Iniciar cronómetro";
        renderCrono();
    });
}
