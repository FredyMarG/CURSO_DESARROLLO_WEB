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
        const result = git.execute(state, command);
        state = result.state;
        status.textContent = result.message;
        return result.ok;
    }

    // Prepara el escenario inicial con c002 en 'correccion' y c003 en 'main'
    function reset() {
        state = git.initial();
        ['git init', 'git add .', 'git commit -m "base"', 'git switch -c correccion'].forEach(execute);
        state = git.edit(state, 'app.js', 'const version = 2;');
        ['git add app.js', 'git commit -m "fix: corrige versión"', 'git switch main'].forEach(execute);
        state = git.edit(state, 'app.js', 'const version = 1;\nconst permiso = true;');
        ['git add app.js', 'git commit -m "feat: conserva permiso"'].forEach(execute);
        editor.value = state.disk['app.js'];
        status.textContent = 'Estado inicial: main apunta a c003. El commit a recuperar es c002.';
    }

    // Dispara el cherry-pick de c002 sobre main generando el conflicto controlado
    document.getElementById('pick-conflict').onclick = () => {
        if (git.head(state) !== 'c003' || state.merge) return;
        if (execute('git cherry-pick c002')) editor.value = state.disk['app.js'];
    };

    // Verifica que el estudiante conserve ambas declaraciones antes de continuar
    document.getElementById('pick-continue').onclick = () => {
        if (state.merge?.kind !== 'cherry-pick') { status.textContent = 'Aplica c002 primero.'; return; }
        const lines = editor.value.trim().split(/\r?\n/).map(line => line.trim()).sort();
        if (lines.join('\n') !== 'const permiso = true;\nconst version = 2;') {
            status.textContent = 'Conserva las dos declaraciones requeridas y retira los marcadores.';
            return;
        }
        state = git.edit(state, 'app.js', editor.value);
        if (execute('git add app.js') && execute('git cherry-pick --continue')) {
            status.textContent += ' · Corrección recuperada. El nuevo commit tiene a c003 como único padre.';
        }
    };

    // Aborta el cherry-pick restaurando el archivo previo en el editor
    document.getElementById('pick-abort').onclick = () => {
        if (execute('git cherry-pick --abort')) editor.value = state.disk['app.js'];
    };

    // Reinicia el ejercicio al estado inicial reproducible
    document.getElementById('pick-restart').onclick = reset;
    reset();
})();
