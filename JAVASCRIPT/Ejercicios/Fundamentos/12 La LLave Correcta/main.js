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
    // Declara la constante svg con su valor inicial para utilizarla en este bloque lógico.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" width="160" height="100">
        <rect width="160" height="100" rx="12" fill="#090f20"/>
        <circle cx="42" cy="50" r="${radio}" fill="none" stroke="${color}" stroke-width="4"/>
        <path d="M${42+radio},50 H134 V${50+diente} H122 V50 H108 V${55+indice%9} H96 V50" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <text x="148" y="20" text-anchor="end" font-family="monospace" font-size="11" fill="${color}">#${String(indice).padStart(2, "0")}</text>
    </svg>`;
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Genera el contenido HTML de una tarjeta de llave.
 */
function crearLLave(nombre, modelo, precio, indice) {
    // Declara la constante fallback con su valor inicial para utilizarla en este bloque lógico.
    const fallback = respaldoOfflineSVG(indice);
    // Declara la constante img con su valor inicial para utilizarla en este bloque lógico.
    const img = `<img class="llave-img" data-key-idx="${indice}" src="${fallback}" alt="${nombre} (${modelo})" loading="lazy">`;
    // Declara la constante titulo con su valor inicial para utilizarla en este bloque lógico.
    const titulo = `<h2>${nombre}</h2>`;
    // Declara la constante sub con su valor inicial para utilizarla en este bloque lógico.
    const sub = `<h3 id="${modelo}">${modelo}</h3>`;
    // Declara la constante valor con su valor inicial para utilizarla en este bloque lógico.
    const valor = `<p>Precio: <b>${precio}</b></p>`;
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return [img, titulo, sub, valor];
}

/**
 * Actualiza el campo oculto del formulario y el feedback visual.
 */
function seleccionarLlave(card, nombre, modelo, precio) {
    document.querySelectorAll(".flex-item.selected").forEach((el) => {
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
    });
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");
    keyDataInput.value = modelo;

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (statusPill) {
        statusPill.textContent = `🔑 Seleccionaste: ${nombre} — ${modelo} (${precio})`; // Actualiza contenido en el DOM
        // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
        statusPill.classList.add("has-selection");
    }
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (resultBox) {
        resultBox.className = "result-box";
        resultBox.textContent = ""; // Actualiza contenido en el DOM
    }
}

// Declara la constante fragment con su valor inicial para utilizarla en este bloque lógico.
const fragment = document.createDocumentFragment();

// Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
for (let i = 1; i <= 20; i++) {
    const modeloRandom = 1000 + i; // Identificador único y reproducible para cada modelo.
    // Declara la constante precioRandom con su valor inicial para utilizarla en este bloque lógico.
    const precioRandom = `$${(Math.random() * 10 + 30).toFixed(2)}`;
    // Declara la constante nombre con su valor inicial para utilizarla en este bloque lógico.
    const nombre = `Llave ${i}`;
    // Declara la constante modelo con su valor inicial para utilizarla en este bloque lógico.
    const modelo = `Modelo ${modeloRandom}`;

    // Declara la constante llave con su valor inicial para utilizarla en este bloque lógico.
    const llave = crearLLave(nombre, modelo, precioRandom, i);
    // Crea dinámicamente un elemento DOM en div para insertarlo sin inyectar HTML inseguro.
    const div = document.createElement("div");

    div.tabIndex = 0;
    div.setAttribute("role", "button");
    div.setAttribute("aria-pressed", "false");
    // Actualiza las clases CSS del elemento para reflejar visualmente su nuevo estado.
    div.classList.add(`item-${i}`, "flex-item");
    div.innerHTML = llave.join(""); // Actualiza contenido en el DOM

    // Registra el manejador del evento "click" sobre div para responder a la interacción sin bloquear el hilo.
    div.addEventListener("click", () => seleccionarLlave(div, nombre, modelo, precioRandom));
    // Registra el manejador del evento "keydown" sobre div para responder a la interacción sin bloquear el hilo.
    div.addEventListener("keydown", (e) => {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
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
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (!keyDataInput.value) {
        resultBox.textContent = "⚠️ Primero selecciona una llave haciendo clic sobre su tarjeta."; // Actualiza contenido en el DOM
        resultBox.className = "result-box err";
        // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
        return;
    }
    resultBox.textContent = `✅ Simulación local: seleccionaste la llave ${keyDataInput.value}.`; // Actualiza contenido en el DOM
    resultBox.className = "result-box ok";
});
