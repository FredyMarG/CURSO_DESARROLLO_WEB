import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';

// Laboratorio de un comercio. La clave nunca procede de la petición.
export function permiso(clave: Buffer): RequestHandler {
  if (clave.length < 32) throw new Error('Usa al menos 32 bytes aleatorios');
  return (req, res, next) => {
    const token = req.get('authorization')?.match(/^Bearer (\S+)$/)?.[1];
    if (!token) return res.sendStatus(401);
    try {
      const datos = jwt.verify(token, clave, {
        algorithms:['HS256'], issuer:'aula', audience:'pedidos', maxAge:'10m'
      });
      if (typeof datos === 'string' || !datos.sub || !datos.exp) return res.sendStatus(401);
      if (datos.sub !== 'titular') return res.sendStatus(403);
    } catch { return res.sendStatus(401); }
    next();
  };
}
