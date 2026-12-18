import { randomUUID } from 'node:crypto'; // La aplicación real aporta el generador.
import { once } from 'node:events';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';
import winston from 'winston';
import api from '../../Intermedio/api-catalogo/servidor.cjs'; // Reutiliza el proyecto anterior.
import { prepararPedido } from './dominio.js';
import { conAxios, conFetch, enMemoria } from './adaptadores.js';
// Se elige la persistencia al arrancar; el dominio no conoce el disco.
import { repositorioArchivo } from './repositorio-archivo.js';

const opciones = yargs(hideBin(process.argv)).strict()
  .option('producto', { type: 'number', default: 1, describe: 'ID del catálogo' })
  .option('cantidad', { type: 'number', default: 2, describe: 'Unidades solicitadas' })
  .option('cliente', { choices: ['fetch', 'axios'], default: 'fetch' })
  .option('archivo', { type: 'string', requiresArg: true, describe: 'Ruta explícita de un archivo JSON de práctica; por defecto usa memoria' }).parseSync();
const log = winston.createLogger({
  level: process.env.NIVEL_LOG || 'info', format: winston.format.json(),
  transports: [new winston.transports.Console({ stderrLevels: ['info', 'error'] })]
});
const servidor = api.crearServidor(); // El puerto efímero evita chocar con otra práctica.
try {
  servidor.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  const base = 'http://127.0.0.1:' + servidor.address().port;
  const catalogo = opciones.cliente === 'fetch' ? conFetch(base) : conAxios(base, estado => log.info('consulta', { estado }));
  // Sin --archivo se conserva el comportamiento original; con él usamos el adaptador JSON.
  const repositorio = opciones.archivo === undefined ? enMemoria() : repositorioArchivo(opciones.archivo);
  const registrar = prepararPedido({ catalogo, repositorio, generarId: randomUUID });
  const pedido = await registrar(opciones.producto, opciones.cantidad);
  log.info('pedido registrado', { id: pedido.id });
  console.log(JSON.stringify(pedido)); // stdout queda disponible para otro programa.
} catch (error) {
  log.error(error.message);
  process.exitCode = 1; // Permite cerrar el servidor antes de terminar.
} finally {
  servidor.close();
}
