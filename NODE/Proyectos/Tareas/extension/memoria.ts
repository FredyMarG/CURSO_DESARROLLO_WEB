import type { Pedido, Repositorio } from './pedidos';

export function memoria(): Repositorio {
  const datos = new Map<string, Pedido>();
  return {
    async insertar(pedido) {
      if (datos.has(pedido.id)) return false;
      datos.set(pedido.id, pedido);
      return true;
    },
    async buscar(id) { return datos.get(id); }
  };
}
