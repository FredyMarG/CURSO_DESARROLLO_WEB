/*
 * Interfaz del Módulo 09: 09-flujos-de-trabajo-y-versionado/actividad.js
 * Propósito: simular el cálculo de versiones SemVer (MAJOR.MINOR.PATCH) al aplicar cambios
 *   compatibles o incompatibles y mostrar los comandos git tag / push correspondientes.
 * Responsabilidades:
 *   1. Mantener los contadores maj, min y pat iniciados en 1.0.0.
 *   2. Reiniciar los segmentos inferiores al incrementar MAJOR o MINOR según la especificación SemVer.
 *   3. Renderizar de forma segura mediante createElement/textContent en #svOut.
 * Dependencias: botones [data-bump], botón #svReset y contenedor #svOut en index.html.
 */
(function () {
    // Inicializa la versión semántica base en v1.0.0.
    let maj = 1, min = 0, pat = 0;
    // Obtiene el contenedor donde se muestran la etiqueta resultante y los comandos sugeridos.
    const out = document.getElementById('svOut');

    // Construye y muestra el estado actual usando nodos DOM seguros sin innerHTML.
    const paint = (razon = 'Versión inicial') => {
        // Compone la etiqueta SemVer con prefijo 'v'.
        const tag = `v${maj}.${min}.${pat}`;
        // Crea el primer bloque con la versión actual y el motivo del incremento.
        const rowInfo = document.createElement('div');
        // Crea un rótulo en negrita para identificar la versión antes de mostrar su valor.
        const label = document.createElement('strong');
        // Etiqueta el resultado para distinguir la versión calculada del comando que la publica.
        label.textContent = 'Versión actual:';
        // Combina el rótulo con la etiqueta y la razón del incremento en una sola fila.
        rowInfo.append(label, ` ${tag} (${razon})`);
        // Crea el segundo bloque con el comando para generar el tag anotado.
        const rowTag = document.createElement('div');
        // Usa code para distinguir tipográficamente la orden de creación del texto explicativo.
        const codeTag = document.createElement('code');
        // Construye el comando de etiqueta anotada con el número y el motivo actuales, sin ejecutarlo.
        codeTag.textContent = `git tag -a ${tag} -m "${razon}"`;
        // Inserta el comando de creación de etiqueta en su propia fila de código.
        rowTag.appendChild(codeTag);
        // Crea el tercer bloque con el comando para publicar el tag en origin.
        const rowPush = document.createElement('div');
        // Usa code para presentar la orden de publicación como texto de terminal.
        const codePush = document.createElement('code');
        // Selecciona la etiqueta aunque exista una rama homónima y desactiva el envío automático de otras etiquetas.
        codePush.textContent = `git push --no-follow-tags origin refs/tags/${tag}`;
        // Separa el comando de publicación de la creación local de la etiqueta.
        rowPush.appendChild(codePush);
        // Reemplaza el contenido previo de #svOut de una sola vez sin interpretar HTML.
        out.replaceChildren(rowInfo, rowTag, rowPush);
    };

    // Registra el manejador de clic en cada botón de incremento (patch, minor, major).
    document.querySelectorAll('[data-bump]').forEach(b => b.onclick = () => {
        // Lee el tipo de incremento desde el atributo data-bump del botón pulsado.
        const t = b.dataset.bump;
        // PATCH: incrementa solo el tercer dígito manteniendo MAJOR y MINOR.
        if (t === 'patch') { pat++; paint('PATCH: corrección compatible'); }
        // MINOR: incrementa el segundo dígito y reinicia PATCH a 0.
        if (t === 'minor') { min++; pat = 0; paint('MINOR: nueva funcionalidad compatible'); }
        // MAJOR: incrementa el primer dígito y reinicia MINOR y PATCH a 0.
        if (t === 'major') { maj++; min = 0; pat = 0; paint('MAJOR: breaking change'); }
    });

    // Restaura la versión a 1.0.0 al pulsar el botón de reinicio.
    document.getElementById('svReset').onclick = () => { maj = 1; min = 0; pat = 0; paint('Versión inicial'); };
    // Pinta el estado inicial v1.0.0 al cargar la diapositiva.
    paint();
})();
