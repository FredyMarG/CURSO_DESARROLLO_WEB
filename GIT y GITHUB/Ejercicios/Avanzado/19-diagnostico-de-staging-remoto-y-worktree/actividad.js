/**
 * Propósito: Evaluador interactivo de diagnóstico de Staging, Remotos, Detached HEAD, `cat-file` y `worktree`.
 * Responsabilidades: Presentar 5 incidentes reales de diagnóstico Git, validar los comandos escritos mediante
 * expresiones regulares tolerantes a variantes equivalentes, mostrar pistas/soluciones y llevar el marcador.
 * Dependencias: DOM `#incidentsWrap` y `#scoreLine`.
 */
    "use strict";
    // Incidentes de diagnóstico con múltiples respuestas válidas por comportamiento
    const INCIDENTS = [
      {
        id: "inc-deleted",
        title: "1. Archivo marcado como 'D' en git diff --cached --name-status pero existe en disco",
        prompt: "Deseas cancelar únicamente la eliminación preparada de src/app.js sin usar reset --hard ni perder otras ediciones.",
        hint: "Usa git restore sobre el índice (--staged) indicando la ruta exacta.",
        solution: "git restore --staged -- src/app.js (o git reset HEAD -- src/app.js)",
        validate: (cmd) => /^git\s+restore\s+--staged\s+(--\s+)?src\/app\.js$/i.test(cmd) || /^git\s+reset\s+(HEAD\s+)?(--\s+)?src\/app\.js$/i.test(cmd)
      },
      {
        id: "inc-origin",
        title: "2. URL incorrecta en el remoto origin",
        prompt: "El remoto 'origin' apunta a una URL equivocada. Actualízala a https://github.com/equipo/app.git sin borrar ramas.",
        hint: "El subcomando de git remote para cambiar la URL existente es set-url.",
        solution: "git remote set-url origin https://github.com/equipo/app.git",
        validate: (cmd) => /^git\s+remote\s+set-url\s+origin\s+https:\/\/github\.com\/equipo\/app\.git$/i.test(cmd)
      },
      {
        id: "inc-detached",
        title: "3. Trabajas en Detached HEAD y necesitas guardar tus nuevos commits en una rama",
        prompt: "Crea una rama llamada 'rescate' desde el commit actual en Detached HEAD y cámbiate a ella.",
        hint: "Usa git switch -c o git checkout -b.",
        solution: "git switch -c rescate (o git checkout -b rescate)",
        validate: (cmd) => /^git\s+(switch\s+-c|checkout\s+-b)\s+rescate$/i.test(cmd)
      },
      {
        id: "inc-catfile",
        title: "4. Inspeccionar el tree y commit padre de HEAD",
        prompt: "Imprime el contenido legible del objeto commit actual apuntado por HEAD.",
        hint: "Usa el comando de bajo nivel git cat-file con la bandera -p.",
        solution: "git cat-file -p HEAD",
        validate: (cmd) => /^git\s+cat-file\s+-p\s+HEAD$/i.test(cmd)
      },
      {
        id: "inc-worktree",
        title: "5. Preparar un hotfix sin cambiar la rama actual",
        prompt: "Main ya está activa. Crea un worktree en ../hotfix-dir con una rama nueva hotfix/practica basada en main.",
        hint: "Usa git worktree add -b para crear una rama nueva desde el commit de main.",
        solution: "git worktree add -b hotfix/practica ../hotfix-dir main",
        validate: (cmd) => /^git\s+worktree\s+add\s+-b\s+hotfix\/practica\s+\.\.\/hotfix-dir\s+main$/i.test(cmd)
      }
    ];

    // Contenedor de tarjetas de incidentes y línea superior de puntuación.
    const wrap = document.getElementById("incidentsWrap");
    const scoreLine = document.getElementById("scoreLine");
    // Conjunto de identificadores de incidentes ya resueltos en la sesión actual.
    const solved = new Set();

    /** Actualiza el contador visual de incidentes resueltos sobre el total disponible. */
    function updateScore() {
      scoreLine.textContent = `Progreso: ${solved.size} / ${INCIDENTS.length} incidentes resueltos`;
    }

    // Genera dinámicamente la tarjeta interactiva y sus manejadores para cada incidente.
    INCIDENTS.forEach((inc) => {
      // Contenedor semántico `<article>` para cada escenario independiente.
      const box = document.createElement("article");
      box.className = "scenario";
      // Inserta título, enunciado, campo de comando, botones de acción y cajas colapsables de ayuda.
      box.innerHTML = `
        <h3>${inc.title}</h3>
        <p style="font-size:.9rem;color:#cbd5e1;">${inc.prompt}</p>
        <div class="row">
          <input type="text" placeholder="Escribe el comando Git..." aria-label="${inc.title}" />
          <button type="button" class="btn" data-check>Comprobar</button>
          <button type="button" class="btn btn-ghost" data-hint>💡 Pista</button>
          <button type="button" class="btn btn-ghost" data-sol>👁️ Solución</button>
        </div>
        <p class="fb" data-fb role="status"></p>
        <div class="hint-box" data-hint-box hidden>${inc.hint}</div>
        <div class="hint-box" data-sol-box hidden style="border-left:3px solid var(--ok);color:#d1fae5;">${inc.solution}</div>
      `;

      // Referencias locales a los controles de la tarjeta recién creada.
      const input = box.querySelector("input");
      const fb = box.querySelector("[data-fb]");
      const hintBox = box.querySelector("[data-hint-box]");
      const solBox = box.querySelector("[data-sol-box]");

      // Valida el comando ingresado contra la expresión regular del incidente.
      box.querySelector("[data-check]").addEventListener("click", () => {
        const val = input.value.trim();
        if (inc.validate(val)) {
          solved.add(inc.id);
          box.classList.add("is-ok");
          fb.textContent = "✅ Correcto: estado del repositorio diagnosticado y resuelto sin pérdida.";
          fb.style.color = "#6ee7b7";
        } else {
          fb.textContent = "❌ Ese comando no resuelve este incidente exactamente. Revisa banderas y ruta.";
          fb.style.color = "#fda4af";
        }
        updateScore();
      });

      // Alterna la visibilidad de la pista sin afectar el resto de tarjetas.
      box.querySelector("[data-hint]").addEventListener("click", () => {
        hintBox.hidden = !hintBox.hidden;
      });
      // Alterna la visibilidad de la solución explicada.
      box.querySelector("[data-sol]").addEventListener("click", () => {
        solBox.hidden = !solBox.hidden;
      });

      // Agrega la tarjeta completa al contenedor principal.
      wrap.appendChild(box);
    });
