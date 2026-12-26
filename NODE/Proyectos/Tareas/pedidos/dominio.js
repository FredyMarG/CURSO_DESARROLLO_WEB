// Propósito: reglas del pedido, independientes de HTTP, archivos y paquetes de terceros.
export function exigirPositivo(valor, campo) { // Verifica la entrada antes de consultar dependencias.
  if (!Number.isSafeInteger(valor) || valor <= 0) throw new RangeError(campo + ' debe ser un entero positivo'); // No convierte ni redondea.
}

// La misma representación válida se exige al dominio y a los dos repositorios.
export function validarPedido(pedido) {
  if (!pedido || typeof pedido.id !== 'string' || !pedido.id.trim() ||
      !Number.isSafeInteger(pedido.productoId) || pedido.productoId < 1 ||
      typeof pedido.nombre !== 'string' || !pedido.nombre.trim() ||
      !Number.isSafeInteger(pedido.cantidad) || pedido.cantidad < 1) {
    throw new TypeError('Registro de pedido inválido'); // No confirma una entidad sin identidad o datos válidos.
  }
}

// Una fábrica recibe los colaboradores necesarios y devuelve el caso de uso.
export function prepararPedido({ catalogo, repositorio, generarId }) {
  return async function registrar(productoId, cantidad) {
    exigirPositivo(productoId, 'Producto'); // Rechaza la entrada antes de gastar una petición.
    exigirPositivo(cantidad, 'Cantidad'); // Aplica la regla de rango aunque la entrada venga de otra interfaz.
    const producto = await catalogo.buscar(productoId); // El adaptador traduce un 404 a null.
    if (producto === null) throw new RangeError('Producto inexistente'); // Distingue ausencia de un error de transporte.
    if (producto?.id !== productoId || typeof producto.nombre !== 'string' || !producto.nombre.trim()) {
      throw new TypeError('Respuesta de catálogo inválida'); // No persiste una entidad inconsistente.
    }
    const pedido = Object.freeze({ id: generarId(), productoId, nombre: producto.nombre.trim(), cantidad }); // Identidad inyectada y datos del catálogo.
    validarPedido(pedido); // Rechaza también un generador defectuoso antes de llamar a ningún repositorio.
    await repositorio.guardar(pedido); // Solo confirma después de completar la escritura.
    return pedido; // La forma del resultado no depende del adaptador elegido.
  };
}
