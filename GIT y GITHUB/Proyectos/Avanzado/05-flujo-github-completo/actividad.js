/* Interfaz de 05-flujo-github-completo. Genera los archivos iniciales y conecta la simulación del proceso de entrega. */
        "use strict"; // Activa el modo estricto de JavaScript


        // Generador de Kit (.gitignore + README.md + plantilla PR)
        const projName = document.getElementById("projName");
        // Referencia o variable de estado local
        const projStack = document.getElementById("projStack");
        // Referencia o variable de estado local
        const kitOut = document.getElementById("kitOut");

        // Función auxiliar reutilizable
        function updateKit() {
            // Referencia o variable de estado local
            const name = projName.value.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "mi-proyecto";
            // Referencia o variable de estado local
            const ignore = projStack.value === "node"
                ? "node_modules/\n.env\n.env.local\ndist/\n*.log"
                : ".DS_Store\n*.log\n.vscode/";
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

        // Registra manejador de evento interactivo
        [projName, projStack].forEach(el => el.addEventListener("input", updateKit));
        // Registra manejador de evento interactivo
        document.getElementById("copyKit").onclick = () => {
            navigator.clipboard?.writeText(kitOut.textContent);
            document.getElementById("copyMsg").textContent = "✅ ¡Copiado al portapapeles!";
            setTimeout(() => (document.getElementById("copyMsg").textContent = ""), 1600);
        };
        updateKit();
