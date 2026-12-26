'use strict'; // Evita asignaciones accidentales a variables no declaradas.
// Propósito: validar y resumir una colección JSON sin dependencias ni escritura en disco.
// La entrada debe ser un arreglo de registros; el resultado es independiente de la consola.
function resumir(productos) {
    if (!Array.isArray(productos)) throw new TypeError('Se esperaba un arreglo'); // Valida la estructura principal.
    let unidades = 0; // Acumula las existencias de todos los productos.
    const bajos = []; // Guarda los nombres con menos de cinco unidades.
    for (const p of productos) { // Recorre cada producto una sola vez.
        if (!p || typeof p.nombre !== 'string' || !p.nombre.trim() || !Number.isSafeInteger(p.cantidad) || p.cantidad < 0) { // Rechaza nombres vacíos y cantidades inválidas.
            throw new TypeError('Producto inválido'); // Detiene el cálculo en lugar de ocultar datos incorrectos.
        }
        unidades += p.cantidad; // Agrega la existencia del registro actual.
        if (!Number.isSafeInteger(unidades)) throw new RangeError('Total fuera de rango'); // Evita pérdida de precisión.
        if (p.cantidad < 5) bajos.push(p.nombre); // Registra productos que necesitan reposición.
    }
    return { productos: productos.length, unidades, bajos }; // Entrega los datos para cualquier presentación.
}
module.exports = { resumir }; // Permite reutilizar el cálculo desde la CLI.
