# GUÍA DE ESTUDIO — Módulo 17: Despliegue, Variables de Entorno y Producción

> **Nivel:** Backend Producción | **Modalidad:** Teoría + Checklist Operativo | **Requisitos:** Módulos 11, 14, 15 y 16

## 1. Desarrollo vs Producción

El código que funciona en tu portátil (`localhost:3000`) necesita ajustes clave antes de recibir usuarios reales en internet:
- **Puertos dinámicos:** La plataforma en la nube asigna el puerto mediante `process.env.PORT`.
- **Host de escucha:** En contenedores/nube escucha en `0.0.0.0` (no solo `127.0.0.1`), para aceptar tráfico externo.
- **Secretos fuera del código:** Usa variables de entorno (`--env-file=.env` en local; panel de secretos en la nube). Nunca subas `.env` a Git (`.gitignore`).

```js
const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? '0.0.0.0';
const NODE_ENV = process.env.NODE_ENV ?? 'development';
```

## 2. Healthcheck (`/health`) y Graceful Shutdown

Los balanceadores de carga y plataformas (Render, Railway, Fly.io, Kubernetes) verifican si tu app está viva consultando un endpoint `/health` y envían `SIGTERM` cuando van a reiniciar o actualizar el servidor:

```js
import http from 'node:http';

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, uptime: process.uptime() }));
  }
  res.writeHead(200);
  res.end('API activa');
});

server.listen(PORT, HOST, () => console.log(`Escuchando en ${HOST}:${PORT}`));

// Apagado elegante: deja terminar peticiones en curso y cierra la BD
function apagar(signal) {
  console.log(`Recibida señal ${signal}, cerrando servidor...`);
  server.close(() => {
    console.log('Servidor HTTP cerrado limpiamente.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => apagar('SIGTERM'));
process.on('SIGINT', () => apagar('SIGINT'));
```

## 3. Contenedores con Docker (Dockerfile Mínimo)

Empaquetar tu app en Docker garantiza que corra exactamente igual en tu PC y en el servidor:

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "src/index.js"]
```

## 4. Logging, Seguridad HTTP y Monitoreo

- **Logs estructurados (JSON):** En producción evita `console.log('error')` sueltos; registra `{ nivel, mensaje, ruta, duracionMs, timestamp }`.
- **Cabeceras de seguridad:** Desactiva `X-Powered-By`, configura `CORS` solo para tus dominios permitidos y usa HTTPS siempre (el proxy inverso como Nginx/Cloudflare suele gestionar el certificado TLS).
- **No exponer stack traces:** En `NODE_ENV === 'production'`, devuelve `{ error: 'Error interno' }` al cliente y guarda el detalle del `err.stack` solo en los logs del servidor.

## 5. Checklist Pre-Despliegue

- [ ] `npm test` pasa al 100% antes de subir cambios.
- [ ] `.env` está en `.gitignore` y existe un `.env.example` sin valores reales.
- [ ] `package.json` define `"scripts": { "start": "node src/index.js" }` y `"engines": { "node": ">=20" }`.
- [ ] Existe ruta `GET /health` y manejo de `SIGTERM` / `SIGINT`.
- [ ] `npm audit` revisado sin vulnerabilidades críticas pendientes.

## Práctica de transferencia · Distinguir proceso vivo y servicio disponible

**Requisitos previos.** HTTP, pruebas y cierre del servidor.

¿Debe recibir tráfico nuevo durante el drenaje? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
const estado = listo => ({ salud: 200, disponibilidad: listo ? 200 : 503 });
console.log(estado(true).disponibilidad, estado(false).salud, estado(false).disponibilidad);
```

**Resultado esperado**

```text
200 200 503
```

**Diagnóstico y variación.** Este modelo no abre un servidor. Contrástalo con el laboratorio de salud y disponibilidad. Comprueba que el proceso sigue respondiendo mientras deja de aceptar trabajo nuevo.

## Avanzado · Disponibilidad y recuperación

Un proceso puede responder aunque su repositorio esté caído. Distingue vida del proceso, disponibilidad para recibir trabajo y conservación de datos.

### Ejercicio guiado

Arranca la extensión local, guarda un pedido y comprueba /salud. Detén con Ctrl+C, arranca otra vez y consulta el pedido anterior.

### Solución razonada

La salud vuelve a responder y la consulta devuelve 404 porque se creó otro Map. Para admitir tráfico que requiera persistencia comprueba el almacén en una ruta de disponibilidad separada.

### Reto autónomo

Escribe un plan de reversión con versión anterior, comprobación de lectura y criterio para detener el despliegue.

## Laboratorio de entrega y reversión de la API de pedidos

Trabaja en NODE/Proyectos/Tareas/extension con Node 24. El ensayo se ejecuta en tu PC. No requiere publicar una cuenta ni enviar datos externos.

### Preparar una versión candidata

1. En Git Bash registra git rev-parse HEAD y la versión de Node. Conserva la versión anterior en una carpeta separada. No sobrescribas la instancia que ya funciona.
2. En la copia candidata ejecuta npm ci y npm test. El proceso genera Prisma Client, compila TypeScript y prueba el JavaScript de dist. Detén la entrega si falla una prueba.
3. Para el ensayo con memoria abre una sesión sin MOTOR ni CLAVE_AULA. Inicia node dist/servidor.js. En otra terminal ejecuta curl -i http://127.0.0.1:3030/salud y después curl -i http://127.0.0.1:3030/disponible.
4. Espera dos respuestas 200. Consulta la prueba de recuperación de pedidos.test.ts. Predice ambas respuestas si falla buscar. Ejecuta npm test en una copia sin servidor activo para comprobar tu predicción.

### Interpretar y recuperar

| Situación | Salud | Disponible | Decisión |
| --- | --- | --- | --- |
| Lectura correcta, aunque no exista la clave de prueba | 200 | 200 | Comprobar el flujo de compra |
| Lectura fallida | 200 | 503 | Suspender entradas y revisar la conexión |
| Proceso detenido | Sin respuesta | Sin respuesta | Revisar arranque y registros |

La ruta disponible hace una lectura de prueba sin devolver datos del pedido. Una lectura correcta no prueba la capacidad de escritura. La comprobación adicional en una base de práctica es crear un pedido, repetirlo y volver a consultarlo tras reconectar. Usa npm run comprobar -- postgres o npm run comprobar -- mongo siguiendo la guía de autenticación.

**Reversión.** Si la candidata falla, detén el proceso con Ctrl+C. Comprueba que el esquema sigue siendo compatible con la versión anterior antes de arrancarla desde su propia carpeta. Repite las dos consultas y verifica un pedido de práctica conocido. No restaures una base de datos sobre escrituras posteriores. Si hay cambios incompatibles, detén el ensayo y plantea una migración compatible.

**Entrega.** Registra versión, motor, estados, pedido consultado y decisión. Explica por qué reiniciar el proceso no repara un almacén caído. El ejemplo escucha en la interfaz local y la cola de avisos se conserva en memoria. No uses este ensayo como prueba de un despliegue externo.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [API Process: señales y códigos de salida](https://nodejs.org/docs/latest-v24.x/api/process.html)
- [Variables de entorno](https://nodejs.org/docs/latest-v24.x/api/environment_variables.html)
- [Evitar bloquear el Event Loop y el Worker Pool](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop)
