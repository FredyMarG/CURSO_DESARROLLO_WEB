// Guía Interactiva — ResizeObserver, matchMedia y Resize/Move

// Referencia el nodo "resizableBox" en resizableBox para leer entradas o reflejar cambios en pantalla.
const resizableBox = document.getElementById("resizableBox");
// Referencia el nodo "boxSizeLabel" en boxSizeLabel para leer entradas o reflejar cambios en pantalla.
const boxSizeLabel = document.getElementById("boxSizeLabel");
// Referencia el nodo "windowMetrics" en windowMetrics para leer entradas o reflejar cambios en pantalla.
const windowMetrics = document.getElementById("windowMetrics");
// Referencia el nodo "popupStatus" en popupStatus para leer entradas o reflejar cambios en pantalla.
const popupStatus = document.getElementById("popupStatus");

// 1. ResizeObserver moderno sobre un elemento específico
// API complementaria: si falta, la demostración de ventana sigue funcionando.
if (typeof ResizeObserver === "function") {
const observer = new ResizeObserver((entries) => {
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (const entry of entries) {
        // Calcula w aplicando operaciones numéricas nativas de Math.
        const w = Math.round(entry.contentRect.width);
        // Calcula h aplicando operaciones numéricas nativas de Math.
        const h = Math.round(entry.contentRect.height);
        boxSizeLabel.textContent = `${w}px × ${h}px`; // Actualiza contenido en el DOM
    }
});
observer.observe(resizableBox);
window.addEventListener("pagehide", () => observer.disconnect());
} else {
    boxSizeLabel.textContent = "ResizeObserver no disponible en este contexto";
}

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
        // Construye un nodo <div> en memoria para renderizar el resultado sin usar innerHTML.
        const div = document.createElement("div");
        div.className = "kv-item";
        // Construye un nodo <span> en memoria para renderizar el resultado sin usar innerHTML.
        const span = document.createElement("span");
        span.textContent = k; // Actualiza contenido en el DOM
        // Prepara strong con el valor derivado de document.createElement("strong").
        const strong = document.createElement("strong");
        strong.textContent = v; // Actualiza contenido en el DOM
        div.append(span, strong);
        windowMetrics.appendChild(div);
    });
}

// Escucha el evento "resize" en window para actualizar el estado y la vista ante la interacción.
window.addEventListener("resize", renderWindowMetrics);
// Escucha el evento "change" en mqMobile para actualizar el estado y la vista ante la interacción.
mqMobile.addEventListener("change", renderWindowMetrics);
renderWindowMetrics();

document.getElementById("btnTryPopup").addEventListener("click", () => {
    // Prepara win con el valor derivado de window.open("", "demoPopup", "width=360,heig….
    const win = window.open("", "_blank", "popup,width=360,height=260");
    // Corta la ejecución temprana si falta win para evitar referencias nulas.
    if (!win) {
        popupStatus.textContent = "El navegador bloqueó el popup emergente."; // Actualiza contenido en el DOM
        // Sale de la función sin ejecutar acciones adicionales.
        return;
    }
    // Una ventana nueva y del mismo origen permite leer medidas sin asumir éxito.
    try {
        const close = win.document.createElement("button");
        close.textContent = "Cerrar ventana de práctica";
        close.addEventListener("click", () => win.close());
        win.document.body.append(close);
        const antes = [win.outerWidth, win.outerHeight, win.screenX, win.screenY];
        const medir = () => {
            if (win.closed) return;
            popupStatus.textContent = "Solicitud: 420 × 300; posición 120,120. Antes: " +
                antes.join(", ") + ". Lectura: " +
                [win.outerWidth, win.outerHeight, win.screenX, win.screenY].join(", ") +
                ". El navegador puede ignorar o diferir la solicitud.";
        };
        win.addEventListener("resize", medir);
        win.resizeTo(420, 300);
        win.moveTo(120, 120);
        medir();
    } catch (error) {
        popupStatus.textContent = "No se pudo controlar la ventana: " + error.name;
    }
});
