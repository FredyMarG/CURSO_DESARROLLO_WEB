/**
 * Ampliación del ejercicio: ejecutar funciones asíncronas con un límite de concurrencia.
 * No depende de timers ni paquetes; conserva resultados parciales y orden de entrada.
 */
'use strict';

// Cada elemento es una función que arranca su operación solo cuando hay capacidad.
async function resumirLimitado(tareas, limite = 2) {
    // Validamos toda la entrada previamente: un contrato inválido no arranca tareas.
    if (!Array.isArray(tareas)) throw new TypeError('Se requiere una lista de funciones');
    // Copia las referencias al inicio: mutaciones de la lista original no cambian el lote admitido.
    const lista = Array.from(tareas);
    if (!lista.every(tarea => typeof tarea === 'function')) throw new TypeError('Se requiere una lista de funciones');
    // Evitamos cero, decimales y valores que podrían crear una cantidad inviable de trabajadores.
    if (!Number.isSafeInteger(limite) || limite < 1) {
        throw new RangeError('El límite debe ser un entero positivo');
    }
    // Reservamos una posición por tarea para no ordenar por tiempo de finalización.
    const resultados = new Array(lista.length);
    // El próximo índice se comparte entre los trabajadores del mismo hilo JavaScript.
    let siguiente = 0;

    // Un trabajador continúa mientras queden funciones pendientes.
    async function trabajar() {
        while (siguiente < lista.length) {
            // No hay await entre leer e incrementar: otro trabajador no toma el mismo índice.
            const indice = siguiente++;
            try {
                // Ejecutar dentro del try captura tanto excepciones inmediatas como rechazos.
                const valor = await lista[indice]();
                resultados[indice] = { estado: 'ok', valor };
            } catch (error) {
                // Un fallo se registra, no impide que ese trabajador tome otra tarea.
                resultados[indice] = { estado: 'error', mensaje: String(error?.message ?? error) };
            }
        }
    }

    // No creamos más trabajadores que tareas; una lista vacía no crea ninguno.
    const trabajadores = Array.from({ length: Math.min(limite, lista.length) }, () => trabajar());
    // Promise.all espera a los trabajadores; las tareas individuales ya manejan sus errores.
    await Promise.all(trabajadores);
    // Entregamos exactamente un resultado por posición original.
    return resultados;
}

// El contrato se puede probar sin simular DOM ni servicios externos.
module.exports = { resumirLimitado };

if (require.main === module) {
    // Demostración sin red: un error intermedio no borra los otros resultados.
    resumirLimitado([
        () => Promise.resolve('inventario'),
        () => { throw new Error('sin conexión'); },
        () => Promise.resolve('precios')
    ], 2).then(console.log);
}
