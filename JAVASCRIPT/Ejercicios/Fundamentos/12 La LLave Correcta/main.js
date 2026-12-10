/**
 * Lógica para la generación dinámica, renderizado optimizado con DocumentFragment
 * y selección accesible de llaves en el DOM.
 * Genera 20 ilustraciones SVG locales para practicar el DOM sin conexión.
 */

// Obtiene la referencia DOM (contenedor) para leer o actualizar su estado en la interfaz.
const contenedor = document.querySelector(".flex-container");
// Obtiene la referencia DOM (boton) para leer o actualizar su estado en la interfaz.
const boton = document.querySelector(".send-button");
// Obtiene la referencia DOM (form) para leer o actualizar su estado en la interfaz.
const form = document.getElementById("keyForm");
// Obtiene la referencia DOM (keyDataInput) para leer o actualizar su estado en la interfaz.
const keyDataInput = document.querySelector(".key-data");
// Obtiene la referencia DOM (statusPill) para leer o actualizar su estado en la interfaz.
const statusPill = document.getElementById("selectedStatus");
// Obtiene la referencia DOM (resultBox) para leer o actualizar su estado en la interfaz.
const resultBox = document.getElementById("resultBox");

boton.value = boton.value.toUpperCase();

/**
 * Paleta para generar respaldos SVG únicos mientras cargan las fotos o si no hay internet.
 */
const COLORES_RESPALDO = [
    "#fbbf24", "#00f0ff", "#a855f7", "#00ff88", "#f43f5e",
    "#38bdf8", "#fb923c", "#e879f9", "#4ade80", "#facc15",
    "#60a5fa", "#fb7185", "#2dd4bf", "#c084fc", "#f87171",
    "#22d3ee", "#fcd34d", "#34d399", "#818cf8", "#f472b6"
];

/**
 * Genera una imagen SVG de respaldo mientras carga la foto real o sin internet.
 */
function respaldoOfflineSVG(indice) {
    const color = COLORES_RESPALDO[(indice - 1) % COLORES_RESPALDO.length]; // Identifica el modelo.
    const radio = 12 + (indice % 7); // Varía la forma del cabezal.
    const diente = 7 + (indice % 5) * 3; // Varía la profundidad del diente.
    // Inicializa svg con el valor `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" width="160" height="100"> (referencia inmutable) en 12 La LLave Correcta.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" width="160" height="100">
        <rect width="160" height="100" rx="12" fill="#090f20"/>
        <circle cx="42" cy="50" r="${radio}" fill="none" stroke="${color}" stroke-width="4"/>
        <path d="M${42+radio},50 H134 V${50+diente} H122 V50 H108 V${55+indice%9} H96 V50" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <text x="148" y="20" text-anchor="end" font-family="monospace" font-size="11" fill="${color}">#${String(indice).padStart(2, "0")}</text>
    </svg>`;
    // Retorna `data:image/svg+xml;utf8,${encodeURIComponent(svg)}` como salida de la función actual.
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Genera el contenido HTML de una tarjeta de llave.
 */
function crearLLave(nombre, modelo, precio, indice) {
    // Asigna a fallback el resultado de respaldoOfflineSVG(indice) para su uso en 12 La LLave Correcta.
    const fallback = respaldoOfflineSVG(indice);
    // Inicializa img con el valor `<img class="llave-img" data-key-idx="${indice}" src="${fallback}" alt="${nombre} (${modelo})" loading="lazy">` (referencia inmutable) en 12 La LLave Correcta.
    const img = `<img class="llave-img" data-key-idx="${indice}" src="${fallback}" alt="${nombre} (${modelo})" loading="lazy">`;
    // Inicializa titulo con el valor `<h2>${nombre}</h2>` (referencia inmutable) en 12 La LLave Correcta.
    const titulo = `<h2>${nombre}</h2>`;
    // Inicializa sub con el valor `<h3 id="${modelo}">${modelo}</h3>` (referencia inmutable) en 12 La LLave Correcta.
    const sub = `<h3 id="${modelo}">${modelo}</h3>`;
    // Inicializa valor con el valor `<p>Precio: <b>${precio}</b></p>` (referencia inmutable) en 12 La LLave Correcta.
    const valor = `<p>Precio: <b>${precio}</b></p>`;
    // Retorna [img, titulo, sub, valor] como salida de la función actual.
    return [img, titulo, sub, valor];
}

/**
 * Actualiza el campo oculto del formulario y el feedback visual.
 */
function seleccionarLlave(card, nombre, modelo, precio) {
    document.querySelectorAll(".flex-item.selected").forEach((el) => {
        // Aplica classList.remove("selected") sobre el para actualizar su estado visual en el DOM.
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
    });
    // Aplica classList.add("selected") sobre card para actualizar su estado visual en el DOM.
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");
    keyDataInput.value = modelo;

    // Evalúa la condición (statusPill) para decidir la rama de ejecución.
    if (statusPill) {
        statusPill.textContent = `🔑 Seleccionaste: ${nombre} — ${modelo} (${precio})`; // Actualiza contenido en el DOM
        // Aplica classList.add("has-selection") sobre statusPill para actualizar su estado visual en el DOM.
        statusPill.classList.add("has-selection");
    }
    // Evalúa la condición (resultBox) para decidir la rama de ejecución.
    if (resultBox) {
        resultBox.className = "result-box";
        resultBox.textContent = ""; // Actualiza contenido en el DOM
    }
}

// Asigna a fragment el resultado de document.createDocumentFragment() para su uso en 12 La LLave Correcta.
const fragment = document.createDocumentFragment();

// Recorre la secuencia (let i = 1; i <= 20; i++) aplicando la lógica por iteración.
for (let i = 1; i <= 20; i++) {
    const modeloRandom = 1000 + i; // Identificador único y reproducible para cada modelo.
    // Calcula el valor numérico precioRandom a partir de `$${(Math.random() * 10 + 30).toFixed(2)}`.
    const precioRandom = `$${(Math.random() * 10 + 30).toFixed(2)}`;
    // Inicializa nombre con el valor `Llave ${i}` (referencia inmutable) en 12 La LLave Correcta.
    const nombre = `Llave ${i}`;
    // Inicializa modelo con el valor `Modelo ${modeloRandom}` (referencia inmutable) en 12 La LLave Correcta.
    const modelo = `Modelo ${modeloRandom}`;

    // Asigna a llave el resultado de crearLLave(nombre, modelo, precioRandom, i) para su uso en 12 La LLave Correcta.
    const llave = crearLLave(nombre, modelo, precioRandom, i);
    // Crea dinámicamente un elemento DOM en div para insertarlo sin inyectar HTML inseguro.
    const div = document.createElement("div");

    div.tabIndex = 0;
    div.setAttribute("role", "button");
    div.setAttribute("aria-pressed", "false");
    // Aplica classList.add(`item-${i}`, "flex-item") sobre div para actualizar su estado visual en el DOM.
    div.classList.add(`item-${i}`, "flex-item");
    div.innerHTML = llave.join(""); // Actualiza contenido en el DOM

    // Registra el manejador del evento "click" sobre div para responder a la interacción sin bloquear el hilo.
    div.addEventListener("click", () => seleccionarLlave(div, nombre, modelo, precioRandom));
    // Registra el manejador del evento "keydown" sobre div para responder a la interacción sin bloquear el hilo.
    div.addEventListener("keydown", (e) => {
        // Comprueba la igualdad estricta (e.key === "Enter" || e.key === " ") evitando coerciones implícitas.
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            seleccionarLlave(div, nombre, modelo, precioRandom);
        }
    });

    fragment.appendChild(div);
}

contenedor.appendChild(fragment);

// Las ilustraciones locales permiten completar el ejercicio sin conexión ni servicios externos.

// Registra el manejador del evento "submit" sobre form para responder a la interacción sin bloquear el hilo.
form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Valida la ausencia o falsedad de keyDataInput.value para cortar el flujo de forma segura.
    if (!keyDataInput.value) {
        resultBox.textContent = "⚠️ Primero selecciona una llave haciendo clic sobre su tarjeta."; // Actualiza contenido en el DOM
        resultBox.className = "result-box err";
        // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
        return;
    }
    resultBox.textContent = `✅ Simulación local: seleccionaste la llave ${keyDataInput.value}.`; // Actualiza contenido en el DOM
    resultBox.className = "result-box ok";
});
