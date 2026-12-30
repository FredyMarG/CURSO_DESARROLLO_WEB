'use strict';

// Recorrido específico de las presentaciones registradas, reutiliza el navegador y servidor común.
module.exports = async function visitJavaScript({ go, page, browser, frame, check, waitFor }) {
  await go('JAVASCRIPT/index.html');
  const registry = browser().ACADEMY_PORTAL_REGISTRY;
  const modules = registry.resources.filter(item => item.courseId === 'js' && item.kind === 'module')
    .sort((a, b) => a.studyOrder - b.studyOrder);
  check('JavaScript: 60 módulos registrados', modules.length === 60);
  const failures = [];
  for (const module of modules) {
    try {
      frame.style.width = '1366px';
      await go(module.href);
      await waitFor(module.title + ' motor compartido', () => Boolean(browser().AcademySlides && page().getElementById('btnNext')));
      const slides = [...page().querySelectorAll('.presentation-wrapper .slide')];
      if (slides.length < 2) throw new Error('No hay suficientes diapositivas.');
      const active = () => slides.findIndex(slide => slide.classList.contains('active'));
      const required = condition => { if (!condition) throw new Error('El control de navegación no responde.'); };
      required(active() === 0);
      page().getElementById('btnNext').click();
      required(active() === 1);
      page().getElementById('btnPrev').click();
      required(active() === 0);
      const lab = slides.findIndex(slide => slide.dataset.lab === 'true');
      required(lab > 0);
      required(Boolean(page().querySelector('#labEditor') && page().querySelector('#labPreview') && page().querySelector('.lab-actions-bar')));
      browser().AcademySlides.goToSlide(lab + 1);
      required(active() === lab);
      browser().AcademySlides.goToSlide(1);
      // El motor anterior conserva compatibilidad, pero el carrusel reconstruido es el que usa el estudiante.
      const d=page();
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const realPrev=d.getElementById('jrPrevBtn'),realNext=d.getElementById('jrNextBtn');
      const indicator=d.getElementById('jrSlideInd');
      if(!panes.length||!realPrev||!realNext||!indicator)throw new Error('Carrusel visible no montado.');
      const activeReal=i=>{
        if(!panes.every((pane,j)=>pane.classList.contains('active')===(j===i)&&pane.inert===(j!==i)&&pane.getAttribute('aria-hidden')===String(j!==i)))
          throw new Error('Estado accesible de lámina visible: '+(i+1));
        if(panes[i].getClientRects().length===0||indicator.textContent!==`Diapositiva ${i+1} / ${panes.length}`)
          throw new Error('Lámina reconstruida sin caja o posición correcta: '+(i+1));
      };
      activeReal(0);
      for(let i=1;i<panes.length;i++){
        if(realNext.disabled)throw new Error('Siguiente visible inhabilitado antes del final.');
        realNext.click();activeReal(i);
      }
      if(!realNext.disabled)throw new Error('Última lámina no inhabilita Siguiente.');
      for(let i=panes.length-2;i>=0;i--){
        if(realPrev.disabled)throw new Error('Anterior visible inhabilitado antes del inicio.');
        realPrev.click();activeReal(i);
      }
      if(!realPrev.disabled)throw new Error('Primera lámina no inhabilita Anterior.');
      const realLab=d.getElementById('labEditor');
      if(!realLab?.closest('.jr-card')||realLab.getClientRects().length===0||realLab.closest('[inert]'))
        throw new Error('Laboratorio real no visible y disponible.');
      check(module.title+' · '+panes.length+' láminas reconstruidas recorridas y laboratorio visible',true);
      const accent = browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim();
      if (accent !== '#facc15') throw new Error('Tema incorrecto: ' + accent);
      const sheets = [...page().querySelectorAll('link[rel="stylesheet"]')];
      if (sheets.length !== 1 || !sheets[0].href.endsWith('/academy.css')) throw new Error('Dependencia visual fuera de la plantilla.');
      frame.style.width = '375px';
      await new Promise(resolve => setTimeout(resolve, 50));
      if (page().documentElement.scrollWidth > browser().innerWidth + 1) throw new Error('Desbordamiento horizontal a 375 px.');
      check(module.title + ' · navegación, laboratorio, tema y portada adaptable', true);
    } catch (error) {
      failures.push(module.title + ': ' + error.message);
    }
  }
  check('JavaScript: recorrido completo sin fallos: ' + failures.join(' | '), failures.length === 0);

  // M01–M04: verifica contenido y simuladores, además de la navegación del inventario.
  for (const [label, route] of [
    ['M01', '01. Variables'],
    ['M02', '02. Operadores'],
    ['M03', '03. Concatenacion'],
    ['M04', '12. Console.log']
  ]) {
    frame.style.width = '1366px';
    await go('JAVASCRIPT/Fundamentos/' + route + '/index.html');
    await waitFor(label + ' motor y laboratorio', () => !!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const doc = page();
    const slides = [...doc.querySelectorAll('.presentation-wrapper .slide')];
    const lab = slides.findIndex(slide => slide.dataset.lab === 'true');
    browser().AcademySlides.goToSlide(lab + 1);
    const by = id => doc.getElementById(id);
    if (label === 'M01') {
      const input = by('input-numero'), button = by('btn-calcular'), output = by('out-calculo');
      button.focus();
      input.value = '8'; button.click();
      check('JS M01: cuadrado finito, nombre y foco', output.textContent.includes('64') && input.labels.length === 1 && doc.activeElement === button);
      // Captura únicamente el diagnóstico esperado del ejercicio, no errores del navegador.
      const current = browser().console.error;
      const errors = [];
      browser().console.error = (...args) => errors.push(args.join(' '));
      try {
        input.value = '1e200'; button.click();
        check('JS M01: entrada finita con salida desbordada se rechaza', output.textContent.includes('excede el rango') && !output.textContent.includes('Infinity') && errors.some(message => message.includes('no es finito')) && output.getAttribute('aria-live') === 'polite');
      } finally {
        browser().console.error = current;
      }
    } else if (label === 'M02') {
      const select = by('nullish-input'), action = by('btn-nullish'), output = by('out-nullish');
      action.focus();
      for (const [value, expected] of [['0','0'],['empty','""'],['false','false'],['null','100'],['undefined','100']]) {
        select.value = value; action.click();
        check('JS M02: respaldo nullish ' + value, output.textContent.includes('entrada || 100 -> 100') && output.textContent.includes('entrada ?? 100 -> ' + expected) && doc.activeElement === action);
      }
      // academy.js traslada la teoría al carrusel reconstruido, no queda en la fuente histórica.
      await waitFor('JS M02 tablas visibles en carrusel', () => !!doc.querySelector('#jrSlidesBody table.compare-table'));
      const tables = [...doc.querySelectorAll('#jrSlidesBody table.compare-table')];
      check('JS M02: tablas de operadores completas', tables.length > 0 && tables.every(table => [...table.tBodies].every(body => [...body.rows].every(row => row.cells.length === table.tHead.rows[0].cells.length))) && tables.some(table => table.textContent.includes('x ||= y')) && tables.some(table => table.textContent.includes('**=')));
    } else if (label === 'M03') {
      const input = by('xss-input'), button = by('btn-xss-safe'), output = by('out-xss');
      input.value = '<b>Literal</b>'; button.focus(); button.click();
      check('JS M03: texto no interpretado, nombre y foco', output.textContent.includes('<b>Literal</b>') && !output.querySelector('b') && input.labels.length === 1 && doc.activeElement === button);
    } else {
      const button = doc.querySelector('[data-con="count"]');
      button.focus(); button.click(); button.click();
      check('JS M04: contador de consola reproducible y foco', by('out-con-perf').textContent.includes('2 ejecuciones') && doc.activeElement === button);
    }
    for (const width of [320,375,390,768,1024,1366,1920]) {
      frame.style.width = width + 'px';
      await waitFor(label + ' viewport ' + width, () => browser().innerWidth === width);
      check('JS ' + label + ': laboratorio sin desbordamiento a ' + width, doc.documentElement.scrollWidth <= width + 1);
    }
  }
  frame.style.width = '1366px';

  // M05–M08: comprueba las decisiones reales y nombres de controles en Chrome.
  for (const [label, route] of [
    ['M05','01. Modo Estricto'], ['M06','04. Condicionales'],
    ['M07','07. Switch'], ['M08','02. Operador Ternario']
  ]) {
    frame.style.width = '1366px';
    await go('JAVASCRIPT/Fundamentos/' + route + '/index.html');
    await waitFor(label + ' motor y laboratorio', () => !!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const doc = page();
    const by = id => doc.getElementById(id);
    const lab = [...doc.querySelectorAll('.presentation-wrapper .slide')].findIndex(slide => slide.dataset.lab === 'true');
    browser().AcademySlides.goToSlide(lab + 1);
    if (label === 'M05') {
      await waitFor('M05 demostración de arguments', () => !!by('btnTestArgumentsIndependence'));
      by('btnTestArgumentsIndependence').click();
      const result = by('argumentsIndependenceResult').textContent;
      check('JS M05: arguments mutable e independiente', result.includes('999') && result.includes('10') && result.includes('300') && result.includes('no inmutables'));
    } else if (label === 'M06') {
      const input = by('input-hora'), button = by('btn-eval-hora'), output = by('out-hora');
      button.focus();
      for (const [value, expected] of [['','hora entera válida'],['1.5','hora entera válida'],['0','Buenos días'],['12','Buenas tardes'],['18','Buenas tardes'],['19','Buenas noches'],['24','hora entera válida']]) {
        input.value = value; button.click();
        check('JS M06: hora ' + (value || 'vacía'), output.textContent.includes(expected) && input.labels.length === 1 && output.getAttribute('aria-live') === 'polite' && doc.activeElement === button);
      }
      const age=by('input-edad-acceso'), entry=by('chk-entrada'), action=by('btn-eval-acceso');
      action.focus();
      for (const [value, permit, expected] of [['',true,'Edad inválida'],['18.5',true,'Edad inválida'],['121',true,'Edad inválida'],['17',true,'Denegado'],['18',true,'Acceso concedido'],['19',false,'entrada válida']]) {
        age.value=value; entry.checked=permit; action.click();
        check('JS M06: edad ' + (value || 'vacía') + ' entrada=' + permit, by('out-acceso').textContent.includes(expected) && doc.activeElement === action);
      }
      const select=by('select-rol'), unexpected=doc.createElement('option');
      unexpected.value='constructor'; unexpected.textContent='constructor'; select.append(unexpected); select.value='constructor';
      by('btn-eval-rol').click();
      check('JS M06: clave heredada no otorga permisos', (by('out-rol').textContent.match(/Sin permisos asignados/g)||[]).length===2);
    } else if (label === 'M07') {
      const val=by('swVal'), brk=by('swBreak'), stage=by('simStage');
      const change=(el, value)=>{el.value=value; el.dispatchEvent(new (browser().Event)('input',{bubbles:true}));};
      check('JS M07: controles con nombre y región viva', val.labels.length===1 && brk.labels.length===1 && stage.getAttribute('aria-live')==='polite');
      for (const [role, mode, expected] of [['admin','yes',['Acceso total']],['admin','no',['Acceso total','Puede editar','Solo lectura','Rol desconocido (default)']],['editor','no',['Puede editar','Solo lectura','Rol desconocido (default)']],['otro','yes',['Rol desconocido (default)']]]) {
        change(val,role); change(brk,mode);
        const actual=[...stage.children].map(el=>el.textContent.replace(/^▶ /,''));
        check('JS M07: ' + role + ' break=' + mode, JSON.stringify(actual)===JSON.stringify(expected) && by('simCode').textContent.includes('console.log'));
      }
      brk.focus(); check('JS M07: foco del select',doc.activeElement===brk);
    } else {
      await waitFor('M08 demostración de evaluación condicional', () => !!by('btnTestShortCircuit'));
      by('btnTestShortCircuit').click();
      const output=by('shortCircuitResult').textContent;
      check('JS M08: solo ejecuta la rama elegida', output.includes('Respuesta Verdadera') && output.includes('false') && output.includes('Descartada'));
    }
    for (const width of [320,375,390,768,1024,1366,1920]) {
      frame.style.width=width+'px';
      await waitFor(label+' viewport '+width,()=>browser().innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,doc.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';

  // Fiesta: usa los prompts reales sustituyendo solo las respuestas, sin intervención humana.
  await go('JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/index.html');
  await waitFor('Fiesta: control de solución',()=>!!page().getElementById('sol'));
  {
    const doc=page(), current=browser().prompt, button=doc.getElementById('sol');
    try {
      for (const [inputs, expected, time] of [[['18abc'],'edad entera válida',''],[['18','2.5'],'gratis','02:30'],[['19','3'],'debes pagar','03:00'],[['18',null],'hora decimal válida','']]) {
        const queue=[...inputs];
        browser().prompt=()=>queue.shift();
        button.focus(); button.click();
        check('JS Fiesta: '+inputs.join('/')+' · '+expected,doc.getElementById('msg').textContent.includes(expected) && doc.getElementById('hora').textContent.includes(time) && queue.length===0 && doc.activeElement===button);
      }
    } finally { browser().prompt=current; }
  }


  // M09–M12: evidencia de simulaciones reales, foco, mensajes y adaptación a las siete resoluciones.
  for (const [label, route] of [
    ['M09','05. Arrays'],['M10','06. Bucles'],['M11','07. For'],['M12','08. Funciones']
  ]) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/Fundamentos/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const doc=page(), by=id=>doc.getElementById(id);
    const lab=[...doc.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    browser().AcademySlides.goToSlide(lab+1);
    const inspect=(input,button,output,value,expected)=>{
      input.value=value; button.focus(); button.click();
      check('JS '+label+': '+input.id+' '+(value||'vacío'),output.textContent.includes(expected) && input.labels.length===1 && output.getAttribute('aria-live')==='polite' && doc.activeElement===button);
    };
    if(label==='M09'){
      const input=by('input-min-precio'), button=by('btn-pipeline'), output=by('out-pipeline');
      for(const [v,e] of [['80','$373.50'],['999','$0.00'],['0','$436.50'],['','precio mínimo válido'],['-2','precio mínimo válido']])inspect(input,button,output,v,e);
      const push=doc.querySelector('[data-arr="push"]');
      by('input-fruta').value=''; push.click();
      check('JS M09: fruta por defecto documentada',by('out-arr-mut').textContent.includes('Uva') && by('out-arr-mut').textContent.includes('Longitud: 4'));
      doc.querySelector('[data-es2023="sort"]').click();
      const copied=by('out-es2023').textContent;
      check('JS M09: copia ordenada sin mutar',copied.includes('[30,5,100,20]') && copied.includes('[5,20,30,100]'));
    }else if(label==='M10'){
      for(const [v,e] of [['0','0 ejecuciones)'],['3','3 ejecuciones)'],['','límite entero'],['1.5','límite entero'],['11','límite entero']])inspect(by('input-limite-while'),by('btn-while-cmp'),by('out-while-cmp'),v,e);
      by('input-limite-while').value='0';by('btn-while-cmp').click();
      check('JS M10: caso cero distingue while y do...while',by('out-while-cmp').textContent.includes('[] (0 ejecuciones)') && by('out-while-cmp').textContent.includes('[0] (1 ejecuciones)'));
      by('input-stop').value='5';
      inspect(by('input-skip'),by('btn-flow'),by('out-flow'),'2','1 → 3 → 4 → [BREAK en 5]');
      by('input-stop').value='2';by('btn-flow').click();
      check('JS M10: continue prevalece si coincide con stop',!by('out-flow').textContent.includes('BREAK') && by('out-flow').textContent.endsWith('10'));
      inspect(by('input-skip'),by('btn-flow'),by('out-flow'),'','dos números enteros');
    }else if(label==='M11'){
      for(const [v,e] of [['7','7 x 5 = 35'],['20','20 x 5 = 100'],['','número entero'],['2.5','número entero'],['0','número entero']])inspect(by('input-tabla-num'),by('btn-tabla'),by('out-tabla'),v,e);
      by('btn-for-in').click();
      check('JS M11: for in incluye propiedad extra',by('out-for-comp').textContent.includes('clave "extra"'));
      by('btn-for-of').click();
      check('JS M11: for of visita valores',by('out-for-comp').textContent.includes('[2] => "loro"') && !by('out-for-comp').textContent.includes('extra'));
      by('input-buscar-label').value='josefa';by('btn-label').click();
      check('JS M11: etiqueta detiene ambos bucles',by('out-label').textContent.includes('[1][1] josefa') && !by('out-label').textContent.includes('roberta'));
      by('input-buscar-label').value='ana';by('btn-label').click();
      check('JS M11: búsqueda negativa termina el recorrido',by('out-label').textContent.includes('No existe') && by('out-label').textContent.includes('lucas'));
    }else{
      inspect(by('fn-nombre'),by('btn-saludar'),by('out-saludar'),'','Invitado');
      const suma=doc.querySelector('[data-cb="sumar"]'),promedio=doc.querySelector('[data-cb="promedio"]');
      for(const [v,e] of [['10,25,15,50','sumar): 100'],['0,2','sumar): 2'],['','sin campos vacíos'],['2,,3','sin campos vacíos'],['Infinity','números finitos'],['1e308,1e308','rango numérico finito']])inspect(by('fn-nums'),suma,by('out-rest'),v,e);
      inspect(by('fn-nums'),promedio,by('out-rest'),'0,2','promedio): 1');
      by('btn-closure-inc').click();by('btn-closure-inc').click();
      check('JS M12: closure conserva estado',by('out-closure').textContent.endsWith('2'));
      by('btn-closure-reset').click();
      check('JS M12: reinicio del contador',by('out-closure').textContent.endsWith('0'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';
      await waitFor(label+' viewport '+width,()=>browser().innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,doc.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';

  // Usa diálogos reales con respuestas de prueba deterministas; conserva el foco y los datos previos.
  await go('JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/index.html');
  {
    const d=page(), w=browser(), original=w.prompt, button=d.getElementById('sol');
    try{
      const sample=['1','<b>Ana</b>',...Array(27).fill('p'),...Array(3).fill('A')];
      w.prompt=()=>sample.shift();button.focus();button.click();
      const row=d.querySelector('#data tr');
      check('JS Asistencia: 27 presentes y 3 faltas aprueba; nombre literal',sample.length===0 && row.cells[1].textContent==='<b>Ana</b>' && !row.querySelector('b') && row.cells[2].textContent==='27' && row.cells[3].textContent.includes('APROBADO') && d.activeElement===button);
      const previous=d.getElementById('data').textContent;
      for(const [answers,expected] of [[['1','Ana','X'],'Marca inválida'],[['1','Ana',null],'cancelado'],[['2.5'],'cantidad entera']]){
        const queue=[...answers];w.prompt=()=>queue.shift();button.click();
        check('JS Asistencia: '+expected,queue.length===0 && d.getElementById('estado-asistencia').textContent.includes(expected) && d.getElementById('data').textContent===previous && d.activeElement===button);
      }
      const fail=['1','Luis',...Array(26).fill('P'),...Array(4).fill('a')];
      w.prompt=()=>fail.shift();button.click();
      check('JS Asistencia: 26 presentes y 4 faltas reprueba',fail.length===0 && d.querySelector('#data tr').cells[3].textContent.includes('REPROBADO'));
    }finally{w.prompt=original;}
  }
  await go('JAVASCRIPT/Ejercicios/Fundamentos/04 Calculadora Básica/index.html');
  {
    const d=page(),w=browser(), original=w.prompt,button=d.getElementById('calcular'),op=d.getElementById('operacion'),out=d.getElementById('respuesta');
    try{
      for(const [option,answers,expected,error] of [['1',['0','8'],'suma es 8',false],['4',['10','2'],'división es 5',false],['4',['10','0'],'dividir entre 0',true],['3',['1e308','1e308'],'rango numérico finito',true],['1',[''],'Primer número inválido',true],['2',['4',null],'Segundo número inválido',true],['5',[],'elige entre 1 y 4',true]]){
        const queue=[...answers];op.value=option;w.prompt=()=>queue.shift();button.focus();button.click();
        check('JS Calculadora: '+expected,queue.length===0 && out.textContent.includes(expected) && out.classList.contains(error?'academy-feedback-error':'academy-feedback-success') && d.activeElement===button);
      }
    }finally{w.prompt=original;}
  }

  await go('JAVASCRIPT/Ejercicios/Fundamentos/11 Ordenar Tareas/index.html');
  {
    const d=page(), days=[...d.querySelectorAll('#container-work .academy-plan-day')];
    check('JS Ordenar Tareas: 14 días, dos semanas y 8 horas diarias',days.length===14 && d.querySelectorAll('#container-work details').length===2 && days.every(day=>day.querySelector('.academy-plan-total').textContent==='Total: 8 h'));
    const sums={estudio:0,practicos:0,trabajo:0,casa:0};
    for(const el of d.querySelectorAll('#container-work [data-activity]'))sums[el.dataset.activity]+=Number(el.textContent.match(/: (\d+) h/)[1]);
    check('JS Ordenar Tareas: cupos exactos',JSON.stringify(sums)===JSON.stringify({estudio:24,practicos:24,trabajo:56,casa:8}));
  }


  // M13–M16: ejecución real de los cuatro laboratorios y casos de error, foco y siete anchos.
  for (const [label,route] of [
    ['M13','03. Funciones Flecha'],['M14','10. Cadenas(Metodos)'],['M15','11. Math'],['M16','09. POO']
  ]) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/Fundamentos/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const doc=page(), by=id=>doc.getElementById(id);
    const lab=[...doc.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    browser().AcademySlides.goToSlide(lab+1);
    const inspect=(id,btn,out,value,expected)=>{
      const input=by(id),button=by(btn),output=by(out);
      input.value=value;button.focus();button.click();
      check('JS '+label+': '+id+' '+(value||'vacío'),output.textContent.includes(expected) && input.labels.length===1 && output.getAttribute('aria-live')==='polite' && doc.activeElement===button);
    };
    if(label==='M13'){
      const editor=by('liveCodeEditor'), run=by('btnRunEditorCode'), log=by('consoleLogsContainer'), select=by('codePresetSelect');
      select.value='preset-arrow-2';select.dispatchEvent(new (browser().Event)('change'));
      check('JS M13: selección carga el preset real',editor.value.includes('crearUsuarioCorrecto'));
      // El reloj virtual de Chrome puede adelantar temporizadores mientras se carga un marco opaco.
      // Igual que el gestor Node, una petición local pequeña cede el turno a los procesos del navegador.
      const waitForOutput=async(label,predicate)=>{
        for(let i=0;i<100;i++){
          if(predicate())return;
          await fetch(new URL('../../../RESOURCES%20COURSE/assets/icons/js.svg',browser().location.href),{cache:'no-store'});
        }
        throw new Error(label+' · consola: '+log.textContent.slice(0,160));
      };
      run.focus();run.click();
      check('JS M13: crea marco aislado al ejecutar',!!doc.querySelector('iframe[title="Entorno aislado del playground"][sandbox="allow-scripts"]'));
      await waitForOutput('M13 preset de objetos',()=>log.textContent.includes('Fredy'));
      check('JS M13: objeto literal y bloque sin retorno se ejecutan',log.textContent.includes('undefined') && log.textContent.includes('Fredy') && log.getAttribute('role')==='log' && editor.hasAttribute('aria-label') && doc.activeElement===run);
      const before=browser().console.log;
      editor.value='try{parent.document.body}catch(e){console.log("DOM:"+e.name)};try{localStorage.getItem("js_progress")}catch(e){console.log("PROGRESO:"+e.name)};console.log("<b>literal</b>")';
      run.click();
      await waitForOutput('M13 aislamiento del playground',()=>log.textContent.includes('<b>literal</b>'));
      check('JS M13: origen opaco, salida segura y consola anfitriona intacta',log.textContent.includes('DOM:SecurityError') && log.textContent.includes('PROGRESO:SecurityError') && !log.querySelector('b') && browser().console.log===before);
      editor.value='throw new Error("prueba controlada")';
      run.click();
      await waitForOutput('M13 error controlado',()=>log.textContent.includes('prueba controlada'));
      check('JS M13: captura de excepción',log.querySelector('.error-line')?.textContent.includes('prueba controlada'));
      by('btnClearConsole').click();
      check('JS M13: limpieza retira la ejecución',!doc.querySelector('iframe[title="Entorno aislado del playground"]') && log.textContent.includes('Consola limpiada'));
    }else if(label==='M14'){
      by('str-input').value='  Ana  ';
      doc.querySelector('[data-str="trim"]').click();
      check('JS M14: trim conserva entrada y mide UTF-16',by('out-str-trans').textContent.includes('7 unidades UTF-16') && by('out-str-trans').textContent.includes('"Ana"') && by('str-input').value==='  Ana  ');
      inspect('str-buscar','btn-str-buscar','out-str-search','ana','false');
      by('str-input').value='';
      inspect('str-buscar','btn-str-buscar','out-str-search','a','.at(-1): undefined');
      inspect('str-num-pad','btn-str-pad','out-str-pad','42','FAC-00042');
      check('JS M14: texto vacío es cero palabras',by('out-str-pad').textContent.includes('[]'));
      for(const v of ['','0','2.5','abc','1000'])inspect('str-num-pad','btn-str-pad','out-str-pad',v,'entero del 1 al 999');
    }else if(label==='M15'){
      inspect('math-num','btn-redondear','out-redondeo','-4.2','Math.floor(-4.2): -5');
      inspect('math-num','btn-redondear','out-redondeo','','número finito');
      by('math-max').value='0';
      inspect('math-min','btn-random','out-random','0','Resultado: 0');
      inspect('math-min','btn-random','out-random','1','enteros seguros');
      inspect('math-min','btn-random','out-random','0.5','enteros seguros');
      inspect('math-min','btn-random','out-random','','enteros seguros');
      by('btn-flotante').click();
      check('JS M15: aproximación decimal y EPSILON',by('out-flotante').textContent.includes('0.30000000000000004') && by('out-flotante').textContent.includes('true'));
    }else{
      inspect('poo-monto','btn-depositar','out-poo-cuenta','50','Saldo actual (getter): $150');
      inspect('poo-monto','btn-retirar','out-poo-cuenta','20','Saldo actual (getter): $130');
      for(const v of ['','0','-1']) inspect('poo-monto','btn-depositar','out-poo-cuenta',v,'$130');
      inspect('poo-monto','btn-retirar','out-poo-cuenta','131','Fondos insuficientes');
      check('JS M16: saldo sin mutación ante errores',by('out-poo-cuenta').textContent.includes('$130'));
      by('poo-nombre').value='Luna';by('btn-crear-perro').click();
      check('JS M16: herencia y polimorfismo',by('out-poo-herencia').textContent.includes('Luna (Perro) dice: ¡Guau!') && by('out-poo-herencia').textContent.includes('instanceof Animal: true'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';
      await waitFor(label+' viewport '+width,()=>browser().innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,doc.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  for(const [name,verify] of [
    ['05 Celular Nuevo',d=>d.querySelectorAll('#mobile tr').length===3 && d.querySelectorAll('#altag tr').length===3 && [...d.querySelectorAll('#func tr')].length===3 && [...d.querySelectorAll('#func tr')].every(row=>row.cells[1].textContent.includes('Encendido') && row.cells[3].textContent.includes('Apagado') && row.cells[4].textContent.includes('Foto tomada') && row.cells[5].textContent.includes('Grabando video'))],
    ['06 Apps Celular Nuevo',d=>[...d.querySelectorAll('#mobile tr')].length===7 && [...d.querySelectorAll('#mobile tr')].every(row=>row.cells[3].textContent.includes('Instalada') && row.cells[4].textContent.includes('Iniciada') && row.cells[5].textContent.includes('Cerrada') && row.cells[6].textContent.includes('Desinstalada'))],
    ['08 Materias y Profesores',d=>d.querySelectorAll('#tabla-contenido tr').length===12 && d.querySelectorAll('#info-complete tr').length===96 && [...d.querySelectorAll('#info-alumno tr')].reduce((n,row)=>n+Number(row.cells[1].textContent),0)===96]
  ]){
    await go('JAVASCRIPT/Ejercicios/Fundamentos/'+name+'/index.html');
    const d=page(),button=d.querySelector('button[onclick]');
    button.focus();button.click();
    check('JS '+name+': solución real y resultados completos',verify(d) && d.activeElement===button);
    button.click();
    check('JS '+name+': repetir no duplica ni altera resultados',verify(d));
  }


  // M17–M18: práctica real de DevTools bajo el mismo origen, aislamiento de editores y DOM.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Fundamentos/20. Pestañas DevTools/index.html');
  {
    const d=page(),w=browser(), select=d.getElementById('dtTab');
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    select.value='network';select.dispatchEvent(new w.Event('input'));
    check('JS M17: panel simulado accesible',select.labels.length===1 && d.getElementById('simStage').textContent.includes('404') && d.getElementById('simStage').getAttribute('aria-live')==='polite');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M17 viewport '+width,()=>w.innerWidth===width);
      check('JS M17: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Fundamentos/20. Pestañas DevTools/Application/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id), prefix='academy_devtools_demo:';
    w.AcademySlides.goToSlide(7);
    const sentinel='academy_test_m17_other';
    const before=w.localStorage.getItem('js_progress');
    w.localStorage.setItem(sentinel,'preservar');w.sessionStorage.setItem(sentinel,'sesion');
    try{
      by('keyInput').value='js_progress';by('valInput').value='<b>literal</b>';by('btnSaveLocal').focus();by('btnSaveLocal').click();
      by('keyInput').value='__proto__';by('valInput').value='temporal';by('btnSaveSession').click();
      check('JS M17 Application: guarda prefijado, texto literal, sin alterar progreso',w.localStorage.getItem(prefix+'js_progress')==='<b>literal</b>' && w.sessionStorage.getItem(prefix+'__proto__')==='temporal' && w.localStorage.getItem('js_progress')===before && !by('storageView').querySelector('b') && by('storageView').textContent.includes('__proto__'));
      by('keyInput').value=' ';by('btnSaveLocal').click();
      check('JS M17 Application: entrada vacía y foco',by('storageStatus').textContent.includes('clave no vacía') && d.activeElement===by('keyInput'));
      by('btnClearStorage').click();
      check('JS M17 Application: limpieza acotada sin borrar otros datos',w.localStorage.getItem(prefix+'js_progress')===null && w.sessionStorage.getItem(prefix+'__proto__')===null && w.localStorage.getItem(sentinel)==='preservar' && w.sessionStorage.getItem(sentinel)==='sesion' && w.localStorage.getItem('js_progress')===before);
      check('JS M17 Application: editor aislado de Storage',d.getElementById('labPreview').getAttribute('sandbox')==='allow-scripts');
    }finally{w.localStorage.removeItem(sentinel);w.sessionStorage.removeItem(sentinel);w.localStorage.removeItem(prefix+'js_progress');w.sessionStorage.removeItem(prefix+'__proto__');}
  }
  await go('JAVASCRIPT/Fundamentos/20. Pestañas DevTools/Networks/networks.html');
  {
    const d=page(),w=browser();w.AcademySlides.goToSlide(7);
    d.getElementById('btnGetLocal').focus();d.getElementById('btnGetLocal').click();
    const output=d.getElementById('netOutput');
    for(let i=0;i<100&&!output.textContent.includes('Status: 200');i++)await fetch(new URL('../../../../RESOURCES%20COURSE/assets/icons/js.svg',w.location.href),{cache:'no-store'});
    check('JS M17 Network: petición local real (200) y salida como texto',output.textContent.includes('Status: 200') && !output.querySelector('html') && d.activeElement===d.getElementById('btnGetLocal'));
  }
  await go('JAVASCRIPT/Fundamentos/13. Dom/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    by('dom-texto-input').value='<b>literal</b>';by('btn-aplicar-texto').click();
    check('JS M18: texto literal, no marcado',by('caja-estilo').textContent==='<b>literal</b>'&&!by('caja-estilo').querySelector('b'));
    by('dom-texto-input').value='';by('btn-aplicar-texto').click();
    check('JS M18: cadena vacía conserva el nodo',by('caja-estilo').textContent==='');
    by('dom-item-input').value='Primero';by('btn-add-prepend').click();
    by('dom-item-input').value='Último';by('btn-add-append').click();
    by('btn-add-lote').click();
    const list=by('dom-lista');check('JS M18: orden y lote de nodos',list.children.length===7 && list.firstElementChild.querySelector('span').textContent==='Primero' && list.children[3].querySelector('span').textContent==='Último');
    const first=list.firstElementChild.querySelector('button'),next=list.children[1].querySelector('button');
    first.focus();first.click();
    check('JS M18: elimina fila y restituye foco',list.children.length===6 && d.activeElement===next && next.getAttribute('aria-label').includes('Elemento inicial'));
    by('btn-vaciar').click();check('JS M18: replaceChildren deja cero filas',list.children.length===0);
    by('btn-inspeccionar-dom').click();check('JS M18: relaciones reales',by('out-nav').textContent.includes('Hijo 1') && by('out-nav').textContent.includes('Hijo 2'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M18 viewport '+width,()=>w.innerWidth===width);
      check('JS M18: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';

  // M19–M22: verifica ejecución real, accesibilidad de controles, seguridad y casos de frontera.
  frame.style.width='1366px';
  for(const [label,route] of [
    ['M19','06. Eventos'],['M20','04. Prototipos'],['M21','06. Objeto Date'],['M22','08. Try-Catch']
  ]){
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    if(label==='M19'){
      const phase=by('evPhase'),stop=by('evStop'),child=by('evChild'),log=by('evLog');
      child.focus();child.click();
      check('JS M19: propagación real, burbujeo y foco',log.textContent==='Hijo → Padre (bubble)' && d.activeElement===child && phase.labels.length===1 && stop.labels.length===1);
      stop.value='yes';stop.dispatchEvent(new w.Event('change'));child.click();
      check('JS M19: stop en objetivo no llega al padre en burbujeo',log.textContent==='Hijo (detenido)');
      phase.value='capture';phase.dispatchEvent(new w.Event('change'));child.click();
      check('JS M19: captura anterior no se deshace',log.textContent==='Padre (capture) → Hijo (detenido)');
      stop.value='no';stop.dispatchEvent(new w.Event('change'));child.click();
      check('JS M19: captura y objetivo en orden',log.textContent==='Padre (capture) → Hijo');
      phase.value='bubble';phase.dispatchEvent(new w.Event('change'));child.click();
      check('JS M19: cambiar fases varias veces no duplica listeners',log.textContent==='Hijo → Padre (bubble)');
    }else if(label==='M20'||label==='M21'){
      const editor=by('liveCodeEditor'),run=by('btnRunEditorCode'), log=by('consoleLogsContainer'), select=by('codePresetSelect');
      const waitOutput=async(predicate)=>{
        for(let i=0;i<100;i++){
          if(predicate()) return;
          await fetch(new URL('../../../RESOURCES%20COURSE/assets/icons/js.svg',w.location.href),{cache:'no-store'});
        }
        throw new Error(label+' · consola: '+log.textContent.slice(0,250));
      };
      select.value=label==='M20'?'preset-4':'preset-date-4';select.dispatchEvent(new w.Event('change'));
      run.focus();run.click();
      await waitOutput(()=>log.textContent.includes(label==='M20'?'¿Misma función con prototipo?: true':'08:05:09'));
      check('JS '+label+': preset ejecutado en marco opaco y salida accesible',!!d.querySelector('iframe[title="Entorno aislado del playground"][sandbox="allow-scripts"]') && log.getAttribute('role')==='log' && editor.hasAttribute('aria-label') && d.activeElement===run);
      if(label==='M20')check('JS M20: compara identidad real',log.textContent.includes('¿Misma función sin prototipo?: false'));
      else check('JS M21: comparación reloj de un dígito',log.textContent.includes('8:5:9') && log.textContent.includes('08:05:09'));
      const previousConsole=w.console.log;
      editor.value='try{parent.document.body}catch(e){console.log("DOM:"+e.name)};try{localStorage.getItem("js_progress")}catch(e){console.log("PROGRESO:"+e.name)};console.log("<b>literal</b>")';
      run.click();await waitOutput(()=>log.textContent.includes('<b>literal</b>'));
      check('JS '+label+': DOM y progreso inaccesibles desde el editor, salida literal',log.textContent.includes('DOM:SecurityError') && log.textContent.includes('PROGRESO:SecurityError') && !log.querySelector('b') && w.console.log===previousConsole);
      editor.value='throw new Error("prueba controlada")';
      editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
      await waitOutput(()=>log.textContent.includes('prueba controlada'));
      check('JS '+label+': Ctrl+Enter y captura de excepción',log.textContent.includes('Error: prueba controlada'));
      by('btnClearConsole').click();
      check('JS '+label+': limpiar retira el marco activo',!d.querySelector('iframe[title="Entorno aislado del playground"]'));
      if(label==='M20'){
        w.AcademySlides.goToSlide(5);
        by('instanceCountSlider').value='100';by('instanceCountSlider').dispatchEvent(new w.Event('input'));
        check('JS M20: cuenta referencias, no promete bytes',by('badMemText').textContent==='100 funciones distintas' && by('goodMemText').textContent==='1 función compartida');
        w.AcademySlides.goToSlide(lab+1);
      }
    }else{
      const op=by('tcOp'),stage=by('simStage');
      for(const [v,expected] of [['ok','Parseado:'],['syntax','SyntaxError'],['throw','TypeError']]){
        op.value=v;op.dispatchEvent(new w.Event('input'));
        check('JS M22: flujo real '+v,stage.textContent.includes(expected)&&stage.textContent.includes('finally:')&&op.labels.length===1);
      }
      by('jsonInput').value='{"x":"<b>literal</b>"}';by('btnParseJson').click();
      check('JS M22: JSON real renderizado como texto',by('jsonOutput').textContent.includes('<b>literal</b>')&&!by('jsonOutput').querySelector('b'));
      by('btnBreakJson').click();check('JS M22: prepara error con foco',d.activeElement===by('jsonInput'));
      by('btnParseJson').click();check('JS M22: SyntaxError y finally',by('jsonOutput').textContent.includes('SyntaxError')&&by('traceTerminal').textContent.includes('finally:'));
      for(const [v,expected] of [['','TypeError'],['0','ValidationError'],['17','ValidationError'],['18','Acceso permitido'],['18.5','TypeError']]){
        by('edadInput').value=v;by('btnValidarEdad').click();
        check('JS M22: validar edad '+(v||'vacía'),by('errorOutput').textContent.includes(expected)&&by('traceTerminal').textContent.includes('finally:')&&by('edadInput').getAttribute('aria-invalid')===String(v!=='18'));
      }
      by('btnErrorCausa').click();check('JS M22: causa de Error',by('errorOutput').textContent.includes('Causa raíz: SyntaxError'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';
      await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';


  // El reloj virtual de Chrome puede consumir setTimeout antes del siguiente
  // fotograma. El servidor de pruebas ya ofrece un turno real de 50 ms.
  // No se emite ningún evento sintético ni se altera el código del laboratorio.
  async function esperarCambioNativo(label, condition, detail) {
    for (let turn = 0; turn < 40; turn++) {
      await fetch('/__render_tick__', {cache:'no-store'});
      if (condition()) return;
    }
    throw new Error(label + ' | estado observado: ' + JSON.stringify(detail()));
  }

  // M42: cambia el ancho real del iframe y contrasta con el modelo independiente.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/09. Matchmedia/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M42 motor y sensor inicial',()=>!!w.AcademySlides&&by('mqModeStatus')?.textContent.includes('Modo real:'));
    const slide=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.querySelector('#mqViewportMeter'));
    w.AcademySlides.goToSlide(slide+1);
    check('JS M42: sensor real inicial',by('badgeMqMobile').textContent==='matches: false'&&by('badgeMqDesktop').textContent==='matches: true');
    const mobile=by('btnSimMobile');mobile.focus();mobile.click();
    const first=by('countMqMobile').textContent;mobile.click();
    check('JS M42: modelo repetido no inventa transición, foco y estado accesible',by('badgeMqMobile').textContent==='modelo: true'&&by('countMqMobile').textContent===first&&d.activeElement===mobile&&mobile.getAttribute('aria-pressed')==='true'&&by('mqModeStatus').getAttribute('role')==='status');
    by('btnSimDesktop').click();
    // Observador independiente: exige eventos del navegador y conserva el valor entregado.
    const mobileProbe=w.matchMedia('(width < 600px)');
    const nativeEvents=[];
    const observeMobile=e=>nativeEvents.push({matches:e.matches,trusted:e.isTrusted});
    mobileProbe.addEventListener('change',observeMobile);
    const detail=()=>({width:w.innerWidth,mobile:by('badgeMqMobile').textContent,
      tablet:by('badgeMqTablet').textContent,count:by('countMqMobile').textContent,probe:mobileProbe.matches,events:nativeEvents});
    frame.style.width='375px';
    await esperarCambioNativo('M42 cambio nativo de ancho',()=>w.innerWidth===375&&
      / · 1 reales/.test(by('countMqMobile').textContent)&&nativeEvents.length===1&&
      nativeEvents[0].matches===true&&nativeEvents[0].trusted,detail);
    check('JS M42: resize real no sobrescribe ancho de modelo',by('mqResWidth').textContent==='1200'&&by('badgeMqMobile').textContent==='modelo: false'&&by('badgeMqDesktop').textContent==='modelo: true');
    by('btnSimReal').click();const nativeCount=by('countMqMobile').textContent;
    check('JS M42: restablece medición sin inventar evento',by('badgeMqMobile').textContent==='matches: true'&&by('mqResWidth').textContent==='375'&&by('btnSimReal').getAttribute('aria-pressed')==='true');
    frame.style.width='390px';
    await esperarCambioNativo('M42 ancho dentro del rango',()=>w.innerWidth===390&&by('mqResWidth').textContent==='390',detail);
    // Da turnos reales adicionales al navegador antes de comprobar la ausencia de cambio.
    for(let turn=0;turn<3;turn++) await fetch('/__render_tick__',{cache:'no-store'});
    check('JS M42: resize dentro del rango no es change',by('countMqMobile').textContent===nativeCount&&nativeEvents.length===1);
    // Exige exactamente un incremento y un change confiable independiente.
    const siguienteConteo=parseInt(nativeCount,10)+1;
    frame.style.width='768px';
    await esperarCambioNativo('M42 cruce a tablet y change móvil',()=>w.innerWidth===768&&
      by('badgeMqTablet').textContent==='matches: true'&&by('badgeMqMobile').textContent==='matches: false'&&
      parseInt(by('countMqMobile').textContent,10)===siguienteConteo&&nativeEvents.length===2&&
      nativeEvents[1].matches===false&&nativeEvents[1].trusted,detail);
    check('JS M42: evento real al cruzar umbral',by('badgeMqMobile').textContent==='matches: false'&&parseInt(by('countMqMobile').textContent,10)===siguienteConteo);
    mobileProbe.removeEventListener('change',observeMobile);
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M42 viewport '+width,()=>w.innerWidth===width);
      check('JS M42: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  // M43: sensor inicial de Chrome y modelo explícito (no simula un cambio de pestaña real).
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/10. Visibility Change/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M43 motor y sensor',()=>!!w.AcademySlides&&by('vcStateText')?.textContent.startsWith('document.visibilityState:'));
    const slide=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.querySelector('#vcStatusBanner'));
    w.AcademySlides.goToSlide(slide+1);
    const title=d.title,hide=by('btnSimHide'),show=by('btnSimShow'),toggle=by('btnTogglePlayer');
    check('JS M43: lectura inicial del navegador',by('vcStateText').textContent==='document.visibilityState: '+d.visibilityState);
    show.click();const before=Number(by('vcSwitchCount').textContent);
    hide.focus();hide.click();hide.click();
    check('JS M43: repetición no suma evento y conserva foco',by('vcStateText').textContent==='Modelo: hidden'&&Number(by('vcSwitchCount').textContent)===before+1&&d.activeElement===hide&&by('vcStateText').getAttribute('role')==='status');
    check('JS M43: modelo sin cambiar el título ni el sensor',d.title===title&&by('vcModeStatus').textContent.includes('Sensor real: '+d.visibilityState));
    toggle.click();show.click();
    check('JS M43: pausa manual persiste al volver',by('vcPlayerTitle').textContent.includes('pausa manual'));
    toggle.click();hide.click();
    check('JS M43: solicitud no reproduce mientras oculto',by('vcPlayerTitle').textContent.includes('pausa automática'));
    show.click();check('JS M43: reanuda únicamente intención vigente',by('vcPlayerTitle').textContent.includes('reproduciendo'));
    by('btnSimReal').click();check('JS M43: vuelve al sensor y reinicia métrica',by('vcStateText').textContent==='document.visibilityState: '+d.visibilityState&&by('vcSwitchCount').textContent==='0'&&by('btnSimReal').getAttribute('aria-pressed')==='true');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M43 viewport '+width,()=>w.innerWidth===width);
      check('JS M43: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  // 31A: un cruce real de media query en Chrome, consulta manual sin incrementar.
  frame.style.width='768px';await go('JAVASCRIPT/Ejercicios/Avanzado/Medios y Visibilidad/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),btn=by('ex31a-check'),out=by('ex31a-out');
    await waitFor('31A sensor inicial',()=>out.textContent.includes('Ancho <=768px: true'));
    btn.focus();btn.click();btn.click();
    check('JS 31A: consulta manual sin transición, foco',out.textContent.includes('ancho 0, movimiento 0, visibilidad 0')&&d.activeElement===btn&&out.getAttribute('role')==='status');
    const probe=w.matchMedia('(max-width: 768px)'), events=[];
    const onChange=e=>events.push({matches:e.matches,trusted:e.isTrusted});
    probe.addEventListener('change',onChange);
    frame.style.width='769px';
    await esperarCambioNativo('31A cruce real',()=>out.textContent.includes('Ancho <=768px: false')&&
      out.textContent.includes('ancho 1, movimiento 0')&&events.length===1&&events[0].matches===false&&events[0].trusted,
      ()=>({width:w.innerWidth,output:out.textContent,matches:probe.matches,events}));
    probe.removeEventListener('change',onChange);
    btn.click();check('JS 31A: cruce real contado una vez',out.textContent.includes('ancho 1, movimiento 0'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('31A viewport '+width,()=>w.innerWidth===width);
      check('JS 31A: práctica sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  // M44: editor opaco, salida literal y navegación de modelo sin modificar la academia.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/11. Historial/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M44 modelo y motor',()=>!!w.AcademySlides&&!!w.appController&&!!by('liveCodeEditor'));
    const slide=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.querySelector('#liveCodeEditor'));
    w.AcademySlides.goToSlide(slide+1);
    const editor=by('liveCodeEditor'),run=by('btnRunEditorCode'),out=by('consoleLogsContainer');
    const originalUrl=w.location.href, originalLength=w.history.length, originalLog=w.console.log, originalState=JSON.stringify(w.history.state);
    editor.value='console.log("<\/script><b>literal</b>");try{void parent.document.body;console.log("acceso inesperado")}catch(e){console.log("aislado:"+e.name)}try{globalThis.localStorage.getItem("js_progress")}catch(e){console.log("progreso:"+e.name)}window.history.pushState(false,"","?vista=prueba");console.log("estado:"+window.history.state);setTimeout(()=>console.log("async listo"),30);';
    run.focus();run.click();
    await esperarCambioNativo('M44 salida aislada',()=>out.textContent.includes('async listo'),()=>({output:out.textContent,frame:!!d.querySelector('iframe[title="Ejecución aislada del modelo de historial"]')}));
    check('JS M44: sandbox, texto literal, salida asíncrona y foco',out.textContent.includes('<\/script><b>literal</b>')&&
      out.textContent.includes('aislado:SecurityError')&&out.textContent.includes('progreso:SecurityError')&&out.textContent.includes('estado:false')&&!out.querySelector('b')&&
      d.activeElement===run&&editor.getAttribute('aria-label')&&out.getAttribute('role')==='log'&&
      d.querySelector('iframe[title="Ejecución aislada del modelo de historial"]').getAttribute('sandbox')==='allow-scripts');
    check('JS M44: editor no modifica URL, pila, estado ni consola principal',w.location.href===originalUrl&&
      w.history.length===originalLength&&JSON.stringify(w.history.state)===originalState&&w.console.log===originalLog);
    // Cada preset se carga desde su selector real. El reto de temporizador exige el resultado final.
    const select=by('codePresetSelect');
    for(const [preset,expected] of [['preset-hist-1','?vista=detalle'],['preset-hist-2','?pagina=3'],
      ['preset-hist-3','?seccion=catalogo'],['preset-hist-4','?filtro=laptops-gaming'],
      ['preset-hist-5','POPSTATE DISPARADO'],['preset-hist-6','Renderizando Inicio'],
      ['preset-ex-hist1','?page=3'],['preset-ex-hist2','Filtro aplicado: javascript'],['preset-ex-hist3','Restaurando Checkout al Paso: 2']]){
      select.value=preset;select.dispatchEvent(new w.Event('change'));run.click();
      await esperarCambioNativo('M44 preset '+preset,()=>out.textContent.includes(expected)&&out.textContent.includes('Fin de la ejecución síncrona'),
        ()=>({preset,output:out.textContent}));
      check('JS M44: ejecuta '+preset,!out.querySelector('.error-line'));
    }
    // Las ayudas de retos usan su atributo real y el control de selección conserva el valor.
    const reto=d.querySelector('[data-load-preset="preset-ex-hist2"]');reto.click();
    check('JS M44: reto carga su preset en editor',select.value==='preset-ex-hist2'&&editor.value.includes('filtrarConDebounce'));
    editor.value='console.log("atajo ejecutado")';editor.focus();
    editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
    await esperarCambioNativo('M44 atajo editor',()=>out.textContent.includes('atajo ejecutado'),()=>({output:out.textContent}));
    check('JS M44: Ctrl+Enter ejecuta sin perder foco',d.activeElement===editor);
    const savedState=w.history.state;
    try {
      w.history.replaceState({literal:'<b>estado</b>'},'',originalUrl);
      by('btnTestHistoryState').click();
      check('JS M44: estado real se muestra como texto',by('historyStateResult').textContent.includes('<b>estado</b>')&&!by('historyStateResult').querySelector('b'));
    } finally { w.history.replaceState(savedState,'',originalUrl); }
    by('btnClearConsole').click();
    check('JS M44: limpiar retira marco y resultado',!d.querySelector('iframe[title="Ejecución aislada del modelo de historial"]')&&out.textContent==='');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M44 viewport '+width,()=>w.innerWidth===width);
      check('JS M44: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  // 31B utiliza History API real bajo HTTP; el ejercicio no exige dependencias externas.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/index.html?extra=1#marca');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),out=by('ex31b-out');
    const resumen=d.querySelector('[data-ex31b-view="resumen"]'),detalle=d.querySelector('[data-ex31b-view="detalle"]');
    const originalPath=w.location.pathname, originalHash=w.location.hash;
    resumen.focus();resumen.click();
    check('JS 31B: push conserva ruta, query, hash, foco y estado',w.location.pathname===originalPath&&
      new w.URL(w.location.href).searchParams.get('extra')==='1'&&w.location.hash===originalHash&&
      w.history.state.vista==='resumen'&&out.textContent.includes('Vista activa: resumen')&&
      resumen.getAttribute('aria-pressed')==='true'&&d.activeElement===resumen);
    // history.length mide la pila conjunta del contexto superior y puede estar saturada
    // por el recorrido de 60 presentaciones. Las claves nativas permiten identificar las entradas
    // de este documento sin asumir un incremento de la longitud global.
    const currentKey=()=>w.navigation?.currentEntry?.key;
    const resumenKey=currentKey();
    const length=w.history.length;resumen.click();by('ex31b-replace').click();
    check('JS 31B: repetición y replace conservan entrada y longitud',!!resumenKey&&currentKey()===resumenKey&&w.history.length===length&&
      out.textContent.includes('Entrada reemplazada')&&w.history.state.vista==='resumen');
    detalle.click();
    const detalleKey=currentKey(),entries=w.navigation?.entries()||[];
    check('JS 31B: segunda navegación crea otra entrada nativa',!!detalleKey&&detalleKey!==resumenKey&&
      entries.some(e=>e.key===resumenKey)&&entries.some(e=>e.key===detalleKey)&&
      out.textContent.includes('Entrada añadida')&&w.history.state.vista==='detalle',
      JSON.stringify({length,actual:w.history.length,resumenKey,detalleKey,entries:entries.map(e=>e.key),output:out.textContent}));
    const events=[];const listener=e=>events.push({trusted:e.isTrusted,state:e.state});
    w.addEventListener('popstate',listener);
    // Traversal real a la entrada conocida: evita que una pila conjunta o un iframe de otro
    // módulo anterior lleven al runner a otra página. No se fabrican eventos.
    let traversalError='';
    if(resumenKey&&detalleKey!==resumenKey)w.navigation.traverseTo(resumenKey).finished.catch(e=>{traversalError=String(e);});
    await esperarCambioNativo('31B popstate nativo',()=>events.length===1&&events[0].trusted&&
      events[0].state?.vista==='resumen'&&out.textContent.includes('Vista activa: resumen')&&currentKey()===resumenKey,
      ()=>({url:w.location.href,output:out.textContent,events,current:currentKey(),resumenKey,detalleKey,traversalError}));
    w.removeEventListener('popstate',listener);
    check('JS 31B: restaura vista por URL y anuncia popstate',out.textContent.includes('Navegación restaurada')&&
      resumen.getAttribute('aria-pressed')==='true'&&detalle.getAttribute('aria-pressed')==='false'&&out.getAttribute('role')==='status');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('31B viewport '+width,()=>w.innerWidth===width);
      check('JS 31B: práctica sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  frame.style.width='1366px';
  // M45: pruebas de geolocalización sin solicitar ubicación personal a CI.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/12. Geolocalization/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const slideFor=id=>[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.querySelector('#'+id))+1;
    await waitFor('M45 motor y editor',()=>!!w.AcademySlides&&!!by('geoSimulationScenario'));
    w.AcademySlides.goToSlide(slideFor('liveCodeEditor'));
    const editor=by('liveCodeEditor'),run=by('btnRunEditorCode'),out=by('consoleLogsContainer'),select=by('codePresetSelect'),scenario=by('geoSimulationScenario');
    editor.value='console.log("<\/script><b>literal</b>");try{void parent.document.body}catch(e){console.log("aislado:"+e.name)}try{localStorage.getItem("progreso")}catch(e){console.log("storage:"+e.name)}navigator.geolocation.getCurrentPosition(p=>console.log("lat:"+p.coords.latitude),e=>console.log(e.code));';
    // Este literal se serializa por el runner dentro de HTML; evita introducir un cierre de script sin escapar.
    scenario.value='success';const original=w.console.log;
    run.focus();run.click();
    await esperarCambioNativo('M45 simulación aislada',()=>out.textContent.includes('lat:4.710989'),()=>({output:out.textContent}));
    const isolated=d.querySelector('iframe[title="Simulación aislada de geolocalización"]');
    check('JS M45: editor aislado y salida literal',!!isolated&&isolated.getAttribute('sandbox')==='allow-scripts'&&
      out.textContent.includes('<\/script><b>literal</b>')&&!out.querySelector('b')&&out.textContent.includes('aislado:SecurityError')&&
      out.textContent.includes('storage:SecurityError')&&w.console.log===original&&d.activeElement===run&&out.getAttribute('role')==='log');
    for(const [key,expected] of [['preset-geo-1','Objeto position completo'],['preset-geo-2','Latitud'],['preset-geo-3','PERMISSION_DENIED'],
      ['preset-geo-4','Precisión obtenida'],['preset-geo-5','enableHighAccuracy'],['preset-geo-6','Enlace al mapa'],
      ['preset-ex-geo1','Latitud'],['preset-ex-geo2','Permiso denegado'],['preset-ex-geo3','Enlace generado']]){
      select.value=key;select.dispatchEvent(new w.Event('change'));run.click();
      await esperarCambioNativo('M45 preset '+key,()=>out.textContent.includes(expected)&&out.textContent.includes('Simulación:'),()=>({key,output:out.textContent}));
      check('JS M45: ejecuta '+key,out.textContent.includes('Simulación:'));
    }
    select.value='preset-geo-3';select.dispatchEvent(new w.Event('change'));
    for(const [key,expected] of [['denied','PERMISSION_DENIED'],['unavailable','POSITION_UNAVAILABLE'],['timeout','TIMEOUT']]){
      scenario.value=key;run.click();
      await esperarCambioNativo('M45 error '+key,()=>out.textContent.includes(expected),()=>({output:out.textContent}));
      check('JS M45: escenario '+key,out.textContent.includes(expected));
    }
    const reto=d.querySelector('[data-load-preset="preset-ex-geo2"]');reto.click();
    check('JS M45: reto y escenario vinculados',select.value==='preset-ex-geo2'&&scenario.value==='denied'&&editor.value.includes('switch'));
    editor.value='console.log("atajo")';editor.focus();editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
    await esperarCambioNativo('M45 atajo',()=>out.textContent.includes('atajo'),()=>({output:out.textContent}));
    check('JS M45: atajo conserva foco',d.activeElement===editor);
    by('btnClearConsole').click();check('JS M45: limpiar elimina marco',!d.querySelector('iframe[title="Simulación aislada de geolocalización"]'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M45 viewport '+width,()=>w.innerWidth===width);
      check('JS M45: editor sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
    frame.style.width='1366px';
    w.AcademySlides.goToSlide(slideFor('labEditor'));
    const labPresets=[...d.querySelectorAll('.lab-presets .preset-btn')];
    labPresets[1].click();
    await waitFor('M45 diagnóstico de laboratorio',()=>by('labEditor').value.includes('Permiso denegado: ingresar ciudad manualmente'));
    check('JS M45: laboratorio tiene alternativa reproducible',labPresets.length===2&&by('labPreview').getAttribute('sandbox')==='allow-scripts');
    // Sustitución explícita del proveedor nativo; se prueba el ciclo de vida de UI, no hardware.
    const pending=[],watches=[],clears=[],native=Object.getOwnPropertyDescriptor(w.navigator,'geolocation');
    Object.defineProperty(w.navigator,'geolocation',{configurable:true,value:{
      getCurrentPosition(ok,err){pending.push({ok,err});},watchPosition(ok,err){watches.push({ok,err});return watches.length-1;},
      clearWatch(id){clears.push(id);}
    }});
    try {
      w.AcademySlides.goToSlide(slideFor('btnTestGeoLive'));
      const start=by('btnTestWatchLive'),stop=by('btnStopWatchLive'),status=by('geoLiveStatusText'),pos={coords:{latitude:4,longitude:5,accuracy:10}};
      start.click();start.click();
      check('JS M45: solo un watch, foco al detener',watches.length===1&&start.disabled&&d.activeElement===stop);
      watches[0].ok(pos);check('JS M45: el callback actualiza métricas',by('metricLat').textContent==='4.000000°');
      stop.click();watches[0].ok({coords:{latitude:99,longitude:1,accuracy:1}});
      check('JS M45: detener invalida callback y restaura foco',clears.length===1&&clears[0]===0&&status.textContent.includes('detenido')&&d.activeElement===start);
      by('btnTestGeoLive').click();by('btnTestGeoLive').click();pending[1].ok(pos);pending[0].err({code:1,message:'<img>'});
      check('JS M45: lectura tardía no reemplaza la nueva',status.textContent==='Posición obtenida.');
      w.AcademySlides.goToSlide(slideFor('btnRunTrackerDemo'));
      by('btnRunTrackerDemo').click();pending[2].err({code:1,message:'denegado'});
      check('JS M45: denegación no muestra ubicación ficticia como real',by('trackerBannerText').textContent.includes('No se obtuvo')&&!by('trackerMapLink').hasAttribute('href'));
      by('btnSimulateTrackerDemo').click();
      check('JS M45: simulación explícita y enlace seguro',by('trackerBannerText').textContent.includes('ficticios')&&
        by('trackerMapLink').href.startsWith('https://www.openstreetmap.org/')&&by('trackerMapLink').rel.includes('noreferrer'));
      w.AcademySlides.goToSlide(slideFor('btnTestGeoLive'));start.click();
      // Se simula pagehide para probar limpieza; no se afirma navegación física o GPS.
      w.dispatchEvent(new w.Event('pagehide'));watches[1].ok(pos);
      check('JS M45: salida elimina seguimiento y datos',clears.length===2&&by('metricLat').textContent==='--.------°'&&!by('trackerMapLink').hasAttribute('href'));
    } finally {
      if(native)Object.defineProperty(w.navigator,'geolocation',native);else delete w.navigator.geolocation;
    }
  }


  // M46: los eventos sintéticos verifican el receptor, no el gesto físico del sistema operativo.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/13. Drag & Drop/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M46 motor y editor',()=>!!w.AcademySlides&&!!by('liveCodeEditor'));
    // Usa el carrusel reconstruido que realmente ve el estudiante. AcademySlides conserva
    // secciones históricas vacías y no puede activar los paneles .jr-doc-slide.
    const showControl=async id=>{
      const target=by(id),pane=target?.closest('.jr-doc-slide');
      if(pane){
        const box=pane.closest('.jr-doc-slides');
        const position=[...box.querySelectorAll('#jrSlidesBody > .jr-doc-slide')].indexOf(pane);
        const index=box.querySelector('.jr-slides-btns [aria-haspopup="dialog"]');
        const dialog=box.querySelector('.jr-slide-index');
        if(position<0||!index||!dialog)throw new Error('M46: índice ausente para '+id);
        index.click();
        await waitFor('M46 índice abierto '+id,()=>dialog.open);
        dialog.querySelectorAll('li button')[position].click();
        await waitFor('M46 lámina activa '+id,()=>pane.classList.contains('active')&&!pane.inert&&pane.getAttribute('aria-hidden')==='false'&&!dialog.open);
        check('JS M46: índice visible selecciona '+id,pane.classList.contains('active')&&!pane.inert);
      }else if(!target?.closest('.jr-card')){
        const position=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.contains(target));
        if(position<0)throw new Error('M46: control sin región '+id);
        w.AcademySlides.goToSlide(position+1);
      }
      await esperarCambioNativo('M46 control visible '+id,()=>target.getClientRects().length>0&&w.getComputedStyle(target).visibility==='visible'&&!target.closest('[inert]'),()=>({id,paneClass:pane?.className,aria:pane?.getAttribute('aria-hidden'),rects:target?.getClientRects().length,visibility:target&&w.getComputedStyle(target).visibility}));
    };
    const dispatch=(target,id,css='')=>{
      const dt=new w.DataTransfer();
      dt.setData('text/plain',id);dt.setData('text/url-pattern',css);
      target.dispatchEvent(new w.DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt}));
    };
    await showControl('demoCuadrado');
    const zone=by('demoCuadrado'),status=by('demoCuadradoStatus');
    dispatch(zone,'<img id="m46-injected">');
    check('JS M46: drop ajeno no crea HTML ni marca éxito',status.textContent.includes('no admitido')&&!d.querySelector('#m46-injected')&&!zone.classList.contains('zona-completada'));
    dispatch(zone,'circulo');
    check('JS M46: receptor admite ID previsto',zone.classList.contains('zona-completada')&&status.textContent.includes('circulo'));
    await showControl('canvas-destino');
    const canvas=by('canvas-destino'),swatches=[...d.querySelectorAll('.textura-swatch')],result=by('texturizerLiveResult');
    check('JS M46: tres alternativas nativas de teclado y toque',swatches.length===3&&swatches.every(s=>s.tagName==='BUTTON'&&s.draggable));
    await waitFor('M46 textura visible',()=>swatches[0].getClientRects().length>0&&w.getComputedStyle(swatches[0]).visibility==='visible');
    swatches[0].focus();
    check('JS M46: textura alcanzable por foco ('+(d.activeElement?.id||d.activeElement?.tagName)+')',d.activeElement===swatches[0]);
    swatches[0].click();
    // Compara la propiedad backgroundImage: el shorthand puede serializarse como vacío si CSS declara subpropiedades.
    const before=canvas.style.backgroundImage;
    check('JS M46: seleccionar aplica textura ('+before+'; '+result.textContent+')',before.length>0&&result.textContent.includes('Selección directa'));
    check('JS M46: selección conserva foco',d.activeElement===swatches[0]);
    dispatch(canvas,'<img id="m46-injected">','url("https://example.invalid/image")');
    check('JS M46: rechaza CSS e identificador ajenos',canvas.style.backgroundImage===before&&result.textContent.includes('no admitida')&&!d.querySelector('#m46-injected'));
    dispatch(canvas,swatches[1].id,'url("https://example.invalid/image")');
    check('JS M46: drop resuelve patrón local, no el del payload',canvas.style.backgroundImage!==before&&!canvas.style.backgroundImage.includes('example.invalid')&&result.textContent.includes('Drop nativo'));
    await showControl('liveCodeEditor');
    const editor=by('liveCodeEditor'),run=by('btnRunEditorCode'),out=by('consoleLogsContainer'),select=by('codePresetSelect');
    editor.value='console.log("<\\/script><b>literal</b>");try{void parent.document.body}catch(e){console.log("aislado:"+e.name)}';
    run.click();
    await esperarCambioNativo('M46 consola aislada',()=>out.textContent.includes('aislado:SecurityError'),()=>({output:out.textContent}));
    check('JS M46: consola literal y marco opaco',out.textContent.includes('<b>literal</b>')&&!out.querySelector('b')&&d.querySelector('iframe[title="Simulación aislada de Drag & Drop"]').getAttribute('sandbox')==='allow-scripts');
    for(const option of select.options){
      select.value=option.value;select.dispatchEvent(new w.Event('change'));run.click();
      await esperarCambioNativo('M46 preset '+option.value,()=>out.textContent.includes('Simulación:'),()=>({output:out.textContent}));
      check('JS M46: ejecuta '+option.value,!out.querySelector('.error-line'));
    }
    const reto=d.querySelector('[data-load-preset="preset-ex-drag3"]');reto.click();
    check('JS M46: reto vinculado y editor etiquetado',select.value==='preset-ex-drag3'&&editor.labels.length===1);
    editor.value='console.log("atajo M46")';editor.focus();
    editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true}));
    await esperarCambioNativo('M46 atajo',()=>out.textContent.includes('atajo M46'),()=>({output:out.textContent}));
    check('JS M46: atajo conserva foco',d.activeElement===editor);
    by('btnClearConsole').click();
    check('JS M46: limpiar elimina el marco',!d.querySelector('iframe[title="Simulación aislada de Drag & Drop"]'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M46 viewport '+width,()=>w.innerWidth===width);
      check('JS M46: editor sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  // Archivo auténtico creado localmente en Chrome, sin acceso a ficheros personales.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/index.html');
  {
    const d=page(),w=browser(),input=d.getElementById('archivoLocal'),result=d.querySelector('.resultado'),status=d.getElementById('estadoArchivo');
    const choose=file=>{
      const dt=new w.DataTransfer();dt.items.add(file);input.files=dt.files;
      input.dispatchEvent(new w.Event('change',{bubbles:true}));
    };
    const txt=(text,name='prueba.txt')=>new w.File([text],name,{type:'text/plain'});
    input.focus();
    choose(txt('<b>literal</b>'));
    await esperarCambioNativo('M46 FileReader texto',()=>result.textContent==='<b>literal</b>',()=>({status:status.textContent,result:result.textContent}));
    check('JS M46 FileReader: lectura literal, foco y progreso accesible',!result.querySelector('b')&&d.activeElement===input&&d.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')==='100');
    choose(txt('anterior'));choose(txt('último'));
    await esperarCambioNativo('M46 última selección',()=>result.textContent==='último',()=>({status:status.textContent,result:result.textContent}));
    check('JS M46 FileReader: solo la última lectura actualiza',result.textContent==='último');
    choose(txt(''));
    check('JS M46 FileReader: vacío rechazado',result.textContent.includes('vacío')&&d.querySelector('[role="progressbar"]').getAttribute('aria-valuenow')==='0');
    choose(new w.File(['x'],'archivo.bin',{type:'application/octet-stream'}));
    check('JS M46 FileReader: MIME no admitido',result.textContent.includes('no admitido'));
    const bytes=Uint8Array.from(w.atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aTfsAAAAASUVORK5CYII='),c=>c.charCodeAt(0));
    const revoked=[],revoke=w.URL.revokeObjectURL;
    w.URL.revokeObjectURL=url=>{revoked.push(url);revoke.call(w.URL,url);};
    try{
      choose(new w.File([bytes],'pixel.png',{type:'image/png'}));
      await esperarCambioNativo('M46 imagen local',()=>!!result.querySelector('img')&&result.querySelector('img').complete&&result.querySelector('img').naturalWidth===1,()=>({status:status.textContent,result:result.textContent}));
      const url=result.querySelector('img').src;
      check('JS M46 FileReader: imagen local decodificada',url.startsWith('blob:')&&result.querySelector('img').alt==='pixel.png');
      choose(txt('otra'));
      await esperarCambioNativo('M46 revoca URL',()=>result.textContent==='otra',()=>({status:status.textContent,result:result.textContent}));
      check('JS M46 FileReader: revoca URL al reemplazar',revoked.includes(url));
    } finally {w.URL.revokeObjectURL=revoke;}
    const dt=new w.DataTransfer();dt.items.add(txt('soltado'));
    d.querySelector('.zona-arrastre').dispatchEvent(new w.DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt}));
    await esperarCambioNativo('M46 FileReader drop',()=>result.textContent==='soltado',()=>({status:status.textContent,result:result.textContent}));
    check('JS M46 FileReader: selector y drop comparten procesamiento',result.textContent==='soltado');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M46 ejercicio viewport '+width,()=>w.innerWidth===width);
      check('JS M46: lector sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  // M47: laboratorio usa FileReader del navegador con datos de memoria; no es acceso al disco personal.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/14. File Reader/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M47 controlador',()=>!!w.appController&&!!w.AcademySlides);
    const ctrl=w.appController;
    // Usa el carrusel reconstruido que realmente ve el estudiante. AcademySlides conserva
    // secciones históricas vacías y no puede activar los paneles .jr-doc-slide.
    const showControl=async id=>{
      const target=by(id),pane=target?.closest('.jr-doc-slide');
      if(pane){
        const box=pane.closest('.jr-doc-slides');
        const position=[...box.querySelectorAll('#jrSlidesBody > .jr-doc-slide')].indexOf(pane);
        const index=box.querySelector('.jr-slides-btns [aria-haspopup="dialog"]');
        const dialog=box.querySelector('.jr-slide-index');
        if(position<0||!index||!dialog)throw new Error('M47: índice ausente para '+id);
        index.click();
        await waitFor('M47 índice abierto '+id,()=>dialog.open);
        dialog.querySelectorAll('li button')[position].click();
        await waitFor('M47 lámina activa '+id,()=>pane.classList.contains('active')&&!pane.inert&&pane.getAttribute('aria-hidden')==='false'&&!dialog.open);
        check('JS M47: índice visible selecciona '+id,pane.classList.contains('active')&&!pane.inert);
      }else if(!target?.closest('.jr-card')){
        const position=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.contains(target));
        if(position<0)throw new Error('M47: control sin región '+id);
        w.AcademySlides.goToSlide(position+1);
      }
      await esperarCambioNativo('M47 control visible '+id,()=>target.getClientRects().length>0&&w.getComputedStyle(target).visibility==='visible'&&!target.closest('[inert]'),()=>({id,paneClass:pane?.className,aria:pane?.getAttribute('aria-hidden'),rects:target?.getClientRects().length,visibility:target&&w.getComputedStyle(target).visibility}));
    };
    const txt=(data,name='prueba.txt')=>new w.File([data],name,{type:'text/plain'});
    const choose=(input,file)=>{
      const dt=new w.DataTransfer();dt.items.add(file);input.files=dt.files;
      input.dispatchEvent(new w.Event('change',{bubbles:true}));
    };
    await showControl('dropZoneText');
    const zone=by('dropZoneText'),textInput=by('inputLocalText');
    let pickerRequests=0;const nativeClick=textInput.click;
    try{ textInput.click=()=>{pickerRequests++;}; zone.focus();zone.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
      check('JS M47: alternativa de teclado conserva el foco',pickerRequests===1&&d.activeElement===zone);
    }finally{textInput.click=nativeClick;}
    choose(textInput,txt('anterior'));
    choose(by('inputLocalText'),txt('último'));
    await esperarCambioNativo('M47 última lectura',()=>by('textViewerResult').textContent==='último',()=>({output:by('textViewerResult').textContent}));
    ctrl.readTextFile(txt('tardío'));by('btnLoadDemoText').click();
    check('JS M47: el demo reemplaza una lectura anterior',by('textReadStatus').textContent.includes('demo'));
    await showControl('inputMainDrop');
    const dropOut=by('dropZoneResultBox');
    choose(by('inputMainDrop'),txt('<img id="m47-inyectado">','<img id="m47-nombre">'));
    await esperarCambioNativo('M47 texto local',()=>dropOut.querySelector('pre')?.textContent.includes('m47-inyectado'),()=>({output:dropOut.textContent}));
    check('JS M47: nombre y contenido se muestran literalmente',!d.querySelector('#m47-inyectado,#m47-nombre')&&dropOut.textContent.includes('m47-nombre')&&dropOut.querySelector('pre').textContent.includes('<img'));
    await showControl('btnSelectMultipleFiles');
    ctrl.handleMultipleFilesInput([txt('datos','<img id="m47-multi">')]);
    await esperarCambioNativo('M47 lote local',()=>!!d.querySelector('.multifile-item-name'),()=>({output:by('multiFilesListContainer').textContent}));
    check('JS M47: nombre de archivo no se interpreta como marcado',d.querySelector('.multifile-item-name').textContent.includes('m47-multi')&&!d.querySelector('#m47-multi'));
    const inspect=d.querySelector('.btn-inspect-file'),preview=by('multiFilePreviewBox'),close=by('btnCloseMultiPreview');
    inspect.focus();inspect.click();
    check('JS M47: inspección visible y foco de cierre',!preview.hidden&&d.activeElement===close&&preview.textContent.includes('datos'));
    close.click();
    check('JS M47: cierre retira contenido y restaura foco',preview.hidden&&d.activeElement===inspect);
    ctrl.handleMultipleFilesInput([txt('tardío')]);by('btnClearMultiFiles').click();
    await new Promise(resolve=>setTimeout(resolve,80));
    check('JS M47: limpiar no permite reaparecer una lectura antigua',!d.querySelector('.multifile-card-item')&&by('multiFilesCount').textContent==='0');
    await showControl('liveCodeEditor');
    const editor=by('liveCodeEditor'),out=by('consoleLogsContainer'),run=by('btnRunEditorCode'),select=by('codePresetSelect');
    editor.value='const r=new FileReader();r.onload=()=>console.log(r.result);r.readAsText(new Blob(["<b>literal</b>"]));try{void parent.document.body}catch(e){console.log("aislado:"+e.name)}';
    run.click();
    await esperarCambioNativo('M47 lectura asíncrona en sandbox',()=>out.textContent.includes('<b>literal</b>')&&out.textContent.includes('aislado:SecurityError'),()=>({output:out.textContent}));
    check('JS M47: salida asíncrona literal y editor aislado',!out.querySelector('b')&&d.querySelector('iframe[title="Laboratorio aislado de FileReader"]').getAttribute('sandbox')==='allow-scripts');
    for(const [preset,expected] of [['preset-file-1','Ciclo de vida'],['preset-file-2','Imagen convertida'],['preset-file-3','Archivo 3'],['preset-file-4','Función de dropzone'],['preset-file-5','Lectura completada'],['preset-file-6','Evento \'abort\''],['preset-ex-file1','JSON válido'],['preset-ex-file2','Tipo de archivo no admitido'],['preset-ex-file3','Lectura concluida']]){
      select.value=preset;select.dispatchEvent(new w.Event('change'));run.click();
      await esperarCambioNativo('M47 '+preset,()=>out.textContent.includes(expected),()=>({output:out.textContent,selected:select.value}));
      check('JS M47: preset '+preset,out.textContent.includes(expected));
    }
    by('btnClearConsole').click();
    check('JS M47: limpiar elimina el marco',!d.querySelector('iframe[title="Laboratorio aislado de FileReader"]'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M47 viewport '+width,()=>w.innerWidth===width);
      check('JS M47: editor sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  // M48: prueba de píxeles reales; eventos de puntero sintéticos no certifican captura física.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/15. Canvas/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M48 lienzo en tarjeta visible',()=>!!by('canvasLab')?.closest('.jr-card')&&by('canvasLab').getClientRects().length>0);
    const canvas=by('canvasLab'),ctx=canvas.getContext('2d'),color=by('cvColor'),width=by('cvWidth'),status=by('cvActionStatus');
    const rgba=(x,y)=>Array.from(ctx.getImageData(x,y,1,1).data);
    const red=p=>p[0]>240&&p[1]<20&&p[2]<20&&p[3]>200;
    const green=p=>p[0]<20&&p[1]>240&&p[2]<20&&p[3]>200;
    by('btnClearCanvas').click();
    check('JS M48: limpiar borra píxeles, status visible',rgba(90,50)[3]===0&&status.textContent.includes('limpiado')&&status.getAttribute('role')==='status');
    color.value='#ff0000';width.value='6';
    const submit=by('btnDrawSegment');submit.focus();submit.click();
    check('JS M48: segmento por formulario nativo, píxel y foco',red(rgba(90,50))&&d.activeElement===submit&&status.textContent.includes('(160, 80)'));
    by('cvX2').value='760';check('JS M48: coordenada fuera del bitmap no es válida',!by('cvLineForm').checkValidity());by('cvX2').value='160';
    by('btnClearCanvas').click();
    const dispatch=(type,x,y,id=11,primary=true,target=canvas)=>{
      const r=canvas.getBoundingClientRect(),style=w.getComputedStyle(canvas);
      const l=parseFloat(style.borderLeftWidth)||0,t=parseFloat(style.borderTopWidth)||0;
      const rw=r.width-l-(parseFloat(style.borderRightWidth)||0),rh=r.height-t-(parseFloat(style.borderBottomWidth)||0);
      target.dispatchEvent(new w.PointerEvent(type,{bubbles:true,cancelable:true,pointerId:id,isPrimary:primary,button:0,clientX:r.left+l+x*rw/canvas.width,clientY:r.top+t+y*rh/canvas.height}));
    };
    dispatch('pointerdown',60,100);dispatch('pointermove',160,100);
    color.value='#00ff00';dispatch('pointermove',260,100);
    check('JS M48: segmentos nuevos no repintan el anterior',red(rgba(100,100))&&green(rgba(200,100)));
    dispatch('pointerdown',300,200,22,false);dispatch('pointermove',400,200,22,false);
    check('JS M48: ignora puntero secundario',rgba(350,200)[3]===0);
    dispatch('pointercancel',260,100,11,true,w);dispatch('pointermove',360,100);
    check('JS M48: cancelar impide prolongar trazo',rgba(330,100)[3]===0&&status.textContent.includes('Trazo terminado'));
    dispatch('pointerdown',60,150);by('btnClearCanvas').click();dispatch('pointermove',160,150);
    check('JS M48: limpiar también invalida puntero anterior',rgba(100,150)[3]===0&&rgba(100,100)[3]===0);
    by('btnDrawRect').click();check('JS M48: botón figura genera píxeles y describe acción',status.textContent.includes('fillRect')&&ctx.getImageData(0,0,canvas.width,canvas.height).data.some((v,i)=>i%4===3&&v>0));
    for(const viewWidth of [320,375,390,768,1024,1366,1920]){
      frame.style.width=viewWidth+'px';await waitFor('M48 viewport '+viewWidth,()=>w.innerWidth===viewWidth);
      check('JS M48: lienzo y controles adaptables a '+viewWidth,d.documentElement.scrollWidth<=viewWidth+1&&canvas.getBoundingClientRect().width<=viewWidth&&w.getComputedStyle(canvas).touchAction==='none');
    }
  }

  // M49: comprobar que cargar el módulo y ejecutar clear() en el editor no borran
  // valores reales de otros componentes. Se usan claves ficticias y se restauran al final.
  frame.style.width='1366px';
  {
    const marker='academy.m49.verificacion.no-borrar';
    const previous={local:browser().localStorage.getItem(marker),session:browser().sessionStorage.getItem(marker)};
    browser().localStorage.setItem(marker,'progreso de prueba');
    browser().sessionStorage.setItem(marker,'sesión de prueba');
    try {
      await go('JAVASCRIPT/Avanzado/16. Local Storage/index.html');
      const d=page(),w=browser(),by=id=>d.getElementById(id);
      await waitFor('M49 plantilla y modelo',()=>!!w.AcademyStorageModel&&!!by('jrSlideInd')&&!!by('liveCodeEditor')?.closest('.jr-card'));
      check('JS M49: abrir la presentación preserva Storage local y de sesión',w.localStorage.getItem(marker)==='progreso de prueba'&&w.sessionStorage.getItem(marker)==='sesión de prueba');
      const showControl=async id=>{
        const target=by(id),pane=target.closest('.jr-doc-slide');
        if(pane){
          const box=pane.closest('.jr-doc-slides'),pos=[...box.querySelectorAll('#jrSlidesBody > .jr-doc-slide')].indexOf(pane);
          const index=box.querySelector('.jr-slides-btns [aria-haspopup="dialog"]'),dialog=box.querySelector('.jr-slide-index');
          index.click();await waitFor('M49 índice '+id,()=>dialog.open);
          dialog.querySelectorAll('li button')[pos].click();
          await waitFor('M49 lámina '+id,()=>pane.classList.contains('active')&&!pane.inert&&!dialog.open);
        }
        await waitFor('M49 control visible '+id,()=>target.getClientRects().length>0&&!target.closest('[inert]'));
        return target;
      };
      const nameKey='academy.js.m49.demo.nombre',oldName=w.localStorage.getItem(nameKey);
      const sessionKey='academy.js.m49.demo.usuario_demo',oldSession=w.sessionStorage.getItem(sessionKey);
      try{
        const intro=await showControl('btnTestStorageIntro');intro.focus();intro.click();
        check('JS M49: escritura nativa con clave propia y foco',w.localStorage.getItem(nameKey)==='Fredy'&&by('testStorageIntroStatus').textContent.includes('API nativa')&&d.activeElement===intro);
        const methods=await showControl('btnCheckStorageMethods');methods.click();
        check('JS M49: set/get/remove nativos y clear solo del modelo',by('storageMethodsResult').textContent.includes('getItem = null')&&by('storageMethodsResult').textContent.includes('length = 0')&&w.sessionStorage.getItem(sessionKey)===null&&w.sessionStorage.getItem(marker)==='sesión de prueba');
        await showControl('btnTestStorageIntro');
        // Error controlado de cuota solo para la clave de esta demo; nunca llena el disco.
        const oldSet=w.Storage.prototype.setItem;
        try{
          w.Storage.prototype.setItem=function(k,v){if(k===nameKey)throw new w.DOMException('cuota de prueba','QuotaExceededError');return oldSet.call(this,k,v);};
          intro.click();
          check('JS M49: cuota denegada no anuncia persistencia',by('console-output-1').textContent.includes('QuotaExceededError')&&by('testStorageIntroStatus').textContent.includes('No se pudo'));
        }finally{w.Storage.prototype.setItem=oldSet;}
        // Otro documento del mismo origen observa el evento real; quien publica no lo recibe.
        const receiver=d.createElement('iframe');receiver.hidden=true;d.body.append(receiver);
        const received=[],self=[];const onSelf=e=>{if(e.key===nameKey)self.push(e);};
        w.addEventListener('storage',onSelf);
        try{
          receiver.contentWindow.addEventListener('storage',e=>received.push(e));
          w.localStorage.setItem(nameKey,'evento M49');
          await esperarCambioNativo('M49 evento nativo de otro documento',()=>received.some(e=>e.key===nameKey&&e.newValue==='evento M49'),()=>({events:received.map(e=>e.key)}));
          check('JS M49: storage entrega valores al otro documento, no al escritor',received.some(e=>e.key===nameKey&&e.oldValue==='Fredy'&&e.newValue==='evento M49')&&self.length===0);
        }finally{w.removeEventListener('storage',onSelf);receiver.remove();}
      }finally{
        if(oldName===null)w.localStorage.removeItem(nameKey);else w.localStorage.setItem(nameKey,oldName);
        if(oldSession===null)w.sessionStorage.removeItem(sessionKey);else w.sessionStorage.setItem(sessionKey,oldSession);
      }
      const editor=await showControl('liveCodeEditor'),out=by('consoleLogsContainer'),run=by('btnRunEditorCode'),select=by('codePresetSelect');
      editor.focus();editor.value='localStorage.setItem("x",1);sessionStorage.setItem("y",2);localStorage.clear();sessionStorage.clear();console.log(localStorage.length,sessionStorage.length,"<b>literal M49</b>");try{void parent.document.body}catch(e){console.log("aislado:"+e.name)}try{window.localStorage.clear()}catch(e){console.log("Storage nativo:"+e.name)}';
      editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
      await esperarCambioNativo('M49 editor aislado',()=>out.textContent.includes('0 0 <b>literal M49</b>')&&out.textContent.includes('Storage nativo:SecurityError'),()=>({output:out.textContent}));
      check('JS M49: Ctrl+Enter, origin opaco, texto literal y claves reales intactas',d.activeElement===editor&&out.textContent.includes('aislado:SecurityError')&&!out.querySelector('b')&&d.querySelector('iframe[title="Laboratorio aislado de Web Storage"]').getAttribute('sandbox')==='allow-scripts'&&w.localStorage.getItem(marker)==='progreso de prueba'&&w.sessionStorage.getItem(marker)==='sesión de prueba');
      for(const [preset,expected] of [['preset-storage-1','Fredy'],['preset-storage-2','0 elementos'],['preset-storage-3','[object Object]'],['preset-storage-4','La aplicación continúa'],['preset-storage-5','boolean'],['preset-storage-6','Paso 2 de 3'],['preset-ex-storage1','xyz123'],['preset-ex-storage2','Historial recuperado'],['preset-ex-storage3','Idioma cargado']]){
        select.value=preset;select.dispatchEvent(new w.Event('change'));run.click();
        await esperarCambioNativo('M49 '+preset,()=>out.textContent.includes(expected),()=>({output:out.textContent,selected:select.value}));
        check('JS M49: preset '+preset,out.textContent.includes('Simulación')&&out.textContent.includes(expected)&&!out.querySelector('.error-line'));
      }
      const solution=await showControl('btnRestartPresentation');
      const toggle=d.querySelector('[data-sol="sol-storage-1"]'),box=by('sol-storage-1');
      toggle.click();check('JS M49: solución abierta y anunciada',!box.hidden&&box.getClientRects().length>0&&toggle.getAttribute('aria-expanded')==='true');
      toggle.click();check('JS M49: solución cerrada y fuera del foco',box.hidden&&toggle.getAttribute('aria-expanded')==='false');
      d.querySelector('[data-load-preset="preset-ex-storage1"]').click();
      check('JS M49: reto lleva al editor visible y selecciona el preset',d.activeElement===editor&&select.value==='preset-ex-storage1');
      by('btnClearConsole').click();
      check('JS M49: limpiar elimina solo la ejecución vigente',!d.querySelector('iframe[title="Laboratorio aislado de Web Storage"]')&&w.localStorage.getItem(marker)==='progreso de prueba'&&w.sessionStorage.getItem(marker)==='sesión de prueba');
      solution.click();await waitFor('M49 vuelta a inicio',()=>by('jrPrevBtn').disabled);
      check('JS M49: volver a inicio controla el carrusel reconstruido',by('jrPrevBtn').disabled);
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M49 viewport '+width,()=>w.innerWidth===width);
        check('JS M49: editor y portada sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&editor.getBoundingClientRect().width<=width);
      }
      frame.style.width='1366px';
      // Ejercicio 27: se preserva la clave histórica y se distingue el estado temporal.
      const oldLang=w.localStorage.getItem('idioma');w.localStorage.removeItem('idioma');
      try{
        await go('JAVASCRIPT/Ejercicios/Avanzado/Local Storage/index.html');
        const ed=page(),ew=browser(),eb=id=>ed.getElementById(id);
        await waitFor('M49 ejercicio 27',()=>!!eb('estadoStorage')&&ed.querySelector('.en'));
        ed.querySelector('.en').click();
        check('JS M49 ejercicio: inglés persiste, scoped lang y vuelve el foco',ew.localStorage.getItem('idioma')==='en'&&ed.querySelector('.contenido-pagina').lang==='en'&&ed.documentElement.lang==='es'&&ed.activeElement===eb('btnCambiarIdioma'));
        await go('JAVASCRIPT/Ejercicios/Avanzado/Local Storage/index.html');
        const d2=page(),w2=browser(),b2=id=>d2.getElementById(id);
        await waitFor('M49 ejercicio recupera idioma',()=>d2.querySelector('.contenido-pagina')?.lang==='en');
        check('JS M49 ejercicio: recarga conserva elección y no enumera claves ajenas',d2.querySelector('.modal-overlay').hidden&&b2('storageStats').textContent.includes('Claves de esta práctica: 1'));
        b2('btnCambiarIdioma').click();
        check('JS M49 ejercicio: abrir selector lleva foco a opción',d2.activeElement===d2.querySelector('.en'));
        const setter=w2.Storage.prototype.setItem;
        try{
          w2.Storage.prototype.setItem=function(k,v){if(k==='idioma')throw new w2.DOMException('prueba','QuotaExceededError');return setter.call(this,k,v);};
          d2.querySelector('.es').click();
          check('JS M49 ejercicio: fallo de persistencia no impide cambio temporal',d2.querySelector('.contenido-pagina').lang==='es'&&b2('estadoStorage').textContent.includes('No persistido')&&w2.localStorage.getItem('idioma')==='en');
        }finally{w2.Storage.prototype.setItem=setter;}
        b2('btnBorrarStorage').click();
        await waitFor('M49 ejercicio borrar y recargar',()=>page()!==d2&&browser().localStorage.getItem('idioma')===null&&!page().querySelector('.modal-overlay')?.hidden);
        check('JS M49 ejercicio: borrar solo idioma conserva clave ajena',browser().localStorage.getItem(marker)==='progreso de prueba');
      }finally{
        if(oldLang===null)browser().localStorage.removeItem('idioma');else browser().localStorage.setItem('idioma',oldLang);
      }
    }finally{
      if(previous.local===null)browser().localStorage.removeItem(marker);else browser().localStorage.setItem(marker,previous.local);
      if(previous.session===null)browser().sessionStorage.removeItem(marker);else browser().sessionStorage.setItem(marker,previous.session);
    }
  }

  // M50: cookies reales en el host desechable del runner; la cabecera del editor es solo un ejemplo.
  frame.style.width='1366px';
  {
    const moduleRoute='JAVASCRIPT/Avanzado/17. Cookies/index.html';
    const exerciseRoute='JAVASCRIPT/Ejercicios/Avanzado/Uso de Cookies/index.html';
    const foreign='academy_test_ajena_m50';
    const pairs=doc=>Object.fromEntries(doc.cookie.split(';').map(p=>p.trim()).filter(p=>p.includes('=')).map(p=>[p.slice(0,p.indexOf('=')),p.slice(p.indexOf('=')+1)]));
    const set=(doc,k,v,path='/')=>{doc.cookie=k+'='+v+'; Max-Age=300; Path='+path+'; SameSite=Lax';};
    const del=(doc,k,path='/')=>{doc.cookie=k+'=; Max-Age=0; Path='+path+'; SameSite=Lax';};
    // El perfil del runner es temporal. Se conservan los valores observables de las claves de prueba.
    const keys=[foreign,'perfil','usuario','acceptedCookies','cookieAnalytics','cookiePrefs'];
    const old=Object.fromEntries(keys.map(k=>[k,pairs(page())[k]]));
    set(page(),foreign,'ajenaM50');set(page(),'perfil','perfil_original_M50');set(page(),'usuario','usuario_original_M50');
    try{
      await go(moduleRoute);
      const d=page(),w=browser(),by=id=>d.getElementById(id),out=by('ckConsole');
      await waitFor('M50 inspector en práctica visible',()=>!!by('ckConsole')?.closest('.jr-card')&&!!by('jrSlideInd')&&by('ckConsole').getClientRects().length>0);
      const path=w.location.pathname.slice(0,w.location.pathname.lastIndexOf('/')+1);
      try{
        check('JS M50: abrir no altera las cookies genéricas ni muestra ajenas',
          pairs(d).perfil==='perfil_original_M50'&&pairs(d).usuario==='usuario_original_M50'&&pairs(d)[foreign]==='ajenaM50'&&
          !out.textContent.includes('ajenaM50')&&!out.textContent.includes('perfil_original_M50')&&out.textContent.includes('API nativa'));
        const special=by('presetEspecial'),get=by('btnGetCookie'),write=by('btnSetCookie'),remove=by('btnDelCookie');
        special.focus();special.click();
        check('JS M50: codificación nativa y foco',pairs(d).academy_m50_perfil===encodeURIComponent('María José; rol=admin')&&
          out.textContent.includes('Valor observable')&&d.activeElement===special&&out.getAttribute('role')==='status');
        get.click();
        check('JS M50: lectura decodificada conserva punto y coma e igual',out.textContent.includes('Valor leído: María José; rol=admin'));
        by('ckEncode').checked=false;write.click();
        check('JS M50: rechaza caracteres sin codificar, conserva cookie anterior',out.textContent.includes('Valor sin codificar inválido')&&pairs(d).academy_m50_perfil===encodeURIComponent('María José; rol=admin'));
        by('ckEncode').checked=true;by('ckSameSite').value='None';by('ckSecure').checked=false;write.click();
        check('JS M50: SameSite=None sin Secure no anuncia escritura exitosa',out.textContent.includes('SameSite=None requiere Secure'));
        by('ckSameSite').value='Lax';by('ckName').value='tema';by('ckValue').value='';by('ckMaxAge').value='100';write.click();get.click();
        check('JS M50: distingue valor vacío y nombre ausente',pairs(d).academy_m50_tema===''&&out.textContent.includes('Valor leído:')&&!out.textContent.includes('No existe esa clave'));
        by('ckName').value='inexistente';get.click();
        check('JS M50: clave ausente',out.textContent.includes('No existe esa clave'));
        // Un setter silenciosamente bloqueado debe producir un resultado no confirmado.
        const descriptor=Object.getOwnPropertyDescriptor(w.Document.prototype,'cookie');
        if (!descriptor?.get || !descriptor?.set) throw new Error('M50: no se encontró el descriptor de cookie.');
        try{
          Object.defineProperty(d,'cookie',{configurable:true,get(){return descriptor.get.call(this);},set(v){if(!v.startsWith('academy_m50_bloqueo='))descriptor.set.call(this,v);}});
          by('ckName').value='bloqueo';by('ckValue').value='no guardar';write.click();
          check('JS M50: setter bloqueado no finge persistencia',out.textContent.includes('No se verificó')&&pairs(d).academy_m50_bloqueo===undefined);
        }finally{delete d.cookie;}
        by('ckName').value='perfil';by('ckMaxAge').value='0';write.click();
        check('JS M50: Max-Age=0 elimina solo la identidad propia',pairs(d).academy_m50_perfil===undefined&&pairs(d).perfil==='perfil_original_M50'&&pairs(d).academy_m50_tema==='');
        by('ckName').value='tema';remove.click();
        check('JS M50: botón elimina y mantiene las cookies ajenas',pairs(d).academy_m50_tema===undefined&&pairs(d)[foreign]==='ajenaM50');
        by('presetTema').click();by('presetEspecial').click();by('presetBorrar').click();
        check('JS M50: limpieza de presets no toca claves ajenas',!('academy_m50_tema' in pairs(d))&&!('academy_m50_perfil' in pairs(d))&&pairs(d).usuario==='usuario_original_M50');
        check('JS M50: editor en vista aislada no es una cookie',by('labPreview').getAttribute('sandbox')==='allow-scripts'&&by('labEditor').value.includes('Cabecera simulada'));
        for(const width of [320,375,390,768,1024,1366,1920]){
          frame.style.width=width+'px';await waitFor('M50 viewport '+width,()=>w.innerWidth===width);
          check('JS M50: inspector sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&by('ckConsole').getBoundingClientRect().width<=width);
        }
        // Deja una cookie de ruta para verificar que el ejercicio no la recibe.
        by('presetTema').click();
        frame.style.width='1366px';
        // Limpiar exclusivamente las tres claves de la actividad antes de iniciar esta prueba.
        for(const k of ['acceptedCookies','cookieAnalytics','cookiePrefs'])del(d,k);
        await go(exerciseRoute);
        const e=page(),ew=browser(),eb=id=>e.getElementById(id);
        const modal=eb('cookieModalBg'),accept=eb('accept'),deny=eb('deny'),raw=eb('cookieRaw'),status=eb('cookieStatus');
        await waitFor('M50 ejercicio 30 diálogo',()=>modal.dataset.modalState==='open');
        check('JS M50 ejercicio: ruta, opciones ficticias sin preselección y foco interno',
          pairs(e).academy_m50_tema===undefined&&!eb('chkAnalytics').checked&&!eb('chkPrefs').checked&&
          e.activeElement===accept&&!raw.textContent.includes('ajenaM50')&&modal.getAttribute('role')==='dialog');
        deny.focus();deny.dispatchEvent(new ew.KeyboardEvent('keydown',{key:'Tab',bubbles:true,cancelable:true}));
        check('JS M50 ejercicio: tabulador vuelve a primera opción',e.activeElement===eb('chkAnalytics'));
        eb('chkPrefs').checked=true;accept.click();
        check('JS M50 ejercicio: elección confirmada y foco devuelto',pairs(e).acceptedCookies==='si'&&pairs(e).cookieAnalytics==='0'&&pairs(e).cookiePrefs==='1'&&
          status.textContent.includes('aceptadas')&&e.activeElement===eb('btnReopenModal')&&modal.inert);
        await go(exerciseRoute);
        const e2=page(),w2=browser(),b2=id=>e2.getElementById(id),m2=b2('cookieModalBg');
        await waitFor('M50 ejercicio recupera preferencia',()=>b2('cookieStatus').textContent.includes('aceptadas'));
        check('JS M50 ejercicio: recarga preserva decisión y no abre diálogo',m2.inert&&pairs(e2).cookiePrefs==='1');
        b2('btnReopenModal').click();
        check('JS M50 ejercicio: opciones previamente guardadas',!b2('chkAnalytics').checked&&b2('chkPrefs').checked);
        b2('deny').click();
        check('JS M50 ejercicio: rechazar elimina categorías opcionales',pairs(e2).acceptedCookies==='no'&&pairs(e2).cookieAnalytics==='0'&&pairs(e2).cookiePrefs==='0'&&b2('cookieStatus').textContent.includes('rechazadas'));
        b2('btnReopenModal').click();
        b2('accept').dispatchEvent(new w2.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
        check('JS M50 ejercicio: Escape no modifica preferencia',m2.inert&&pairs(e2).acceptedCookies==='no'&&e2.activeElement===b2('btnReopenModal'));
        const cookieDescriptor=Object.getOwnPropertyDescriptor(w2.Document.prototype,'cookie');
        try {
          Object.defineProperty(e2,'cookie',{configurable:true,get(){return cookieDescriptor.get.call(this);},set(v){if(!v.startsWith('acceptedCookies='))cookieDescriptor.set.call(this,v);}});
          b2('btnReopenModal').click();b2('accept').click();
          check('JS M50 ejercicio: fallo de escritura no se anuncia éxito',b2('cookieStatus').textContent.includes('No se confirmó')&&pairs(e2).acceptedCookies==='no');
        } finally {delete e2.cookie;}
        b2('btnClearCookie').click();
        check('JS M50 ejercicio: borrar selectivo y reabrir',keys.slice(3).every(k=>pairs(e2)[k]===undefined)&&pairs(e2)[foreign]==='ajenaM50'&&m2.dataset.modalState==='open');
        for(const width of [320,375,390,768,1024,1366,1920]){
          frame.style.width=width+'px';await waitFor('M50 ejercicio viewport '+width,()=>w2.innerWidth===width);
          check('JS M50 ejercicio: diálogo sin desbordamiento a '+width,e2.documentElement.scrollWidth<=width+1&&m2.querySelector('.modal').getBoundingClientRect().width<=width);
        }
      } finally {
        // Reingreso a la ruta permite eliminar solo las cookies de prueba con Path del módulo.
        await go(moduleRoute);
        for(const k of ['academy_m50_tema','academy_m50_perfil','academy_m50_bloqueo'])del(page(),k,path);
      }
    }finally{
      for(const k of keys){del(page(),k);if(old[k]!==undefined)set(page(),k,old[k]);}
      frame.style.width='1366px';
    }
  }

  // M51: almacenamiento nativo en el perfil temporal de CI. Las bases de usuario no se tocan.
  frame.style.width='1366px';
  {
    const moduleRoute='JAVASCRIPT/Avanzado/18. IndexedDB/index.html', exerciseRoute='JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html';
    async function operar(w,nombre,storeName,modo,accion){
      const db=await new Promise((resolve,reject)=>{
        const r=w.indexedDB.open(nombre,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(storeName))r.result.createObjectStore(storeName,{autoIncrement:true});};
        r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);
      });
      try{return await new Promise((resolve,reject)=>{
        const tx=db.transaction(storeName,modo),r=accion(tx.objectStore(storeName));
        tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(tx.error||new Error('Abortada'));
      });}finally{db.close();}
    }
    // Si el antiguo script se ejecutara al abrir la lección, modificaría 1 y borraría 2 en BD/nombres.
    await operar(browser(),'BD','nombres','readwrite',s=>s.clear());
    await operar(browser(),'BD','nombres','readwrite',s=>{s.put({nombre:'Marcador uno M51'},1);return s.put({nombre:'Marcador dos M51'},2);});
    await go(moduleRoute);
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M51 dashboard nativo',()=>by('idbConnStatus')?.textContent.includes('Conectado')&&!by('idbBtnAdd').disabled);
    await esperarCambioNativo('M51 dashboard visible',()=>by('idbTableBody').closest('.jr-card')&&by('idbBtnAdd').getClientRects().length>0,()=>({estado:by('idbConnStatus').textContent}));
    const oldConfirm=w.confirm;w.confirm=()=>true;
    const log=by('idbLogTerminal'),name=by('idbInputNombre'),add=by('idbBtnAdd'),body=by('idbTableBody');
    try{
      by('idbBtnClear').click();w.confirm=oldConfirm;await esperarCambioNativo('M51 almacén vacío',()=>by('idbRecordCount').textContent==='0 registros'&&!add.disabled,()=>({log:log.textContent}));
      name.value='<b>literal M51</b>';by('idbInputRol').value='Prueba';add.click();
      await esperarCambioNativo('M51 alta',()=>by('idbRecordCount').textContent==='1 registro'&&!add.disabled,()=>({log:log.textContent}));
      check('JS M51: alta confirmada y dato literal con foco',body.textContent.includes('<b>literal M51</b>')&&!body.querySelector('b')&&log.textContent.includes('Alta confirmada por complete')&&d.activeElement===name);
      body.querySelector('button[aria-label^="Editar registro"]').click();
      check('JS M51: edición de clave existente',name.value==='<b>literal M51</b>'&&add.textContent.includes('Guardar'));
      name.value='Editado M51';add.click();
      await esperarCambioNativo('M51 put confirmado',()=>body.textContent.includes('Editado M51')&&!add.disabled,()=>({log:log.textContent}));
      check('JS M51: put modifica sin duplicar',by('idbRecordCount').textContent==='1 registro'&&log.textContent.includes('Put confirmada por complete'));
      // Provocación controlada de rollback real, no una simulación de cuota.
      const originalAdd=w.IDBObjectStore.prototype.add;
      try{
        w.IDBObjectStore.prototype.add=function(...args){const req=originalAdd.apply(this,args);if(args[0]?.nombre==='ABORTAR M51')req.addEventListener('success',()=>this.transaction.abort());return req;};
        name.value='ABORTAR M51';add.click();
        await esperarCambioNativo('M51 aborto',()=>log.textContent.includes('No se confirmó')&&!add.disabled,()=>({log:log.textContent}));
        check('JS M51: aborto conserva entrada y no añade fila',name.value==='ABORTAR M51'&&by('idbRecordCount').textContent==='1 registro'&&!body.textContent.includes('ABORTAR M51'));
      }finally{w.IDBObjectStore.prototype.add=originalAdd;}
      const records=await operar(w,'BD','nombres','readonly',s=>s.getAll());
      check('JS M51: la lección no modifica BD/nombres del ejercicio',records.length===2&&records[0].nombre==='Marcador uno M51'&&records[1].nombre==='Marcador dos M51');
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M51 viewport '+width,()=>w.innerWidth===width);
        check('JS M51: dashboard sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&by('idbLogTerminal').getBoundingClientRect().width<=width);
      }
      frame.style.width='1366px';
      await go(moduleRoute);
      const r=page(),rw=browser(),rb=id=>r.getElementById(id);
      await esperarCambioNativo('M51 recarga conserva registro',()=>rb('idbTableBody').textContent.includes('Editado M51')&&!rb('idbBtnAdd').disabled,()=>({estado:rb('idbConnStatus').textContent}));
      check('JS M51: recarga real no repuebla ni borra',rb('idbRecordCount').textContent==='1 registro');
      rb('idbTableBody').querySelector('[data-del]').click();
      await esperarCambioNativo('M51 borrado',()=>rb('idbRecordCount').textContent==='0 registros'&&!rb('idbBtnAdd').disabled,()=>({log:rb('idbLogTerminal').textContent}));
      check('JS M51: eliminar tras complete y foco',rb('idbLogTerminal').textContent.includes('Eliminación confirmada por complete')&&r.activeElement===rb('idbBtnRefresh'));
      // Ejercicio 25: la base histórica conserva las filas previas.
      await go(exerciseRoute);
      const e=page(),ew=browser(),eb=id=>e.getElementById(id);
      await esperarCambioNativo('M51 ejercicio 25 conecta',()=>eb('contadorNombres').textContent.startsWith('2 registros')&&!eb('add').disabled,()=>({estado:eb('estadoIdb').textContent}));
      check('JS M51 ejercicio: conserva los dos registros históricos',e.querySelector('.nombres').textContent.includes('Marcador uno M51')&&e.querySelector('.nombres').textContent.includes('Marcador dos M51'));
      eb('name').value='';eb('add').click();check('JS M51 ejercicio: vacío no guarda',eb('name').getAttribute('aria-invalid')==='true');
      eb('name').value='<i>Nombre M51</i>';eb('name').dispatchEvent(new ew.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
      await esperarCambioNativo('M51 ejercicio alta',()=>eb('contadorNombres').textContent.startsWith('3 registros')&&!eb('add').disabled,()=>({estado:eb('estadoIdb').textContent}));
      const fila=[...e.querySelectorAll('.nombre')].find(f=>f.querySelector('h2').textContent==='<i>Nombre M51</i>');
      check('JS M51 ejercicio: texto literal y alta resaltada',!!fila&&!fila.querySelector('i')&&fila.classList.contains('academy-feedback-added')&&e.activeElement===eb('name'));
      const title=fila.querySelector('h2');title.focus();title.textContent='Nombre editado M51';title.dispatchEvent(new ew.Event('input',{bubbles:true}));
      check('JS M51 ejercicio: edición pendiente impide escritura concurrente',eb('add').disabled&&eb('btnLimpiarIdb').disabled&&!fila.querySelector('.guardar-nombre').disabled);
      title.dispatchEvent(new ew.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
      await esperarCambioNativo('M51 ejercicio edición',()=>e.querySelector('.nombres').textContent.includes('Nombre editado M51')&&!eb('add').disabled,()=>({estado:eb('estadoIdb').textContent}));
      check('JS M51 ejercicio: edición confirmada',eb('estadoIdb').textContent.includes('confirmados por complete'));
      eb('buscarNombre').value='Nombre editado';eb('buscarNombre').dispatchEvent(new ew.Event('input',{bubbles:true}));
      check('JS M51 ejercicio: filtro conserva total y coincidencia',eb('contadorNombres').textContent.includes('3 registros')&&eb('contadorNombres').textContent.includes('1 coinciden'));
      await go(exerciseRoute);
      const e2=page(),w2=browser(),b2=id=>e2.getElementById(id);
      await esperarCambioNativo('M51 ejercicio recarga',()=>e2.querySelector('.nombres').textContent.includes('Nombre editado M51')&&!b2('add').disabled,()=>({estado:b2('estadoIdb').textContent}));
      check('JS M51 ejercicio: recarga persiste edición',b2('contadorNombres').textContent.startsWith('3 registros'));
      const row=[...e2.querySelectorAll('.nombre')].find(f=>f.querySelector('h2').textContent==='Nombre editado M51');
      row.querySelector('.delete').click();
      await esperarCambioNativo('M51 ejercicio borrar',()=>b2('contadorNombres').textContent.startsWith('2 registros')&&!b2('add').disabled,()=>({estado:b2('estadoIdb').textContent}));
      check('JS M51 ejercicio: eliminación tras commit conserva otras filas',!e2.querySelector('.nombres').textContent.includes('Nombre editado M51')&&e2.querySelector('.nombres').textContent.includes('Marcador dos M51'));
      // Mantener el control de scroll del documento y verificar que los controles no se recorten dentro de la práctica.
      const demo=e2.querySelector('[data-js-demo="indexed-db"]'), card=demo.querySelector('.contenedor-app');
      const controls=()=>[...card.querySelectorAll('input,button,.nombre h2,.contador-idb')].filter(el=>el.getClientRects().length);
      function comprobarReflujo(width,modo){
        const caja=card.getBoundingClientRect();
        const fuera=controls().map(el=>({el:el.id||el.className||el.tagName,r:el.getBoundingClientRect()}))
          .filter(({r})=>r.width<=0||r.left<caja.left-1||r.right>caja.right+1||r.left< -1||r.right>width+1)
          .map(({el,r})=>({el,left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)}));
        const scroll=e2.documentElement.scrollWidth;
        const valido=scroll<=width+1&&fuera.length===0;
        check('JS M51 ejercicio: sin desbordamiento a '+width+' ('+modo+')'+(valido?'':' '+JSON.stringify({scroll,fuera})),valido);
      }
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M51 ejercicio viewport '+width,()=>w2.innerWidth===width);
        comprobarReflujo(width,'consulta');
      }
      // Un nombre sin espacios es un caso real que no debe expandir Grid ni ocultar sus acciones.
      const editable=e2.querySelector('.nombre h2'), original=editable.textContent;
      editable.focus();editable.textContent='N'.repeat(120);
      editable.dispatchEvent(new w2.Event('input',{bubbles:true}));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M51 ejercicio edición viewport '+width,()=>w2.innerWidth===width);
        comprobarReflujo(width,'edición de nombre largo');
      }
      editable.dispatchEvent(new w2.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
      check('JS M51 ejercicio: cancela borrador largo, conserva datos y foco',editable.textContent===original&&!b2('add').disabled&&e2.activeElement===editable);
    }finally{
      // Solo datos de este entorno desechable. No borrar bases ni usar deleteDatabase.
      await operar(browser(),'BD','nombres','readwrite',s=>s.clear());
      await operar(browser(),'LaboratorioMasterDB','usuarios','readwrite',s=>s.clear());
      frame.style.width='1366px';
    }
  }

  // M52: observador real con raíz explícita, reglas accesibles y ejercicio con catálogo local.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/19. Intersection Observer/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M52 estado inicial',()=>by('ioObserverStatus')?.textContent.includes('Observación nativa'));
    const root=by('ioScrollViewport'),target=by('ioTarget3');
    if(!root.getClientRects().length){
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const indice=panes.findIndex(p=>p.contains(root));
      if(indice>=0) for(let i=0;i<indice;i++)by('jrNextBtn').click();
    }
    await waitFor('M52 marco disponible',()=>root.getClientRects().length>0);
    root.scrollIntoView({block:'center'});root.scrollTop=0;
    check('JS M52: raíz de altura finita y desplazamiento real',root.clientHeight>0&&root.scrollHeight>root.clientHeight);
    by('btnThresh05').focus();by('btnThresh05').click();
    await esperarCambioNativo('M52 muestra inicial',()=>by('ioLogTerminal').textContent.includes('MUESTRA INICIAL · Objetivo #3')&&by('badgeIo3').textContent==='isIntersecting: false',()=>({log:by('ioLogTerminal').textContent,root:root.scrollTop,clientHeight:root.clientHeight,scrollHeight:root.scrollHeight,overflow:w.getComputedStyle(root).overflowY,rect:root.getBoundingClientRect().toJSON(),target:target.getBoundingClientRect().toJSON()}));
    check('JS M52: muestra inicial no es salida, selección y foco',by('btnThresh05').getAttribute('aria-pressed')==='true'&&by('btnThreshArray').getAttribute('aria-pressed')==='false'&&d.activeElement===by('btnThresh05')&&root.tabIndex===0);
    let probeValue=null;
    const probe=new w.IntersectionObserver(es=>{for(const e of es)if(e.target===target)probeValue=e.isIntersecting;},{root,threshold:[0,0.5,1]});
    try{
      probe.observe(target);
      root.scrollTop+=target.getBoundingClientRect().top-root.getBoundingClientRect().top-15;
      await esperarCambioNativo('M52 intersección',()=>probeValue===true&&by('badgeIo3').textContent==='isIntersecting: true',()=>({probeValue,log:by('ioLogTerminal').textContent,scroll:root.scrollTop}));
      check('JS M52: cambio geométrico nativo, no simulado',target.classList.contains('is-visible')&&parseInt(by('ratioText3').textContent,10)>0);
      by('btnResetScroll').click();
      await esperarCambioNativo('M52 salida',()=>probeValue===false&&by('badgeIo3').textContent==='isIntersecting: false',()=>({probeValue,log:by('ioLogTerminal').textContent}));
      check('JS M52: vuelve al inicio y recupera foco',root.scrollTop===0&&d.activeElement===root&&!target.classList.contains('is-visible'));
      by('btnMarginPos').click();check('JS M52: opción de margen y estado',by('btnMarginPos').getAttribute('aria-pressed')==='true'&&by('ioObserverStatus').textContent.includes('40px'));
    }finally{probe.disconnect();}
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M52 viewport '+width,()=>w.innerWidth===width);
      check('JS M52: presentación sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),cards=()=>d.querySelectorAll('.publicaciones .publicacion');
    await esperarCambioNativo('M52 catálogo inicial',()=>cards().length>=5&&!by('lazyLoadMore').disabled,()=>({hud:by('lazyHud').textContent}));
    const initial=cards().length;
    cards()[initial-1].scrollIntoView({block:'center'});
    await esperarCambioNativo('M52 siguiente lote nativo',()=>cards().length>initial,()=>({hud:by('lazyHud').textContent,initial,visible:cards().length}));
    check('JS M52 ejercicio: centinela y contadores reales',by('lazyHud').textContent.includes('Publicaciones: '+cards().length)&&cards().length<=45);
    by('lazyAuto').checked=false;by('lazyAuto').dispatchEvent(new w.Event('change',{bubbles:true}));
    const before=cards().length;by('lazyLoadMore').click();
    await esperarCambioNativo('M52 manual',()=>cards().length===Math.min(45,before+4),()=>({hud:by('lazyHud').textContent}));
    check('JS M52 ejercicio: carga manual acotada',cards().length===Math.min(45,before+4));
    const first=cards()[0],input=first.querySelector('input');
    input.value='<b>literal</b>';first.querySelector('button').click();
    check('JS M52 ejercicio: comentario local literal y foco',first.querySelector('li').textContent==='<b>literal</b>'&&!first.querySelector('li b')&&first.textContent.includes('no se envía')&&d.activeElement===input);
    for(let i=0;i<12&&!by('lazyLoadMore').disabled;i++)by('lazyLoadMore').click();
    check('JS M52 ejercicio: fin exacto sin duplicar lotes',cards().length===45&&d.querySelectorAll('.sin-mas').length===1&&by('lazyLoadMore').disabled&&by('lazyHud').textContent.includes('Lotes: 11'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M52 ejercicio viewport '+width,()=>w.innerWidth===width);
      const r=first.getBoundingClientRect();
      const dentro=[...first.querySelectorAll('input,button')].every(el=>{const b=el.getBoundingClientRect();return b.left>=r.left-1&&b.right<=r.right+1&&b.width>0;});
      check('JS M52 ejercicio: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&dentro);
    }
  }


  // M53: ejecución asíncrona aislada, contrato HTTP reproducible y foco en el atajo.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/20. Apis/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M53 editor preparado',()=>!!by('liveCodeEditor')?.value);
    const editor=by('liveCodeEditor'),select=by('codePresetSelect'),output=by('consoleLogsContainer'),status=by('apiPlaygroundStatus');
    if(!editor.getClientRects().length){
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const index=panes.findIndex(p=>p.contains(editor));
      if(index>=0) for(let i=0;i<index;i++)by('jrNextBtn').click();
    }
    await waitFor('M53 editor visible',()=>editor.getClientRects().length>0);
    async function run(preset){
      select.value=preset;select.dispatchEvent(new w.Event('change',{bubbles:true}));
      by('btnRunEditorCode').click();
      await esperarCambioNativo('M53 '+preset,()=>status.textContent!=='Ejecutando código con red simulada…',()=>({status:status.textContent,logs:output.textContent}));
      check('JS M53: termina '+preset,status.textContent==='Ejecución finalizada');
    }
    await run('preset-api-1');check('JS M53: GET y JSON antes del cierre',output.textContent.includes('Datos JSON recibidos')&&output.textContent.includes('Ana López'));
    await run('preset-api-4');check('JS M53: POST 201 y datos',output.textContent.includes('201 Created')&&output.textContent.includes('Carlos Mendoza'));
    await run('preset-api-5');check('JS M53: HTTP 404 se maneja',output.textContent.includes('404')&&output.textContent.includes('Capturado en catch'));
    await run('preset-api-7');check('JS M53: 204, JSON inválido, 400 y AbortError', ['sin-cuerpo 204 true','json-invalido 200 true','SyntaxError','Cuerpo incorrecto 400','AbortError'].every(s=>output.textContent.includes(s)));
    editor.value="try { parent.document.body.dataset.m53 = 'tocado'; } catch(e) { console.log(e.name); } console.log('<b>literal M53</b>');";
    editor.focus();editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
    await esperarCambioNativo('M53 marco aislado',()=>status.textContent==='Ejecución finalizada',()=>({status:status.textContent,logs:output.textContent}));
    check('JS M53: origen aislado, HTML literal, foco conservado',output.textContent.includes('SecurityError')&&output.textContent.includes('<b>literal M53</b>')&&!output.querySelector('b')&&!d.body.dataset.m53&&d.activeElement===editor);
    editor.value="throw new Error('fallo M53');";by('btnRunEditorCode').click();
    await esperarCambioNativo('M53 excepción',()=>status.textContent==='Error de ejecución',()=>({status:status.textContent,logs:output.textContent}));
    check('JS M53: excepción se anuncia',output.textContent.includes('fallo M53')&&status.getAttribute('role')==='status');
    check('JS M53: marco descartado tras ejecución',!d.querySelector('iframe[title="Entorno aislado del laboratorio de APIs"]'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M53 ancho '+width,()=>w.innerWidth===width);
      check('JS M53: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }


  // M53 complemento: archivos copiados literalmente de la guía, APIs DOM y crypto del navegador.
  // El portapapeles se sustituye por un doble explícito solo aquí; no lee ni escribe el sistema.
  frame.style.width='1366px';
  await go('__m53_complemento__/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const status=by('estado'),output=by('resultado'),field=by('texto'),measure=by('medida'),changes=by('cambio');
    const ready=()=>({medida:measure.textContent,cambio:changes.textContent,estado:status.textContent,resultado:output.textContent});
    await esperarCambioNativo('M53 complemento · observación inicial',()=>/^\d+ px$/.test(measure.textContent),ready);
    const first=Number.parseInt(measure.textContent,10);
    by('lienzo').focus();by('lienzo').click(); // Activación programática sin puntero; no afirma pulsación física.
    check('JS M53 complemento: acción nativa sin puntero y foco',by('puntero').textContent==='Activación sin puntero'&&d.activeElement===by('lienzo'));
    by('lienzo').dispatchEvent(new w.PointerEvent('pointercancel',{pointerId:1,bubbles:true}));
    check('JS M53 complemento: respuesta a cancelación simulada',by('puntero').textContent==='Puntero cancelado');
    by('ancho').click();
    await esperarCambioNativo('M53 complemento · tamaño real',()=>Number.parseInt(measure.textContent,10)===Math.round(first/2),ready);
    check('JS M53 complemento: ResizeObserver nativo y CSS de ancho',d.querySelector('.panel-observado').classList.contains('compacto')&&measure.dataset.compacto==='false');
    frame.style.width='768px';
    await esperarCambioNativo('M53 complemento · umbral de caja',()=>w.innerWidth===768&&measure.dataset.compacto==='true',ready);
    check('JS M53 complemento: la caja compacta se clasifica por medición real',Number.parseInt(measure.textContent,10)<420);
    frame.style.width='1366px';
    await esperarCambioNativo('M53 complemento · recuperar ancho',()=>w.innerWidth===1366&&measure.dataset.compacto==='false',ready);
    by('agregar').click();
    await esperarCambioNativo('M53 complemento · mutación real',()=>changes.textContent==='Registros: 1',ready);
    check('JS M53 complemento: MutationObserver nativo',d.querySelector('.panel-observado').children.length===2);
    measure.textContent='Medición detenida';changes.textContent='Mutaciones detenidas';
    by('desmontar').click();by('ancho').click();by('agregar').click();
    for(let turn=0;turn<4;turn++)await fetch('/__render_tick__',{cache:'no-store'});
    check('JS M53 complemento: desconexión real de ambos observadores',measure.textContent==='Medición detenida'&&changes.textContent==='Mutaciones detenidas'&&d.querySelector('.panel-observado').children.length===3&&status.textContent==='Observación detenida');
    field.value='<b>literal M53</b>';by('mostrar').click();
    check('JS M53 complemento: markup no evaluado',by('vista').textContent===field.value&&!by('vista').querySelector('b'));
    for(const value of ['=1+2','  +1','＝1+2','\ttexto','-1','@dato','a\nb']){
      field.value=value;by('csv').click();
      check('JS M53 complemento: rechazo CSV '+JSON.stringify(value),status.textContent.startsWith('Texto no admitido')&&output.textContent===''&&field.value===value);
    }
    field.value='Ana,"Luis"';by('csv').click();
    check('JS M53 complemento: serializa comillas y separador',output.textContent==='"Ana,""Luis"""');
    field.value='abc';by('hash').click();
    await esperarCambioNativo('M53 complemento · WebCrypto',()=>output.textContent==='ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',ready);
    check('JS M53 complemento: huella SHA256 nativa sin identidad',status.textContent==='Huella calculada, no identidad verificada');
    const original=Object.getOwnPropertyDescriptor(w.navigator,'clipboard');
    let copies=[];
    try{
      Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async value=>{copies.push(value);}}});
      check('JS M53 complemento: no solicita copia al instalar el doble',copies.length===0);
      by('copiar').click();
      await esperarCambioNativo('M53 complemento · copia modelada',()=>status.textContent==='Texto copiado',ready);
      check('JS M53 complemento: copia modelada tras acción',copies.length===1&&copies[0]==='abc');
      Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new w.DOMException('Permiso de prueba denegado','NotAllowedError');}}});
      by('copiar').click();
      await esperarCambioNativo('M53 complemento · denegación modelada',()=>status.textContent.includes('Ctrl+C'),ready);
      check('JS M53 complemento: alternativa de copia modelada y foco',d.activeElement===field&&field.selectionStart===0&&field.selectionEnd===field.value.length&&field.value==='abc'&&status.getAttribute('role')==='status');
    }finally{
      if(original)Object.defineProperty(w.navigator,'clipboard',original);else delete w.navigator.clipboard;
    }
    field.value='abc';by('hash').click();
    await esperarCambioNativo('M53 complemento · huella larga',()=>output.textContent.length===64,ready);
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M53 complemento ancho '+width,()=>w.innerWidth===width);
      check('JS M53 complemento: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  // M54: la interfaz se prueba con inyección explícita de API, sin solicitar permiso real.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/22. Notifications/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M54 laboratorio iniciado',()=>!!by('ntPermissionText')&&!by('ntPermissionText').textContent.includes('Verificando'));
    const status=by('ntLabStatus'),log=by('ntLogTerminal'),simulate=by('btnSimNotif'),request=by('btnRequestPerm'),send=by('btnSendNotif');
    if(!simulate.getClientRects().length){
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const index=panes.findIndex(p=>p.contains(simulate));
      if(index>=0) for(let i=0;i<index;i++)by('jrNextBtn').click();
    }
    await waitFor('M54 controles visibles',()=>simulate.getClientRects().length>0);
    by('ntTitleInput').value='<b>literal M54</b>';simulate.focus();simulate.click();
    check('JS M54: simulación literal sin permiso, foco',log.textContent.includes('<b>literal M54</b>')&&!log.querySelector('b')&&d.activeElement===simulate);
    const original=Object.getOwnPropertyDescriptor(w,'Notification');
    let solicitudes=0,creadas=0,resolve,instancia,fallo=false;
    class Prueba extends w.EventTarget {
      static permission='default';
      static requestPermission(){solicitudes++;return new Promise(r=>{resolve=r;});}
      constructor(title,options){super();creadas++;if(fallo)throw new TypeError('constructor no disponible');this.title=title;this.options=options;instancia=this;}
      close(){this.dispatchEvent(new w.Event('close'));}
    }
    try{
      Object.defineProperty(w,'Notification',{configurable:true,value:Prueba});
      w.dispatchEvent(new w.Event('focus'));
      check('JS M54: estado default habilita solo petición',!request.disabled&&send.disabled);
      request.focus();request.click();request.click();
      check('JS M54: una sola petición pendiente',solicitudes===1&&request.disabled&&send.disabled);
      Prueba.permission='denied';resolve('denied');
      await esperarCambioNativo('M54 permiso denegado',()=>status.textContent.includes('Permiso denegado'),()=>({status:status.textContent}));
      check('JS M54: denegado no insiste, foco alternativo',request.disabled&&send.disabled&&d.activeElement===simulate&&creadas===0);
      Prueba.permission='granted';w.dispatchEvent(new w.Event('focus'));
      check('JS M54: estado concedido habilita envío explícito',request.disabled&&!send.disabled&&creadas===0);
      send.click();check('JS M54: notificación solo tras clic y sin afirmar aparición',creadas===1&&status.textContent.includes('no confirma visualización')&&instancia.title==='<b>literal M54</b>');
      instancia.dispatchEvent(new w.Event('show'));check('JS M54: evento show distinguido',status.textContent.includes('Evento show'));
      instancia.dispatchEvent(new w.Event('error'));check('JS M54: evento error ofrece aviso interno',status.textContent.includes('Evento error'));
      fallo=true;send.click();check('JS M54: fallo de constructor controlado',status.textContent.includes('constructor no disponible')&&status.textContent.includes('aviso interno'));
      Prueba.permission='default';w.dispatchEvent(new w.Event('focus'));request.click();resolve('default');
      await esperarCambioNativo('M54 sin decisión',()=>status.textContent.includes('Solicitud sin decisión'),()=>({status:status.textContent}));
      check('JS M54: default tras cierre de permiso',!request.disabled&&send.disabled&&d.activeElement===request);
      by('btnClearNtLogs').click();check('JS M54: limpieza y estado accesible',log.children.length===1&&status.getAttribute('role')==='status');
    }finally{
      if(original)Object.defineProperty(w,'Notification',original);else delete w.Notification;
      w.dispatchEvent(new w.Event('focus'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M54 viewport '+width,()=>w.innerWidth===width);
      check('JS M54: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }



  // M55: Worker real de archivo, ciclo de vida y respaldo de ejercicio diferenciado.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/23. Web Workers/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M55 controles',()=>!!by('wwIterations'));
    const start=by('btnStartWorker'),cancel=by('btnTerminateWorker'),status=by('wwStatusText'),log=by('wwLogTerminal'),input=by('wwIterations');
    if(!start.getClientRects().length){
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const index=panes.findIndex(p=>p.contains(start));
      if(index>=0) for(let i=0;i<index;i++)by('jrNextBtn').click();
    }
    await waitFor('M55 visible',()=>start.getClientRects().length>0);
    input.value='1000';start.focus();start.click();
    check('JS M55: inicio único y foco en cancelar',start.disabled&&!cancel.disabled&&d.activeElement===cancel);
    by('btnTestUiFluency').click();
    await esperarCambioNativo('M55 respuesta real',()=>!start.disabled,()=>({status:status.textContent,log:log.textContent}));
    check('JS M55: Worker de archivo, 499500 y contador',status.textContent.includes('archivo del mismo origen')&&by('wwWorkerResult').textContent==='499500'&&by('wwUiClicks').textContent==='1');
    input.value='10000000';start.focus();start.click();cancel.click();
    check('JS M55: cancelar antes de recibir y recuperar foco',by('wwWorkerResult').textContent==='Abortado'&&!start.disabled&&cancel.disabled&&d.activeElement===start);
    input.value='-1';start.click();
    check('JS M55: rango inválido no inicia, foco y estado accesible',status.textContent.includes('entero')&&!start.disabled&&cancel.disabled&&d.activeElement===input&&status.getAttribute('role')==='status');
    const descriptor=Object.getOwnPropertyDescriptor(w,'Worker');
    try {
      Object.defineProperty(w,'Worker',{configurable:true,value:class {constructor(){throw new Error('<b>fallo M55</b>');}}});
      input.value='5';start.click();
      check('JS M55: fallo síncrono recupera botones y muestra error literal',!start.disabled&&cancel.disabled&&log.textContent.includes('<b>fallo M55</b>')&&!log.querySelector('b'));
    } finally {
      if(descriptor)Object.defineProperty(w,'Worker',descriptor);else delete w.Worker;
    }
    input.value='0';start.click();
    await esperarCambioNativo('M55 recuperación',()=>!start.disabled,()=>({status:status.textContent,log:log.textContent}));
    check('JS M55: cero válido tras fallo',by('wwWorkerResult').textContent==='0'&&status.textContent.includes('completado'));
    by('btnClearWwLogs').click();check('JS M55: registro limpio',log.children.length===1);
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M55 viewport '+width,()=>w.innerWidth===width);
      check('JS M55: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Workers y XSS/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),start=by('ex31c-run'),out=by('ex31c-out');
    by('ex31c-n').value='50';by('ex31c-tag').value='<b>literal M55</b>';
    start.click();
    await esperarCambioNativo('M55 31C real',()=>!start.disabled,()=>({out:out.textContent}));
    check('JS M55 31C: modo Worker real y texto literal',out.textContent.includes('suma = 328')&&out.textContent.includes('Modo: Worker real')&&out.textContent.includes('<b>literal M55</b>')&&!out.querySelector('b'));
    const descriptor=Object.getOwnPropertyDescriptor(w,'Worker');
    try{
      Object.defineProperty(w,'Worker',{configurable:true,value:class {constructor(){throw new Error('bloqueado');}}});
      by('ex31c-n').value='10';start.click();
      await esperarCambioNativo('M55 31C respaldo',()=>!start.disabled,()=>({out:out.textContent}));
      check('JS M55 31C: respaldo identificado, suma exacta',out.textContent.includes('suma = 17')&&out.textContent.includes('Respaldo síncrono (no Worker)'));
    }finally{if(descriptor)Object.defineProperty(w,'Worker',descriptor);else delete w.Worker;}
    by('ex31c-n').value='9';start.click();check('JS M55 31C: límite controlado',out.textContent.includes('Error: N'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M55 31C viewport '+width,()=>w.innerWidth===width);
      check('JS M55 31C: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }



  // M56: API CacheStorage nativa, ausencia sin crear, aislamiento y modo modelado.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/21. Cache/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M56 controles',()=>!!by('caModeSelect')&&by('caModeSelect').value==='native');
    const mode=by('caModeSelect'),status=by('caLabStatus'),put=by('btnCaPut'),log=by('caLogTerminal');
    if(!put.getClientRects().length){
      const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
      const index=panes.findIndex(p=>p.contains(put));
      if(index>=0) for(let i=0;i<index;i++)by('jrNextBtn').click();
    }
    await waitFor('M56 laboratorio visible',()=>put.getClientRects().length>0);
    const name='curso-desarrollo-web-js-m56-v1',otherName='curso-desarrollo-web-js-m56-test-ajena';
    const url=new w.URL('./__cache_m56__/saludo',w.location.href).href;
    const native=w.caches;
    check('JS M56: visita sin apertura del almacén',!(await native.has(name))&&by('caCount').textContent==='—');
    const other=await native.open(otherName);await other.put(url,new w.Response('No pertenece al módulo'));
    async function action(id){
      by(id).click();await esperarCambioNativo('M56 '+id,()=>!put.disabled,()=>({status:status.textContent,log:log.textContent}));
    }
    try{
      await action('btnCaMatch');
      check('JS M56: MISS aunque otra caché tiene la misma URL; no crea',status.textContent.includes('MISS')&&by('caMisses').textContent==='1'&&!(await native.has(name)));
      put.focus();await action('btnCaPut');
      check('JS M56: dos respuestas reales y foco',await native.has(name)&&by('caCount').textContent==='2'&&d.activeElement===put);
      await action('btnCaMatch');check('JS M56: HIT y contadores',status.textContent.includes('Hola desde Cache M56')&&by('caHits').textContent==='1');
      const own=await native.open(name);await own.put(url,new w.Response('<b>literal M56</b>'));
      await action('btnCaMatch');check('JS M56: cuerpo literal en registro',log.textContent.includes('<b>literal M56</b>')&&!log.querySelector('b'));
      await action('btnCaDeleteOne');check('JS M56: borrado individual',by('caCount').textContent==='1'&&status.textContent.includes('eliminado'));
      await action('btnCaDeleteOne');check('JS M56: ausencia diferenciada',status.textContent.includes('ausente'));
      await action('btnCaDeleteAll');await action('btnCaKeys');
      check('JS M56: borrado de almacén sin recrear',!(await native.has(name))&&by('caCount').textContent==='0'&&await native.has(otherName));
      const descriptor=Object.getOwnPropertyDescriptor(w,'caches');
      try{
        Object.defineProperty(w,'caches',{configurable:true,get(){throw new Error('<b>bloqueado</b>');}});
        await action('btnCaPut');
        check('JS M56: fallo explícito sin cambio de modo',mode.value==='native'&&by('caCount').textContent==='—'&&status.textContent.includes('<b>bloqueado</b>')&&!log.querySelector('b'));
      }finally{if(descriptor)Object.defineProperty(w,'caches',descriptor);else delete w.caches;}
      mode.value='model';mode.dispatchEvent(new w.Event('change',{bubbles:true}));
      await action('btnCaPut');await action('btnCaMatch');
      check('JS M56: modelo separado sin persistencia real',!(await native.has(name))&&by('caModeBadge').textContent.includes('Modelo')&&by('caHits').textContent==='1');
      await action('btnCaDeleteAll');await action('btnCaMatch');
      check('JS M56: modelo vacío y estado accesible',by('caCount').textContent==='0'&&status.textContent.includes('MISS')&&status.getAttribute('role')==='status');
      by('btnClearCaLogs').click();check('JS M56: limpiar registro no toca caché',log.children.length===1&&await native.has(otherName));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M56 viewport '+width,()=>w.innerWidth===width);
        check('JS M56: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
      }
    }finally{await native.delete(name);await native.delete(otherName);}
  }

  // M57: Service Worker real, ámbito propio, PING correlacionado y sonda frente a caché ajena.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/24. Service Workers/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const mode=by('swModeSelect'),status=by('swStateText'),register=by('btnSwRegister'),log=by('swLogTerminal');
    await waitFor('M57 controles',()=>mode?.value==='native');
    const panes=[...d.querySelectorAll('#jrSlidesBody > .jr-doc-slide')];
    const index=panes.findIndex(p=>p.contains(register));
    if(!register.getClientRects().length&&index>=0)for(let i=0;i<index;i++)by('jrNextBtn').click();
    await waitFor('M57 laboratorio visible',()=>register.getClientRects().length>0);
    const scope=new w.URL('./',w.location.href).href,script=new w.URL('./sw.js',scope).href;
    const probe=new w.URL('./__m57_probe__',scope).href;
    const name='curso-desarrollo-web-js-m57-v1',otherName='curso-desarrollo-web-js-m57-test-ajena';
    const container=w.navigator.serviceWorker,native=w.caches;
    check('JS M57: visita sin registro ni almacén',!(await container.getRegistration(scope))&&!(await native.has(name)));
    const other=await native.open(otherName);
    await other.put(probe,new w.Response('Ajena'));
    // La instalación precarga recursos de varios MB y el panel espera hasta 4 s al controlador.
    // Usa reloj real del servidor, sin reducir las comprobaciones ni convertir fallos en simulación.
    async function esperarM57(label,condition){
      for(let turn=0;turn<180;turn++){
        await fetch('/__render_tick__',{cache:'no-store'});
        if(condition())return;
      }
      throw new Error(label+' | '+status.textContent+' | '+log.textContent);
    }
    async function action(id){
      by(id).click();await esperarM57('M57 '+id,()=>!register.disabled);
    }
    try{
      await action('btnSwStatus');check('JS M57: consulta sin registro',status.textContent.includes('Sin registro propio'));
      await action('btnSwFetch');check('JS M57: sin controlador no solicita sonda',status.textContent.includes('No hay controlador propio'));
      register.focus();await action('btnSwRegister');
      await esperarM57('M57 controlador propio',()=>container.controller?.scriptURL===script&&container.controller.state==='activated');
      const reg=await container.getRegistration(scope);
      check('JS M57: registro y controlador real en alcance exacto',reg?.scope===scope&&reg.active?.scriptURL===script&&d.activeElement===register&&await native.has(name));
      await action('btnSwStatus');check('JS M57: control acreditado por estado',status.textContent.includes('controlador de esta página: sí'));
      await action('btnSwMessage');check('JS M57: PONG correlacionado real',status.textContent.includes('PONG real: '+name));
      await action('btnSwFetch');check('JS M57: HIT con respuesta propia y caché ajena intacta',status.textContent.includes('HIT real: Sonda M57 desde CacheStorage')&&await (await other.match(probe)).text()==='Ajena');
      await action('btnSwUnregister');
      check('JS M57: retirada exacta y aviso de recarga',status.textContent.includes('Solicitud de retirada aceptada: true')&&status.textContent.includes('Recarga')&&!(await native.has(name))&&await native.has(otherName));
      mode.value='model';mode.dispatchEvent(new w.Event('change',{bubbles:true}));
      await action('btnSwRegister');await action('btnSwMessage');
      check('JS M57: modelo no registra ni atribuye PONG real',status.textContent.includes('PONG (simulado)')&&!(await native.has(name)));
      await action('btnSwFetch');check('JS M57: HIT modelado',status.textContent.includes('HIT (simulado)'));
      await action('btnSwUnregister');await action('btnSwStatus');
      check('JS M57: modelo retirado y estado accesible',status.textContent.includes('sin registro')&&mode.labels.length===1&&by('swStatusBanner').getAttribute('role')==='status');
      by('btnClearSwLogs').click();check('JS M57: limpieza visual conserva otra caché',await native.has(otherName)&&log.children.length===1);
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('M57 viewport '+width,()=>w.innerWidth===width);
        check('JS M57: sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
      }
    }finally{
      const reg=await container.getRegistration(scope);
      if(reg?.scope===scope&&reg.active?.scriptURL===script)await reg.unregister();
      await native.delete(name);await native.delete(otherName);
    }
  }

  // Al salir del ámbito del worker, confirma la retirada efectiva sin confundirla con unregister() resuelto.
  frame.style.width='1366px';
  await go('JAVASCRIPT/index.html');
  {
    const w=browser();
    const full=new w.URL('./Avanzado/24. Service Workers/',w.location.href).href;
    const container=w.navigator.serviceWorker;
    await esperarCambioNativo('M57 salida del ámbito',()=>!w.navigator.serviceWorker.controller,()=>({controller:w.navigator.serviceWorker.controller?.scriptURL}));
    check('JS M57: registro propio ausente al salir del ámbito',!(await container.getRegistration(full)));
  }


  // M58–60: ejecuta el editor sandbox real; el mensaje de prueba devuelve solo su output.
  for(const item of [
    ['M58','58. Copias y referencias','Cali | Bogotá | 8 | false'],
    ['M59','59. Modulos y cierres','1 | 2 | 11 | 3'],
    ['M60','60. Pruebas de comportamiento','true | true | true']
  ]){
    const [label,dir,expected]=item;
    frame.style.width='1366px';
    await go('JAVASCRIPT/Avanzado/'+dir+'/index.html');
    const d=page(),w=browser(),editor=d.getElementById('labEditor'),preview=d.getElementById('labPreview');
    const run=d.querySelector('.lab-run-btn'),reset=d.querySelector('.lab-reset-btn');
    const original=editor.value;
    const preset=d.querySelector('.preset-btn.active[data-code]');
    check(label+': editor original y preset coinciden, sandbox aislado',original===preset.dataset.code&&preview.getAttribute('sandbox')==='allow-scripts');
    let result;
    const receive=event=>{
      if(event.source===preview.contentWindow&&event.data?.m58a60===label)result=event.data.valor;
    };
    w.addEventListener('message',receive);
    try{
      // Agrega una sonda al final del script publicado, sin modificar sus operaciones.
      // El runner se serializa dentro de un script HTML; no debe contener una etiqueta de cierre literal.
      const endScript='</'+'script>';
      editor.value=original.replace(endScript,'\nparent.postMessage({m58a60:'+JSON.stringify(label)+',valor:document.getElementById("resultado").textContent},"*");\n'+endScript);
      editor.focus();
      editor.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',ctrlKey:true,bubbles:true,cancelable:true}));
      for(let turn=0;turn<100&&result===undefined;turn++)await fetch('/__render_tick__',{cache:'no-store'});
      check(label+': ejecución real por Ctrl+Enter y resultado exacto',result===expected&&d.activeElement===editor);
      reset.click();
      check(label+': restaurar conserva ejemplo y marco aislado',editor.value===original&&preview.srcdoc.includes(original));
      run.click();
      check(label+': botón ejecutar genera vista previa',preview.srcdoc.includes(original)&&d.querySelector('.lab-run-status').textContent.includes('Ejecutado'));
    } finally {w.removeEventListener('message',receive);}
    const quiz=d.querySelector('.quiz-container'),questions=[...quiz.querySelectorAll('.quiz-question')];
    check(label+': tres preguntas con respuesta y retroalimentación',questions.length===3&&questions.every(q=>q.dataset.ok&&q.dataset.err));
    questions.forEach(q=>[...q.querySelectorAll('.quiz-option')].find(o=>o.dataset.opt!==q.dataset.answer).click());
    check(label+': errores y calificación real',questions.every(q=>q.querySelector('.quiz-feedback').classList.contains('err'))&&quiz.querySelector('.quiz-score').textContent.includes('0 / 3'));
    quiz.querySelector('.quiz-reset-btn').click();
    check(label+': reinicia respuestas y recupera controles',questions.every(q=>[...q.querySelectorAll('.quiz-option')].every(o=>!o.disabled)));
    questions.forEach(q=>q.querySelector('[data-opt="'+q.dataset.answer+'"]').click());
    check(label+': aciertos y calificación real',questions.every(q=>q.querySelector('.quiz-feedback').classList.contains('ok'))&&quiz.querySelector('.quiz-score').textContent.includes('3 / 3'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check(label+': sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }

  // M41: comparación del mismo argumento, caché de bases y feedback accesible.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Avanzado/05. Memoization/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M41 laboratorio',()=>!!w.AcademySlides&&!!by('mmInputN'));
    const slide=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.querySelector('#mmInputN'));
    w.AcademySlides.goToSlide(slide+1);
    const n=by('mmInputN'),memo=by('btnCalcMemo'),slow=by('btnCalcNoMemo'),reset=by('btnClearCache'),status=by('mmStatusText');
    n.focus();n.value='0';memo.click();memo.click();
    check('JS M41: cero se cachea y conserva foco',by('mmResult').textContent==='0'&&by('mmHits').textContent==='1'&&by('mmMisses').textContent==='1'&&n.labels.length===1&&d.activeElement===n&&status.getAttribute('role')==='status');
    n.value='42';slow.click();
    check('JS M41: ningún ajuste silencioso',n.value==='42'&&n.getAttribute('aria-invalid')==='true'&&status.textContent.includes('No se calculó'));
    n.value='1.5';memo.click();
    check('JS M41: rechaza decimales',n.getAttribute('aria-invalid')==='true');
    n.value='10';memo.click();const first=by('mmResult').textContent;slow.click();
    check('JS M41: ambas estrategias entregan 55',first==='55'&&by('mmResult').textContent===first&&!n.hasAttribute('aria-invalid'));
    reset.click();
    check('JS M41: reinicia caché y métricas',by('mmHits').textContent==='0'&&by('mmMisses').textContent==='0'&&status.textContent.includes('reiniciada'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('M41 viewport '+width,()=>w.innerWidth===width);
      check('JS M41: laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
    frame.style.width='1366px';
  }
  // M39–40: política HTTP local y migraciones equivalentes; foco y siete anchos.
  for (const [label,route] of [['M39','18. Libreria Axios'],['M40','19. Codigo Obsoleto']]) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides&&!!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    const input=(el,value)=>{el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
    const stage=by('simStage');
    if(label==='M39'){
      const method=by('axMeth'),status=by('axSt'),policy=by('axPolicy');method.focus();
      input(method,'get');
      for(const [s,p,expected] of [['404','default','error.response.status = 404'],['404','below500','no convierte el error HTTP en éxito'],['204','default','sin cuerpo'],['500','below500','error.response.status = 500'],['network','default','Sin respuesta HTTP'],['cancel','default','Cancelación esperada']]){
        input(status,s);input(policy,p);
        await waitFor('M39 '+s+' '+p,()=>stage.textContent.includes(expected));
        check('JS M39: '+s+' '+p,method.labels.length===1&&status.labels.length===1&&policy.labels.length===1&&d.activeElement===method&&stage.getAttribute('role')==='status');
      }
    }else{
      const pattern=by('obPat');pattern.focus();
      for(const [v,expected] of [['var','number / undefined'],['write','nodos hijos HTML: 0'],['concat','mismo resultado: true'],['equal','coerción: true · === exige mismo tipo: false'],['uri','Dise%C3%B1o%20%26%20JS'],['slice','Script']]){
        input(pattern,v);
        check('JS M40: '+v,stage.textContent.includes(expected)&&pattern.labels.length===1&&d.activeElement===pattern&&stage.getAttribute('role')==='status');
      }
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  // Una prueba de interfaz con un cliente de respuesta controlada, no tráfico externo ni prueba de Axios real.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Intermedio/18. Libreria Axios/Axios Editor/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M39 editor',()=>!!w.AcademySlides&&!!by('runAxiosBtn'));
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.jsHttpDemo==='axios-editor');
    if(lab>=0)w.AcademySlides.goToSlide(lab+1);
    check('JS M39 Editor: CDN no solicitado automáticamente',!d.querySelector('script[src*="jsdelivr.net/npm/axios"]')&&typeof w.axios==='undefined');
    const button=by('runAxiosBtn');button.click();
    check('JS M39 Editor: sin biblioteca anuncia requisito y mantiene control',by('axiosConnectionStatus').textContent.includes('no está disponible')&&!button.disabled);
    const literal='<b>literal</b>';let fail=false;
    const reply=async()=>{if(fail){throw Object.assign(new w.Error(literal),{response:{status:403,data:literal}});}return {data:{name:literal,email:'ana@example.test'},status:200,statusText:'',headers:{},config:{method:'get',url:'/local'}};};
    w.axios={get:reply,create:()=>({get:reply}),isCancel:()=>false};
    by('axiosMethodSelect').value='get-user';by('axiosDelaySelect').value='400';button.click();
    await waitFor('M39 Editor datos controlados',()=>!button.disabled&&by('axiosResult').textContent.includes(literal));
    check('JS M39 Editor: respuesta y encabezado no interpretan marcado ni inventan metadatos',!by('axiosResult').querySelector('b')&&!by('axiosTerminal').querySelector('b')&&by('livePropStatusText').textContent==='No informado');
    fail=true;button.click();
    await waitFor('M39 Editor error controlado',()=>!button.disabled&&by('axiosResult').textContent.includes('HTTP 403'));
    check('JS M39 Editor: error literal sin marcado',by('axiosResult').textContent.includes(literal)&&!by('axiosResult').querySelector('b')&&!by('axiosTerminal').querySelector('b'));
    by('tabConfig').click();by('runConfigBtn').click();
    await waitFor('M39 Editor instancia error controlado',()=>!by('runConfigBtn').disabled&&by('configResult').textContent.includes('HTTP 403'));
    check('JS M39 Editor: instancia restaura control y conserva error literal',by('configResult').textContent.includes(literal)&&!by('configResult').querySelector('b')&&!by('configTerminal').querySelector('b'));
  }
  await go('JAVASCRIPT/Intermedio/18. Libreria Axios/Axios-Fetch-Htdocs/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('M39 comparador',()=>!!w.AcademySlides&&!!by('submit-button'));
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.jsHttpDemo==='axios-fetch');
    if(lab>=0)w.AcademySlides.goToSlide(lab+1);
    const literal='<b>literal</b>',output=by('response-output'),button=by('submit-button');
    by('name').value='   ';button.click();
    check('JS M39 comparador: blanco rechazado sin envío',by('status-message').textContent.includes('ficticios'));
    by('name').value=literal;
    let calls=0;const originalFetch=w.fetch;w.fetch=(...args)=>{calls++;return originalFetch(...args);};
    try {
      for(const client of ['fetch','axios']){
        d.querySelector('[data-client="'+client+'"]').click();button.click();
        check('JS M39 comparador: modo local '+client+' no transmite',by('status-message').textContent.includes('201 hipotético')&&output.textContent.includes(literal)&&!output.querySelector('b')&&calls===0&&!button.disabled);
      }
      by('nombre').click();await waitFor('M39 archivo local',()=>!by('nombre').disabled&&d.querySelector('.nombre').textContent==='Pedro');
      check('JS M39 comparador: GET HTTP local real',calls===1);
    } finally {w.fetch=originalFetch;}
  }

  // M36–38: semántica HTTP, Response local real y estados XHR manuales.
  for (const [label,route] of [['M36','15. Peticiones HTTP'],['M37','17. Fetch'],['M38','16. Ajax']]) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides&&!!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    const input=(el,value)=>{el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
    const stage=by('simStage'),code=by('simCode');
    if(label==='M36'){
      const method=by('htMeth'),status=by('htCode');method.focus();input(method,'HEAD');
      check('JS M36: HEAD sin cuerpo y foco',stage.textContent.includes('Sin cuerpo')&&d.activeElement===method&&method.labels.length===1);
      input(method,'DELETE');input(status,'204');
      check('JS M36: 204 sin cuerpo',stage.textContent.includes('Sin cuerpo')&&!code.textContent.includes('Content-Type'));
      input(method,'GET');input(status,'304');
      check('JS M36: 304 condicional sin cuerpo',code.textContent.includes('If-None-Match')&&stage.textContent.includes('3xx'));
      input(method,'POST');input(status,'201');
      check('JS M36: POST 201 incluye cuerpo y Location',code.textContent.includes('Content-Type')&&code.textContent.includes('Location'));
    }else if(label==='M37'){
      const url=by('ftUrl'),guard=by('ftCheck');
      for(const [path,v,expected] of [['/api/404','yes','Error HTTP interceptado'],['/api/404','no','no lo convierte en éxito'],['/api/404-html','no','SyntaxError'],['/api/204','yes','sin cuerpo'],['/api/invalido','yes','SyntaxError'],['/sin-red','yes','no hay respuesta HTTP'],['/api/usuarios','yes','JSON válido']]){
        input(url,path);input(guard,v);
        await waitFor('M37 '+path+' '+v,()=>stage.textContent.includes(expected));
        check('JS M37: '+path+' · '+v+' · '+expected,url.labels.length===1&&stage.getAttribute('role')==='status');
      }
    }else{
      const state=by('axState'),status=by('axStatus');state.focus();input(state,'0');input(status,'500');
      check('JS M38: estado inicial sin cabeceras y foco',stage.textContent.includes('status: 0')&&d.activeElement===state&&state.labels.length===1);
      input(state,'4');check('JS M38: DONE 500 no equivale a éxito',stage.textContent.includes('load puede ocurrir con error HTTP'));
      input(status,'204');check('JS M38: DONE 204 sin cuerpo',stage.textContent.includes('éxito sin cuerpo'));
      input(status,'0');check('JS M38: status 0 no inventa código HTTP',stage.textContent.includes('posible error de red'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Intermedio/16. Ajax/Ajax Editor/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    await waitFor('Ajax Editor motor',()=>!!w.AcademySlides&&!!by('runLocalXhr'));
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.jsHttpDemo==='ajax-editor');
    if(lab>=0)w.AcademySlides.goToSlide(lab+1);
    by('runLocalXhr').click();
    await waitFor('M38 XHR local real',()=>by('localXhrStatus').textContent.includes('Pedro')&&!by('runLocalXhr').disabled);
    check('JS M38: XHR local real HTTP 200',by('localXhrStatus').textContent.includes('HTTP 200'));
    by('tabFormData').click();
    const name=by('inputNombre'),email=by('inputCorreo'),button=by('sendFormDataBtn'),table=by('ajaxDbTableBody'),before=table.rows.length;
    name.value='<b>literal</b>';email.value='incorrecto';button.click();
    check('JS M38: email inválido no inserta fila',table.rows.length===before&&by('formResult').textContent.includes('correo válido'));
    email.value='ana@example.test';button.click();
    await waitFor('M38 FormData literal',()=>table.rows.length===before+1&&!button.disabled);
    const last=table.rows[table.rows.length-1];
    check('JS M38: datos de formulario seguros como texto',last.textContent.includes('<b>literal</b>')&&!last.querySelector('b')&&!by('ajaxTerminal').querySelector('b'));
  }

  // M33–35: controles reales y siete anchos. Se prueba el orden sin depender
  // de tiempos exactos de ejecución del runner.
  for (const [label,route] of [['M33','11. Promesas'],['M34','12. Async y Await'],['M35','13. Datos Estructurados (JSON)']]) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides&&!!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    const input=(el,value)=>{el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
    if(label==='M33'||label==='M34'){
      const pr=label==='M33',res=by(pr?'prRes':'aaRes'),button=by(pr?'prRun':'aaRun'),stage=by('simStage');
      check('JS '+label+': no inicia automáticamente y selector etiquetado',stage.textContent.includes('Pulsa')&&res.labels.length===1);
      res.focus();input(res,'ok');button.click();input(res,'err');button.click();button.click();
      await waitFor(label+' rechazo vigente',()=>stage.textContent.includes('finally')&&stage.textContent.includes(pr?'REJECTED':'Capturado en catch'));
      check('JS '+label+': rechazo vigente y estado accesible',stage.getAttribute('role')==='status'&&(pr||stage.getAttribute('aria-busy')==='false'));
      input(res,'ok');button.click();
      await waitFor(label+' cumplimiento vigente',()=>stage.textContent.includes('finally')&&stage.textContent.includes(pr?'FULFILLED':'Resuelto'));
      check('JS '+label+': recuperación y finally',pr||stage.getAttribute('aria-busy')==='false');
      button.click();input(res,'err');
      check('JS '+label+': editar cancela sin iniciar una consulta',stage.textContent.includes('Pulsa'));
    }else{
      const op=by('jsOp'),field=by('jsonText'),status=by('jsonStatus'),out=by('jsonOutput');
      check('JS M35: stringify de muestra, entrada deshabilitada y etiqueta',field.disabled&&JSON.parse(out.textContent).id===1&&field.labels.length===1);
      input(op,'parse');field.focus();input(field,'null');
      check('JS M35: null válido, foco y contrato distinto',status.textContent.includes('tipo: null')&&status.textContent.includes('no cumple contrato')&&d.activeElement===field);
      input(field,'"<b>literal</b>"');
      check('JS M35: salida literal',out.textContent.includes('<b>literal</b>')&&!out.querySelector('b'));
      input(field,'{"id":');
      check('JS M35: error accesible sin resultado anterior',status.textContent.includes('JSON inválido')&&field.getAttribute('aria-invalid')==='true'&&out.textContent==='');
      input(field,'{"id":1,"curso":"JS","activo":true,"temas":[]}');
      check('JS M35: recuperación y contrato válido',status.textContent.includes('contrato curso válido')&&!field.hasAttribute('aria-invalid'));
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/index.html');
  {
    const d=page(),w=browser(),selector=d.getElementById('coflaEscenario'),button=d.getElementById('aceptar'),out=d.querySelector('.materias');
    selector.value='error';button.click();
    await waitFor('Cofla rechazo',()=>out.textContent.includes('La materia no existe')&&!button.disabled);
    check('JS M33: Cofla permite reintentar tras rechazo',!selector.disabled&&out.getAttribute('aria-busy')==='false');
    selector.value='ok';button.click();
    await waitFor('Cofla promedio',()=>out.textContent.includes('7.80')&&!button.disabled);
    check('JS M34: Cofla cinco materias y promedio sin duplicados',out.querySelectorAll('.academy-progress-row').length===5&&out.getAttribute('aria-busy')==='false');
  }

  // M28–M32: navegador real para interfaz; scheduler/permiso se sustituyen solo
  // en los casos explícitos de cancelación (sin esperar reloj del runner ni tocar dispositivos).
  for(const [label,route] of [
    ['M28','08. Navigator'],['M29','02. Objetos Barprop'],['M30','05. Resize y Move'],
    ['M31','09. Temporizadores'],['M32','10. Callbacks']
  ]){
    frame.style.width='1366px';
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides&&!!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    const input=(el,value)=>{el.value=value;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
    if(label==='M28'){
      by('btnRefreshNav').focus();by('btnRefreshNav').click();
      check('JS M28: navegador real, idioma y conectividad como señal',by('nvLanguage').textContent.includes(w.navigator.language)&&by('nvOnlineBadge').textContent.includes('según el navegador')&&d.activeElement===by('btnRefreshNav'));
      const originalStorage=Object.getOwnPropertyDescriptor(w.navigator,'storage');
      const originalClipboard=Object.getOwnPropertyDescriptor(w.navigator,'clipboard');
      try {
        Object.defineProperty(w.navigator,'storage',{configurable:true,value:{estimate:async()=>({usage:1048576})}});
        by('btnEstimateStorage').click();await waitFor('M28 estimación incompleta',()=>by('nvStorage').textContent==='1.00 MiB / N/D');
        check('JS M28: cuota desconocida no se convierte en cero',by('nvStorage').getAttribute('role')==='status');
        Object.defineProperty(w.navigator,'storage',{configurable:true,value:{estimate:()=>Promise.reject(new Error('Prueba'))}});
        by('btnEstimateStorage').click();await waitFor('M28 rechazo',()=>by('nvStorage').textContent==='No se pudo estimar');
        check('JS M28: reemplaza estimación vieja al rechazar',by('nvLogTerminal').textContent.includes('Error al estimar'));
        Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('<b>prueba</b>'))}});
        by('btnCopyNavReport').click();await waitFor('M28 copia rechazada',()=>by('nvLogTerminal').textContent.includes('manualmente'));
        check('JS M28: error literal y alternativa de copia',by('nvLogTerminal').textContent.includes('<b>prueba</b>')&&!by('nvLogTerminal').querySelector('b'));
      }finally{
        if(originalStorage)Object.defineProperty(w.navigator,'storage',originalStorage);else delete w.navigator.storage;
        if(originalClipboard)Object.defineProperty(w.navigator,'clipboard',originalClipboard);else delete w.navigator.clipboard;
      }
    }else if(label==='M29'){
      const select=by('bpSel'),stage=by('simStage');
      select.focus();input(select,'toolbar');
      const vis=typeof w.toolbar?.visible==='boolean'?String(w.toolbar.visible):'N/D';
      check('JS M29: valor real, etiqueta y foco sin inferir barra física',stage.textContent.includes('toolbar.visible: '+vis)&&stage.textContent.includes('no medición física')&&select.labels.length===1&&d.activeElement===select);
      input(select,'scrollbars');check('JS M29: ejemplo protegido ante ausencia',by('simCode').textContent.includes('window.scrollbars?.visible'));
    }else if(label==='M30'){
      const size=by('rzW'),stage=by('simStage'),before=w.innerWidth;
      size.focus();input(size,'320');
      check('JS M30: ancho estrecho simulado no cambia viewport',stage.textContent.includes('Estrecho')&&w.innerWidth===before&&size.labels.length===1&&d.activeElement===size);
      input(size,'1040');check('JS M30: ancho amplio simulado no identifica dispositivo',stage.textContent.includes('Amplio')&&!stage.textContent.includes('Desktop'));
    }else{
      const original={setTimeout:w.setTimeout,clearTimeout:w.clearTimeout,setInterval:w.setInterval,clearInterval:w.clearInterval};
      const pending=new Map();let seq=0;
      const schedule=(fn,repeat)=>{const id=++seq;pending.set(id,{fn,repeat});return id;};
      const fire=()=>{const [id,task]=[...pending][0];if(!task.repeat)pending.delete(id);task.fn();};
      try{
        w.setTimeout=fn=>schedule(fn,false);w.setInterval=fn=>schedule(fn,true);
        w.clearTimeout=w.clearInterval=id=>pending.delete(id);
        if(label==='M31'){
          by('tmStart').focus();by('tmStart').click();by('tmStart').click();
          check('JS M31: reinicio deja un intervalo y foco',pending.size===1&&by('simStage').textContent.includes('Activo')&&d.activeElement===by('tmStart'));
          fire();check('JS M31: incremento por callback medido',by('simStage').textContent.includes('Ticks: 1')&&by('simStage').textContent.includes('Tiempo medido'));
          input(by('tmMs'),'700');check('JS M31: cambio de periodo cancela anterior',pending.size===0&&by('tmStatus').textContent.includes('nuevo periodo')&&by('tmMs').labels.length===1);
          by('delayInput').value='0';by('btnStartTimeout').click();check('JS M31: cero válido y tarea pendiente',pending.size===1&&!by('btnCancelTimeout').disabled);
          by('btnCancelTimeout').click();check('JS M31: cancela tarea y actualiza estado',pending.size===0&&by('timeoutOutput').textContent.includes('cancelado'));
          by('delayInput').value='500';by('btnStartTimeout').click();fire();check('JS M31: ejecución y medida, no promesa de exactitud',by('timeoutOutput').textContent.includes('tiempo medido')&&by('btnCancelTimeout').disabled);
          by('delayInput').value='';by('btnStartTimeout').click();check('JS M31: vacío inválido no programa tarea',pending.size===0&&by('delayInput').getAttribute('aria-invalid')==='true');
        }else{
          const stage=by('simStage'),name=by('cbName'),mode=by('cbMode');
          name.value='<b>Ana</b>';mode.value='sync';by('cbRun').focus();by('cbRun').click();
          check('JS M32: callback síncrono antes de fin, literal y foco',stage.children[1].textContent==='Callback: Hola <b>Ana</b>'&&!stage.querySelector('b')&&d.activeElement===by('cbRun')&&name.labels.length===1);
          input(mode,'async');name.value='Ana';by('cbRun').click();name.value='Carlos';by('cbRun').click();
          check('JS M32: solo último callback pendiente',pending.size===1&&stage.children[1].textContent==='Fin del código síncrono');
          fire();check('JS M32: ejecuta callback más tarde con valor vigente',stage.children[2].textContent==='Callback: Hola Carlos');
          input(by('numerosInput'),'2,,8');d.querySelector('[data-op="doble"]').click();check('JS M32: lista inválida no se filtra en silencio',by('syncOutput').textContent.includes('Error'));
          input(by('numerosInput'),'2,5,8');d.querySelector('[data-op="doble"]').click();check('JS M32: resultado real función callback',by('syncOutput').textContent==='Resultado: [4, 10, 16]');
          by('userIdInput').value='99';by('btnFetchUser').click();fire();check('JS M32: error-first ID inexistente',by('asyncOutput').textContent.includes('no encontrado'));
          by('userIdInput').value='1';by('btnCallbackHell').click();fire();by('btnClearLog').click();check('JS M32: cancela cadena de callbacks intermedia',pending.size===0&&!by('logTerminal').textContent);
          by('userIdInput').value='2';by('btnFetchUser').click();fire();check('JS M32: ruta de éxito error-first',by('asyncOutput').textContent.includes('Carlos Ruiz'));
        }
      }finally{Object.assign(w,original);}
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.html');
  {
    const d=page(),w=browser(),original=w.open;
    try{
      w.open=()=>null;d.getElementById('btnTryPopup').click();
      check('JS M30: popup bloqueado informa sin inventar movimiento',d.getElementById('popupStatus').textContent.includes('bloqueó'));
    }finally{w.open=original;}
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/01 Comprar Computador/index.html');
  check('JS M28: variante idioma usa preferencia real',page().getElementById('idioma-reportado').textContent.includes(browser().navigator.language||'sin preferencia reportada'));
  await go('JAVASCRIPT/Ejercicios/Intermedio/02 Mostrar Datos Web/index.html');
  page().getElementById('aceptar').click();
  check('JS M29/M30: variante separa indicador y ventana exterior',page().getElementById('barra').textContent.includes('no pantalla completa')&&page().getElementById('exterior').textContent.includes(browser().outerWidth+' × '+browser().outerHeight));
  await go('JAVASCRIPT/Ejercicios/Intermedio/12 Temporizadores Seguros/index.html');
  {
    const d=page(),w=browser();
    d.getElementById('ex22b-start').click();d.getElementById('ex22b-sec').value='';d.getElementById('ex22b-start').click();
    check('JS M31/M32: reinicio inválido cancela anterior y conserva error',d.getElementById('ex22b-out').textContent.includes('Error')&&d.getElementById('ex22b-sec').getAttribute('aria-invalid')==='true');
    d.getElementById('ex22b-sec').value='3';d.getElementById('ex22b-start').click();d.getElementById('ex22b-stop').click();
    check('JS M31/M32: nuevo intento válido y cancelación',d.getElementById('ex22b-out').textContent.includes('cancelado')&&!d.getElementById('ex22b-sec').hasAttribute('aria-invalid'));
  }


  // M23–M27: casos semánticos de los cinco simuladores y actividades de BOM.
  for(const [label,route] of [
    ['M23','14. Expresiones Regulares'],['M24','01. Window'],['M25','03. Location'],
    ['M26','04. Screen y Scroll'],['M27','07. Objeto Screen']
  ]){
    frame.style.width='1366px';
    await go('JAVASCRIPT/Intermedio/'+route+'/index.html');
    await waitFor(label+' motor y laboratorio',()=>!!browser().AcademySlides && !!page().querySelector('[data-lab="true"]'));
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    const lab=[...d.querySelectorAll('.presentation-wrapper .slide')].findIndex(s=>s.dataset.lab==='true');
    w.AcademySlides.goToSlide(lab+1);
    const input=(element,value)=>{element.value=value;element.dispatchEvent(new w.Event('input',{bubbles:true}));};
    if(label==='M23'){
      const mode=by('rxSimMode'), text=by('rxSimText'), stage=by('rxSimStage');
      text.focus();input(text,'hola1234');
      check('JS M23: coincidencia parcial y foco',stage.textContent.includes('Parcial: true | Completa: false')&&d.activeElement===text&&text.labels.length===1&&mode.labels.length===1);
      input(text,'2026');check('JS M23: cuatro dígitos exactos',stage.textContent.includes('Parcial: true | Completa: true'));
      mode.value='groups';mode.dispatchEvent(new w.Event('change'));input(text,'2026-02-31');
      check('JS M23: forma no certifica calendario',stage.textContent.includes('"dia":"31"')&&stage.textContent.includes('no calendario'));
      input(text,'no-fecha');check('JS M23: no desreferencia null',stage.textContent.includes('Sin coincidencia'));
      mode.value='lastindex';mode.dispatchEvent(new w.Event('change'));input(text,'12 34');
      check('JS M23: dos coincidencias reales y sus índices',stage.textContent==='1: true (lastIndex=2) | 2: true (lastIndex=5)');
      input(text,'123');check('JS M23: fracaso restablece lastIndex',stage.textContent==='1: true (lastIndex=3) | 2: false (lastIndex=0)');
    }else if(label==='M24'){
      const select=by('wnProp'),btn=by('wnRef'),stage=by('simStage');
      btn.focus();btn.click();
      check('JS M24: medidas del contexto actual, etiqueta y foco',stage.textContent.includes('innerWidth = '+w.innerWidth+'px')&&select.labels.length===1&&d.activeElement===btn);
      select.value='outer';select.dispatchEvent(new w.Event('input'));
      check('JS M24: dimensión exterior distinta de viewport',stage.textContent.includes('outerWidth = '+w.outerWidth+'px'));
      select.value='dims';select.dispatchEvent(new w.Event('input'));
    }else if(label==='M25'){
      const url=by('locUrl'),stage=by('simStage');
      url.focus();input(url,'https://curso.dev:8080/temas?q=uno&q=dos#lista');
      check('JS M25: host, hostname, repetidos y fragmento',stage.textContent.includes('host: "curso.dev:8080"')&&stage.textContent.includes('hostname: "curso.dev"')&&stage.textContent.includes('[["q","uno"],["q","dos"]]')&&stage.textContent.includes('hash: "#lista"')&&url.labels.length===1&&d.activeElement===url);
      input(url,'data:text/plain,<b>literal</b>');
      check('JS M25: URL opaca literal, sin nodo inyectado',stage.textContent.includes('<b>literal</b>')&&!stage.querySelector('b'));
      input(url,'no-url');check('JS M25: error de análisis reemplaza salida anterior',url.getAttribute('aria-invalid')==='true'&&stage.textContent.includes('inválida')&&!by('simCode').textContent.includes('curso.dev'));
      input(url,'https://curso.dev/?q=uno&q=dos#lista');
      check('JS M25: recupera del error sin navegar',url.getAttribute('aria-invalid')==='false'&&w.location.pathname.includes('Location'));
    }else if(label==='M26'){
      const pos=by('scPos'),btn=by('scGo'),box=by('scBox');
      const original=w.matchMedia;
      try {
        w.matchMedia=query=>query.includes('prefers-reduced-motion')?{matches:true}:original.call(w,query);
        input(pos,'200');btn.focus();btn.click();
        check('JS M26: scrollTop real e instantáneo con reducción de movimiento',Math.round(box.scrollTop)===200&&by('simCode').textContent.includes('"instant"')&&pos.labels.length===1&&d.activeElement===btn);
        box.focus();check('JS M26: contenedor desplazable accesible al teclado',d.activeElement===box&&box.getAttribute('role')==='region'&&!!box.getAttribute('aria-label'));
        input(pos,'0');btn.click();check('JS M26: retorno a cero',box.scrollTop===0);
      }finally{w.matchMedia=original;}
    }else{
      by('btnRefreshScreen').focus();by('btnRefreshScreen').click();
      const report=JSON.parse(by('screenConsole').textContent);
      check('JS M27: medidas reales CSS y producto orientativo separado',report.screen.width===w.screen.width&&report.window.innerWidth===w.innerWidth&&typeof report.productoScreenPorDPRNoEsHardware==='string'&&!('hardwareFisicoEstimado' in report)&&d.activeElement===by('btnRefreshScreen'));
      // Simula explícitamente resultados de permisos sin tocar el portapapeles del usuario.
      const previous=Object.getOwnPropertyDescriptor(w.navigator,'clipboard');
      try {
        Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('Permiso de prueba'))}});
        by('btnCopyScreen').click();await waitFor('M27 copia rechazada',()=>by('screenCopyStatus').textContent.includes('manualmente'));
        check('JS M27: copia rechazada ofrece alternativa',by('screenCopyStatus').getAttribute('role')==='status');
        let copied='';
        Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async value=>{copied=value;}}});
        by('btnCopyScreen').click();await waitFor('M27 copia confirmada',()=>by('screenCopyStatus').textContent==='Reporte copiado.');
        check('JS M27: éxito solo tras resolver la promesa',copied===by('screenConsole').textContent);
      }finally{if(previous)Object.defineProperty(w.navigator,'clipboard',previous);else delete w.navigator.clipboard;}
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(label+' viewport '+width,()=>w.innerWidth===width);
      check('JS '+label+': laboratorio sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Intermedio/01. Window/window.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),dialog=by('modernDialog'),open=by('btnShowModal'),name=by('dialogNameInput'),submit=dialog.querySelector('button[type="submit"]');
    // Prueba controlada de bloqueo: no abrir ventanas externas durante regresiones.
    const nativeOpen=w.open;try{w.open=()=>null;by('btnOpenWin').click();check('JS M24: popup sin referencia muestra alternativa',by('winStatus').textContent.includes('bloqueó'));}finally{w.open=nativeOpen;}
    open.focus();open.click();
    name.value='   ';submit.click();check('JS M24: espacios no confirman diálogo',dialog.open&&!name.validity.valid&&dialog.getAttribute('aria-labelledby')==='dialogTitle');
    name.value='Camila';name.dispatchEvent(new w.Event('input'));submit.click();
    check('JS M24: submit válido cierra con valor explícito',!dialog.open&&dialog.returnValue==='confirmado'&&by('modalResult').textContent.includes('Camila'));
    check('JS M24: confirmación y restitución del foco',!dialog.open&&d.activeElement===open);
    open.click();check('JS M24: segundo intento reinicia returnValue',dialog.returnValue===''&&name.value==='');
    if(typeof dialog.requestClose==='function')dialog.requestClose();else{dialog.dispatchEvent(new w.Event('cancel',{cancelable:true}));if(dialog.open)dialog.close();}
    check('JS M24: cancel actualiza estado sin esperar evento close',dialog.returnValue==='cancelado'&&by('modalResult').textContent.includes('cancelado'));
    check('JS M24: camino cancel tras confirmar no reutiliza resultado',!dialog.open&&d.activeElement===open&&!by('modalResult').textContent.includes('Camila'));
  }
  await go('JAVASCRIPT/Intermedio/03. Location/location.html');
  {
    const d=page(),by=id=>d.getElementById(id);
    by('urlInput').value='https://curso.dev/a?q=uno&q=dos&promo=x&promo=y#fin';by('btnParseUrl').click();by('btnAddParam').click();
    const parsed=new URL(by('urlInput').value);
    check('JS M25 demo: set conserva repetidos ajenos y fragmento',parsed.searchParams.getAll('q').join(',')==='uno,dos'&&parsed.searchParams.getAll('promo').join(',')==='2026'&&parsed.hash==='#fin'&&by('urlOutput').textContent.includes('"dos"'));
    by('urlInput').value='inválida';by('btnParseUrl').click();check('JS M25 demo: falla con estado accesible',by('urlInput').getAttribute('aria-invalid')==='true');
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/02 Mostrar Datos Web/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    w.history.replaceState(null,'','?q=azul#lista');by('aceptar').focus();by('aceptar').click();
    check('JS actividad Mostrar Datos Web: query/hash/host y medidas reales',by('query').textContent.includes('?q=azul')&&by('fragment').textContent.includes('#lista')&&by('hostPort').textContent.includes(w.location.host)&&by('viewport').textContent.includes(String(w.innerWidth))&&by('screenSize').textContent.includes(String(w.screen.width))&&by('desplazamiento').textContent.includes(String(Math.round(w.scrollY)))&&d.activeElement===by('aceptar'));
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/01 Comprar Computador/index.html');
  {
    const d=page(),w=browser();
    d.querySelector('.aceptar').click();
    const actual=w.screen.width>=1920&&w.screen.height>=1080;
    check('JS actividad Comprar Computador: decisión se refiere a CSS reportado',d.querySelector('.validacion').textContent.includes('px CSS')&&d.getElementById('msg-respuesta').textContent.includes(actual?'confirmada':'umbral'));
    d.querySelector('.cancelar').click();check('JS actividad Comprar Computador: cancelación explícita',d.getElementById('msg-respuesta').textContent==='Compra cancelada.');
  }
  frame.style.width='1366px';

  await go('JAVASCRIPT/Intermedio/06. Eventos/Event Flow/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);
    w.AcademySlides.goToSlide(11);
    const child=by('hijo'),log=by('flowLog'),capture=by('chkCapture'),stop=by('chkStop');
    const order=()=>[...log.children].map(n=>n.textContent.replace(/^• /,'')).join(' | ');
    child.click();check('JS M19 Event Flow: burbujeo real',order()==='[TARGET] → Hijo (Botón) | [BUBBLING] → Padre (Azul) | [BUBBLING] → Abuelo (Rojo)');
    capture.checked=true;capture.dispatchEvent(new w.Event('change'));child.click();
    check('JS M19 Event Flow: captura no se pierde al alcanzar al hijo',order()==='[CAPTURING] → Abuelo (Rojo) | [CAPTURING] → Padre (Azul) | [TARGET] → Hijo (Botón)');
    stop.checked=true;child.click();
    check('JS M19 Event Flow: detener en captura impide objetivo',order().includes('[STOP]')&&!order().includes('TARGET'));
    capture.checked=false;capture.dispatchEvent(new w.Event('change'));child.click();
    check('JS M19 Event Flow: detener en burbujeo impide abuelo',order().includes('TARGET')&&order().includes('[STOP]')&&!order().includes('Abuelo'));
  }
  await go('JAVASCRIPT/Intermedio/06. Eventos/Handlers/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);w.AcademySlides.goToSlide(11);
    by('btnOnce').click();by('btnOnce').click();
    check('JS M19 Handlers: once consume el listener',by('onceOutput').textContent.includes('removido automáticamente'));
    by('btnTarget').click();by('btnAbort').click();by('btnTarget').click();
    check('JS M19 Handlers: abort desconecta',by('abortOutput').textContent.includes('desconectado'));
    by('btnRebind').click();by('btnTarget').click();
    check('JS M19 Handlers: restablece sin duplicar',by('abortOutput').textContent.includes('Clic #2'));
    by('customMsgInput').value='<b>literal</b>';by('btnDispatchCustom').click();
    check('JS M19 Handlers: CustomEvent y payload literal',by('customOutput').textContent.includes('<b>literal</b>')&&!by('customOutput').querySelector('b'));
  }
  await go('JAVASCRIPT/Intermedio/06. Eventos/Eventos de Teclado/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);w.AcademySlides.goToSlide(11);
    const input=by('keyInput');input.focus();
    input.dispatchEvent(new w.KeyboardEvent('keydown',{key:'A',code:'KeyQ',shiftKey:true,repeat:true,bubbles:true}));
    check('JS M19 Teclado: significado, posición y repetición',by('valKey').textContent==='A'&&by('valCode').textContent==='KeyQ'&&by('valMods').textContent==='Shift'&&by('keyLog').textContent.includes('repeat=true')&&d.activeElement===input&&input.labels.length===1);
  }
  await go('JAVASCRIPT/Intermedio/06. Eventos/Eventos de Mouse/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);w.AcademySlides.goToSlide(11);
    const pad=by('mousePad'),log=by('mouseLog');
    const r=pad.getBoundingClientRect();
    pad.dispatchEvent(new w.MouseEvent('mousemove',{clientX:Math.round(r.left)+12,clientY:Math.round(r.top)+8,bubbles:true}));
    check('JS M19 Mouse: coordenadas relativas',by('coordsText').textContent.includes('X: 12px')&&by('coordsText').textContent.includes('Y: 8px'));
    for(let i=0;i<30;i++)pad.dispatchEvent(new w.MouseEvent('click',{button:0,bubbles:true}));
    check('JS M19 Mouse: registro acotado',log.children.length===25);
  }
  await go('JAVASCRIPT/Intermedio/06. Eventos/Eventos de Interfaz/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id);w.AcademySlides.goToSlide(11);
    const input=by('selectInput');input.value='Ana Bogotá';input.setSelectionRange(0,3);input.dispatchEvent(new w.Event('select'));
    check('JS M19 Interfaz: selección y etiqueta',by('selectOutput').textContent.includes('"Ana"')&&input.labels.length===1);
    by('btnBrokenImg').click();
    for(let i=0;i<100&&!by('imgStatus').textContent.includes('no se pudo decodificar');i++)await fetch(new URL('../../../../RESOURCES%20COURSE/assets/icons/js.svg',w.location.href),{cache:'no-store'});
    check('JS M19 Interfaz: error de decodificación real, no 404 inferido',by('imgStatus').textContent.includes('no se pudo decodificar')&&by('imgStatus').getAttribute('role')==='status');
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/11 Herencia por Prototipos/index.html');
  {
    const d=page(),by=id=>d.getElementById(id);
    for(const [key,expected] of [['marca','Object.hasOwn = true | en cadena (in) = true'],['describir','Object.hasOwn = false | en cadena (in) = true'],['toString','Heredada de Object.prototype'],['inexistente','Object.hasOwn = false | en cadena (in) = false']]){
      by('ex22a-prop').value=key;by('ex22a-run').click();
      check('JS M20 Herencia: '+key,by('ex22a-out').textContent.includes(expected));
    }
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/09 Delegacion de Eventos y Closest/index.html');
  {
    const d=page(),by=id=>d.getElementById(id),board=by('taskBoard'),input=by('newTaskInput');
    input.value='Tarea X';by('btnAddTask').click();
    const row=board.lastElementChild,del=row.querySelector('[data-action="delete"]'),next=row.previousElementSibling.querySelector('[data-action="delete"]');
    del.focus();del.click();
    check('JS M19 Delegación: elimina fila, identifica tarea y recupera foco',!row.isConnected&&d.activeElement===next&&next.getAttribute('aria-label').includes('Probar elementos dinámicos'));
  }
  await go('JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),dialog=d.querySelector('dialog'),input=by('nota');
    by('aceptar').click();check('JS M22 Promedio: formulario revelado con foco',d.activeElement===input);
    input.value='';d.querySelector('form.nota-form').requestSubmit();
    check('JS M22 Promedio: submit vacío muestra error accesible',dialog.open&&d.querySelector('.resultado').textContent==='Error'&&input.getAttribute('aria-invalid')==='true');
    dialog.close();await waitFor('M22 foco tras cierre',()=>d.activeElement===input);
    input.value='0';by('guardar').click();
    check('JS M22 Promedio: cero válido y modal correcto',dialog.open&&d.querySelector('.tercera').textContent==='Nota 3: 0'&&input.getAttribute('aria-invalid')==='false');
    dialog.close();
  }
  frame.style.width='1366px';

  // Recuperación docente: el foco no debe perderse al retirar el botón que confirma.
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Intermedio/04 Recuperacion de Materia por Docente/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),open=by('aceptar'),confirm=by('confirmar'),status=by('resultado');
    open.click();open.click();
    const selects=[...d.querySelectorAll('.semana-elegida')];
    check('JS recuperación: tres selectores sin duplicación',selects.length===3&&d.querySelector('.grid-container').children.length===12);
    confirm.focus();confirm.click();
    check('JS recuperación: la falta de selección devuelve foco y aria-invalid',d.activeElement===selects[0]&&selects[0].getAttribute('aria-invalid')==='true');
    selects.forEach((s,i)=>s.value=i===1?'Semana 2':'Semana 1');
    confirm.focus();confirm.click();
    check('JS recuperación: resultado confirmado visible y enfocado',confirm.hidden&&d.activeElement===status&&status.getAttribute('role')==='status'&&status.textContent.includes('Semanas asignadas')&&d.querySelectorAll('.semana-elegida').length===0);
    check('JS recuperación: tres valores confirmados', [...d.querySelectorAll('.semana')].map(s=>s.textContent).join('|')==='Semana 1 · Confirmada|Semana 2 · Confirmada|Semana 1 · Confirmada');
    open.click();check('JS recuperación: volver a abrir conserva asignación',d.querySelector('.grid-container').children.length===12&&d.querySelectorAll('.semana-elegida').length===0);
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Recuperación docente viewport '+width,()=>w.innerWidth===width);
      status.focus();check('JS recuperación: reflujo y foco '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===status&&status.getBoundingClientRect().width>0);
    }
  }
  frame.style.width='1366px';
  // El caso de umbral utiliza valores conocidos para no depender de las dos notas aleatorias de la práctica.
  await go('JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),input=by('nota'),dialog=d.querySelector('dialog');
    by('aceptar').click();
    const fmt=w.eval('[formatearPromedio(6.999),formatearPromedio(7),formatearPromedio(7.001)]');
    check('JS promedio: el valor redondeado no oculta el umbral',fmt[0].includes('inferior a 7')&&fmt[1]==='7.00'&&fmt[2].includes('superior a 7'));
    // Los valores de la interfaz siguen siendo aleatorios: ejecuta el formulario tal como se publica.
    input.value='7';by('guardar').focus();by('guardar').click();
    check('JS promedio: abre diálogo y el resultado anuncia el estado',dialog.open&&['Aprobado','Desaprobado'].includes(d.querySelector('.resultado').textContent));
    // Fuerza además el texto largo del umbral sin depender de la simulación aleatoria.
    w.eval('abrirModal("Desaprobado","Regular",6.997,6.999)');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Promedio docente viewport '+width,()=>w.innerWidth===width);
      const close=dialog.querySelector('.modal__close-button');close.focus();
      const bounds=dialog.getBoundingClientRect(),content=dialog.querySelector('.modal'),button=close.getBoundingClientRect();
      const detail=' (página='+d.documentElement.scrollWidth+', diálogo='+bounds.width+', interior='+dialog.scrollWidth+'/'+dialog.clientWidth+', foco='+d.activeElement?.className+')';
      check('JS promedio: reflujo del diálogo y foco '+width+detail,d.documentElement.scrollWidth<=width+2&&bounds.width<=width+2&&dialog.scrollWidth<=dialog.clientWidth+2&&content.scrollWidth<=content.clientWidth+2&&button.left>=bounds.left&&button.right<=bounds.right&&d.activeElement===close);
    }
    dialog.close();await waitFor('Promedio devuelve foco',()=>d.activeElement===by('guardar'));
    check('JS promedio: devuelve foco al botón',d.activeElement===by('guardar'));
  }
  frame.style.width='1366px';

  await go('JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/index.html');
  {
    const d=page(),w=browser(),selector=d.getElementById('coflaEscenario'),button=d.getElementById('aceptar'),out=d.querySelector('.materias'),other=d.querySelector('.academy-hints-panel summary');
    selector.value='error';button.focus();button.click();
    await waitFor('Cofla rechazo con foco',()=>!button.disabled&&out.textContent.includes('La materia no existe'));
    check('JS Cofla: devuelve foco tras rechazo',d.activeElement===button);
    selector.value='ok';button.focus();button.click();other.focus();
    await waitFor('Cofla éxito sin robar foco',()=>!button.disabled&&out.textContent.includes('7.80'));
    check('JS Cofla: no roba foco durante consulta',d.activeElement===other&&out.querySelectorAll('.academy-progress-row').length===5);
    button.focus();button.click();
    await waitFor('Cofla repetición',()=>!button.disabled&&out.textContent.includes('7.80'));
    check('JS Cofla: repetición conserva cinco materias y foco',out.querySelectorAll('.academy-progress-row').length===5&&d.activeElement===button);
    const results=await w.eval('Promise.allSettled(["length","constructor","0",1.5,-1,99].map(obtenerMateria))');
    check('JS Cofla: rechaza índices no enteros o fuera de rango',results.every(r=>r.status==='rejected'&&r.reason.message==='La materia no existe'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Cofla notas viewport '+width,()=>w.innerWidth===width);
      button.focus();check('JS Cofla notas: reflujo y foco '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===button);
    }
  }
  frame.style.width='1366px';
  // Materia pendiente: los mensajes describen validación local, no verificación de identidad.
  await go('JAVASCRIPT/Ejercicios/Intermedio/03 Materia Pendiente/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),form=by('nombre').form;
    by('nombre').value='Ana Pérez';by('mail').value='ana@';by('materia').value='Física';
    form.requestSubmit();
    check('JS materia pendiente: formato nativo, diagnóstico y foco',!by('mail').validity.valid&&d.activeElement===by('mail')&&by('mail').getAttribute('aria-invalid')==='true'&&by('mail-error').textContent.includes('correo'));
    by('mail').value='ana@example.com';form.requestSubmit();
    check('JS materia pendiente: solicitud simulada y corrección accesible',by('mail').validity.valid&&by('mail').getAttribute('aria-invalid')==='false'&&by('mail-error').textContent===''&&by('respuesta').textContent.includes('Solicitud simulada correctamente'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Materia pendiente viewport '+width,()=>w.innerWidth===width);
      by('enviar').focus();check('JS materia pendiente: reflujo y foco '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===by('enviar'));
    }
  }
  frame.style.width='1366px';


  // Fundamentos: límites monetarios, errores de inscripción y selección offline.
  {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/index.html',d=>Boolean(d.getElementById('main-sol')));
    const d=page(),w=browser(),by=id=>d.getElementById(id),button=d.querySelector('button[aria-controls="main-sol"]'),original=w.prompt;
    const enter=(...queue)=>{w.prompt=()=>queue.shift();try{button.click()}finally{w.prompt=original}};
    enter('0.59','0x10','3,01');
    check('JS Helados: saldo insuficiente y hexadecimal inválido',by('roberto_helado').classList.contains('academy-feedback-warning')&&by('pedro_helado').classList.contains('academy-feedback-error'));
    check('JS Helados: empate y cambio exacto',by('cofla_helado').textContent.includes('confites o el pote')&&by('cofla_helado').textContent.includes('0.11 USD'));
    enter('0.60',null,'2.90');
    check('JS Helados: límite, cancelación y cambio cero',by('roberto_helado').textContent.includes('agua')&&by('pedro_helado').classList.contains('academy-feedback-error')&&by('cofla_helado').textContent.includes('0.00 USD'));
    enter('1e3','1.234','0');
    check('JS Helados: sintaxis decimal completa y cero',by('roberto_helado').classList.contains('academy-feedback-error')&&by('pedro_helado').classList.contains('academy-feedback-error')&&by('cofla_helado').classList.contains('academy-feedback-warning'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('JS viewport '+width,()=>w.innerWidth===width);button.focus();
      check('JS Helados: reflujo y foco a '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===button&&by('main-sol').getBoundingClientRect().width>0);
    }
    frame.style.width='1366px';
  }
  {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/09 Inscripción de Materias/index.html',d=>Boolean(d.getElementById('inscripcion-form')));
    const d=page(),w=browser(),by=id=>d.getElementById(id),n=by('nombre'),m=by('materia'),r=by('resultado'),f=by('inscripcion-form'),b=by('inscribir-btn');
    const enroll=(name,subject)=>{n.value=name;m.value=subject;f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}))};
    enroll('','');
    check('JS Inscripción: ambos errores y primer foco',n.getAttribute('aria-invalid')==='true'&&m.getAttribute('aria-invalid')==='true'&&d.activeElement===n);
    n.value='Ana';n.dispatchEvent(new w.Event('input',{bubbles:true}));
    enroll('Ana','');
    check('JS Inscripción: corrige nombre e identifica materia',!n.hasAttribute('aria-invalid')&&m.getAttribute('aria-invalid')==='true'&&d.activeElement===m&&r.textContent.includes('materia'));
    enroll('José','matematicas');
    check('JS Inscripción: noveno alumno y profesor fuera del listado',r.classList.contains('success')&&by('after').querySelectorAll('li').length===9&&!Array.from(by('after').querySelectorAll('li')).some(el=>el.textContent==='Carlos'));
    enroll('Jose\u0301','matematicas');
    check('JS Inscripción: duplicado Unicode sin cambiar cupo',r.classList.contains('warning')&&by('before').querySelectorAll('li').length===9&&!by('after').querySelector('li'));
    let accepted=true;
    for(let i=0;i<11;i++){enroll('Alumno '+i,'matematicas');accepted&&=r.classList.contains('success')}
    check('JS Inscripción: llega a veinte estudiantes',accepted&&by('after').querySelectorAll('li').length===20);
    enroll('Rechazado','matematicas');
    check('JS Inscripción: vigesimoprimero rechazado y lista intacta',r.textContent.includes('Cupo lleno')&&by('before').querySelectorAll('li').length===20&&!by('after').querySelector('li'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('JS viewport '+width,()=>w.innerWidth===width);b.focus();
      check('JS Inscripción: reflujo y foco a '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===b&&n.getBoundingClientRect().width>0&&m.getBoundingClientRect().width>0);
    }
    frame.style.width='1366px';
  }
  {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/12 La LLave Correcta/solucion.html',d=>d.querySelectorAll('.flex-item').length===20);
    const d=page(),w=browser(),cards=[...d.querySelectorAll('.flex-item')],f=d.getElementById('keyForm'),r=d.getElementById('resultBox');
    const submit=()=>f.dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
    const ids=cards.map(c=>c.querySelector('h3').id);
    check('JS Llaves: modelos identificables y únicos',new Set(ids).size===20&&ids.every(id=>/^modelo-\d+$/.test(id)));
    submit();
    check('JS Llaves: confirmar sin elegir dirige al catálogo',r.classList.contains('err')&&r.textContent.includes('Enter o Espacio')&&d.activeElement===cards[0]);
    cards[0].dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
    cards[19].focus();cards[19].dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
    check('JS Llaves: teclado y selección única',cards[19].getAttribute('aria-pressed')==='true'&&cards.filter(c=>c.getAttribute('aria-pressed')==='true').length===1&&d.activeElement===cards[19]);
    submit();
    check('JS Llaves: confirma el modelo seleccionado sin servidor',r.classList.contains('ok')&&r.textContent.includes('Modelo 1020')&&r.textContent.includes('Simulación local'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('JS viewport '+width,()=>w.innerWidth===width);cards[19].focus();
      check('JS Llaves: reflujo y foco a '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===cards[19]&&cards[19].getBoundingClientRect().width>0);
    }
    frame.style.width='1366px';
  }


  // Galería: archivos locales, decodificación, visor nativo, foco y métricas reales.
  {
    await go('JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/index.html',d=>Boolean(d.getElementById('btnCargarDemo')));
    const d=page(),w=browser(),by=id=>d.getElementById(id),demo=by('btnCargarDemo'),clear=by('btnLimpiar'),input=by('archivo'),dialog=by('modalLightbox'),close=by('btnCerrarModal');
    const cards=()=>Array.from(d.querySelectorAll('.tarjeta-foto')),status=()=>by('avisoGaleria').textContent;
    demo.click();demo.click();
    check('JS Galería: demo local sin duplicados y resultado exacto',cards().length===6&&status().includes('nuevas: 0; duplicadas omitidas: 6'));
    const sum=cards().reduce((total,card)=>total+new w.Blob([decodeURIComponent(card.querySelector('img').src.split(',').slice(1).join(','))]).size,0);
    check('JS Galería: la métrica usa bytes de los SVG locales',by('tamanoTotal').textContent===(sum<1024?sum+' B':(sum/1024).toFixed(1)+' KB'));
    const thumb=cards()[0].querySelector('.academy-gallery-open'),remove=cards()[0].querySelector('.btn-eliminar-foto');
    thumb.focus();await waitFor('Galería overlay por foco',()=>w.getComputedStyle(cards()[0].querySelector('.tarjeta-overlay')).opacity==='1');
    check('JS Galería: miniatura y eliminación son botones con nombre y foco visible',d.activeElement===thumb&&thumb.tagName==='BUTTON'&&remove.tagName==='BUTTON'&&thumb.getAttribute('aria-label').includes('paisaje')&&remove.getAttribute('aria-label').includes('paisaje'));
    thumb.click();
    await waitFor('Galería imagen ampliada decodificada',()=>by('imgLightbox').complete&&by('imgLightbox').naturalWidth>0);
    await waitFor('Galería animación inicial',()=>dialog.getAnimations().every(a=>a.playState==='finished'));
    check('JS Galería: diálogo real y foco de cierre',dialog.open&&dialog.matches(':modal')&&d.activeElement===close&&by('imgLightbox').alt.includes('paisaje'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Galería viewport '+width,()=>w.innerWidth===width);
      const rect=close.getBoundingClientRect();
      check('JS Galería: visor adaptable y cierre visible a '+width,d.documentElement.scrollWidth<=width+2&&dialog.open&&rect.left>=0&&rect.right<=width+1&&rect.top>=0&&rect.bottom<=w.innerHeight+1&&d.activeElement===close);
    }
    dialog.dispatchEvent(new w.Event('cancel',{cancelable:true}));
    check('JS Galería: cancelar diálogo devuelve el foco',!dialog.open&&d.activeElement===thumb&&!by('imgLightbox').hasAttribute('src'));
    remove.focus();remove.click();remove.click();await waitFor('Galería tarjeta retirada',()=>cards().length===5);
    check('JS Galería: borrar conserva foco en miniatura disponible',d.activeElement===cards()[0].querySelector('.academy-gallery-open')&&by('contadorFotos').textContent==='5');
    clear.click();frame.style.width='1366px';
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><rect width="10" height="10" fill="red"/></svg>';
    const select=(...files)=>{const dt=new w.DataTransfer();files.forEach(f=>dt.items.add(f));input.files=dt.files;input.dispatchEvent(new w.Event('change',{bubbles:true}))};
    const a=new w.File([svg],'a.svg',{type:'image/svg+xml',lastModified:1});
    select(a,a);await waitFor('Galería imagen decodificada',()=>cards().length===1);
    check('JS Galería: lectura y decodificación local',by('contadorFotos').textContent==='1'&&cards()[0].querySelector('img').alt==='a.svg');
    select(new w.File([svg],'copia.svg',{type:'image/svg+xml',lastModified:2}));
    await waitFor('Galería duplicado de contenido',()=>status().includes('duplicada omitida: copia.svg'));
    check('JS Galería: igual contenido con otro nombre no duplica',cards().length===1);
    select(new w.File(['no es PNG'],'falso.png',{type:'image/png',lastModified:3}));
    await waitFor('Galería rechazo de decodificación',()=>status().includes('No se pudo interpretar la imagen: falso.png'));
    check('JS Galería: MIME declarado no equivale a imagen válida',cards().length===1&&by('avisoGaleria').classList.contains('academy-feedback-error'));
    select(new w.File([svg.replace('red','blue')],'pendiente.svg',{type:'image/svg+xml',lastModified:4}));clear.click();
    await new Promise(r=>setTimeout(r,300));
    check('JS Galería: limpiar invalida lecturas pendientes',cards().length===0&&by('contadorFotos').textContent==='0');
  }

  // Laboratorio 11: ejecuta las soluciones literales en un documento aislado de Chrome.
  {
    await go('JAVASCRIPT/Laboratorios/Avanzado/11-canvas-y-archivos/index.html',d=>d.querySelectorAll('.academy-horizontal-grid pre code').length===5);
    const d=page(),w=browser(),details=Array.from(d.querySelectorAll('details')).find(x=>x.querySelector('summary')?.textContent.includes('Nivel 4'));
    const parts=Array.from(d.querySelectorAll('.academy-horizontal-grid pre code'),x=>x.textContent);
    details.open=true;
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Lab 11 viewport '+width,()=>w.innerWidth===width);
      check('JS Lab 11: solución abierta y sin desbordamiento de documento a '+width,d.documentElement.scrollWidth<=width+2&&details.open);
    }
    frame.style.width='1366px';
    const isolated=d.createElement('iframe');isolated.title='Prueba temporal de Canvas';isolated.hidden=true;
    const render=(html,script)=>html.replace(/<script src="app.js" defer><\/script>/,'').replace('</body>','<script>'+script+'<\/script></body>');
    isolated.srcdoc=render(parts[1],parts[2]);d.body.appendChild(isolated);
    await waitFor('Lab 11 dibujo literal',()=>isolated.contentDocument?.getElementById('estado')?.textContent==='Metadatos admitidos');
    const guided=isolated.contentDocument,rgba=Array.from(guided.getElementById('lienzo').getContext('2d').getImageData(30,30,1,1).data);
    check('JS Lab 11: píxel amarillo real y estado de metadatos',rgba.join(',')==='250,204,21,255');
    isolated.srcdoc=render(parts[3],parts[4]);
    await waitFor('Lab 11 solución literal',()=>Boolean(isolated.contentDocument?.getElementById('archivo'))&&isolated.contentDocument.readyState==='complete');
    const child=isolated.contentDocument,cw=isolated.contentWindow,by=id=>child.getElementById(id);
    const source=child.createElement('canvas');source.width=20;source.height=20;
    const ctx=source.getContext('2d');ctx.fillStyle='#ff0000';ctx.fillRect(0,0,20,20);
    const blob=await new Promise(resolve=>source.toBlob(resolve,'image/png'));
    const select=file=>{const dt=new cw.DataTransfer();dt.items.add(file);by('archivo').files=dt.files;by('archivo').dispatchEvent(new cw.Event('change',{bubbles:true}))};
    select(new cw.File([blob],'rojo.png',{type:'image/png'}));
    await waitFor('Lab 11 PNG real',()=>by('estado').textContent==='Vista previa: rojo.png');
    const px=Array.from(by('lienzo').getContext('2d').getImageData(120,60,1,1).data);
    check('JS Lab 11: FileReader y PNG real dibujan píxel central rojo',px.join(',')==='255,0,0,255');
    select(new cw.File(['no es una imagen'],'falso.png',{type:'image/png'}));
    await waitFor('Lab 11 error de decodificación',()=>by('estado').textContent==='Contenido de imagen inválido');
    check('JS Lab 11: rechaza bytes no decodificables y limpia lienzo',by('lienzo').getContext('2d').getImageData(120,60,1,1).data[3]===0);
    select(new cw.File([blob],'pendiente.png',{type:'image/png'}));
    select(new cw.File(['texto'],'texto.txt',{type:'text/plain'}));
    await new Promise(r=>setTimeout(r,300));
    check('JS Lab 11: la selección posterior invalida una lectura tardía',by('estado').textContent==='Tipo no permitido'&&by('lienzo').getContext('2d').getImageData(120,60,1,1).data[3]===0);
    isolated.remove();details.open=false;
  }

  // Selección, arrastre real de DataTransfer y rechazo sin cambiar el fondo.
  await go('JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html');
  {
    const d=page(),w=browser(),zone=d.querySelector('.zona'),status=d.getElementById('estadoTransfer');
    const t=n=>d.querySelector('.textura'+n),drag=(el,type,dt)=>el.dispatchEvent(new w.DragEvent(type,{bubbles:true,cancelable:true,dataTransfer:dt}));
    check('JS Texturizador: ocho botones accesibles',Array.from(d.querySelectorAll('.texturas > *')).length===8&&[1,2,3,4,5,6,7,8].every(n=>t(n).getAttribute('role')==='button'&&t(n).tabIndex===0&&t(n).hasAttribute('aria-label')));
    t(4).click();check('JS Texturizador: selección directa sin simular drop',status.textContent.includes('clic; sin dataTransfer')&&t(4).getAttribute('aria-pressed')==='true'&&zone.style.backgroundImage.includes('textura4.svg'));
    t(5).focus();t(5).dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
    check('JS Texturizador: teclado selecciona y conserva foco',d.activeElement===t(5)&&t(5).getAttribute('aria-pressed')==='true'&&t(4).getAttribute('aria-pressed')==='false'&&status.textContent.includes('teclado; sin dataTransfer'));
    const transfer=new w.DataTransfer();drag(t(2),'dragstart',transfer);drag(zone,'dragenter',transfer);drag(zone,'drop',transfer);drag(t(2),'dragend',transfer);
    check('JS Texturizador: DataTransfer y JPG reales',transfer.getData('textura')==='2'&&zone.style.backgroundImage.includes('textura2.jpg')&&t(2).getAttribute('aria-pressed')==='true'&&status.textContent.includes('drop'));
    const bad=new w.DataTransfer();bad.setData('textura','1e0');drag(zone,'dragenter',bad);drag(zone,'drop',bad);
    check('JS Texturizador: rechazo no altera fondo ni deja borde activo',zone.style.backgroundImage.includes('textura2.jpg')&&!zone.classList.contains('zona-activa')&&status.classList.contains('academy-feedback-error'));
    const canceled=new w.DataTransfer();drag(t(3),'dragstart',canceled);drag(zone,'dragenter',canceled);drag(t(3),'dragend',canceled);
    check('JS Texturizador: cancelación conserva selección',!zone.classList.contains('zona-activa')&&t(2).getAttribute('aria-pressed')==='true'&&!t(3).classList.contains('arrastrando'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Texturizador viewport '+width,()=>w.innerWidth===width);
      t(2).focus();check('JS Texturizador: reflujo y foco '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===t(2));
    }
    d.getElementById('btnResetZona').click();check('JS Texturizador: reinicio de fondo y selección',!zone.classList.contains('zona-aplicada')&&t(2).getAttribute('aria-pressed')==='false');
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Web Paint/index.html');
  {
    const route='JAVASCRIPT/Ejercicios/Avanzado/Web Paint/index.html',key='webpaint_draft_v1';
    const prior=browser().localStorage.getItem(key);
    try{
      browser().localStorage.removeItem(key);await go(route,d=>Boolean(d.getElementById('canvas')));
      const d=page(),w=browser(),by=id=>d.getElementById(id),canvas=by('canvas');
      by('btnEraser').click();d.querySelector('[data-color="#10b981"]').click();
      check('JS Web Paint: cambia a pincel y sincroniza paleta',by('btnBrush').getAttribute('aria-pressed')==='true'&&by('btnEraser').getAttribute('aria-pressed')==='false'&&by('paintMode').textContent.includes('Pincel'));
      const bounds=canvas.getBoundingClientRect(),pointer=(type,id,offset=0,isPrimary=true)=>canvas.dispatchEvent(new w.PointerEvent(type,{pointerId:id,isPrimary,button:0,bubbles:true,clientX:bounds.left+30+offset,clientY:bounds.top+30+offset}));
      const start=w.eval('history.length');
      pointer('pointerdown',1);pointer('pointermove',2,35,false);pointer('pointerup',2,35,false);
      check('JS Web Paint: solo el puntero activo dibuja y conserva foco',w.eval('painting&&punteroActivo===1')&&d.activeElement===canvas);
      pointer('pointermove',1,55);pointer('pointercancel',1,55);
      check('JS Web Paint: cancelación cierra y guarda un único trazo',!w.eval('painting')&&w.eval('history.length')===start+1);
      const ext=d.createElement('input');d.body.append(ext);
      const undo=id=>id.dispatchEvent(new w.KeyboardEvent('keydown',{key:'z',ctrlKey:true,bubbles:true,cancelable:true}));
      ext.focus();check('JS Web Paint: no secuestra el undo de campos externos',undo(ext)&&w.eval('history.length')===start+1);ext.remove();
      canvas.focus();check('JS Web Paint: undo local revierte un trazo',!undo(canvas)&&w.eval('history.length')===start);
      d.querySelector('[data-color="#fb7185"]').click();by('btnFill').click();by('btnSaveDraft').click();
      const saved=JSON.parse(w.localStorage.getItem(key));check('JS Web Paint: conserva clave y color del fondo',saved.version===1&&saved.fondo==='#fb7185'&&saved.png.startsWith('data:image/png;base64,'));
      await go(route,d=>Boolean(d.getElementById('canvas')));await waitFor('Web Paint restaura borrador',()=>page().getElementById('paintMode').textContent.includes('restaurado'));
      check('JS Web Paint: restaura PNG y color de borrador',browser().eval('canvasBg')==='#fb7185'&&browser().eval('Array.from(ctx.getImageData(0,0,1,1).data).join(",")')==='251,113,133,255');
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('Web Paint viewport '+width,()=>browser().innerWidth===width);
        const b=page().getElementById('btnBrush');b.focus();check('JS Web Paint: reflujo y foco '+width,page().documentElement.scrollWidth<=width+2&&page().activeElement===b);
      }
    }finally{if(prior===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,prior);}
  }
  frame.style.width='1366px';
  await go('JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html');
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),toggle=by('btnCronoToggle');
    by('zonaHoraria').value='UTC';by('zonaHoraria').dispatchEvent(new w.Event('change',{bubbles:true}));by('btnFormato').click();
    check('JS Reloj: temporizadores sin anuncios continuos',d.querySelector('.reloj').getAttribute('aria-live')==='off'&&by('cronoDisplay').getAttribute('role')==='timer'&&by('cronoDisplay').getAttribute('aria-live')==='off');
    toggle.click();check('JS Reloj: inicia cronómetro',w.eval('cronoRunning')&&toggle.textContent.includes('Pausar'));
    toggle.click();check('JS Reloj: pausa conserva duración',!w.eval('cronoRunning')&&toggle.textContent.includes('Reanudar'));
    by('btnCronoReset').click();check('JS Reloj: reinicia cronómetro',by('cronoDisplay').textContent==='00:00.0'&&!w.eval('cronoRunning'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Reloj viewport '+width,()=>w.innerWidth===width);
      toggle.focus();
      const clockBox=d.querySelector('.reloj').getBoundingClientRect(),demoBox=d.querySelector('[data-js-demo="clock"]').getBoundingClientRect();
      const scroll=d.documentElement.scrollWidth,focused=d.activeElement===toggle;
      check('JS Reloj: reflujo y foco '+width+' (scroll='+scroll+', foco='+focused+')',scroll<=width+2&&focused);
      check('JS Reloj: carcasa dentro del escenario '+width,clockBox.left>=demoBox.left-1&&clockBox.right<=demoBox.right+1&&clockBox.width>0);
    }
  }
  frame.style.width='1366px';

  // Verifica todas las fronteras curriculares y una muestra representativa de aplicaciones reales.
  const seq = registry.activitySequences.js;
  const sections = [
    [seq.activities, 'laboratories', [3, 13, 26, 39]],
    [seq.laboratories, 'projects', [0, 11]],
    [seq.projects, 'nextCourse', [0, 15]],
  ];
  for (const [section, stage, indices] of sections) {
    for (const index of indices) {
      const item = section.items[index];
      try {
        frame.style.width = '1366px';
        await go('JAVASCRIPT/' + item.route);
        await waitFor(item.label + ' navegación compartida', () => page().querySelector('.academy-hud') && page().querySelector('[data-academy-practice-nav][data-mounted="true"]'));
        const docks = [...page().querySelectorAll('.academy-hud')];
        const links = [...docks[0].querySelectorAll('a')].map(a => decodeURIComponent(new URL(a.href).pathname));
        const route = x => x?.startsWith('../') ? '/curso/' + x.slice(3) : '/curso/JAVASCRIPT/' + x;
        const next = section.items[index+1] || registry.stageRoute('js',stage);
        if (docks.length !== 1 || !links.includes(route(section.indexRoute)) || !links.includes(route(next.route))) throw new Error('HUD duplicado o destino incorrecto');
        if (/^(Ejercicios|Proyectos)\//.test(item.route) && !page().querySelector('.academy-practice-header .academy-exercise-badge img')) throw new Error('Falta la cabecera de identidad compartida');
        if (index && !links.includes(route(section.items[index-1].route))) throw new Error('Falta el destino anterior');
        if (browser().getComputedStyle(page().body).getPropertyValue('--tech-accent').trim() !== '#facc15') throw new Error('Tema incorrecto');
        frame.style.width = '375px';
        await new Promise(resolve => setTimeout(resolve,50));
        const dock = docks[0].getBoundingClientRect();
        if (dock.width > browser().innerWidth + 1) throw new Error('HUD demasiado ancho en móvil');
        check('Actividad JS · ' + item.label + ' · navegación progresiva y tema', true);
      } catch (error) {
        check('Actividad JS · ' + item.label + ': ' + error.message, false);
      }
    }
  }

  // Los 16 proyectos de JavaScript se comprueban individualmente en los ocho tamaños acordados.
  const migrated = ["Algorithm Visualizer","Appointment Scheduler","Buscador de Peliculas","Calculator Pro","Data Analytics Studio","Finanzas APP","GitHub Profile Explorer","Inventory Manager","Mini Ecommerce","Notes Workspace","Object-Oriented RPG","Offline Productivity PWA","Quiz Tecnico","Spreadsheet Lite","Student Manager","Tablero Kanban"];
  const failuresByProject = [];
  for (const name of migrated) {
    try {
      frame.style.width='1366px';
      await go('JAVASCRIPT/Proyectos/'+name+'/index.html');
      await waitFor(name+' navegación común',()=>!!page().querySelector('[data-academy-practice-nav][data-mounted="true"]') && !!page().querySelector('.academy-hud'));
      const doc=page(); // Conserva el documento mientras se cambia su anchura.
      const main=doc.querySelector('main.academy-practice');
      const header=main?.querySelector(':scope > .academy-practice-header');
      const work=main?.querySelector(':scope > .academy-project-workspace');
      const actions=main?.querySelector(':scope > .academy-project-actions');
      const ok=(condition,message)=>{if(!condition)throw new Error(message);};
      ok(doc.querySelectorAll('main').length===1 && header?.querySelector('h1') && work && actions,'Estructura común incompleta');
      ok(doc.querySelectorAll('link[rel="stylesheet"]').length===1 && doc.querySelector('link[rel="stylesheet"]').href.endsWith('/academy.css'),'Hoja independiente');
      ok(header.querySelector('.academy-exercise-badge img') && doc.querySelectorAll('[data-academy-practice-nav] .academy-activity-rail-links > a').length===7,'Icono o destinos ausentes');
      ok(doc.querySelectorAll('.academy-hud').length===1,'HUD duplicado o ausente');
      for(const label of ['Guía','Rúbrica']){
        const link=[...actions.querySelectorAll('a')].find(a=>a.textContent.trim()===label);
        ok(link && (await browser().fetch(link.href)).ok,'Recurso inexistente: '+label);
      }
      for(const width of [320,375,390,768,1024,1366,1440,1920]){
        frame.style.width=width+'px';
        await waitFor(name+' viewport '+width,()=>browser().innerWidth===width);
        const mr=main.getBoundingClientRect(), hr=header.getBoundingClientRect(), wr=work.getBoundingClientRect();
        ok(doc.documentElement.scrollWidth<=width+1,'Desbordamiento a '+width);
        ok(Math.abs(hr.width-mr.width)<=2 && Math.abs(wr.width-mr.width)<=2,'Cabecera o práctica de ancho parcial a '+width);
        ok(mr.width<=1221 && mr.width>0,'Ancho fuera de contrato a '+width);
        ok([...work.querySelectorAll('input,select,textarea')].filter(el=>el.getBoundingClientRect().width>0).every(el=>el.getBoundingClientRect().right<=width+1),'Control fuera de pantalla a '+width);
      }
      frame.style.width='1366px';
      const by=id=>doc.getElementById(id);
      const submit=id=>by(id).dispatchEvent(new (browser().Event)('submit',{bubbles:true,cancelable:true}));
      if(name==='Calculator Pro'){
        for(const selector of ['[data-act="clear"]','[data-num="2"]','[data-op="+"]','[data-num="3"]','[data-act="eq"]'])work.querySelector(selector).click();
        ok(by('calcDisplay').textContent==='5','Calculadora no suma');
      }else if(name==='Algorithm Visualizer'){
        by('btnReset').click();ok(by('bars').children.length>0 && by('algoStatus').textContent.includes('restaurado'),'Reinicio del algoritmo');
      }else if(name==='Appointment Scheduler'){
        by('cTitle').value='Prueba CI';by('cDate').value='2099-01-01';by('cStart').value='09:00';by('cEnd').value='09:30';submit('citaForm');
        ok(by('cList').textContent.includes('Prueba CI'),'Registro de cita');
      }else if(name==='Data Analytics Studio'){
        by('btnAnalyze').click();ok(by('statsGrid').children.length>0,'Análisis CSV');
      }else if(name==='GitHub Profile Explorer'){
        ok(by('ghProfile').textContent.trim().length>0,'Fixture de perfil ausente');
      }else if(name==='Inventory Manager'){
        by('pSku').value='CI-001';by('pName').value='Prueba CI';by('pPrice').value='10';by('pStock').value='2';submit('invForm');
        ok(by('invList').textContent.includes('CI-001'),'Registro de inventario');
      }else if(name==='Notes Workspace'){
        await waitFor('IndexedDB inicializado',()=>by('notesList').children.length>0 && by('noteTitle').value.length>0);
        by('btnNewNote').click();
        await waitFor('Nueva nota visible',()=>by('noteStatus').textContent.includes('creada') && [...by('notesList').querySelectorAll('.note-item')].some(note=>note.textContent.includes('Nueva nota')));
        ok(by('noteTitle').value==='Nueva nota','Nota no seleccionada');
      }else if(name==='Object-Oriented RPG'){
        by('btnReset').click();ok(by('heroStats').textContent.includes('HP:') && by('enemyStats').textContent.includes('HP:'),'Reinicio de combate');
      }else if(name==='Offline Productivity PWA'){
        by('btnPomoReset').click();ok(by('pomoDisplay').textContent==='25:00','Reinicio de temporizador');
        by('pwaTaskInput').value='Prueba CI';submit('pwaTaskForm');ok(by('pwaTaskList').textContent.includes('Prueba CI'),'Registro de tarea');
      }else if(name==='Spreadsheet Lite'){
        ok(by('sheetBody').querySelectorAll('input').length>0,'Celdas no inicializadas');
      }else if(name==='Student Manager'){
        by('stName').value='Prueba CI';by('stSubject').value='HTML';by('stGrades').value='8,9';submit('studentForm');ok(by('stList').textContent.includes('Prueba CI'),'Registro de estudiante');
      }else if(name==='Buscador de Peliculas'){
        ok(by('buscador') && by('grid-peliculas'),'Controles de catálogo de películas ausentes');
        // Controla el orden de entrega incluso cuando el proveedor ignora AbortSignal.
        const w = browser(), original = w.fetch, requests = [];
        const grid = by('grid-peliculas');
        const edit = value => {
          by('buscador').value = value;
          by('buscador').dispatchEvent(new w.Event('input', { bubbles: true }));
        };
        w.fetch = (url, { signal }) => new Promise(resolve => {
          requests.push({ signal, deliver: name => resolve({
            ok: true, json: async () => [{ show: { id: 987, name } }]
          }) });
        });
        try {
          by('omdb-key').value = '';
          edit('primera-ci');
          await waitFor('CineSearch primera petición', () => requests.length === 1);
          edit('segunda-ci');
          ok(requests[0].signal.aborted, 'Falta cancelar al editar');
          requests[0].deliver('ObsoletaCI');
          await new Promise(resolve => w.setTimeout(resolve, 0));
          ok(!grid.textContent.includes('ObsoletaCI'), 'Respuesta obsoleta durante debounce');
          await waitFor('CineSearch segunda petición', () => requests.length === 2);
          requests[1].deliver('VigenteCI');
          await waitFor('CineSearch resultado vigente', () => grid.textContent.includes('VigenteCI'));
          edit('tercera-ci');
          await waitFor('CineSearch tercera petición', () => requests.length === 3);
          edit('');
          ok(requests[2].signal.aborted, 'Falta cancelar al borrar');
          const catalog = grid.textContent;
          requests[2].deliver('TardiaCI');
          await new Promise(resolve => w.setTimeout(resolve, 0));
          ok(catalog.trim() && grid.textContent === catalog && !catalog.includes('VigenteCI'), 'Catálogo alterado tras borrar');
          check('CineSearch cancela al editar y borrar y descarta entregas tardías', true);
        } finally {
          w.fetch = original;
        }
      }else if(name==='Finanzas APP'){
        by('concepto').value='Prueba CI';by('monto').value='25000';submit('form-transaccion');ok(by('lista').textContent.includes('Prueba CI'),'Registro de transacción financiera');
      }else if(name==='Mini Ecommerce'){
        const addBtn=work.querySelector('button[data-id], .btn-add, .product-card button');
        ok(Boolean(addBtn),'Botón de compra ausente en catálogo');
        addBtn.click();ok(by('sumTotal').textContent!=='$0','Carrito no actualiza total');
      }else if(name==='Quiz Tecnico'){
        await waitFor('Pregunta Quiz cargada',()=>by('optionsGrid').querySelectorAll('button').length>=2);
        by('optionsGrid').querySelector('button').click();
        ok(by('qFeedback').textContent.trim().length>0,'Retroalimentación de Quiz ausente');
      }else if(name==='Tablero Kanban'){
        by('texto-tarea').value='Prueba CI';submit('form-tarea');ok(work.textContent.includes('Prueba CI'),'Registro de tarea Kanban');
      }
      check('Proyecto '+name+': estructura, recursos, ocho resoluciones y función principal',true);
    }catch(error){failuresByProject.push(name+': '+error.message);}
  }
  frame.style.width='1366px';
  check('Dieciséis proyectos JS: '+failuresByProject.join(' | '),failuresByProject.length===0);
  // Proyectos 01/02: verifica el contrato del modelo y su interacción en el navegador real.
  {
    frame.style.width='1366px';await go('JAVASCRIPT/Proyectos/Calculator Pro/index.html');
    const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="calculator-pro"]');
    const click=selector=>{const b=root.querySelector(selector);b.focus();b.click();};
    const key=(el,k)=>{el.focus();const event=new w.KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true});el.dispatchEvent(event);return event.defaultPrevented;};
    const screen=by('calcDisplay'),read=()=>screen.textContent,err=()=>by('calcErr').textContent,hist=()=>by('calcHist').children.length;
    const keys=values=>values.map(k=>key(screen,k));
    check('JS Calculator Pro pantalla enfocada, teclado y ejecución inmediata',keys(['2','+','3','*','4','Enter']).every(Boolean)&&read()==='20'&&hist()===2&&d.activeElement===screen);
    click('[data-act="sign"]');check('JS Calculator Pro signo del resultado',read()==='-20');
    check('JS Calculator Pro cifra nueva sustituye resultado',key(screen,'2')&&read()==='2');
    click('[data-act="memoryAdd"]');click('[data-act="clear"]');click('[data-act="memoryRecall"]');
    check('JS Calculator Pro memoria independiente y anunciada',read()==='2'&&by('calcMemory').textContent==='Memoria: 2'&&hist()===2);
    click('[data-act="memoryClear"]');
    check('JS Calculator Pro MC no elimina historial ni cálculo',read()==='2'&&by('calcMemory').textContent==='Memoria: 0'&&hist()===2);
    keys(['Escape','2','+','-','Enter']);check('JS Calculator Pro operador incompleto sin falsa cuenta',err().includes('segundo')&&hist()===2&&by('calcPending').textContent.includes('2 -'));
    keys(['3','=']);check('JS Calculator Pro reemplaza operador, tecla igual',read()==='-1'&&hist()===3&&!err());
    keys(['Escape','1','/','0','Enter']);check('JS Calculator Pro división por cero y recuperación',err().includes('cero')&&hist()===3&&read()==='0');
    keys(['5']);check('JS Calculator Pro entrada tras fallo',read()==='5'&&!err());
    check('JS Calculator Pro Tab y atajos modificados no capturados',!key(screen,'Tab')&&screen.dispatchEvent(new w.KeyboardEvent('keydown',{key:'2',ctrlKey:true,bubbles:true,cancelable:true}))&&read()==='5');
    const seven=root.querySelector('[data-num="7"]');
    check('JS Calculator Pro Enter del botón no dispara cálculo',!key(seven,'Enter')&&read()==='5');seven.click();check('JS Calculator Pro botón agrega una cifra',read()==='57');
    const guide=d.querySelector('.academy-project-actions a');
    check('JS Calculator Pro teclado fuera del área no calcula',!key(guide,'9')&&read()==='57');
    check('JS Calculator Pro resultado y error identificados',screen.getAttribute('role')==='status'&&screen.tabIndex===0&&screen.hasAttribute('aria-label')&&by('calcErr').getAttribute('role')==='alert');
    click('[data-act="clear"]');for(let i=0;i<60;i++)click('[data-num="9"]');click('[data-op="+"]');click('[data-num="1"]');click('[data-act="eq"]');
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Calculator viewport '+width,()=>w.innerWidth===width);
      check('JS Calculator Pro historial largo sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&screen.getBoundingClientRect().right<=width+1);
    }
    frame.style.width='1366px';await go('JAVASCRIPT/Proyectos/Object-Oriented RPG/index.html');
  }
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),attack=by('btnAttack'),heal=by('btnHeal'),reset=by('btnReset');
    const hero=by('heroHpBar'),enemy=by('enemyHpBar'),log=by('battleLog'),status=by('battleStatus');
    const click=b=>{b.focus();b.click();};
    check('JS RPG vida inicial y progreso nativo con nombre',hero.tagName==='PROGRESS'&&enemy.tagName==='PROGRESS'&&hero.value===100&&enemy.value===90&&hero.max===100&&enemy.max===90&&hero.getAttribute('aria-label')&&enemy.getAttribute('aria-label'));
    click(heal);check('JS RPG cura real cero y respuesta del rival',log.textContent.includes('+0 HP')&&hero.value===84&&enemy.value===90);
    click(heal);check('JS RPG cura efectiva y foco tras agotar pociones',log.textContent.includes('+16 HP')&&hero.value===84&&heal.disabled&&d.activeElement===attack);
    click(reset);check('JS RPG reset conserva foco y restablece acciones',hero.value===100&&enemy.value===90&&!attack.disabled&&!heal.disabled&&d.activeElement===reset&&log.children.length===1);
    for(let i=0;i<5;i++)click(attack);
    check('JS RPG golpe final efectivo sin contraataque',hero.value===36&&enemy.value===0&&log.lastElementChild.textContent.includes('2 de daño'));
    check('JS RPG final bloqueado y foco en Reiniciar',attack.disabled&&heal.disabled&&status.textContent.includes('Victoria')&&d.activeElement===reset);
    check('JS RPG estado y registro accesibles, sin estilos en línea',status.getAttribute('role')==='status'&&log.getAttribute('role')==='log'&&log.tabIndex===0&&!hero.hasAttribute('style')&&!enemy.hasAttribute('style'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('RPG viewport '+width,()=>w.innerWidth===width);
      check('JS RPG progreso, registro y foco sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1&&hero.getBoundingClientRect().height>0&&enemy.getBoundingClientRect().width>0);
    }
    click(reset);check('JS RPG reinicia después de victoria',hero.value===100&&enemy.value===90&&!attack.disabled&&!heal.disabled&&status.textContent==='Tu turno.');
    frame.style.width='1366px';
  }

  // Proyectos 03/04: validación por tipo y límites, estado de sesión, foco y reflujo.
  {
    frame.style.width='1366px';await go('JAVASCRIPT/Proyectos/Student Manager/index.html');
    const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="student-manager"]');
    const name=by('stName'),subject=by('stSubject'),grades=by('stGrades'),list=by('stList'),search=by('stSearch'),count=by('stCount'),err=by('stError'),status=by('stStatus');
    const submit=()=>by('studentForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
    const set=(n,s,g)=>{name.value=n;subject.value=s;grades.value=g;};
    const query=q=>{search.value=q;search.dispatchEvent(new w.Event('input',{bubbles:true}));};
    check('JS Student estado inicial y roles de error/éxito',count.textContent==='1'&&err.getAttribute('role')==='alert'&&status.getAttribute('role')==='status');
    set('Ana CI','JS','8,,9');submit();
    check('JS Student coma sin nota rechazada, lista intacta y foco',count.textContent==='1'&&err.textContent.includes('vacías')&&grades.value==='8,,9'&&d.activeElement===grades&&!status.textContent);
    grades.value='';submit();
    check('JS Student falta de notas no equivale a cero',count.textContent==='1'&&err.textContent.includes('al menos')&&d.activeElement===grades);
    set('   ','JS','0');submit();
    check('JS Student nombre vacío no registra',count.textContent==='1'&&err.textContent.includes('obligatorios')&&d.activeElement===name);
    query('inexistente');
    check('JS Student búsqueda sin resultados no borra datos',count.textContent==='0'&&list.textContent.includes('No hay estudiantes'));
    set('Ana CI','JS','0,10');submit();
    check('JS Student alta visible pese al filtro, promedio y estado correctos',count.textContent==='2'&&!search.value&&list.textContent.includes('5 · Requiere refuerzo')&&status.textContent.includes('Ana CI')&&!err.textContent&&d.activeElement===name);
    check('JS Student nombre de alta verde con mensaje textual',status.classList.contains('academy-status-ok')&&[...list.querySelectorAll('strong.academy-status-ok')].some(n=>n.textContent.includes('Ana CI')));
    // El navegador bloquea submit nativo con campos requeridos vacíos: no conserva confirmación obsoleta.
    by('studentForm').querySelector('button[type=submit]').click();
    check('JS Student validación nativa limpia éxito anterior',count.textContent==='2'&&!status.textContent&&!!err.textContent);
    set('<b>Literal</b>','<img alt="literal">','8,10');submit();
    check('JS Student texto de entrada literal, sin HTML inyectado',count.textContent==='3'&&list.textContent.includes('<b>Literal</b>')&&!list.querySelector('b,img'));
    search.focus();query('LITERAL');check('JS Student filtro insensible a caso y foco conservado',count.textContent==='1'&&d.activeElement===search);
    query('');
    by('btnRunTests').click();check('JS Student pruebas integradas sin modificar listado',count.textContent==='3'&&by('testOut').textContent.split('✅').length===6&&!by('testOut').textContent.includes('❌'));
    set('Nombre'.repeat(70),'Materia'.repeat(60),'9');submit();
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Student viewport '+width,()=>w.innerWidth===width);
      check('JS Student nombre largo, status y controles sin desbordamiento '+width,d.documentElement.scrollWidth<=width+1&&[...root.querySelectorAll('input,button')].every(e=>!e.getBoundingClientRect().width||e.getBoundingClientRect().right<=width+1));
    }
    check('JS Student lista y mensajes sin estilos en línea',!list.querySelector('[style]')&&!status.hasAttribute('style'));
    frame.style.width='1366px';await go('JAVASCRIPT/Proyectos/Inventory Manager/index.html');
  }
  {
    const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="inventory-manager"]');
    const sku=by('pSku'),name=by('pName'),price=by('pPrice'),stock=by('pStock'),list=by('invList'),total=by('invTotal'),err=by('invErr'),status=by('invStatus');
    const submit=()=>by('invForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
    const set=(s,n,p,u)=>{sku.value=s;name.value=n;price.value=p;stock.value=u;};
    const row=s=>[...list.children].find(e=>e.dataset.sku===s);
    const move=(s,action)=>{const b=row(s).querySelector('[data-adjust='+action+']');b.focus();b.click();};
    check('JS Inventory valoración inicial y roles',total.textContent==='2600.00'&&list.children.length===2&&status.getAttribute('role')==='status'&&err.getAttribute('role')==='alert');
    set('CI','Producto','', '0');submit();check('JS Inventory precio vacío no equivale a cero',list.children.length===2&&d.activeElement===price&&err.textContent.includes('precio')&&total.textContent==='2600.00');
    set('CI','Producto','5','9007199254740992');submit();check('JS Inventory rechaza stock inseguro',list.children.length===2&&d.activeElement===stock&&err.textContent.includes('entero seguro'));
    set('CI','   ','5','0');submit();check('JS Inventory nombre vacío enfoca nombre',d.activeElement===name&&list.children.length===2);
    set(' ci ','<b>Literal</b>','10','2');submit();
    check('JS Inventory alta normaliza SKU y muestra literal, valor y foco',list.children.length===3&&total.textContent==='2620.00'&&row('CI').textContent.includes('<b>Literal</b>')&&!row('CI').querySelector('b')&&status.textContent.includes('CI')&&d.activeElement===sku);
    // El formulario reiniciado es inválido por SKU y nombre ausentes; se mantiene el inventario.
    by('invForm').querySelector('button[type=submit]').click();
    check('JS Inventory validación nativa limpia éxito anterior',total.textContent==='2620.00'&&!status.textContent&&!!err.textContent);
    set('ci','Duplicado','10','1');submit();check('JS Inventory duplicado por caja/caso conserva estado',list.children.length===3&&total.textContent==='2620.00'&&err.textContent.includes('duplicado')&&d.activeElement===sku);
    move('CI','sub');check('JS Inventory salida actualiza total y restaura foco por SKU',total.textContent==='2610.00'&&row('CI').textContent.includes('Stock: 1')&&d.activeElement===row('CI').querySelector('[data-adjust=sub]')&&status.textContent.includes('stock 1'));
    move('CI','sub');check('JS Inventory salida a cero válida',total.textContent==='2600.00'&&row('CI').textContent.includes('Stock: 0'));
    move('CI','sub');check('JS Inventory stock negativo rechazado, no cambia stock ni total',total.textContent==='2600.00'&&err.textContent.includes('insuficiente')&&!status.textContent&&d.activeElement===row('CI').querySelector('[data-adjust=sub]'));
    move('CI','add');check('JS Inventory entrada recupera error y mantiene foco',total.textContent==='2610.00'&&!err.textContent&&d.activeElement===row('CI').querySelector('[data-adjust=add]'));
    check('JS Inventory aviso de stock bajo textual y botones con nombre',row('CI').textContent.includes('Stock bajo')&&row('CI').querySelector('[data-adjust=add]').getAttribute('aria-label').includes('CI'));
    by('btnTestInv').click();check('JS Inventory pruebas integradas no cambian stock',total.textContent==='2610.00'&&by('invTestOut').textContent.split('✅').length===5&&!by('invTestOut').textContent.includes('❌'));
    set('SKU'.repeat(80),'Nombre'.repeat(80),'0','0');submit();
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Inventory viewport '+width,()=>w.innerWidth===width);
      check('JS Inventory SKU largo, status y controles sin desbordamiento '+width,d.documentElement.scrollWidth<=width+1&&[...root.querySelectorAll('input,button')].every(e=>!e.getBoundingClientRect().width||e.getBoundingClientRect().right<=width+1));
    }
    check('JS Inventory filas y mensajes sin estilos en línea',!list.querySelector('[style]')&&!status.hasAttribute('style'));
    frame.style.width='1366px';
  }

  // Proyectos 05/06: operaciones reales, recuperación, foco y siete anchos con texto largo.
  {
    const route='JAVASCRIPT/Proyectos/Finanzas APP/index.html',key='transacciones';
    await go(route);
    const previous=browser().localStorage.getItem(key);
    try {
      browser().localStorage.removeItem(key);await go(route);
      const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="finanzas-app"]');
      const add=(concept,amount,type='ingreso')=>{
        by('concepto').value=concept;by('monto').value=amount;by('tipo').value=type;
        by('form-transaccion').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
      };
      const count=()=>by('lista').querySelectorAll('[data-delete-id]').length;
      check('JS Finanzas inicia sin escribir ni registrar movimientos',count()===0&&w.localStorage.getItem(key)===null&&by('balance').textContent==='$0');
      for(const amount of ['-12','1.2','12abc','0','9007199254740992']){
        add('Rechazado',amount);
        check('JS Finanzas rechaza '+amount+' sin mutar y enfoca monto',count()===0&&w.localStorage.getItem(key)===null&&d.activeElement===by('monto')&&by('estado-finanzas').textContent.length>0);
      }
      add('Ingreso CI','50.000');add('Gasto CI','20000','gasto');
      const saved=w.localStorage.getItem(key);
      check('JS Finanzas balance 30000, ahorro 60% y leyenda 71/29',count()===2&&by('balance').textContent.replace(/\D/g,'')==='30000'&&by('tasa-ahorro').textContent==='60%'&&by('porcentaje-ingresos').textContent==='71%'&&by('porcentaje-gastos').textContent==='29%');
      check('JS Finanzas confirma altas y devuelve foco',JSON.parse(saved).length===2&&d.activeElement===by('concepto')&&by('estado-finanzas').textContent.includes('Gasto CI'));
      root.querySelector('[data-filtro="gasto"]').click();
      check('JS Finanzas filtra sin escribir ni modificar totales',count()===1&&by('balance').textContent.replace(/\D/g,'')==='30000'&&w.localStorage.getItem(key)===saved&&root.querySelector('[data-filtro="gasto"]').getAttribute('aria-pressed')==='true');
      by('buscar-movimiento').value='no coincide';by('buscar-movimiento').dispatchEvent(new w.Event('input',{bubbles:true}));
      check('JS Finanzas búsqueda vacía conserva historial y totales',count()===0&&by('lista').textContent.includes('Ningún')&&w.localStorage.getItem(key)===saved);
      const literal='<b>Literal</b> '+ 'Concepto'.repeat(30);
      add(literal,'1000');
      check('JS Finanzas muestra texto literal sin HTML ni filtro residual',count()===3&&by('lista').textContent.includes(literal)&&!by('lista').querySelector('b')&&by('buscar-movimiento').value==='');
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Finanzas texto largo sin desborde a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
      frame.style.width='1366px';
      const beforeClear=w.localStorage.getItem(key);
      by('btn-limpiar').click();
      check('JS Finanzas primera pulsación no elimina',count()===3&&w.localStorage.getItem(key)===beforeClear&&by('btn-limpiar').textContent.includes('Confirmar'));
      by('btn-limpiar').click();
      check('JS Finanzas segunda pulsación vacía y ofrece deshacer',count()===0&&JSON.parse(w.localStorage.getItem(key)).length===0&&by('btn-limpiar').textContent.includes('Deshacer'));
      by('btn-limpiar').click();
      check('JS Finanzas deshacer restaura historial exactamente',count()===3&&w.localStorage.getItem(key)===beforeClear);
      by('lista').querySelector('[data-delete-id]').click();
      const afterDelete=w.localStorage.getItem(key);
      check('JS Finanzas elimina solo ID seleccionado y restaura foco',count()===2&&JSON.parse(afterDelete).length===2&&d.activeElement===by('buscar-movimiento'));
      await go(route);
      check('JS Finanzas recarga conserva saldo e historial',browser().localStorage.getItem(key)===afterDelete&&page().querySelectorAll('#lista [data-delete-id]').length===2&&page().getElementById('balance').textContent.replace(/\D/g,'')==='30000');
      const raw=JSON.stringify([JSON.parse(afterDelete)[0],null]);
      browser().localStorage.setItem(key,raw);await go(route);
      const d2=page(),w2=browser(),b=id=>d2.getElementById(id);
      check('JS Finanzas recuperación parcial conserva datos originales',w2.localStorage.getItem(key)===raw&&d2.querySelectorAll('#lista [data-delete-id]').length===1&&b('storage-finanzas').textContent.includes('solo en memoria'));
      b('concepto').value='Sesión';b('monto').value='1';b('form-transaccion').dispatchEvent(new w2.Event('submit',{bubbles:true,cancelable:true}));
      check('JS Finanzas edición en memoria no sobrescribe original dañado',w2.localStorage.getItem(key)===raw&&d2.querySelectorAll('#lista [data-delete-id]').length===2);
    }finally{
      frame.style.width='1366px';
      if(previous===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,previous);
    }
  }
  {
    const route='JAVASCRIPT/Proyectos/Appointment Scheduler/index.html',key='curso_scheduler_v1';
    await go(route);const previous=browser().localStorage.getItem(key);
    try {
      browser().localStorage.removeItem(key);await go(route);
      const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="appointment-scheduler"]');
      const add=(title,start,end,date='2028-02-29')=>{
        by('cTitle').value=title;by('cDate').value=date;by('cStart').value=start;by('cEnd').value=end;
        by('citaForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
      };
      const count=()=>Number(by('cCount').textContent),now=new w.Date(),pad=n=>String(n).padStart(2,'0');
      check('JS Scheduler inicia vacío sin escritura y fecha local',count()===0&&w.localStorage.getItem(key)===null&&by('cDate').value===now.getFullYear()+'-'+pad(now.getMonth()+1)+'-'+pad(now.getDate()));
      add('Primera','09:00','10:00');const first=w.localStorage.getItem(key);
      check('JS Scheduler cita válida y foco de nueva entrada',count()===1&&JSON.parse(first).length===1&&d.activeElement===by('cTitle')&&by('cStatus').textContent.includes('Primera'));
      add('Choque','09:30','10:30');
      check('JS Scheduler rechaza solapamiento sin mutar y enfoca inicio',count()===1&&w.localStorage.getItem(key)===first&&by('cErr').textContent.includes('solapamiento')&&d.activeElement===by('cStart')&&by('cStatus').textContent==='');
      add('Contigua','10:00','11:00');
      const two=w.localStorage.getItem(key);
      check('JS Scheduler admite intervalo contiguo y orden cronológico',count()===2&&JSON.parse(two).map(c=>c.inicio).join(',')==='09:00,10:00');
      add('Invertida','12:00','11:00');
      check('JS Scheduler rechaza intervalo invertido y enfoca fin',count()===2&&w.localStorage.getItem(key)===two&&by('cErr').textContent.includes('mayor')&&d.activeElement===by('cEnd'));
      const literal='<b>Literal</b> '+ 'Cita'.repeat(60);
      add(literal,'11:00','12:00');
      check('JS Scheduler títulos literales, no HTML',count()===3&&by('cList').textContent.includes(literal)&&!by('cList').querySelector('b'));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Scheduler texto largo sin desborde a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
      frame.style.width='1366px';
      by('cList').querySelector('button').click();
      const afterCancel=w.localStorage.getItem(key);
      check('JS Scheduler cancela solo cita seleccionada y restaura foco',count()===2&&JSON.parse(afterCancel).map(c=>c.inicio).join(',')==='10:00,11:00'&&d.activeElement===by('cTitle'));
      await go(route);
      check('JS Scheduler recarga conserva dos citas',browser().localStorage.getItem(key)===afterCancel&&page().getElementById('cCount').textContent==='2');
      const raw=JSON.stringify([JSON.parse(afterCancel)[0],null]);
      browser().localStorage.setItem(key,raw);await go(route);
      const d2=page(),w2=browser(),b=id=>d2.getElementById(id);
      check('JS Scheduler recuperación parcial conserva original',w2.localStorage.getItem(key)===raw&&b('cCount').textContent==='1'&&b('cStorage').textContent.includes('solo en esta sesión'));
      b('cTitle').value='Sesión';b('cDate').value='2028-03-01';b('cStart').value='10:00';b('cEnd').value='11:00';
      b('citaForm').dispatchEvent(new w2.Event('submit',{bubbles:true,cancelable:true}));
      check('JS Scheduler edición de sesión no sobrescribe agenda dañada',w2.localStorage.getItem(key)===raw&&b('cCount').textContent==='2');
    }finally{
      frame.style.width='1366px';
      if(previous===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,previous);
    }
  }

  // Proyectos 07/08: cancelar continuaciones tardías, puntuar una vez y preservar datos históricos.
  {
    await go('JAVASCRIPT/Proyectos/Algorithm Visualizer/index.html');
    const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="algorithm-visualizer"]');
    const select=value=>{by('algoSelect').value=value;by('algoSelect').dispatchEvent(new w.Event('change',{bubbles:true}));};
    const initial='42, 15, 78, 23, 91, 8, 56, 34, 67, 19';
    const sorted='8, 15, 19, 23, 34, 42, 56, 67, 78, 91';
    const values=()=>by('algoValues').textContent.replace('Valores: ','');
    const busy=()=>by('btnStart').getAttribute('aria-disabled')==='true';
    by('speedRange').value='40';
    check('JS Algorithm barras y equivalentes textuales iniciales',values()===initial&&by('bars').querySelectorAll('[role="listitem"]').length===10&&by('targetVal').disabled&&!busy());
    for(const algo of ['bubble','selection','insertion','quick','linear','binary']){
      by('btnReset').click();select(algo);by('targetVal').value='56';
      by('btnStart').focus();by('btnStart').click();
      check('JS Algorithm '+algo+' ejecución activa conserva foco',busy()&&d.activeElement===by('btnStart'));
      by('btnReset').focus();by('btnReset').click();await new Promise(r=>setTimeout(r,90));
      check('JS Algorithm '+algo+' reset no recibe entrega tardía',values()===initial&&!busy()&&by('algoStatus').textContent.includes('restaurado')&&d.activeElement===by('btnReset'));
    }
    for(const algo of ['bubble','selection','insertion','quick']){
      by('btnReset').click();select(algo);by('btnStart').click();
      await waitFor('Algoritmo '+algo+' termina',()=>!busy());
      check('JS Algorithm '+algo+' orden completo y estados',values()===sorted&&by('bars').querySelectorAll('.sorted').length===10&&by('algoStatus').textContent.includes('listo'));
    }
    by('btnReset').click();select('linear');by('targetVal').value='';
    by('btnStart').click();
    check('JS Algorithm objetivo ausente no se interpreta como cero',!busy()&&d.activeElement===by('targetVal')&&by('algoStatus').textContent.includes('Escribe')&&values()===initial);
    by('targetVal').value='56';by('btnStart').click();await waitFor('Búsqueda lineal termina',()=>!busy());
    check('JS Algorithm lineal encuentra índice original',by('algoStatus').textContent.includes('índice 6')&&by('bars').querySelector('.found').textContent==='56'&&values()===initial);
    by('btnReset').click();select('binary');by('targetVal').value='56';by('btnStart').click();
    check('JS Algorithm binaria distingue preparación y copia ordenada',values()===sorted&&by('algoStatus').textContent.includes('ordenó'));
    await waitFor('Búsqueda binaria termina',()=>!busy());
    check('JS Algorithm binaria encuentra índice de copia',by('algoStatus').textContent.includes('índice 6')&&values()===sorted&&by('bars').querySelector('.found').getAttribute('aria-label').includes('encontrado'));
    by('targetVal').value='999';by('btnStart').click();by('algoSelect').focus();await waitFor('Búsqueda ausente termina',()=>!busy());
    check('JS Algorithm ausencia anunciada no roba foco',by('algoStatus').textContent.includes('No encontrado')&&d.activeElement===by('algoSelect')&&!by('bars').querySelector('.found'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
      check('JS Algorithm reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2&&by('bars').scrollWidth<=by('bars').clientWidth+2);
    }
    frame.style.width='1366px';
  }
  {
    const route='JAVASCRIPT/Proyectos/Quiz Tecnico/index.html',rankKey='curso_quiz_tecnico_top5_v1',missedKey='curso_quiz_tecnico_missed_v1';
    await go(route);const previousRank=browser().localStorage.getItem(rankKey),previousMissed=browser().localStorage.getItem(missedKey);
    try{
      browser().localStorage.removeItem(rankKey);browser().localStorage.removeItem(missedKey);await go(route);
      const d=page(),w=browser(),by=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="quiz-tecnico"]');
      const mode=value=>root.querySelector('[data-mode="'+value+'"]');
      const choose=i=>{const button=by('optionsGrid').querySelectorAll('.opt-btn')[i];button.focus();button.click();return button;};
      const topic=value=>{by('topicFilter').value=value;by('topicFilter').dispatchEvent(new w.Event('change',{bubbles:true}));};
      check('JS Quiz inicia banco de 15 y no escribe claves',by('qProgress').textContent==='Pregunta 1 / 15'&&w.localStorage.getItem(rankKey)===null&&w.localStorage.getItem(missedKey)===null);
      mode('review').click();
      check('JS Quiz refuerzo sin pendientes explica práctica general',by('qModeStatus').textContent.includes('No quedan')&&mode('review').getAttribute('aria-pressed')==='true'&&by('qProgress').textContent==='Pregunta 1 / 15');
      mode('study').click();const first=choose(1);first.click();
      check('JS Quiz estudio puntúa una sola vez y devuelve foco',by('qScore').textContent==='Puntos: 10'&&first.disabled&&d.activeElement===by('btnNext')&&by('qTimer').textContent.includes('Sin límite')&&!by('qExplanation').hidden);
      by('btnNext').click();
      check('JS Quiz avance semántico y foco del enunciado',by('qProgress').textContent==='Pregunta 2 / 15'&&by('qProgressTrack').getAttribute('aria-valuenow')==='7'&&by('progressFill').style.getPropertyValue('--quiz-progress')==='7%'&&d.activeElement===by('qText'));
      mode('exam').click();topic('CSS3');
      for(const [i,answer] of [0,2,1,1].entries()){
        choose(answer);
        check('JS Quiz examen pregunta '+(i+1)+' resuelta una vez',!by('btnNext').hidden&&[...by('optionsGrid').querySelectorAll('button')].every(b=>b.disabled));
        by('btnNext').click();
      }
      check('JS Quiz bonos separados de aciertos y resultado enfocado',by('resultDesc').textContent.includes('35 puntos')&&by('resultDesc').textContent.includes('3 de 4 aciertos (75%)')&&!by('resultTitle').textContent.includes('Excelente')&&d.activeElement===by('resultTitle'));
      by('playerName').value='<b>Prueba</b>';by('btnSaveScore').click();const saved=w.localStorage.getItem(rankKey);by('btnSaveScore').click();
      check('JS Quiz ranking único, literal y con contexto',JSON.parse(saved).length===1&&JSON.parse(saved)[0].score===35&&JSON.parse(saved)[0].total===4&&w.localStorage.getItem(rankKey)===saved&&!by('rankList').querySelector('b')&&by('rankList').textContent.includes('<b>Prueba</b>')&&d.activeElement===by('btnRestart'));
      check('JS Quiz refuerzo almacena error real',JSON.parse(w.localStorage.getItem(missedKey)).includes('css-flex-shrink'));
      mode('review').click();
      check('JS Quiz refuerzo selecciona solo fallo del tema',by('qProgress').textContent==='Pregunta 1 / 1'&&by('qText').textContent.includes('columna flex'));
      choose(0);by('btnNext').click();
      check('JS Quiz acierto retira pendiente y no habilita ranking',JSON.parse(w.localStorage.getItem(missedKey)).length===0&&by('btnSaveScore').disabled);
      mode('exam').click();topic('HTML5');
      // Adelanta el reloj monotónico de esta ventana para reproducir un callback retrasado sin esperar 15 segundos.
      const perf=w.performance,descriptor=Object.getOwnPropertyDescriptor(perf,'now'),realNow=perf.now.bind(perf);
      try{
        Object.defineProperty(perf,'now',{configurable:true,value:()=>realNow()+16000});
        by('topicFilter').focus();
        await waitFor('Reloj adelantado vence examen',()=>by('qFeedback').textContent.includes('Tiempo agotado'));
        check('JS Quiz timeout con reloj adelantado no roba foco ni puntúa',by('qScore').textContent==='Puntos: 0'&&d.activeElement===by('topicFilter')&&!by('btnNext').hidden);
        mode('study').focus();mode('study').click();await new Promise(r=>setTimeout(r,350));
        check('JS Quiz reloj anterior no modifica estudio',by('qTimer').textContent.includes('Sin límite')&&by('qFeedback').textContent===''&&d.activeElement===mode('study'));
      }finally{if(descriptor)Object.defineProperty(perf,'now',descriptor);else delete perf.now;}
      const rawRank=JSON.stringify([{name:'Alias'+ 'X'.repeat(180),score:35},null]),rawMissed=JSON.stringify(['html-details',null]);
      w.localStorage.setItem(rankKey,rawRank);w.localStorage.setItem(missedKey,rawMissed);await go(route);
      const d2=page(),w2=browser(),b=id=>d2.getElementById(id),r2=d2.querySelector('[data-project-demo="quiz-tecnico"]');
      check('JS Quiz recupera filas válidas y preserva originales',w2.localStorage.getItem(rankKey)===rawRank&&w2.localStorage.getItem(missedKey)===rawMissed&&b('rankList').textContent.includes('Alias')&&b('reviewCount').textContent==='1'&&b('qStorage').textContent.includes('solo en esta sesión'));
      r2.querySelector('[data-mode="study"]').click();b('optionsGrid').querySelectorAll('button')[1].click();
      check('JS Quiz corrige pendiente en memoria sin reescribir original',b('reviewCount').textContent==='0'&&w2.localStorage.getItem(missedKey)===rawMissed&&w2.localStorage.getItem(rankKey)===rawRank);
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Quiz alias y mensajes largos a '+width,r2.scrollWidth<=r2.clientWidth+2&&d2.documentElement.scrollWidth<=width+2);
      }
    }finally{
      frame.style.width='1366px';
      if(previousRank===null)browser().localStorage.removeItem(rankKey);else browser().localStorage.setItem(rankKey,previousRank);
      if(previousMissed===null)browser().localStorage.removeItem(missedKey);else browser().localStorage.setItem(missedKey,previousMissed);
    }
  }

  // Proyectos 09/10: datos restaurados no fiables, foco y cancelación de ficha independiente.
  {
    const route='JAVASCRIPT/Proyectos/Mini Ecommerce/index.html',key='curso_mini_ecommerce_cart_v1';
    await go(route);const old=browser().localStorage.getItem(key);
    try{
      const corrupt=JSON.stringify([null,{id:3,qty:2,price:-100,name:'<img src=x onerror=alert(1)>'},{id:3,qty:99},{id:99,qty:3},{id:1,qty:'4'},{id:5,qty:1}]);
      browser().localStorage.setItem(key,corrupt);
      await go(route);
      let d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="mini-ecommerce"]');
      const add=id=>root.querySelector('[data-add-id="'+id+'"]');
      check('JS Ecommerce recuperación canónica y acotada',b('cartCount').textContent==='4'&&b('cartItems').textContent.includes('Monitor IPS 27" QHD')&&!b('cartItems').querySelector('img[src="x"]')&&w.localStorage.getItem(key)===corrupt&&b('cartStorage').textContent.includes('solo en esta sesión'));
      const fmt=new w.Intl.NumberFormat('es-CO',{style:'currency',currency:'USD',maximumFractionDigits:0});
      check('JS Ecommerce precio canónico pese a JSON manipulado',b('sumSub').textContent===fmt.format(932));
      check('JS Ecommerce comillas en atributo alt y sin stock',add(3).disabled&&add(3).closest('article').querySelector('img').alt==='Monitor IPS 27" QHD');
      add(1).click();
      check('JS Ecommerce mutación en sesión conserva copia original',w.localStorage.getItem(key)===corrupt&&b('cartCount').textContent==='5');
      w.localStorage.removeItem(key);await go(route);d=page();w=browser();root=d.querySelector('[data-project-demo="mini-ecommerce"]');
      check('JS Ecommerce inicialización sana no guarda por render',w.localStorage.getItem(key)===null&&w.getComputedStyle(b('discountRow')).display==='none');
      add(1).focus();add(1).click();check('JS Ecommerce foco al reconstruir catálogo',d.activeElement===add(1)&&b('cartCount').textContent==='1');
      add(1).click();add(2).click();b('couponInput').value='DEV10';b('btnApplyCoupon').click();
      check('JS Ecommerce total y descuento reproducibles',b('cartCount').textContent==='3'&&b('sumSub').textContent===fmt.format(232)&&b('sumDisc').textContent==='-'+fmt.format(23)&&b('sumTax').textContent===fmt.format(40)&&b('sumTotal').textContent===fmt.format(249));
      await go(route);d=page();w=browser();root=d.querySelector('[data-project-demo="mini-ecommerce"]');
      check('JS Ecommerce recarga conserva cantidades no cupón',b('cartCount').textContent==='3'&&b('couponInput').value===''&&b('discountRow').hidden);
      b('couponInput').value='DEV10';b('btnApplyCoupon').click();b('btnClearCart').click();
      check('JS Ecommerce vaciado reinicia cupón y stock',b('cartCount').textContent==='0'&&b('couponInput').value===''&&b('discountRow').hidden&&!add(3).disabled);
      for(let i=0;i<5;i++){add(1).focus();add(1).click();}
      check('JS Ecommerce máximo y foco en restar',add(1).disabled&&b('cartCount').textContent==='5'&&d.activeElement.dataset.action==='dec');
      b('cartItems').querySelector('[data-action="del"]').focus();b('cartItems').querySelector('[data-action="del"]').click();
      check('JS Ecommerce eliminación devuelve foco y libera stock',b('cartCount').textContent==='0'&&d.activeElement===add(1));
      const cat=root.querySelector('[data-cat="Pantallas"]');cat.click();b('sortSelect').value='asc';b('sortSelect').dispatchEvent(new w.Event('change',{bubbles:true}));
      check('JS Ecommerce orden y categoría con estado accesible',cat.getAttribute('aria-pressed')==='true'&&[...b('catalogGrid').querySelectorAll('[data-add-id]')].map(el=>el.dataset.addId).join(',')==='3,4');
      b('searchInput').value='no-existe-ci';b('searchInput').dispatchEvent(new w.Event('input',{bubbles:true}));
      check('JS Ecommerce filtro sin coincidencias',b('catalogGrid').textContent.includes('No hay productos'));
      b('searchInput').value='';b('searchInput').dispatchEvent(new w.Event('input',{bubbles:true}));add(3).click();b('btnCheckout').click();
      check('JS Ecommerce compra solo simulada sin ítems',b('checkoutMsg').textContent.includes('Pedido confirmado')&&b('cartCount').textContent==='0');
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Ecommerce reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
    }finally{frame.style.width='1366px';if(old===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,old);}
  }
  {
    const route='JAVASCRIPT/Proyectos/Buscador de Peliculas/index.html',fav='cinesearch_favorites_v1',watch='cinesearch_watchlist_v1';
    await go(route);const oldFav=browser().localStorage.getItem(fav),oldWatch=browser().localStorage.getItem(watch);
    try{
      browser().localStorage.setItem(fav,JSON.stringify([null,{imdbID:'tt0468569',Title:'Batman: The Dark Knight',Year:'2008',Type:'movie'},{imdbID:'tt0468569',Title:'Duplicado'}]));
      browser().localStorage.removeItem(watch);await go(route);
      const d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="buscador-de-peliculas"]'),requests=[],original=w.fetch;
      const originalFav=w.localStorage.getItem(fav);
      check('JS Cine lista dañada admite registro válido',b('favCount').textContent==='1'&&b('watchCount').textContent==='0'&&b('estado-listas').textContent.includes('solo en esta sesión'));
      const btn=(id,action)=>root.querySelector('[data-id="'+id+'"][data-action="'+action+'"]');
      btn('tt0468569','watch').focus();btn('tt0468569','watch').click();
      check('JS Cine alternar lista independiente preserva foco',b('watchCount').textContent==='1'&&b('favCount').textContent==='1'&&d.activeElement===btn('tt0468569','watch')&&d.activeElement.getAttribute('aria-pressed')==='true');
      btn('tt0468569','fav').click();
      check('JS Cine lista dañada cambia en sesión sin reescribir original',b('favCount').textContent==='0'&&w.localStorage.getItem(fav)===originalFav&&JSON.parse(w.localStorage.getItem(watch)).length===1);
      w.fetch=(url,{signal}={})=>new Promise(resolve=>requests.push({url:String(url),signal,deliver:data=>resolve({ok:true,json:async()=>data})}));
      try{
        b('omdb-key').value='fixture';b('buscador').value='ci detalle';b('buscador').dispatchEvent(new w.Event('input',{bubbles:true}));
        await waitFor('Cine detalle búsqueda fixture',()=>requests.length===1);
        requests[0].deliver({Response:'True',Search:[{imdbID:'tt1234567',Title:'PrimeraCI',Year:'2001',Type:'movie'},{imdbID:'tt1234568',Title:'SegundaCI',Year:'2002',Type:'movie'},null]});
        await waitFor('Cine detalle tarjetas normalizadas',()=>!!btn('tt1234567','detail'));
        btn('tt1234567','detail').focus();btn('tt1234567','detail').click();
        await waitFor('Cine ficha primera solicitud',()=>requests.length===2);
        check('JS Cine dialog inmediato accesible',b('modal-detalle').open&&b('modal-detalle').getAttribute('aria-labelledby')==='cine-detail-title'&&b('cine-detail-title').textContent.includes('Cargando'));
        b('btn-cerrar-modal').click();
        check('JS Cine cerrar aborta ficha',requests[1].signal.aborted&&!b('modal-detalle').open);
        btn('tt1234568','detail').click();
        await waitFor('Cine ficha segunda solicitud',()=>requests.length===3);
        requests[2].deliver({Response:'True',imdbID:'tt1234568',Title:'VigenteCI',Year:'2002',Plot:'Sinopsis fixture'});
        await waitFor('Cine ficha vigente',()=>b('modal-contenido').textContent.includes('VigenteCI'));
        requests[1].deliver({Response:'True',imdbID:'tt1234567',Title:'TardíaCI',Year:'2001',Plot:'Obsoleta'});
        await new Promise(r=>setTimeout(r,20));
        check('JS Cine ficha vieja no sobreescribe vigente',b('modal-detalle').open&&b('modal-contenido').textContent.includes('VigenteCI')&&!b('modal-contenido').textContent.includes('TardíaCI'));
        b('btn-cerrar-modal').click();
        check('JS Cine cierre final',!b('modal-detalle').open);
      }finally{w.fetch=original;}
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Cine reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
    }finally{frame.style.width='1366px';for(const [key,value] of [[fav,oldFav],[watch,oldWatch]])if(value===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,value);}
  }


  // Proyectos 11/12: caché y entrega remota obsoleta; CSV sin desalineación ni datos anteriores.
  {
    const route='JAVASCRIPT/Proyectos/GitHub Profile Explorer/index.html';
    await go(route);const d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="github-profile-explorer"]'),requests=[],original=w.fetch;
    const edit=value=>{b('ghUser').value=value;b('ghUser').dispatchEvent(new w.Event('input',{bubbles:true}));};
    const submit=()=>b('ghForm').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));
    const deliver=(key,profile,repos,status=200)=>{
      requests.find(r=>r.url.endsWith('/'+key)).deliver(profile);
      requests.find(r=>r.url.includes('/'+key+'/repos')).deliver(repos,status);
    };
    check('JS GitHub fixture inicial local y etiquetado',b('ghStatus').textContent.includes('ficticia')&&b('ghStatus').getAttribute('role')==='status'&&!!d.querySelector('label[for="ghUser"]'));
    w.fetch=(url,{signal}={})=>new Promise(resolve=>requests.push({url:String(url),signal,deliver:(data,status=200)=>resolve({ok:status>=200&&status<300,status,json:async()=>data})}));
    try{
      edit('no valido');submit();check('JS GitHub entrada inválida sin red',requests.length===0&&b('ghStatus').textContent.includes('usuario válido'));
      edit('segundo');b('ghUser').focus();submit();await waitFor('GitHub dos solicitudes',()=>requests.length===2);
      deliver('segundo',{login:'segundo',name:'SegundoCI',bio:'<img src=x onerror=alert(1)> '+ 'B'.repeat(150),public_repos:2,followers:3},[{name:'RepoCI'+'X'.repeat(130),language:'JavaScript',stargazers_count:5}]);
      await waitFor('GitHub perfil recibido',()=>b('ghProfile').textContent.includes('SegundoCI'));
      check('JS GitHub bio externa literal y foco',b('ghProfile').textContent.includes('<img src=x')&&!b('ghProfile').querySelector('img[src="x"]')&&d.activeElement===b('ghUser'));
      edit('primero');submit();await waitFor('GitHub solicitud pendiente',()=>requests.length===4);
      edit('segundo');submit();
      check('JS GitHub caché completa sin red cancela anterior',requests.length===4&&requests.filter(r=>r.url.includes('/primero')).every(r=>r.signal.aborted)&&b('ghStatus').textContent.includes('Caché'));
      deliver('primero',{login:'primero',name:'TardíoCI'},[]);await new Promise(r=>setTimeout(r,20));
      check('JS GitHub entrega vieja no sustituye caché',b('ghProfile').textContent.includes('SegundoCI')&&!b('ghProfile').textContent.includes('TardíoCI'));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS GitHub reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
      frame.style.width='1366px';edit('parcial');submit();await waitFor('GitHub consulta parcial',()=>requests.length===6);
      deliver('parcial',{login:'parcial',name:'ParcialCI',public_repos:1,followers:0},null,403);
      await waitFor('GitHub fallo parcial',()=>b('ghStatus').textContent.includes('repositorios no disponibles'));
      check('JS GitHub perfil sin repositorios no falsea vacío',b('ghProfile').textContent.includes('ParcialCI')&&b('ghProfile').textContent.includes('No se pudieron consultar'));
      edit('parcial');submit();await waitFor('GitHub no almacena fallo parcial',()=>requests.length===8);
      const retries=requests.slice(-2);edit('');check('JS GitHub edición invalida las dos solicitudes',retries.every(r=>r.signal.aborted)&&b('ghProfile').children.length===0);
      retries.forEach(r=>r.deliver(r.url.endsWith('/repos?sort=updated&per_page=6')?[]:{login:'parcial',name:'ObsoletoCI'}));await new Promise(r=>setTimeout(r,20));
      check('JS GitHub edición conserva estado limpio',b('ghProfile').children.length===0&&b('ghStatus').textContent.includes('Entrada editada'));
      edit('inexistente');submit();await waitFor('GitHub petición error',()=>requests.length===10);
      requests.at(-2).deliver([],404);requests.at(-1).deliver({},404);
      await waitFor('GitHub respaldo error',()=>b('ghStatus').textContent.includes('DEMO local'));
      check('JS GitHub respaldo distinguible de perfil solicitado',b('ghStatus').textContent.includes('@inexistente')&&b('ghProfile').textContent.includes('Demo Offline'));
    }finally{w.fetch=original;frame.style.width='1366px';}
  }
  {
    const route='JAVASCRIPT/Proyectos/Data Analytics Studio/index.html';
    await go(route);const d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="data-analytics-studio"]');
    const edit=value=>{b('csvInput').value=value;b('csvInput').dispatchEvent(new w.Event('input',{bubbles:true}));};
    const rows=()=>[...b('csvRows').querySelectorAll('tr')].map(tr=>[...tr.children].map(x=>x.textContent));
    const stats=()=>[...b('statsGrid').querySelectorAll('strong')].map(x=>x.textContent);
    const analyze=()=>b('btnAnalyze').click();
    check('JS Analytics muestra y etiquetas',stats().join('|')==='4|625|156.25|95 / 260'&&rows().length===4&&!!d.querySelector('label[for="csvInput"]')&&!!d.querySelector('label[for="csvFile"]'));
    edit('categoria,ventas\n"Primera, norte",10\nErrónea,x\nVacía,\n"Con ""comilla""",-5\nCero,0');
    check('JS Analytics editar retira cifras obsoletas',stats().length===0&&rows().length===0);analyze();
    check('JS Analytics pares correctos y resumen',JSON.stringify(rows())===JSON.stringify([['Primera, norte','10'],['Con "comilla"','-5'],['Cero','0']])&&stats().join('|')==='3|5|1.67|-5 / 10'&&b('csvStatus').textContent.includes('3, 4'));
    check('JS Analytics alternativa textual a Canvas',b('chartCanvas').getAttribute('aria-hidden')==='true'&&!!root.querySelector('table caption'));
    edit('a,b\n"sin cerrar,2');analyze();
    check('JS Analytics error sintáctico sin resultados viejos',stats().length===0&&rows().length===0&&b('csvStatus').textContent.includes('sin cerrar'));
    edit('a,b\nA,');analyze();
    check('JS Analytics ausencia no se convierte a cero',stats().join('|')==='0|0|N/D|N/D / N/D'&&rows().length===0);
    edit('a,b\n'+Array.from({length:13},(_,i)=>'Registro'+(i+1)+'X'.repeat(100)+','+(i-6)).join('\n'));analyze();
    check('JS Analytics primera página y suma completa',rows().length===12&&stats().join('|')==='13|0|0|-6 / 6'&&b('csvPrev').disabled&&!b('csvNext').disabled);
    b('csvNext').focus();b('csvNext').click();
    check('JS Analytics segunda página y foco conservado',rows().length===1&&rows()[0][1]==='6'&&b('csvNext').disabled&&d.activeElement===b('csvPrev')&&b('csvPage').textContent.includes('13–13'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
      check('JS Analytics reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
    }
    frame.style.width='1366px';
    const file=b('csvFile');
    try{
      let release;Object.defineProperty(file,'files',{configurable:true,value:[{size:20,text:()=>new Promise(resolve=>{release=resolve})}]});
      file.dispatchEvent(new w.Event('change',{bubbles:true}));
      edit('a,b\nVigente,7');analyze();release('a,b\nViejo,99');await new Promise(r=>setTimeout(r,20));
      check('JS Analytics lectura anterior no reemplaza edición',rows()[0][0]==='Vigente'&&rows()[0][1]==='7'&&!b('csvInput').value.includes('Viejo'));
      Object.defineProperty(file,'files',{configurable:true,value:[new w.File(['a,b\nArchivo,9'],'prueba.csv',{type:'text/csv'})]});
      file.dispatchEvent(new w.Event('change',{bubbles:true}));await waitFor('Analytics archivo local',()=>rows()[0]?.[0]==='Archivo');
      check('JS Analytics importación local real',rows()[0][1]==='9'&&b('csvStatus').textContent.includes('1 registros válidos'));
    }finally{delete file.files;frame.style.width='1366px';}
  }


  // Proyectos 13/14: identidades, movimiento/selección por teclado y persistencia de datos.
  {
    const route='JAVASCRIPT/Proyectos/Tablero Kanban/index.html',key='kanban_estado';
    await go(route);const old=browser().localStorage.getItem(key);
    try{
      const raw=JSON.stringify({pendiente:[null,{id:'1',texto:'TareaCI'+'X'.repeat(150),prioridad:'alta'}],progreso:[{id:'1',texto:'DuplicadoCI'},{id:'2',texto:'Válida',prioridad:'baja'}],completado:[]});
      browser().localStorage.setItem(key,raw);await go(route);
      let d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="tablero-kanban"]');
      const card=id=>[...root.querySelectorAll('.tarjeta')].find(el=>el.dataset.id===id);
      const action=(id,a)=>card(id).querySelector('[data-action="'+a+'"]');
      check('JS Kanban recuperación parcial y original',root.querySelectorAll('.tarjeta').length===2&&!root.textContent.includes('DuplicadoCI')&&w.localStorage.getItem(key)===raw&&b('kanban-storage').textContent.includes('solo en esta sesión'));
      action('1','next').focus();action('1','next').click();
      check('JS Kanban mueve con botón y restaura foco',card('1').closest('.columna').dataset.columna==='progreso'&&d.activeElement===action('1','next')&&w.localStorage.getItem(key)===raw);
      action('1','next').focus();action('1','next').click();
      check('JS Kanban extremo conserva foco en control de tarjeta',card('1').closest('.columna').dataset.columna==='completado'&&card('1').contains(d.activeElement));
      b('filtro-prioridad').value='alta';b('filtro-prioridad').dispatchEvent(new w.Event('change',{bubbles:true}));
      check('JS Kanban filtro solo cambia vista',root.querySelectorAll('.tarjeta').length===1&&w.localStorage.getItem(key)===raw);
      b('filtro-prioridad').value='todas';b('filtro-prioridad').dispatchEvent(new w.Event('change',{bubbles:true}));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Kanban reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
      frame.style.width='1366px';w.localStorage.setItem(key,JSON.stringify({pendiente:[],progreso:[],completado:[]}));await go(route);d=page();w=browser();root=d.querySelector('[data-project-demo="tablero-kanban"]');
      const prior=w.Date.now;try{
        w.Date.now=()=>123;
        for(const value of ['Primera CI','Segunda CI']){b('texto-tarea').value=value;b('form-tarea').dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));}
      }finally{w.Date.now=prior;}
      check('JS Kanban dos altas misma marca temporal conservan IDs',JSON.parse(w.localStorage.getItem(key)).pendiente.map(n=>n.id).join(',')==='123,123-1');
      const transfer=new w.DataTransfer();transfer.setData('text/plain',JSON.stringify({id:'123',origen:'pendiente'}));
      root.querySelector('[data-columna="progreso"] .contenedor-tarjetas').dispatchEvent(new w.DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:transfer}));
      check('JS Kanban arrastre actualiza estado persistido',card('123').closest('.columna').dataset.columna==='progreso'&&JSON.parse(w.localStorage.getItem(key)).progreso[0].id==='123');
      await go(route);d=page();w=browser();root=d.querySelector('[data-project-demo="tablero-kanban"]');
      check('JS Kanban recarga mantiene movimiento',card('123').closest('.columna').dataset.columna==='progreso');
      action('123','delete').focus();action('123','delete').click();
      check('JS Kanban eliminación persistida y foco predecible',!card('123')&&JSON.parse(w.localStorage.getItem(key)).progreso.length===0&&d.activeElement===b('texto-tarea'));
    }finally{frame.style.width='1366px';if(old===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,old);}
  }
  {
    const route='JAVASCRIPT/Proyectos/Notes Workspace/index.html';
    await go(route);
    let d=page(),w=browser(),b=id=>d.getElementById(id),root=d.querySelector('[data-project-demo="notes-workspace"]');
    const ready=()=>b('btnNewNote').getAttribute('aria-disabled')==='false';
    await waitFor('Notes inicialización real',ready);
    check('JS Notes origen persistente y etiquetas',b('noteStorage').textContent.includes('IndexedDB')&&!!d.querySelector('label[for="noteTitle"]')&&!!d.querySelector('label[for="noteBody"]'));
    const edit=(id,value)=>{b(id).value=value;b(id).dispatchEvent(new w.Event('input',{bubbles:true}));};
    let createdId=null;
    const noteBtn=()=>[...b('notesList').querySelectorAll('button')].find(x=>x.dataset.id===createdId);
    try{
      b('btnNewNote').click();await waitFor('Notes alta y transacción',()=>ready()&&b('noteTitle').value==='Nueva nota');createdId=b('notesList').querySelector('button[aria-pressed="true"]').dataset.id;
      check('JS Notes nueva nota con foco',d.activeElement===b('noteTitle')&&b('noteStatus').textContent.includes('IndexedDB'));
      edit('noteTitle','Nota CI '+'X'.repeat(160));edit('noteTag','ci-tag');edit('noteBody','<img src=x onerror=alert(1)> '+'B'.repeat(200));
      check('JS Notes texto externo literal y edición pendiente',b('notePreview').textContent.includes('<img src=x')&&!b('notePreview').querySelector('img')&&b('btnDiscardNote').getAttribute('aria-disabled')==='false');
      b('btnNewNote').click();check('JS Notes impide pérdida por nueva nota',b('noteTitle').value.includes('Nota CI')&&b('noteStatus').textContent.includes('Guarda o descarta'));
      b('btnSaveNote').click();await waitFor('Notes guardar transacción real',()=>ready()&&!!noteBtn());
      check('JS Notes guardado anunciado por medio real',b('noteStatus').textContent.includes('IndexedDB')&&b('btnDiscardNote').getAttribute('aria-disabled')==='true');
      b('btnFavNote').click();await waitFor('Notes favorito persistido',()=>ready()&&b('btnFavNote').getAttribute('aria-pressed')==='true');
      check('JS Notes favorito identificado',noteBtn().textContent.includes('⭐'));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        check('JS Notes reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2);
      }
      frame.style.width='1366px';await go(route);d=page();w=browser();root=d.querySelector('[data-project-demo="notes-workspace"]');
      await waitFor('Notes recarga y nota persistida',()=>ready()&&!!noteBtn());
      if(noteBtn().getAttribute('aria-pressed')!=='true'){noteBtn().focus();noteBtn().click();}
      check('JS Notes recarga conserva cuerpo y favorito',b('noteBody').value.includes('<img src=x')&&b('btnFavNote').getAttribute('aria-pressed')==='true');
      edit('noteSearch','ci-tag');check('JS Notes filtra por etiqueta',b('notesList').querySelectorAll('button').length>=1&&!!noteBtn());
      edit('noteBody','texto no guardado');b('btnDiscardNote').click();
      check('JS Notes descartar vuelve a versión guardada',b('noteBody').value.includes('<img src=x'));
      edit('noteSearch','');b('btnDelNote').click();await waitFor('Notes eliminación confirmada',()=>ready()&&!noteBtn());
      await go(route);d=page();w=browser();await waitFor('Notes recarga tras eliminar',ready);
      check('JS Notes borrado persistido en IndexedDB',!noteBtn());createdId=null;
    }finally{
      frame.style.width='1366px';
      if(createdId){
        edit('noteSearch','');
        if(noteBtn()){
          if(b('btnDiscardNote').getAttribute('aria-disabled')==='false')b('btnDiscardNote').click();
          if(noteBtn().getAttribute('aria-pressed')!=='true')noteBtn().click();
          b('btnDelNote').click();await waitFor('Notes limpia fixture',ready);
        }
      }
    }
  }


  // Proyecto 15: comprueba motor y adaptación de celdas reales sin reconstruir tabla.
  {
    const route='JAVASCRIPT/Proyectos/Spreadsheet Lite/index.html',key='curso_spreadsheet_v1';
    await go(route);const previous=browser().localStorage.getItem(key);
    try{
      const raw=JSON.stringify({A1:'10',A2:'25',A3:'15',A4:'=SUM(A3:A1)',B1:'=A4*2',C1:'<img src=x onerror=alert(1)>'});
      browser().localStorage.setItem(key,raw);await go(route);
      let d=page(),w=browser(),root=d.querySelector('[data-project-demo="spreadsheet-lite"]');
      const cell=id=>d.querySelector('[data-cell="'+id+'"]');
      const keydown=(el,key)=>el.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
      const value=(id,text)=>{const input=cell(id);input.focus();input.value=text;keydown(input,'Enter');return input};
      check('JS Spreadsheet tabla semántica con 20 celdas',root.querySelectorAll('tbody input').length===20&&root.querySelectorAll('th[scope="row"]').length===5&&!!root.querySelector('caption')&&cell('A4').getAttribute('aria-label')==='Celda A4');
      check('JS Spreadsheet cálculo y literal sin HTML',cell('A4').value==='50'&&cell('B1').value==='100'&&cell('C1').value.includes('<img src=x')&&!root.querySelector('img'));
      const A4=cell('A4'),A2=cell('A2'),B2=cell('B2');
      A4.focus();check('JS Spreadsheet enfocar muestra fórmula original',d.activeElement===A4&&A4.value==='=SUM(A3:A1)');
      A2.focus();check('JS Spreadsheet recorrer sin escribir ni destruir foco',d.activeElement===A2&&A4.value==='50'&&w.localStorage.getItem(key)===raw&&cell('A4')===A4);
      A2.value='5';keydown(A2,'Enter');
      check('JS Spreadsheet Enter confirma sin perder foco',d.activeElement===A2&&cell('A4')===A4&&A4.value==='30'&&cell('B1').value==='60'&&JSON.parse(w.localStorage.getItem(key)).A2==='5');
      A2.value='999';keydown(A2,'Escape');B2.focus();
      check('JS Spreadsheet Escape y desplazamiento de foco conservan estado',d.activeElement===B2&&cell('A2')===A2&&cell('B2')===B2&&A2.value==='5'&&JSON.parse(w.localStorage.getItem(key)).A2==='5');
      value('D1','=A1/0');B2.focus();
      value('D2','=D1+1');B2.focus();
      check('JS Spreadsheet división y error propagado visibles',cell('D1').value==='#DIV/0!'&&cell('D2').value==='#DIV/0!'&&cell('D2').getAttribute('aria-invalid')==='true');
      value('C2','=C3');value('C3','=C2');B2.focus();
      check('JS Spreadsheet ciclo indirecto',cell('C2').value==='#CICLO!'&&cell('C3').value==='#CICLO!');
      value('D3','=SUM(A1:E3)');B2.focus();
      check('JS Spreadsheet referencia fuera de rango',cell('D3').value==='#REF!');
      value('D4','1e308');value('D5','=D4*2');B2.focus();
      check('JS Spreadsheet desbordamiento numérico como error',cell('D5').value==='#ERROR!');
      value('C1','X'.repeat(200));B2.focus();
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
        const scroll=root.querySelector('.sheet-scroll');scroll.focus();
        check('JS Spreadsheet reflujo a '+width,root.scrollWidth<=root.clientWidth+2&&d.documentElement.scrollWidth<=width+2&&d.activeElement===scroll&&scroll.clientWidth>0);
      }
      frame.style.width='1366px';await go(route);d=page();w=browser();
      check('JS Spreadsheet recarga conserva resultado',cell('A4').value==='30'&&cell('D2').value==='#DIV/0!');
      cell('A4').focus();check('JS Spreadsheet recarga conserva fórmula',cell('A4').value==='=SUM(A3:A1)');
      const incompatible=JSON.stringify({A1:'20',D1:'=A1*2',Z9:'copia histórica',B2:null});
      w.localStorage.setItem(key,incompatible);await go(route);d=page();w=browser();
      check('JS Spreadsheet recuperación parcial no reescribe',cell('A1').value==='20'&&cell('D1').value==='40'&&w.localStorage.getItem(key)===incompatible&&d.getElementById('sheetStorage').textContent.includes('solo en esta sesión'));
      value('A1','7');cell('B1').focus();
      check('JS Spreadsheet edición de sesión conserva respaldo',cell('D1').value==='14'&&w.localStorage.getItem(key)===incompatible&&d.getElementById('sheetStatus').textContent.includes('Cambio de sesión'));
    }finally{frame.style.width='1366px';if(previous===null)browser().localStorage.removeItem(key);else browser().localStorage.setItem(key,previous);}
  }

  await go('JAVASCRIPT/Proyectos/index.html');
  const exhibition = page().querySelector('[data-exhibition-continuation]');
  check('JavaScript: exhibición conduce al primer proyecto', Boolean(exhibition && [...exhibition.querySelectorAll('a')].some(link => decodeURIComponent(new URL(link.href).pathname).endsWith('/JAVASCRIPT/' + seq.projects.items[0].route))));

  // Comprueba un cálculo real sin abrir diálogos interactivos durante la prueba.
  await go('JAVASCRIPT/Ejercicios/Fundamentos/04 Calculadora Básica/index.html');
  const answers = ['2','3'];
  browser().prompt = () => answers.shift() ?? null;
  page().getElementById('operacion').value = '1';
  page().getElementById('calcular').click();
  check('JavaScript: calculadora centralizada conserva suma y resultado visible', page().getElementById('respuesta').textContent.includes('5') && browser().getComputedStyle(page().getElementById('main-sol')).display !== 'none');
  // Las cinco demostraciones comparten CSS y conservan sus controles.
  const demos = ["JAVASCRIPT/Intermedio/01. Window/window.html","JAVASCRIPT/Intermedio/02. Objetos Barprop/objetos.html","JAVASCRIPT/Intermedio/03. Location/location.html","JAVASCRIPT/Intermedio/04. Screen y Scroll/scroll.html","JAVASCRIPT/Intermedio/05. Resize y Move/resize y move.html"];
  for (const demo of demos) {
    frame.style.width='375px';
    await go(demo);
    const sheets = [...page().querySelectorAll('link[rel="stylesheet"]')];
    check('BOM · ' + demo + ' · plantilla, controles y móvil', sheets.length === 1 && sheets[0].href.endsWith('/academy.css') && !!page().querySelector('.browser-demo-nav a[href="index.html"]') && !!page().querySelector('main button') && page().documentElement.scrollWidth <= browser().innerWidth+1);
    if (demo.endsWith('/window.html')) {
      page().getElementById('btnShowModal').click();
      check('BOM: diálogo nativo abre', page().getElementById('modernDialog').open);
      page().getElementById('btnCancelDialog').click();
      check('BOM: diálogo nativo cierra', !page().getElementById('modernDialog').open);
    }
    if (demo.endsWith('/location.html')) {
      page().getElementById('btnParseUrl').click();
      check('BOM: URL analizada', page().getElementById('urlOutput').textContent.includes('curso.dev'));
    }
  }

  // Inscripción: valida campos, duplicados y renderizado seguro de entradas.
  await go('JAVASCRIPT/Ejercicios/Fundamentos/09 Inscripción de Materias/index.html');
  const enroll = (name,subject) => {
    page().getElementById('nombre').value=name;
    page().getElementById('materia').value=subject;
    page().getElementById('inscripcion-form').dispatchEvent(new (browser().Event)('submit',{cancelable:true,bubbles:true}));
    return page().getElementById('resultado');
  };
  check('Fundamentos: inscripción rechaza campos incompletos', enroll('','').classList.contains('error'));
  check('Fundamentos: inscripción rechaza duplicado sin distinguir mayúsculas', enroll('juan','matematicas').classList.contains('warning'));
  const name='<b>Prueba</b>';
  check('Fundamentos: inscripción segura y válida', enroll(name,'matematicas').classList.contains('success') && page().getElementById('after').textContent.includes(name) && !page().querySelector('#after b'));
  // Configuración: el objeto raíz puede estar ausente; el campo inválido se identifica.
  {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/13 Configuracion Segura/index.html');
    const d=page(),w=browser(),by=id=>d.getElementById(id),a=by('ex12a-intentos'),c=by('ex12a-ciudad'),p=by('ex12a-sin-perfil'),b=by('ex12a-run'),o=by('ex12a-out');
    a.value='0';b.focus();b.click();
    check('JS configuración: cero válido y foco',o.textContent.includes('Con ??: 0')&&d.activeElement===b);
    a.value='-1';b.click();
    check('JS configuración: límite inválido',o.classList.contains('academy-feedback-error')&&a.getAttribute('aria-invalid')==='true');
    a.value='2';c.value='<b>Bogotá</b>';b.click();
    check('JS configuración: recuperación y texto literal',o.textContent.includes('<b>Bogotá</b>')&&!o.querySelector('b')&&!a.hasAttribute('aria-invalid'));
    p.click();b.click();
    check('JS configuración: perfil ausente',a.disabled&&c.disabled&&o.textContent.includes('Con ??: 3')&&o.textContent.includes('Sin registrar'));
    p.click();b.click();
    check('JS configuración: conserva datos al recuperar perfil',!a.disabled&&!c.disabled&&a.value==='2'&&o.textContent.includes('<b>Bogotá</b>'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Configuración viewport '+width,()=>w.innerWidth===width);
      b.focus();check('JS configuración: reflujo '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===b&&b.getBoundingClientRect().width>0);
    }
    frame.style.width='1366px';
  }
  // HTTP local real; los fallos deliberados se inyectan solo en el transporte.
  {
    await go('JAVASCRIPT/Ejercicios/Intermedio/08 Compañeros de Cofla Htdocs/index.html');
    const d=page(),w=browser(),b=d.getElementById('getInfo'),o=d.querySelector('.error-msg'),original=w.fetch;
    d.getElementById('aceptar').click();b.click();
    await waitFor('Compañeros HTTP local',()=>!b.disabled&&o.textContent.includes('correctamente mediante Fetch'));
    check('JS compañeros: archivo local real y CDN no automático',d.querySelector('.aprobados').textContent.includes('1456')&&d.querySelector('.desaprobados').textContent.includes('34')&&!d.querySelector('script[src*="jsdelivr.net/npm/axios"]'));
    try{
      for(const [status,label] of [[404,'HTTP 404'],[200,'JSON inválido']]){
        w.fetch=async()=>new w.Response('{',{status});b.click();
        await waitFor('Compañeros '+label,()=>!b.disabled&&o.textContent.includes(label));
        check('JS compañeros: '+label+' con respaldo',o.textContent.includes('datos ficticios')&&o.getAttribute('aria-busy')==='false');
      }
      w.fetch=async()=>new w.Response('{"aprobados":0,"desaprobados":2}',{status:200});b.click();
      await waitFor('Compañeros recuperado',()=>!b.disabled&&o.textContent.includes('correctamente mediante Fetch'));
      check('JS compañeros: recuperación y dato cero',d.querySelector('.aprobados').textContent.includes('0')&&d.querySelector('.desaprobados').textContent.includes('2'));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('Compañeros viewport '+width,()=>w.innerWidth===width);
        b.focus();check('JS compañeros: reflujo '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===b&&b.getBoundingClientRect().width>0);
      }
    }finally{w.fetch=original;frame.style.width='1366px';}
  }

  // Clases y tablas: estados negativos, repetición sin duplicados y foco.
  for(const [name,expected] of [['05 Celular Nuevo',3],['06 Apps Celular Nuevo',7],['08 Materias y Profesores',12]]){
    frame.style.width='1366px';
    await go('JAVASCRIPT/Ejercicios/Fundamentos/'+name+'/index.html');
    const d=page(),w=browser(),button=d.querySelector('.ask button');
    const table=d.getElementById(name.startsWith('08')?'tabla-contenido':'mobile');
    button.focus();button.click();button.click();
    check('JS '+name+': repite sin duplicados y conserva foco',table.rows.length===expected&&d.activeElement===button);
    if(name.startsWith('05')){
      check('JS celular: acciones premium y rechazo apagado',d.querySelectorAll('#altag tr').length===3&&[...d.querySelectorAll('#altag tr')].every(r=>r.cells[6].textContent.includes('simulado')&&r.cells[8].textContent.includes('cámara lenta'))&&d.getElementById('estado-premium').textContent.includes('apagado'));
    }else if(name.startsWith('06')){
      check('JS apps: identifica siete apps y prueba rechazo',table.rows.length===7&&[...table.rows].every((r,i)=>r.cells[0].textContent.includes('App '+(i+1)))&&d.getElementById('estado-app').textContent.includes('Instala la app primero'));
    }else{
      check('JS materias: anuncia resumen y 96 inscripciones',d.getElementById('estado-materias').textContent.includes('12 materias')&&d.querySelectorAll('#info-complete tr').length===96);
    }
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor(name+' viewport '+width,()=>w.innerWidth===width);
      button.focus();check('JS '+name+': reflujo '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===button&&button.getBoundingClientRect().width>0);
    }
  }
  frame.style.width='1366px';


  // Ejercicio 07: operaciones reales y resultados no finitos en el controlador.
  {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/07 Calculadora Avanzada/index.html');
    const d=page(),w=browser(),op=d.getElementById('operacion'),button=d.getElementById('calcular'),output=d.getElementById('respuesta'),original=w.prompt;
    try{
      const execute=(option,answers)=>{op.value=String(option);const queue=[...answers];w.prompt=()=>queue.shift()??null;button.focus();button.click();};
      for(const [option,answers,value] of [[5,['2','5'],'2 ^ 5 = 32'],[6,['81'],'La raíz cuadrada de 81 es 9'],[7,['-27'],'La raíz cúbica de -27 es -3']]){
        execute(option,answers);
        check('JS Calculadora avanzada: resultado real '+value,output.textContent===value&&output.classList.contains('academy-feedback-success')&&d.activeElement===button);
      }
      for(const [option,answers,label] of [[5,['-2','0.5'],'dominio'],[5,['0','-1'],'potencia indefinida'],[3,['1e308','2'],'desbordamiento'],[4,['1','0'],'divisor cero'],[6,['-9'],'radicando negativo'],[1,[null],'cancelación']]){
        execute(option,answers);
        check('JS Calculadora avanzada: error '+label,output.classList.contains('academy-feedback-error')&&output.textContent.includes('Error')&&!/NaN|Infinity/.test(output.textContent)&&d.activeElement===button);
      }
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));button.focus();
        check('JS Calculadora avanzada: reflujo a '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===button&&button.getBoundingClientRect().width>0);
      }
    }finally{w.prompt=original;frame.style.width='1366px';}
  }

  // Ejercicio 10: controles nativos, resolución y edición incompleta.
  {
    const route='JAVASCRIPT/Ejercicios/Fundamentos/10 Nota Final Consola/index.html';
    await go(route);
    const d=page(), w=browser(), rows=[...d.querySelectorAll('#resultado .fila')];
    const row=rows[0], [a,p,t]=row.querySelectorAll('input'), status=row.querySelector('[role="status"]');
    const enter=(input,value)=>{input.focus();input.value=String(value);input.dispatchEvent(new w.Event('input',{bubbles:true}));};
    check('JS Nota final: nueve materias y estado accesible',rows.length===9&&!!status&&row.querySelectorAll('input[aria-label]').length===3);
    enter(a,90);enter(p,7);enter(t,3);
    check('JS Nota final: umbrales inclusivos',status.textContent.includes('Aprobado')&&d.activeElement===t);
    enter(p,'');
    check('JS Nota final: borrar no se convierte a cero',p.value===''&&d.activeElement===p&&status.textContent==='Pendiente: promedio'&&a.value==='90'&&t.value==='3'&&!p.classList.contains('academy-field-fail'));
    t.focus();
    check('JS Nota final: campo vacío permanece pendiente al salir',p.value===''&&status.textContent==='Pendiente: promedio'&&d.activeElement===t);
    enter(p,6.99);
    check('JS Nota final: promedio decimal y motivo visible',p.value==='6.99'&&status.textContent.includes('Reprobado: promedio'));
    enter(p,7);enter(a,120);
    check('JS Nota final: fuera de escala no se aprueba durante edición',a.value==='120'&&status.textContent==='Pendiente: asistencia'&&a.getAttribute('aria-invalid')==='true');
    p.focus();
    check('JS Nota final: al salir ajusta únicamente asistencia',a.value==='100'&&p.value==='7'&&t.value==='3'&&status.textContent.includes('Aprobado')&&!a.hasAttribute('aria-invalid'));
    enter(t,3.8);p.focus();
    check('JS Nota final: trabajos enteros al salir',t.value==='3'&&status.textContent.includes('Aprobado')&&d.activeElement===p);
    enter(p,7.256);t.focus();
    check('JS Nota final: redondeo al confirmar',p.value==='7.26'&&status.textContent.includes('Aprobado'));
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await new Promise(r=>setTimeout(r,30));
      p.focus();
      check('JS Nota final: reflujo y campo enfocable a '+width,d.documentElement.scrollWidth<=width+2&&d.activeElement===p&&row.querySelectorAll('input')[1]===p&&p.getBoundingClientRect().width>0);
    }
    frame.style.width='1366px';
  }

  // Las cuatro fichas y la solución deben utilizar solo academy.css.
  for(const item of ['10 Nota Final Consola/index.html','11 Ordenar Tareas/index.html','12 La LLave Correcta/index.html','12 La LLave Correcta/solucion.html']) {
    await go('JAVASCRIPT/Ejercicios/Fundamentos/'+item);
    const sheets=[...page().querySelectorAll('link[rel="stylesheet"]')];
    check('Fundamentos: plantilla única '+item,sheets.length===1 && sheets[0].href.endsWith('/academy.css'));
  }
  const keys=[...page().querySelectorAll('.flex-item')];
  check('Fundamentos: catálogo offline contiene veinte modelos',keys.length===20 && keys.every(key=>key.querySelector('img').src.startsWith('data:image/svg+xml')));
  keys[0].click();
  page().getElementById('keyForm').dispatchEvent(new (browser().Event)('submit',{cancelable:true,bubbles:true}));
  check('Fundamentos: selección de llave confirmada',keys[0].getAttribute('aria-pressed')==='true' && page().getElementById('resultBox').classList.contains('ok'));

  // Comprueba las tres prácticas de Intermedio migradas al panel común.
  const firstIntermediate = ['01 Comprar Computador','02 Mostrar Datos Web','03 Materia Pendiente'];
  for (const folder of firstIntermediate) {
    await go('JAVASCRIPT/Ejercicios/Intermedio/'+folder+'/index.html');
    const sheets=[...page().querySelectorAll('link[rel="stylesheet"]')];
    check('Intermedio: plantilla única '+folder,sheets.length===1 && sheets[0].href.endsWith('/academy.css'));
    if(folder.startsWith('01')) {
      page().querySelector('.aceptar').click();
      const meets=browser().screen.width>=1920 && browser().screen.height>=1080;
      check('Intermedio: compra respeta resolución mínima',!page().getElementById('solucion').hidden && page().getElementById('msg-respuesta').classList.contains(meets?'success':'error'));
      page().querySelector('.cancelar').click();
      check('Intermedio: cancelación visible',page().getElementById('msg-respuesta').textContent.includes('cancelada'));
    }
    if(folder.startsWith('02')) {
      page().getElementById('aceptar').click();
      check('Intermedio: consulta datos reales de navegación',!page().getElementById('solucion').hidden && page().getElementById('href').textContent.includes(browser().location.href));
    }
    if(folder.startsWith('03')) {
      const form=page().querySelector('form');
      const submit=()=>form.dispatchEvent(new (browser().Event)('submit',{cancelable:true,bubbles:true}));
      submit();
      check('Intermedio: formulario rechaza campos vacíos',page().getElementById('respuesta').classList.contains('error'));
      page().getElementById('nombre').value='María Pérez';
      page().getElementById('mail').value='maria@example.test';
      page().getElementById('materia').value='Matemáticas';
      submit();
      check('Intermedio: formulario válido sin envío remoto',page().getElementById('respuesta').classList.contains('success') && page().getElementById('respuesta').textContent.includes('simulada'));
    }
  }

  // Comprueba los 6 laboratorios (4 niveles de ayuda, HUD y ejecución real de sus prácticas) y las 3 evaluaciones.
  const labSnippets = {};
  for (const lab of seq.laboratories.items) {
    await go('JAVASCRIPT/' + lab.route);
    check('JS Lab ' + lab.label + ': 4 niveles de ayuda y HUD', page().querySelectorAll('details').length >= 4 && !!page().querySelector('.academy-hud'));
    const codeBlocks = [...page().querySelectorAll('pre.code-block code')].map(c => c.textContent);
    const htmlIdx = codeBlocks.findIndex(c => /<!doctype html>/i.test(c));
    labSnippets[lab.route] = {
      html: htmlIdx >= 0 ? codeBlocks[htmlIdx] : (codeBlocks[0] || ''),
      js: htmlIdx >= 0 ? (codeBlocks[htmlIdx + 1] || '') : (codeBlocks[1] || '')
    };
  }

  // Ejecución real de las prácticas de los 6 laboratorios en documentos aislados del navegador.
  const win = page().defaultView;
  const runLabInFrame = (htmlSource, scriptSource, extraSetup) => new Promise((resolve, reject) => {
    const iframe = page().createElement('iframe');
    iframe.style.display = 'none';
    const docHtml = htmlSource.replace(/<script[^>]*src=["']app\.js["'][^>]*><\/script>/i, '');
    iframe.onload = async () => {
      try {
        const w = iframe.contentWindow;
        const logs = [];
        w.console = Object.assign({}, w.console, { log: (...args) => logs.push(args.map(a => Array.isArray(a) ? JSON.stringify(a) : String(a)).join(' ')) });
        if (extraSetup) await extraSetup(w);
        w.eval(scriptSource);
        const result = await extraSetup ? null : null;
        resolve({ w, d: w.document, logs, cleanup: () => iframe.remove() });
      } catch (err) {
        iframe.remove();
        reject(err);
      }
    };
    iframe.srcdoc = docHtml;
    page().body.appendChild(iframe);
  });

  // Lab 01: Variables y tipos
  {
    const s = labSnippets['Laboratorios/Fundamentos/01-variables-y-tipos/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    check('JS Lab 01 ejecución real: imprime tipos, reasignación, bloque y mutación', r.logs.join(' | ') === 'string number | 6500 | 2 | 7000');
    r.cleanup();
  }
  // Lab 02: Condiciones y colecciones
  {
    const s = labSnippets['Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html'];
    const r = await runLabInFrame(s.html, s.js + '\nwindow.__promVacio = promedio([]);');
    check('JS Lab 02 ejecución real: filtra aprobadas [4,5,3], promedia 4 y protege [] -> 0', r.logs[0] === '[4,5,3]' && r.logs[1] === '4' && r.w.__promVacio === 0);
    r.cleanup();
  }
  // Lab 03: DOM y construcción segura
  {
    const s = labSnippets['Laboratorios/Fundamentos/03-dom-y-seleccion/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    const items = [...r.d.querySelectorAll('#lista li')];
    check('JS Lab 03 ejecución real: crea 3 nodos li seguros con textContent literal', items.length === 3 && items[2].textContent === '<b>Texto literal</b>' && items[2].querySelector('b') === null && r.logs[0] === '3');
    r.cleanup();
  }
  // Lab 04: Eventos y entradas
  {
    const s = labSnippets['Laboratorios/Intermedio/05-eventos-y-formularios/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    const form4 = r.d.querySelector('#formulario');
    const input4 = r.d.querySelector('#nombre');
    const out4 = r.d.querySelector('#salida');
    input4.value = '   ';
    form4.dispatchEvent(new r.w.Event('submit', { cancelable: true }));
    const emptyMsg = out4.textContent;
    input4.value = '  Ana  ';
    form4.dispatchEvent(new r.w.Event('submit', { cancelable: true }));
    const validMsg = out4.textContent;
    check('JS Lab 04 ejecución real: valida vacío y registra nombre recortado sin recargar', emptyMsg === 'Escribe un nombre válido.' && validMsg === 'Registro: Ana');
    r.cleanup();
  }
  // Lab 05: Promesas, JSON y fetch
  {
    const s = labSnippets['Laboratorios/Intermedio/06-promesas-json-fetch/index.html'];
    let failMode = false;
    const r = await runLabInFrame(s.html, s.js, (w) => {
      w.fetch = async () => failMode
        ? { ok: false, status: 404, json: async () => [] }
        : { ok: true, status: 200, json: async () => [{ nombre: 'HTML' }, { nombre: 'CSS' }] };
    });
    const btn5 = r.d.querySelector('#cargar');
    const out5 = r.d.querySelector('#salida');
    btn5.click();
    await new Promise(res => setTimeout(res, 20));
    const okOut = out5.textContent;
    failMode = true;
    btn5.click();
    await new Promise(res => setTimeout(res, 20));
    const errOut = out5.textContent;
    check('JS Lab 05 ejecución real: carga JSON y maneja error HTTP 404', okOut === 'HTML\nCSS' && errOut === 'HTTP 404');
    r.cleanup();
  }
  // Lab 06: Persistencia con Local Storage
  {
    const s = labSnippets['Laboratorios/Avanzado/09-persistencia-local/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    const out6 = r.d.querySelector('#salida');
    r.d.querySelector('#guardar').click();
    const savedMsg = out6.textContent;
    r.d.querySelector('#cargar').click();
    const loadedMsg = out6.textContent;
    r.d.querySelector('#borrar').click();
    const deletedMsg = out6.textContent;
    r.d.querySelector('#cargar').click();
    const emptyLoadMsg = out6.textContent;
    r.w.localStorage.removeItem('academia_lab06_tareas');
    check('JS Lab 06 ejecución real: guarda, carga, borra y maneja clave vacía en localStorage', savedMsg === 'Guardado' && loadedMsg === 'Leer\nPracticar' && deletedMsg === 'Eliminado' && emptyLoadMsg === 'Sin tareas');
    r.cleanup();
  }
  // Lab 04: Operadores, coerción y funciones puras
  {
    const s = labSnippets['Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    check('JS Lab 04 ejecución real: respeta 0 % con ??, usa 10 % con null y === estricto', r.logs.join(' | ') === '100 | 180 | false');
    r.cleanup();
  }
  // Lab 07: Expresiones regulares y validación
  {
    const s = labSnippets['Laboratorios/Intermedio/07-regex-y-validacion/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    const out5a = r.d.querySelector('#salida');
    r.d.querySelector('#validar').click();
    const validMsg = out5a.textContent;
    r.d.querySelector('#codigo').value = 'js-26';
    r.d.querySelector('#validar').click();
    const invalidMsg = out5a.textContent;
    check('JS Lab 07 ejecución real: valida ^...$ y rechaza formato incorrecto', validMsg === 'Código válido' && /Formato inválido/.test(invalidMsg));
    r.cleanup();
  }
  // Soluciones publicadas de los laboratorios 01, 03, 05 y 07: ejecutar el material literal.
  const idsSol = [
    ['01','Laboratorios/Fundamentos/01-variables-y-tipos/index.html'],
    ['03','Laboratorios/Fundamentos/03-dom-y-seleccion/index.html'],
    ['05','Laboratorios/Intermedio/05-eventos-y-formularios/index.html'],
    ['07','Laboratorios/Intermedio/07-regex-y-validacion/index.html']
  ];
  for (const [id, route] of idsSol) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/'+route);
    const doc=page(), detalle=doc.querySelector('[data-lab-solution]');
    check('JS Lab '+id+': preparación Bash y solución literal', !!detalle && [...doc.querySelectorAll('pre.code-block code')].some(c=>c.textContent.includes('touch index.html app.js')));
    // La apertura por teclado conserva el summary nativo; el contenido debe caber en las siete vistas.
    detalle.querySelector('summary').focus();
    check('JS Lab '+id+': foco en encabezado de solución',doc.activeElement===detalle.querySelector('summary'));
    detalle.open=true;
    for(const width of [320,375,390,768,1024,1366,1920]) {
      frame.style.width=width+'px';
      await waitFor('JS Lab '+id+' viewport '+width,()=>browser().innerWidth===width);
      check('JS Lab '+id+': solución abierta sin desbordamiento a '+width,doc.documentElement.scrollWidth<=width+1);
    }
    frame.style.width='1366px';
    const partes=[...detalle.querySelectorAll('pre.code-block code')].map(c=>c.textContent);
    const guiado=labSnippets[route];
    // Los controles de los dos formularios necesitan un documento visible para verificar foco.
    const visible=w=>{ w.frameElement.style.display='block';w.frameElement.style.width='100%';w.frameElement.style.height='180px'; };
    const html=partes.length===2
      ? guiado.html.replace(/<button\b/,partes[0]+'\n<button')
      : guiado.html;
    const r=await runLabInFrame(html,partes.at(-1),id==='05'||id==='07'?visible:undefined);
    try {
      if(id==='01'){
        check('JS Lab 01: solución muta matrícula y verifica tipo',r.logs.join(' | ')==='Ana true | boolean');
      } else if(id==='03'){
        const items=[...r.d.querySelectorAll('#lista li')];
        check('JS Lab 03: solución conserva texto literal y crea cuatro nodos',items.length===4&&items[2].textContent==='<b>Texto literal</b>'&&!items[2].querySelector('b')&&items[3].textContent==='Revisar'&&r.logs[0]==='4');
        const vacio=await runLabInFrame(html,partes.at(-1).replace(/const tareas = \[[^\n]+\];/,'const tareas = [];'));
        try { check('JS Lab 03: lista vacía válida',vacio.d.querySelectorAll('#lista li').length===0&&vacio.logs[0]==='0'); } finally { vacio.cleanup(); }
      } else if(id==='05'){
        const n=r.d.querySelector('#nombre'),c=r.d.querySelector('#ciudad'),f=r.d.querySelector('#formulario'),o=r.d.querySelector('#salida');
        const enviar=()=>f.requestSubmit();
        n.value='Ana'; c.value=''; enviar();
        check('JS Lab 05: required nativo impide enviar vacío',!c.validity.valid&&o.textContent==='');
        c.value='   '; enviar();
        check('JS Lab 05: espacios no registran; foco y estado de ciudad',o.textContent==='Escribe una ciudad válida.'&&c.getAttribute('aria-invalid')==='true'&&r.d.activeElement===c&&c.labels.length===1);
        n.value='  Ana  '; c.value='  Bogotá '; enviar();
        check('JS Lab 05: ambos textos recortados; estado válido',o.textContent==='Registro: Ana · Bogotá'&&n.getAttribute('aria-invalid')==='false'&&c.getAttribute('aria-invalid')==='false');
        n.value='<b>Ana</b>'; enviar();
        check('JS Lab 05: contenido literal, no marcado',o.textContent==='Registro: <b>Ana</b> · Bogotá'&&!o.querySelector('b'));
      } else {
        const c=r.d.querySelector('#codigo'),e=r.d.querySelector('#correo'),b=r.d.querySelector('#validar'),o=r.d.querySelector('#salida'),p=r.d.querySelector('#estado-correo');
        c.value='JS-2026';e.value='ana.perez+curso@ejemplo.com';b.click();
        check('JS Lab 07: código y correo válido con etiquetas',o.textContent==='Código válido'&&p.textContent==='Correo válido'&&c.labels.length===1&&e.labels.length===1);
        for(const correo of ['ana@.ejemplo.com','ana..a@ejemplo.com','ana@ejemplo..com','ana@-ejemplo.com','']){
          e.value=correo;b.click();
          check('JS Lab 07: correo inválido '+(correo||'(vacío)')+' y foco individual',o.textContent==='Código válido'&&p.textContent===(correo?'Correo: formato inválido':'Correo obligatorio')&&e.getAttribute('aria-invalid')==='true'&&r.d.activeElement===e);
        }
        c.value='js-26'; e.value='';b.click();
        check('JS Lab 07: ambos errores y foco en el primero',o.textContent==='Código: formato inválido'&&p.textContent==='Correo obligatorio'&&r.d.activeElement===c);
      }
    } finally { r.cleanup(); }
  }
  frame.style.width='1366px';

  // Restantes soluciones de laboratorio: se ejecutan los fragmentos literales, no una copia del oráculo.
  for(const [id,route] of [
    ['02','Laboratorios/Fundamentos/02-condiciones-y-colecciones/index.html'],
    ['04','Laboratorios/Fundamentos/04-operadores-coercion-funciones/index.html'],
    ['06','Laboratorios/Intermedio/06-promesas-json-fetch/index.html'],
    ['08','Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html'],
    ['09','Laboratorios/Avanzado/09-persistencia-local/index.html'],
    ['10','Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html']
  ]){
    frame.style.width='1366px';await go('JAVASCRIPT/'+route);
    const doc=page(),detalle=doc.querySelector('[data-lab-solution]');
    check('JS Lab '+id+': solución y preparación literal',!!detalle&&[...doc.querySelectorAll('pre.code-block code')].some(c=>c.textContent.includes('touch index.html app.js')));
    detalle.querySelector('summary').focus();
    check('JS Lab '+id+': foco del encabezado',doc.activeElement===detalle.querySelector('summary'));
    detalle.open=true;
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';await waitFor('Lab '+id+' viewport '+width,()=>browser().innerWidth===width);
      check('JS Lab '+id+': solución abierta sin desbordamiento a '+width,doc.documentElement.scrollWidth<=width+1);
    }
    frame.style.width='1366px';
    const partes=[...detalle.querySelectorAll('pre.code-block code')].map(c=>c.textContent),guiado=labSnippets[route];
    let html=guiado.html,js=partes.at(-1);
    if(id==='04'||id==='10')js=guiado.js+'\n'+js;
    if(id==='06')html=html.replace(/<pre id="salida"/,partes[0]+'\n<pre id="salida"');
    if(id==='08'||id==='09')html=html.replace(/<button\b/,partes[0]+'\n<button');
    if(id==='08'){
      const inicio=guiado.js.indexOf('async function cargar(cliente)'), fin=guiado.js.indexOf('document.querySelector("#cargarXHR")',inicio);
      js=guiado.js.slice(0,inicio)+js+'\n'+guiado.js.slice(fin);
    }
    const visible=w=>{w.frameElement.style.display='block';w.frameElement.style.width='100%';w.frameElement.style.height='200px';};
    const key='academia_lab06_tareas',ajena='__test_lab09_ajena__',storage=browser().localStorage;
    const respaldo=id==='09'?[storage.getItem(key),storage.getItem(ajena)]:null;
    const consultas=[];
    let r;
    try{
      if(id==='09'){storage.removeItem(key);storage.setItem(ajena,'conservar');}
      r=await runLabInFrame(html,js,w=>{
        if(['06','08','09'].includes(id))visible(w);
        if(id==='06'||id==='08'){
          // Transporte controlado; los eventos, temporizadores y AbortController sí son reales.
          w.fetch=(_url,{signal}={})=>new Promise(resolve=>consultas.push({signal,resolve}));
        }
      });
      if(id==='02'){
        const res=r.w.eval('resumirNotas([0,3,5])'),bad=r.w.eval('resumirNotas([3,"4"])');
        check('JS Lab 02: validación total, no coerción y promedio',res.ok&&res.promedio===4&&res.aprobadas.join(',')==='3,5'&&!bad.ok&&r.w.eval('resumirNotas([]).promedio')===0);
      } else if(id==='04'){
        check('JS Lab 04: cupón, límite cero y ausencia',r.logs.slice(-3).join('|')==='95|0|100');
      } else if(id==='06'){
        const btn=r.d.querySelector('#cargar'),cancelar=r.d.querySelector('#cancelar'),out=r.d.querySelector('#salida');
        btn.click();check('JS Lab 06: bloqueo de carga y aria-busy',btn.disabled&&!cancelar.disabled&&out.getAttribute('aria-busy')==='true');
        cancelar.click();check('JS Lab 06: aborta y recupera foco',consultas[0].signal.aborted&&out.textContent==='Cancelada'&&r.d.activeElement===btn);
        btn.click();consultas[1].resolve({ok:true,json:async()=>[{nombre:'Nuevo'}]});
        await waitFor('Lab 06 nueva respuesta',()=>out.textContent==='Nuevo');
        consultas[0].resolve({ok:true,json:async()=>[{nombre:'Antiguo'}]});
        await new Promise(res=>setTimeout(res,20));
        check('JS Lab 06: consulta anterior no sobrescribe y libera controles',out.textContent==='Nuevo'&&!btn.disabled&&cancelar.disabled&&out.getAttribute('aria-busy')==='false');
        btn.click();consultas[2].resolve({ok:false,status:404});
        await waitFor('Lab 06 HTTP 404',()=>out.textContent==='HTTP 404');
        check('JS Lab 06: error HTTP y estado final',!btn.disabled&&cancelar.disabled&&out.getAttribute('aria-busy')==='false');
      } else if(id==='08'){
        const btn=r.d.querySelector('#cargar'),campo=r.d.querySelector('#plazo'),aviso=r.d.querySelector('#estadoPlazo'),out=r.d.querySelector('#salida');
        campo.value='3000';btn.click();campo.value='0';btn.click();
        check('JS Lab 08: plazo inválido conserva solicitud y foco',consultas.length===1&&!consultas[0].signal.aborted&&campo.getAttribute('aria-invalid')==='true'&&r.d.activeElement===campo&&aviso.textContent.includes('entero'));
        campo.value='3000';btn.click();check('JS Lab 08: repetición cancela anterior',consultas[0].signal.aborted&&consultas.length===2);
        consultas[1].resolve({ok:true,status:200,json:async()=>({nuevo:true})});
        await waitFor('Lab 08 nueva respuesta',()=>out.textContent==='{"nuevo":true}');
        consultas[0].resolve({ok:true,status:200,json:async()=>({antiguo:true})});await new Promise(res=>setTimeout(res,20));
        check('JS Lab 08: no pinta respuesta obsoleta',out.textContent==='{"nuevo":true}'&&out.getAttribute('aria-busy')==='false');
        campo.value='1';btn.click();
        await waitFor('Lab 08 señal agotada',()=>consultas[2].signal.aborted);
        check('JS Lab 08: plazo editable provoca aborto TimeoutError',consultas[2].signal.reason.name==='TimeoutError');
        // El doble controlado no rechaza automáticamente al abortar, a diferencia de fetch real.
        consultas[2].resolve({ok:true,status:200,json:async()=>{throw consultas[2].signal.reason;}});
        await waitFor('Lab 08 mensaje de plazo',()=>out.textContent==='Tiempo agotado');
        check('JS Lab 08: timeout restablece aria-busy',out.getAttribute('aria-busy')==='false');
      } else if(id==='09'){
        const campo=r.d.querySelector('#tarea'),form=r.d.querySelector('#formularioTarea'),out=r.d.querySelector('#salida');
        const enviar=v=>{campo.value=v;form.requestSubmit();};
        enviar('  Leer  ');enviar('Practicar');
        check('JS Lab 09: guardado real de dos tareas y foco',storage.getItem(key)==='["Leer","Practicar"]'&&r.d.activeElement===campo&&campo.labels.length===1);
        enviar('   ');check('JS Lab 09: espacios no sobrescriben',storage.getItem(key)==='["Leer","Practicar"]'&&out.textContent==='Escribe una tarea válida');
        const nuevo=await runLabInFrame(html,js);
        try{check('JS Lab 09: documento nuevo restaura datos reales',nuevo.d.querySelector('#salida').textContent==='Leer\nPracticar');}finally{nuevo.cleanup();}
        storage.setItem(key,'{}');enviar('Nueva');
        check('JS Lab 09: datos corruptos no se sobrescriben',storage.getItem(key)==='{}'&&out.textContent.includes('Formato incorrecto'));
        r.d.querySelector('#borrar').click();check('JS Lab 09: borrado aislado conserva clave ajena',storage.getItem(key)===null&&storage.getItem(ajena)==='conservar'&&out.textContent==='Sin tareas');
      } else {
        check('JS Lab 10: Fibonacci y conteo determinista',r.logs.includes('Resultado 317811 317811')&&r.logs.includes('Cálculos 1028457 29 true')&&r.logs.some(x=>x.startsWith('Tiempos (ms) ')));
      }
    }finally{
      if(r)r.cleanup();
      if(respaldo){for(const [i,k] of [key,ajena].entries()){if(respaldo[i]===null)storage.removeItem(k);else storage.setItem(k,respaldo[i]);}}
    }
  }
  frame.style.width='1366px';

  // Lab 08: Temporizadores, XHR y migración a Fetch
  {
    const s = labSnippets['Laboratorios/Intermedio/08-temporizadores-xhr-fetch/index.html'];
    const r = await runLabInFrame(s.html, s.js, (w) => {
      w.fetch = async () => ({ ok: true, status: 200, json: async () => [{ ok: true }] });
    });
    r.d.querySelector('#cargar').click();
    await new Promise(res => setTimeout(res, 20));
    check('JS Lab 08 ejecución real: migra a fetch con timeout y entrega JSON', r.d.querySelector('#salida').textContent === '[{"ok":true}]');
    r.cleanup();
  }
  // Lab 10: Memoización y rendimiento
  {
    const s = labSnippets['Laboratorios/Avanzado/10-memoizacion-y-rendimiento/index.html'];
    const r = await runLabInFrame(s.html, s.js + '\nwindow.__hit1 = cuadradoCostoso(9).hit; window.__hit2 = cuadradoCostoso(9).hit;');
    check('JS Lab 10 ejecución real: primera ejecución calcula y segunda usa caché Map', r.w.__hit1 === true && r.w.__hit2 === true && r.logs.length === 2);
    r.cleanup();
  }
  // Lab 11: Canvas y archivos seguros
  {
    const s = labSnippets['Laboratorios/Avanzado/11-canvas-y-archivos/index.html'];
    const r = await runLabInFrame(s.html, s.js + '\nwindow.__bad = validarArchivo({ type: "application/x-msdownload", size: 100 }).motivo;');
    // El filtro guiado comprueba metadatos, no certifica la autenticidad del archivo.
    const pixel = Array.from(r.d.querySelector('#lienzo').getContext('2d').getImageData(30,30,1,1).data);
    check('JS Lab 11 ejecución real: dibuja en Canvas y rechaza MIME no permitido', r.d.querySelector('#estado').textContent === 'Metadatos admitidos' && r.w.__bad === 'Tipo no permitido' && pixel.join(',') === '250,204,21,255');
    r.cleanup();
  }
  // Lab 12: IndexedDB, Cache API y Service Workers
  {
    const s = labSnippets['Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html'];
    const r = await runLabInFrame(s.html, s.js);
    const parsed = JSON.parse(r.d.querySelector('#salida').textContent);
    check('JS Lab 12 modelo ejecutado: detecta cachés obsoletas para limpieza en activate', Array.isArray(parsed.obsoletas) && parsed.obsoletas[0] === 'app-v1');
    r.cleanup();
  }

  // Lab 12: transacciones IndexedDB, CacheStorage y control real; no se confunde con el modelo anterior.
  {
    const route='JAVASCRIPT/Laboratorios/Avanzado/12-indexeddb-cache-sw/index.html';
    frame.style.width='1366px';await go(route);
    let d=page(),w=browser();
    const dbName='curso-desarrollo-web-js-lab12-v1',name='curso-desarrollo-web-js-lab12-v2',oldName='curso-desarrollo-web-js-lab12-v1',otherName=name+'-ajena';
    const scope=new w.URL('./',w.location.href).href,script=new w.URL('./sw.js',scope).href;
    const probe=new w.URL('./__lab12_probe__',scope).href;
    let sw=w.navigator.serviceWorker,native=w.caches;
    const by=id=>d.getElementById(id),button=id=>d.querySelector('[data-lab12-action="'+id+'"]');
    async function tick(label,condition){
      for(let turn=0;turn<180;turn++){await fetch('/__render_tick__',{cache:'no-store'});if(condition())return;}
      throw new Error('Lab 12 '+label+' | '+by('lab12Status').textContent);
    }
    async function action(id){
      const b=button(id);b.focus();b.click();await tick(id,()=>!b.disabled);
      check('JS Lab12 foco '+id,d.activeElement===b);
      return by('lab12Status').textContent;
    }
    check('JS Lab12 visita sin almacenamiento o registro',!(await native.has(name))&&!(await sw.getRegistration(scope))&&!(await w.indexedDB.databases()).some(db=>db.name===dbName));
    const other=await native.open(otherName);await other.put(probe,new w.Response('Ajena'));
    await native.open(oldName); // La retirada también debe limpiar esta versión propia exacta.
    try{
      check('JS Lab12 nota vacía rechazada',(await action('guardar')).includes('1 a 120'));
      by('lab12Nota').value='<b>nota literal</b>';
      check('JS Lab12 escritura confirmada por commit',(await action('guardar')).includes('guardada'));
      check('JS Lab12 lectura literal',(await action('leer'))==='Nota: <b>nota literal</b>'&&!by('lab12Status').querySelector('b'));
      await go(route);d=page();w=browser();sw=w.navigator.serviceWorker;native=w.caches;
      check('JS Lab12 nota persistida tras recarga',(await action('leer'))==='Nota: <b>nota literal</b>');
      check('JS Lab12 sonda sin controlador rechazada',(await action('sonda')).includes('Sin controlador propio'));
      await action('registrar');
      await tick('controlador real',()=>w.navigator.serviceWorker.controller?.scriptURL===script&&w.navigator.serviceWorker.controller.state==='activated');
      check('JS Lab12 controla el alcance y consulta caché',(await action('consultar')).includes('controlador: sí; caché propia: sí'));
      check('JS Lab12 HIT no lee de caché ajena',(await action('sonda'))==='HIT: Lab 12 desde caché propia'&&await (await (await native.open(otherName)).match(probe)).text()==='Ajena');
      const own=await native.open(name);
      check('JS Lab12 precarga HTML y CSS compartido',!!(await own.match(scope+'index.html'))&&!!(await own.match(new w.URL('../../../../RESOURCES%20COURSE/css/academy.css',scope).href)));
      const gate=await (await fetch('/__offline_origin__?app=lab12&mode=off',{cache:'no-store'})).json();
      check('JS Lab12 origen de recursos bloqueado',gate.app==='lab12');
      try {
        await go(route);d=page();w=browser();sw=w.navigator.serviceWorker;native=w.caches;
        check('JS Lab12 recarga controlada sin origen y nota conservada',w.navigator.serviceWorker.controller?.scriptURL===script&&w.performance.getEntriesByType('navigation')[0]?.workerStart>0&&(await action('leer'))==='Nota: <b>nota literal</b>');
        check('JS Lab12 sonda HIT sin origen',(await action('sonda'))==='HIT: Lab 12 desde caché propia');
        const images=[...d.querySelectorAll('.academy-course-switch-icon')];
        check('JS Lab12 cinco iconos locales disponibles sin origen',images.length===5&&images.every(img=>img.complete&&img.naturalWidth>0));
        const observed=await (await fetch('/__offline_origin__?app=lab12&mode=status',{cache:'no-store'})).json();
        check('JS Lab12 ninguna solicitud de recursos llegó al origen',observed.app==='lab12'&&observed.attempts===0);
      } finally { await fetch('/__offline_origin__?app=lab12&mode=on',{cache:'no-store'}); }
      await action('borrar');check('JS Lab12 nota ausente tras borrar',(await action('leer'))==='Sin nota guardada.');
      await action('retirar');check('JS Lab12 retirada propia conserva caché ajena',!(await native.has(name))&&!(await native.has(oldName))&&await native.has(otherName));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('Lab12 viewport '+width,()=>w.innerWidth===width);
        check('JS Lab12 sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
      }
    }finally{
      const reg=await w.navigator.serviceWorker.getRegistration(scope);
      if(reg?.scope===scope&&reg.active?.scriptURL===script)await reg.unregister();
      await native.delete(name);await native.delete(oldName);await native.delete(otherName);
      await go('JAVASCRIPT/index.html');
    }
    check('JS Lab12 sin registro propio al salir',!(await browser().navigator.serviceWorker.getRegistration(scope)));
  }

  // Proyecto 16: datos reales y ausencia controlada del origen, no solo prueba de sonda.
  {
    const route='JAVASCRIPT/Proyectos/Offline Productivity PWA/index.html';
    const key='curso_pwa_tasks_v1',name='curso-pwa-v2',old='curso-pwa-v1',otherName='curso-pwa-otra-aplicacion';
    frame.style.width='1366px';await go('JAVASCRIPT/index.html');
    let w=browser(),d=page(),native=w.caches,previous=w.localStorage.getItem(key);
    let scope,script,probe;
    const by=id=>d.getElementById(id),button=id=>d.querySelector('[data-pwa-worker="'+id+'"]');
    const sync=async()=>{await go(route);w=browser();d=page();native=w.caches;};
    const submit=value=>{by('pwaTaskInput').value=value;by('pwaTaskInput').focus();by('pwaTaskForm').requestSubmit();};
    async function tick(label,condition){
      for(let turns=0;turns<180;turns++){await fetch('/__render_tick__',{cache:'no-store'});if(condition())return;}
      throw Error('PWA '+label+' | '+by('swBadge').textContent);
    }
    async function action(id){
      const b=button(id);b.focus();b.click();await tick(id,()=>!b.disabled);
      check('JS PWA foco '+id,d.activeElement===b);return by('swBadge').textContent;
    }
    try {
      w.localStorage.setItem(key,'{"mal":true}');
      await sync();scope=new w.URL('./',w.location.href).href;script=new w.URL('./sw.js',scope).href;probe=new w.URL('./__pwa_probe__',scope).href;
      check('JS PWA JSON no-arreglo conservado y edición deshabilitada',by('pwaTaskInput').disabled&&by('pwaTaskAdd').disabled&&w.localStorage.getItem(key)==='{"mal":true}'&&by('pwaTaskStatus').textContent.includes('No se pueden recuperar'));
      w.localStorage.setItem(key,JSON.stringify(['previa']));await sync();
      check('JS PWA visita preserva dato previo y no registra worker ni crea caché',by('pwaTaskList').textContent.includes('previa')&&!(await w.navigator.serviceWorker.getRegistration(scope))&&!(await native.has(name)));
      submit('   ');check('JS PWA espacios rechazados y foco',by('pwaTaskStatus').textContent.includes('1 a 160')&&d.activeElement===by('pwaTaskInput')&&JSON.parse(w.localStorage.getItem(key)).length===1);
      submit('<b>literal</b>');submit('<b>literal</b>');
      check('JS PWA encadena escrituras y renderiza literal',JSON.parse(w.localStorage.getItem(key)).length===3&&!by('pwaTaskList').querySelector('b')&&by('pwaTaskList').textContent.includes('<b>literal</b>')&&d.activeElement===by('pwaTaskInput'));
      const setter=w.Storage.prototype.setItem;
      try{
        w.Storage.prototype.setItem=function(k,v){if(k===key)throw new w.Error('cuota de prueba');return setter.call(this,k,v);};
        submit('no guardada');check('JS PWA fallo de escritura no pierde entrada ni dato previo',by('pwaTaskInput').value==='no guardada'&&JSON.parse(w.localStorage.getItem(key)).length===3&&by('pwaTaskStatus').textContent.includes('Error al guardar'));
      }finally{w.Storage.prototype.setItem=setter;}
      by('pwaTaskList').querySelectorAll('button')[1].click();
      check('JS PWA elimina solo duplicado elegido y conserva foco',JSON.parse(w.localStorage.getItem(key)).length===2&&d.activeElement===by('pwaTaskList').querySelectorAll('button')[1]);
      submit('x'.repeat(160));
      for(const width of [320,375,390,768,1024,1366,1920]){
        frame.style.width=width+'px';await waitFor('PWA viewport '+width,()=>w.innerWidth===width);
        check('JS PWA texto largo sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
      }
      frame.style.width='1366px';await waitFor('PWA ancho de prueba',()=>w.innerWidth===1366);
      by('btnPomoStart').click();check('JS PWA temporizador inicia y permite pausa',by('btnPomoStart').textContent==='Pausar');
      by('btnPomoStart').click();check('JS PWA pausa anunciada',by('pomoStatus').textContent.includes('pausa'));
      by('btnPomoReset').click();check('JS PWA reinicio visible',by('pomoDisplay').textContent==='25:00'&&by('btnPomoStart').textContent==='Iniciar');
      check('JS PWA sonda sin control rechazada',(await action('probe')).includes('Sin controlador propio'));
      await native.open(old);
      await (await native.open(otherName)).put(probe,new w.Response('Ajena'));
      await action('register');
      await tick('controlador real',()=>w.navigator.serviceWorker.controller?.scriptURL===script&&w.navigator.serviceWorker.controller.state==='activated');
      check('JS PWA registro, control y versión distinguibles',(await action('status')).includes('controlador: sí; caché v2: sí'));
      check('JS PWA activación elimina solo versión anterior conocida',!(await native.has(old))&&await native.has(otherName));
      check('JS PWA HIT propio ignora caché ajena',(await action('probe'))==='HIT: Offline Productivity PWA desde caché propia'&&await (await (await native.open(otherName)).match(probe)).text()==='Ajena');
      const owned=await native.open(name);
      check('JS PWA precarga manifest, iconos, guía, JS y CSS', (await Promise.all(['manifest.json','assets/icon-192.png','assets/icon-512.png','documentacion/01-guia-construccion.md','app.js','../../../RESOURCES%20COURSE/css/academy.css'].map(relative=>owned.match(new w.URL(relative,scope).href)))).every(Boolean));
      const gate=await (await fetch('/__offline_origin__?app=pwa&mode=off',{cache:'no-store'})).json();
      check('JS PWA origen de recursos bloqueado',gate.app==='pwa');
      try {
        await sync();
        check('JS PWA recarga controlada sin origen conserva tareas y plantilla',w.navigator.serviceWorker.controller?.scriptURL===script&&w.performance.getEntriesByType('navigation')[0]?.workerStart>0&&by('pwaTaskList').textContent.includes('<b>literal</b>')&&d.querySelector('[data-academy-practice-nav][data-mounted="true"]'));
        const imgs=[...d.querySelectorAll('.academy-course-switch-icon')];
        check('JS PWA selector cinco iconos locales sin origen',imgs.length===5&&imgs.every(img=>img.complete&&img.naturalWidth>0));
        submit('tarea sin origen');check('JS PWA escritura sin origen',by('pwaTaskList').textContent.includes('tarea sin origen'));
        await sync();check('JS PWA segunda recarga sin origen conserva escritura',by('pwaTaskList').textContent.includes('tarea sin origen'));
        check('JS PWA sonda HIT sin origen',(await action('probe'))==='HIT: Offline Productivity PWA desde caché propia');
        const observed=await (await fetch('/__offline_origin__?app=pwa&mode=status',{cache:'no-store'})).json();
        check('JS PWA ninguna solicitud de recursos llegó al origen',observed.app==='pwa'&&observed.attempts===0);
      }finally{await fetch('/__offline_origin__?app=pwa&mode=on',{cache:'no-store'});}
      await action('remove');
      check('JS PWA retirada conserva tareas y caché ajena',!(await native.has(name))&&!(await native.has(old))&&await native.has(otherName)&&JSON.parse(w.localStorage.getItem(key)).includes('tarea sin origen'));
      await go('JAVASCRIPT/index.html');w=browser();native=w.caches;
      check('JS PWA registro retirado al salir',!(await w.navigator.serviceWorker.getRegistration(scope)));
    }finally{
      await fetch('/__offline_origin__?app=pwa&mode=on',{cache:'no-store'});
      if(scope){const reg=await w.navigator.serviceWorker.getRegistration(scope);if(reg?.scope===scope&&reg.active?.scriptURL===script)await reg.unregister();}
      await native.delete(name);await native.delete(old);await native.delete(otherName);
      if(previous===null)w.localStorage.removeItem(key);else w.localStorage.setItem(key,previous);
      await go('JAVASCRIPT/index.html');
    }
  }

  const evalConfigs = [
    { level: 'fundamentos', route: 'Evaluaciones/fundamentos.html', count: 23 },
    { level: 'intermedio', route: 'Evaluaciones/intermedio.html', count: 27 },
    { level: 'avanzado', route: 'Evaluaciones/avanzado.html', count: 23 }
  ];
  for (const ev of evalConfigs) {
    await go('JAVASCRIPT/' + ev.route);
    const form = page().querySelector('[data-academy-quiz]');
    const questions = [...form.querySelectorAll('fieldset, .quiz-question')];
    check('JS Eval ' + ev.route + ': conserva ' + ev.count + ' preguntas', questions.length === ev.count);
    const submitBtn = form.querySelector('button[type="submit"], .academy-quiz-submit');
    const summaryEl = form.querySelector('[data-academy-quiz-summary]');

    // 1. Respuestas vacías: no guarda calificación y solicita responder.
    if (submitBtn) submitBtn.click();
    check('JS Eval ' + ev.route + ': rechaza respuestas vacías', Boolean(summaryEl && summaryEl.textContent.trim().length > 0 && !JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}')[ev.level]));

    // 2. Respuestas incorrectas: califica 0 % y registra estado no aprobado.
    questions.forEach(q => {
      const answer = q.dataset.answer;
      const wrong = [...q.querySelectorAll('input[type="radio"]')].find(r => r.value !== answer);
      if (wrong) wrong.checked = true;
    });
    if (submitBtn) submitBtn.click();
    const wrongText = summaryEl ? summaryEl.textContent.trim() : '';
    const wrongStore = JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}')[ev.level];
    check('JS Eval ' + ev.route + ': califica respuestas incorrectas en 0 %', /0\s*\/\s*\d+\s*\(0\s*%\)/.test(wrongText) && wrongStore && wrongStore.score === 0 && wrongStore.percent === 0 && wrongStore.passed === false);

    // 3. Respuestas correctas: califica 100 % y guarda aprobación.
    questions.forEach(q => {
      const answer = q.dataset.answer;
      const right = [...q.querySelectorAll('input[type="radio"]')].find(r => r.value === answer);
      if (right) right.checked = true;
    });
    if (submitBtn) submitBtn.click();
    const rightText = summaryEl ? summaryEl.textContent.trim() : '';
    const rightStore = JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}')[ev.level];
    check('JS Eval ' + ev.route + ': califica respuestas correctas en 100 %', new RegExp(ev.count + '\\s*\\/\\s*' + ev.count + '\\s*\\(100\\s*%\\)').test(rightText) && rightStore && rightStore.score === ev.count && rightStore.percent === 100 && rightStore.passed === true);

    // 4. Persistencia tras recargar la evaluación.
    await go('JAVASCRIPT/' + ev.route);
    const reloadedStore = JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}')[ev.level];
    check('JS Eval ' + ev.route + ': persiste calificación en js_assessments tras recargar', Boolean(reloadedStore && reloadedStore.score === ev.count && reloadedStore.percent === 100 && reloadedStore.passed === true));

    // 5. Reinicio de respuestas: limpia selección sin borrar el historial en js_assessments.
    const formReloaded = page().querySelector('[data-academy-quiz]');
    const reloadedQuestions = [...formReloaded.querySelectorAll('fieldset, .quiz-question')];
    const resetBtn = formReloaded.querySelector('[data-academy-quiz-reset], button[type="reset"]');
    if (resetBtn) {
      resetBtn.click();
      const afterResetStore = JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}')[ev.level];
      check('JS Eval ' + ev.route + ': reinicio limpia selección y conserva js_assessments', reloadedQuestions.every(q => ![...q.querySelectorAll('input[type="radio"]')].some(r => r.checked)) && Boolean(afterResetStore && afterResetStore.score === ev.count && afterResetStore.percent === 100 && afterResetStore.passed === true));
    }
  }

  // Ejecuta la evidencia práctica separada de la nota, sin alterar js_assessments.
  for (const ev of evalConfigs) {
    frame.style.width='1366px';
    await go('JAVASCRIPT/'+ev.route);
    const d=page(), detalle=d.querySelector('[data-eval-solution]'), encabezado=detalle?.querySelector('summary');
    check('JS Eval práctica '+ev.level+': cuatro ayudas y solución separada',!!encabezado&&d.querySelectorAll('.course-surface details').length>=5&&!detalle.open);
    encabezado.focus();
    check('JS Eval práctica '+ev.level+': foco del solucionario',d.activeElement===encabezado);
    detalle.open=true;
    for(const width of [320,375,390,768,1024,1366,1920]){
      frame.style.width=width+'px';
      await waitFor('JS Eval práctica resolución '+width,()=>browser().innerWidth===width);
      check('JS Eval práctica '+ev.level+': solución sin desbordamiento a '+width,d.documentElement.scrollWidth<=width+1);
    }
    frame.style.width='1366px';
    const f=Object.fromEntries([...detalle.querySelectorAll('code[data-solution-file]')].map(c=>[c.dataset.solutionFile,c.textContent]));
    if(ev.level==='fundamentos'){
      const r=await runLabInFrame(f['index.html'],f['app.js'],w=>{w.frameElement.style.display='block';w.frameElement.style.height='200px';});
      try{
        const entrada=r.d.getElementById('notas'),boton=r.d.getElementById('calcular'),salida=r.d.getElementById('resultado');
        entrada.value='0,3.5,5';boton.click();
        check('JS Eval Fundamentos: promedio de tres notas',salida.textContent==='Promedio: 2.83');
        entrada.value='0';boton.click();
        check('JS Eval Fundamentos: cero no es ausencia',salida.textContent==='Promedio: 0.00');
        entrada.value='2,,4';boton.click();
        check('JS Eval Fundamentos: error y foco',salida.textContent==='Introduce notas válidas de 0 a 5.'&&r.d.activeElement===entrada);
      }finally{r.cleanup();}
    }else if(ev.level==='intermedio'){
      const pendientes=[],r=await runLabInFrame(f['index.html'],f['app.js'],w=>{w.fetch=(url,opts)=>new Promise(resolve=>pendientes.push({url,signal:opts.signal,resolve}));});
      try{
        const cargar=r.d.getElementById('cargar'),estado=r.d.getElementById('estado'),consulta=r.d.getElementById('consulta'),lista=r.d.getElementById('resultados'),form=r.d.getElementById('buscar');
        cargar.click();
        check('JS Eval Intermedio: carga anunciada',estado.textContent==='Cargando…'&&pendientes[0].url==='./registros.json');
        pendientes[0].resolve({ok:true,json:async()=>JSON.parse(f['registros.json'])});
        await waitFor('JS Eval lista',()=>lista.children.length===3);
        check('JS Eval Intermedio: JSON literal seguro',lista.lastElementChild.textContent==='<b>Texto literal</b>'&&!lista.querySelector('b'));
        consulta.value='zz';form.requestSubmit();
        check('JS Eval Intermedio: sin resultados',estado.textContent==='Sin resultados'&&!lista.children.length);
        cargar.click();cargar.click();
        pendientes[2].resolve({ok:false,status:404});
        await waitFor('JS Eval HTTP',()=>estado.textContent.includes('HTTP 404'));
        pendientes[1].resolve({ok:true,json:async()=>JSON.parse(f['registros.json'])});
        await new Promise(resolve=>setTimeout(resolve,30));
        check('JS Eval Intermedio: HTTP conserva error ante respuesta obsoleta',pendientes[1].signal.aborted&&estado.textContent.includes('HTTP 404')&&!lista.children.length);
      }finally{r.cleanup();}
    }else{
      // Modelo de registro rechazado en srcdoc; IndexedDB sí se ejecuta nativamente en una base efímera.
      const nombre='eval-js-ci-'+Date.now()+'-'+Math.random(),origen=browser();
      const script=f['app.js'].replace("'evaluacion-js-tareas-v1'",JSON.stringify(nombre))+'\nwindow.__cerrarEval=()=>base?.close();';
      const montar=()=>runLabInFrame(f['index.html'],script,w=>{Object.defineProperty(w.navigator,'serviceWorker',{value:{addEventListener(){},register:async()=>{throw Error('Registro aislado en CI');}}});});
      let r=await montar();
      try{
        await waitFor('JS Eval Avanzado abre base',()=>r.d.getElementById('estado').textContent==='Almacén listo');
        const input=r.d.getElementById('titulo'),form=r.d.getElementById('alta');
        input.value='<b>literal</b>';form.requestSubmit();
        await waitFor('JS Eval Avanzado guarda tarea',()=>r.d.querySelectorAll('#tareas li').length===1&&!form.querySelector('button').disabled);
        check('JS Eval Avanzado: texto literal desde IndexedDB',r.d.querySelector('#tareas span').textContent==='<b>literal</b> (pendiente)'&&!r.d.querySelector('#tareas b'));
        r.d.querySelector('#tareas button').click();
        await waitFor('JS Eval Avanzado modifica tarea',()=>r.d.querySelector('#tareas span').textContent.endsWith('(hecha)'));
        r.w.__cerrarEval();r.cleanup();r=await montar();
        await waitFor('JS Eval Avanzado recupera base',()=>r.d.querySelector('#tareas span')?.textContent.endsWith('(hecha)'));
        const filtro=r.d.getElementById('filtro');filtro.value='zz';filtro.dispatchEvent(new r.w.Event('input',{bubbles:true}));
        check('JS Eval Avanzado: filtra después de reabrir datos persistidos',!r.d.querySelector('#tareas li'));
        check('JS Eval Avanzado: error de registro no impide almacenamiento',r.d.getElementById('offline').textContent.includes('No se pudo preparar offline'));
      }finally{
        r.w.__cerrarEval?.();r.cleanup();
        await new Promise((resolve,reject)=>{const req=origen.indexedDB.deleteDatabase(nombre);req.onsuccess=resolve;req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Base de prueba bloqueada'));});
      }
    }
  }

  // Ejecuta los tres archivos publicados de Avanzado en el servidor efímero: SW, IndexedDB y caché son reales.
  {
    const ruta='__eval_practica__/avanzado/index.html', scope=new URL('./',new URL(ruta,location.origin+'/curso/')).href;
    const script=new URL('sw.js',scope).href, prefijo='evaluacion-js-tareas-shell:'+scope+':';
    const old=prefijo+'v0',name=prefijo+'v1',other='eval-ci-caché-ajena';
    const native=window.caches, idb=window.indexedDB, db='evaluacion-js-tareas-v1';
    const gate=mode=>fetch('/__offline_origin__?app=evalavanzado&mode='+mode,{cache:'no-store'}).then(r=>r.json());
    const sincronizar=()=>go(ruta,d=>d.getElementById('estado')?.textContent==='Almacén listo');
    const by=id=>page().getElementById(id);
    const add=async texto=>{
      const anterior=page().querySelectorAll('#tareas li').length;
      by('titulo').value=texto;by('alta').requestSubmit();
      await waitFor('Eval alta persistente',()=>page().querySelectorAll('#tareas li').length===anterior+1&&!by('alta').querySelector('button').disabled&&by('titulo').value==='');
    };
    try{
      await native.open(old);await native.open(other);
      await sincronizar();
      await waitFor('Eval SW real activo',()=>browser().navigator.serviceWorker.controller?.scriptURL===script&&browser().navigator.serviceWorker.controller.state==='activated'&&by('offline').textContent==='Control offline activo');
      check('JS Eval Avanzado: registro, control y estado de caché reales',by('offline').textContent==='Control offline activo'&&!(await native.has(old))&&await native.has(name)&&await native.has(other));
      const own=await native.open(name);
      check('JS Eval Avanzado: precarga HTML y JS literales',Boolean(await own.match(new URL('index.html',scope).href))&&Boolean(await own.match(new URL('app.js',scope).href)));
      await add('Tarea <b>literal</b>');
      check('JS Eval Avanzado: DOM real y foco al guardar',!by('tareas').querySelector('b')&&by('tareas').textContent.includes('Tarea <b>literal</b>')&&page().activeElement===by('titulo'));
      by('tareas').querySelector('button').click();
      await waitFor('Eval completar persistente',()=>by('tareas').textContent.includes('(hecha)')&&!by('alta').querySelector('button').disabled);
      check('JS Eval Avanzado: origen de recursos bloqueado',(await gate('off')).app==='evalavanzado');
      try {
        await sincronizar();
        await waitFor('Eval recupera control offline',()=>browser().navigator.serviceWorker.controller?.scriptURL===script);
        check('JS Eval Avanzado: navegación offline real recupera cometido',browser().performance.getEntriesByType('navigation')[0]?.workerStart>0&&by('tareas').textContent.includes('(hecha)'));
        await add('Guardada sin origen');
        await sincronizar();
        check('JS Eval Avanzado: escritura sin origen sobrevive recarga',by('tareas').textContent.includes('Guardada sin origen'));
        const observed=await gate('status');
        check('JS Eval Avanzado: ningún recurso llegó al origen bloqueado',observed.app==='evalavanzado'&&observed.attempts===0);
      }finally{await gate('on');}
    }finally{
      await gate('on');
      const registro=await window.navigator.serviceWorker.getRegistration(scope);
      if(registro?.scope===scope&&registro.active?.scriptURL===script)await registro.unregister();
      // Salir cierra las conexiones IDB y libera el cliente del worker antes de limpiar solo sus recursos.
      await go('JAVASCRIPT/index.html');
      for(const cache of [old,name,other])await native.delete(cache);
      await new Promise((resolve,reject)=>{const req=idb.deleteDatabase(db);req.onsuccess=resolve;req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('Base de evaluación bloqueada'));});
    }
  }

  // 6. Persistencia al regresar al índice de evaluaciones y al portal del curso.
  await go('JAVASCRIPT/Evaluaciones/index.html');
  check('JS Eval índice: muestra calificaciones persistidas desde js_assessments', evalConfigs.every(ev => {
    const badge = page().querySelector('[data-academy-assessment-result="' + ev.level + '"]');
    return badge && /100\s*%/.test(badge.textContent) && !/Pendiente/i.test(badge.textContent);
  }));
  await go('JAVASCRIPT/index.html');
  const portalAssessments = JSON.parse(page().defaultView.localStorage.getItem('js_assessments') || '{}');
  check('JS portal: conserva las 3 evaluaciones aprobadas en js_assessments', evalConfigs.every(ev => portalAssessments[ev.level] && portalAssessments[ev.level].score === ev.count && portalAssessments[ev.level].percent === 100 && portalAssessments[ev.level].passed === true));

  // 7. Operaciones principales de las actividades clasificadas offline: true con red externa bloqueada.
  const offlineExercises = [
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/01 Helados y Precios/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/02 Fiesta y Entrada/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/03 Asistencia/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/05 Celular Nuevo/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/06 Apps Celular Nuevo/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/07 Calculadora Avanzada/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /Calcular/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/08 Materias y Profesores/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main, #resultado, pre'); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/04 Recuperacion de Materia por Docente/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /Confirmar|Solución/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/05 Promedio de Notas Corrección/index.html', act: d => { const i = d.querySelector('input'); const b = [...d.querySelectorAll('button')].find(x => /Guardar/i.test(x.textContent)); if (i && b) { i.value = '4.5'; b.click(); } return Boolean(i && b); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/06 Metodos de Arrays e Inmutabilidad/index.html', act: d => { const btns = [...d.querySelectorAll('button')].filter(x => /filter|map|reduce/i.test(x.textContent)); btns.forEach(b => b.click()); return btns.length >= 3; } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/07 Notas de Cofla/index.html', act: d => { const b = d.querySelector('button'); if (b) b.click(); return !!d.querySelector('main'); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/09 Delegacion de Eventos y Closest/index.html', act: d => { const i = d.querySelector('#newTaskInput'); const b = d.querySelector('#btnAddTask'); const raw = '<b>XSS literal</b>'; i.value = raw; b.click(); const row = [...d.querySelectorAll('#taskBoard li')].pop(); const literalOk = row && row.classList.contains('academy-task-item') && row.querySelector('.task-text')?.textContent === raw && row.querySelector('.task-text b') === null; row.querySelector('[data-action="toggle"]').click(); const toggledOk = row.classList.contains('is-done'); row.querySelector('[data-action="delete"]').click(); const deletedOk = !row.isConnected; return Boolean(literalOk && toggledOk && deletedOk); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/10 Fetch y Estados de UI/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /200|Cargar/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Drag & Drop File Reader/index.html', act: d => { const z = d.querySelector('.zona-arrastre'); if (z) z.dispatchEvent(new d.defaultView.Event('dragover', { bubbles: true, cancelable: true })); return Boolean(z && d.querySelector('.resultado')); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Galeria Dinamica/index.html', act: d => { const b = d.getElementById('btnCargarDemo'); b.click(); b.click(); const unique = d.querySelectorAll('.tarjeta-foto').length === 6 && d.getElementById('contadorFotos').textContent === '6'; d.getElementById('btnLimpiar').click(); return unique && d.querySelectorAll('.tarjeta-foto').length === 0 && d.getElementById('contadorFotos').textContent === '0'; } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/IndexedDB/index.html', act: d => Boolean(d.querySelector('input') && d.querySelector('button')) },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Intersection Objects Lazyload/index.html', act: d => Boolean(d.querySelector('.publicaciones, .contenedor-app, main')) },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Local Storage/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /idioma|Inglés/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Reloj/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /Formato/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Texturizador/index.html', act: d => { const b = [...d.querySelectorAll('button')].find(x => /Limpiar/i.test(x.textContent)); if (b) b.click(); return Boolean(b); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Web Paint/index.html', act: d => { const c = d.querySelector('canvas'); const b = [...d.querySelectorAll('button')].find(x => /Borrador/i.test(x.textContent)); if (b) b.click(); return Boolean(c && b); } },
    { path: 'JAVASCRIPT/Ejercicios/Fundamentos/13 Configuracion Segura/index.html', act: d => { d.querySelector('#ex12a-run').click(); return d.querySelector('#ex12a-out').textContent.includes('Con ??: 0 | Con || (error en 0): 3'); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/11 Herencia por Prototipos/index.html', act: d => { d.querySelector('#ex22a-prop').value = 'describir'; d.querySelector('#ex22a-run').click(); return d.querySelector('#ex22a-out').textContent.includes('Object.hasOwn = false | en cadena (in) = true'); } },
    { path: 'JAVASCRIPT/Ejercicios/Intermedio/12 Temporizadores Seguros/index.html', act: d => { d.querySelector('#ex22b-start').click(); const s = d.querySelector('#ex22b-out').textContent.includes('Restante:'); d.querySelector('#ex22b-stop').click(); return s && d.querySelector('#ex22b-out').textContent.includes('cancelado'); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Medios y Visibilidad/index.html', act: d => { d.querySelector('#ex31a-check').click(); return d.querySelector('#ex31a-out').textContent.includes('Visibilidad:'); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Historial SPA/index.html', act: d => { d.querySelector('[data-ex31b-view="detalle"]').click(); return d.querySelector('#ex31b-out').textContent.includes('vista=detalle'); } },
    { path: 'JAVASCRIPT/Ejercicios/Avanzado/Workers y XSS/index.html', act: async d => { d.querySelector('#ex31c-run').click(); await waitFor('Worker: cálculo terminado', () => !d.querySelector('#ex31c-run').disabled); const out = d.querySelector('#ex31c-out'); return out.textContent.includes('suma = 328') && out.querySelector('img') === null; } }
  ];
  for (const item of offlineExercises) {
    await go(item.path);
    const w = page().defaultView;
    w.prompt = () => '20';
    w.alert = () => {};
    w.confirm = () => true;
    check('JS offline operación principal · ' + item.path.replace('JAVASCRIPT/Ejercicios/', ''), await item.act(page()));
  }
};

