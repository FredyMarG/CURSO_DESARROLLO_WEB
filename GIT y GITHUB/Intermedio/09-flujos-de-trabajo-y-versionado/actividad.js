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
        // Crea label en memoria antes de añadirlo al DOM.
        const label = document.createElement('strong');
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        label.textContent = 'Versión actual:';
        // Monta los nodos preparados para que aparezcan en la región correspondiente.
        rowInfo.append(label, ` ${tag} (${razon})`);
        // Crea el segundo bloque con el comando para generar el tag anotado.
        const rowTag = document.createElement('div');
        // Crea codeTag en memoria antes de añadirlo al DOM.
        const codeTag = document.createElement('code');
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        codeTag.textContent = `git tag -a ${tag} -m "${razon}"`;
        // Monta los nodos preparados para que aparezcan en la región correspondiente.
        rowTag.appendChild(codeTag);
        // Crea el tercer bloque con el comando para publicar el tag en origin.
        const rowPush = document.createElement('div');
        // Crea codePush en memoria antes de añadirlo al DOM.
        const codePush = document.createElement('code');
        // Actualiza el texto visible como texto plano, manteniendo los controles que lo rodean.
        codePush.textContent = `git push origin ${tag}`;
        // Monta los nodos preparados para que aparezcan en la región correspondiente.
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
