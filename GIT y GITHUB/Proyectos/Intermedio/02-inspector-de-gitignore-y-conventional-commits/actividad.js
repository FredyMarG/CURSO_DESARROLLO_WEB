/**
 * Propósito: Controlador de interfaz del proyecto 02 (`Inspector de .gitignore y Conventional Commits`).
 * Responsabilidades: Evaluar en vivo reglas `.gitignore` de raíz y `src/.gitignore` sobre rutas de ejemplo
 * (distinguiendo archivos rastreados de ignorados), validar mensajes Conventional Commits y calcular
 * el incremento SemVer sugerido, además de exportar `.gitignore`, `src.gitignore` y `CHANGELOG.md`.
 * Dependencias: `window.CursoGitInspector` (`../../../Recursos/JS/git-inspector.js`) y DOM (`#ig*`, `#cc*`).
 */
"use strict";

// Referencia al motor compartido de compilación de reglas `.gitignore` y Conventional Commits.
const model = window.CursoGitInspector;
// Textarea de reglas `.gitignore` en la raíz del repositorio simulado.
const rules = document.getElementById("igRules");
// Contenedor donde se pintará la tabla de estado por ruta evaluada.
const results = document.getElementById("igResults");
// Contenedor accesible donde se muestra el commit generado, bump SemVer y vista previa de CHANGELOG.
const output = document.getElementById("ccOut");

// Conjunto de rutas de ejemplo (algunas ya rastreadas para demostrar git rm --cached).
const sample = ["index.html", "src/app.js", "src/local.log", "debug.log", "node_modules/x/index.js",
    ".env", "dist/bundle.js", "dist/keep.txt", "README.md"];
// Conjunto de rutas que ya figuraban en el índice antes de añadir reglas nuevas a `.gitignore`.
const tracked = new Set(["index.html", "src/app.js", "debug.log", "README.md"]);

/** Crea un elemento HTML con texto literal seguro (`textContent`) para evitar inyección HTML. */
const node = (tag, text) => {
    // Crea element en memoria antes de añadirlo al DOM.
    const element = document.createElement(tag);
    // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
    element.textContent = text;
    // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
    return element;
};

// Agrega etiqueta accesible al campo raíz y crea un segundo `<textarea>` para reglas locales en `src/.gitignore`.
rules.setAttribute("aria-label", "Reglas del .gitignore raíz");
// Calcula scoped a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
const scoped = node("textarea", "");
// Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
scoped.id = "gitignore-src";
// Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
scoped.rows = 3;
// Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
scoped.style.width = "100%";
// Calcula scopedLabel a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
const scopedLabel = node("label", "Reglas adicionales en src/.gitignore");
// Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
scopedLabel.htmlFor = scoped.id;
// Inserta el campo adicional y una nota de alcance debajo del `<textarea>` principal.
rules.after(scopedLabel, scoped, node("p",
    "El ejemplo admite *, ?, **, negaciones, reglas ancladas y directorios. Los rangos [] y las fuentes globales se verifican con Git real."));

// Referencias a los controles del generador de Conventional Commits y atributos ARIA.
const type = document.getElementById("ccType");
// Conecta scope con el control ccScope para leer o actualizar la vista.
const scope = document.getElementById("ccScope");
// Conecta description con el control ccDesc para leer o actualizar la vista.
const description = document.getElementById("ccDesc");
// Sincroniza el atributo del elemento con su función o estado en la interfaz.
type.setAttribute("aria-label", "Tipo de commit");
// Sincroniza el atributo del elemento con su función o estado en la interfaz.
scope.setAttribute("aria-label", "Scope opcional del commit");
// Sincroniza el atributo del elemento con su función o estado en la interfaz.
description.setAttribute("aria-label", "Descripción del commit");
// Sincroniza el atributo del elemento con su función o estado en la interfaz.
output.setAttribute("role", "status");

/** Evalúa cada archivo de muestra contra las reglas compiladas de raíz y `src/` y actualiza la lista. */
function inspect() {
    // Compila las reglas raíz y las reglas acotadas a la subcarpeta `src`.
    const compiled = [...model.compile(rules.value), ...model.compile(scoped.value, "src")];
    // Construye una fila visual por cada ruta de ejemplo indicando si está rastreada, ignorada o sin rastrear.
    const rows = sample.map(file => {
        // Calcula state a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
        const state = model.inspect(file, compiled, tracked.has(file));
        // Calcula row a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
        const row = node("div", "");
        // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
        row.className = "file-row";
        // Calcula message a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
        const message = state.tracked ? "Rastreado" : state.ignored ? "Ignorado" : "Sin rastrear";
        // Calcula why a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
        const why = state.rule
            ? (state.scope ? state.scope + "/" : "") + ".gitignore:" + state.line + " " + state.rule
            : "Sin regla aplicable";
        // Monta los nodos preparados para que aparezcan en la región correspondiente.
        row.append(node("span", file), node("span", message + " · " + why));
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return row;
    });
    // Reemplaza el contenido previo de `#igResults` de una sola vez sin usar `innerHTML`.
    results.replaceChildren(...rows);
}

// Almacena el bloque Markdown generado para exportarlo como `CHANGELOG.md`.
let changelog = "";

/** Valida y construye el mensaje Conventional Commit, el bump SemVer y la entrada de CHANGELOG. */
function commit() {
    // Detecta si el selector incluye `!` (breaking change) y normaliza el tipo base.
    const info = model.generateCommit(type.value.replace(/!$/, ""), scope.value.trim(),
        description.value, type.value.endsWith("!"));
    // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
    changelog = "";
    // Si la descripción o el tipo no son válidos, muestra el mensaje de orientación.
    if (!info.ok) { output.textContent = info.message; return; }
    // Construye el fragmento Markdown de notas de versión.
    changelog = "## Sin publicar\n\n- " + info.message + "\n";
    // Muestra el comando/mensaje, el incremento SemVer y la vista previa del CHANGELOG.
    output.replaceChildren(node("code", info.message), node("p", "Incremento sugerido: " + info.bump),
        node("pre", changelog));
}

/** Descarga un archivo de texto generado en memoria mediante Blob y libera su Object URL tras 1 segundo. */
function download(name, content) {
    // Resuelve la decisión por separado porque el efecto depende del estado actual de la demostración del proyecto.
    if (!content) { output.textContent = "Completa la descripción antes de exportar."; return; }
    // Calcula url a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    // Crea link en memoria antes de añadirlo al DOM.
    const link = document.createElement("a");
    // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
    link.href = url;
    // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Define los tres botones de exportación para que el estudiante conserve artefactos reales.
const controls = [
    ["Exportar .gitignore", () => download(".gitignore", rules.value)],
    ["Exportar reglas de src", () => download("src.gitignore", scoped.value)],
    ["Exportar CHANGELOG", () => download("CHANGELOG.md", changelog)]
];
// Crea e inserta cada botón de exportación junto a la salida del generador.
for (const [title, action] of controls) {
    // Calcula button a partir del estado disponible para reutilizar el resultado de la demostración del proyecto.
    const button = node("button", title);
    // Actualiza el estado que leerán los siguientes pasos de la demostración del proyecto.
    button.type = "button";
    // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
    button.className = "btn";
    // Registra una reacción al evento del control sin ejecutar la acción durante la carga.
    button.addEventListener("click", action);
    // Monta los nodos preparados para que aparezcan en la región correspondiente.
    output.parentElement.append(button);
}

// Conecta eventos `input` para recalcular reglas y commits en tiempo real.
[rules, scoped].forEach(input => input.addEventListener("input", inspect));
// Registra una reacción al evento del control sin ejecutar la acción durante la carga.
[type, scope, description].forEach(input => input.addEventListener("input", commit));
// Ejecuta una primera evaluación al cargar la página.
inspect();
commit();
