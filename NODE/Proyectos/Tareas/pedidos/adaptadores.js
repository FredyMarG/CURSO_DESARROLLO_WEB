import axios from 'axios'; // Cliente alternativo al fetch nativo.

// Ambos adaptadores presentan el mismo contrato al dominio.
function interpretar(estado, datos) {
  if (estado === 404) return null;
  if (estado !== 200) throw new Error('Catálogo HTTP ' + estado);
  return datos;
}

export function conFetch(base) {
  return {
    async buscar(id) {
      const respuesta = await fetch(base + '/productos/' + id, { signal: AbortSignal.timeout(3000) });
      // No decodifiques como JSON una página de error del servidor.
      return interpretar(respuesta.status, respuesta.status === 200 ? await respuesta.json() : null);
    }
  };
}

export function conAxios(base, anotar) {
  const cliente = axios.create({ baseURL: base, timeout: 3000, proxy: false, validateStatus: () => true });
  // Un interceptor por cliente, fuera de buscar, evita acumular manejadores en cada consulta.
  cliente.interceptors.response.use(respuesta => {
    anotar(respuesta.status); // Registra metadatos, sin volcar el cuerpo de la petición.
    return respuesta;
  });
  return {
    async buscar(id) {
      const respuesta = await cliente.get('/productos/' + id);
      return interpretar(respuesta.status, respuesta.data);
    }
  };
}

export function enMemoria() {
  const filas = new Map(); // Cada instancia mantiene sus propios datos.
  return {
    async guardar(pedido) {
      if (filas.has(pedido.id)) throw new Error('ID repetido');
      filas.set(pedido.id, pedido);
    },
    async obtener(id) { return filas.get(id); }
  };
}
