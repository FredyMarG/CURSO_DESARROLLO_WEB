// Reglas del pedido. Este archivo no importa HTTP, archivos ni paquetes de terceros.
export function exigirPositivo(valor, campo) {
  if (!Number.isSafeInteger(valor) || valor <= 0) throw new RangeError(campo + ' debe ser un entero positivo');
}

// Una fábrica recibe los colaboradores necesarios y devuelve el caso de uso.
export function prepararPedido({ catalogo, repositorio, generarId }) {
  return async function registrar(productoId, cantidad) {
    exigirPositivo(productoId, 'Producto'); // Rechaza la entrada antes de gastar una petición.
    exigirPositivo(cantidad, 'Cantidad');
    const producto = await catalogo.buscar(productoId); // El adaptador traduce un 404 a null.
    if (producto === null) throw new RangeError('Producto inexistente');
    if (producto?.id !== productoId || typeof producto.nombre !== 'string' || !producto.nombre.trim()) {
      throw new TypeError('Respuesta de catálogo inválida'); // No persiste una entidad inconsistente.
    }
    const pedido = Object.freeze({ id: generarId(), productoId, nombre: producto.nombre.trim(), cantidad });
    await repositorio.guardar(pedido); // Solo confirma después de completar la escritura.
    return pedido;
  };
}
