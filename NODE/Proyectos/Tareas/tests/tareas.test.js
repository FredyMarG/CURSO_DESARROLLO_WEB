/**
 * PRUEBAS AUTOMATIZADAS (tests/tareas.test.js)
 * - Usa el corredor nativo node:test y aserciones estrictas node:assert/strict (cero librerías).
 * - Valida el rechazo de descripciones vacías (error.code === 'validation') y recorre el ciclo
 *   CRUD completo (crear -> listar -> completar por prefijo -> eliminar) dejando data/ limpio.
 */
// Importamos el corredor nativo de pruebas de Node.js (sin dependencias externas)
import test, { after } from 'node:test';
// Las aserciones estrictas evitan conversiones; assert.equal compara con Object.is.
import assert from 'node:assert/strict';
// Importamos las funciones de negocio que vamos a probar desde src/tareas.js
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dataDir = await mkdtemp(join(tmpdir(), 'curso-tareas-'));
process.env.TAREAS_DATA_DIR = dataDir;
const { crear, listar, completar, eliminar } = await import('../src/tareas.js');
const { leerEventos, guardarTareas } = await import('../src/storage.js');
const { server } = await import('../src/server.js');
after(async () => {
  await leerEventos();
  await rm(dataDir, { recursive: true, force: true });
});

// Prueba 1: verifica que la validación rechace descripciones vacías
test('crear() rechaza descripciones vacías con código validation', async () => {
  await assert.rejects(
    () => crear('   '),
    // Comprobamos que el error lanzado tenga nuestro código personalizado
    (err) => err.code === 'validation'
  );
});

// Prueba 2: recorre el ciclo completo CRUD (crear -> listar -> completar -> eliminar)
test('flujo completo: crear, listar, completar y eliminar tarea', async () => {
  // Creamos una tarea temporal de prueba
  const creada = await crear('Tarea de prueba automatizada');
  assert.equal(typeof creada.id, 'string');
  assert.equal(creada.completada, false);

  // Verificamos que aparezca al listar las tareas
  const todas = await listar();
  assert.equal(todas.some((t) => t.id === creada.id), true);

  // Probamos completar usando solo el prefijo de 8 caracteres del UUID
  const completada = await completar(creada.id.slice(0, 8));
  assert.equal(completada.completada, true);

  // Eliminamos la tarea temporal para dejar data/tareas.json limpio
  const eliminada = await eliminar(creada.id.slice(0, 8));
  assert.equal(eliminada.id, creada.id);

  // Confirmamos que ya no existe en el listado final
  const restantes = await listar();
  assert.equal(restantes.some((t) => t.id === creada.id), false);
});

test('el gestor, el portal y la API funcionan en el mismo servidor', async (t) => {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;

  for (const [ruta, contenido] of [
    ['/', 'id="taskForm"'],
    ['/index.html', 'RESOURCES COURSE/js/portal.js'],
    ['/NODE/Proyectos/Tareas/public/index.html', 'id="taskForm"'],
    ['/RESOURCES%20COURSE/config/courses.js', 'Gestor de tareas'],
    ['/RESOURCES%20COURSE/css/academy.css', 'data-node-demo="tasks"'],
    ['/RESOURCES%20COURSE/js/academy.js', 'AcademyPracticeNavigation'],
    ['/CSS/Avanzado/05.%20Scroll/View/view.html', '<html'],
  ]) {
    const respuesta = await fetch(base + ruta);
    assert.equal(respuesta.status, 200, ruta);
    assert.ok((await respuesta.text()).includes(contenido), ruta);
  }

  // Comprueba recursos locales de la plantilla, sin fuentes remotas ni hojas activas duplicadas.
  const page = await (await fetch(base + '/')).text();
  assert.match(page, /data-academy-practice-nav/);
  assert.doesNotMatch(page, /fonts\.googleapis\.com|href="\.\/styles\.css"/);
  const font = await fetch(base + '/RESOURCES%20COURSE/assets/fonts/outfit-latin.woff2');
  assert.equal(font.status, 200);
  assert.equal(font.headers.get('content-type'), 'font/woff2');
  await font.arrayBuffer();

  for (const ruta of ['/.git/config', '/NODE/Proyectos/Tareas/data/tareas.json', '/NODE/Proyectos/Tareas/src/server.js']) {
    const respuesta = await fetch(base + ruta);
    assert.equal(respuesta.status, 404, ruta);
    await respuesta.text();
  }

  const creada = await fetch(base + '/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descripcion: 'Tarea HTTP' }),
  });
  assert.equal(creada.status, 201);
  const { id } = await creada.json();
  const tareas = await fetch(base + '/api/tareas');
  assert.equal(tareas.status, 200);
  assert.ok((await tareas.json()).some(tarea => tarea.id === id));
  const eventos = await fetch(base + '/api/eventos');
  assert.equal(eventos.status, 200);
  assert.ok((await eventos.json()).some(evento => evento.id === id && evento.tipo === 'tarea:creada'));

  // Verifica completar (PATCH) y eliminar (DELETE) vía HTTP REST
  const patchRes = await fetch(base + '/api/tareas/' + id.slice(0, 8), { method: 'PATCH' });
  assert.equal(patchRes.status, 200);
  assert.equal((await patchRes.json()).completada, true);

  const delRes = await fetch(base + '/api/tareas/' + id.slice(0, 8), { method: 'DELETE' });
  assert.equal(delRes.status, 200);
  assert.equal((await delRes.json()).id, id);

  // La tarea ya eliminada debe responder como recurso ausente.
  const ausente = await fetch(base + '/api/tareas/' + id, { method: 'DELETE' });
  assert.equal(ausente.status, 404);

  // Verifica rechazo 400 para JSON malformado y 413 para payload > 1 MB
  const badJsonRes = await fetch(base + '/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalido',
  });
  assert.equal(badJsonRes.status, 400);

  const hugeRes = await fetch(base + '/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descripcion: 'x'.repeat(1_050_000) }),
  });
  assert.equal(hugeRes.status, 413);
});

// IDs controlados para reproducir la colisión sin depender del azar.
test('un prefijo ambiguo no completa ni elimina y la cola sigue disponible', async t => {
  const anteriores = await listar();
  t.after(() => guardarTareas(anteriores)); // Restaura exclusivamente el almacén temporal.
  const iniciales = ['abc1', 'abc2'].map(id => ({ id, descripcion: id, completada: false }));
  await guardarTareas(iniciales);
  for (const operacion of [completar, eliminar]) {
    await assert.rejects(operacion('abc'), { code: 'validation', message: /ambiguo/ });
    assert.deepEqual(await listar(), iniciales); // Ninguna mutación parcial.
  }
  assert.equal((await completar('abc2')).id, 'abc2');
  await eliminar('abc2'); // Ahora queda una sola coincidencia.
  assert.equal((await eliminar('abc')).id, 'abc1'); // Se prueba el prefijo único después de retirar la segunda.
});
