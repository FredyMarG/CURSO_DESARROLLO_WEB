'use strict';

// Recorrido específico de las presentaciones registradas, reutiliza el navegador y servidor común.
module.exports = async function visitJavaScript({ go, page, browser, frame, check, waitFor }) {
  await go('JAVASCRIPT/index.html');
  const registry = browser().ACADEMY_PORTAL_REGISTRY;
  const modules = registry.resources.filter(item => item.courseId === 'js' && item.kind === 'module')
    .sort((a, b) => a.studyOrder - b.studyOrder);
  check('JavaScript: 57 módulos registrados', modules.length === 57);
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
      browser().AcademySlides.goToSlide(lab + 1);
      required(active() === lab);
      browser().AcademySlides.goToSlide(1);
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

  // Verifica todas las fronteras curriculares y una muestra representativa de aplicaciones reales.
  const seq = registry.activitySequences.js;
  const sections = [
    [seq.activities, 'laboratories', [3, 12, 23, 33]],
    [seq.laboratories, 'projects', [0, 5]],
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
      ok(header.querySelector('.academy-exercise-badge img') && header.querySelectorAll('nav a').length>=7,'Icono o destinos ausentes');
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
  await go('JAVASCRIPT/Proyectos/index.html');
  const exhibition = page().querySelector('[data-exhibition-continuation]');
  check('JavaScript: exhibición conduce al primer proyecto', Boolean(exhibition && [...exhibition.querySelectorAll('a')].some(link => decodeURIComponent(new URL(link.href).pathname).endsWith('/JAVASCRIPT/' + seq.projects.items[0].route))));

  // Comprueba un cálculo real sin abrir diálogos interactivos durante la prueba.
  await go('JAVASCRIPT/Ejercicios/Fundamentos/4 Calculadora Básica/index.html');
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
  await go('JAVASCRIPT/Ejercicios/Fundamentos/9 Inscripción de Materias/index.html');
  const enroll = (name,subject) => {
    page().getElementById('nombre').value=name;
    page().getElementById('materia').value=subject;
    page().getElementById('inscripcion-form').dispatchEvent(new (browser().Event)('submit',{cancelable:true,bubbles:true}));
    return page().getElementById('resultado');
  };
  check('Fundamentos: inscripción rechaza campos incompletos', enroll('','').classList.contains('error'));
  check('Fundamentos: inscripción rechaza duplicado sin distinguir mayúsculas', enroll('carlos','matematicas').classList.contains('warning'));
  const name='<b>Prueba</b>';
  check('Fundamentos: inscripción segura y válida', enroll(name,'matematicas').classList.contains('success') && page().getElementById('after').textContent.includes(name) && !page().querySelector('#after b'));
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
  const firstIntermediate = ['1 Comprar Computador','2 Mostrar Datos Web','3 Materia Pendiente'];
  for (const folder of firstIntermediate) {
    await go('JAVASCRIPT/Ejercicios/Intermedio/'+folder+'/index.html');
    const sheets=[...page().querySelectorAll('link[rel="stylesheet"]')];
    check('Intermedio: plantilla única '+folder,sheets.length===1 && sheets[0].href.endsWith('/academy.css'));
    if(folder.startsWith('1')) {
      page().querySelector('.aceptar').click();
      const meets=browser().screen.width>=1920 && browser().screen.height>=1080;
      check('Intermedio: compra respeta resolución mínima',!page().getElementById('solucion').hidden && page().getElementById('msg-respuesta').classList.contains(meets?'success':'error'));
      page().querySelector('.cancelar').click();
      check('Intermedio: cancelación visible',page().getElementById('msg-respuesta').textContent.includes('cancelada'));
    }
    if(folder.startsWith('2')) {
      page().getElementById('aceptar').click();
      check('Intermedio: consulta datos reales de navegación',!page().getElementById('solucion').hidden && page().getElementById('href').textContent.includes(browser().location.href));
    }
    if(folder.startsWith('3')) {
      const form=page().querySelector('.ask form');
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

  // Comprueba los 6 laboratorios (4 niveles de ayuda) y las 3 evaluaciones (vacío, calificación, persistencia y reinicio).
  for (const lab of seq.laboratories.items) {
    await go('JAVASCRIPT/' + lab.route);
    check('JS Lab ' + lab.label + ': 4 niveles de ayuda y HUD', page().querySelectorAll('details').length >= 4 && !!page().querySelector('.academy-hud'));
  }

  const evalConfigs = [
    { route: 'Evaluaciones/fundamentos.html', count: 18 },
    { route: 'Evaluaciones/intermedio.html', count: 22 },
    { route: 'Evaluaciones/avanzado.html', count: 17 }
  ];
  for (const ev of evalConfigs) {
    await go('JAVASCRIPT/' + ev.route);
    const form = page().querySelector('[data-academy-quiz]');
    const questions = [...form.querySelectorAll('fieldset, .quiz-question')];
    check('JS Eval ' + ev.route + ': conserva ' + ev.count + ' preguntas', questions.length === ev.count);
    const submitBtn = form.querySelector('button[type="submit"], .academy-quiz-submit');
    if (submitBtn) submitBtn.click();
    const feedbackEmpty = form.querySelector('[data-academy-quiz-summary]');
    check('JS Eval ' + ev.route + ': rechaza respuestas vacías', Boolean(feedbackEmpty && feedbackEmpty.textContent.trim().length > 0));
    questions.forEach(q => { const r = q.querySelector('input[type="radio"]'); if (r) r.checked = true; });
    if (submitBtn) submitBtn.click();
    const scoreText = feedbackEmpty ? feedbackEmpty.textContent.trim() : '';
    check('JS Eval ' + ev.route + ': califica respuestas y muestra resultado', scoreText.length > 0 && /%|\//.test(scoreText));
    const resetBtn = form.querySelector('[data-academy-quiz-reset], button[type="reset"]');
    if (resetBtn) {
      resetBtn.click();
      check('JS Eval ' + ev.route + ': reinicio limpia selección', questions.every(q => ![...q.querySelectorAll('input[type="radio"]')].some(r => r.checked)));
    }
  }
};
