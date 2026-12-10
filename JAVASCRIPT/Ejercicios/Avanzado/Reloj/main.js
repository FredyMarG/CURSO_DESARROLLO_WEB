/**
 * ==============================================================================
 * 🕰️ RELOJ DIGITAL MASTER: DATE, ZONAS HORARIAS, FORMATO 12H/24H Y CRONÓMETRO
 * ==============================================================================
 */
"use strict";

// Constante addZeros: almacena la función flecha que procesa esta acción en Reloj.
const addZeros = (n) => String(n).padStart(2, "0");

// Inicializa use12h con el valor false (estado reasignable) en Reloj.
let use12h = false;
// Inicializa timeZone con el valor "local" (estado reasignable) en Reloj.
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

// Constante actualizarHora: almacena la función flecha que procesa esta acción en Reloj.
const actualizarHora = () => {
    // Instancia Date en la constante now para gestionar su ciclo de vida o datos.
    const now = new Date();
    // Asigna a h el resultado de now.getHours() para su uso en Reloj.
    let h = now.getHours();
    // Asigna a m el resultado de now.getMinutes() para su uso en Reloj.
    let m = now.getMinutes();
    // Asigna a s el resultado de now.getSeconds() para su uso en Reloj.
    let s = now.getSeconds();

    // Comprueba la igualdad estricta (timeZone !== "local") evitando coerciones implícitas.
    if (timeZone !== "local") {
        // Asigna a parts el resultado de new Intl.DateTimeFormat("en-GB", { para su uso en Reloj.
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

    // Inicializa suffix con el valor "" (estado reasignable) en Reloj.
    let suffix = "";
    // Evalúa la condición (use12h) para decidir la rama de ejecución.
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

    // Evalúa la condición (fechaEl) para decidir la rama de ejecución.
    if (fechaEl) {
        // Constante opts: construye el objeto de configuración o estado para Reloj.
        const opts = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        // Comprueba la igualdad estricta (timeZone !== "local") evitando coerciones implícitas.
        if (timeZone !== "local") opts.timeZone = timeZone;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        fechaEl.textContent = new Intl.DateTimeFormat("es-ES", opts).format(now);
    }
};

// Evalúa la condición (btnFormato) para decidir la rama de ejecución.
if (btnFormato) {
    // Registra el manejador del evento "click" sobre btnFormato para responder a la interacción sin bloquear el hilo.
    btnFormato.addEventListener("click", () => {
        use12h = !use12h;
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        btnFormato.textContent = `Formato: ${use12h ? "12h" : "24h"}`;
        actualizarHora();
    });
}

// Evalúa la condición (zonaSelect) para decidir la rama de ejecución.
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

// Inicializa cronoRunning con el valor false (estado reasignable) en Reloj.
let cronoRunning = false;
// Inicializa cronoStart con el valor 0 (estado reasignable) en Reloj.
let cronoStart = 0;
// Inicializa cronoElapsed con el valor 0 (estado reasignable) en Reloj.
let cronoElapsed = 0;
// Inicializa cronoTimer con el valor null (estado reasignable) en Reloj.
let cronoTimer = null;

// Función renderCrono (sin parámetros): encapsula esta lógica de Reloj.
function renderCrono() {
    // Asigna a totalMs el resultado de cronoElapsed + (cronoRunning ? performance.now()… para su uso en Reloj.
    const totalMs = cronoElapsed + (cronoRunning ? performance.now() - cronoStart : 0);
    // Calcula el valor numérico mins a partir de Math.floor(totalMs / 60000).
    const mins = Math.floor(totalMs / 60000);
    // Calcula el valor numérico secs a partir de Math.floor((totalMs % 60000) / 1000).
    const secs = Math.floor((totalMs % 60000) / 1000);
    // Calcula el valor numérico tenths a partir de Math.floor((totalMs % 1000) / 100).
    const tenths = Math.floor((totalMs % 1000) / 100);
    // Evalúa la condición (cronoDisplay) cronoDisplay.textContent = `${addZeros…) para decidir la rama de ejecución.
    if (cronoDisplay) cronoDisplay.textContent = `${addZeros(mins)}:${addZeros(secs)}.${tenths}`;
}

// Evalúa la condición (btnCronoToggle) para decidir la rama de ejecución.
if (btnCronoToggle) {
    // Registra el manejador del evento "click" sobre btnCronoToggle para responder a la interacción sin bloquear el hilo.
    btnCronoToggle.addEventListener("click", () => {
        // Evalúa la condición (cronoRunning) para decidir la rama de ejecución.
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

// Evalúa la condición (btnCronoReset) para decidir la rama de ejecución.
if (btnCronoReset) {
    // Registra el manejador del evento "click" sobre btnCronoReset para responder a la interacción sin bloquear el hilo.
    btnCronoReset.addEventListener("click", () => {
        cronoRunning = false;
        cronoElapsed = 0;
        clearInterval(cronoTimer);
        // Evalúa la condición (btnCronoToggle) para decidir la rama de ejecución.
        if (btnCronoToggle) btnCronoToggle.textContent = "▶ Iniciar cronómetro";
        renderCrono();
    });
}
