// Histórico de la guía interactiva anterior (no cargado por el índice canónico). Depende de sus controles antiguos, se conserva para consulta.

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
        note: "Usa const por defecto y let cuando necesites reasignar. var sigue vigente; verifica alcance antes de cambiarlo."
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
        note: "structuredClone() preserva Date, Map, Set, RegExp y ciclos, pero no funciones o nodos DOM."
    }
};

// Referencia el nodo "oldCode" en oldCode para leer entradas o reflejar cambios en pantalla.
const oldCode = document.getElementById("oldCode");
// Referencia el nodo "newCode" en newCode para leer entradas o reflejar cambios en pantalla.
const newCode = document.getElementById("newCode");
// Referencia el nodo "topicNote" en topicNote para leer entradas o reflejar cambios en pantalla.
const topicNote = document.getElementById("topicNote");
// Referencia el nodo "topicButtons" en topicButtons para leer entradas o reflejar cambios en pantalla.
const topicButtons = document.getElementById("topicButtons");
// Referencia el nodo "uriInput" en uriInput para leer entradas o reflejar cambios en pantalla.
const uriInput = document.getElementById("uriInput");
// Referencia el nodo "uriOutput" en uriOutput para leer entradas o reflejar cambios en pantalla.
const uriOutput = document.getElementById("uriOutput");

// Función renderTopic (recibiendo (key)): encapsula esta lógica de 19. Codigo Obsoleto.
function renderTopic(key) {
    // Prepara t con el valor derivado de temas[key].
    const t = temas[key];
    oldCode.textContent = t.old; // Actualiza contenido en el DOM
    newCode.textContent = t.modern; // Actualiza contenido en el DOM
    topicNote.textContent = t.note; // Actualiza contenido en el DOM

    topicButtons.querySelectorAll("button").forEach((b) => {
        // Ejecuta esta operación dentro del flujo interactivo (b.classList.toggle("primary", b.dataset.topi).
        b.classList.toggle("primary", b.dataset.topic === key);
    });
}

// Escucha el evento "click" en topicButtons para actualizar el estado y la vista ante la interacción.
topicButtons.addEventListener("click", (e) => {
    // Prepara btn con el valor derivado de e.target.closest("button[data-topic]").
    const btn = e.target.closest("button[data-topic]");
    // Bifurca la lógica cuando se cumple (btn) renderTopic(btn.dataset.topic).
    if (btn) renderTopic(btn.dataset.topic);
});

// Función updateUriDemo (sin parámetros): encapsula esta lógica de 19. Codigo Obsoleto.
function updateUriDemo() {
    // Captura el valor actual ingresado en el control para procesarlo en val.
    const val = uriInput.value;
    // Prepara moderno con el valor derivado de encodeURIComponent(val).
    let moderno;
    try { moderno = encodeURIComponent(val); }
    catch (error) { uriOutput.textContent = "Texto Unicode inválido: " + error.name; return; }
    uriOutput.textContent = `encodeURIComponent("${val}") → "${moderno}"`; // Actualiza contenido en el DOM
}

// Escucha el evento "input" en uriInput para actualizar el estado y la vista ante la interacción.
uriInput.addEventListener("input", updateUriDemo);
renderTopic("var");
updateUriDemo();
