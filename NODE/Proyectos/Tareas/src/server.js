/**
 * SERVIDOR HTTP Y API REST NATIVA (src/server.js)
 * - Usa node:http (sin Express) reutilizando exactamente las mismas funciones de src/tareas.js.
 * - Lee cuerpos POST por chunks con límite estricto de 1 MB (1e6 bytes) devolviendo 413 si excede.
 * - Sirve la interfaz y los recursos del curso validando rutas reales con realpath() y relative().
 * - Restringe CORS a orígenes locales (127.0.0.1 / localhost) y solo escucha si se ejecuta directo.
 */
import http from 'node:http'; // Servidor HTTP nativo sin frameworks
import { readFile, realpath } from 'node:fs/promises'; // Lectura segura y resolución de enlaces simbólicos
import { dirname, extname, relative, resolve, sep } from 'node:path'; // Normalización y aislamiento de rutas
import { fileURLToPath } from 'node:url'; // Conversión de URL ESM a ruta local
import { crear, listar, completar, eliminar } from './tareas.js'; // Reglas de negocio CRUD
import { leerEventos } from './storage.js'; // Lectura de bitácora de auditoría NDJSON

// Rutas base del proyecto y límites de seguridad del servidor
const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = resolve(__dirname, '..', 'public');
const COURSE_ROOT = resolve(__dirname, '..', '..', '..', '..');
const PORT = Number(process.env.PORT) || 3000;
const MAX_BODY_BYTES = 1e6; // Límite estricto de 1 MB para evitar saturación de memoria

// Solo permitimos CORS desde orígenes locales conocidos (evita wildcard '*' en APIs con escritura)
const LOCAL_ORIGIN_RE = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

function buildCorsHeaders(req) {
  const origin = req.headers.origin;
  const headers = {
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (origin && LOCAL_ORIGIN_RE.test(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Vary'] = 'Origin';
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

// Lee y parsea el cuerpo JSON por chunks respetando MAX_BODY_BYTES y devolviendo código HTTP exacto
function leerBodyJson(req) {
  return new Promise((resolvePromise, reject) => {
    let raw = ''; // Acumulador de texto recibido
    let bytes = 0; // Conteo real en bytes UTF-8
    let excedido = false; // Evita seguir leyendo si ya se superó el límite

    req.on('data', (chunk) => {
      if (excedido) return;
      bytes += Buffer.isBuffer(chunk) ? chunk.length : Buffer.byteLength(chunk);
      if (bytes > MAX_BODY_BYTES) {
        excedido = true;
        req.pause(); // Detiene lectura de chunks adicionales sin cortar el socket antes de enviar 413
        const err = new Error('Payload demasiado grande (máximo 1 MB)');
        err.code = 'payload_too_large';
        reject(err);
        return;
      }
      raw += chunk;
    });

    req.on('end', () => {
      if (excedido) return;
      try {
        resolvePromise(raw ? JSON.parse(raw) : {});
      } catch {
        const err = new Error('JSON inválido en el cuerpo de la petición');
        err.code = 'invalid_json';
        reject(err);
      }
    });

    req.on('error', reject);
  });
}

// Envía respuesta JSON con código HTTP, CORS restringido y cabecera nosniff
function enviarJson(req, res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    ...buildCorsHeaders(req),
  });
  res.end(JSON.stringify(data));
}

// Secciones y archivos explícitamente permitidos para lectura estática del curso
const COURSE_SECTIONS = new Set(['GIT y GITHUB', 'HTML', 'CSS', 'JAVASCRIPT', 'NODE', 'RESOURCES COURSE']);
const TASKS_PATH = 'NODE/Proyectos/Tareas/';
const TASKS_GUIDES = new Set(['Guia_Completa_Tareas.pdf', 'Guia_Completa_Tareas_new.pdf']);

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
    // Bloquea acceso a src/, data/ y tests/ del gestor salvo sus guías PDF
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
    return enviarJson(req, res, status, { error: error.message });
  }
});

// Solo iniciamos la escucha si este archivo se ejecuta directamente (no al importarlo en tests)
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  server.listen(PORT, '127.0.0.1', () => {
    console.log(`🚀 Interfaz web de Tareas activa en http://127.0.0.1:${PORT}`);
  });
}
