/**
 * LÓGICA DE NEGOCIO / CRUD (src/tareas.js)
 * - Centraliza las reglas del dominio (crear, listar, completar, eliminar) sin depender
 *   ni de la terminal (process.argv) ni de HTTP (req/res).
 * - Usa encolarEscritura() para serializar escrituras concurrentes sobre tareas.json.
 * - Reutiliza buscarTareaPorId() para evitar duplicar validación y búsqueda por prefijo.
 */
import { randomUUID } from 'node:crypto'; // Crea un identificador independiente de la posición en el arreglo.
import { leerTareas, guardarTareas, encolarEscritura } from './storage.js'; // Encapsula disco y coordinación en el adaptador.
import { bus } from './bus.js'; // Comunica el hecho al registro sin acoplar el dominio a NDJSON.

// Crea un Error etiquetado como 'validation' para devolver HTTP 400 o validarlo en tests
function errorValidacion(mensaje) { // Construye un fallo de entrada identificable por cualquier cliente.
  const error = new Error(mensaje); // Conserva una explicación apta para el usuario.
  error.code = 'validation'; // Permite mapear a 400 sin depender del texto del mensaje.
  return error; // El llamador decide dónde lanzar el error de validación.
}

// Valida un texto obligatorio y devuelve su versión sin espacios extremos
function exigirTexto(valor, mensajeError) { // Reúne el contrato de cadenas obligatorias para ID y descripción.
  if (!valor || typeof valor !== 'string' || valor.trim() === '') { // Rechaza entradas ausentes, no textuales o solo espacios.
    throw errorValidacion(mensajeError);
  }
  return valor.trim(); // Elimina espacios externos sin cambiar el contenido significativo.
}

// Carga las tareas y localiza una por UUID completo o prefijo corto (startsWith)
async function buscarTareaPorId(id) { // Resuelve el ID sobre el estado leído dentro de la operación serializada.
  const buscado = exigirTexto(id, 'Debes indicar el ID de la tarea'); // Normaliza la entrada antes de buscar.
  const tareas = await leerTareas(); // Espera la instantánea válida del almacenamiento.
  // Una coincidencia exacta tiene prioridad sobre los prefijos.
  let indice = tareas.findIndex(tarea => tarea.id === buscado);
  if (indice < 0) {
    // Nunca decidas qué registro modificar según el orden del archivo.
    const candidatas = tareas.filter(tarea => tarea.id.startsWith(buscado));
    if (candidatas.length > 1) {
      throw errorValidacion('Prefijo ambiguo. Escribe más caracteres del ID.');
    }
    if (candidatas.length === 0) {
      const error = new Error(`No existe ninguna tarea con id "${buscado}"`);
      error.code = 'task_not_found'; // Permite que HTTP distinga ausencia de fallo interno.
      throw error;
    }
    indice = tareas.indexOf(candidatas[0]); // Recupera la posición para eliminar o actualizar.
  }
  return { tareas, indice, tarea: tareas[indice] }; // Devuelve lista y posición para operar sobre la misma instantánea.
}

// Crea una nueva tarea, la guarda en tareas.json y emite 'tarea:creada'
export async function crear(descripcion) {
  const texto = exigirTexto(descripcion, 'La descripción es requerida'); // No encola ninguna escritura si falla la entrada.
  return encolarEscritura(async () => {
    const tareas = await leerTareas(); // Espera la instantánea válida del almacenamiento.
    const tarea = {
      id: randomUUID(), // Clave de identidad estable aunque se reordenen las tareas.
      descripcion: texto, // Cadena ya validada y normalizada.
      completada: false, // Una tarea nueva comienza pendiente.
      creadoEn: new Date().toISOString(), // Marca temporal comparable, independiente del formato local.
    };
    tareas.push(tarea); // Anexa el nuevo registro sin modificar la identidad de los anteriores.
    await guardarTareas(tareas); // Persiste antes de comunicar el hecho al bus.
    bus.emit('tarea:creada', { id: tarea.id, descripcion: tarea.descripcion });
    return tarea; // El cliente recibe el registro efectivamente guardado.
  });
}

// Devuelve todas las tareas almacenadas en data/tareas.json
export async function listar() {
  return await leerTareas(); // Una consulta no muta ni oculta errores del archivo.
}

// Marca una tarea como completada buscando por ID completo o prefijo
export async function completar(id) {
  return encolarEscritura(async () => {
    const { tareas, tarea } = await buscarTareaPorId(id); // Busca y actualiza dentro de la misma cola.
    tarea.completada = true; // Define el estado final, aunque ya estuviera completada.
    await guardarTareas(tareas); // Persiste antes de comunicar el hecho al bus.
    bus.emit('tarea:completada', { id: tarea.id });
    return tarea; // El cliente recibe el registro efectivamente guardado.
  });
}

// Elimina una tarea buscando por ID completo o prefijo
export async function eliminar(id) {
  return encolarEscritura(async () => {
    const { tareas, indice, tarea } = await buscarTareaPorId(id); // Recupera la posición exacta antes de borrar.
    tareas.splice(indice, 1); // Retira solo la coincidencia verificada, no otra tarea.
    await guardarTareas(tareas); // Persiste antes de comunicar el hecho al bus.
    bus.emit('tarea:eliminada', { id: tarea.id });
    return tarea; // El cliente recibe el registro efectivamente guardado.
  });
}

