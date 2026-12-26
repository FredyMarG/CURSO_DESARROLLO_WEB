/**
 * SERVIDOR HTTP Y API REST NATIVA (src/server.js)
 * - Usa node:http (sin Express) reutilizando exactamente las mismas funciones de src/tareas.js.
 * - Lee cuerpos JSON por chunks de bytes con límite de 1 MB (1e6 bytes), valida UTF-8 y devuelve 413 si excede.
 * - Sirve la interfaz y los recursos del curso validando rutas reales con realpath() y relative().
 * - Restringe CORS y las escrituras con Origin a clientes locales; no implementa autenticación de producción.
 */
import http from 'node:http'; // Servidor HTTP nativo sin frameworks
import { readFile, realpath } from 'node:fs/promises'; // Lectura segura y resolución de enlaces simbólicos
import { dirname, extname, relative, resolve, sep } from 'node:path'; // Normalización y aislamiento de rutas
import { fileURLToPath } from 'node:url'; // Conversión de URL ESM a ruta local
import { crear, listar, completar, eliminar } from './tareas.js'; // Reglas de negocio CRUD
import { leerEventos } from './storage.js'; // Lectura de bitácora de auditoría NDJSON

// Rutas base del proyecto y límites de seguridad del servidor
const __dirname = dirname(fileURLToPath(import.meta.url)); // ESM no proporciona __dirname; la ruta se deriva del módulo.
const PUBLIC_DIR = resolve(__dirname, '..', 'public'); // Interfaz del gestor, separada de sus datos privados.
const COURSE_ROOT = resolve(__dirname, '..', '..', '..', '..'); // Permite cargar la navegación y recursos del curso.
const MAX_BODY_BYTES = 1e6; // Límite estricto de 1 MB para evitar saturación de memoria

// Solo permitimos CORS desde orígenes locales conocidos (evita wildcard '*' en APIs con escritura)
const LOCAL_ORIGIN_RE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;
const LOCAL_HOST_RE = /^(localhost|127\.0\.0\.1)(:\d+)?$/i; // El laboratorio no se ofrece bajo dominios externos.
const WRITE_METHODS = new Set(['POST', 'PATCH', 'DELETE']); // Solo estas operaciones cambian los datos del gestor.

function buildCorsHeaders(req) {
  const origin = req.headers.origin; // El navegador declara el origen; no identifica ni autentica al usuario.
  const headers = {
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS', // Métodos disponibles en la API local.
    'Access-Control-Allow-Headers': 'Content-Type', // Permite que el cliente declare que envía JSON.
  };
  if (origin && LOCAL_ORIGIN_RE.test(origin)) {
    headers['Access-Control-Allow-Origin'] = origin; // No entrega respuestas legibles a sitios de otros orígenes.
    headers['Vary'] = 'Origin'; // Separa las respuestas según origen en una caché HTTP.
  }
  return headers;
}

// Tipos MIME autorizados para servir la interfaz y los materiales del curso
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2', // Permite servir la fuente local de la academia.
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

// Recoge bytes antes de decodificar: un carácter UTF-8 puede ocupar varios chunks.
function leerBodyJson(req) {
  return new Promise((resolvePromise, reject) => {
    const chunks = []; // Solo conservamos los fragmentos dentro del límite.
    let bytes = 0; // Cuenta bytes reales, no caracteres Unicode.
    let excedido = false; // Tras rechazar, se descarta el contenido posterior sin acumularlo.

    req.on('data', (chunk) => {
      if (excedido) return; // Evita crecer en memoria cuando ya se decidió responder 413.
      const fragmento = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk); // Mantiene la representación binaria.
      bytes += fragmento.length;
      if (bytes > MAX_BODY_BYTES) {
        excedido = true;
        const err = new Error('Payload demasiado grande (máximo 1 MB)');
        err.code = 'payload_too_large'; // El manejador HTTP convierte este código en 413.
        reject(err);
        return;
      }
      chunks.push(fragmento); // No convierte cada fragmento en texto: perdería caracteres partidos.
    });

    req.on('end', () => {
      if (excedido) return; // La promesa ya rechazó por tamaño.
      try {
        const raw = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks, bytes)); // Decodifica una vez y rechaza UTF-8 inválido.
        resolvePromise(raw ? JSON.parse(raw) : {}); // Un objeto vacío se valida después en el dominio.
      } catch {
        const err = new Error('JSON inválido o UTF-8 incorrecto en el cuerpo de la petición');
        err.code = 'invalid_json'; // Respuesta 400 sin exponer el texto recibido.
        reject(err);
      }
    });

    req.on('error', reject); // Propaga el fallo de transporte al manejador.
    req.on('aborted', () => reject(new Error('Solicitud interrumpida'))); // No deja una promesa pendiente si el cliente corta.
  });
}

// Envía respuesta JSON con código HTTP, CORS restringido y cabecera nosniff
function enviarJson(req, res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    ...buildCorsHeaders(req), // Conserva la política de lectura desde otros orígenes.
    ...(status === 413 ? { Connection: 'close' } : {}), // No reutiliza una conexión cuyo cuerpo excedió el límite.
  });
  res.end(JSON.stringify(data));
}

// Secciones y archivos explícitamente permitidos para lectura estática del curso
const COURSE_SECTIONS = new Set(['GIT y GITHUB', 'HTML', 'CSS', 'JAVASCRIPT', 'NODE', 'RESOURCES COURSE']);
const TASKS_PATH = 'NODE/Proyectos/Tareas/';
const TASKS_GUIDES = new Set(['Guia_Completa_Tareas.pdf', 'Guia_Completa_Tareas_new.pdf', 'documentacion/01-guia-construccion.md', 'rubrica.json']); // Solo materiales pedagógicos explícitos, no src/data/tests.

// Clasifica la ruta solicitada dentro de un root permitido y bloquea dotfiles o caracteres peligrosos
function rutaPublica(pathname) {
  const path = decodeURIComponent(pathname).slice(1);
  const segments = path.split('/');
  if (/[\\\x00-\x1f:]/.test(path) || segments.some((segment) => segment.startsWith('.'))) return;
  if (path === '') return { base: PUBLIC_DIR, path: 'index.html' };
  if (path === 'styles.css' || path === 'app.js') return { base: PUBLIC_DIR, path };
  const publicPrefix = TASKS_PATH + 'public/';
  if (path.startsWith(publicPrefix)) return { base: PUBLIC_DIR, path: path.slice(publicPrefix.length) };
  if (path === 'index.html' || COURSE_SECTIONS.has(segments[0])) return { base: COURSE_ROOT, path };
}

// Verifica aislamiento de directorio mediante realpath() + relative() antes de leer del disco
async function enviarArchivo({ base, path }, res) {
  const extension = extname(path).toLowerCase();
  if (!Object.hasOwn(MIME_TYPES, extension)) return false;
  try {
    const baseReal = await realpath(base);
    const archivo = await realpath(resolve(baseReal, path));
    const rel = relative(baseReal, archivo).split(sep).join('/');
    // Rechaza cualquier intento de salir del directorio base o seguir symlinks externos
    if (!rel || rel.startsWith('..') || rel !== path) return false;
    // Bloquea acceso a src/, data/ y tests/ del gestor; deja pasar únicamente las guías y rúbrica enumeradas.
    if (base === COURSE_ROOT && rel.toLowerCase().startsWith(TASKS_PATH.toLowerCase())
        && !TASKS_GUIDES.has(rel.slice(TASKS_PATH.length))) return false;

    const data = await readFile(archivo);
    res.writeHead(200, { 'Content-Type': MIME_TYPES[extension], 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
    return true;
  } catch (error) {
    if (['ENOENT', 'ENOTDIR', 'EISDIR'].includes(error.code)) return false;
    throw error;
  }
}

// Creamos el servidor HTTP que atiende la interfaz HTML, la API REST /api/* y el portal del curso
export const server = http.createServer(async (req, res) => {
  // Limita el host de esta práctica local; protege también las lecturas ante nombres no locales.
  if (!LOCAL_HOST_RE.test(req.headers.host || '')) {
    return enviarJson(req, res, 403, { error: 'Host no permitido en este laboratorio local' });
  }
  // CORS limita la lectura en navegadores, pero por sí solo no evita que llegue una escritura.
  if (WRITE_METHODS.has(req.method) && req.headers.origin && !LOCAL_ORIGIN_RE.test(req.headers.origin)) {
    return enviarJson(req, res, 403, { error: 'Origen no permitido para modificar tareas' });
  }
  if (req.method === 'OPTIONS') {
    res.writeHead(204, buildCorsHeaders(req));
    return res.end();
  }

  try {
    const { pathname } = new URL(req.url || '/', 'http://localhost');
    if (req.method === 'GET' && pathname === '/api/tareas') {
      return enviarJson(req, res, 200, await listar());
    }

    if (req.method === 'POST' && pathname === '/api/tareas') {
      // No trata formularios text/plain ni otros formatos como JSON; los clientes deben declarar el contrato.
      const tipo = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
      if (tipo !== 'application/json') return enviarJson(req, res, 415, { error: 'Se requiere Content-Type: application/json' });
      const body = await leerBodyJson(req);
      return enviarJson(req, res, 201, await crear(body?.descripcion));
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/tareas/')) {
      const id = decodeURIComponent(pathname.slice('/api/tareas/'.length));
      return enviarJson(req, res, 200, await completar(id));
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/tareas/')) {
      const id = decodeURIComponent(pathname.slice('/api/tareas/'.length));
      return enviarJson(req, res, 200, await eliminar(id));
    }

    if (req.method === 'GET' && pathname === '/api/eventos') {
      return enviarJson(req, res, 200, await leerEventos());
    }

    if (req.method === 'GET' && !pathname.startsWith('/api/')) {
      const ruta = rutaPublica(pathname);
      if (ruta && await enviarArchivo(ruta, res)) return;
    }

    return enviarJson(req, res, 404, { error: 'Ruta no encontrada' });
  } catch (error) {
    if (error.code === 'task_not_found') return enviarJson(req, res, 404, { error: error.message });
    const status = error.code === 'payload_too_large'
      ? 413
      : (error.code === 'validation' || error.code === 'invalid_json' || error instanceof URIError ? 400 : 500);
    if (status === 500) {
      // Los datos o rutas internas no pertenecen a una respuesta pública; diagnostica el tipo en la terminal.
      console.error('Error interno del gestor:', error.code || error.name);
      return enviarJson(req, res, 500, { error: 'Error interno del servidor' });
    }
    return enviarJson(req, res, status, { error: error.message });
  }
});

// Solo iniciamos la escucha si este archivo se ejecuta directamente (no al importarlo en tests)
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const textoPuerto = process.env.PORT ?? '3000'; // Conserva la entrada original para poder validarla.
  const puerto = Number(textoPuerto); // Node debe recibir un número, no un valor textual ambiguo.
  if (!/^[0-9]+$/.test(textoPuerto) || !Number.isInteger(puerto) || puerto > 65535) {
    throw new RangeError('PORT debe ser un entero entre 0 y 65535');
  }
  server.listen(puerto, '127.0.0.1', () => { // Escucha únicamente en loopback.
    // Si PORT=0, el SO elige un puerto libre; mostramos el real, no el cero de configuración.
    console.log(`🚀 Interfaz web de Tareas activa en http://127.0.0.1:${server.address().port}`);
  });
}
