import express, { type ErrorRequestHandler } from 'express';
import { memoria, registrar, type Repositorio } from './pedidos';

// Express 5 propaga promesas rechazadas al middleware final.
export function aplicacion(repo: Repositorio) {
  const app = express();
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

// Servidor didáctico local, sin cuentas ni persistencia tras reiniciar.
if (require.main === module) {
  const servidor = aplicacion(memoria()).listen(3030, '127.0.0.1');
  process.once('SIGTERM', () => servidor.close());
  process.once('SIGINT', () => servidor.close());
}
