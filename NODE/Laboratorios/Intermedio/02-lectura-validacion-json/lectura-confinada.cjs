/**
 * Lectura de archivos de práctica contenidos en una carpeta administrada.
 * Comprueba rutas resueltas y enlaces existentes. No es una barrera contra
 * un atacante local capaz de cambiar los directorios entre comprobación y lectura.
 */
'use strict';
const { realpath, stat, readFile } = require('node:fs/promises');
const path = require('node:path');

// path.relative distingue componentes; un prefijo textual no distingue public y public-extra.
function estaDentro(base, destino) {
    const relativa = path.relative(base, destino);
    // No permitimos ni la propia carpeta, ni un ascenso, ni una ruta en otra unidad.
    return relativa !== '' && relativa !== '..' &&
        !relativa.startsWith('..' + path.sep) && !path.isAbsolute(relativa);
}

function accesoDenegado() {
    // El mensaje público no revela la estructura del sistema de archivos.
    const error = new Error('La ruta no está permitida');
    error.code = 'RUTA_NO_PERMITIDA';
    return error;
}

async function leerConfinado(carpeta, nombre) {
    // Rechazamos nombres vacíos, bytes nulos y rutas absolutas o con unidad Windows.
    if (typeof nombre !== 'string' || !nombre.trim() || nombre.includes('\0') ||
        path.isAbsolute(nombre) || path.win32.parse(nombre).root) {
        throw accesoDenegado();
    }
    // Resolvemos la base real una vez por operación; debe existir.
    const base = await realpath(carpeta);
    const candidata = path.resolve(base, nombre);
    // Primera comprobación: la ruta léxica no puede escapar de la base.
    if (!estaDentro(base, candidata)) throw accesoDenegado();
    // Segunda comprobación: un enlace simbólico interno podría apuntar fuera.
    const real = await realpath(candidata);
    if (!estaDentro(base, real)) throw accesoDenegado();
    // Solo se leen archivos regulares en el entorno de práctica.
    if (!(await stat(real)).isFile()) throw accesoDenegado();
    // El ejercicio usa archivos pequeños y administrados; no admite subidas arbitrarias.
    return readFile(real, 'utf8');
}

module.exports = { leerConfinado };
