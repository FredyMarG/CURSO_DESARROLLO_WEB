// Dos consumidores simultáneos esperan una sola operación. No memoriza tras completar.
export function compartir(operacion) {
  const pendientes = new Map();
  return id => {
    if (!pendientes.has(id)) {
      // El salto de microtarea convierte una excepción síncrona en rechazo.
      const tarea = Promise.resolve().then(() => operacion(id))
        .finally(() => pendientes.delete(id));
      pendientes.set(id, tarea);
    }
    return pendientes.get(id);
  };
}
