'use strict';
// Comprueba las rutas antiguas en navegador real, incluidos parámetros y fragmentos.
module.exports = async function visitCompatibility({go,page,browser,frame,check,waitFor}) {
    const names = ["01. Introduccion","02. Fundamentos","03. Instalacion","04. REPL","05. JavaScriptModerno","06. Modulos","07. NPM","08. JSON","09. Asincronia","10. ArchivosNativos","11. Process","12. EventosStreams","13. CryptoSeguridad","14. HttpApi","15. Testing","16. AutenticacionJWT","17. DespliegueProduccion"];
    for (const [i,name] of names.entries()) {
        const level = i < 8 ? 'Fundamentos' : i < 14 ? 'Intermedio' : 'Avanzado';
        const old = 'NODE/' + name + '/index.html';
        const canonical = 'NODE/' + level + '/' + name + '/index.html';
        const suffix = '?compat=1#compatibility';
        frame.style.width = '1366px';
        frame.src = new URL(old+suffix,location.origin+'/curso/').href;
        const expected = new URL(canonical+suffix,location.origin+'/curso/').href;
        await waitFor('Redirección ' + name,()=>page()?.URL===expected && !!browser().AcademySlides);
        check('Node: destino, parámetros y ancla ' + name, page().URL===expected);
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
        await go(path,doc=>!!doc.querySelector('[data-js-http-demo]') && !!doc.getElementById('btnNext') && !!browser().AcademySlides);
        const doc=page();
        check('HTTP complementario: hoja única '+path,doc.querySelectorAll('link[rel="stylesheet"]').length===1 && doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css'));
        browser().AcademySlides.goToSlide(11);
        const slide=doc.querySelector('[data-js-http-demo]');
        check('HTTP complementario: simulador visible y controles '+path,slide.classList.contains('active') && !!slide.querySelector('button,input,select'));
        for (const width of [375,1366]) {
            frame.style.width=width+'px';
            await waitFor(path+' viewport '+width,()=>browser().innerWidth===width);
            check('HTTP complementario: sin desbordamiento '+path+' a '+width,doc.documentElement.scrollWidth<=width+1);
        }
        browser().AcademySlides.goToSlide(1);
        check('HTTP complementario: navegación '+path,doc.querySelector('[data-slide="1"]').classList.contains('active'));
    }
};
