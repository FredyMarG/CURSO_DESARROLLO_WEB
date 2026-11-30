/*
 * Interfaz del Proyecto 06: 06-flujo-github-completo/actividad.js
 * Propósito: generar una vista previa segura de .gitignore, README.md y comandos iniciales de Git
 *   a partir del nombre y stack elegidos, permitiendo copiar el resultado al portapapeles.
 * Responsabilidades:
 *   1. Normalizar el nombre del proyecto en formato slug seguro (solo minúsculas, números, '-' y '_').
 *   2. Adaptar las reglas .gitignore sugeridas según el stack seleccionado (#projStack).
 *   3. Copiar el kit generado con Clipboard API y mostrar confirmación temporal en #copyMsg.
 * Dependencias: #projName, #projStack, #kitOut, #copyKit y #copyMsg en index.html.
 */
// Activa el modo estricto de JavaScript para prevenir asignaciones implícitas.
"use strict";

// Obtiene el campo con el nombre deseado del repositorio.
const projName = document.getElementById("projName");
// Obtiene el selector de stack tecnológico (Node.js o estándar web).
const projStack = document.getElementById("projStack");
// Obtiene el contenedor donde se imprime el kit generado en texto plano.
const kitOut = document.getElementById("kitOut");

// Recalcula el contenido de .gitignore, README.md y los comandos iniciales al cambiar cualquier campo.
function updateKit() {
    // Convierte el nombre en slug alfanumérico seguro eliminando caracteres inválidos y guiones extremos.
    const name = projName.value.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "mi-proyecto";
    // Selecciona reglas de exclusión acordes al stack elegido (Node incluye node_modules/ y dist/).
    const ignore = projStack.value === "node"
        ? "node_modules/\n.env\n.env.local\ndist/\n*.log"
        : ".DS_Store\n*.log\n.vscode/";
    // Escribe el kit como texto plano literal con textContent para evitar interpretación HTML.
    kitOut.textContent =
`=== .gitignore ===
${ignore}

=== README.md ===
# ${name}

Proyecto desarrollado en CURSO_DESARROLLO_WEB.

## Comandos Git iniciales
git init
git add .
git commit -m "chore: estructura inicial de ${name}"
git branch -M main
git remote add origin https://github.com/tu-usuario/${name}.git
git push -u origin main`;
}

// Actualiza la salida en tiempo real cada vez que cambia el nombre o el stack.
[projName, projStack].forEach(el => el.addEventListener("input", updateKit));
// Copia el texto del kit al portapapeles al pulsar #copyKit y muestra aviso temporal.
document.getElementById("copyKit").onclick = () => {
    // Usa encadenamiento opcional por si Clipboard API no está disponible en el contexto actual.
    navigator.clipboard?.writeText(kitOut.textContent);
    // Anuncia la copia en #copyMsg.
    document.getElementById("copyMsg").textContent = "✅ ¡Copiado al portapapeles!";
    // Limpia el aviso después de 1.6 segundos.
    setTimeout(() => (document.getElementById("copyMsg").textContent = ""), 1600);
};
// Ejecuta una primera generación al cargar el proyecto.
updateKit();
