// Demostración autocontenida del reloj con dos entregas del mismo evento.
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { WebSocket } from 'ws';
import { laboratorio } from './avisos';

async function ejecutar() {
  const clave = randomBytes(32);
  const lab = laboratorio(clave);
  const servidor = lab.servidor.listen(0,'127.0.0.1');
  let cliente: WebSocket | undefined;
  let reloj: ReturnType<typeof lab.programar> | undefined;
  try {
    await once(servidor,'listening');
    const dir = servidor.address();
    if (!dir || typeof dir === 'string') throw new Error('Se esperaba TCP');
    const base = '127.0.0.1:' + dir.port;
    cliente = new WebSocket('ws://' + base + '/estado');
    await once(cliente,'open');
    const token = jwt.sign({},clave,{subject:'titular',issuer:'aula',audience:'pedidos',expiresIn:60});
    for (let n=1;n<=2;n++) {
      const respuesta = await fetch('http://' + base + '/webhook',{
        method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify({id:'pedido-3'})
      });
      console.log('Entrega',n,respuesta.status);
      if (respuesta.status !== (n===1 ? 202 : 200)) throw new Error('Estado inesperado');
    }
    reloj = lab.programar();
    const [datos] = await once(cliente,'message',{signal:AbortSignal.timeout(12000)});
    console.log('Estado de la cola', String(datos));
    if (JSON.parse(String(datos)).pendientes !== 0) throw new Error('Quedan mensajes');
  } finally {
    await reloj?.destroy();
    cliente?.terminate();
    lab.canal.close();
    servidor.close();
  }
}
ejecutar().catch(()=>{ console.error('No se completó la entrega local'); process.exitCode=1; });
