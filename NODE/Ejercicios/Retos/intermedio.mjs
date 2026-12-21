import { cotizar } from './principiante.mjs';
import { createInterface } from 'node:readline';

// Espera líneas completas incluso si el flujo divide una cantidad en dos partes.
export async function resumir(entrada) {
  const lector = createInterface({input:entrada,crlfDelay:Infinity});
  let total = 0;
  let fila = 0;
  try {
    for await (const texto of lector) {
      fila++;
      if (!/^[1-9][0-9]?$/.test(texto) || Number(texto) > 50) {
        throw new RangeError('Fila ' + fila);
      }
      total += cotizar(Number(texto));
      if (!Number.isSafeInteger(total)) throw new RangeError('Importe fuera de rango');
    }
    if (!fila) throw new RangeError('Sin pedidos');
    return {fila,total};
  } finally {
    lector.close();
  }
}
