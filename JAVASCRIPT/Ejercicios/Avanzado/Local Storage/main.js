/**
 * ==============================================================================
 * 💾 EJERCICIO PRÁCTICO: SISTEMA DE PREFERENCIA DE IDIOMA CON LOCALSTORAGE
 * ==============================================================================
 * Archivo: main.js
 * Propósito: Detectar si el usuario ya eligió un idioma previamente en
 *            localStorage; si no existe, mostrar el modal de selección, guardar
 *            su preferencia sin prometer permanencia y traducir la interfaz en vivo.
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


// Conservamos la clave histórica del ejercicio 27 para no perder elecciones existentes.
// El resto de la academia usa otras claves; nunca llamamos clear ni leemos claves ajenas.
const CLAVE_IDIOMA = "idioma";
let idiomaActivo = "es";
function leerIdioma() {
    try {
        // Acceder a localStorage también puede lanzar SecurityError.
        return { valor: localStorage.getItem(CLAVE_IDIOMA), error: null };
    } catch (error) {
        return { valor: null, error: error.name };
    }
}

function guardarIdioma(codigoIdioma) {
    try {
        localStorage.setItem(CLAVE_IDIOMA, codigoIdioma);
        return true;
    } catch {
        // El idioma puede aplicarse a la vista temporalmente; no se promete que persista.
        return false;
    }
}

// ==============================================================================
// 2. DICCIONARIO DE TRADUCCIONES (INTERNACIONALIZACIÓN - i18n)
// ==============================================================================

// Definimos un objeto con los textos en Español ("es") e Inglés ("en") para que el cambio
// de idioma se refleje visualmente en la página además de en la consola del navegador:
const traducciones = {
    es: {
        titulo: "¡Bienvenido a tu Aplicación Web! 🇪🇸",
        descripcion: "Estás usando Español. Si la escritura en localStorage fue exitosa, la preferencia se restaura tras recargar mientras el navegador conserve los datos.",
        btnCambiar: "🌐 Cambiar idioma",
        btnBorrar: "🗑️ Borrar solo idioma y reiniciar"
    },
    en: {
        titulo: "Welcome to your Web Application! 🇺🇸",
        descripcion: "You are using English. If the localStorage write succeeded, your preference is restored after reloading as long as the browser retains the data.",
        btnCambiar: "🌐 Change language",
        btnBorrar: "🗑️ Remove only language & reset"
    }
};


// ==============================================================================
// 3. FUNCIÓN PARA APLICAR EL IDIOMA EN LA INTERFAZ Y CONSOLA (aplicarIdiomaUI)
// ==============================================================================

// Declaramos una función que recibe el código de idioma ("es" o "en") y actualiza los textos del DOM
const aplicarIdiomaUI = (codigoIdioma, guardado = leerIdioma().valor === codigoIdioma) => {
    // Solo los códigos admitidos se convierten en idioma activo.
    idiomaActivo = codigoIdioma === "en" ? "en" : "es";
    // Obtenemos el paquete de textos correspondiente al código (o español por defecto si no coincide)
    const textos = traducciones[idiomaActivo];

    // Actualizamos el atributo 'lang' de la etiqueta raíz <html> por accesibilidad y SEO
    // El enunciado y navegación permanecen en español; solo cambia el idioma de la demo.
    document.querySelector(".contenido-pagina").lang = idiomaActivo;

    // Mostramos en la píldora superior el valor exacto almacenado actualmente en localStorage
    if (estadoStorage) {
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        estadoStorage.textContent = guardado
            ? `localStorage.getItem("idioma") → "${idiomaActivo}"`
            : `Idioma activo: "${idiomaActivo}" · No persistido (comprueba Storage).`;
        estadoStorage.classList.toggle("academy-feedback-success", guardado); // Distingue la preferencia persistida del valor predeterminado.
    }

    // Actualizamos el título, la descripción y el texto de los botones en la página principal
    if (tituloPagina) tituloPagina.textContent = textos.titulo;
    // Bifurca la lógica cuando se cumple (descripcionPagina).
    if (descripcionPagina) descripcionPagina.textContent = textos.descripcion;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (btnCambiarIdioma) btnCambiarIdioma.textContent = textos.btnCambiar;
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    if (btnBorrarStorage) btnBorrarStorage.textContent = textos.btnBorrar;

    // Imprimimos el mensaje de confirmación en la consola del navegador
    actualizarEstadisticasStorage();
    console.log(`El idioma activo es: ${idiomaActivo}`);
};


// ==============================================================================
// 4. FUNCIONES DE CONTROL DEL MODAL (abrirModal Y cerrarModal)
// ==============================================================================

// Conserva el temporizador de cierre para cancelar una salida obsoleta al reabrir.
let cierreModal = null;

// Solicita la salida visual y oculta el modal al terminar.
const cerrarModal = () => {
    clearTimeout(cierreModal); // Cancela un cierre anterior.
    btnCambiarIdioma?.focus(); // Devuelve el foco a un control que permanece visible.
    modal.inert = true; // No permite volver a los botones durante la animación de cierre.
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
    modal.dataset.modalState = "open";
    modal.inert = false;
    modal.querySelector("button")?.focus(); // Abre la selección desde el control activado. // Activa la animación compartida.
};

// ==============================================================================
// 5. FUNCIÓN DE REGISTRO DE EVENTOS DE SELECCIÓN (definirIdioma)
// ==============================================================================

// Vincula los eventos 'click' a los botones de Inglés (.en) y Español (.es)
const definirIdioma = () => {
    // Escuchamos el clic en el botón con clase '.en' (Inglés)
    document.querySelector(".en").addEventListener("click", () => {
        // Guardamos de forma permanente la clave "idioma" con el valor "en" en localStorage
        const persistido = guardarIdioma("en");
        // Aplica el idioma aunque el navegador deniegue Storage.
        aplicarIdiomaUI("en", persistido);
        // Cerramos la ventana modal con animación suave
        cerrarModal();
    });

    // Escuchamos el clic en el botón con clase '.es' (Español)
    document.querySelector(".es").addEventListener("click", () => {
        // Guardamos de forma permanente la clave "idioma" con el valor "es" en localStorage
        const persistido = guardarIdioma("es");
        aplicarIdiomaUI("es", persistido);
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
        try {
            localStorage.removeItem(CLAVE_IDIOMA);
            location.reload(); // Repite la inicialización sin la clave de este ejercicio.
        } catch (error) {
            estadoStorage.textContent = "No se pudo eliminar la preferencia: " + error.name;
            estadoStorage.classList.remove("academy-feedback-success");
        }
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
    // Cuenta únicamente la clave de la práctica, no valores de otras aplicaciones del origen.
    const lectura = leerIdioma();
    if (lectura.error) {
        storageStats.textContent = "Almacenamiento no disponible (" + lectura.error + ").";
        return;
    }
    storageStats.textContent = lectura.valor === null ? "Claves de esta práctica: 0" :
        "Claves de esta práctica: 1 (" + (CLAVE_IDIOMA.length + lectura.valor.length) + " caracteres aproximados, no bytes).";
}

// Bifurca la lógica cuando se cumple (btnExportStorage).
if (btnExportStorage) {
    // Escucha el evento "click" en btnExportStorage para actualizar el estado y la vista ante la interacción.
    btnExportStorage.addEventListener("click", () => {
        // Constante payload: construye el objeto de configuración o estado para Local Storage.
        const payload = {
            idioma: idiomaActivo,
            persistido: leerIdioma().valor === idiomaActivo,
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
        // El clic inicia la descarga; se libera la referencia en la siguiente tarea.
        setTimeout(() => URL.revokeObjectURL(url), 0);
    });
}

actualizarEstadisticasStorage();


// ==============================================================================
// 7. FLUJO DE INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==============================================================================

// Registramos los eventos de los botones del modal para que estén siempre listos
definirIdioma();

// Consultamos en localStorage si ya existe un valor asociado a la clave "idioma"
const lecturaInicial = leerIdioma();
const idioma = lecturaInicial.valor;

// Evaluamos si el usuario entra por primera vez (getItem devuelve estrictamente 'null' si no existe):
if (idioma !== "es" && idioma !== "en") {
    // Si no hay idioma guardado, dejamos el modal visible en pantalla esperando su elección
    estadoStorage.textContent = lecturaInicial.error ? "Storage no disponible (" + lecturaInicial.error + "); puedes elegir idioma temporalmente." :
        "No hay preferencia válida. Elige Español o Inglés.";
    console.log("Sin preferencia válida: primera visita, valor desconocido o almacenamiento no disponible.");
} else {
    // Si ya existe un idioma guardado ("es" o "en"), ocultamos el modal de inmediato
    modal.hidden = true; // Oculta la selección si ya existe una preferencia.
    modal.inert = true;
    modal.dataset.modalState = "closed";
    // Y aplicamos directamente el idioma recuperado de localStorage en la interfaz
    aplicarIdiomaUI(idioma);
}
