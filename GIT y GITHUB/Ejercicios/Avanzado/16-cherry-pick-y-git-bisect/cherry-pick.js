/**
 * Propósito: Práctica interactiva de `git cherry-pick` con resolución de conflictos sobre el simulador compartido.
 * Responsabilidades: Inicializar dos ramas divergentes (`main` y `correccion`), disparar `cherry-pick c002`,
 * validar la resolución manual en el editor y permitir continuar (`--continue`), abortar (`--abort`) o reiniciar.
 * Dependencias: `window.CursoGit` (`../../../Recursos/JS/git-simulator.js`) y DOM `#pick-*`.
 */
(() => {
    // Motor compartido de simulación Git
    const git = window.CursoGit;
    // Editor donde el estudiante resuelve el conflicto de cherry-pick
    const editor = document.getElementById('pick-editor');
    // Párrafo de estado que informa resultados y validaciones
    const status = document.getElementById('pick-progress');
    // Referencia al estado vigente; cada transición del motor proporciona el estado que usará la siguiente orden.
    let state;

    // Ejecuta un comando en el simulador, actualiza estado y muestra el mensaje
    function execute(command) {
        // Entrega la orden al repositorio simulado y conserva por separado el nuevo estado y su salida.
        const result = git.execute(state, command);
        // Conserva la copia devuelta por el motor para que el siguiente comando parta del resultado anterior.
        state = result.state;
        // Muestra el mensaje del motor sin interpretar su contenido como HTML.
        status.textContent = result.message;
        // Devuelve si el comando fue aceptado para decidir si actualizar el editor.
        return result.ok;
    }

    // Prepara el escenario inicial con c002 en 'correccion' y c003 en 'main'
    function reset() {
        // Descarta el escenario anterior y crea un repositorio simulado nuevo.
        state = git.initial();
        // Crea la base común y abre la rama de corrección; forEach ejecuta las órdenes en orden.
        ['git init', 'git add .', 'git commit -m "base"', 'git switch -c correccion'].forEach(execute);
        // Introduce la corrección de versión en la rama correccion antes de crear c002.
        state = git.edit(state, 'app.js', 'const version = 2;');
        // Confirma el parche en la rama de corrección y vuelve a main para construir la divergencia.
        ['git add app.js', 'git commit -m "fix: corrige versión"', 'git switch main'].forEach(execute);
        // Prepara el cambio independiente de main, conservando versión antigua y permiso nuevo.
        state = git.edit(state, 'app.js', 'const version = 1;\nconst permiso = true;');
        // Confirma el aporte independiente en main, que será el único padre de la resolución nueva.
        ['git add app.js', 'git commit -m "feat: conserva permiso"'].forEach(execute);
        // Carga la versión inicial de main en el textarea; su valor no altera el disco simulado hasta ejecutar una edición.
        editor.value = state.disk['app.js'];
        // Identifica la punta actual y el commit que el estudiante debe recuperar.
        status.textContent = 'Estado inicial: main apunta a c003. El commit a recuperar es c002.';
    }

    // Dispara el cherry-pick de c002 sobre main generando el conflicto controlado
    document.getElementById('pick-conflict').onclick = () => {
        // Evita aplicar dos veces el commit o iniciar otra operación mientras existe un conflicto.
        if (git.head(state) !== 'c003' || state.merge) return;
        // Intenta reaplicar c002 y refleja el contenido que dejó la operación en disco.
        if (execute('git cherry-pick c002')) editor.value = state.disk['app.js'];
    };

    // Verifica que el estudiante conserve ambas declaraciones antes de continuar
    document.getElementById('pick-continue').onclick = () => {
        // Solo permite continuar cuando el motor tiene un cherry-pick pendiente.
        if (state.merge?.kind !== 'cherry-pick') { status.textContent = 'Aplica c002 primero.'; return; }
        // Normaliza saltos de Windows y Unix, recorta las líneas y las ordena para comparar el contenido resuelto sin depender del orden.
        const lines = editor.value.trim().split(/\r?\n/).map(line => line.trim()).sort();
        // Exige conservar el permiso de main y la versión corregida, sin marcadores sobrantes.
        if (lines.join('\n') !== 'const permiso = true;\nconst version = 2;') {
            // Explica el criterio incumplido sin sustituir el contenido escrito por el estudiante.
            status.textContent = 'Conserva las dos declaraciones requeridas y retira los marcadores.';
            // Detiene la continuación para que el estudiante pueda reparar el archivo.
            return;
        }
        // Traslada al disco simulado la resolución escrita antes de preparar el archivo.
        state = git.edit(state, 'app.js', editor.value);
        // Prepara la resolución y solo continúa si el primer comando tuvo éxito.
        if (execute('git add app.js') && execute('git cherry-pick --continue')) {
            // Añade la explicación del nuevo padre al mensaje que devolvió el motor.
            status.textContent += ' · Corrección recuperada. El nuevo commit tiene a c003 como único padre.';
        }
    };

    // Aborta el cherry-pick restaurando el archivo previo en el editor
    document.getElementById('pick-abort').onclick = () => {
        // Si la cancelación funciona, recupera el contenido anterior al cherry-pick en el editor.
        if (execute('git cherry-pick --abort')) editor.value = state.disk['app.js'];
    };

    // Reinicia el ejercicio al estado inicial reproducible
    document.getElementById('pick-restart').onclick = reset;
    // Inicializa el escenario al cargar la página, antes de recibir la primera interacción.
    reset();
})();
