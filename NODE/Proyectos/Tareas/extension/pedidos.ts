// El dominio solo conoce el contrato. Una implementación externa puede usar SQL.
export type Pedido = Readonly<{ id: string; cantidad: number; total: number }>;
export interface Repositorio {
  insertar(pedido: Pedido): Promise<boolean>; // false indica una clave ya registrada.
  buscar(id: string): Promise<Pedido | undefined>;
}

// Entrada desconocida incluso con TypeScript. El cliente no decide el precio.
export function crearPedido(id: string, cantidad: unknown): Pedido | undefined {
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(id) || typeof cantidad !== 'number' ||
      !Number.isInteger(cantidad) || cantidad < 1 || cantidad > 50) return undefined;
  return Object.freeze({ id, cantidad, total: cantidad * 3500 });
}

// Los resultados se expresan en el vocabulario del negocio, sin depender del transporte.
export type Resultado =
  | { tipo: 'creado' | 'repetido'; pedido: Pedido }
  | { tipo: 'invalido' | 'conflicto' };

export async function registrar(repo: Repositorio, id: string, cantidad: unknown): Promise<Resultado> {
  const pedido = crearPedido(id, cantidad);
  if (!pedido) return { tipo: 'invalido' };
  if (await repo.insertar(pedido)) return { tipo: 'creado', pedido };
  const previo = await repo.buscar(id);
  if (!previo) throw new Error('El repositorio perdió la reserva');
  return previo.cantidad === cantidad
    ? { tipo: 'repetido', pedido: previo }
    : { tipo: 'conflicto' };
}
