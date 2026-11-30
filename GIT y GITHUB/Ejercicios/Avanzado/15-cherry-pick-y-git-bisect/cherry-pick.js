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
    // Estado inmutable vigente del repositorio simulado
    let state;

    // Ejecuta un comando en el simulador, actualiza estado y muestra el mensaje
    function execute(command) {
        // Calcula result a partir del estado disponible para reutilizar el resultado del ejercicio de aplicación selectiva.
        const result = git.execute(state, command);
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de aplicación selectiva.
        state = result.state;
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        status.textContent = result.message;
        // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
        return result.ok;
    }

    // Prepara el escenario inicial con c002 en 'correccion' y c003 en 'main'
    function reset() {
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de aplicación selectiva.
        state = git.initial();
        ['git init', 'git add .', 'git commit -m "base"', 'git switch -c correccion'].forEach(execute);
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de aplicación selectiva.
        state = git.edit(state, 'app.js', 'const version = 2;');
        ['git add app.js', 'git commit -m "fix: corrige versión"', 'git switch main'].forEach(execute);
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de aplicación selectiva.
        state = git.edit(state, 'app.js', 'const version = 1;\nconst permiso = true;');
        ['git add app.js', 'git commit -m "feat: conserva permiso"'].forEach(execute);
        // Sincroniza el valor del control con el escenario mostrado antes del siguiente intento.
        editor.value = state.disk['app.js'];
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        status.textContent = 'Estado inicial: main apunta a c003. El commit a recuperar es c002.';
    }

    // Dispara el cherry-pick de c002 sobre main generando el conflicto controlado
    document.getElementById('pick-conflict').onclick = () => {
        // Comprueba este requisito antes de seguir para conservar un estado válido del ejercicio de aplicación selectiva.
        if (git.head(state) !== 'c003' || state.merge) return;
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de aplicación selectiva.
        if (execute('git cherry-pick c002')) editor.value = state.disk['app.js'];
    };

    // Verifica que el estudiante conserve ambas declaraciones antes de continuar
    document.getElementById('pick-continue').onclick = () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de aplicación selectiva.
        if (state.merge?.kind !== 'cherry-pick') { status.textContent = 'Aplica c002 primero.'; return; }
        // Calcula lines a partir del estado disponible para reutilizar el resultado del ejercicio de aplicación selectiva.
        const lines = editor.value.trim().split(/\r?\n/).map(line => line.trim()).sort();
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de aplicación selectiva.
        if (lines.join('\n') !== 'const permiso = true;\nconst version = 2;') {
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            status.textContent = 'Conserva las dos declaraciones requeridas y retira los marcadores.';
            // Termina esta ruta porque la condición previa impide continuar.
            return;
        }
        // Actualiza el estado que leerán los siguientes pasos del ejercicio de aplicación selectiva.
        state = git.edit(state, 'app.js', editor.value);
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de aplicación selectiva.
        if (execute('git add app.js') && execute('git cherry-pick --continue')) {
            status.textContent += ' · Corrección recuperada. El nuevo commit tiene a c003 como único padre.';
        }
    };

    // Aborta el cherry-pick restaurando el archivo previo en el editor
    document.getElementById('pick-abort').onclick = () => {
        // Resuelve la decisión por separado porque el efecto depende del estado actual del ejercicio de aplicación selectiva.
        if (execute('git cherry-pick --abort')) editor.value = state.disk['app.js'];
    };

    // Reinicia el ejercicio al estado inicial reproducible
    document.getElementById('pick-restart').onclick = reset;
    reset();
})();
