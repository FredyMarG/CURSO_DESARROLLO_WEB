'use strict';

// Runner auxiliar de Chrome sin reloj virtual: los eventos de media queries
// dependen del ciclo de renderizado. Node 22 aporta WebSocket y fetch nativos.
const { spawn } = require('node:child_process');
const { readFile } = require('node:fs/promises');
const { setTimeout: sleep } = require('node:timers/promises');
const path = require('node:path');

// Cada comando tiene un identificador y un límite; los eventos no completan comandos.
function protocol(socket, timeout = 10000) {
  let seq = 0;
  const pending = new Map();
  const rejectAll = reason => {
    for (const { timer, reject } of pending.values()) {
      clearTimeout(timer);
      reject(reason);
    }
    pending.clear();
  };
  socket.addEventListener('message', event => {
    let message;
    try { message = JSON.parse(event.data); }
    catch (error) { rejectAll(error); return; }
    const item = pending.get(message.id);
    if (!item) return; // Ignora notificaciones CDP sin respuesta asociada.
    pending.delete(message.id);
    clearTimeout(item.timer);
    if (message.error) item.reject(new Error('DevTools: ' + message.error.message));
    else item.resolve(message.result);
  });
  socket.addEventListener('close', () => rejectAll(new Error('DevTools cerró la conexión.')));
  socket.addEventListener('error', () => rejectAll(new Error('Error en la conexión DevTools.')));
  return (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('DevTools no respondió a ' + method));
    }, timeout);
    pending.set(id, { timer, resolve, reject });
    try { socket.send(JSON.stringify({ id, method, params })); }
    catch (error) {
      clearTimeout(timer);
      pending.delete(id);
      reject(error);
    }
  });
}

// Chrome publica el puerto efímero en su perfil desechable, nunca se usa una
// sesión existente ni un endpoint ajeno a 127.0.0.1.
async function findEndpoint(profile, assertRunning) {
  const end = Date.now() + 20000;
  while (Date.now() < end) {
    assertRunning();
    try {
      const info = await readFile(path.join(profile, 'DevToolsActivePort'), 'utf8');
      const port = Number(info.split(/\r?\n/)[0]);
      if (Number.isInteger(port) && port > 0 && port <= 65535) {
        const response = await fetch('http://127.0.0.1:' + port + '/json/list', { signal: AbortSignal.timeout(2000) });
        if (response.ok) {
          const pages = await response.json();
          const target = pages.find(item => item.type === 'page' && item.webSocketDebuggerUrl);
          if (target) return target.webSocketDebuggerUrl;
        }
      }
    } catch { /* Durante el arranque aún puede faltar el fichero o el documento. */ }
    await sleep(100);
  }
  throw new Error('Chrome no publicó el documento DevTools en 20 segundos.');
}

async function connect(url) {
  const address = new URL(url);
  if (address.protocol !== 'ws:' || address.hostname !== '127.0.0.1') throw new Error('DevTools no es local.');
  const socket = new WebSocket(url);
  try {
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Conexión DevTools agotada.')), 10000);
      socket.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
      socket.addEventListener('error', () => { clearTimeout(timer); reject(new Error('No se pudo conectar a Chrome.')); }, { once: true });
    });
    return socket;
  } catch (error) {
    socket.close();
    throw error;
  }
}

async function runBrowserRealClock(browser, profile, url) {
  // Mantiene restricciones de red y perfil de la prueba anterior, pero deja
  // que el compositor y los temporizadores funcionen normalmente.
  const child = spawn(browser, [
    '--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
    '--no-proxy-server', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows', '--window-size=1500,900',
    '--enable-logging=stderr', '--user-data-dir=' + profile,
    '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1', 'about:blank',
  ], { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true });
  let stderr = '', startError, exited = false, exitInfo, socket, output;
  const closed = new Promise(resolve => {
    child.once('error', error => { startError = error; });
    child.once('close', (code, signal) => { exited = true; exitInfo = code ?? signal; resolve(); });
  });
  child.stderr.setEncoding('utf8').on('data', text => { stderr += text; });
  const assertRunning = () => {
    if (startError) throw startError;
    if (exited) throw new Error('Chrome terminó antes del informe: ' + exitInfo);
  };
  try {
    socket = await connect(await findEndpoint(profile, assertRunning));
    const send = protocol(socket);
    await send('Page.enable');
    await send('Page.bringToFront'); // Permite entregar fotogramas al documento probado.
    const navigation = await send('Page.navigate', { url });
    if (navigation.errorText) throw new Error(navigation.errorText);
    const deadline = Date.now() + 360000;
    while (Date.now() < deadline) {
      assertRunning();
      let value;
      try {
        // Lee el MISMO informe de la suite; no interviene en los eventos del curso.
        value = await send('Runtime.evaluate', {
          expression: "document.getElementById('report')?.textContent || ''", returnByValue: true,
        });
      } catch (error) {
        // La navegación inicial puede sustituir el contexto de ejecución.
        if (!/execution context|context.*destroyed|Cannot find context/i.test(error.message)) throw error;
        await sleep(100);
        continue;
      }
      if (value.exceptionDetails) throw new Error('No se pudo leer el informe del recorrido.');
      const payload = value.result?.value;
      if (typeof payload === 'string' && payload) {
        // visitCourse utiliza encodeURIComponent; conserva el contrato del runner.
        output = '<pre id="report">' + payload + '</pre>';
        break;
      }
      await sleep(100);
    }
    if (!output) throw new Error('Chrome no entregó el informe en 360 segundos.');
  } catch (error) {
    throw new Error(error.message + (stderr ? '\n' + stderr.trim() : ''));
  } finally {
    if (socket) socket.close();
    if (!exited) {
      // Solo se termina el proceso creado por esta prueba; el perfil lo limpia el llamador.
      child.kill();
      const timer = setTimeout(() => { if (!exited) child.kill('SIGKILL'); }, 5000);
      try { await closed; } finally { clearTimeout(timer); }
    }
  }
  return { output, stderr };
}

module.exports = { protocol, runBrowserRealClock };
