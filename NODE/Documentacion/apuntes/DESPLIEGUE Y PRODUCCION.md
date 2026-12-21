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
