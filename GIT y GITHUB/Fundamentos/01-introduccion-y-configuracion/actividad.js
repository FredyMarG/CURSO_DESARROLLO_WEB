/*
 * Módulo 01 — Introducción y configuración (Simulador interactivo de configuración Git)
 * Propósito: validar entradas del estudiante y generar comandos seguros de configuración Git para Bash o PowerShell,
 *   separando los comandos obligatorios de configuración de la generación opcional de llaves SSH.
 * Responsabilidades:
 *   1. Validar sin alterar silenciosamente el nombre ni el correo (rechazar vacíos, saltos de línea,
 *      comillas tipográficas y argumentos iniciados por guion '-', preservando Unicode válido).
 *   2. Diferenciar ejemplos pedagógicos iniciales de comandos personalizados válidos, y bloquear la
 *      generación de comandos ejecutables cuando exista algún dato inválido.
 *   3. Diferenciar seguridad en el navegador (textContent evita XSS en el DOM) de seguridad en terminal
 *      (validación estricta y escapado literal específico para Bash o PowerShell).
 * Dependencias: #gitName, #gitEmail, #gitBranch, #gitShell, #gitCfgOut, #gitSshOut y #gitCfgWarn en index.html.
 */
(function (alcanceGlobal) {
    // Lista blanca estricta de ramas iniciales aceptadas por el simulador.
    const RAMAS_PERMITIDAS = new Set(['main', 'master']);

    // Lista blanca estricta de intérpretes de terminal soportados.
    const TERMINALES_PERMITIDAS = new Set(['bash', 'powershell']);

    // Valores iniciales usados como ejemplo pedagógico precargado en el formulario.
    const EJEMPLO_POR_DEFECTO = {
        nombre: 'Ana García',
        correo: 'ana@ejemplo.com'
    };

    // Detecta caracteres de control ASCII (saltos de línea, retorno de carro, tabulaciones o carácter nulo).
    const PATRON_CONTROL = /[\r\n\t\0\x00-\x1F\x7F]/;

    // Detecta comillas tipográficas Unicode que PowerShell interpreta como delimitadores de cadena.
    const PATRON_COMILLAS_TIPOGRAFICAS = /[\u2018-\u201F]/;

    // Valida formato básico de correo electrónico sin espacios, controles, comillas ni metacaracteres de shell.
    const PATRON_CORREO_VALIDO = /^[^\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]+@[^\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]+\.[^\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]{2,}$/;

    // Valida el nombre del estudiante sin modificarlo silenciosamente.
    function validarNombreUsuario(nombreBruto) {
        // Convierte a cadena respetando espacios internos y caracteres Unicode; solo recorta extremos para comprobar vacío.
        const textoOriginal = String(nombreBruto ?? '');
        // Calcula textoRecortado a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const textoRecortado = textoOriginal.trim();

        // Rechaza campos vacíos o compuestos únicamente por espacios.
        if (!textoRecortado) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El nombre no puede estar vacío.' };
        }
        // Rechaza saltos de línea, tabulaciones o caracteres de control que partirían un comando en varias líneas.
        if (PATRON_CONTROL.test(textoOriginal)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El nombre no debe incluir saltos de línea ni caracteres de control.' };
        }
        // Rechaza argumentos que comiencen con guion '-' para evitar que Git los interprete como opciones/banderas.
        if (textoRecortado.startsWith('-')) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El nombre no debe comenzar con un guion ("-") para evitar inyección de opciones.' };
        }
        // Rechaza comillas tipográficas (‘ ’ “ ”) porque PowerShell las trata como delimitadores de cadena.
        if (PATRON_COMILLAS_TIPOGRAFICAS.test(textoOriginal)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'Usa comillas rectas estándar en lugar de comillas tipográficas en el nombre.' };
        }

        // Devuelve el nombre recortado en sus extremos conservando íntegros Unicode, espacios internos y comillas rectas.
        return { valido: true, valor: textoRecortado, error: '' };
    }

    // Valida el correo electrónico sin alterar ni recortar silenciosamente caracteres no permitidos.
    function validarCorreoUsuario(correoBruto) {
        // Convierte a cadena y recorta espacios exteriores para detectar entradas vacías.
        const textoOriginal = String(correoBruto ?? '');
        // Calcula textoRecortado a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const textoRecortado = textoOriginal.trim();

        // Rechaza correos vacíos.
        if (!textoRecortado) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El correo no puede estar vacío.' };
        }
        // Rechaza saltos de línea o caracteres de control.
        if (PATRON_CONTROL.test(textoOriginal)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El correo no debe contener saltos de línea ni caracteres de control.' };
        }
        // Rechaza correos que empiecen por guion '-' para impedir confusión con banderas de ssh-keygen o git.
        if (textoRecortado.startsWith('-')) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'El correo no debe comenzar con un guion ("-").' };
        }
        // Rechaza espacios internos o formato inválido (incluidas comillas rectas/tipográficas o metacaracteres).
        if (!PATRON_CORREO_VALIDO.test(textoRecortado)) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return { valido: false, valor: '', error: 'Ingresa un correo válido (ejemplo: nombre@dominio.com) sin espacios ni comillas.' };
        }

        // Devuelve el correo validado exactamente como lo escribió el estudiante.
        return { valido: true, valor: textoRecortado, error: '' };
    }

    // Escapa un argumento para encerrarlo literalmente entre comillas simples en Bash / Git Bash.
    function escaparParaBash(textoLiteral) {
        // Dentro de '...' en Bash no hay expansión de $VAR ni `cmd`; cada comilla simple interna se sustituye por '\''.
        return `'${String(textoLiteral).replace(/'/g, `'\\''`)}'`;
    }

    // Escapa un argumento para encerrarlo literalmente entre comillas simples en Windows PowerShell.
    function escaparParaPowerShell(textoLiteral) {
        // Dentro de '...' en PowerShell no se expanden variables $var y una comilla simple literal se representa como ''.
        return `'${String(textoLiteral).replace(/'/g, "''")}'`;
    }

    // Construye los comandos de configuración y el bloque opcional separado de SSH solo si las entradas son válidas.
    function construirComandosGit(datosEntrada) {
        // Valida nombre y correo de forma estricta sin modificar caracteres silenciosamente.
        const estadoNombre = validarNombreUsuario(datosEntrada.nombre);
        // Calcula estadoCorreo a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const estadoCorreo = validarCorreoUsuario(datosEntrada.correo);

        // Valida la rama contra la lista blanca; si recibe un valor no permitido, registra error explícito.
        const ramaSolicitada = String(datosEntrada.rama ?? 'main');
        // Calcula ramaValida a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const ramaValida = RAMAS_PERMITIDAS.has(ramaSolicitada);

        // Valida el intérprete de terminal contra la lista blanca.
        const terminalSolicitada = String(datosEntrada.terminal ?? 'bash');
        // Calcula terminalSeguro a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const terminalSeguro = TERMINALES_PERMITIDAS.has(terminalSolicitada) ? terminalSolicitada : 'bash';

        // Reúne todos los errores de validación encontrados.
        const errores = [];
        // Resuelve la decisión por separado porque el efecto depende del estado actual del módulo de aprendizaje.
        if (!estadoNombre.valido) {
            errores.push(estadoNombre.error);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del módulo de aprendizaje.
        if (!estadoCorreo.valido) {
            errores.push(estadoCorreo.error);
        }
        // Resuelve la decisión por separado porque el efecto depende del estado actual del módulo de aprendizaje.
        if (!ramaValida) {
            errores.push('Selecciona una rama inicial válida (main o master).');
        }

        // Si existe cualquier error, NO genera comandos ejecutables y devuelve un aviso claro.
        if (errores.length > 0) {
            // Entrega al llamador el resultado de esta rama para que pueda actualizar el recorrido.
            return {
                valido: false,
                esEjemplo: false,
                textoComandos: '# No se generaron comandos porque hay datos inválidos.\n# Corrige los campos señalados arriba antes de copiar o ejecutar en tu terminal.',
                textoSshOpcional: '# Bloque SSH desactivado hasta que el correo sea válido.',
                errores,
                terminal: terminalSeguro
            };
        }

        // Determina si los valores coinciden exactamente con el ejemplo pedagógico inicial.
        const esEjemplo =
            estadoNombre.valor === EJEMPLO_POR_DEFECTO.nombre &&
            estadoCorreo.valor === EJEMPLO_POR_DEFECTO.correo;

        // Selecciona la función de escapado literal acorde al intérprete de terminal activo.
        const citar = terminalSeguro === 'powershell' ? escaparParaPowerShell : escaparParaBash;

        // Etiqueta explícita para distinguir el ejemplo pedagógico de comandos personalizados válidos.
        const encabezado = esEjemplo
            ? '# [Ejemplo pedagógico inicial — sustituye con tus datos reales]'
            : '# [Comandos personalizados válidos — listos para tu terminal]';

        // Construye cada comando obligatorio de configuración con argumentos escapados literalmente.
        const cmdNombre = `git config --global user.name ${citar(estadoNombre.valor)}`;
        // Calcula cmdCorreo a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const cmdCorreo = `git config --global user.email ${citar(estadoCorreo.valor)}`;
        // Calcula cmdRama a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const cmdRama = `git config --global init.defaultBranch ${ramaSolicitada}`;
        // Establece el valor inicial de cmdVerificar antes de procesar las decisiones del módulo de aprendizaje.
        const cmdVerificar = 'git config --show-scope --show-origin --list';

        // Construye por separado el bloque opcional de llave SSH con advertencia previa obligatoria.
        const comandoListarSsh = terminalSeguro === 'powershell' ? 'Get-ChildItem "$HOME\\.ssh"' : 'ls -la ~/.ssh';
        // Calcula textoSshOpcional a partir del estado disponible para reutilizar el resultado del módulo de aprendizaje.
        const textoSshOpcional = [
            '# [Opcional — solo si decides usar SSH en Módulo 03]',
            `# 1. Comprueba antes si ya tienes llaves: ${comandoListarSsh}`,
            `# 2. Si no existen, genera una nueva: ssh-keygen -t ed25519 -C ${citar(estadoCorreo.valor)}`
        ].join('\n');

        // Devuelve ambos bloques por separado para evitar ejecuciones accidentales de ssh-keygen.
        return {
            valido: true,
            esEjemplo,
            textoComandos: [encabezado, cmdNombre, cmdCorreo, cmdRama, cmdVerificar].join('\n'),
            textoSshOpcional,
            errores: [],
            nombre: estadoNombre.valor,
            correo: estadoCorreo.valor,
            rama: ramaSolicitada,
            terminal: terminalSeguro
        };
    }

    // Exporta las funciones puras cuando el módulo se carga desde Node.js para pruebas unitarias.
    if (typeof module !== 'undefined' && module.exports) {
        // Actualiza el estado que leerán los siguientes pasos del módulo de aprendizaje.
        module.exports = {
            construirComandosGit,
            validarNombreUsuario,
            validarCorreoUsuario,
            escaparParaBash,
            escaparParaPowerShell
        };
    }

    // Detiene la inicialización de interfaz si el código se ejecuta fuera del navegador (sin DOM).
    if (typeof document === 'undefined') {
        // Termina esta ruta porque la condición previa impide continuar.
        return;
    }

    // Referencias a los controles del formulario y bloques de salida en index.html.
    const inputNombre = document.getElementById('gitName');
    // Conecta inputCorreo con el control gitEmail para leer o actualizar la vista.
    const inputCorreo = document.getElementById('gitEmail');
    // Conecta selectRama con el control gitBranch para leer o actualizar la vista.
    const selectRama = document.getElementById('gitBranch');
    // Conecta selectTerminal con el control gitShell para leer o actualizar la vista.
    const selectTerminal = document.getElementById('gitShell');
    // Conecta salidaComandos con el control gitCfgOut para leer o actualizar la vista.
    const salidaComandos = document.getElementById('gitCfgOut');
    // Conecta salidaSshOpcional con el control gitSshOut para leer o actualizar la vista.
    const salidaSshOpcional = document.getElementById('gitSshOut');
    // Conecta alertaValidacion con el control gitCfgWarn para leer o actualizar la vista.
    const alertaValidacion = document.getElementById('gitCfgWarn');

    // Corta de forma segura si falta algún elemento obligatorio del simulador en el HTML.
    if (!inputNombre || !inputCorreo || !selectRama || !salidaComandos) {
        // Termina esta ruta porque la condición previa impide continuar.
        return;
    }

    // Actualiza la vista cada vez que cambia cualquiera de los campos del formulario.
    function actualizarVistaComandos() {
        // Evalúa las entradas actuales y construye (o bloquea) los comandos según su validez.
        const resultado = construirComandosGit({
            nombre: inputNombre.value,
            correo: inputCorreo.value,
            rama: selectRama.value,
            terminal: selectTerminal ? selectTerminal.value : 'bash'
        });

        // Seguridad del DOM (navegador): textContent evita interpretar HTML/scripts (previene XSS).
        // Seguridad de terminal (shell): validarNombreUsuario/validarCorreoUsuario + escaparParaBash/PowerShell
        // protegen la línea de comando al copiar y pegar en PowerShell o Bash.
        salidaComandos.textContent = resultado.textoComandos;

        // Actualiza por separado el bloque opcional de SSH si existe en el DOM.
        if (salidaSshOpcional) {
            // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
            salidaSshOpcional.textContent = resultado.textoSshOpcional;
        }

        // Muestra errores de validación o el estado del bloque generado en #gitCfgWarn.
        if (alertaValidacion) {
            // Resuelve la decisión por separado porque el efecto depende del estado actual del módulo de aprendizaje.
            if (!resultado.valido) {
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                alertaValidacion.textContent = resultado.errores.join(' ');
            } else if (resultado.esEjemplo) {
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                alertaValidacion.textContent = 'Mostrando ejemplo pedagógico inicial. Escribe tu nombre y correo reales para generar tus comandos personalizados.';
            } else {
                // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
                alertaValidacion.textContent = 'Entradas válidas: comandos personalizados generados con escapado literal.';
            }
        }
    }

    // Registra el evento 'input' en cada control existente para actualizar la salida en tiempo real.
    [inputNombre, inputCorreo, selectRama, selectTerminal]
        .filter(Boolean)
        .forEach((controlFormulario) => controlFormulario.addEventListener('input', actualizarVistaComandos));

    // Renderiza el estado inicial al cargar la diapositiva.
    actualizarVistaComandos();

    // Expone la función pura en ámbito global únicamente para depuración controlada.
    if (alcanceGlobal) {
        // Actualiza el estado que leerán los siguientes pasos del módulo de aprendizaje.
        alcanceGlobal.gitModulo01Simulador = { construirComandosGit };
    }
})(typeof window !== 'undefined' ? window : globalThis);
