/**
 * Configuración de arranque: valida un puerto antes de usarlo.
 * Node.js nativo; no inicia servidor ni necesita módulos externos.
 */
'use strict';

// process.env contiene texto; el operador ?? solo aplica el valor si falta la variable.
const puertoTexto = process.env.ACADEMIA_PORT ?? '3000';
// Convertimos después de conservar el texto original para detectar entradas ambiguas.
const puerto = Number(puertoTexto);
// Exigimos dígitos y un puerto TCP válido (sin el 0 reservado para asignación automática).
if (!/^[0-9]+$/.test(puertoTexto) || !Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
    // No imprimimos el valor recibido: la configuración podría contener datos sensibles.
    console.error('ACADEMIA_PORT debe ser un entero entre 1 y 65535.');
    // Indicamos fallo al sistema operativo sin forzar una salida inmediata.
    process.exitCode = 1;
} else {
    // Solo mostramos la configuración numérica validada; no volcamos process.env.
    console.log('Puerto configurado:', puerto);
}
