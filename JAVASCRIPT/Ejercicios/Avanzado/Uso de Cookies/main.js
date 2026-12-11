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
 * Crea o actualiza una cookie con fecha de expiración en días y atributos seguros.
 * Incluye respaldo en localStorage por si el navegador bloquea document.cookie en protocolo file://.
 * @param {string} name - Par clave=valor de la cookie (ej. "acceptedCookies=si").
 * @param {number} dias - Días de duración (0 o negativo la elimina).
 */
const crearCookie = (name, dias) => {
    const separador = name.indexOf("="); // Separa la clave del valor.
    const clave = name.slice(0, separador);
    const valor = name.slice(separador + 1);
    document.cookie = `${clave}=${encodeURIComponent(valor)}; expires=${newFechaUTC(dias)}; path=/; SameSite=Lax`;
    try {
        const respaldo = "cookie_demo_" + clave;
        if (dias <= 0 || location.protocol !== "file:") localStorage.removeItem(respaldo);
        else localStorage.setItem(respaldo, JSON.stringify({ valor, vence: Date.now() + dias * 86400000 }));
    } catch (_) { /* El almacenamiento puede estar bloqueado. */ }
};

/**
 * Busca y devuelve el valor de una cookie específica por su nombre.
 * @param {string} cookieName - Nombre de la cookie a consultar.
 * @returns {string|null} El valor guardado, o null si no existe.
 */
const obtenerCookie = (cookieName) => {
    // Leemos la cadena completa de cookies accesibles en el documento
    const cookies = document.cookie ? document.cookie.split(";") : [];
    // Recorremos cada par clave=valor separado por punto y coma
    for (let i = 0; i < cookies.length; i++) {
        // Eliminamos espacios en blanco sobrantes alrededor del par
        const cookie = cookies[i].trim();
        // Comprobamos si empieza exactamente con "nombre="
        if (cookie.startsWith(`${cookieName}=`)) {
            // Devolvemos la porción posterior al signo '='
            return decodeURIComponent(cookie.slice(cookieName.length + 1));
        }
    }

    // Respaldo para entornos file:// donde algunos navegadores no persisten document.cookie
    try {
        // Lee el estado guardado previamente en localStorage si existe una sesión anterior.
        if (location.protocol !== "file:") return null;
        const respaldo = JSON.parse(localStorage.getItem(`cookie_demo_${cookieName}`) || "null");
        return respaldo && respaldo.vence > Date.now() ? respaldo.valor : null;
    } catch (_) {
        // Entrega null al invocador.
        return null;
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
// Elemento <code> que imprime el valor actual de document.cookie
const cookieRaw = document.getElementById("cookieRaw");
// Botón para reabrir manualmente el modal y cambiar la preferencia
const btnReopenModal = document.getElementById("btnReopenModal");
// Botón para borrar la cookie usando max-age=0
const btnClearCookie = document.getElementById("btnClearCookie");

// Conserva el cierre pendiente para evitar carreras al reabrir el consentimiento.
let cierreModal = null;

/** Muestra el consentimiento mediante el estado declarativo de la plantilla. */
function abrirModal() {
    clearTimeout(cierreModal); // Cancela la ocultación anterior.
    modalBg.dataset.modalState = "open"; // Activa la transición compartida.
    modalBg.removeAttribute("inert"); // Habilita los controles del diálogo.
}

/** Oculta el consentimiento respetando la transición de salida existente. */
function cerrarModal() {
    clearTimeout(cierreModal); // Evita cierres simultáneos.
    modalBg.dataset.modalState = "closing"; // Inicia el desvanecimiento.
    modalBg.setAttribute("inert", ""); // Impide navegar a controles en salida.
    cierreModal = setTimeout(() => { // Conserva la duración original.
        modalBg.dataset.modalState = "closed"; // Retira visualmente el diálogo.
    }, 450);
}

/**
 * Actualiza el panel visual con el estado actual de la cookie acceptedCookies.
 */
function actualizarEstadoUI() {
    // Consultamos el valor actual de la cookie
    const estado = obtenerCookie("acceptedCookies");
    // Mostramos el contenido real de document.cookie (o aviso si está vacío en file://)
    cookieRaw.textContent = document.cookie || (estado ? `acceptedCookies=${estado} (respaldo local)` : "(vacío)");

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
    crearCookie("acceptedCookies=si", 30);
    crearCookie(`cookieAnalytics=${chkAnalytics && chkAnalytics.checked ? "1" : "0"}`, 30);
    crearCookie(`cookiePrefs=${chkPrefs && chkPrefs.checked ? "1" : "0"}`, 30);
    cerrarModal();
    actualizarEstadoUI();
});

// Al pulsar "No, rechazar", guardamos "no" y desactivamos categorías opcionales
btnDeny.addEventListener("click", () => {
    crearCookie("acceptedCookies=no", 30);
    crearCookie("cookieAnalytics=0", 30);
    crearCookie("cookiePrefs=0", 30);
    cerrarModal();
    actualizarEstadoUI();
});

// Permite al usuario volver a abrir el modal manualmente cuando lo desee
btnReopenModal.addEventListener("click", () => {
    abrirModal();
});

// Elimina la cookie asignando expiración en el pasado/0 y vuelve a abrir el modal
btnClearCookie.addEventListener("click", () => {
    for (const clave of ["acceptedCookies", "cookieAnalytics", "cookiePrefs"]) crearCookie(clave + "=", -1);
    actualizarEstadoUI();
    abrirModal();
});

// Inicializamos la vista al cargar el documento
actualizarEstadoUI();

// Si el usuario aún no ha aceptado las cookies, mostramos el modal automáticamente tras 200 ms
if (!["si", "no"].includes(obtenerCookie("acceptedCookies"))) {
    setTimeout(abrirModal, 200);
}
