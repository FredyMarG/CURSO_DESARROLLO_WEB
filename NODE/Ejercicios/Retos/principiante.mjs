// Un precio fijo en pesos evita cálculos de cambio de moneda.
export function cotizar(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 50) {
    throw new RangeError('Se requieren entre 1 y 50 unidades');
  }
  return cantidad * 3500;
}
