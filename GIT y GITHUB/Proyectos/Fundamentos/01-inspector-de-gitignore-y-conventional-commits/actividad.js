/* Interfaz de 01-inspector-de-gitignore-y-conventional-commits. Evalúa reglas de exclusión y transforma la decisión en evidencia que el estudiante puede exportar. */
"use strict";

// Modelo compartido compilador de reglas .gitignore y generador de commits
const model = window.CursoGitInspector;
const rules = document.getElementById("igRules");
const results = document.getElementById("igResults");
const output = document.getElementById("ccOut");

// Conjunto de rutas de ejemplo (algunas ya rastreadas para demostrar git rm --cached)
const sample = ["index.html", "src/app.js", "src/local.log", "debug.log", "node_modules/x/index.js",
    ".env", "dist/bundle.js", "dist/keep.txt", "README.md"];
const tracked = new Set(["index.html", "src/app.js", "debug.log", "README.md"]);

// Helper seguro para crear elementos con texto plano sin interpretar HTML
const node = (tag, text) => {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
};

// Agrega un segundo campo para probar reglas locales dentro de src/.gitignore
rules.setAttribute("aria-label", "Reglas del .gitignore raíz");
const scoped = node("textarea", "");
scoped.id = "gitignore-src";
scoped.rows = 3;
scoped.style.width = "100%";
const scopedLabel = node("label", "Reglas adicionales en src/.gitignore");
scopedLabel.htmlFor = scoped.id;
rules.after(scopedLabel, scoped, node("p",
    "El ejemplo admite *, ?, **, negaciones, reglas ancladas y directorios. Los rangos [] y las fuentes globales se verifican con Git real."));

// Referencias al generador de Conventional Commits y atributos ARIA
const type = document.getElementById("ccType");
const scope = document.getElementById("ccScope");
const description = document.getElementById("ccDesc");
type.setAttribute("aria-label", "Tipo de commit");
scope.setAttribute("aria-label", "Scope opcional del commit");
description.setAttribute("aria-label", "Descripción del commit");
output.setAttribute("role", "status");

// Evalúa cada archivo de muestra contra las reglas compiladas de raíz y src/
function inspect() {
    const compiled = [...model.compile(rules.value), ...model.compile(scoped.value, "src")];
    const rows = sample.map(file => {
        const state = model.inspect(file, compiled, tracked.has(file));
        const row = node("div", "");
        row.className = "file-row";
        const message = state.tracked ? "Rastreado" : state.ignored ? "Ignorado" : "Sin rastrear";
        const why = state.rule
            ? (state.scope ? state.scope + "/" : "") + ".gitignore:" + state.line + " " + state.rule
            : "Sin regla aplicable";
        row.append(node("span", file), node("span", message + " · " + why));
        return row;
    });
    results.replaceChildren(...rows);
}

let changelog = "";

// Valida y construye el mensaje Conventional Commit y su entrada de CHANGELOG
function commit() {
    const info = model.generateCommit(type.value.replace(/!$/, ""), scope.value.trim(),
        description.value, type.value.endsWith("!"));
    changelog = "";
    if (!info.ok) { output.textContent = info.message; return; }
    changelog = "## Sin publicar\n\n- " + info.message + "\n";
    output.replaceChildren(node("code", info.message), node("p", "Incremento sugerido: " + info.bump),
        node("pre", changelog));
}

// Descarga un archivo de texto generado en memoria y libera su Object URL
function download(name, content) {
    if (!content) { output.textContent = "Completa la descripción antes de exportar."; return; }
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Crea botones de exportación para .gitignore, src/.gitignore y CHANGELOG.md
const controls = [
    ["Exportar .gitignore", () => download(".gitignore", rules.value)],
    ["Exportar reglas de src", () => download("src.gitignore", scoped.value)],
    ["Exportar CHANGELOG", () => download("CHANGELOG.md", changelog)]
];
for (const [title, action] of controls) {
    const button = node("button", title);
    button.type = "button";
    button.className = "btn";
    button.addEventListener("click", action);
    output.parentElement.append(button);
}

// Escucha cambios en vivo y ejecuta la inspección inicial
[rules, scoped].forEach(input => input.addEventListener("input", inspect));
[type, scope, description].forEach(input => input.addEventListener("input", commit));
inspect();
commit();
