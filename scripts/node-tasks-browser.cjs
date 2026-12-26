/**
 * Regresión Chrome del gestor real: reutiliza el ejecutor de navegador y el servidor nativo.
 * No utiliza un backend simulado ni altera datos del alumno; todo vive en una carpeta temporal.
 */
'use strict';
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const os = require('node:os');
const { mkdtemp, rm, writeFile } = require('node:fs/promises');
const { pathToFileURL } = require('node:url');
const { findBrowser, runBrowser } = require('./browser-smoke.cjs');

// Se serializa esta función dentro de una página de prueba servida en el mismo origen del gestor.
async function exercise() {
  const results = []; // Solo se añaden comprobaciones realmente ejecutadas.
  const errors = []; // Errores de JS del documento activo.
  const frame = document.querySelector('iframe');
  const doc = () => frame.contentDocument;
  const win = () => frame.contentWindow;
  const check = (name, ok) => {
    if (!ok) throw new Error(name);
    results.push(name);
  };
  const waitFor = async (label, predicate) => {
    for (let i = 0; i < 100; i++) {
      if (predicate()) return;
      // Una petición real cede el turno al servidor y al compositor, también con reloj virtual.
      await fetch('/__tasks_tick__', {cache: 'no-store'});
    }
    throw new Error('Tiempo agotado: ' + label);
  };
  const id = name => doc().getElementById(name);
  const click = element => {
    element.focus();
    element.click();
  };
  try {
    frame.src = '/'; // Abre exactamente la raíz que usa el alumno al ejecutar npm run web.
    await waitFor('servidor detectado y primera lista', () => id('modeBadge')?.textContent.includes('Conectado') && id('taskList')?.textContent.includes('No hay tareas'));
    win().addEventListener('error', event => errors.push(event.message));
    win().addEventListener('unhandledrejection', event => errors.push(String(event.reason)));
    check('Node gestor: backend nativo real y formulario activo', !id('taskInput').disabled && id('taskFeedback').getAttribute('role') === 'status' && id('errorBox').getAttribute('role') === 'alert');
    const guide = [...doc().querySelectorAll('a')].find(link => link.textContent === 'Guía de construcción');
    const rubric = [...doc().querySelectorAll('a')].find(link => link.textContent === 'Rúbrica');
    check('Node gestor: guía y rúbrica accesibles desde la raíz', !!guide && !!rubric && (await fetch(guide.href)).status === 200 && (await fetch(rubric.href)).status === 200);
    const input = id('taskInput');
    const submit = id('taskForm').querySelector('button[type="submit"]');
    const description = 'Café 😃 <b>literal</b>'; // Entrada inocua con Unicode y marcado que debe permanecer texto.
    input.focus();
    input.value = description;
    click(submit);
    await waitFor('creación', () => id('taskFeedback').textContent === 'Tarea creada.');
    check('Node gestor: creación, texto literal y devolución de foco', id('taskList').textContent.includes(description) && !id('taskList').querySelector('b') && doc().activeElement === input);
    const actual = await (await fetch('/api/tareas')).json();
    check('Node gestor: registro real persistido y no completado', actual.length === 1 && actual[0].descripcion === description && actual[0].completada === false);
    for (const width of [320,375,390,768,1024,1366,1920]) {
      frame.style.width = width + 'px';
      await waitFor('ancho ' + width, () => win().innerWidth === width);
      const button = id('taskList').querySelector('.btn-del');
      const rect = button.getBoundingClientRect();
      check('Node gestor: sin desbordamiento y botón visible a ' + width, doc().documentElement.scrollWidth <= width+1 && rect.width > 0 && rect.left >= 0 && rect.right <= width+1);
    }
    const complete = id('taskList').querySelector('.btn-done');
    check('Node gestor: nombre accesible de completar', complete.getAttribute('aria-label') === 'Completar tarea: ' + description);
    click(complete);
    await waitFor('completar', () => id('taskFeedback').textContent === 'Tarea completada.');
    check('Node gestor: completado real y foco estable', !id('taskList').querySelector('.btn-done') && doc().activeElement === input && (await (await fetch('/api/tareas')).json())[0].completada === true);
    const remove = id('taskList').querySelector('.btn-del');
    check('Node gestor: nombre accesible de eliminar', remove.getAttribute('aria-label') === 'Eliminar tarea: ' + description);
    click(remove);
    await waitFor('eliminar', () => id('taskFeedback').textContent === 'Tarea eliminada.');
    check('Node gestor: eliminación real y foco estable', id('taskList').textContent.includes('No hay tareas') && doc().activeElement === input && (await (await fetch('/api/tareas')).json()).length === 0);
    const events = await (await fetch('/api/eventos')).json();
    check('Node gestor: bitácora de los tres hechos del mismo ID', events.length === 3 && events.every(event => event.id === actual[0].id) && events.map(event => event.tipo).join(',') === 'tarea:creada,tarea:completada,tarea:eliminada');
    input.value = '   ';
    click(submit);
    await waitFor('validación', () => id('errorBox').textContent.includes('descripción'));
    check('Node gestor: error anunciado sin creación ni falso éxito', id('errorBox').getAttribute('role') === 'alert' && id('taskFeedback').textContent === '' && (await (await fetch('/api/tareas')).json()).length === 0);
    // Esta URL representa la vista de la academia, cuyo cliente no intenta persistir en la publicación estática.
    frame.src = '/NODE/Proyectos/Tareas/public/index.html';
    await waitFor('vista estática', () => id('modeBadge')?.textContent.includes('Servidor Node.js requerido'));
    check('Node gestor: vista estática sin persistencia simulada', id('taskInput').disabled && id('taskForm').querySelector('button[type="submit"]').disabled);
    check('Node gestor: sin errores JS inesperados', errors.length === 0);
    document.getElementById('report').textContent = encodeURIComponent(JSON.stringify({results, errors}));
  } catch (error) {
    document.getElementById('report').textContent = encodeURIComponent(JSON.stringify({results, errors, failure: error.message}));
  }
}

async function main() {
  const folder = await mkdtemp(path.join(os.tmpdir(), 'curso-gestor-browser-')); // Datos y perfil desechables.
  const profile = path.join(folder, 'chrome');
  process.env.TAREAS_DATA_DIR = path.join(folder, 'data'); // Debe fijarse antes de importar storage.js.
  const source = path.resolve(__dirname, '../NODE/Proyectos/Tareas/src/server.js');
  const { server: backend } = await import(pathToFileURL(source).href); // Solo importa: no abre el puerto fijo.
  // El envoltorio añade el documento de verificación; todas las demás peticiones van al handler real.
  const server = http.createServer((req,res) => {
    if (req.url === '/__tasks_test__') {
      res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
      return res.end('<!doctype html><meta charset="utf-8"><title>Prueba gestor</title><link rel="icon" href="data:,"><iframe title="Gestor" style="border:0;width:1366px;height:850px"></iframe><pre id="report"></pre><script>(' + exercise.toString() + ')()</script>');
    }
    if (req.url === '/__tasks_tick__') {
      res.writeHead(204, {'Cache-Control':'no-store'});
      return setTimeout(() => res.end(), 25); // Marca real de progreso para el navegador.
    }
    backend.emit('request', req, res); // Misma API, recursos y validaciones de la aplicación publicada.
  });
  try {
    await new Promise((resolve,reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', resolve);
    });
    const browser = findBrowser();
    const url = 'http://127.0.0.1:' + server.address().port + '/__tasks_test__';
    const { output } = await runBrowser(browser, profile, url);
    const payload = output.match(/<pre id="report">([^<]+)<\/pre>/)?.[1];
    assert.ok(payload, 'Chrome no entregó el resultado del recorrido del gestor');
    const report = JSON.parse(decodeURIComponent(payload));
    if (process.env.BROWSER_REPORT) await writeFile(path.resolve(process.env.BROWSER_REPORT), JSON.stringify({browser, ...report}, null, 2) + '\n');
    report.results.forEach(result => console.log('OK ' + result));
    assert.ok(!report.failure, report.failure);
    assert.deepEqual(report.errors, []);
    console.log('Chrome real: ' + report.results.length + ' comprobaciones del gestor');
  } finally {
    if (server.listening) await new Promise(resolve => { server.close(resolve); server.closeAllConnections(); });
    await rm(folder, {recursive:true,force:true,maxRetries:8,retryDelay:150}); // Solo su carpeta temporal.
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
