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
        solution: "git restore --staged -- src/app.js o git reset HEAD -- src/app.js reponen la entrada desde HEAD y conservan el archivo en disco. Verifica que la ruta desapareció de git diff --cached --name-status.",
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
        solution: "git remote set-url origin https://github.com/equipo/app.git cambia la configuración de origin. Verifica con git remote -v; tus ramas y commits permanecen.",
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
        solution: "git switch -c rescate o git checkout -b rescate crean una referencia en el commit actual y dejan HEAD unido a ella. Comprueba git branch --show-current y que el SHA se conservó.",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git (?:switch -c|checkout -b) rescate(?: HEAD)?$/u.test(cmd)
      },
      {
        id: "inc-catfile",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "4. Inspeccionar el tree y commit padre de HEAD",
        prompt: "Imprime el contenido legible del objeto commit actual apuntado por HEAD.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa el comando de bajo nivel git cat-file con la bandera -p.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git cat-file -p HEAD o git cat-file commit HEAD muestran el objeto commit. Identifica tree y parent en sus cabeceras. git show HEAD por defecto incluye además un diff y responde a otra consulta.",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git cat-file (?:-p HEAD(?:\^\{commit\})?|commit HEAD)$/u.test(cmd)
      },
      {
        id: "inc-worktree",
        // Nombra el escenario que el estudiante reconoce en los controles.
        title: "5. Preparar un hotfix sin cambiar la rama actual",
        prompt: "Main ya está activa. Crea un worktree en ../hotfix-dir con una rama nueva hotfix/practica basada en main.",
        // Ofrece una orientación breve antes de mostrar la respuesta completa.
        hint: "Usa git worktree add -b para crear una rama nueva desde el commit de main.",
        // Conserva una respuesta de referencia que se muestra después del intento.
        solution: "git worktree add -b hotfix/practica ../hotfix-dir main crea un segundo directorio de trabajo. HEAD es un inicio equivalente aquí porque main está activa. Comprueba git worktree list sin cambiar de rama en el original.",
        // Compara las variantes admitidas sin ejecutar texto proporcionado por el estudiante.
        validate: (cmd) => /^git worktree add -b hotfix\/practica \.\.\/hotfix-dir(?: main| HEAD)?$/u.test(cmd)
      }
    ];

    // Contenedor de tarjetas de incidentes y línea superior de puntuación.
    const wrap = document.getElementById("incidentsWrap");
    // El progreso general se actualiza cuando cambia el conjunto de incidentes resueltos.
    const scoreLine = document.getElementById("scoreLine");
    // Conjunto de identificadores de incidentes ya resueltos en la sesión actual.
    const solved = new Set();

    /** Actualiza el contador visual de incidentes resueltos sobre el total disponible. */
    function updateScore() {
      // El tamaño del conjunto cuenta cada incidente una vez, aunque se compruebe varias veces.
      scoreLine.textContent = `Progreso: ${solved.size} / ${INCIDENTS.length} incidentes resueltos`;
    }

    // Genera dinámicamente la tarjeta interactiva y sus manejadores para cada incidente.
    INCIDENTS.forEach((inc) => {
      // Contenedor semántico `<article>` para cada escenario independiente.
      const box = document.createElement("article");
      // scenario delimita las reglas de tarjeta y cada estado de corrección.
      box.className = "scenario";
      // Genera el HTML con datos constantes del banco de incidentes, no con el comando introducido por el estudiante.
      box.innerHTML = `
        <h3>${inc.title}</h3>
        <p class="scenario-prompt">${inc.prompt}</p>
        <div class="row">
          <input type="text" placeholder="Escribe el comando Git..." aria-label="${inc.title}" />
          <button type="button" class="btn" data-check>Comprobar</button>
          <button type="button" class="btn btn-ghost" data-hint aria-controls="${inc.id}-pista" aria-expanded="false">💡 Pista</button>
          <button type="button" class="btn btn-ghost" data-sol aria-controls="${inc.id}-solucion" aria-expanded="false">👁️ Solución</button>
        </div>
        <p class="fb" data-fb role="status"></p>
        <div class="hint-box" id="${inc.id}-pista" hidden>${inc.hint}</div>
        <div class="hint-box solution-box" id="${inc.id}-solucion" hidden>${inc.solution}</div>
      `;

      // Referencias locales a los controles de la tarjeta recién creada.
      const input = box.querySelector("input");
      // La región viva anuncia el resultado de la prueba mientras el botón mantiene el foco.
      const fb = box.querySelector("[data-fb]");

      // Valida el comando ingresado contra la expresión regular del incidente.
      box.querySelector("[data-check]").addEventListener("click", () => {
        // Simplifica espacios y comillas de argumentos literales en esta ficha; no cambia su ortografía ni ejecuta instrucciones.
        const val = input.value.trim().replace(/([ \t])(['"])([\w./:%^{}-]+)\2(?=[ \t]|$)/gu, '$1$3').replace(/[ \t]+/gu, ' ');
        // Comprueba el alcance exacto de la acción y rechaza argumentos adicionales con los patrones anclados.
        if (inc.validate(val)) {
          solved.add(inc.id);
          // Añade una marca de logro sin eliminar la clase scenario de la tarjeta.
          box.classList.add("is-ok");
          // Confirma que la orden introducida satisface las condiciones del incidente simulado.
          fb.textContent = "✅ Correcto: el comando coincide con la solución del escenario simulado.";
          // Sustituye la variante visual anterior por la de respuesta correcta.
          fb.className = "fb answer-ok";
        } else {
          // Orienta al estudiante a revisar las opciones y la ruta sin revelar inmediatamente la solución.
          fb.textContent = "❌ Ese comando no resuelve este incidente exactamente. Revisa banderas y ruta.";
          // Conserva la clase base del mensaje y aplica el estilo de error al intento actual.
          fb.className = "fb answer-error";
        }
        updateScore();
      });

      // Cada botón apunta a la ayuda de esta tarjeta y comunica su estado de apertura.
      for (const button of box.querySelectorAll('[aria-controls]')) {
        const help = box.querySelector('#' + button.getAttribute('aria-controls'));
        button.addEventListener('click', () => {
          help.hidden = !help.hidden; // Invierte la visibilidad de la ayuda que identifica aria-controls.
          button.setAttribute('aria-expanded', String(!help.hidden));
        });
      }

      // Agrega la tarjeta completa al contenedor principal.
      wrap.appendChild(box);
    });
