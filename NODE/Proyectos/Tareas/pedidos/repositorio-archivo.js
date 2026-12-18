/**
 * Adaptador de persistencia JSON para el contrato guardar/obtener de pedidos.
 * Una instancia serializa lecturas-modificaciones-escrituras del mismo archivo.
 * No implementa bloqueos entre procesos, transacciones de BD ni durabilidad ante apagones.
 */
import { readFile, mkdir, open, rename, rm } from 'node:fs/promises';
import { dirname, basename, join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';

// Validamos el formato que pertenece al repositorio antes de usar o guardar registros.
function validarPedido(pedido) {
    if (!pedido || typeof pedido.id !== 'string' || !pedido.id.trim() ||
        !Number.isSafeInteger(pedido.productoId) || pedido.productoId < 1 ||
        typeof pedido.nombre !== 'string' || !pedido.nombre.trim() ||
        !Number.isSafeInteger(pedido.cantidad) || pedido.cantidad < 1) {
        throw new TypeError('Registro de pedido inválido');
    }
}

// Validar también la estructura persistida evita reemplazar datos dañados por una lista falsa.
async function leer(ruta) {
    let texto;
    try {
        // Si el fichero existe, leerlo como texto UTF-8 mantiene nombres Unicode.
        texto = await readFile(ruta, 'utf8');
    } catch (error) {
        // Solo la inexistencia representa un repositorio que aún no tiene registros.
        if (error.code === 'ENOENT') return [];
        throw error;
    }
    // Un JSON corrupto lanza SyntaxError; nunca se convierte silenciosamente en [].
    const filas = JSON.parse(texto);
    if (!Array.isArray(filas)) throw new TypeError('Se requiere una lista de pedidos');
    const ids = new Set();
    for (const fila of filas) {
        validarPedido(fila);
        if (ids.has(fila.id)) throw new Error('ID repetido en archivo');
        ids.add(fila.id);
    }
    return filas;
}

// El fichero temporal vive en la misma carpeta: el reemplazo no cruza sistemas de archivos.
async function reemplazar(ruta, filas) {
    const carpeta = dirname(ruta);
    await mkdir(carpeta, { recursive: true });
    const temporal = join(carpeta, '.' + basename(ruta) + '.' + randomUUID() + '.tmp');
    // wx impide pisar otro fichero temporal si el nombre ya existe; solo limpiamos si fue nuestro.
    const manejador = await open(temporal, 'wx', 0o600);
    try {
        try {
            // Escribimos la lista completa fuera del archivo definitivo; no truncamos los datos previos.
            await manejador.writeFile(JSON.stringify(filas, null, 2) + '\n', 'utf8');
        } finally {
            // En Windows también es necesario cerrar antes de intentar cambiar el nombre.
            await manejador.close();
        }
        // En un sistema de archivos local que admite reemplazo atómico, los lectores observan
        // el fichero anterior o el nuevo. Esto no promete recuperación ante pérdida de energía.
        await rename(temporal, ruta);
    } catch (error) {
        // Si falla la escritura o el renombre, retiramos el temporal sin destruir el destino.
        try {
            await rm(temporal, { force: true });
        } catch {
            // La limpieza es secundaria: preservamos el error original para el llamador.
        }
        throw error;
    }
}

export function repositorioArchivo(archivo) {
    // No se aceptan rutas implícitas: el alumno elige explícitamente un archivo de práctica.
    if (typeof archivo !== 'string' || !archivo.trim()) throw new TypeError('Ruta requerida');
    const ruta = resolve(archivo);
    // La cola pertenece a esta instancia, no coordina instancias o procesos diferentes.
    let cola = Promise.resolve();

    function encolar(operacion) {
        // Se encadena la operación completa; no solo la escritura final.
        const actual = cola.then(operacion);
        // La cola se libera aunque ocurra un error, pero el llamador recibe el rechazo original.
        cola = actual.catch(() => {});
        return actual;
    }

    return {
        async guardar(pedido) {
            // Validamos antes de la cola y copiamos los campos para no retener un objeto mutable.
            validarPedido(pedido);
            const copia = { id: pedido.id, productoId: pedido.productoId, nombre: pedido.nombre, cantidad: pedido.cantidad };
            return encolar(async () => {
                const filas = await leer(ruta);
                // La comprobación y escritura pertenecen a la misma operación serializada.
                if (filas.some(fila => fila.id === copia.id)) throw new Error('ID repetido');
                filas.push(copia);
                await reemplazar(ruta, filas);
            });
        },
        async obtener(id) {
            // Espera las operaciones anteriores de la misma instancia y devuelve una copia leída.
            return encolar(async () => (await leer(ruta)).find(fila => fila.id === id));
        }
    };
}
