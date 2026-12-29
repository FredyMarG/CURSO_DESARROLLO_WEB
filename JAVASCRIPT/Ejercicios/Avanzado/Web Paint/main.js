/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - EJERCICIO: WEB PAINT (HTML5 CANVAS 2D)
 * ARCHIVO: main.js
 * PIZARRA INTERACTIVA CON PINCEL, BORRADOR, HISTORIAL (CTRL+Z) Y EXPORTACIÓN PNG
 * Usa el canvas y los controles de index.html, Pointer Events y localStorage; no envía dibujos.
 * ============================================================================
 */
"use strict"; // Activa el modo estricto para prevenir errores silenciosos

// Seleccionamos el elemento <canvas> del DOM y obtenemos su contexto 2D
const canvas = document.getElementById("canvas"); // Referencia al lienzo HTML5
const ctx = canvas.getContext("2d"); // Contexto de renderizado bidimensional

// Seleccionamos los controles de color, grosor y barra de estado
const colorInput = document.getElementById("color"); // Selector de color del trazo
const lwInput = document.getElementById("lw"); // Control deslizante del grosor
const lwVal = document.getElementById("lwVal"); // Etiqueta que muestra el grosor en píxeles
const coordsLabel = document.getElementById("paintCoords"); // Indicador de coordenadas (x, y)
const modeLabel = document.getElementById("paintMode"); // Indicador de herramienta activa

// Seleccionamos los botones de herramientas y acciones
const btnBrush = document.getElementById("btnBrush"); // Botón de modo pincel
const btnEraser = document.getElementById("btnEraser"); // Botón de modo borrador
const btnFill = document.getElementById("btnFill"); // Botón para rellenar fondo con el color actual
const btnUndo = document.getElementById("btnUndo"); // Botón para deshacer último trazo
const btnRedo = document.getElementById("btnRedo"); // Botón para rehacer trazo deshecho
const btnClear = document.getElementById("btnClear"); // Botón para limpiar todo el lienzo
const btnDownload = document.getElementById("btnDownload"); // Botón para descargar como PNG
const swatchesEl = document.getElementById("colorSwatches"); // Paleta rápida de colores

// Variables de estado interno del editor
let canvasBg = "#0b0904"; // Color de fondo vigente del lienzo (usado al limpiar y borrar)
let painting = false; // Indica si el puntero activo está dibujando.
let punteroActivo = null; // Vincula todo un trazo a un solo pointerId.
let huboEdicion = false; // Evita que un borrador decodificado tarde sobrescriba una edición nueva.
let eraserMode = false; // Indica si está activo el borrador en lugar del pincel
let difX = 0; // Última coordenada horizontal registrada
let difY = 0; // Última coordenada vertical registrada
const history = []; // Pila de capturas ImageData para deshacer cambios (Undo)
const redoStack = []; // Pila de capturas para rehacer cambios (Redo)

// Guarda una captura del estado actual del lienzo en la pila de historial
const guardarEstado = () => { // Declara función de guardado en historial
    history.push({ pixeles: ctx.getImageData(0, 0, canvas.width, canvas.height), fondo: canvasBg }); // Almacena píxeles actuales
    if (history.length > 25) history.shift(); // Limita la pila a 25 estados para cuidar memoria
    redoStack.length = 0; // Limpia la pila de rehacer al realizar un nuevo trazo
};

// Define el helper inicializarLienzo manteniendo el léxico del ámbito contenedor.
const inicializarLienzo = () => { // Declara función de inicialización
    ctx.fillStyle = canvasBg; // Selecciona color de fondo oscuro
    ctx.save(); // El relleno debe ser opaco, independientemente del pincel.
    ctx.globalAlpha = 1; // Inicializa con cobertura completa de píxeles.
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore(); // Recupera la configuración de dibujo anterior.
    guardarEstado(); // Registra el lienzo vacío como primer estado en historial
};

// Define el helper obtenerCoordenadas sobre (e) manteniendo el léxico del ámbito contenedor.
const obtenerCoordenadas = (e) => { // Declara función de cálculo de posición
    const rect = canvas.getBoundingClientRect(); // Obtiene posición y tamaño CSS actuales en pantalla
    const scaleX = canvas.width / rect.width; // Factor de escala horizontal
    const scaleY = canvas.height / rect.height; // Factor de escala vertical
    return { // Devuelve objeto con coordenadas redondeadas
        x: Math.round((e.clientX - rect.left) * scaleX), // Posición X relativa al lienzo
        y: Math.round((e.clientY - rect.top) * scaleY) // Posición Y relativa al lienzo
    };
};

// Dibuja un segmento suave entre dos puntos usando el color y grosor actuales
const dibujar = (x1, y1, x2, y2) => { // Declara función de trazo
    ctx.beginPath(); // Inicia una ruta nueva para no mezclar trazos anteriores
    ctx.strokeStyle = eraserMode ? canvasBg : colorInput.value; // Usa fondo si es borrador, o color elegido
    ctx.lineWidth = Number(lwInput.value); // Asigna el grosor numérico del slider
    ctx.lineCap = "round"; // Redondea los extremos del trazo para suavidad
    ctx.lineJoin = "round"; // Suaviza las uniones entre segmentos
    ctx.moveTo(x1, y1); // Coloca el lápiz virtual en el punto inicial
    ctx.lineTo(x2, y2); // Traza línea recta hasta el punto destino
    ctx.stroke(); // Renderiza el trazo sobre el lienzo
    ctx.closePath(); // Cierra la sub-ruta actual
};

// Inicia el trazo al presionar ratón o dedo (Pointer Events soporta ambos)
canvas.addEventListener("pointerdown", (e) => { // Escucha inicio de presión sobre el canvas
    if (painting || e.button !== 0 || !e.isPrimary) return; // Ignora botones secundarios y otros contactos.
    const pos = obtenerCoordenadas(e); // Calcula coordenadas iniciales exactas
    punteroActivo = e.pointerId; // Solo este puntero puede continuar o terminar el trazo.
    huboEdicion = true; // No restaurar un borrador tardío encima de este dibujo.
    canvas.focus({ preventScroll: true }); // El lienzo queda enfocado para sus atajos sin saltar la vista.
    // La captura mantiene los eventos del puntero aunque salga del lienzo; solo existe para punteros reales activos.
    try { canvas.setPointerCapture(e.pointerId); } catch { /* Los eventos sintéticos no tienen captura nativa. */ }
    difX = pos.x; // Guarda X inicial
    difY = pos.y; // Guarda Y inicial
    painting = true; // Activa el estado de dibujo
    dibujar(difX, difY, pos.x + 0.01, pos.y + 0.01); // Pinta un punto inicial incluso sin arrastrar
});

// Continúa trazando mientras el puntero se mueve y actualiza coordenadas en vivo
canvas.addEventListener("pointermove", (e) => { // Escucha movimiento del puntero sobre el lienzo
    const pos = obtenerCoordenadas(e); // Calcula coordenadas actuales
    if (coordsLabel) coordsLabel.textContent = `Cursor: (x: ${pos.x}, y: ${pos.y})`; // Actualiza barra de estado
    if (!painting || e.pointerId !== punteroActivo) return; // Ignora movimientos ajenos al trazo activo.
    dibujar(difX, difY, pos.x, pos.y); // Dibuja segmento desde el punto previo al actual
    difX = pos.x; // Actualiza X previa para el siguiente movimiento
    difY = pos.y; // Actualiza Y previa para el siguiente movimiento
});

// Finaliza el trazo una sola vez al soltar, cancelar o perder la captura.
function terminarTrazo(e) {
    if (!painting || (e && e.pointerId !== punteroActivo)) return; // No termina por otro contacto.
    const id = punteroActivo; // Conserva el ID para liberar la captura.
    painting = false; // Los movimientos posteriores ya no generan segmentos.
    punteroActivo = null; // Limpiar antes de release evita procesar lostpointercapture dos veces.
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    guardarEstado(); // Conserva incluso el tramo visible de un gesto cancelado, para que Undo lo revierta.
}
window.addEventListener("pointerup", terminarTrazo); // Cierra el trazo al soltar incluso fuera del lienzo.
window.addEventListener("pointercancel", terminarTrazo); // El SO o navegador puede cancelar un gesto.
canvas.addEventListener("lostpointercapture", terminarTrazo); // Atiende pérdida de captura sin duplicar guardados.
window.addEventListener("blur", () => terminarTrazo()); // No queda pintando al perder la ventana el foco.

// Actualiza el indicador visual de grosor cuando cambia el slider
lwInput.addEventListener("input", () => { // Escucha cambios en el control deslizante
    if (lwVal) lwVal.textContent = `${lwInput.value}px`; // Muestra el nuevo valor en píxeles
});

// Cambia la herramienta y sincroniza estado, clases, nombre dinámico y aria-pressed.
function seleccionarHerramienta(borrador) {
    eraserMode = borrador; // Un solo booleano gobierna el color de los trazos y la interfaz.
    btnBrush.classList.toggle("active", !borrador); // La apariencia del pincel refleja su estado.
    btnEraser.classList.toggle("active", borrador); // Solo una herramienta aparece activa.
    btnBrush.setAttribute("aria-pressed", String(!borrador)); // Expone la selección a tecnología de asistencia.
    btnEraser.setAttribute("aria-pressed", String(borrador));
    if (modeLabel) {
        modeLabel.classList.remove("academy-feedback-success", "academy-feedback-error");
        modeLabel.textContent = `Modo: ${borrador ? "Borrador" : "Pincel"} · Ctrl+Z para deshacer`;
    }
}
btnBrush.addEventListener("click", () => seleccionarHerramienta(false)); // Recupera color de pincel.
btnEraser.addEventListener("click", () => seleccionarHerramienta(true)); // Dibuja con el fondo actual.

// Función para revertir el último trazo del historial
const deshacer = () => { // Declara función Undo
    if (history.length <= 1) return; // Mantiene al menos el estado inicial vacío
    huboEdicion = true; // La restauración pendiente no debe sustituir esta decisión.
    redoStack.push(history.pop()); // Mueve la captura actual a la pila Redo
    const anterior = history[history.length - 1];
    canvasBg = anterior.fondo; // Restaura también el fondo utilizado por el borrador.
    ctx.putImageData(anterior.pixeles, 0, 0); // Restaura la captura anterior en el lienzo
};

// Función para rehacer el último trazo deshecho
const rehacer = () => { // Declara función Redo
    if (redoStack.length === 0) return; // No hace nada si no hay pasos para rehacer
    huboEdicion = true; // Protege la operación de rehacer frente a la restauración asíncrona.
    const siguiente = redoStack.pop(); // Recupera la captura siguiente
    history.push(siguiente); // La devuelve al historial activo
    canvasBg = siguiente.fondo; // El estado recuperado también determina el próximo color de borrado.
    ctx.putImageData(siguiente.pixeles, 0, 0); // Pinta el estado recuperado en el lienzo
};

// Vincula botones Deshacer/Rehacer y atajos Ctrl+Z / Ctrl+Y
btnUndo.addEventListener("click", deshacer); // Ejecuta deshacer al hacer clic
btnRedo?.addEventListener("click", rehacer); // Ejecuta rehacer al hacer clic
window.addEventListener("keydown", (e) => {
    // Los atajos son propios del editor; no se apropian de Ctrl+Z/Ctrl+Y en notas ni campos externos.
    const editor = canvas.closest(".editor"); // Limita los atajos al contenedor del lienzo y sus controles.
    const target = e.target; // El evento puede originarse fuera del documento o no apuntar a un elemento.
    if (!target || typeof target.matches !== "function" || !editor.contains(target) || target.closest("input, textarea, select, [contenteditable]")) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { // Detecta Ctrl+Z o Cmd+Z
        e.preventDefault(); // Evita comportamiento por defecto del navegador
        deshacer(); // Revierte el último trazo
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") { // Detecta Ctrl+Y
        e.preventDefault(); // Evita comportamiento por defecto
        rehacer(); // Rehace el último trazo
    }
});

// Cambia el color rápido desde las muestras de paleta
swatchesEl?.addEventListener("click", (e) => {
    const sw = e.target.closest(".swatch"); // Detecta muestra clicada
    // Corta la ejecución temprana si falta sw para evitar referencias nulas.
    if (!sw) return;
    colorInput.value = sw.dataset.color; // Actualiza el selector de color
    seleccionarHerramienta(false); // También corrige la etiqueta y el estado accesible al salir del borrador.
    sincronizarPaleta(); // Marca la muestra que corresponde al color real.
});

// El selector de color libre y los botones de paleta comparten el color actual.
function sincronizarPaleta() {
    swatchesEl?.querySelectorAll(".swatch").forEach(s => {
        const activo = s.dataset.color === colorInput.value; // Compara cada muestra con el selector actual.
        s.classList.toggle("active", activo); // La coincidencia visual puede ser ninguna si se eligió otro color.
        s.setAttribute("aria-pressed", String(activo)); // El lector conoce el mismo estado.
    });
}
colorInput.addEventListener("input", sincronizarPaleta); // Responde también al selector libre de color.

// Rellena el fondo completo del lienzo con el color seleccionado actualmente
btnFill?.addEventListener("click", () => {
    huboEdicion = true; // Un relleno nuevo no debe sustituirse por una imagen antigua.
    canvasBg = colorInput.value; // Actualiza el color de fondo vigente para el borrador
    ctx.fillStyle = canvasBg; // Selecciona el nuevo color de fondo
    ctx.save(); // El relleno debe ser opaco, independientemente del pincel.
    ctx.globalAlpha = 1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore(); // Rellena todo el lienzo
    guardarEstado(); // Guarda estado en el historial
});

// Limpia todo el lienzo rellenándolo de nuevo con el color base oscuro
btnClear.addEventListener("click", () => { // Escucha clic en botón Limpiar
    huboEdicion = true; // Conserva la limpieza frente a una carga tardía.
    canvasBg = "#0b0904"; // Restaura color base oscuro
    ctx.fillStyle = canvasBg; // Color base oscuro
    ctx.save(); // El relleno debe ser opaco, independientemente del pincel.
    ctx.globalAlpha = 1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore(); // Limpia toda el área
    guardarEstado(); // Guarda el estado limpio en el historial
});

// Exporta el dibujo actual como imagen PNG descargable
btnDownload.addEventListener("click", () => { // Escucha clic en botón Descargar PNG
    const enlace = document.createElement("a"); // Crea enlace temporal de descarga
    enlace.download = `web-paint-${Date.now()}.png`; // Define nombre único de archivo
    enlace.href = canvas.toDataURL("image/png"); // Convierte el contenido del canvas a Data URL PNG
    enlace.click(); // Dispara la descarga automáticamente
});

// Ejecuta la inicialización al cargar el script y restaura borrador si existe
inicializarLienzo(); // Prepara el lienzo y su primer estado en el historial

// Prepara DRAFT_KEY con el valor derivado de "webpaint_draft_v1".
const DRAFT_KEY = "webpaint_draft_v1";
// Referencia el nodo "alphaRange" en alphaRange para leer entradas o reflejar cambios en pantalla.
const alphaRange = document.getElementById("alphaRange");
// Referencia el nodo "alphaVal" en alphaVal para leer entradas o reflejar cambios en pantalla.
const alphaVal = document.getElementById("alphaVal");
// Referencia el nodo "btnSaveDraft" en btnSaveDraft para leer entradas o reflejar cambios en pantalla.
const btnSaveDraft = document.getElementById("btnSaveDraft");

// Bifurca la lógica cuando se cumple (alphaRange).
if (alphaRange) {
    // Escucha el evento "input" en alphaRange para actualizar el estado y la vista ante la interacción.
    alphaRange.addEventListener("input", () => {
        // Captura el valor actual ingresado en el control para procesarlo en pct.
        const pct = Number(alphaRange.value);
        ctx.globalAlpha = pct / 100;
        // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
        if (alphaVal) alphaVal.textContent = `${pct}%`;
    });
}

// Bifurca la lógica cuando se cumple (btnSaveDraft).
if (btnSaveDraft) {
    // Escucha el evento "click" en btnSaveDraft para actualizar el estado y la vista ante la interacción.
    btnSaveDraft.addEventListener("click", () => {
        // Ejecuta el bloque crítico dentro de try para capturar excepciones sin detener la aplicación en Web Paint.
        try {
            // Persiste el estado actualizado en localStorage bajo la clave correspondiente.
            huboEdicion = true; // Guardar una edición visible invalida una carga anterior pendiente.
            // Conserva la clave original y añade el color de fondo necesario para recuperar el borrador.
            localStorage.setItem(DRAFT_KEY, JSON.stringify({ version: 1, png: canvas.toDataURL("image/png"), fondo: canvasBg }));
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (modeLabel) { // Comunica la persistencia efectiva del dibujo.
                modeLabel.textContent = "✅ Borrador guardado en localStorage";
                modeLabel.classList.remove("academy-feedback-error"); // Retira el error anterior.
                modeLabel.classList.add("academy-feedback-success"); // Resalta la confirmación.
            }
        } catch {
            // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
            if (modeLabel) { // Comunica el fallo de almacenamiento.
                modeLabel.textContent = "⚠️ No se pudo guardar el borrador";
                modeLabel.classList.remove("academy-feedback-success"); // Retira el éxito anterior.
                modeLabel.classList.add("academy-feedback-error"); // Distingue el error.
            }
        }
    });
}

// Un borrador previo guardaba solo PNG. Se lee con compatibilidad sin inferir su fondo original.
function leerBorrador(texto) {
    const historico = texto.startsWith("data:image/png;base64,"); // El formato antiguo era una cadena PNG sin metadatos.
    const datos = historico ? { version: 1, png: texto, fondo: "#0b0904" } : JSON.parse(texto); // El formato nuevo es un objeto versionado.
    // Nunca carga una URL externa, ni una imagen de otro tipo, desde localStorage.
    if (!datos || datos.version !== 1 || typeof datos.png !== "string" ||
        !/^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(datos.png) ||
        typeof datos.fondo !== "string" || !/^#[0-9a-f]{6}$/i.test(datos.fondo)) {
        throw new Error("Borrador no válido");
    }
    return { ...datos, historico }; // El formato legado no almacenó el color del borrador.
}

function avisarBorrador(texto, error = false) {
    if (!modeLabel) return; // La notificación no es indispensable para conservar el lienzo.
    modeLabel.textContent = texto; // El mensaje literal identifica el resultado sin depender del color.
    modeLabel.classList.toggle("academy-feedback-error", error); // Activa señal de fallo solo si corresponde.
    modeLabel.classList.toggle("academy-feedback-success", !error); // Señala recuperación correcta.
}

try {
    const savedDraft = localStorage.getItem(DRAFT_KEY); // Lee en el mismo navegador y origen.
    if (savedDraft) { // Sin borrador se conserva el estado inicial.
        const datos = leerBorrador(savedDraft); // Valida antes de asignar la fuente de la imagen.
        const img = new Image(); // El navegador decodifica PNG de forma asíncrona.
        img.onload = () => {
            if (huboEdicion) return; // La edición o guardado del usuario gana frente a una decodificación tardía.
            if (img.naturalWidth !== canvas.width || img.naturalHeight !== canvas.height) {
                avisarBorrador("No se restauró: tamaño de borrador incompatible", true);
                return;
            }
            canvasBg = datos.fondo; // Recupera el color para el borrador y para Undo/Redo.
            ctx.save();
            ctx.globalAlpha = 1; // Una opacidad del pincel elegida durante la carga no atenúa el PNG.
            ctx.fillStyle = canvasBg;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            ctx.restore(); // Restablece la opacidad del pincel.
            guardarEstado();
            avisarBorrador(datos.historico
                ? "Borrador histórico restaurado; usa el color de fondo base para borrar."
                : "Borrador restaurado con su color de fondo.");
        };
        img.onerror = () => { if (!huboEdicion) avisarBorrador("No se pudo decodificar el borrador", true); };
        img.src = datos.png; // Asigna únicamente datos PNG locales ya validados, no una dirección remota.
    }
} catch {
    avisarBorrador("No se pudo leer el borrador local", true);
}
