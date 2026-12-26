// Propósito: ejecutar el mismo caso de uso con Node nativo, Fetch y memoria o JSON.
// No requiere Axios, Winston, Yargs, Nodemon ni npm install.
import { randomUUID } from 'node:crypto'; // Genera la identidad real de cada pedido.
import { once } from 'node:events'; // Permite esperar la escucha antes de consultar.
import api from '../../Intermedio/api-catalogo/servidor.cjs'; // Reutiliza la API HTTP nativa estudiada antes.
import { prepararPedido, exigirPositivo } from './dominio.js'; // Reutiliza las reglas, no las duplica.
import { conFetch, enMemoria } from './adaptadores.js'; // Ninguno necesita un paquete de terceros.
import { repositorioArchivo } from './repositorio-archivo.js'; // Persistencia opcional por archivo explícito.

function leerEntero(texto, campo) { // Convierte solo los argumentos que representan un entero positivo.
  if (typeof texto !== 'string' || !/^[1-9]\d*$/.test(texto)) throw new RangeError(campo + ' debe ser un entero positivo'); // Rechaza decimales, texto y cero.
  const numero = Number(texto); // process.argv proporciona texto incluso cuando parece un número.
  exigirPositivo(numero, campo); // Comprueba precisión y rango con la misma regla del dominio.
  return numero;
}

let servidor; // Solo se asigna después de validar los argumentos.
try {
  const [idTexto, cantidadTexto, archivo, ...extras] = process.argv.slice(2); // Lee argumentos posicionales desde Git Bash.
  if (extras.length) throw new Error('Uso: node cli-nativa.js PRODUCTO CANTIDAD [ARCHIVO_JSON]'); // Evita ignorar parámetros desconocidos.
  const productoId = leerEntero(idTexto, 'Producto'); // Valida antes de arrancar HTTP.
  const cantidad = leerEntero(cantidadTexto, 'Cantidad'); // Valida antes de consultar o guardar.
  const repositorio = archivo === undefined ? enMemoria() : repositorioArchivo(archivo); // Selecciona almacenamiento sin alterar el caso de uso.
  servidor = api.crearServidor(); // Instancia nativa del proyecto de catálogo.
  servidor.listen(0, '127.0.0.1'); // El sistema asigna un puerto libre y limita la escucha al equipo local.
  await once(servidor, 'listening'); // Espera la apertura real del puerto.
  const base = 'http://127.0.0.1:' + servidor.address().port; // Construye la URL de la práctica.
  const registrar = prepararPedido({ catalogo: conFetch(base), repositorio, generarId: randomUUID }); // Inyecta dependencias.
  const pedido = await registrar(productoId, cantidad); // Espera la confirmación del repositorio.
  console.log(JSON.stringify(pedido)); // stdout contiene solo el resultado válido.
} catch (error) { // Los errores no se convierten en pedidos exitosos.
  console.error('Error:', error.message); // stderr comunica el fallo.
  process.exitCode = 1; // Permite liberar el servidor antes de salir.
} finally {
  if (servidor?.listening) await new Promise((resolve, reject) => servidor.close(error => error ? reject(error) : resolve())); // Libera el puerto al finalizar.
}
