'use strict';
// Comprueba las rutas antiguas en navegador real, incluidos parámetros y fragmentos.
module.exports = async function visitCompatibility({go,page,browser,frame,check,waitFor}) {
    const names = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
    for (const [i,name] of names.entries()) {
        const level = i < 8 ? 'Principiante' : i < 14 ? 'Intermedio' : 'Avanzado';
        const old = 'NODE/' + name + '/index.html';
        const canonical = 'NODE/' + level + '/' + name + '/index.html';
        const suffix = '?compat=1#compatibility';
        frame.style.width = '1366px';
        frame.src = new URL(old+suffix,location.origin+'/curso/').href;
        const expected = new URL(canonical+suffix,location.origin+'/curso/').href;
        await waitFor('Redirección ' + name,()=>page()?.URL===expected && !!browser().AcademySlides);
        check('Node: destino, parámetros y ancla ' + name, page().URL===expected);
        if (i < 8) {
            // Prueba también la ruta canónica anterior sin cambiar la clave de progreso.
            const secondSuffix = '?compat=2#compatibility';
            const secondExpected = new URL(canonical + secondSuffix, location.origin+'/curso/').href;
            frame.src = new URL('NODE/Fundamentos/' + name + '/index.html' + secondSuffix, location.origin+'/curso/').href;
            await waitFor('Redirección Fundamentos ' + name,()=>page()?.URL===secondExpected && !!browser().AcademySlides);
            check('Node: compatibilidad Fundamentos ' + name, page().URL===secondExpected);
            check('Node: clave histórica ' + name, page().body.dataset.courseProgressKey === 'NODE/Fundamentos/' + name + '/index.html');
        }
        check('Node: única hoja y tema ' + name, page().querySelectorAll('link[rel="stylesheet"]').length===1 && browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim()==='#10b981');
        for (const width of [375,1366]) {
            frame.style.width = width+'px';
            await waitFor(name+' viewport '+width,()=>browser().innerWidth===width);
            check('Node: sin desbordamiento '+name+' a '+width,page().documentElement.scrollWidth<=width+1);
        }
    }
    // No emula APIs externas: valida presentación y controles de los cuatro simuladores.
    const paths = ["JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/index.html","JAVASCRIPT/Intermedio/16. Ajax/Ajax Htdocs/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/index.html","JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html"];
    for (const path of paths) {
        frame.style.width='1366px';
        await go(path,doc=>!!doc.querySelector('.jr-main-grid [data-js-http-demo]') && !!doc.getElementById('jrNextBtn') && !!browser().AcademySlides);
        const doc=page();
        check('HTTP complementario: hoja única '+path,doc.querySelectorAll('link[rel="stylesheet"]').length===1 && doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css'));
        // academy.js reconstruye el módulo y traslada los controles; prueba la interfaz realmente visible.
        const demo=doc.querySelector('.jr-main-grid [data-js-http-demo]');
        const controls=[...demo.querySelectorAll('button,input,select')];
        check('HTTP complementario: simulador visible y controles '+path,demo.getBoundingClientRect().height>0 && controls.some(el=>el.getBoundingClientRect().width>0 && el.getBoundingClientRect().height>0));
        check('HTTP complementario: ámbito único '+path,doc.querySelectorAll('[data-js-http-demo]').length===1);
        // El recorrido usa red externa bloqueada; no se falsean respuestas reales.
        if (path.includes('/Axios Editor/')) {
            const status=doc.getElementById('axiosConnectionStatus');
            await waitFor('Axios: aviso offline',()=>status?.textContent.includes('Axios no está disponible'));
            for (const id of ['runAxiosConsole','runAxiosBtn','runConfigBtn']) {
                doc.getElementById(id).click();
                check('Axios: acción '+id+' informa dependencia ausente sin bloquear controles',status.textContent.includes('Axios no está disponible') && !doc.getElementById(id).disabled);
            }
        }
        check('HTTP complementario: tema '+path,browser().getComputedStyle(doc.body).getPropertyValue('--tech-accent').trim()==='#facc15');
        for (const width of [375,1366]) {
            frame.style.width=width+'px';
            await waitFor(path+' viewport '+width,()=>browser().innerWidth===width);
            check('HTTP complementario: sin desbordamiento '+path+' a '+width,doc.documentElement.scrollWidth<=width+1);
        }
        const panes=[...doc.querySelectorAll('.jr-doc-slide')];
        const current=()=>panes.findIndex(pane=>pane.classList.contains('active'));
        check('HTTP complementario: teoría inicial '+path,panes.length>1 && current()===0);
        doc.getElementById('jrNextBtn').click();
        check('HTTP complementario: navegación siguiente '+path,current()===1);
        doc.getElementById('jrPrevBtn').click();
        check('HTTP complementario: navegación anterior '+path,current()===0);
    }
};
