// El dominio solo conoce el contrato. Una implementación externa puede usar SQL.
export type Pedido = Readonly<{ id: string; cantidad: number; total: number }>;
export interface Repositorio {
  insertar(pedido: Pedido): Promise<boolean>; // false indica una clave ya registrada.
  buscar(id: string): Promise<Pedido | undefined>;
}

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

// Entrada desconocida incluso con TypeScript. El cliente no decide el precio.
export async function registrar(repo: Repositorio, id: string, cantidad: unknown) {
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || typeof cantidad !== 'number' ||
      !Number.isInteger(cantidad) || cantidad < 1 || cantidad > 50) {
    return { estado: 400, cuerpo: { error: 'Revisa el identificador y la cantidad (1–50)' } };
  }
  const pedido = Object.freeze({ id, cantidad, total: cantidad * 3500 });
  if (await repo.insertar(pedido)) return { estado: 201, cuerpo: pedido };
  // Un reintento idéntico devuelve el original. Un cambio requiere una clave nueva.
  const previo = await repo.buscar(id);
  if (!previo) throw new Error('El repositorio perdió la reserva');
  return previo.cantidad === cantidad
    ? { estado: 200, cuerpo: previo }
    : { estado: 409, cuerpo: { error: 'La clave ya identifica otro pedido' } };
}
