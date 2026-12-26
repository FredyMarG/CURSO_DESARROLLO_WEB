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
import { mkdtemp, rm, readFile, writeFile, readdir } from 'node:fs/promises'; // Pruebas de archivos temporales y recuperación.
import http from 'node:http'; // Envía fragmentos binarios y cabeceras controladas sin depender de fetch.
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dataDir = await mkdtemp(join(tmpdir(), 'curso-tareas-'));
process.env.TAREAS_DATA_DIR = dataDir;
const { crear, listar, completar, eliminar } = await import('../src/tareas.js');
const { leerEventos, guardarTareas, leerTareas } = await import('../src/storage.js');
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
    ['/NODE/Proyectos/Tareas/documentacion/01-guia-construccion.md', 'Modalidad guiada'],
    ['/NODE/Proyectos/Tareas/rubrica.json', '03. Gestor de tareas'],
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
  assert.match(page, /id="taskFeedback" role="status"/);
  assert.match(page, /id="errorBox" role="alert"/);
  assert.match(page, /documentacion\/01-guia-construccion\.md/);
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

/** Abre el servidor local exportado con puerto efímero; no usa el puerto del alumno. */
async function escuchar(t) {
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise(resolve => server.close(resolve))); // Cierra aun si una aserción falla.
  return 'http://127.0.0.1:' + server.address().port;
}

// Divide deliberadamente el cuerpo: no delegamos el buffering a fetch.
function enviarFragmentos(base, buffer, corte, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request(base + '/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': buffer.length, Connection: 'close', ...headers },
    }, res => {
      const fragmentos = [];
      res.on('data', chunk => fragmentos.push(chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(Buffer.concat(fragmentos).toString('utf8')) });
        } catch (error) { reject(error); }
      });
      res.on('error', reject);
    });
    req.on('error', reject);
    req.write(buffer.subarray(0, corte)); // Primer trozo termina dentro de un carácter multibyte.
    setTimeout(() => req.end(buffer.subarray(corte)), 60); // Separa las escrituras por tiempo en loopback.
  });
}

test('HTTP: UTF-8 partido entre chunks no corrompe el texto y bytes inválidos devuelven 400', async t => {
  const base = await escuchar(t);
  const texto = 'Café 😃'; // Incluye caracteres de 2 y 4 bytes.
  const buffer = Buffer.from(JSON.stringify({ descripcion: texto }));
  const corte = buffer.indexOf(Buffer.from('😃')) + 1;
  const creada = await enviarFragmentos(base, buffer, corte);
  assert.equal(creada.status, 201);
  assert.equal(creada.body.descripcion, texto);
  assert.equal((await listar()).find(tarea => tarea.id === creada.body.id).descripcion, texto);
  await eliminar(creada.body.id);
  const antes = await listar();
  const invalido = Buffer.concat([Buffer.from('{"descripcion":"'), Buffer.from([0xc3, 0x28]), Buffer.from('"}')]);
  const rechazada = await enviarFragmentos(base, invalido, invalido.length - 1);
  assert.equal(rechazada.status, 400);
  assert.deepEqual(await listar(), antes); // No se guardó texto con reemplazos U+FFFD.
});

test('HTTP: origen externo, Host ajeno y formato no JSON no mutan el almacén', async t => {
  const base = await escuchar(t);
  const antes = await listar();
  const body = JSON.stringify({ descripcion: 'Prueba de origen' });
  const externa = await fetch(base + '/api/tareas', {
    method: 'POST', headers: { Origin: 'https://example.invalid', 'Content-Type': 'text/plain' }, body,
  });
  assert.equal(externa.status, 403); // CORS por sí solo no habría rechazado esta escritura.
  assert.equal(externa.headers.get('access-control-allow-origin'), null);
  await externa.text();
  const sinJson = await fetch(base + '/api/tareas', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body });
  assert.equal(sinJson.status, 415);
  await sinJson.text();
  const hostAjeno = await enviarFragmentos(base, Buffer.from(body), 5, { Host: 'example.invalid' });
  assert.equal(hostAjeno.status, 403);
  assert.deepEqual(await listar(), antes);
  const local = await fetch(base + '/api/tareas', {
    method: 'POST', headers: { Origin: 'http://localhost:8080', 'Content-Type': 'application/json; charset=utf-8' }, body,
  });
  assert.equal(local.status, 201); // No rompe los clientes locales autorizados en el ejercicio.
  assert.equal(local.headers.get('access-control-allow-origin'), 'http://localhost:8080');
  const tarea = await local.json();
  for (const method of ['PATCH', 'DELETE']) {
    const rechazada = await fetch(base + '/api/tareas/' + tarea.id, { method, headers: { Origin: 'https://example.invalid' } });
    assert.equal(rechazada.status, 403);
    await rechazada.text();
  }
  assert.equal((await listar()).find(registro => registro.id === tarea.id).completada, false); // Ni completó ni eliminó.
  await eliminar(tarea.id);
});

test('almacenamiento: lecturas simultáneas observan JSON anterior o nuevo completo', async () => {
  const anteriores = await leerTareas();
  const estados = ['a', 'b'].map(id => [{ id, descripcion: id.repeat(1_000_000), completada: false }]);
  let lecturas = 0;
  try {
    await guardarTareas(estados[0]);
    for (let i = 0; i < 4; i++) {
      let terminado = false;
      const escritura = guardarTareas(estados[(i + 1) % 2]).finally(() => { terminado = true; });
      escritura.catch(() => {}); // Registra el rechazo desde el inicio; await escritura sigue exigiendo que se complete.
      do {
        const leido = await leerTareas(); // Si se truncara el destino aparecería SyntaxError o una lista incompleta.
        assert.deepEqual(leido, leido[0]?.id === 'a' ? estados[0] : estados[1]);
        lecturas++;
      } while (!terminado);
      await escritura;
    }
    assert.ok(lecturas >= 4);
    assert.deepEqual(await leerTareas(), estados[0]);
    assert.equal((await readdir(dataDir)).some(n => n.startsWith('.tareas.')), false); // No quedan temporales de una escritura exitosa.
  } finally {
    await guardarTareas(anteriores); // Restaura exclusivamente el almacén temporal.
  }
});

test('almacenamiento: JSON inválido o duplicado no se sobrescribe; HTTP 500 no filtra detalles', async t => {
  const anteriores = await leerTareas();
  const archivo = join(dataDir, 'tareas.json');
  const base = await escuchar(t);
  try {
    for (const incorrecto of ['malformado-dato-ficticio', '{}', JSON.stringify([
      { id: 'dup', descripcion: 'a', completada: false },
      { id: 'dup', descripcion: 'b', completada: false },
    ])]) {
      await writeFile(archivo, incorrecto, 'utf8'); // Introduce el fallo solo en el archivo temporal.
      await assert.rejects(() => crear('No debe reemplazar datos'));
      assert.equal(await readFile(archivo, 'utf8'), incorrecto); // Preserva exactamente los bytes.
      const respuesta = await fetch(base + '/api/tareas');
      assert.equal(respuesta.status, 500);
      assert.deepEqual(await respuesta.json(), { error: 'Error interno del servidor' });
    }
  } finally {
    await guardarTareas(anteriores); // Recupera la práctica sin tratar corrupción como lista vacía.
  }
  const recuperada = await crear('Recuperación');
  assert.ok((await listar()).some(tarea => tarea.id === recuperada.id));
  await eliminar(recuperada.id);
});
