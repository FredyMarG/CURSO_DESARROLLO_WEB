// Propósito: adaptar clientes HTTP y almacenamiento en memoria al contrato del caso de uso.
// Fetch y Map funcionan sin instalar paquetes; Axios se carga únicamente si se elige ese cliente.
import { validarPedido } from './dominio.js'; // Comparte las reglas de representación con el repositorio de archivo.

// Ambos adaptadores presentan el mismo contrato al dominio.
function interpretar(estado, datos) {
  if (estado === 404) return null; // Ausencia confirmada, no un fallo de transporte.
  if (estado !== 200) throw new Error('Catálogo HTTP ' + estado); // No inventa un producto cuando falla el servicio.
  return datos; // El dominio todavía validará el dato de un 200.
}

export function conFetch(base) { // Usa Fetch disponible en las versiones admitidas de Node.
  return {
    async buscar(id) {
      const respuesta = await fetch(base + '/productos/' + id, { signal: AbortSignal.timeout(3000) }); // Límite de espera local.
      // No decodifiques como JSON una página de error del servidor.
      return interpretar(respuesta.status, respuesta.status === 200 ? await respuesta.json() : null);
    }
  };
}

export function conAxios(base, anotar) { // Alternativa complementaria; conserva la misma fábrica.
  let clientePendiente; // Comparte una sola creación incluso si se inician consultas simultáneas.
  function obtenerCliente() {
    clientePendiente ??= import('axios').then(({ default: axios }) => { // No importa el paquete si se usa Fetch o Map.
      const cliente = axios.create({ baseURL: base, timeout: 3000, proxy: false, validateStatus: () => true }); // Delega la interpretación del estado al contrato común.
      cliente.interceptors.response.use(respuesta => { // Instala un único interceptor por instancia.
        anotar(respuesta.status); // Registra metadatos, sin volcar el cuerpo de la petición.
        return respuesta; // Conserva la respuesta para interpretar su contrato.
      });
      return cliente; // Las consultas reutilizan el cliente ya configurado.
    });
    return clientePendiente; // Devuelve la promesa compartida; un fallo se propaga al llamador.
  }
  return {
    async buscar(id) {
      const cliente = await obtenerCliente(); // Solo esta ruta necesita el paquete Axios.
      const respuesta = await cliente.get('/productos/' + id); // Consulta el mismo recurso que Fetch.
      return interpretar(respuesta.status, respuesta.data); // Mantiene ausencia/error/resultado independientes del cliente.
    }
  };
}

export function enMemoria() { // Repositorio nativo sin persistencia entre procesos.
  const filas = new Map(); // Cada instancia mantiene sus propios datos.
  return {
    async guardar(pedido) {
      validarPedido(pedido); // Rechaza el mismo registro inválido que el adaptador de archivo.
      if (filas.has(pedido.id)) throw new Error('ID repetido'); // Conserva el primer registro ante una colisión.
      const copia = { id: pedido.id, productoId: pedido.productoId, nombre: pedido.nombre, cantidad: pedido.cantidad }; // Captura solo los campos del contrato.
      filas.set(copia.id, copia); // No retiene la referencia mutable del llamador.
    },
    async obtener(id) {
      const fila = filas.get(id); // La ausencia se representa con undefined, igual que en archivo.
      return fila ? { ...fila } : undefined; // Evita modificar el registro al tocar el objeto devuelto.
    }
  };
}
