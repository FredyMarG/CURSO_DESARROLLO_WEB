import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
import { WebSocket } from 'ws';
import jwt from 'jsonwebtoken';
import { aplicacion } from './servidor';
import { memoria } from './pedidos';
import { laboratorio } from './avisos';

const clave = randomBytes(32);
function cabecera(subject:string, expiresIn=120) {
  const token = jwt.sign({},clave,{subject,expiresIn,issuer:'aula',audience:'pedidos'});
  return {Authorization:'Bearer '+token};
}

test('una sesión vencida y un usuario sin permiso tienen respuestas distintas', async ()=>{
  const s = aplicacion(memoria(),clave).listen(0,'127.0.0.1');
  try {
    await once(s,'listening');
    const dir = s.address();
    if (!dir || typeof dir==='string') throw new Error('TCP');
    const url = 'http://127.0.0.1:'+dir.port+'/pedidos/demo';
    expect((await fetch(url)).status).toBe(401);
    expect((await fetch(url,{headers:cabecera('titular',-1)})).status).toBe(401);
    expect((await fetch(url,{headers:cabecera('otro')})).status).toBe(403);
    expect((await fetch(url,{method:'PUT',headers:{...cabecera('titular'),'Content-Type':'application/json'},body:'{"cantidad":3}'})).status).toBe(201);
    expect((await fetch(url,{headers:cabecera('titular')})).status).toBe(200);
  } finally { s.close(); await once(s,'close'); }
});

test('recibo, webhook repetido, cola, mensaje local, WebSocket y reintentos', async ()=>{
  const lab = laboratorio(clave);
  const s = lab.servidor.listen(0,'127.0.0.1');
  let socket: WebSocket | undefined;
  try {
    await once(s,'listening');
    const dir = s.address();
    if (!dir || typeof dir==='string') throw new Error('TCP');
    const base='127.0.0.1:'+dir.port;
    socket = new WebSocket('ws://'+base+'/estado');
    await once(socket,'open');
    const subir = (texto:string)=>{
      const body = new FormData();
      body.append('archivo',new Blob([texto],{type:'text/plain'}),'recibo.txt');
      return fetch('http://'+base+'/comprobante',{body,method:'POST',headers:cabecera('titular')});
    };
    expect((await subir('REC-123')).status).toBe(200);
    expect((await subir('otro')).status).toBe(400);
    expect((await subir('x'.repeat(2049))).status).toBe(413);
    const aviso = (id:string)=>fetch('http://'+base+'/webhook',{method:'POST',
      headers:{...cabecera('titular'),'Content-Type':'application/json'},body:JSON.stringify({id})});
    expect((await aviso('a')).status).toBe(202);
    expect((await aviso('a')).status).toBe(200);
    const mensaje = once(socket,'message');
    await lab.procesar();
    expect(JSON.parse(String((await mensaje)[0]))).toEqual({pendientes:0});
    await aviso('b');
    for (let i=0;i<3;i++) await lab.procesar(async()=>{ throw new Error('fallo simulado'); });
    expect(lab.fallidos.has('b')).toBe(true);
    expect(lab.pendientes.size).toBe(0);
  } finally {
    socket?.terminate();
    lab.canal.close();
    s.close();
    await once(s,'close');
  }
});
