/* Interfaz de 09-flujos-de-trabajo-y-versionado. Compara versiones SemVer según el tipo de cambio elegido. */
(function () {
    // Contadores de versión semántica MAJOR.MINOR.PATCH
    let maj = 1, min = 0, pat = 0;
    // Contenedor donde se muestran la versión resultante y los comandos git tag/push
    const out = document.getElementById('svOut');

    // Pinta el estado actual de la versión y la explicación del incremento aplicado
    const paint = (razon = 'Versión inicial') => {
        const tag = `v${maj}.${min}.${pat}`;
        out.innerHTML = `<div><strong>Versión actual:</strong> ${tag} (${razon})</div><div><code>git tag -a ${tag} -m "${razon}"</code></div><div><code>git push origin ${tag}</code></div>`;
    };

    // Escucha los botones PATCH, MINOR y MAJOR reiniciando los niveles inferiores según SemVer
    document.querySelectorAll('[data-bump]').forEach(b => b.onclick = () => {
        const t = b.dataset.bump;
        if (t === 'patch') { pat++; paint('PATCH: corrección compatible'); }
        if (t === 'minor') { min++; pat = 0; paint('MINOR: nueva funcionalidad compatible'); }
        if (t === 'major') { maj++; min = 0; pat = 0; paint('MAJOR: breaking change'); }
    });

    // Restaura el contador a v1.0.0
    document.getElementById('svReset').onclick = () => { maj = 1; min = 0; pat = 0; paint('Versión inicial'); };
    paint();
})();
