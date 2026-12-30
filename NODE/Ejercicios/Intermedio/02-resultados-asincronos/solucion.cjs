'use strict'; // Evita variables globales accidentales.
async function resumir(tareas) {
    // Valida el contrato antes de iniciar operaciones; .then(undefined) no significa ejecutar una consulta.
    if (!Array.isArray(tareas)) throw new TypeError('Se requiere una lista de funciones');
    const lista = Array.from(tareas); // Copia también huecos como undefined para detectarlos.
    if (!lista.every(tarea => typeof tarea === 'function')) throw new TypeError('Se requiere una lista de funciones');
    // .then(tarea) captura errores síncronos como rechazos. Todas las funciones son invocables.
    const resultados = await Promise.allSettled(lista.map(tarea => Promise.resolve().then(tarea)));
    // Conserva el orden de entrada, incluso si las tareas terminan en otro orden.
    return resultados.map(resultado => resultado.status === 'fulfilled'
        ? { estado: 'ok', valor: resultado.value }
        : { estado: 'error', mensaje: String(resultado.reason?.message ?? resultado.reason) });
}
module.exports = { resumir }; // Permite reutilizar la función desde otro archivo.
if (require.main === module) { // Solo ejecuta la demostración al invocar este archivo.
    resumir([() => Promise.resolve('inventario'), () => Promise.reject(new Error('sin conexión'))])
        .then(console.log); // Muestra ambos resultados sin descartar el éxito.
}
