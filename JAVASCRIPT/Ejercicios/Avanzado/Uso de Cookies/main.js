/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - EJERCICIO: USO DE COOKIES (CONSENTIMIENTO)
 * ARCHIVO: main.js
 * Gestiona creación, lectura, expiración UTC y UI del modal de cookies.
 * Documentación pedagógica LÍNEA POR LÍNEA en español.
 * ============================================================================
 */

// Activamos el modo estricto para evitar variables globales accidentales y errores silenciosos
"use strict";

/**
 * Calcula una fecha de expiración futura en formato UTC sumando 'dias' a la fecha actual.
 * @param {number} dias - Cantidad de días de vigencia de la cookie.
 * @returns {string} Fecha formateada en estándar UTC (ej. "Mon, 21 Dec 2026 19:00:00 GMT").
 */
const newFechaUTC = (dias) => {
    // Obtenemos la fecha y hora exacta del sistema en este instante
    const fecha = new Date();
    // Sumamos los milisegundos equivalentes a la cantidad de días solicitada
    fecha.setTime(fecha.getTime() + dias * 1000 * 60 * 60 * 24);
    // Convertimos el objeto Date a una cadena UTC válida para el atributo expires
    return fecha.toUTCString();
};

/**
 * Las claves históricas se conservan para no perder la elección ya guardada.
 * El respaldo en file:// se distingue de las cookies nativas; HTTP no finge una escritura.
 */
const CLAVES = ["acceptedCookies", "cookieAnalytics", "cookiePrefs"];

// Lee solo una cookie propia, conserva '=' en el valor y no expone otras cookies.
function leerCookieNativa(nombre) {
    try {
        const par = document.cookie.split(";").map(c => c.trim()).find(c => c.startsWith(nombre + "="));
        return { valor: par ? decodeURIComponent(par.slice(nombre.length + 1)) : null, disponible: true };
    } catch {
        return { valor: null, disponible: false };
    }
}

// El lector distingue ausencia, error de decodificación y almacenamiento inaccesible.
function leerPreferencia(cookieName) {
    if (!CLAVES.includes(cookieName)) return { valor: null, disponible: false };
    if (location.protocol !== "file:") return leerCookieNativa(cookieName);
    // En file:// el respaldo conserva la clave y caducidad históricas, no es una cookie.
    try {
        const dato = JSON.parse(localStorage.getItem("cookie_demo_" + cookieName) ?? "null");
        if (dato === null) return { valor: null, disponible: true };
        if (!Number.isFinite(dato.vence) || typeof dato.valor !== "string")
            return { valor: null, disponible: false };
        return { valor: dato.vence > Date.now() ? dato.valor : null, disponible: true };
    } catch {
        return { valor: null, disponible: false };
    }
}

// Una preferencia inválida no equivale a un consentimiento.
const obtenerCookie = cookieName => leerPreferencia(cookieName).valor;

const crearCookie = (par, dias) => {
    const separador = par.indexOf("="); // Divide por el primer igual, no por todos.
    if (separador <= 0) return false; // Un par mal formado no puede escribirse.
    const clave = par.slice(0, separador), valor = par.slice(separador + 1);
    // Mantiene exclusivamente las tres claves históricas de esta demostración.
    if (!CLAVES.includes(clave) || !Number.isSafeInteger(dias)) return false;
    try {
        if (location.protocol === "file:") {
            const respaldo = "cookie_demo_" + clave;
            if (dias <= 0) localStorage.removeItem(respaldo);
            else localStorage.setItem(respaldo, JSON.stringify({ valor, vence: Date.now() + dias * 86400000 }));
        } else {
            // Las cookies aplicables se envían al servidor; no se crea un consentimiento real de terceros.
            document.cookie = clave + "=" + encodeURIComponent(valor) + "; expires=" + newFechaUTC(dias) +
                "; Max-Age=" + Math.max(0, dias * 86400) + "; Path=/; SameSite=Lax" +
                (location.protocol === "https:" ? "; Secure" : "");
        }
        // Leer de vuelta confirma presencia/ausencia observable, no garantiza los 30 días.
        const leido = leerPreferencia(clave);
        return leido.disponible && leido.valor === (dias <= 0 ? null : valor);
    } catch {
        return false;
    }
};

// --- Referencias a los elementos de la interfaz ---
// Fondo y contenedor del modal de consentimiento
const modalBg = document.getElementById("cookieModalBg");
// Botón de aceptación de cookies
const btnAccept = document.getElementById("accept");
// Botón de rechazo de cookies
const btnDeny = document.getElementById("deny");
// Caja visual que muestra el estado actual (verde neón o rojo neón)
const cookieStatus = document.getElementById("cookieStatus");
// Elemento <code> que muestra exclusivamente los pares de esta práctica.
const cookieRaw = document.getElementById("cookieRaw");
// Botón para reabrir manualmente el modal y cambiar la preferencia
const btnReopenModal = document.getElementById("btnReopenModal");
// Botón para borrar la cookie usando max-age=0
const btnClearCookie = document.getElementById("btnClearCookie");

// Conserva el cierre pendiente para evitar carreras al reabrir el consentimiento.
let cierreModal = null;
let aperturaInicial = null; // Cancela la apertura automática si ya hubo interacción.

/** Muestra el consentimiento mediante el estado declarativo de la plantilla. */
function abrirModal() {
    clearTimeout(cierreModal); // Cancela la ocultación anterior.
    clearTimeout(aperturaInicial); // No abrir de nuevo por un temporizador antiguo.
    // Refleja las preferencias actuales para no reactivar categorías sin intención.
    const estado = obtenerCookie("acceptedCookies");
    const existe = estado === "si" || estado === "no";
    chkAnalytics.checked = existe ? obtenerCookie("cookieAnalytics") === "1" : false;
    chkPrefs.checked = existe ? obtenerCookie("cookiePrefs") === "1" : false;
    modalBg.dataset.modalState = "open"; // Activa la transición compartida.
    modalBg.removeAttribute("inert"); // Habilita los controles del diálogo.
    btnAccept.focus(); // Sitúa el foco dentro de la selección.
}

/** Oculta el consentimiento respetando la transición de salida existente. */
function cerrarModal() {
    clearTimeout(cierreModal); // Evita cierres simultáneos.
    clearTimeout(aperturaInicial); // Escape o confirmación cancelan la apertura inicial.
    modalBg.dataset.modalState = "closing"; // Inicia el desvanecimiento.
    btnReopenModal.focus(); // Devuelve el foco a un control visible.
    modalBg.setAttribute("inert", ""); // Impide navegar a controles en salida.
    cierreModal = setTimeout(() => { // Conserva la duración original.
        modalBg.dataset.modalState = "closed"; // Retira visualmente el diálogo.
    }, 450);
}

/**
 * Actualiza el panel visual con el estado actual de la cookie acceptedCookies.
 */
function actualizarEstadoUI(error = "") {
    // Contrasta las tres claves; una escritura parcial o una lectura fallida no acredita elección completa.
    const lecturas = CLAVES.map(clave => leerPreferencia(clave));
    const [estado, analitica, preferencias] = lecturas.map(dato => dato.valor);
    const categoriasValidas = [analitica, preferencias].every(valor => valor === "0" || valor === "1");
    // Muestra únicamente las tres claves de la práctica, nunca el resto de document.cookie.
    cookieRaw.textContent = (location.protocol === "file:" ? "Respaldo local (no cookie): " : "Cookies propias: ") +
        (CLAVES.map(clave => [clave, obtenerCookie(clave)]).filter(([,v]) => v !== null)
            .map(([clave,v]) => clave + "=" + v).join("; ") || "(vacío)");
    const incompleto = lecturas.some(dato => !dato.disponible) ||
        ((estado === "si" || estado === "no") && (!categoriasValidas || (estado === "no" && (analitica !== "0" || preferencias !== "0"))));
    if (error || incompleto) {
        cookieStatus.textContent = error || "Preferencia incompleta o lectura no disponible; revisa las categorías y vuelve a intentar.";
        cookieStatus.className = "cookie-status warning academy-feedback-result academy-feedback-warning";
        return;
    }

    // Aplicamos verde neón si aceptó, rojo neón si rechazó o estilo neutro si está pendiente
    if (estado === "si") {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        cookieStatus.textContent = "✅ Cookies aceptadas (acceptedCookies = si)";
        cookieStatus.className = "cookie-status success academy-feedback-result academy-feedback-success"; // Reutiliza el estado positivo compartido.
    } else if (estado === "no") {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        cookieStatus.textContent = "❌ Cookies rechazadas (acceptedCookies = no)";
        cookieStatus.className = "cookie-status error academy-feedback-result academy-feedback-warning"; // Rechazar es una decisión válida, no un fallo técnico.
    } else {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        cookieStatus.textContent = "⏳ Aún no has elegido una preferencia de cookies.";
        cookieStatus.className = "cookie-status warning academy-feedback-result academy-feedback-warning"; // Indica una decisión pendiente.
    }
}

// Referencia el nodo "chkAnalytics" en chkAnalytics para leer entradas o reflejar cambios en pantalla.
const chkAnalytics = document.getElementById("chkAnalytics");
// Referencia el nodo "chkPrefs" en chkPrefs para leer entradas o reflejar cambios en pantalla.
const chkPrefs = document.getElementById("chkPrefs");

// Al pulsar "Sí, aceptar", guardamos las cookies (consentimiento + categorías) por 30 días
btnAccept.addEventListener("click", () => {
    // Escribe categorías antes de confirmar la elección. Si alguna falla se informa el estado parcial.
    const resultados = [crearCookie(`cookieAnalytics=${chkAnalytics?.checked ? "1" : "0"}`, 30),
        crearCookie(`cookiePrefs=${chkPrefs?.checked ? "1" : "0"}`, 30)];
    const ok = resultados.every(Boolean) && crearCookie("acceptedCookies=si", 30);
    cerrarModal();
    actualizarEstadoUI(ok ? "" : "No se confirmó toda la preferencia; revisa cookies y vuelve a intentar.");
});

// Al pulsar "No, rechazar", guardamos "no" y desactivamos categorías opcionales
btnDeny.addEventListener("click", () => {
    const resultados = [crearCookie("cookieAnalytics=0", 30), crearCookie("cookiePrefs=0", 30)];
    const ok = resultados.every(Boolean) && crearCookie("acceptedCookies=no", 30);
    cerrarModal();
    actualizarEstadoUI(ok ? "" : "No se confirmó toda la preferencia de rechazo; revisa cookies.");
});

// Permite al usuario volver a abrir el modal manualmente cuando lo desee
btnReopenModal.addEventListener("click", () => {
    abrirModal();
});

// Elimina la cookie asignando expiración en el pasado/0 y vuelve a abrir el modal
btnClearCookie.addEventListener("click", () => {
    const resultados = CLAVES.map(clave => crearCookie(clave + "=", -1));
    actualizarEstadoUI(resultados.every(Boolean) ? "" : "No se confirmó la eliminación de todas las claves propias.");
    abrirModal();
});

// El diálogo actual limita el tabulador a sus opciones mientras está abierto; Escape permite
// dejar la decisión pendiente y volver al control que lo abre.
modalBg.addEventListener("keydown", event => {
    if (modalBg.dataset.modalState !== "open") return;
    if (event.key === "Escape") { event.preventDefault(); cerrarModal(); return; }
    if (event.key !== "Tab") return;
    const controles = [...modalBg.querySelectorAll("button:not([disabled]),input:not([disabled])")];
    const primero = controles[0], ultimo = controles.at(-1);
    if (event.shiftKey && document.activeElement === primero) { event.preventDefault(); ultimo.focus(); }
    else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primero.focus(); }
});

// Inicializamos la vista al cargar el documento
actualizarEstadoUI();

// Si el usuario aún no ha aceptado las cookies, mostramos el modal automáticamente tras 200 ms
if (!["si", "no"].includes(obtenerCookie("acceptedCookies")) ||
    !["0", "1"].includes(obtenerCookie("cookieAnalytics")) ||
    !["0", "1"].includes(obtenerCookie("cookiePrefs"))) {
    aperturaInicial = setTimeout(abrirModal, 200);
}
