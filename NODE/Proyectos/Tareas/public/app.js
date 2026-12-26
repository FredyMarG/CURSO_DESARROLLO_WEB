/**
 * CLIENTE WEB EN EL NAVEGADOR (public/app.js)
 * - Detecta si se ejecuta bajo el servidor real de Node.js (src/server.js) o en publicación estática.
 * - En servidor Node.js real: persiste en data/tareas.json y data/eventos.ndjson mediante /api/tareas y /api/eventos.
 * - En publicación estática / file://: no realiza peticiones 404 ni simula persistencia en localStorage;
 *   informa cómo iniciar el servidor local real.
 */
(function () {
  const form = document.getElementById('taskForm'); // Formulario de alta
  const input = document.getElementById('taskInput'); // Campo de descripción
  const submitBtn = form ? form.querySelector('button[type="submit"]') : null; // Botón de envío
  const listEl = document.getElementById('taskList'); // Lista de tareas
  const errorBox = document.getElementById('errorBox'); // Alerta accesible de errores.
  const feedback = document.getElementById('taskFeedback'); // Estado accesible de las operaciones terminadas.
  const jsonPreview = document.getElementById('jsonPreview'); // Visor de tareas.json
  const ndjsonPreview = document.getElementById('ndjsonPreview'); // Visor de eventos.ndjson
  const modeBadge = document.getElementById('modeBadge'); // Insignia de estado del servidor
  const serverHint = document.getElementById('serverHint'); // Instrucciones del entorno activo

  let useNodeApi = false; // Indica si la API real de Node.js está activa.
  let actionInProgress = false; // Evita que respuestas de dos acciones simultáneas reconstruyan la lista fuera de orden.

  // Helper único para peticiones fetch JSON con manejo consistente de errores
  async function requestJson(url, options) {
    const res = await fetch(url, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error en la petición al servidor');
    return data;
  }

  // Comprueba si el servidor HTTP de Node.js (src/server.js) está respondiendo sin provocar 404 en publicación estática
  async function detectBackend() {
    if (location.protocol === 'file:' || location.pathname.includes('/NODE/Proyectos/Tareas/')) {
      return false;
    }
    try {
      const res = await fetch('/api/tareas', { method: 'GET' });
      const ct = res.headers.get('content-type') || '';
      return res.ok && ct.includes('application/json');
    } catch {
      return false;
    }
  }

  // Ejecuta una acción asíncrona limpiando errores previos, re-renderizando y capturando fallos
  async function ejecutarAccion(accion, mensaje) {
    if (actionInProgress) return; // Evita duplicar la petición mientras el usuario espera.
    actionInProgress = true;
    if (submitBtn) submitBtn.disabled = true; // No permite otro envío del formulario durante la operación.
    errorBox.textContent = ''; // Retira el diagnóstico anterior antes de iniciar.
    feedback.textContent = ''; // Facilita anunciar incluso dos operaciones con el mismo mensaje.
    try {
      await accion(); // Espera la respuesta del servidor real.
      await render(); // Solo tras guardarse, reconstruye la lista y ambos visores.
      feedback.textContent = mensaje; // Confirma el resultado en una región de estado.
      if (input && !input.disabled) input.focus(); // Después de retirar o recrear botones, devuelve foco a un control estable.
    } catch (err) {
      errorBox.textContent = `❌ ${err.message}`; // No declara éxito cuando falla una solicitud.
    } finally {
      actionInProgress = false; // Permite recuperar la interacción tras éxito o error.
      if (submitBtn) submitBtn.disabled = !useNodeApi; // La vista estática continúa sin poder escribir.
    }
  }

  // Operaciones contra el servidor real de Node.js
  async function apiListar() {
    if (!useNodeApi) {
      return { tareas: [], eventos: [] };
    }
    const [tareas, eventos] = await Promise.all([
      requestJson('/api/tareas'),
      requestJson('/api/eventos'),
    ]);
    return { tareas, eventos };
  }

  async function apiCrear(descripcion) {
    if (!useNodeApi) {
      throw new Error('Servidor Node.js no activo en esta vista estática. Ejecuta npm run web en NODE/Proyectos/Tareas.');
    }
    return await requestJson('/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ descripcion }),
    });
  }

  async function apiCompletar(id) {
    if (!useNodeApi) return;
    return await requestJson(`/api/tareas/${encodeURIComponent(id)}`, { method: 'PATCH' });
  }

  async function apiEliminar(id) {
    if (!useNodeApi) return;
    return await requestJson(`/api/tareas/${encodeURIComponent(id)}`, { method: 'DELETE' });
  }

  // Construye un <li> seguro usando textContent (sin innerHTML sobre datos del usuario)
  function crearElementoTarea(t) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const info = document.createElement('div');
    info.className = 'task-info';

    const desc = document.createElement('span');
    desc.className = `task-desc${t.completada ? ' done' : ''}`;
    desc.textContent = `${t.completada ? '✅' : '⏳'} ${t.descripcion}`;

    const meta = document.createElement('span');
    meta.className = 'task-meta';
    meta.textContent = `id: ${t.id.slice(0, 8)} · ${new Date(t.creadoEn).toLocaleString()}`;
    info.append(desc, meta);

    const btns = document.createElement('div');
    btns.className = 'task-btns';

    if (!t.completada) {
      const btnDone = document.createElement('button');
      btnDone.type = 'button';
      btnDone.className = 'mini-btn btn-done';
      btnDone.textContent = 'Completar';
      btnDone.setAttribute('aria-label', 'Completar tarea: ' + t.descripcion); // Diferencia botones repetidos de cada tarea.
      btnDone.addEventListener('click', () => ejecutarAccion(() => apiCompletar(t.id), 'Tarea completada.'));
      btns.appendChild(btnDone);
    }

    const btnDel = document.createElement('button');
    btnDel.type = 'button';
    btnDel.className = 'mini-btn btn-del';
    btnDel.textContent = 'Eliminar';
    btnDel.setAttribute('aria-label', 'Eliminar tarea: ' + t.descripcion); // Identifica la tarea afectada mediante su nombre.
    btnDel.addEventListener('click', () => ejecutarAccion(() => apiEliminar(t.id), 'Tarea eliminada.'));
    btns.appendChild(btnDel);

    li.append(info, btns);
    return li;
  }

  // Dibuja la lista de tareas y actualiza los visores JSON/NDJSON
  async function render() {
    const { tareas, eventos } = await apiListar();
    const frag = document.createDocumentFragment();

    if (!useNodeApi) {
      const info = document.createElement('li');
      info.className = 'hint';
      info.textContent = 'Vista estática: inicia el servidor local de Node.js para crear, completar y eliminar tareas reales en disco.';
      frag.appendChild(info);
    } else if (tareas.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'hint';
      empty.textContent = '📭 No hay tareas todavía. Agrega una arriba.';
      frag.appendChild(empty);
    } else {
      for (const t of tareas) {
        frag.appendChild(crearElementoTarea(t));
      }
    }

    listEl.replaceChildren(frag);
    jsonPreview.textContent = JSON.stringify(tareas, null, 2);
    ndjsonPreview.textContent = eventos.length
      ? eventos.map((e) => JSON.stringify(e)).join('\n')
      : '(sin eventos)';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    await ejecutarAccion(async () => {
      await apiCrear(input.value);
      input.value = ''; // Limpia solo cuando la creación fue aceptada.
    }, 'Tarea creada.');
  });

  (async function init() {
    useNodeApi = await detectBackend();
    if (useNodeApi) {
      modeBadge.textContent = 'Conectado a Node.js (data/ real)';
      serverHint.innerHTML = 'Guardando en <code>data/tareas.json</code> y <code>data/eventos.ndjson</code> mediante <code>src/server.js</code>.';
    } else {
      if (input) input.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
      modeBadge.textContent = 'Servidor Node.js requerido';
      serverHint.innerHTML = 'Esta publicación es estática y no simula persistencia. Ejecuta <code>npm run web</code> dentro de <code>NODE/Proyectos/Tareas</code> y abre <code>http://localhost:3000</code>.';
    }
    try {
      await render(); // Puede fallar si el servidor deja de responder tras detectarlo.
    } catch (err) {
      errorBox.textContent = `❌ ${err.message}`; // No presenta datos simulados ni una promesa rechazada sin capturar.
    }
  })();
})();
