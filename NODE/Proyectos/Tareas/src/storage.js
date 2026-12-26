/**
 * CAPA DE PERSISTENCIA (src/storage.js)
 * - Único módulo que lee y escribe archivos en la carpeta data/.
 * - Guarda el estado actual en data/tareas.json (JSON formateado) y el historial
 *   append-only en data/eventos.ndjson (una línea JSON por evento, sin reescribir todo).
 * - La cola de operaciones pertenece a este proceso; el JSON se reemplaza desde un temporal completo.
 *   No coordina procesos distintos ni garantiza transacciones entre JSON y bitácora o durabilidad ante apagones.
 */
import { readFile, open, rename, rm, appendFile, mkdir } from 'node:fs/promises'; // E/S asíncrona y reemplazo de archivos.
import { dirname, join, resolve } from 'node:path'; // Resuelve directorios sin depender de separadores del SO.
import { fileURLToPath } from 'node:url'; // Traduce la ubicación ESM a ruta de sistema.
import { randomUUID } from 'node:crypto'; // Da un nombre temporal independiente a cada escritura.

// Calculamos rutas absolutas hacia data/ partiendo de la ubicación real de este archivo
const __dirname = dirname(fileURLToPath(import.meta.url)); // Directorio real de este módulo.
const DATA_DIR = process.env.TAREAS_DATA_DIR // Las pruebas pueden aislar los datos sin tocar los del estudiante.
  ? resolve(process.env.TAREAS_DATA_DIR)
  : join(__dirname, '..', 'data'); // Si no se configura otra carpeta, usa los datos del proyecto.
const TAREAS_PATH = join(DATA_DIR, 'tareas.json'); // Instantánea del estado de las tareas.
const EVENTOS_PATH = join(DATA_DIR, 'eventos.ndjson'); // Registro de eventos, uno por línea.

// Promesa reutilizable para crear data/ una sola vez por ejecución
let dataDirPromise = null;
function ensureDataDir() {
  if (!dataDirPromise) {
    dataDirPromise = mkdir(DATA_DIR, { recursive: true }).catch(error => {
      dataDirPromise = null; // Un fallo de creación no condena los siguientes intentos.
      throw error; // La operación que falló conserva su diagnóstico.
    });
  }
  return dataDirPromise;
}

// Cola secuencial de escrituras para evitar que dos operaciones simultáneas pisen tareas.json
let writeQueue = Promise.resolve();
export function encolarEscritura(operacion) {
  const siguiente = writeQueue.then(operacion, operacion); // Ejecuta lectura-modificación-escritura después de la anterior.
  writeQueue = siguiente.catch(() => {}); // Libera la cola tras un error sin publicarlo como éxito.
  return siguiente; // Quien llamó recibe el resultado o el rechazo original.
}

// La cola del archivo coordina consultas y reemplazos de esta instancia sin bloquear la cola de dominio.
// En Windows, un lector simultáneo con handle abierto puede impedir rename con EPERM.
// No usamos writeQueue aquí: las operaciones de dominio ya están dentro de ella y se crearían esperas circulares.
let fileQueue = Promise.resolve();
function encolarArchivo(operacion) {
  const actual = fileQueue.then(operacion); // Una E/S sobre la instantánea comienza al cerrar la anterior.
  fileQueue = actual.catch(() => {}); // Si falla el disco, la próxima operación aún puede ejecutarse.
  return actual;
}

// Valida el estado persistido para que un archivo inválido no se confunda con ausencia de tareas.
function validarTareas(tareas) {
  if (!Array.isArray(tareas)) throw new TypeError('El archivo de tareas debe contener una lista');
  const ids = new Set(); // Identificadores únicos: evita que el orden decida una mutación.
  for (const tarea of tareas) {
    if (!tarea || typeof tarea.id !== 'string' || !tarea.id.trim()
      || typeof tarea.descripcion !== 'string' || !tarea.descripcion.trim()
      || typeof tarea.completada !== 'boolean' || ids.has(tarea.id)) {
      throw new TypeError('Registro de tarea inválido o ID repetido'); // Conserva el archivo para diagnóstico.
    }
    ids.add(tarea.id); // Registra la clave para detectar duplicados posteriores.
  }
}

// Lee y deserializa la lista de tareas desde data/tareas.json
export function leerTareas() {
  return encolarArchivo(async () => { // Espera que cualquier reemplazo anterior haya cerrado el archivo.
    try {
      const contenido = await readFile(TAREAS_PATH, 'utf8'); // Lee texto UTF-8 de la instantánea completa.
      const tareas = JSON.parse(contenido); // JSON inválido produce una excepción; no lo reemplaza por [].
      validarTareas(tareas); // Confirma que las operaciones reciben registros adecuados.
      return tareas;
    } catch (error) {
      // Si el archivo aún no existe (primer uso), devolvemos un arreglo vacío
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  });
}

// Escribe fuera del destino para que los lectores no observen JSON truncado.
export function guardarTareas(tareas) {
  return encolarArchivo(async () => { // No renombra mientras una lectura de este proceso conserva un descriptor abierto.
    validarTareas(tareas); // Comprueba todos los registros antes de alterar el disco.
    await ensureDataDir(); // Asegura la carpeta elegida por el alumno o la prueba.
    const temporal = join(DATA_DIR, '.tareas.' + randomUUID() + '.tmp'); // Mismo sistema de archivos que el destino.
    const handle = await open(temporal, 'wx', 0o600); // Creación exclusiva; nunca pisa otro temporal.
    try {
      try {
        await handle.writeFile(JSON.stringify(tareas, null, 2) + '\n', 'utf8'); // Escribe la nueva lista completa.
      } finally {
        await handle.close(); // Cierra el descriptor incluso si escribir falló; necesario antes de renombrar en Windows.
      }
      await rename(temporal, TAREAS_PATH); // Reemplazo en el mismo directorio: lectores ven la versión anterior o la nueva cuando el FS lo admite.
    } catch (error) {
      try {
        await rm(temporal, { force: true }); // Retira solo el temporal que creó esta operación.
      } catch {
        // No sustituye el diagnóstico original por un fallo secundario de limpieza.
      }
      throw error; // El llamador sabe que la publicación de la lista no tuvo éxito.
    }
  });
}

// Agrega un evento al final de data/eventos.ndjson sin reescribir todo el archivo
let eventQueue = Promise.resolve();

export function registrarEvento(evento) {
  const linea = JSON.stringify({ ts: new Date().toISOString(), ...evento }) + '\n'; // Un objeto por línea para conservar historial.
  const escritura = eventQueue.then(async () => {
    await ensureDataDir(); // Usa la misma carpeta de práctica.
    await appendFile(EVENTOS_PATH, linea, 'utf8'); // Añade la línea sin reescribir eventos anteriores.
  });
  eventQueue = escritura.catch(() => {}); // Mantiene disponible la cola aunque falle el registro.
  return escritura; // El bus puede detectar el rechazo y notificar en consola.
}

export function leerEventos() {
  // La lectura también entra en la cola: otra escritura no empieza mientras se lee el historial.
  const lectura = eventQueue.then(async () => {
    try {
      const texto = await readFile(EVENTOS_PATH, 'utf8'); // Obtiene las líneas ya registradas.
      return texto.split(/\r?\n/).filter(linea => linea.trim()).map(linea => JSON.parse(linea)); // Ignora el salto final, pero no oculta líneas inválidas.
    } catch (error) {
      if (error.code === 'ENOENT') return []; // Sin bitácora aún equivale a no tener eventos.
      throw error;
    }
  });
  eventQueue = lectura.catch(() => {}); // Permite que el registro siguiente se ejecute tras la lectura.
  return lectura; // Solo esta operación recibe el resultado o error de la lectura.
}
