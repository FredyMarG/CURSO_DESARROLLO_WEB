// Prueba independiente. Solo añade un registro por ejecución en la base de aprendizaje.
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { conectar } from './almacenes';
import { registrar } from './pedidos';

async function comprobar(motor: string) {
  const id = randomUUID();
  const conexion = await conectar(motor);
  try {
    const respuestas = await Promise.all([registrar(conexion,id,3),registrar(conexion,id,3)]);
    assert.deepEqual(respuestas.map(r=>r.tipo).sort(), ['creado','repetido']);
    assert.equal((await registrar(conexion,id,4)).tipo,'conflicto');
  } finally { await conexion.cerrar(); }
  const otra = await conectar(motor);
  try {
    assert.deepEqual(await otra.buscar(id),{id,cantidad:3,total:10500});
    console.log(motor, id, 'creación, repetición, conflicto y reconexión correctos');
  } finally { await otra.cerrar(); }
}

comprobar(process.argv[2]).catch(() => {
  console.error('Revisa el motor, sus variables, la tabla y la conexión.');
  process.exitCode = 1;
});
