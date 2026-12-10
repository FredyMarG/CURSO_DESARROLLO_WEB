// Guía Interactiva — Código Obsoleto vs Estándar Moderno

// Constante temas: construye el objeto de configuración o estado para 19. Codigo Obsoleto.
const temas = {
    var: {
        old: `for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 10);
}
// Imprime: 3, 3, 3 (scope de función)`,
        modern: `for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 10);
}
// Imprime: 0, 1, 2 (scope de bloque)`,
        note: "Usa const por defecto y let cuando necesites reasignar. Evita var."
    },
    substr: {
        old: `const texto = "JavaScript";
// Deprecated (segundo parámetro es longitud)
const parte = texto.substr(4, 6);`,
        modern: `const texto = "JavaScript";
// Estándar (inicio y fin)
const parte = texto.slice(4, 10);`,
        note: "String.prototype.substr() está marcado como legado en ECMAScript; usa slice()."
    },
    escape: {
        old: `// Obsoleto: no soporta bien UTF-8
const mal = escape("Diseño & JS 🚀");`,
        modern: `// Estándar UTF-8 seguro para URLs
const bien = encodeURIComponent("Diseño & JS 🚀");`,
        note: "escape() y unescape() están obsoletos. Usa encodeURIComponent() / decodeURIComponent()."
    },
    clone: {
        old: `// Pierde Date, Map, Set y falla con circulares
const copia = JSON.parse(JSON.stringify(obj));`,
        modern: `// Copia profunda nativa moderna
const copia = structuredClone(obj);`,
        note: "structuredClone() preserva Date, Map, Set, RegExp y referencias circulares."
    }
};

// Obtiene la referencia DOM (oldCode) para leer o actualizar su estado en la interfaz.
const oldCode = document.getElementById("oldCode");
// Obtiene la referencia DOM (newCode) para leer o actualizar su estado en la interfaz.
const newCode = document.getElementById("newCode");
// Obtiene la referencia DOM (topicNote) para leer o actualizar su estado en la interfaz.
const topicNote = document.getElementById("topicNote");
// Obtiene la referencia DOM (topicButtons) para leer o actualizar su estado en la interfaz.
const topicButtons = document.getElementById("topicButtons");
// Obtiene la referencia DOM (uriInput) para leer o actualizar su estado en la interfaz.
const uriInput = document.getElementById("uriInput");
// Obtiene la referencia DOM (uriOutput) para leer o actualizar su estado en la interfaz.
const uriOutput = document.getElementById("uriOutput");

// Función renderTopic (recibiendo (key)): encapsula esta lógica de 19. Codigo Obsoleto.
function renderTopic(key) {
    // Asigna a t el resultado de temas[key] para su uso en 19. Codigo Obsoleto.
    const t = temas[key];
    oldCode.textContent = t.old; // Actualiza contenido en el DOM
    newCode.textContent = t.modern; // Actualiza contenido en el DOM
    topicNote.textContent = t.note; // Actualiza contenido en el DOM

    topicButtons.querySelectorAll("button").forEach((b) => {
        // Aplica classList.toggle("primary", b.dataset.topic === key) sobre b para actualizar su estado visual en el DOM.
        b.classList.toggle("primary", b.dataset.topic === key);
    });
}

// Registra el manejador del evento "click" sobre topicButtons para responder a la interacción sin bloquear el hilo.
topicButtons.addEventListener("click", (e) => {
    // Asigna a btn el resultado de e.target.closest("button[data-topic]") para su uso en 19. Codigo Obsoleto.
    const btn = e.target.closest("button[data-topic]");
    // Evalúa la condición (btn) renderTopic(btn.dataset.topic) para decidir la rama de ejecución.
    if (btn) renderTopic(btn.dataset.topic);
});

// Función updateUriDemo (sin parámetros): encapsula esta lógica de 19. Codigo Obsoleto.
function updateUriDemo() {
    // Asigna a val el resultado de uriInput.value para su uso en 19. Codigo Obsoleto.
    const val = uriInput.value;
    // Asigna a moderno el resultado de encodeURIComponent(val) para su uso en 19. Codigo Obsoleto.
    const moderno = encodeURIComponent(val);
    uriOutput.textContent = `encodeURIComponent("${val}") → "${moderno}"`; // Actualiza contenido en el DOM
}

// Registra el manejador del evento "input" sobre uriInput para responder a la interacción sin bloquear el hilo.
uriInput.addEventListener("input", updateUriDemo);
renderTopic("var");
updateUriDemo();
