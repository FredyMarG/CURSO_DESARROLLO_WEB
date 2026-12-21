import express, { type ErrorRequestHandler } from 'express';
import multer from 'multer';
import cron from 'node-cron';
import nodemailer from 'nodemailer';
import { WebSocketServer, WebSocket } from 'ws';
import { createServer } from 'node:http';
import { permiso } from './permisos';

// Entorno efímero para estudiar colas. Ningún mensaje sale por SMTP.
export function laboratorio(clave: Buffer) {
  const app = express();
  const servidor = createServer(app);
  const canal = new WebSocketServer({noServer:true});
  const pendientes = new Map<string,number>();
  const recibidos = new Set<string>();
  const fallidos = new Set<string>();
  const correo = nodemailer.createTransport({jsonTransport:true});
  const adjuntar = multer({storage:multer.memoryStorage(),limits:{fileSize:2048,files:1,fields:0}});
  app.use(permiso(clave));
  app.post('/comprobante', adjuntar.single('archivo'), (req,res) => {
    // Solo se extrae un número de recibo. El archivo se descarta.
    const archivo = req.file;
    const valor = archivo?.buffer.toString('utf8').trim();
    if (archivo?.mimetype !== 'text/plain' || !valor || !/^REC-[0-9]{1,8}$/.test(valor)) {
      return res.sendStatus(400);
    }
    return res.json({recibo:valor});
  });
  app.post('/webhook',express.json({limit:'1kb'}),(req,res) => {
    const id = req.body?.id;
    if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(id)) return res.sendStatus(400);
    if (recibidos.has(id)) return res.sendStatus(200);
    if (recibidos.size >= 100) return res.sendStatus(503);
    recibidos.add(id);
    pendientes.set(id,0);
    return res.sendStatus(202);
  });
  const errores: ErrorRequestHandler = (error,_req,res,_next) => {
    res.sendStatus(error.code === 'LIMIT_FILE_SIZE' || error.status === 413 ? 413 : 400);
  };
  app.use(errores);
  // Solo se permite la conexión local del cliente de consola. Se envía un contador público.
  servidor.on('upgrade',(req,socket,head) => {
    if (req.url !== '/estado' || req.headers.origin) return socket.destroy();
    canal.handleUpgrade(req,socket,head,ws=>canal.emit('connection',ws,req));
  });
  const preparar = (id:string) => correo.sendMail({
    from:'aula@example.invalid',to:'prueba@example.invalid',subject:'Pedido',text:id
  });
  let ocupado = false;
  async function procesar(enviar: (id:string)=>Promise<unknown> = preparar) {
    if (ocupado || !pendientes.size) return;
    ocupado = true;
    const [id,intentos] = pendientes.entries().next().value!;
    try {
      await enviar(id);
      pendientes.delete(id);
    } catch {
      if (intentos < 2) pendientes.set(id,intentos+1);
      else { pendientes.delete(id); fallidos.add(id); }
    } finally { ocupado = false; }
    for (const cliente of canal.clients) {
      if (cliente.readyState === WebSocket.OPEN) cliente.send(JSON.stringify({pendientes:pendientes.size}));
    }
  }
  // El reloj se inyecta fuera de las pruebas para no depender de esperas.
  const programar = () => cron.schedule('*/5 * * * * *',()=>procesar(),{noOverlap:true});
  return {servidor,canal,procesar,programar,fallidos,pendientes};
}
