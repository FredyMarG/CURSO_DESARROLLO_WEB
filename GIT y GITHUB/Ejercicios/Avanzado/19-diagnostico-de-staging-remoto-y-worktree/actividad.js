/**
 * Propósito: Evaluador interactivo de diagnóstico de Staging, Remotos, Detached HEAD, `cat-file` y `worktree`.
 * Responsabilidades: Presentar 5 incidentes simulados de diagnóstico Git, validar los comandos escritos mediante
 * expresiones regulares tolerantes a variantes equivalentes, mostrar pistas/soluciones y llevar el marcador.
 * Dependencias: DOM `#incidentsWrap` y `#scoreLine`.
 */
    "use strict";
    // Incidentes de diagnóstico con múltiples respuestas válidas por comportamiento
    const INCIDENTS = [
      {
        id: "inc-deleted",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "1. Archivo marcado como 'D' en git diff --cached --name-status pero existe en disco",
        prompt: "Deseas cancelar únicamente la eliminación preparada de src/app.js sin usar reset --hard ni perder otras ediciones.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa git restore sobre el índice (--staged) indicando la ruta exacta.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git restore --staged -- src/app.js (o git reset HEAD -- src/app.js)",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git\s+restore\s+--staged\s+(--\s+)?src\/app\.js$/u.test(cmd) || /^git\s+reset\s+(HEAD\s+)?(--\s+)?src\/app\.js$/u.test(cmd)
      },
      {
        id: "inc-origin",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "2. URL incorrecta en el remoto origin",
        prompt: "El remoto 'origin' apunta a una URL equivocada. Actualízala a https://github.com/equipo/app.git sin borrar ramas.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "El subcomando de git remote para cambiar la URL existente es set-url.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git remote set-url origin https://github.com/equipo/app.git",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git\s+remote\s+set-url\s+origin\s+https:\/\/github\.com\/equipo\/app\.git$/u.test(cmd)
      },
      {
        id: "inc-detached",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "3. Trabajas en Detached HEAD y necesitas guardar tus nuevos commits en una rama",
        prompt: "Crea una rama llamada 'rescate' desde el commit actual en Detached HEAD y cámbiate a ella.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa git switch -c o git checkout -b.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git switch -c rescate (o git checkout -b rescate)",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git\s+(switch\s+-c|checkout\s+-b)\s+rescate$/u.test(cmd)
      },
      {
        id: "inc-catfile",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "4. Inspeccionar el tree y commit padre de HEAD",
        prompt: "Imprime el contenido legible del objeto commit actual apuntado por HEAD.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa el comando de bajo nivel git cat-file con la bandera -p.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git cat-file -p HEAD",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git\s+cat-file\s+-p\s+HEAD$/u.test(cmd)
      },
      {
        id: "inc-worktree",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "5. Preparar un hotfix sin cambiar la rama actual",
        prompt: "Main ya está activa. Crea un worktree en ../hotfix-dir con una rama nueva hotfix/practica basada en main.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa git worktree add -b para crear una rama nueva desde el commit de main.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git worktree add -b hotfix/practica ../hotfix-dir main",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git\s+worktree\s+add\s+-b\s+hotfix\/practica\s+\.\.\/hotfix-dir\s+main$/u.test(cmd)
      }
    ];

    // Contenedor de tarjetas de incidentes y línea superior de puntuación.
    const wrap = document.getElementById("incidentsWrap");
    // Conecta scoreLine con el control scoreLine para leer o actualizar la vista.
    const scoreLine = document.getElementById("scoreLine");
    // Conjunto de identificadores de incidentes ya resueltos en la sesión actual.
    const solved = new Set();

    /** Actualiza el contador visual de incidentes resueltos sobre el total disponible. */
    function updateScore() {
      // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
      scoreLine.textContent = `Progreso: ${solved.size} / ${INCIDENTS.length} incidentes resueltos`;
    }

    // Genera dinámicamente la tarjeta interactiva y sus manejadores para cada incidente.
    INCIDENTS.forEach((inc) => {
      // Contenedor semántico `<article>` para cada escenario independiente.
      const box = document.createElement("article");
      // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
      box.className = "scenario";
      // Inserta título, enunciado, campo de comando, botones de acción y cajas colapsables de ayuda.
      box.innerHTML = `
        <h3>${inc.title}</h3>
        <p class="scenario-prompt">${inc.prompt}</p>
        <div class="row">
          <input type="text" placeholder="Escribe el comando Git..." aria-label="${inc.title}" />
          <button type="button" class="btn" data-check>Comprobar</button>
          <button type="button" class="btn btn-ghost" data-hint>💡 Pista</button>
          <button type="button" class="btn btn-ghost" data-sol>👁️ Solución</button>
        </div>
        <p class="fb" data-fb role="status"></p>
        <div class="hint-box" data-hint-box hidden>${inc.hint}</div>
        <div class="hint-box solution-box" data-sol-box hidden>${inc.solution}</div>
      `;

      // Referencias locales a los controles de la tarjeta recién creada.
      const input = box.querySelector("input");
      // Conecta fb con el control [data-fb] para leer o actualizar la vista.
      const fb = box.querySelector("[data-fb]");
      // Conecta hintBox con el control [data-hint-box] para leer o actualizar la vista.
      const hintBox = box.querySelector("[data-hint-box]");
      // Conecta solBox con el control [data-sol-box] para leer o actualizar la vista.
      const solBox = box.querySelector("[data-sol-box]");

      // Valida el comando ingresado contra la expresión regular del incidente.
      box.querySelector("[data-check]").addEventListener("click", () => {
        // Calcula val a partir del estado disponible para reutilizar el resultado del ejercicio simulado.
        const val = input.value.trim();
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio simulado.
        if (inc.validate(val)) {
          solved.add(inc.id);
          // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
          box.classList.add("is-ok");
          // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
          fb.textContent = "✅ Correcto: el comando coincide con la solución del escenario simulado.";
          // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
          fb.className = "fb answer-ok";
        } else {
          // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
          fb.textContent = "❌ Ese comando no resuelve este incidente exactamente. Revisa banderas y ruta.";
          // Aplica la clase asociada al estado actual para que la vista refleje la decisión.
          fb.className = "fb answer-error";
        }
        updateScore();
      });

      // Alterna la visibilidad de la pista sin afectar el resto de tarjetas.
      box.querySelector("[data-hint]").addEventListener("click", () => {
        // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
        hintBox.hidden = !hintBox.hidden;
      });
      // Alterna la visibilidad de la solución explicada.
      box.querySelector("[data-sol]").addEventListener("click", () => {
        // Actualiza el estado que leerán los siguientes pasos del ejercicio simulado.
        solBox.hidden = !solBox.hidden;
      });

      // Agrega la tarjeta completa al contenedor principal.
      wrap.appendChild(box);
    });
