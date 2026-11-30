/*
 * Módulo 01 — Introducción y configuración (Simulador interactivo de configuración Git)
 * Propósito: generar en vivo los comandos de configuración inicial de Git y generación de llave SSH.
 * Responsabilidades: leer los campos del formulario (#gitName, #gitEmail, #gitBranch) y renderizar
 *   la salida formateada dentro de #gitCfgOut sin ejecutar comandos reales del sistema.
 * Dependencias: requiere los IDs #gitName, #gitEmail, #gitBranch y #gitCfgOut en index.html.
 */
(function () {
    // Obtiene el campo de texto donde el estudiante escribe su nombre completo.
    const n = document.getElementById('gitName');
    // Obtiene el campo de texto donde el estudiante escribe su correo asociado a GitHub.
    const e = document.getElementById('gitEmail');
    // Obtiene el selector desplegable con el nombre de la rama inicial (main o master).
    const b = document.getElementById('gitBranch');
    // Obtiene el elemento <pre> donde se muestran los comandos resultantes.
    const out = document.getElementById('gitCfgOut');

    // Corta la ejecución de forma segura si alguno de los elementos esperados no existe en el DOM.
    if (!n || !e || !b || !out) {
        return;
    }

    // Construye en vivo los comandos git config y ssh-keygen usando valores por defecto si un campo queda vacío.
    const upd = () => {
        // Usa el texto escrito en #gitName o el marcador 'Tu Nombre' como respaldo seguro.
        const nombre = n.value || 'Tu Nombre';
        // Usa el correo escrito en #gitEmail o el marcador 'tu@correo.com' como respaldo seguro.
        const correo = e.value || 'tu@correo.com';
        // Toma la rama seleccionada en #gitBranch ('main' por defecto en el HTML).
        const rama = b.value || 'main';

        // Escribe el bloque de texto plano con textContent para evitar interpretación HTML (previene XSS).
        out.textContent =
            `git config --global user.name "${nombre}"\n` +
            `git config --global user.email "${correo}"\n` +
            `git config --global init.defaultBranch ${rama}\n` +
            `ssh-keygen -t ed25519 -C "${correo}"`;
    };

    // Recorre el arreglo de controles y registra el evento 'input' para actualizar en cada pulsación o cambio.
    [n, e, b].forEach(el => el.addEventListener('input', upd));

    // Ejecuta una primera actualización al cargar la página para mostrar el ejemplo inicial sin esperar interacción.
    upd();
})();
