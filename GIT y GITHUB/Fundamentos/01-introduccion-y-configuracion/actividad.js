/*
 * Módulo 01 — Introducción y configuración (Simulador interactivo de configuración Git)
 * Propósito: validar entradas del estudiante y generar comandos seguros de configuración Git para Git Bash,
 *   separando los comandos obligatorios de configuración de la generación opcional de llaves SSH.
 * Responsabilidades:
 *   1. Validar sin alterar silenciosamente el nombre ni el correo (rechazar vacíos, saltos de línea,
 *      comillas tipográficas y argumentos iniciados por guion '-', preservando Unicode válido).
 *   2. Diferenciar ejemplos pedagógicos iniciales de comandos personalizados válidos, y bloquear la
 *      generación de comandos ejecutables cuando exista algún dato inválido.
 *   3. Diferenciar seguridad en el navegador (textContent evita XSS en el DOM) de seguridad en terminal
 *      (validación estricta y escapado literal específico para Git Bash).
 * Entradas: identidad, rama inicial y terminal Git Bash; salidas: texto de comandos y diagnósticos.
 * Flujo: validar, elegir el escapado, construir cadenas y actualizar el DOM en cada evento input.
 * Límites: no ejecuta Git, no verifica cuentas de correo ni cambia archivos de configuración.
 * Dependencias: #gitName, #gitEmail, #gitBranch, #gitCfgOut, #gitSshOut y #gitCfgWarn en index.html.
 */
(function (alcanceGlobal) {
    // Lista blanca estricta de ramas iniciales aceptadas por el simulador.
    const RAMAS_PERMITIDAS = new Set(['main', 'master']);

    // Lista blanca estricta de intérpretes de terminal soportados.
    const TERMINALES_PERMITIDAS = new Set(['bash']);

    // Valores iniciales usados como ejemplo pedagógico precargado en el formulario.
    const EJEMPLO_POR_DEFECTO = {
        nombre: 'Ana García',
        correo: 'ana@ejemplo.com'
    };

    // Detecta caracteres de control ASCII (saltos de línea, retorno de carro, tabulaciones o carácter nulo).
    const PATRON_CONTROL = /[\r\n\t\0\x00-\x1F\x7F]/;

    // Detecta comillas tipográficas Unicode para evitar confusiones al copiar comandos.
    const PATRON_COMILLAS_TIPOGRAFICAS = /[\u2018-\u201F]/;

    // Valida formato básico de correo electrónico sin espacios, controles, comillas ni metacaracteres de shell.
    const PATRON_CORREO_VALIDO = /^[^@\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]+@[^@\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]+\.[^@\s"'`$;|&<>\\/\u2018-\u201F\x00-\x1F\x7F]{2,}$/;

    // Valida el nombre del estudiante sin modificarlo silenciosamente.
    function validarNombreUsuario(nombreBruto) {
        // Convierte a cadena respetando espacios internos y caracteres Unicode; solo recorta extremos para comprobar vacío.
        const textoOriginal = String(nombreBruto ?? '');
        // Quita espacios accidentales en los extremos antes de comprobar y reutilizar el valor de identidad.
        const textoRecortado = textoOriginal.trim();

        // Rechaza campos vacíos o compuestos únicamente por espacios.
        if (!textoRecortado) {
            // Devuelve un error de campo obligatorio para que la vista pueda distinguir un nombre vacío de un formato inválido.
            return { valido: false, valor: '', error: 'El nombre no puede estar vacío.' };
        }
        // Rechaza saltos de línea, tabulaciones o caracteres de control que partirían un comando en varias líneas.
        if (PATRON_CONTROL.test(textoOriginal)) {
            // Rechaza controles que podrían partir una instrucción copiada en varias líneas.
            return { valido: false, valor: '', error: 'El nombre no debe incluir saltos de línea ni caracteres de control.' };
        }
        // Rechaza argumentos que comiencen con guion '-' para evitar que Git los interprete como opciones/banderas.
        if (textoRecortado.startsWith('-')) {
            // Devuelve el fallo de nombre para que el generador descarte una cadena que Git podría interpretar como opción.
            return { valido: false, valor: '', error: 'El nombre no debe comenzar con un guion ("-") para evitar inyección de opciones.' };
        }
        // Rechaza comillas tipográficas (‘ ’ “ ”) para mantener ejemplos con delimitadores rectos.
        if (PATRON_COMILLAS_TIPOGRAFICAS.test(textoOriginal)) {
            // Orienta hacia delimitadores que Git Bash interpreta de forma predecible.
            return { valido: false, valor: '', error: 'Usa comillas rectas estándar en lugar de comillas tipográficas en el nombre.' };
        }

        // Devuelve el nombre recortado en sus extremos conservando íntegros Unicode, espacios internos y comillas rectas.
        return { valido: true, valor: textoRecortado, error: '' };
    }

    // Valida el correo electrónico sin alterar ni recortar silenciosamente caracteres no permitidos.
    function validarCorreoUsuario(correoBruto) {
        // Convierte a cadena y recorta espacios exteriores para detectar entradas vacías.
        const textoOriginal = String(correoBruto ?? '');
        // Quita el relleno que suele quedar al pegar una identidad y conserva los caracteres del interior.
        const textoRecortado = textoOriginal.trim();

        // Rechaza correos vacíos.
        if (!textoRecortado) {
            // Pide completar el correo antes de producir comandos personalizados.
            return { valido: false, valor: '', error: 'El correo no puede estar vacío.' };
        }
        // Rechaza saltos de línea o caracteres de control.
        if (PATRON_CONTROL.test(textoOriginal)) {
            // Impide que el correo introduzca caracteres de control en el bloque de terminal.
            return { valido: false, valor: '', error: 'El correo no debe contener saltos de línea ni caracteres de control.' };
        }
        // Rechaza correos que empiecen por guion '-' para impedir confusión con banderas de ssh-keygen o git.
        if (textoRecortado.startsWith('-')) {
            // Evita generar un argumento que Git pueda leer como una opción.
            return { valido: false, valor: '', error: 'El correo no debe comenzar con un guion ("-").' };
        }
        // Rechaza espacios internos o formato inválido (incluidas comillas rectas/tipográficas o metacaracteres).
        if (!PATRON_CORREO_VALIDO.test(textoRecortado)) {
            // Devuelve un ejemplo de formato aceptado por el simulador para orientar la corrección.
            return { valido: false, valor: '', error: 'Ingresa un correo válido (ejemplo: nombre@dominio.com) sin espacios ni comillas.' };
        }

        // Separa las dos partes después de comprobar que existe exactamente una arroba.
        const [parteLocal, dominio] = textoRecortado.split('@');
        // Rechaza puntos iniciales, finales o consecutivos en la parte local sin comillas.
        const puntosLocalesInvalidos = parteLocal.startsWith('.') || parteLocal.endsWith('.') || parteLocal.includes('..');
        // Cada etiqueta del dominio debe contener letras, números o guiones internos; admite dominios IDN en Unicode.
        const etiquetasValidas = dominio.split('.').every(etiqueta => /^[\p{L}\p{N}](?:[\p{L}\p{N}\p{M}-]*[\p{L}\p{N}\p{M}])?$/u.test(etiqueta));
        // Bloquea formatos inválidos sin afirmar que el buzón existe.
        if (puntosLocalesInvalidos || !etiquetasValidas) {
            // Conserva el contrato de error del simulador y evita generar comandos.
            return { valido: false, valor: '', error: 'Revisa los puntos y las etiquetas del dominio del correo.' };
        }

        // Devuelve el correo validado sin el relleno exterior; conserva los caracteres internos.
        return { valido: true, valor: textoRecortado, error: '' };
    }

    // Escapa un argumento para encerrarlo literalmente entre comillas simples en Bash / Git Bash.
    function escaparParaBash(textoLiteral) {
        // Dentro de '...' en Bash no hay expansión de $VAR ni `cmd`; cada comilla simple interna se sustituye por '\''.
        return `'${String(textoLiteral).replace(/'/g, `'\\''`)}'`;
    }


    // Construye los comandos de configuración y el bloque opcional separado de SSH solo si las entradas son válidas.
    function construirComandosGit(datosEntrada) {
        // Valida nombre y correo de forma estricta sin modificar caracteres silenciosamente.
        const estadoNombre = validarNombreUsuario(datosEntrada.nombre);
        // Valida el correo por separado para reutilizar su diagnóstico y el valor normalizado.
        const estadoCorreo = validarCorreoUsuario(datosEntrada.correo);

        // Valida la rama contra la lista blanca; si recibe un valor no permitido, registra error explícito.
        const ramaSolicitada = String(datosEntrada.rama ?? 'main');
        // Consulta el conjunto de nombres admitidos antes de componer init.defaultBranch.
        const ramaValida = RAMAS_PERMITIDAS.has(ramaSolicitada);

        // Valida el intérprete de terminal contra la lista blanca.
        const terminalSolicitada = String(datosEntrada.terminal ?? 'bash');
        // Conserva Bash para informar errores; un intérprete desconocido se rechaza antes de generar comandos.
        const terminalSeguro = TERMINALES_PERMITIDAS.has(terminalSolicitada) ? terminalSolicitada : 'bash';

        // Reúne todos los errores de validación encontrados.
        const errores = [];
        // Acumula el error de nombre sin interrumpir la revisión de los demás campos.
        if (!estadoNombre.valido) {
            errores.push(estadoNombre.error);
        }
        // Añade el diagnóstico de correo aunque también haya un problema en el nombre.
        if (!estadoCorreo.valido) {
            errores.push(estadoCorreo.error);
        }
        // Comprueba la rama por separado para acumular errores sin ocultar los de otros campos.
        if (!ramaValida) {
            errores.push('Selecciona una rama inicial válida (main o master).');
        }

        // El escapado depende del intérprete: no se puede asumir Bash ante un valor desconocido.
        if (!TERMINALES_PERMITIDAS.has(terminalSolicitada)) {
            // Añade el diagnóstico a la misma colección que los demás errores del formulario.
            errores.push('La terminal de este curso es Git Bash.');
        }

        // Si existe cualquier error, NO genera comandos ejecutables y devuelve un aviso claro.
        if (errores.length > 0) {
            // Entrega el resultado inválido al controlador antes de interpolar cualquier valor en los comandos.
            return {
                valido: false,
                esEjemplo: false,
                textoComandos: '# No se generaron comandos porque hay datos inválidos.\n# Corrige los campos señalados arriba antes de copiar o ejecutar en tu terminal.',
                textoSshOpcional: '# Bloque SSH desactivado hasta corregir los datos inválidos.',
                errores,
                terminal: terminalSeguro
            };
        }

        // Determina si los valores coinciden exactamente con el ejemplo pedagógico inicial.
        const esEjemplo =
            estadoNombre.valor === EJEMPLO_POR_DEFECTO.nombre &&
            estadoCorreo.valor === EJEMPLO_POR_DEFECTO.correo;

        // Selecciona la función de escapado literal acorde al intérprete de terminal activo.
        const citar = escaparParaBash;

        // Etiqueta explícita para distinguir el ejemplo pedagógico de comandos personalizados válidos.
        const encabezado = esEjemplo
            ? '# [Ejemplo pedagógico inicial — sustituye con tus datos reales]'
            : '# [Comandos personalizados válidos — configuración global de tu equipo real]';

        // Construye cada comando obligatorio de configuración con argumentos escapados literalmente.
        const cmdNombre = `git config --global user.name ${citar(estadoNombre.valor)}`;
        // Construye la orden de identidad entrecomillando el valor según la terminal elegida.
        const cmdCorreo = `git config --global user.email ${citar(estadoCorreo.valor)}`;
        // Genera la orden global que define el nombre inicial de los repositorios creados después.
        const cmdRama = `git config --global init.defaultBranch ${ramaSolicitada}`;
        // Lista todos los ajustes leídos con su alcance y origen; la consulta no escribe configuración.
        const cmdVerificar = 'git config --show-scope --show-origin --list';

        // Construye por separado el bloque opcional de llave SSH con advertencia previa obligatoria.
        const comandoListarSsh = 'ls -la ~/.ssh';
        // Agrupa los pasos SSH aparte de la configuración requerida para que el estudiante pueda posponerlos.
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
        // Expone las funciones puras a Node para probarlas sin construir el DOM.
        module.exports = {
            construirComandosGit,
            validarNombreUsuario,
            validarCorreoUsuario,
            escaparParaBash
        };
    }

    // Detiene la inicialización de interfaz si el código se ejecuta fuera del navegador (sin DOM).
    if (typeof document === 'undefined') {
        // En Node.js basta con exportar las funciones puras; no existe una interfaz DOM que montar.
        return;
    }

    // Referencias a los controles del formulario y bloques de salida en index.html.
    const inputNombre = document.getElementById('gitName');
    // Conecta inputCorreo con el control gitEmail para leer o actualizar la vista.
    const inputCorreo = document.getElementById('gitEmail');
    // Conecta selectRama con el control gitBranch para leer o actualizar la vista.
    const selectRama = document.getElementById('gitBranch');
    // Conecta salidaComandos con el control gitCfgOut para leer o actualizar la vista.
    const salidaComandos = document.getElementById('gitCfgOut');
    // Conecta salidaSshOpcional con el control gitSshOut para leer o actualizar la vista.
    const salidaSshOpcional = document.getElementById('gitSshOut');
    // Conecta alertaValidacion con el control gitCfgWarn para leer o actualizar la vista.
    const alertaValidacion = document.getElementById('gitCfgWarn');

    // Corta de forma segura si falta algún elemento obligatorio del simulador en el HTML.
    if (!inputNombre || !inputCorreo || !selectRama || !salidaComandos) {
        // Evita acceder a .value o textContent si falta un control obligatorio.
        return;
    }

    // Actualiza la vista cada vez que cambia cualquiera de los campos del formulario.
    function actualizarVistaComandos() {
        // Evalúa las entradas actuales y construye (o bloquea) los comandos según su validez.
        const resultado = construirComandosGit({
            nombre: inputNombre.value,
            correo: inputCorreo.value,
            rama: selectRama.value,
            terminal: 'bash'
        });

        // Seguridad del DOM (navegador): textContent evita interpretar HTML/scripts (previene XSS).
        // Seguridad de terminal (shell): validarNombreUsuario/validarCorreoUsuario + escaparParaBash
        // protegen la línea de comando al copiar y pegar en Git Bash.
        salidaComandos.textContent = resultado.textoComandos;

        // Actualiza por separado el bloque opcional de SSH si existe en el DOM.
        if (salidaSshOpcional) {
            // Renderiza el ejemplo de SSH como texto para mostrar las comillas literalmente.
            salidaSshOpcional.textContent = resultado.textoSshOpcional;
        }

        // Muestra errores de validación o el estado del bloque generado en #gitCfgWarn.
        if (alertaValidacion) {
            // Selecciona el mensaje de error cuando algún campo impide generar instrucciones personalizadas.
            if (!resultado.valido) {
                // Une los diagnósticos de los campos en el orden de validación para mostrar un mensaje completo.
                alertaValidacion.textContent = resultado.errores.join(' ');
            } else if (resultado.esEjemplo) {
                // Anuncia que el ejemplo usa datos de muestra hasta que el estudiante personalice la configuración.
                alertaValidacion.textContent = 'Mostrando ejemplo pedagógico inicial. Escribe tu nombre y correo reales para generar tus comandos personalizados.';
            } else {
                // Confirma que la vista contiene comandos personalizados con argumentos escapados.
                alertaValidacion.textContent = 'Entradas válidas: comandos personalizados generados con escapado literal. Estos comandos modifican tu configuración global incluso dentro de una carpeta temporal. Para practicar utiliza exclusivamente --local, como en el laboratorio.';
            }
        }
    }

    // Registra el evento 'input' en cada control existente para actualizar la salida en tiempo real.
    [inputNombre, inputCorreo, selectRama]
        .filter(Boolean)
        .forEach((controlFormulario) => controlFormulario.addEventListener('input', actualizarVistaComandos));

    // Renderiza el estado inicial al cargar la diapositiva.
    actualizarVistaComandos();

    // Expone la función pura en ámbito global únicamente para depuración controlada.
    if (alcanceGlobal) {
        // Publica el generador en el navegador para que otros controles del módulo puedan reutilizarlo.
        alcanceGlobal.gitModulo01Simulador = { construirComandosGit };
    }
})(typeof window !== 'undefined' ? window : globalThis);
