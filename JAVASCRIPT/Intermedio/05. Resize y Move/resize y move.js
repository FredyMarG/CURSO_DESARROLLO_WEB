// Guía Interactiva — ResizeObserver, matchMedia y Resize/Move

// Obtiene la referencia DOM (resizableBox) para leer o actualizar su estado en la interfaz.
const resizableBox = document.getElementById("resizableBox");
// Obtiene la referencia DOM (boxSizeLabel) para leer o actualizar su estado en la interfaz.
const boxSizeLabel = document.getElementById("boxSizeLabel");
// Obtiene la referencia DOM (windowMetrics) para leer o actualizar su estado en la interfaz.
const windowMetrics = document.getElementById("windowMetrics");
// Obtiene la referencia DOM (popupStatus) para leer o actualizar su estado en la interfaz.
const popupStatus = document.getElementById("popupStatus");

// 1. ResizeObserver moderno sobre un elemento específico
const observer = new ResizeObserver((entries) => {
    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (const entry of entries) {
        // Declara la constante w con su valor inicial para utilizarla en este bloque lógico.
        const w = Math.round(entry.contentRect.width);
        // Declara la constante h con su valor inicial para utilizarla en este bloque lógico.
        const h = Math.round(entry.contentRect.height);
        boxSizeLabel.textContent = `${w}px × ${h}px`; // Actualiza contenido en el DOM
    }
});
observer.observe(resizableBox);

// 2. Métricas de ventana + matchMedia
const mqMobile = window.matchMedia("(max-width: 768px)");

// Función renderWindowMetrics(sin parámetros): ejecuta esta operación dentro de resize y move.js.
function renderWindowMetrics() {
    // Declara la constante items con su valor inicial para utilizarla en este bloque lógico.
    const items = [
        ["innerWidth × innerHeight", `${window.innerWidth} × ${window.innerHeight}`],
        ["outerWidth × outerHeight", `${window.outerWidth} × ${window.outerHeight}`],
        ["screenX, screenY", `${window.screenX}, ${window.screenY}`],
        ["matchMedia(max-width: 768px)", String(mqMobile.matches)]
    ];

    windowMetrics.innerHTML = ""; // Actualiza contenido en el DOM
    items.forEach(([k, v]) => {
        // Crea dinámicamente un elemento DOM en div para insertarlo sin inyectar HTML inseguro.
        const div = document.createElement("div");
        div.className = "kv-item";
        // Crea dinámicamente un elemento DOM en span para insertarlo sin inyectar HTML inseguro.
        const span = document.createElement("span");
        span.textContent = k; // Actualiza contenido en el DOM
        // Crea dinámicamente un elemento DOM en strong para insertarlo sin inyectar HTML inseguro.
        const strong = document.createElement("strong");
        strong.textContent = v; // Actualiza contenido en el DOM
        div.append(span, strong);
        windowMetrics.appendChild(div);
    });
}

// Registra el manejador del evento "resize" sobre window para responder a la interacción sin bloquear el hilo.
window.addEventListener("resize", renderWindowMetrics);
// Registra el manejador del evento "change" sobre mqMobile para responder a la interacción sin bloquear el hilo.
mqMobile.addEventListener("change", renderWindowMetrics);
renderWindowMetrics();

document.getElementById("btnTryPopup").addEventListener("click", () => {
    // Declara la constante win con su valor inicial para utilizarla en este bloque lógico.
    const win = window.open("", "demoPopup", "width=360,height=260");
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!win) {
        popupStatus.textContent = "El navegador bloqueó el popup emergente."; // Actualiza contenido en el DOM
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return;
    }
    win.document.body.innerHTML = "<p style='font-family:sans-serif;padding:16px'>Popup de prueba</p>"; // Actualiza contenido en el DOM
    win.resizeTo(420, 300);
    win.moveTo(120, 120);
    popupStatus.textContent = "Popup abierto y redimensionado con resizeTo(420, 300) y moveTo(120, 120)."; // Actualiza contenido en el DOM
});
