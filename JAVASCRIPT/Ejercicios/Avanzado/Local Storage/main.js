/**
 * ==============================================================================
 * 💾 EJERCICIO PRÁCTICO: SISTEMA DE PREFERENCIA DE IDIOMA CON LOCALSTORAGE
 * ==============================================================================
 * Archivo: main.js
 * Propósito: Detectar si el usuario ya eligió un idioma previamente en
 *            localStorage; si no existe, mostrar el modal de selección, guardar
 *            su preferencia de forma permanente y traducir la interfaz en vivo.
 * Documentación pedagógica detallada línea por línea.
 * ==============================================================================
 */

// ==============================================================================
// 1. DIRECTIVA DE MODO ESTRICTO Y SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================================================================

// Activamos el modo estricto para garantizar buenas prácticas y evitar variables sin declarar
"use strict";

// Seleccionamos la capa contenedora del modal ('.modal-overlay') para mostrarla u ocultarla
const modal = document.querySelector(".modal-overlay");

// Seleccionamos los elementos de la página principal para actualizar su texto según el idioma elegido
const estadoStorage = document.getElementById("estadoStorage");
// Referencia el nodo "tituloPagina" en tituloPagina para leer entradas o reflejar cambios en pantalla.
const tituloPagina = document.getElementById("tituloPagina");
// Referencia el nodo "descripcionPagina" en descripcionPagina para leer entradas o reflejar cambios en pantalla.
const descripcionPagina = document.getElementById("descripcionPagina");
// Referencia el nodo "btnCambiarIdioma" en btnCambiarIdioma para leer entradas o reflejar cambios en pantalla.
const btnCambiarIdioma = document.getElementById("btnCambiarIdioma");
// Referencia el nodo "btnBorrarStorage" en btnBorrarStorage para leer entradas o reflejar cambios en pantalla.
const btnBorrarStorage = document.getElementById("btnBorrarStorage");


// ==============================================================================
// 2. DICCIONARIO DE TRADUCCIONES (INTERNACIONALIZACIÓN - i18n)
// ==============================================================================

// Definimos un objeto con los textos en Español ("es") e Inglés ("en") para que el cambio
// de idioma se refleje visualmente en la página además de en la consola del navegador:
const traducciones = {
    es: {
        titulo: "¡Bienvenido a tu Aplicación Web! 🇪🇸",
        descripcion: "Tu preferencia de idioma (<strong>Español</strong>) se ha guardado en <code>localStorage</code>. Si recargas la página o cierras el navegador, el modal ya no volverá a aparecer porque tu elección persiste localmente.",
        btnCambiar: "🌐 Cambiar idioma",
        btnBorrar: "🗑️ Borrar localStorage y reiniciar"
    },
    en: {
        titulo: "Welcome to your Web Application! 🇺🇸",
        descripcion: "Your language preference (<strong>English</strong>) has been saved in <code>localStorage</code>. If you reload the page or close the browser, the modal won't appear again because your choice persists locally.",
        btnCambiar: "🌐 Change language",
        btnBorrar: "🗑️ Clear localStorage & reset"
    }
};


// ==============================================================================
// 3. FUNCIÓN PARA APLICAR EL IDIOMA EN LA INTERFAZ Y CONSOLA (aplicarIdiomaUI)
// ==============================================================================

// Declaramos una función que recibe el código de idioma ("es" o "en") y actualiza los textos del DOM
const aplicarIdiomaUI = (codigoIdioma) => {
    // Obtenemos el paquete de textos correspondiente al código (o español por defecto si no coincide)
    const textos = traducciones[codigoIdioma] || traducciones.es;

    // Actualizamos el atributo 'lang' de la etiqueta raíz <html> por accesibilidad y SEO
    document.documentElement.lang = codigoIdioma;

    // Mostramos en la píldora superior el valor exacto almacenado actualmente en localStorage
    if (estadoStorage) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoStorage.textContent = `localStorage.getItem("idioma") ➔ "${codigoIdioma}"`;
        estadoStorage.classList.toggle("academy-feedback-success", localStorage.getItem("idioma") === codigoIdioma); // Distingue la preferencia persistida del valor predeterminado.
    }

    // Actualizamos el título, la descripción y el texto de los botones en la página principal
    if (tituloPagina) tituloPagina.textContent = textos.titulo;
    // Bifurca la lógica cuando se cumple (descripcionPagina).
    if (descripcionPagina) descripcionPagina.innerHTML = textos.descripcion;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (btnCambiarIdioma) btnCambiarIdioma.textContent = textos.btnCambiar;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (btnBorrarStorage) btnBorrarStorage.textContent = textos.btnBorrar;

    // Imprimimos el mensaje de confirmación en la consola del navegador
    console.log(`El idioma activo es: ${codigoIdioma}`);
};


// ==============================================================================
// 4. FUNCIONES DE CONTROL DEL MODAL (abrirModal Y cerrarModal)
// ==============================================================================

// Conserva el temporizador de cierre para cancelar una salida obsoleta al reabrir.
let cierreModal = null;

// Solicita la salida visual y oculta el modal al terminar.
const cerrarModal = () => {
    clearTimeout(cierreModal); // Cancela un cierre anterior.
    modal.dataset.modalState = "closing"; // La plantilla controla la animación.
    cierreModal = setTimeout(() => { // Espera la salida original.
        modal.hidden = true; // Retira el diálogo del flujo y de la navegación.
        modal.dataset.modalState = "closed"; // Registra el estado final.
    }, 500);
};

// Reabre el diálogo sin dejar que un cierre anterior lo oculte.
const abrirModal = () => {
    clearTimeout(cierreModal); // Cancela la ocultación pendiente.
    modal.hidden = false; // Restablece la visibilidad.
    modal.dataset.modalState = "open"; // Activa la animación compartida.
};

// ==============================================================================
// 5. FUNCIÓN DE REGISTRO DE EVENTOS DE SELECCIÓN (definirIdioma)
// ==============================================================================

// Vincula los eventos 'click' a los botones de Inglés (.en) y Español (.es)
const definirIdioma = () => {
    // Escuchamos el clic en el botón con clase '.en' (Inglés)
    document.querySelector(".en").addEventListener("click", () => {
        // Guardamos de forma permanente la clave "idioma" con el valor "en" en localStorage
        localStorage.setItem("idioma", "en");
        // Traducimos inmediatamente la interfaz al inglés
        aplicarIdiomaUI("en");
        // Cerramos la ventana modal con animación suave
        cerrarModal();
    });

    // Escuchamos el clic en el botón con clase '.es' (Español)
    document.querySelector(".es").addEventListener("click", () => {
        // Guardamos de forma permanente la clave "idioma" con el valor "es" en localStorage
        localStorage.setItem("idioma", "es");
        // Traducimos inmediatamente la interfaz al español
        aplicarIdiomaUI("es");
        // Cerramos la ventana modal con animación suave
        cerrarModal();
    });
};


// ==============================================================================
// 6. BOTONES AUXILIARES PARA EXPERIMENTAR CON LOCALSTORAGE EN VIVO
// ==============================================================================

// Si el usuario pulsa "Cambiar idioma", reabrimos el modal para que pueda elegir otro
if (btnCambiarIdioma) {
    // Escucha el evento "click" en btnCambiarIdioma para actualizar el estado y la vista ante la interacción.
    btnCambiarIdioma.addEventListener("click", abrirModal);
}

// Si el usuario pulsa "Borrar localStorage y reiniciar", eliminamos la clave "idioma" y recargamos
if (btnBorrarStorage) {
    // Escucha el evento "click" en btnBorrarStorage para actualizar el estado y la vista ante la interacción.
    btnBorrarStorage.addEventListener("click", () => {
        localStorage.removeItem("idioma");
        location.reload();
    });
}

// Exporta las preferencias actuales en formato JSON descargable
const btnExportStorage = document.getElementById("btnExportStorage");
// Referencia el nodo "storageStats" en storageStats para leer entradas o reflejar cambios en pantalla.
const storageStats = document.getElementById("storageStats");

// Función actualizarEstadisticasStorage (sin parámetros): encapsula esta lógica de Local Storage.
function actualizarEstadisticasStorage() {
    // Corta la ejecución temprana si falta storageStats para evitar referencias nulas.
    if (!storageStats) return;
    // Valor numérico inicial totalBytes (0) usado como punto de partida o límite.
    let totalBytes = 0;
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (let i = 0; i < localStorage.length; i++) {
        // Prepara k con el valor derivado de localStorage.key(i).
        const k = localStorage.key(i);
        // Recupera datos persistidos en localStorage para inicializar v.
        const v = localStorage.getItem(k) || "";
        totalBytes += k.length + v.length;
    }
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    storageStats.textContent = `Claves guardadas en este origen: ${localStorage.length} (${totalBytes} caracteres aprox.)`;
}

// Bifurca la lógica cuando se cumple (btnExportStorage).
if (btnExportStorage) {
    // Escucha el evento "click" en btnExportStorage para actualizar el estado y la vista ante la interacción.
    btnExportStorage.addEventListener("click", () => {
        // Constante payload: construye el objeto de configuración o estado para Local Storage.
        const payload = {
            idioma: localStorage.getItem("idioma") || "es",
            exportadoEn: new Date().toISOString()
        };
        // Serializa los datos de blob a texto JSON para almacenamiento o envío.
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        // Prepara url con el valor derivado de URL.createObjectURL(blob).
        const url = URL.createObjectURL(blob);
        // Prepara a con el valor derivado de document.createElement("a").
        const a = document.createElement("a");
        a.href = url;
        a.download = "preferencias-localstorage.json";
        a.click();
        URL.revokeObjectURL(url);
    });
}

actualizarEstadisticasStorage();


// ==============================================================================
// 7. FLUJO DE INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==============================================================================

// Registramos los eventos de los botones del modal para que estén siempre listos
definirIdioma();

// Consultamos en localStorage si ya existe un valor asociado a la clave "idioma"
const idioma = localStorage.getItem("idioma");

// Evaluamos si el usuario entra por primera vez (getItem devuelve estrictamente 'null' si no existe):
if (idioma !== "es" && idioma !== "en") {
    // Si no hay idioma guardado, dejamos el modal visible en pantalla esperando su elección
    console.log("Primera visita detectada (idioma === null). Mostrando modal de selección...");
} else {
    // Si ya existe un idioma guardado ("es" o "en"), ocultamos el modal de inmediato
    modal.hidden = true; // Oculta la selección si ya existe una preferencia.
    modal.dataset.modalState = "closed";
    // Y aplicamos directamente el idioma recuperado de localStorage en la interfaz
    aplicarIdiomaUI(idioma);
}
