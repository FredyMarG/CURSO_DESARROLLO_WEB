/**
 * ============================================================================
 * PRÁCTICA NATIVA: MÓDULO node:fs, node:fs/promises y node:path
 * Descripción: Demuestra cómo leer, escribir, añadir contenido (appendFile),
 * inspeccionar (stat, readdir), renombrar (rename) y eliminar (unlink)
 * archivos locales en una carpeta temporal propia usando __dirname, path.join() y mkdtemp().
 *
 * Cómo ejecutar en terminal:
 *   node "NODE/Intermedio/10. ArchivosNativos/fs.js" (desde la raíz del repositorio, Git Bash)
 * ============================================================================
 */

// Importa el módulo nativo de sistema de archivos (versión clásica con callbacks)
const fs = require('node:fs');
// Importa la versión basada en Promesas (ideal para usar con async/await)
const fsPromises = require('node:fs/promises');
// Importa el módulo de rutas para unir carpetas de forma compatible entre Windows/Linux/Mac
const path = require('node:path');
// Selecciona la carpeta temporal del sistema sin asumir letras de unidad o /tmp.
const os = require('node:os');

// __dirname contiene la ruta absoluta de la carpeta donde está guardado este archivo (fs.js).
// path.join() une esa carpeta con 'fs.html' para que funcione sin importar desde dónde ejecutes node.
const rutaArchivo = path.join(__dirname, 'fs.html');

// ----------------------------------------------------------------------------
// 1. FORMA CLÁSICA: fs.readFile() con callback (err, contenido)
// Parámetros: (ruta del archivo, codificación 'utf-8' para texto, función callback)
// ----------------------------------------------------------------------------
fs.readFile(rutaArchivo, 'utf-8', (err, contenido) => {
  // Patrón "error-first": el primer parámetro siempre es el error si algo falló
  if (err) {
    // Si el archivo no existe, err.code vale 'ENOENT'; si falta permiso, 'EACCES'
    console.error('Error al leer con callback:', err.code || err.message);
    process.exitCode = 1; // Comunica el fallo a la terminal sin abortar otras demostraciones.
    return; // Detiene la ejecución del callback para no usar un contenido vacío
  }

  // Si no hubo error, 'contenido' contiene todo el texto del archivo fs.html
  console.log('--- Lectura con callback ---');
  console.log(contenido);
});

// ----------------------------------------------------------------------------
// 2. FORMA MODERNA: node:fs/promises con async/await y try/catch
// ----------------------------------------------------------------------------
async function leerConPromesas() {
  let carpeta; // Solo se limpia si mkdtemp creó una carpeta nueva.
  try {
    // await pausa esta función (sin bloquear Node.js) hasta terminar de leer el archivo
    const contenido = await fsPromises.readFile(rutaArchivo, 'utf-8');
    console.log('--- Lectura con fs/promises ---');
    console.log(`Caracteres leídos: ${contenido.length}`);

    // stat() consulta metadatos del archivo (tamaño en bytes, si es archivo o carpeta)
    const info = await fsPromises.stat(rutaArchivo);
    console.log(`Tamaño de fs.html: ${info.size} bytes | Es archivo: ${info.isFile()}`);

    // readdir() lista todos los nombres de archivos/carpetas dentro de __dirname
    const archivos = await fsPromises.readdir(__dirname);
    console.log('Archivos en esta carpeta:', archivos);

    // ------------------------------------------------------------------------
    // 3. CREAR (writeFile), AÑADIR (appendFile), RENOMBRAR (rename) Y ELIMINAR (unlink)
    // ------------------------------------------------------------------------
    // mkdtemp crea un directorio nuevo por ejecución, evitando colisiones con archivos del alumno.
    carpeta = await fsPromises.mkdtemp(path.join(os.tmpdir(), 'academia-fs-'));
    const origen = path.join(carpeta, 'temporal.txt'); // Archivo nuevo dentro del temporal.
    const destino = path.join(carpeta, 'renombrado.txt'); // Destino propio, nunca un archivo del repositorio.

    // writeFile() crea (o sobrescribe) 'temporal.txt' con texto en codificación UTF-8
    await fsPromises.writeFile(origen, 'Primera línea\n', 'utf-8');

    // appendFile() agrega texto al final del archivo SIN borrar lo que ya tenía
    await fsPromises.appendFile(origen, 'Segunda línea agregada con appendFile()\n', 'utf-8');

    // rename() cambia el nombre de 'temporal.txt' a 'renombrado.txt' (también sirve para moverlo)
    await fsPromises.rename(origen, destino);
    console.log('--- Renombrado con fsPromises.rename() ---');

    // path.basename() extrae solo el nombre del archivo sin toda la ruta de carpetas
    console.log(`Renombrado: ${path.basename(origen)} -> ${path.basename(destino)}`);

    // Lee el contenido final para comprobar que ambas líneas quedaron guardadas
    const textoFinal = await fsPromises.readFile(destino, 'utf-8');
    console.log('Contenido final tras appendFile + rename:\n' + textoFinal.trim());

    // unlink() elimina el archivo temporal de prueba para mantener limpia la carpeta
    await fsPromises.unlink(destino);
  } catch (err) {
    // Captura cualquier fallo en readFile, stat, readdir, writeFile, appendFile, rename o unlink
    console.error('Error en operación de archivos:', err.code || err.message);
    process.exitCode = 1; // Incluso un error parcial se refleja en el estado de salida.
  } finally {
    // Retira únicamente el directorio creado en esta ejecución, incluso si falló una operación.
    if (carpeta) await fsPromises.rm(carpeta, { recursive: true, force: true });
  }
}

// ----------------------------------------------------------------------------
// 4. FORMA SÍNCRONA (*Sync): bloquea el hilo hasta terminar cada operación
// Útil solo en scripts rápidos de terminal o al arrancar la app (NO en servidores).
// ----------------------------------------------------------------------------
function ejemploSincrono() {
  let carpeta; // Identifica el temporal exclusivo de la práctica síncrona.
  try {
    carpeta = fs.mkdtempSync(path.join(os.tmpdir(), 'academia-fs-sync-'));
    const syncOrigen = path.join(carpeta, 'sync-temp.txt'); // Primera ruta de prueba.
    const syncDestino = path.join(carpeta, 'sync-final.txt'); // Ruta renombrada, sin colisión.
    // Cada llamada *Sync espera a que termine antes de pasar a la siguiente línea
    fs.writeFileSync(syncOrigen, 'Línea 1 (síncrona)\n', 'utf-8');
    fs.appendFileSync(syncOrigen, 'Línea 2 (appendFileSync)\n', 'utf-8');
    fs.renameSync(syncOrigen, syncDestino);

    const textoSync = fs.readFileSync(syncDestino, 'utf-8');
    console.log('--- Lectura síncrona (readFileSync) ---');
    console.log(textoSync.trim());

    fs.unlinkSync(syncDestino); // Limpia el archivo temporal síncrono
  } catch (err) {
    console.error('Error en operación síncrona:', err.code || err.message);
    process.exitCode = 1; // El fallo de archivos no debe indicar éxito.
  } finally {
    // La limpieza no alcanza archivos de práctica que existían antes del programa.
    if (carpeta) {
      try { fs.rmSync(carpeta, { recursive: true, force: true }); }
      catch (error) { console.error('Error al limpiar temporal:', error.code || error.message); process.exitCode = 1; }
    }
  }
}

// El ejemplo síncrono termina antes de iniciar leerConPromesas. La lectura por callback
// ya fue programada; su orden relativo con la lectura por promesas no es una garantía.
ejemploSincrono();
leerConPromesas().catch(error => { // Captura también un eventual fallo de limpieza del temporal.
  console.error('Error al limpiar temporal:', error.code || error.message);
  process.exitCode = 1;
});
