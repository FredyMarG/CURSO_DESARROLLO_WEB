/*
 * Módulo 01 — Introducción y configuración (Simulador interactivo de configuración Git)
 * Propósito: generar en vivo comandos seguros de configuración inicial de Git para Bash o PowerShell.
 * Responsabilidades:
 *   1. Leer y validar las entradas del usuario (#gitName, #gitEmail, #gitBranch, #gitShell).
 *   2. Sanear caracteres de control o secuencias peligrosas antes de interpolar en comandos de terminal.
 *   3. Diferenciar la seguridad del DOM (textContent evita XSS en el navegador) de la seguridad de terminal
 *      (escapado específico para comillas de Bash o PowerShell al copiar y pegar el comando).
 * Dependencias: elementos #gitName, #gitEmail, #gitBranch, #gitShell (opcional), #gitCfgOut y #gitCfgWarn (opcional).
 */
(function (alcanceGlobal) {
    // Lista blanca de nombres de rama inicial permitidos para impedir inyección mediante el selector.
    const RAMAS_PERMITIDAS = new Set(['main', 'master']);

    // Lista blanca de intérpretes de terminal soportados por el generador de comandos.
    const TERMINALES_PERMITIDAS = new Set(['bash', 'powershell']);

    // Expresión regular básica para comprobar que el correo tiene formato usuario@dominio.extensión.
    const PATRON_CORREO = /^[^\s@"'`$;|&<>\\]+@[^\s@"'`$;|&<>\\]+\.[^\s@"'`$;|&<>\\]{2,}$/;

    // Elimina caracteres de control, saltos de línea y tabulaciones que romperían una línea de comando.
    function limpiarCaracteresControl(valorTexto) {
        // Convierte cualquier valor recibido a cadena y recorta espacios al inicio y al final.
        const textoSeguro = String(valorTexto ?? '').trim();
        // Sustituye saltos de línea, retornos de carro, nulos y caracteres de control ASCII por espacios simples.
        return textoSeguro.replace(/[\r\n\t\0\x00-\x1F\x7F]+/g, ' ').trim();
    }

    // Valida y sanea el nombre de usuario para que no contenga caracteres ejecutables en shell.
    function sanearNombreUsuario(nombreBruto) {
        // Limpia primero saltos de línea y caracteres de control no imprimibles.
        const sinControl = limpiarCaracteresControl(nombreBruto);
        // Elimina caracteres especiales de shell (` $ ; | & < > \) para evitar ejecución accidental al pegar.
        const nombreLimpio = sinControl.replace(/[`$;|&<>\\]/g, '').trim();
        // Indica si se eliminaron caracteres potencialmente inseguros respecto al texto original limpio.
        const huboSaneamiento = nombreLimpio !== sinControl;
        // Usa un marcador pedagógico si el campo quedó vacío tras limpiar.
        const valorFinal = nombreLimpio || 'Tu Nombre';
        // Devuelve el valor listo para usar junto con banderas de diagnóstico para mostrar aviso al estudiante.
        return { valor: valorFinal, vacio: !nombreLimpio, saneado: huboSaneamiento };
    }

    // Valida el formato del correo electrónico y descarta caracteres que puedan escapar de comillas.
    function sanearCorreoUsuario(correoBruto) {
        // Limpia saltos de línea y caracteres de control primero.
        const sinControl = limpiarCaracteresControl(correoBruto);
        // Quita espacios internos y caracteres peligrosos para shells o URLs.
        const correoLimpio = sinControl.replace(/[\s"'`$;|&<>\\]/g, '');
        // Comprueba si el resultado cumple la estructura esperada de un correo válido.
        const esValido = PATRON_CORREO.test(correoLimpio);
        // Si el correo está vacío o es inválido, conserva un texto seguro de respaldo para el ejemplo.
        const valorFinal = correoLimpio || 'tu@correo.com';
        // Devuelve el correo tratado junto con su estado de validación.
        return { valor: valorFinal, valido: esValido, vacio: !correoLimpio };
    }

    // Escapa una cadena para encerrarla de forma literal y segura en comillas simples de Bash/Git Bash.
    function escaparParaBash(textoLiteral) {
        // En Bash, dentro de '...' nada se expande ($VAR, `cmd`), salvo la propia comilla simple que se cierra y escapa.
        return `'${String(textoLiteral).replace(/'/g, `'\\''`)}'`;
    }

    // Escapa una cadena para encerrarla de forma literal y segura en comillas simples de PowerShell.
    function escaparParaPowerShell(textoLiteral) {
        // En PowerShell, '...' es literal (no expande $variables) y una comilla simple interna se duplica ('').
        return `'${String(textoLiteral).replace(/'/g, "''")}'`;
    }

    // Construye los comandos de configuración Git y verificación SSH según el terminal elegido.
    function construirComandosGit(datosEntrada) {
        // Sanea el nombre de usuario antes de interpolarlo en cualquier comando.
        const resultadoNombre = sanearNombreUsuario(datosEntrada.nombre);
        // Sanea y valida el correo electrónico del estudiante.
        const resultadoCorreo = sanearCorreoUsuario(datosEntrada.correo);
        // Valida la rama contra la lista blanca; si llega un valor inesperado, usa 'main'.
        const ramaSegura = RAMAS_PERMITIDAS.has(datosEntrada.rama) ? datosEntrada.rama : 'main';
        // Valida el terminal contra la lista blanca; por defecto usa 'bash' (Git Bash).
        const terminalSeguro = TERMINALES_PERMITIDAS.has(datosEntrada.terminal) ? datosEntrada.terminal : 'bash';
        // Elige la función de escapado literal adecuada al intérprete seleccionado.
        const citar = terminalSeguro === 'powershell' ? escaparParaPowerShell : escaparParaBash;

        // Construye el comando para definir el nombre de autor global con argumento citado literalmente.
        const cmdNombre = `git config --global user.name ${citar(resultadoNombre.valor)}`;
        // Construye el comando para definir el correo de autor global con argumento citado literalmente.
        const cmdCorreo = `git config --global user.email ${citar(resultadoCorreo.valor)}`;
        // Construye el comando para establecer la rama inicial por defecto (solo valores de lista blanca).
        const cmdRama = `git config --global init.defaultBranch ${ramaSegura}`;
        // Construye el comando de comprobación de origen y alcance para auditar la configuración resultante.
        const cmdVerificar = 'git config --show-scope --show-origin --list';
        // Construye el comando opcional de generación SSH recordando revisar antes si ya existe una llave.
        const cmdSsh = `ssh-keygen -t ed25519 -C ${citar(resultadoCorreo.valor)}`;

        // Reúne advertencias pedagógicas no bloqueantes si hubo campos vacíos, saneados o correo inválido.
        const advertencias = [];
        // Avisa si el nombre estaba vacío y se usó el marcador por defecto.
        if (resultadoNombre.vacio) {
            advertencias.push('Escribe tu nombre completo para personalizar user.name.');
        }
        // Avisa si se retiraron caracteres especiales de shell para mantener el comando seguro.
        if (resultadoNombre.saneado) {
            advertencias.push('Se retiraron caracteres especiales de shell (` $ ; | & < > \\) del nombre por seguridad.');
        }
        // Avisa si el correo está vacío o no tiene formato válido de email.
        if (resultadoCorreo.vacio || !resultadoCorreo.valido) {
            advertencias.push('Usa un correo válido (por ejemplo, el mismo correo verificado en tu cuenta de GitHub).');
        }

        // Devuelve el bloque completo de comandos en texto plano y la lista de advertencias.
        return {
            textoComandos: [cmdNombre, cmdCorreo, cmdRama, cmdVerificar, `# Opcional (revisa antes si ya tienes llaves en ~/.ssh):\n${cmdSsh}`].join('\n'),
            advertencias,
            nombre: resultadoNombre.valor,
            correo: resultadoCorreo.valor,
            rama: ramaSegura,
            terminal: terminalSeguro
        };
    }

    // Expone construirComandosGit si el archivo se importa desde pruebas Node.js (CommonJS).
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            construirComandosGit,
            sanearNombreUsuario,
            sanearCorreoUsuario,
            escaparParaBash,
            escaparParaPowerShell
        };
    }

    // Si no existe objeto document (por ejemplo al ejecutar pruebas unitarias en Node), termina aquí sin tocar el DOM.
    if (typeof document === 'undefined') {
        return;
    }

    // Obtiene el campo de entrada del nombre completo del estudiante.
    const inputNombre = document.getElementById('gitName');
    // Obtiene el campo de entrada del correo electrónico.
    const inputCorreo = document.getElementById('gitEmail');
    // Obtiene el selector de rama inicial (main o master).
    const selectRama = document.getElementById('gitBranch');
    // Obtiene el selector de terminal (bash o powershell), si está presente en la página.
    const selectTerminal = document.getElementById('gitShell');
    // Obtiene el elemento <pre> donde se muestran los comandos generados.
    const salidaComandos = document.getElementById('gitCfgOut');
    // Obtiene el párrafo donde se muestran avisos de validación al estudiante.
    const alertaValidacion = document.getElementById('gitCfgWarn');

    // Aborta la inicialización DOM si falta alguno de los elementos obligatorios del simulador.
    if (!inputNombre || !inputCorreo || !selectRama || !salidaComandos) {
        return;
    }

    // Recalcula los comandos seguros y actualiza el DOM sin interpretar HTML.
    function actualizarVistaComandos() {
        // Calcula los comandos escapados para el terminal seleccionado y recoge posibles advertencias.
        const resultado = construirComandosGit({
            nombre: inputNombre.value,
            correo: inputCorreo.value,
            rama: selectRama.value,
            terminal: selectTerminal ? selectTerminal.value : 'bash'
        });

        // Seguridad del DOM: textContent inserta texto plano literal y previene ejecución de HTML/XSS en el navegador.
        // Seguridad de terminal: construirComandosGit escapa comillas y sanea operadores antes de que el usuario copie el texto.
        salidaComandos.textContent = resultado.textoComandos;

        // Si existe el contenedor de advertencias, muestra los avisos concatenados o lo deja limpio.
        if (alertaValidacion) {
            alertaValidacion.textContent = resultado.advertencias.join(' ');
        }
    }

    // Registra el evento 'input' en los controles existentes para refrescar la vista en tiempo real.
    [inputNombre, inputCorreo, selectRama, selectTerminal]
        .filter(Boolean)
        .forEach((controlFormulario) => controlFormulario.addEventListener('input', actualizarVistaComandos));

    // Ejecuta una primera renderización al cargar la página para mostrar el ejemplo inicial.
    actualizarVistaComandos();

    // Conserva referencia opcional en el ámbito global solo si hace falta depurar en consola.
    if (alcanceGlobal) {
        alcanceGlobal.gitModulo01Simulador = { construirComandosGit };
    }
})(typeof window !== 'undefined' ? window : globalThis);
