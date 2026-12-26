/** // Guía Interactiva — Eventos de Interfaz. Usa controles de index.html; no usa red ni modifica progreso. */

const selectInput = document.getElementById("selectInput"); // Campo de texto seleccionable con ratón o teclado.
const selectOutput = document.getElementById("selectOutput"); // Salida del rango seleccionado.
const resizeOutput = document.getElementById("resizeOutput"); // Medidas CSS del viewport, no del monitor.
const scrollBox = document.getElementById("scrollBox"); // Recuadro desplazable de prueba.
const scrollOutput = document.getElementById("scrollOutput"); // Posición de desplazamiento real.
const demoImg = document.getElementById("demoImg"); // Imagen desechable para probar error de decodificación.
const imgStatus = document.getElementById("imgStatus"); // Región de estado de carga.

selectInput.addEventListener("select", (e) => { // Registra escuchador de evento en el DOM
    const start = e.target.selectionStart; // Índice inicial de selección, inclusivo.
    const end = e.target.selectionEnd; // Índice final de selección, exclusivo.
    const texto = e.target.value.slice(start, end); // Extrae el rango sin modificar la entrada.
    selectOutput.textContent = `Seleccionado (${start}..${end}): "${texto}"`; // Actualiza contenido en el DOM
});

function actualizarViewport() { // Define función reutilizable
    resizeOutput.textContent = `Viewport: ${window.innerWidth}px × ${window.innerHeight}px`; // Actualiza contenido en el DOM
}

// Escucha el evento "resize" en window para actualizar el estado y la vista ante la interacción.
window.addEventListener("resize", actualizarViewport);
actualizarViewport();

scrollBox.addEventListener("scroll", () => { // Registra escuchador de evento en el DOM
    scrollOutput.textContent = `Scroll interno: ${Math.round(scrollBox.scrollTop)} px`; // Actualiza contenido en el DOM
}, { passive: true });

demoImg.addEventListener("error", () => { // Registra escuchador de evento en el DOM
    imgStatus.className = "status-text err";
    imgStatus.textContent = "Evento error disparado: no se pudo decodificar la imagen; el evento por sí solo no informa un estado HTTP."; // Actualiza contenido en el DOM
});

document.getElementById("btnBrokenImg").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    imgStatus.className = "status-text";
    imgStatus.textContent = "Intentando cargar imagen..."; // Actualiza contenido en el DOM
    // Un URI local con bytes no válidos reproduce error sin red ni enlace inexistente.
    demoImg.src = "data:image/png;base64,AAAA";
});

