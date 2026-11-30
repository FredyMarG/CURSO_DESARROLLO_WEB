/* Interfaz de 01-introduccion-y-configuracion. Genera comandos de configuración para que el estudiante compare las opciones antes de usar Git. */
(function () {
    // Referencias a los campos de nombre, correo, rama inicial y bloque de salida
    const n = document.getElementById('gitName');
    const e = document.getElementById('gitEmail');
    const b = document.getElementById('gitBranch');
    const out = document.getElementById('gitCfgOut');

    // Construye en vivo los comandos git config y ssh-keygen con respaldo por defecto
    const upd = () => {
        out.textContent = `git config --global user.name "${n.value || 'Tu Nombre'}"\ngit config --global user.email "${e.value || 'tu@correo.com'}"\ngit config --global init.defaultBranch ${b.value}\nssh-keygen -t ed25519 -C "${e.value || 'tu@correo.com'}"`;
    };

    // Actualiza la vista cada vez que el estudiante modifica algún campo
    [n, e, b].forEach(el => el.addEventListener('input', upd));
    upd();
})();
