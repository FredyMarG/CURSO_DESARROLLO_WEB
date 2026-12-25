# GUÍA DE ESTUDIO — Módulo 17: Despliegue, Variables de Entorno y Producción

> **Nivel:** Avanzado | **Modalidad:** Teoría + laboratorio nativo + checklist operativo | **Requisitos:** Módulos 11, 14 y 15. El módulo 16 precede a las ampliaciones con autenticación.

## 1. Desarrollo vs Producción

El código que funciona en tu portátil (`localhost:3000`) necesita ajustes clave antes de recibir usuarios reales en internet:
- **Puertos dinámicos:** La plataforma en la nube asigna el puerto mediante `process.env.PORT`.
- **Host de escucha:** Para practicar en tu equipo usa `127.0.0.1`. En un contenedor o entorno autorizado, configura `0.0.0.0` si la plataforma necesita recibir tráfico por interfaces externas. Escuchar en todas las interfaces no publica por sí solo el servicio de forma segura: el firewall, el proxy y la red deciden quién puede llegar.
- **Secretos fuera del código:** Usa variables de entorno (`--env-file=.env` en local; panel de secretos en la nube). Nunca subas `.env` a Git (`.gitignore`).

```js
const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? '127.0.0.1';
const NODE_ENV = process.env.NODE_ENV ?? 'development';
```

## 2. Healthcheck (`/health`) y Graceful Shutdown

Los balanceadores de carga y plataformas pueden configurarse para verificar la salud del proceso. Un orquestador puede enviar `SIGTERM` al reiniciar o actualizar el servicio. No todos comprueban el mismo endpoint de forma predeterminada. Guarda el siguiente programa autosuficiente como `servidor.mjs` dentro de una carpeta de práctica. No necesita paquetes externos.

```js
import http from 'node:http'; // Usa HTTP nativo, sin instalar un framework.

const textoPuerto = process.env.PORT ?? '3000'; // Conserva la entrada de entorno para validarla.
const PORT = Number(textoPuerto); // Node recibe un número, no el texto original.
const HOST = process.env.HOST ?? '127.0.0.1'; // Limita por defecto el laboratorio al equipo local.
if (!/^[0-9]+$/.test(textoPuerto) || !Number.isInteger(PORT) || PORT > 65535) {
  throw new RangeError('PORT debe ser un entero entre 0 y 65535'); // Rechaza errores antes de abrir un puerto.
}

const server = http.createServer((req, res) => {
  if (req.url === '/health') { // La ruta comprueba que este proceso responde.
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ ok: true, uptime: process.uptime() })); // No consulta una base de datos.
  }
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('API activa'); // Termina la respuesta del ejemplo.
});

server.listen(PORT, HOST, () => {
  console.log(`Escuchando en ${HOST}:${server.address().port}`); // Muestra también el puerto asignado si PORT=0.
});

let cerrando = false; // Evita iniciar un segundo cierre ante otra señal.
function apagar(signal) {
  if (cerrando) return; // El primer cierre continúa siendo responsable del resultado.
  cerrando = true;
  console.log(`Recibida señal ${signal}, cerrando servidor...`);
  server.close((error) => { // Deja de aceptar conexiones y espera el cierre de las peticiones en curso.
    if (error) {
      console.error(error.message);
      process.exitCode = 1; // Comunica el fallo sin cortar de inmediato la salida.
      return;
    }
    console.log('Servidor HTTP cerrado limpiamente.');
    process.exitCode = 0; // Permite que Node termine cuando no queden recursos activos.
  });
}

process.on('SIGTERM', () => apagar('SIGTERM')); // Ensaya la señal de terminación.
process.on('SIGINT', () => apagar('SIGINT')); // Permite Ctrl+C en la terminal.
```

**Ejecución nativa:** en Git Bash ejecuta `node servidor.mjs`. En otra terminal consulta `curl -i http://127.0.0.1:3000/health`: espera 200 y `ok: true`. Detén con Ctrl+C y verifica el mensaje de cierre. Prueba `PORT=abc node servidor.mjs`: debe terminar con error sin abrir un puerto. `PORT=0` permite que el sistema elija un puerto para pruebas; usa el puerto asignado que imprime el programa, no 0 como dirección del cliente. En un despliegue utiliza el puerto que indique la plataforma.

El ejemplo solo cierra HTTP; no tiene una base de datos ni una cola. Si tu aplicación posee esos recursos, deja de recibir trabajo nuevo, espera el trabajo pendiente con un plazo definido y cierra cada recurso antes de finalizar. Un proceso vivo puede seguir indisponible para recibir trabajo. La señal de `/health` no demuestra disponibilidad ni confirma que el cierre vaya a completarse dentro de un plazo.

## 3. Contenedores con Docker (ampliación complementaria)

Docker puede empaquetar dependencias y fijar un entorno base, mejorando la reproducibilidad. No garantiza un comportamiento idéntico entre máquinas: la arquitectura, los recursos, la red, las configuraciones y los servicios externos pueden variar. Este ejemplo supone Docker instalado, una aplicación en `src/index.js` y un `package-lock.json` compatible. No necesitas Docker para realizar el laboratorio nativo.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV NODE_ENV=production
ENV HOST=0.0.0.0
EXPOSE 3000
CMD ["node", "src/index.js"]
```

Antes de construir la imagen, excluye en `.dockerignore` al menos `.env`, otros archivos de secretos, `node_modules` y `.git`. `.gitignore` no controla qué copia Docker. Usa un puerto de publicación autorizado y no incluyas credenciales reales en la imagen.

## 4. Logging, Seguridad HTTP y Monitoreo

- **Logs estructurados (JSON):** En producción evita `console.log('error')` sueltos; registra `{ nivel, mensaje, ruta, duracionMs, timestamp }`.
- **Cabeceras de seguridad:** Si el framework añade `X-Powered-By`, puedes desactivarla; `node:http` no la añade automáticamente. Limita CORS a los orígenes autorizados según tu API y usa HTTPS en producción. El proxy inverso puede gestionar TLS; el laboratorio local usa HTTP.
- **No exponer stack traces:** En `NODE_ENV === 'production'`, devuelve `{ error: 'Error interno' }` al cliente y guarda el detalle del `err.stack` solo en los logs del servidor.

## 5. Checklist Pre-Despliegue

- [ ] `npm test` pasa al 100% antes de subir cambios.
- [ ] `.env` está en `.gitignore` y existe un `.env.example` sin valores reales.
- [ ] `package.json` define `"scripts": { "start": "node src/index.js" }` y `"engines": { "node": ">=20" }`.
- [ ] Existe ruta `GET /health` y manejo de `SIGTERM` / `SIGINT`.
- [ ] Si el proyecto usa dependencias de npm, revisa `npm audit`, sus hallazgos y las correcciones compatibles. El laboratorio nativo no requiere dependencias externas.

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

Desde la raíz del repositorio en Git Bash, ejecuta el laboratorio nativo de salud y disponibilidad:

```bash
node --test NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad/solucion.test.cjs
```

Antes de probar, predice los estados de `/health` y `/ready` antes y después de `prepararCierre()`. Consulta `solucion.cjs` y las cuatro ayudas de ese laboratorio. No requiere iniciar la extensión, instalar npm ni preparar bases externas.

Como transferencia complementaria, si completaste la extensión de Pedidos, arráncala en memoria, guarda un pedido y comprueba `/salud`. Detén con Ctrl+C, arranca otra vez y consulta el pedido anterior.

### Solución razonada

En el laboratorio nativo, `/health` devuelve 200 antes y después de `prepararCierre()`; `/ready` cambia de 200 a 503. Eso anuncia indisponibilidad, pero no rechaza automáticamente una ruta de negocio ni cierra el servidor. Las pruebas verifican también 404 y 405. En la extensión complementaria, la salud vuelve a responder y la consulta devuelve 404 porque se creó otro Map. Para admitir tráfico que requiera persistencia comprueba el almacén en una ruta de disponibilidad separada.

### Reto autónomo

Escribe un plan de reversión con versión anterior, comprobación de lectura y criterio para detener el despliegue.

## Laboratorio complementario de entrega y reversión de la API de pedidos

Después del ensayo nativo, si eliges practicar Express, TypeScript y Jest con las bases ya explicadas en Testing y Autenticación, trabaja en NODE/Proyectos/Tareas/extension con Node 24. El ensayo se ejecuta en tu PC. No requiere publicar una cuenta ni enviar datos externos.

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
