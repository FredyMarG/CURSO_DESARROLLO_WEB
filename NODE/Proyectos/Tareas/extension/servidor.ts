import { permiso } from './permisos';
import express, { type ErrorRequestHandler } from 'express';
import { memoria, registrar, type Repositorio } from './pedidos';

// Express 5 propaga promesas rechazadas al middleware final.
export function aplicacion(repo: Repositorio, clave?: Buffer) {
  const app = express();
  if (clave) app.use('/pedidos', permiso(clave));
  app.use(express.json({ limit: '2kb' }));
  app.get('/salud', (_req, res) => { res.json({ vivo: true }); });
  app.put('/pedidos/:id', async (req, res) => {
    if (!req.is('application/json')) return res.sendStatus(415);
    const resultado = await registrar(repo, req.params.id, req.body?.cantidad);
    return res.status(resultado.estado).json(resultado.cuerpo);
  });
  app.get('/pedidos/:id', async (req, res) => {
    const pedido = await repo.buscar(req.params.id);
    if (!pedido) return res.sendStatus(404);
    return res.json(pedido);
  });
  const errores: ErrorRequestHandler = (error, _req, res, _next) => {
    const estado = [400, 413, 415].includes(error?.status) ? error.status : 500;
    res.status(estado).json({ error: estado === 500 ? 'Fallo interno' : 'Cuerpo inválido' });
  };
  app.use(errores);
  return app;
}

// npm start conserva la demostración en memoria. Otros motores requieren autorización.
async function iniciar() {
  const motor = process.env.MOTOR ?? 'memoria';
  const clave = process.env.CLAVE_AULA;
  if (motor !== 'memoria' && !clave) throw new Error('Define CLAVE_AULA para este motor');
  const appKey = clave === undefined ? undefined : Buffer.from(clave,'base64');
  if (appKey && appKey.length < 32) throw new Error('Revisa la clave');
  const almacen = motor === 'memoria' ? undefined : await (await import('./almacenes.js')).conectar(motor);
  const servidor = aplicacion(almacen ?? memoria(), appKey).listen(3030, '127.0.0.1');
  const cerrar = () => servidor.close(() => { void almacen?.cerrar(); });
  process.once('SIGTERM', cerrar);
  process.once('SIGINT', cerrar);
}

if (require.main === module) iniciar().catch(() => {
  console.error('Revisa MOTOR, CLAVE_AULA y las variables de conexión.');
  process.exitCode = 1;
});
