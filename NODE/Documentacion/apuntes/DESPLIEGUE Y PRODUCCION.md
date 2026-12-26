# GUÍA DE ESTUDIO — Módulo 17: Despliegue, Variables de Entorno y Producción

> **Nivel:** Avanzado | **Modalidad:** Teoría + laboratorio nativo + checklist operativo | **Requisitos:** Módulos 11, 14 y 15. El módulo 16 precede a las ampliaciones con autenticación.

## Objetivos y prerrequisitos

Antes de comenzar, ejecuta una API HTTP nativa, interpreta estados y cabeceras, lee variables de entorno, usa señales y distingue una prueba de una observación manual (módulos 11, 14 y 15). La autenticación del módulo 16 se aplica a servicios privados; no necesitas frameworks, TypeScript, Docker ni motores de bases de datos para el laboratorio de este módulo.

Al terminar podrás configurar y validar un puerto, comprobar la respuesta de salud, distinguir vida del proceso de disponibilidad, demostrar un cierre limpio con una señal y justificar una decisión de reversión sin sobreescribir datos posteriores.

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

**Analogía:** un restaurante puede tener las luces encendidas (proceso vivo) pero la cocina cerrada a nuevos pedidos (servicio no disponible). Antes de cerrar, termina las comidas ya iniciadas; después apaga equipos. En un servidor, la vida del proceso, la aceptación de trabajo y el cierre de sus recursos son decisiones diferentes.

```mermaid
flowchart TD
    A[Versión candidata probada] --> B[Arranque y configuración válida]
    B --> C{Responde salud y está disponible}
    C -->|Sí| D[Recibir trabajo]
    C -->|No| E[Investigar y decidir reversión]
    D --> F[Anunciar indisponibilidad]
    F --> G[Drenar trabajo pendiente y cerrar recursos]
    G --> H[Terminar proceso]
```

La flecha de disponibilidad representa una decisión operativa, no una función automática de `server.close()`. En el laboratorio de salud y disponibilidad se puede observar 200 en salud incluso durante la fase de drenaje; la retirada del tráfico corresponde al orquestador o a la política explícita del servicio.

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

- [ ] Las pruebas nativas (`node --test`) o el script `npm test` si el proyecto lo define se completan sin fallos antes de publicar.
- [ ] `.env` está en `.gitignore` y existe un `.env.example` sin valores reales.
- [ ] Si el proyecto usa package.json, declara su punto de arranque (`"start": "node src/index.js"` es un ejemplo) y una versión de Node compatible (`"engines"`); un archivo .mjs autónomo puede arrancar directamente con Node.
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


## Errores frecuentes y diagnóstico inicial

| Síntoma | Causa o límite | Cómo comprobarlo |
| --- | --- | --- |
| `PORT=abc` impide arrancar | El puerto debe analizarse y validarse antes de escuchar | Ejecuta el ejemplo del apartado 2 y comprueba que no imprime un puerto de escucha. |
| `EADDRINUSE` | Otro proceso ya ocupa el puerto | En una copia del laboratorio elige `PORT=0` y usa el puerto que realmente se asignó. No detengas procesos ajenos. |
| Salud 200 con almacén inaccesible | Salud comprueba el proceso, no todos sus recursos | Compara `/health` y `/ready` en el laboratorio nativo. |
| Terminar el proceso corta una operación | No se esperó el cierre de recursos activos | Distingue anunciar indisponibilidad, dejar de aceptar trabajo y esperar operaciones; confirma el código de salida. |
| Un secreto aparece en la imagen o en Git | Se empacaron archivos de entorno o se registró su valor | Excluye los archivos, revisa el contenido entregado y rota cualquier secreto realmente expuesto. No compartas credenciales en la evidencia. |

## Laboratorio y evaluación por niveles

Realiza las pruebas en una carpeta de práctica sin datos reales y con Node instalado. Trabaja en una terminal Git Bash, usando otra para las peticiones.

1. **Guiado:** guarda el servidor del apartado 2 como `servidor.mjs`. Ejecuta primero `PORT=abc node servidor.mjs` y comprueba que rechaza la configuración. Después ejecuta `PORT=0 node servidor.mjs`, anota el puerto impreso y consulta `/health` sustituyendo el puerto del ejemplo por el real. Detén con Ctrl+C y comprueba el mensaje de cierre y el retorno a la terminal.
2. **Semiguiado:** ejecuta desde la raíz `node --test NODE/Laboratorios/Avanzado/03-salud-y-disponibilidad/solucion.test.cjs`. Predice los códigos de `/health` y `/ready` antes y después del drenaje, identifica los casos 404 y 405 y compara tus predicciones con las pruebas.
3. **Autónomo:** diseña una entrega de una versión ficticia que falla en disponibilidad tras arrancar. Especifica qué evidencia permite dejar de recibir trabajo, verificar lectura de datos y decidir si volver a una versión anterior es seguro.

**Pistas escalonadas (reto autónomo):**

1. Concepto: que un proceso siga vivo no significa que pueda asumir trabajo nuevo.
2. Herramienta: usa los estados HTTP, el resultado del test y la referencia de Git de la candidata.
3. Procedimiento: registra primero la versión y las comprobaciones; suspende entradas si la capacidad requerida falla; verifica compatibilidad del esquema antes de revertir.
4. Solucionario razonado: separado a continuación; realiza tu predicción antes de consultarlo.

### Solucionario del laboratorio

- **Guiado:** el puerto inválido produce un error sin escuchar; el puerto 0 solicita asignación al sistema. Consulta el puerto impreso y espera 200 con `ok: true` y un tiempo de actividad no negativo. La interrupción pide un cierre limpio, no una prueba de un despliegue público.
- **Semiguiado:** salud conserva 200; disponibilidad cambia de 200 a 503. Los códigos 404 y 405 representan ruta inexistente y método no permitido según el contrato del laboratorio. Ese 503 anuncia indisponibilidad, no bloquea por sí solo toda ruta de negocio.
- **Autónomo:** registra SHA, predicción, estado de salud, disponibilidad y lectura de prueba. Suspende nuevos trabajos según la política del servicio. Solo recupera la versión anterior si puede trabajar con los datos y el esquema actuales; no sobrescribas escrituras posteriores. Si no existe reversión compatible, conserva la evidencia y plantea una migración segura.

**Evaluación:** acredita 1) rechazo de configuración y arranque válido, 2) resultados del laboratorio con explicación de estados, 3) diferencia entre indisponibilidad y cierre y 4) decisión de reversión justificada sin pérdida de datos. No se exige publicar en Internet ni utilizar servicios externos. El registro de pruebas es evidencia técnica; el dominio se valida explicando y reconstruyendo el ejemplo.

## Hoja de referencia y resumen técnico

| Comando o concepto | Propósito |
| --- | --- |
| `PORT=0 node servidor.mjs` | Selección de puerto efímero para practicar. |
| `curl -i http://127.0.0.1:3000/health` | Consulta HTTP; sustituye 3000 por el puerto impreso si cambia. |
| `node --test` | Ejecuta las pruebas nativas del proyecto. |
| `process.env` | Lee configuración sin incrustar secretos. |
| `server.close(callback)` | Deja de aceptar nuevas conexiones y notifica el cierre. |
| `process.exitCode` | Establece resultado sin forzar salida inmediata. |
| `git rev-parse HEAD` | Identifica la versión que se prueba. |

**Resumen:** configura, prueba y documenta el proceso antes de recibir trabajo; distingue salud de disponibilidad, cierra recursos por orden y decide la reversión con evidencia de compatibilidad. Docker, plataformas externas y almacenes conectados amplían el escenario, pero no reemplazan los fundamentos nativos.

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
