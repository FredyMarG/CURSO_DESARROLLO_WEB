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
    // trim elimina espacios exteriores; toLowerCase normaliza mayúsculas; las expresiones regulares sustituyen caracteres no admitidos y recortan guiones extremos. || aporta un nombre si queda vacío.
    const name = projName.value.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "mi-proyecto";
    // Separa las exclusiones propias de cada entorno: dependencias y compilación en Node, metadatos y ajustes locales en web.
    const stackIgnore = projStack.value === "node"
        ? "node_modules/\ndist/"
        : ".DS_Store\n.vscode/";
    // Ambos entornos pueden tener configuración privada y registros locales. Cada salto de línea separa un patrón.
    const ignore = `.env\n.env.local\n*.log\n${stackIgnore}`;
    // Escribe el kit como texto plano literal con textContent para evitar interpretación HTML.
    kitOut.textContent =
`=== .gitignore ===
${ignore}

=== README.md ===
# ${name}

Proyecto desarrollado en CURSO_DESARROLLO_WEB.

## Comandos Git iniciales
git init
git add -- .gitignore README.md
git diff --cached
git commit -m "chore: estructura inicial de ${name}"
git branch -M main
git remote add origin https://github.com/tu-usuario/${name}.git
git push -u origin main`;
}

// forEach registra la misma función en ambos controles; input actualiza la vista sin enviar formularios ni crear repositorios.
[projName, projStack].forEach(el => el.addEventListener("input", updateKit));
// Conserva un solo temporizador para que una copia anterior no borre el aviso de la siguiente.
let copyTimer;
// Un contador creciente permite distinguir promesas concurrentes: terminar después no significa haber comenzado después.
let copyAttempt = 0;
// Espera el resultado real del portapapeles antes de anunciar éxito.
document.getElementById("copyKit").onclick = async () => {
    // Localiza la región que recibe el resultado sin desplazar el foco del botón.
    const message = document.getElementById("copyMsg");
    // Cada clic invalida los avisos pendientes de las solicitudes anteriores.
    const attempt = ++copyAttempt;
    // Retira la confirmación anterior mientras el nuevo intento está pendiente.
    message.textContent = "Copiando kit…";
    // Cancela el borrado pendiente de un intento previo.
    clearTimeout(copyTimer);
    try {
        // Sin Clipboard API, pasa explícitamente al procedimiento de selección manual.
        if (!navigator.clipboard?.writeText) throw new Error("Portapapeles no disponible");
        // La promesa solo se resuelve cuando el navegador confirma la escritura.
        await navigator.clipboard.writeText(kitOut.textContent);
        // Una promesa anterior puede resolverse después de una copia más reciente.
        if (attempt !== copyAttempt) return;
        // Anuncia éxito únicamente después de esa confirmación.
        message.textContent = "Kit copiado al portapapeles.";
    } catch {
        // Un rechazo antiguo no debe reemplazar el mensaje ni la selección del intento vigente.
        if (attempt !== copyAttempt) return;
        // Selecciona exclusivamente el kit, sin copiar encabezados o botones.
        const range = document.createRange();
        // Limita el rango a los hijos del contenedor del kit, no a toda la página.
        range.selectNodeContents(kitOut);
        // Recupera la selección visible del documento para ofrecer una alternativa a Clipboard API.
        const selection = window.getSelection();
        // Si no existe selección disponible, indica el procedimiento manual.
        if (selection) {
            // Elimina selecciones anteriores para que Ctrl+C no incluya otro fragmento.
            selection.removeAllRanges();
            // Aplica el rango preparado; seleccionar no equivale a escribir en el portapapeles.
            selection.addRange(range);
            // Comunica el paso manual que aún debe realizar el estudiante.
            message.textContent = "Kit seleccionado. Usa Ctrl+C para copiarlo.";
        } else {
            // Si no hay objeto Selection, evita afirmar que se seleccionó o copió el texto.
            message.textContent = "No se pudo copiar. Selecciona el kit y cópialo manualmente.";
        }
    }
    // Mantiene visible el resultado el tiempo suficiente para leer la instrucción.
    copyTimer = setTimeout(() => {
        // Solo el temporizador del intento vigente puede borrar su aviso.
        if (attempt === copyAttempt) message.textContent = "";
    }, 5000);
};
// Ejecuta una primera generación al cargar el proyecto.
updateKit();
