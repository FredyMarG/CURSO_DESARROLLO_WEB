/**
 * Lógica para la generación dinámica, renderizado optimizado con DocumentFragment
 * y selección accesible de llaves en el DOM.
 * Genera 20 ilustraciones SVG locales para practicar el DOM sin conexión.
 */

// Referencia el nodo ".flex-container" en contenedor para leer entradas o reflejar cambios en pantalla.
const contenedor = document.querySelector(".flex-container");
// Referencia el nodo ".send-button" en boton para leer entradas o reflejar cambios en pantalla.
const boton = document.querySelector(".send-button");
// Referencia el nodo "keyForm" en form para leer entradas o reflejar cambios en pantalla.
const form = document.getElementById("keyForm");
// Referencia el nodo ".key-data" en keyDataInput para leer entradas o reflejar cambios en pantalla.
const keyDataInput = document.querySelector(".key-data");
// Referencia el nodo "selectedStatus" en statusPill para leer entradas o reflejar cambios en pantalla.
const statusPill = document.getElementById("selectedStatus");
// Referencia el nodo "resultBox" en resultBox para leer entradas o reflejar cambios en pantalla.
const resultBox = document.getElementById("resultBox");

boton.value = boton.value.toUpperCase();

/**
 * Paleta para generar ilustraciones SVG locales únicas, sin solicitar fotos remotas.
 */
const COLORES_RESPALDO = [
    "#fbbf24", "#00f0ff", "#a855f7", "#00ff88", "#f43f5e",
    "#38bdf8", "#fb923c", "#e879f9", "#4ade80", "#facc15",
    "#60a5fa", "#fb7185", "#2dd4bf", "#c084fc", "#f87171",
    "#22d3ee", "#fcd34d", "#34d399", "#818cf8", "#f472b6"
];

/**
 * Genera una ilustración SVG local y autocontenida para cada llave.
 */
function respaldoOfflineSVG(indice) {
    const color = COLORES_RESPALDO[(indice - 1) % COLORES_RESPALDO.length]; // Identifica el modelo.
    const radio = 12 + (indice % 7); // Varía la forma del cabezal.
    const diente = 7 + (indice % 5) * 3; // Varía la profundidad del diente.
    // Prepara svg con el valor derivado de `<svg xmlns="http://www.w3.org/2000/svg" vie….
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" width="160" height="100">
        <rect width="160" height="100" rx="12" fill="#090f20"/>
        <circle cx="42" cy="50" r="${radio}" fill="none" stroke="${color}" stroke-width="4"/>
        <path d="M${42+radio},50 H134 V${50+diente} H122 V50 H108 V${55+indice%9} H96 V50" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <text x="148" y="20" text-anchor="end" font-family="monospace" font-size="11" fill="${color}">#${String(indice).padStart(2, "0")}</text>
    </svg>`;
    // Entrega `data:image/svg+xml;utf8,${encodeURIComponen al invocador.
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Genera el contenido HTML de una tarjeta de llave.
 */
function crearLLave(nombre, modelo, precio, indice) {
    // Prepara fallback con el valor derivado de respaldoOfflineSVG(indice).
    const fallback = respaldoOfflineSVG(indice);
    // Prepara img con el valor derivado de `<img class="llave-img" data-key-idx="${indi….
    const img = `<img class="llave-img" data-key-idx="${indice}" src="${fallback}" alt="${nombre} (${modelo})" loading="lazy">`;
    // Prepara titulo con el valor derivado de `<h2>${nombre}</h2>`.
    const titulo = `<h2>${nombre}</h2>`;
    // Prepara sub con el valor derivado de `<h3 id="${modelo}">${modelo}</h3>`.
    const sub = `<h3 id="${modelo}">${modelo}</h3>`;
    // Prepara valor con el valor derivado de `<p>Precio: <b>${precio}</b></p>`.
    const valor = `<p>Precio: <b>${precio}</b></p>`;
    // Entrega [img, titulo, sub, valor] al invocador.
    return [img, titulo, sub, valor];
}

/**
 * Actualiza el campo oculto del formulario y el feedback visual.
 */
function seleccionarLlave(card, nombre, modelo, precio) {
    document.querySelectorAll(".flex-item.selected").forEach((el) => {
        // Ejecuta esta operación dentro del flujo interactivo (el.classList.remove("selected");).
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false");
    });
    // Ejecuta esta operación dentro del flujo interactivo (card.classList.add("selected"); // Conserva el indicador visual de selección.).
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");
    keyDataInput.value = modelo;

    // Bifurca la lógica cuando se cumple (statusPill).
    if (statusPill) {
        statusPill.textContent = `🔑 Seleccionaste: ${nombre} — ${modelo} (${precio})`; // Actualiza contenido en el DOM
        // Ejecuta esta operación dentro del flujo interactivo (statusPill.classList.add("has-selection");).
        statusPill.classList.add("has-selection");
    }
    // Bifurca la lógica cuando se cumple (resultBox).
    if (resultBox) {
        resultBox.className = "result-box";
        resultBox.textContent = ""; // Actualiza contenido en el DOM
    }
}

// Prepara fragment con el valor derivado de document.createDocumentFragment().
const fragment = document.createDocumentFragment();

// Itera paso a paso sobre la colección o rango hasta agotar la condición.
for (let i = 1; i <= 20; i++) {
    const modeloRandom = 1000 + i; // Identificador único y reproducible para cada modelo.
    // Calcula precioRandom aplicando operaciones numéricas nativas de Math.
    const precioRandom = `$${(Math.random() * 10 + 30).toFixed(2)}`;
    // Prepara nombre con el valor derivado de `Llave ${i}`.
    const nombre = `Llave ${i}`;
    // Prepara modelo con el valor derivado de `Modelo ${modeloRandom}`.
    const modelo = `Modelo ${modeloRandom}`;

    // Prepara llave con el valor derivado de crearLLave(nombre, modelo, precioRandom, i).
    const llave = crearLLave(nombre, modelo, precioRandom, i);
    // Construye un div en memoria; innerHTML se usa después solo con las cadenas generadas por el ejercicio.
    const div = document.createElement("div");

    div.tabIndex = 0;
    div.setAttribute("role", "button");
    div.setAttribute("aria-pressed", "false");
    // Ejecuta esta operación dentro del flujo interactivo (div.classList.add(`item-${i}`, "flex-item");).
    div.classList.add(`item-${i}`, "flex-item");
    div.innerHTML = llave.join(""); // Actualiza contenido en el DOM

    // Escucha el evento "click" en div para actualizar el estado y la vista ante la interacción.
    div.addEventListener("click", () => seleccionarLlave(div, nombre, modelo, precioRandom));
    // Escucha el evento "keydown" en div para actualizar el estado y la vista ante la interacción.
    div.addEventListener("keydown", (e) => {
        // Compara valor y tipo sin coerción implícita (e.key === "Enter" || e.key === " ").
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            seleccionarLlave(div, nombre, modelo, precioRandom);
        }
    });

    fragment.appendChild(div);
}

contenedor.appendChild(fragment);

// Las ilustraciones locales permiten completar el ejercicio sin conexión ni servicios externos.

// Escucha el evento "submit" en form para actualizar el estado y la vista ante la interacción.
form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Corta la ejecución temprana si falta keyDataInput.value para evitar referencias nulas.
    if (!keyDataInput.value) {
        resultBox.textContent = "⚠️ Primero selecciona una llave haciendo clic sobre su tarjeta."; // Actualiza contenido en el DOM
        resultBox.className = "result-box err";
        // Sale de la función sin ejecutar acciones adicionales.
        return;
    }
    resultBox.textContent = `✅ Simulación local: seleccionaste la llave ${keyDataInput.value}.`; // Actualiza contenido en el DOM
    resultBox.className = "result-box ok";
});
