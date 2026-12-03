/**
 * ==============================================================================
 * 🕰️ RELOJ DIGITAL MASTER: DATE, ZONAS HORARIAS, FORMATO 12H/24H Y CRONÓMETRO
 * ==============================================================================
 */
"use strict";

const addZeros = (n) => String(n).padStart(2, "0");

let use12h = false;
let timeZone = "local";

const horaEl = document.querySelector(".hora");
const minEl = document.querySelector(".min");
const segEl = document.querySelector(".seg");
const fechaEl = document.getElementById("relojFecha");
const btnFormato = document.getElementById("btnFormato");
const zonaSelect = document.getElementById("zonaHoraria");

const actualizarHora = () => {
    const now = new Date();
    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    if (timeZone !== "local") {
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

    let suffix = "";
    if (use12h) {
        suffix = h >= 12 ? " PM" : " AM";
        h = h % 12 || 12;
    }

    horaEl.textContent = addZeros(h);
    minEl.textContent = addZeros(m);
    segEl.textContent = addZeros(s) + suffix;

    if (fechaEl) {
        const opts = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        if (timeZone !== "local") opts.timeZone = timeZone;
        fechaEl.textContent = new Intl.DateTimeFormat("es-ES", opts).format(now);
    }
};

if (btnFormato) {
    btnFormato.addEventListener("click", () => {
        use12h = !use12h;
        btnFormato.textContent = `Formato: ${use12h ? "12h" : "24h"}`;
        actualizarHora();
    });
}

if (zonaSelect) {
    zonaSelect.addEventListener("change", () => {
        timeZone = zonaSelect.value;
        actualizarHora();
    });
}

actualizarHora();
setInterval(actualizarHora, 1000);

// Cronómetro de precisión basado en performance.now()
const cronoDisplay = document.getElementById("cronoDisplay");
const btnCronoToggle = document.getElementById("btnCronoToggle");
const btnCronoReset = document.getElementById("btnCronoReset");

let cronoRunning = false;
let cronoStart = 0;
let cronoElapsed = 0;
let cronoTimer = null;

function renderCrono() {
    const totalMs = cronoElapsed + (cronoRunning ? performance.now() - cronoStart : 0);
    const mins = Math.floor(totalMs / 60000);
    const secs = Math.floor((totalMs % 60000) / 1000);
    const tenths = Math.floor((totalMs % 1000) / 100);
    if (cronoDisplay) cronoDisplay.textContent = `${addZeros(mins)}:${addZeros(secs)}.${tenths}`;
}

if (btnCronoToggle) {
    btnCronoToggle.addEventListener("click", () => {
        if (cronoRunning) {
            cronoElapsed += performance.now() - cronoStart;
            cronoRunning = false;
            clearInterval(cronoTimer);
            btnCronoToggle.textContent = "▶ Reanudar";
        } else {
            cronoStart = performance.now();
            cronoRunning = true;
            cronoTimer = setInterval(renderCrono, 100);
            btnCronoToggle.textContent = "⏸ Pausar";
        }
        renderCrono();
    });
}

if (btnCronoReset) {
    btnCronoReset.addEventListener("click", () => {
        cronoRunning = false;
        cronoElapsed = 0;
        clearInterval(cronoTimer);
        if (btnCronoToggle) btnCronoToggle.textContent = "▶ Iniciar cronómetro";
        renderCrono();
    });
}
