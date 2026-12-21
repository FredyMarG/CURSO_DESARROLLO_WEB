import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { createConnection, Schema } from 'mongoose';
import type { Pedido, Repositorio } from './pedidos';

export type Almacen = Repositorio & { cerrar(): Promise<void> };

export async function conectar(motor: string): Promise<Almacen> {
  if (motor === 'postgres') {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('Falta DATABASE_URL');
    const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
    await db.$connect();
    return {
      async insertar(pedido) {
        // INSERT con exclusión atómica evita consultar y luego escribir por separado.
        const resultado = await db.pedido.createMany({ data: [pedido], skipDuplicates: true });
        return resultado.count === 1;
      },
      async buscar(id) { return (await db.pedido.findUnique({where:{id}})) ?? undefined; },
      cerrar: () => db.$disconnect()
    };
  }
  if (motor !== 'mongo' || !process.env.MONGO_URL) throw new Error('Revisa MOTOR y MONGO_URL');
  const db = await createConnection(process.env.MONGO_URL, {serverSelectionTimeoutMS: 5000}).asPromise();
  const modelo = db.model('Pedido', new Schema({
    _id: {type:String,required:true},
    cantidad:{type:Number,required:true,min:1,max:50,validate:Number.isInteger},
    total:{type:Number,required:true,min:3500,validate:Number.isInteger}
  }, {versionKey:false, collection:'pedidos'}));
  return {
    async insertar({id,cantidad,total}) {
      try {
        await modelo.create({_id:id,cantidad,total});
        return true;
      } catch (error) {
        // Solo la colisión de la clave primaria equivale a una repetición.
        const fallo = error as {code?: number; keyPattern?: {_id?:number}};
        if (fallo.code === 11000 && fallo.keyPattern?._id === 1) return false;
        throw error;
      }
    },
    async buscar(id): Promise<Pedido | undefined> {
      const dato = await modelo.findById(id).lean();
      return dato ? {id, cantidad:dato.cantidad,total:dato.total} : undefined;
    },
    async cerrar() { await db.close(); }
  };
}
