'use strict'; // Evita variables globales accidentales.
async function resumir(tareas) {
    // Cada tarea devuelve una promesa; Promise.resolve().then captura también errores síncronos.
    const resultados = await Promise.allSettled(tareas.map(tarea => Promise.resolve().then(tarea)));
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
