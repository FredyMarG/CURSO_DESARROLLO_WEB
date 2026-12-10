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
    // Recorre la secuencia (const entry of entries) aplicando la lógica por iteración.
    for (const entry of entries) {
        // Calcula el valor numérico w a partir de Math.round(entry.contentRect.width).
        const w = Math.round(entry.contentRect.width);
        // Calcula el valor numérico h a partir de Math.round(entry.contentRect.height).
        const h = Math.round(entry.contentRect.height);
        boxSizeLabel.textContent = `${w}px × ${h}px`; // Actualiza contenido en el DOM
    }
});
observer.observe(resizableBox);

// 2. Métricas de ventana + matchMedia
const mqMobile = window.matchMedia("(max-width: 768px)");

// Función renderWindowMetrics (sin parámetros): encapsula esta lógica de 05. Resize y Move.
function renderWindowMetrics() {
    // Constante items: inicializa el arreglo de elementos ([).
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
    // Asigna a win el resultado de window.open("", "demoPopup", "width=360,height=2… para su uso en 05. Resize y Move.
    const win = window.open("", "demoPopup", "width=360,height=260");
    // Valida la ausencia o falsedad de win para cortar el flujo de forma segura.
    if (!win) {
        popupStatus.textContent = "El navegador bloqueó el popup emergente."; // Actualiza contenido en el DOM
        // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
        return;
    }
    win.document.body.innerHTML = "<p style='font-family:sans-serif;padding:16px'>Popup de prueba</p>"; // Actualiza contenido en el DOM
    win.resizeTo(420, 300);
    win.moveTo(120, 120);
    popupStatus.textContent = "Popup abierto y redimensionado con resizeTo(420, 300) y moveTo(120, 120)."; // Actualiza contenido en el DOM
});
