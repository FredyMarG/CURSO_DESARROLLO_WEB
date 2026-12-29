/**
 * ==============================================================================
 * 🕰️ RELOJ DIGITAL MASTER: DATE, ZONAS HORARIAS, FORMATO 12H/24H Y CRONÓMETRO
 * Usa controles de index.html, Date e Intl para hora civil y performance.now() para medir tiempo transcurrido.
 * ==============================================================================
 */
"use strict";

// Convierte el número en texto y añade un cero a la izquierda si tiene un solo dígito.
const addZeros = (n) => String(n).padStart(2, "0");

// El formato 24 horas es inicial; true presenta horas de 1 a 12 y el sufijo AM/PM.
let use12h = false;
// "local" usa la configuración del dispositivo; las demás opciones son zonas IANA.
let timeZone = "local";

// Referencia el nodo ".hora" en horaEl para leer entradas o reflejar cambios en pantalla.
const horaEl = document.querySelector(".hora");
// Referencia el nodo ".min" en minEl para leer entradas o reflejar cambios en pantalla.
const minEl = document.querySelector(".min");
// Referencia el nodo ".seg" en segEl para leer entradas o reflejar cambios en pantalla.
const segEl = document.querySelector(".seg");
// Referencia el nodo "relojFecha" en fechaEl para leer entradas o reflejar cambios en pantalla.
const fechaEl = document.getElementById("relojFecha");
// Referencia el nodo "btnFormato" en btnFormato para leer entradas o reflejar cambios en pantalla.
const btnFormato = document.getElementById("btnFormato");
// Referencia el nodo "zonaHoraria" en zonaSelect para leer entradas o reflejar cambios en pantalla.
const zonaSelect = document.getElementById("zonaHoraria");

// Recalcula hora y fecha a partir del instante actual en cada actualización; no acumula segundos de callbacks.
const actualizarHora = () => {
    // Obtiene la marca temporal actual en now para formatear o medir el instante.
    const now = new Date();
    // Date obtiene las horas de la zona local del dispositivo.
    let h = now.getHours();
    // Los minutos pertenecen al mismo instante local.
    let m = now.getMinutes();
    // Los segundos completan la hora mostrada.
    let s = now.getSeconds();

    // Compara valor y tipo sin coerción implícita (timeZone !== "local").
    if (timeZone !== "local") {
        // Intl descompone el mismo instante en hora, minuto y segundo de la zona elegida.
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

    // Sin sufijo en formato 24 horas; en 12 horas se distingue mañana y tarde.
    let suffix = "";
    // Bifurca la lógica cuando se cumple (use12h).
    if (use12h) {
        suffix = h >= 12 ? " PM" : " AM"; // El mediodía es PM y la medianoche AM.
        h = h % 12 || 12; // La medianoche y el mediodía se muestran como 12, no 00.
    }

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    horaEl.textContent = addZeros(h);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    minEl.textContent = addZeros(m);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    segEl.textContent = addZeros(s) + suffix;

    // Bifurca la lógica cuando se cumple (fechaEl).
    if (fechaEl) {
        // Constante opts: construye el objeto de configuración o estado para Reloj.
        const opts = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
        // Compara valor y tipo sin coerción implícita (timeZone !== "local").
        if (timeZone !== "local") opts.timeZone = timeZone;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        fechaEl.textContent = new Intl.DateTimeFormat("es-ES", opts).format(now);
    }
};

// Bifurca la lógica cuando se cumple (btnFormato).
if (btnFormato) {
    // Escucha el evento "click" en btnFormato para actualizar el estado y la vista ante la interacción.
    btnFormato.addEventListener("click", () => {
        use12h = !use12h;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        btnFormato.textContent = `Formato: ${use12h ? "12h" : "24h"}`;
        actualizarHora();
    });
}

// Bifurca la lógica cuando se cumple (zonaSelect).
if (zonaSelect) {
    // Escucha el evento "change" en zonaSelect para actualizar el estado y la vista ante la interacción.
    zonaSelect.addEventListener("change", () => {
        timeZone = zonaSelect.value;
        actualizarHora();
    });
}

actualizarHora(); // Primer pintado inmediato.
// Solicita actualizaciones cada segundo; el navegador puede retrasarlas (por ejemplo, en otra pestaña).
setInterval(actualizarHora, 1000);

// Cronómetro de precisión basado en performance.now()
const cronoDisplay = document.getElementById("cronoDisplay");
// Referencia el nodo "btnCronoToggle" en btnCronoToggle para leer entradas o reflejar cambios en pantalla.
const btnCronoToggle = document.getElementById("btnCronoToggle");
// Referencia el nodo "btnCronoReset" en btnCronoReset para leer entradas o reflejar cambios en pantalla.
const btnCronoReset = document.getElementById("btnCronoReset");

// true significa que hay un tramo activo de cronómetro; false mantiene el último acumulado.
let cronoRunning = false;
// Marca monotónica del inicio del tramo activo, en milisegundos.
let cronoStart = 0;
// Acumula únicamente tramos completados antes de las pausas.
let cronoElapsed = 0;
// Guarda el identificador del único intervalo de refresco para cancelarlo al pausar o reiniciar.
let cronoTimer = null;

// Representa la duración medida; el intervalo de refresco no es la fuente de tiempo.
function renderCrono() {
    // Suma al acumulado solo el tramo activo, medido con reloj monotónico.
    const totalMs = cronoElapsed + (cronoRunning ? performance.now() - cronoStart : 0);
    // Calcula mins aplicando operaciones numéricas nativas de Math.
    const mins = Math.floor(totalMs / 60000);
    // Calcula secs aplicando operaciones numéricas nativas de Math.
    const secs = Math.floor((totalMs % 60000) / 1000);
    // Calcula tenths aplicando operaciones numéricas nativas de Math.
    const tenths = Math.floor((totalMs % 1000) / 100);
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (cronoDisplay) cronoDisplay.textContent = `${addZeros(mins)}:${addZeros(secs)}.${tenths}`;
}

// Bifurca la lógica cuando se cumple (btnCronoToggle).
if (btnCronoToggle) {
    // Escucha el evento "click" en btnCronoToggle para actualizar el estado y la vista ante la interacción.
    btnCronoToggle.addEventListener("click", () => {
        // Bifurca la lógica cuando se cumple (cronoRunning).
        if (cronoRunning) {
            cronoElapsed += performance.now() - cronoStart;
            cronoRunning = false;
            clearInterval(cronoTimer);
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            btnCronoToggle.textContent = "▶ Reanudar";
            btnCronoToggle.classList.remove("academy-feedback-success"); // Retira el indicador de actividad al pausar.
        } else {
            cronoStart = performance.now();
            cronoRunning = true;
            cronoTimer = setInterval(renderCrono, 100);
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            btnCronoToggle.textContent = "⏸ Pausar";
            btnCronoToggle.classList.add("academy-feedback-success"); // Identifica el cronómetro activo.
        }
        renderCrono();
    });
}

// Bifurca la lógica cuando se cumple (btnCronoReset).
if (btnCronoReset) {
    // Escucha el evento "click" en btnCronoReset para actualizar el estado y la vista ante la interacción.
    btnCronoReset.addEventListener("click", () => {
        cronoRunning = false;
        cronoElapsed = 0;
        clearInterval(cronoTimer);
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        if (btnCronoToggle) { // Restablece el control después del reinicio.
            btnCronoToggle.textContent = "▶ Iniciar cronómetro";
            btnCronoToggle.classList.remove("academy-feedback-success"); // El cronómetro ya no está activo.
        }
        renderCrono();
    });
}
