/**
 * Lógica para la generación dinámica, renderizado optimizado con DocumentFragment
 * y selección accesible de llaves en el DOM.
 * Genera 20 ilustraciones SVG locales para practicar el DOM sin conexión.
 */

// Contenedor que recibe las 20 tarjetas generadas.
const contenedor = document.querySelector(".flex-container");
// Control que confirma la selección del catálogo.
const boton = document.querySelector(".send-button");
// Formulario para simular el envío sin conectarse a un servidor.
const form = document.getElementById("keyForm");
// Campo oculto que conserva el modelo elegido.
const keyDataInput = document.querySelector(".key-data");
// Indicador accesible con el nombre, modelo y precio de la selección.
const statusPill = document.getElementById("selectedStatus");
// Región de estado para avisos y confirmaciones.
const resultBox = document.getElementById("resultBox");

boton.value = boton.value.toUpperCase(); // Mantiene la rotulación visual del control.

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
    // Dibuja la llave con formas y texto definidos localmente.
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 100" width="160" height="100">
        <rect width="160" height="100" rx="12" fill="#090f20"/>
        <circle cx="42" cy="50" r="${radio}" fill="none" stroke="${color}" stroke-width="4"/>
        <path d="M${42+radio},50 H134 V${50+diente} H122 V50 H108 V${55+indice%9} H96 V50" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
        <text x="148" y="20" text-anchor="end" font-family="monospace" font-size="11" fill="${color}">#${String(indice).padStart(2, "0")}</text>
    </svg>`;
    // Codifica el SVG como URL de datos para usarlo como imagen sin conexión.
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Genera el contenido HTML de una tarjeta de llave.
 */
function crearLLave(nombre, modelo, precio, indice) {
    // Obtiene la ilustración correspondiente al índice de la llave.
    const fallback = respaldoOfflineSVG(indice);
    // Inserta la ilustración generada y un texto alternativo con el modelo.
    const img = `<img class="llave-img" data-key-idx="${indice}" src="${fallback}" alt="${nombre} (${modelo})" loading="lazy">`;
    // Identifica la llave por su nombre en un encabezado.
    const titulo = `<h2>${nombre}</h2>`;
    // El identificador usa el índice, no el nombre con espacios; el texto conserva el modelo.
    const sub = `<h3 id="modelo-${indice}">${modelo}</h3>`;
    // Presenta el precio destacado, generado por este mismo script.
    const valor = `<p>Precio: <b>${precio}</b></p>`;
    // Devuelve las cuatro partes para ensamblarlas en la tarjeta.
    return [img, titulo, sub, valor];
}

/**
 * Actualiza el campo oculto del formulario y el feedback visual.
 */
function seleccionarLlave(card, nombre, modelo, precio) {
    document.querySelectorAll(".flex-item.selected").forEach((el) => {
        // Retira la selección visual de cualquier tarjeta anterior.
        el.classList.remove("selected");
        el.setAttribute("aria-pressed", "false"); // Comunica el cambio de estado al lector de pantalla.
    });
    // Destaca la nueva tarjeta y conserva una sola selección.
    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true"); // Expone la selección actual como botón pulsado.
    keyDataInput.value = modelo; // Actualiza el modelo que se confirmará.

    // Si existe la región de estado, informa los datos de la llave.
    if (statusPill) {
        statusPill.textContent = `🔑 Seleccionaste: ${nombre} — ${modelo} (${precio})`; // Actualiza contenido en el DOM
        // Identifica visualmente que existe una selección.
        statusPill.classList.add("has-selection");
    }
    // Al cambiar de tarjeta, elimina la confirmación o aviso previo.
    if (resultBox) {
        resultBox.className = "result-box";
        resultBox.textContent = ""; // Actualiza contenido en el DOM
    }
}

// Construye las tarjetas en memoria y las inserta juntas al final.
const fragment = document.createDocumentFragment();

// Genera exactamente 20 modelos, con índices desde 1 hasta 20.
for (let i = 1; i <= 20; i++) {
    const modeloRandom = 1000 + i; // Identificador único y reproducible para cada modelo.
    // Genera un importe desde 30 hasta 40 USD al redondear a dos decimales.
    const precioRandom = `$${(Math.random() * 10 + 30).toFixed(2)}`;
    // Asigna un nombre legible basado en el índice.
    const nombre = `Llave ${i}`;
    // Asigna un modelo único, no aleatorio.
    const modelo = `Modelo ${modeloRandom}`;

    // Reúne las partes de la tarjeta para este modelo.
    const llave = crearLLave(nombre, modelo, precioRandom, i);
    // Construye un div en memoria; innerHTML se usa después solo con las cadenas generadas por el ejercicio.
    const div = document.createElement("div");

    div.tabIndex = 0; // Permite enfocar cada tarjeta con Tab.
    div.setAttribute("role", "button"); // Expone la tarjeta interactiva como botón.
    div.setAttribute("aria-pressed", "false"); // Al cargar, ninguna llave está elegida.
    // Aplica las clases de tarjeta y su identificador visual.
    div.classList.add(`item-${i}`, "flex-item");
    div.innerHTML = llave.join(""); // Actualiza contenido en el DOM

    // Selecciona la llave mediante clic o toque.
    div.addEventListener("click", () => seleccionarLlave(div, nombre, modelo, precioRandom));
    // Implementa las teclas de activación que tendría un botón nativo.
    div.addEventListener("keydown", (e) => {
        // Enter y Espacio activan la tarjeta enfocada.
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault(); // Impide que Espacio desplace la página.
            seleccionarLlave(div, nombre, modelo, precioRandom); // Reutiliza la misma selección que el clic.
        }
    });

    fragment.appendChild(div); // Agrega una tarjeta al fragmento todavía fuera del DOM activo.
}

contenedor.appendChild(fragment); // Inserta las 20 tarjetas agrupadas.

// Las ilustraciones locales permiten completar el ejercicio sin conexión ni servicios externos.

// Intercepta el envío para mostrar una confirmación local.
form.addEventListener("submit", (e) => {
    e.preventDefault(); // No navega ni envía datos.
    // Verifica que el usuario haya elegido un modelo.
    if (!keyDataInput.value) {
        resultBox.textContent = "⚠️ Primero selecciona una llave: pulsa Enter o Espacio en una tarjeta, o haz clic."; // Actualiza contenido en el DOM
        resultBox.className = "result-box err";
        contenedor.querySelector(".flex-item")?.focus(); // Sitúa al estudiante donde puede elegir.
        return;
    }
    resultBox.textContent = `✅ Simulación local: seleccionaste la llave ${keyDataInput.value}.`; // Actualiza contenido en el DOM
    resultBox.className = "result-box ok";
});
