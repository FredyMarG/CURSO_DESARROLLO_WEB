# GUÍA DE ESTUDIO — Módulo 16: Autenticación, Sesiones y JWT en Node.js

> **Nivel:** Backend Seguridad | **Modalidad:** Teoría + Flujo Auth | **Requisitos:** Módulos 13, 14 y 15

## 1. Autenticación vs Autorización

- **Autenticación (AuthN):** Verificar **quién eres** (ej. comprobar correo y contraseña al iniciar sesión).
- **Autorización (AuthZ):** Verificar **qué puedes hacer** según tu rol o propiedad del recurso (ej. solo `admin` puede borrar cursos; un usuario solo edita sus propias tareas).

## 2. Registro y Verificación Segura de Contraseñas

Nunca guardes contraseñas en texto plano ni con `SHA-256` simple. Usa `crypto.scrypt` con sal aleatoria por usuario y `crypto.timingSafeEqual` al verificar (como vimos en el Módulo 13):

```js
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const derived = await scryptAsync(password, salt, 64);
  return `${salt}:${derived.toString('hex')}`;
}

export async function verifyPassword(password, storedHash) {
  if (typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!/^[a-f0-9]{32}$/i.test(salt) || !/^[a-f0-9]{128}$/i.test(keyHex)) return false;
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derived = await scryptAsync(password, salt, 64);
  return timingSafeEqual(keyBuf, derived);
}
```

## 3. Sesiones con Cookies `HttpOnly` vs JWT (Stateless)

| Enfoque | Cómo funciona | Ventajas | Precauciones |
| :--- | :--- | :--- | :--- |
| **Sesiones + Cookie `HttpOnly`** | El servidor guarda la sesión en BD/Redis y envía un `session_id` en cookie | Fácil de revocar al instante; JS del navegador no puede leerla | Proteger contra CSRF (`SameSite=Lax` o `Strict`) |
| **JWT (JSON Web Token)** | Token firmado (`Header.Payload.Signature`) que viaja en `Authorization: Bearer <token>` | Sin estado en servidor (*stateless*); ideal para APIs móviles/microservicios | Expiración corta (`exp`); nunca guardar secretos en el Payload |

## 4. Anatomía de un JWT y Verificación

El siguiente ejemplo de JWT firmado con HMAC (JWS compacto) tiene 3 partes separadas por puntos (`header.payload.signature`) codificadas en Base64URL:
- **Header:** algoritmo (`HS256`) y tipo (`JWT`).
- **Payload:** *claims* como `sub` (ID usuario), `rol`, `iat` (emitido) y `exp` (expiración). **El payload NO está cifrado, solo codificado** — cualquiera puede leerlo.
- **Signature:** firma HMAC con `process.env.JWT_SECRET` para garantizar que nadie alteró el token.

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function base64url(input) {
  return Buffer.from(input).toString('base64url');
}

export function firmarJWT(payload, secret, ttlSeg = 3600) {
  const header = base64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = base64url(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + ttlSeg }));
  const firma = createHmac('sha256', secret).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${firma}`;
}
```

**Límite del ejemplo:** firmar no equivale a verificar. En producción utiliza una biblioteca mantenida que valide la firma, algoritmos permitidos, expiración, emisor y audiencia según el contrato de la aplicación. Un token válido no sustituye la autorización sobre cada recurso. No despliegues este ejemplo como sistema de autenticación completo.

## 5. Flujo de Protección de Rutas (Middleware)

```mermaid
sequenceDiagram
    participant C as Cliente
    participant M as Middleware Auth
    participant R as Ruta Protegida
    C->>M: GET /api/perfil (Authorization: Bearer token)
    M->>M: Verificar firma y expiración (exp)
    alt Token inválido o expirado
        M-->>C: 401 Unauthorized
    else Token válido
        M->>R: Adjuntar req.user y continuar
        R-->>C: 200 OK + Datos del usuario
    end
```

## 6. Checklist de Seguridad Auth

- [ ] Contraseñas hasheadas con `scrypt` / `argon2` / `bcrypt` y sal única.
- [ ] Tokens con expiración corta (`15m`–`1h`) y `JWT_SECRET` largo en variable de entorno.
- [ ] Cookies de sesión con `HttpOnly; Secure; SameSite=Lax`.
- [ ] Devolver siempre `401` si falta autenticación y `403` si falta permiso/rol.

## Práctica de transferencia · Separar identidad y autorización

**Requisitos previos.** Funciones, pruebas y autenticación.

¿Puede una persona autenticada modificar cualquier tarea? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
const permite = (usuario, tarea) => Boolean(usuario?.id) && usuario.id === tarea.propietario;
const tarea = { propietario: "ana" };
console.log(permite({ id: "ana" }, tarea), permite({ id: "luis" }, tarea), permite(null, tarea));
```

**Resultado esperado**

```text
true false false
```

**Diagnóstico y variación.** La regla presupone una identidad verificada por el servidor. No acepta como prueba de identidad un ID enviado en el cuerpo. Añade un segundo recurso y comprueba que una misma persona obtiene decisiones distintas.

## Avanzado · Identidad frente a permisos

Autenticar identifica al actor. Autorizar decide si ese actor puede consultar ese pedido. El servidor obtiene la identidad de una sesión o credencial verificada.

### Ejercicio guiado

Diseña una tabla para una ruta privada con tres situaciones: sesión ausente, sesión de otro propietario y sesión del titular. Usa identidades ficticias. La demostración utiliza identidades temporales de prueba.

### Solución razonada

En este contrato se esperan 401, 403 y 200. En los dos primeros casos el cuerpo no incluye el pedido. El identificador de la URL por sí solo no acredita propiedad.

### Reto autónomo

Añade una sesión vencida y especifica qué dato debe comprobarse antes de consultar el pedido.


## Integración avanzada complementaria — Del pedido al aviso

Primero completa las prácticas de identidad y permisos de este módulo con JavaScript y las pruebas nativas del módulo 15. La extensión integra herramientas adicionales, no requisitos para completar Node.js nativo. Si eliges esta práctica, revisa primero las distinciones de Node.js, Express, TypeScript y Jest de la guía de Testing. Para cada motor, estudia y contrasta su modelo y las operaciones de la sección de persistencia de esa guía antes de utilizar Prisma o Mongoose. No es necesario ejecutar ambos motores para practicar el caso de uso en memoria.

Después de las guías de pruebas y autenticación, utiliza una copia local de NODE/Proyectos/Tareas/extension. Abre Git Bash en esa carpeta. Usa Node 24, npm ci y npm test. La primera instalación necesita conexión para descargar dependencias y generar el cliente de Prisma.

### Práctica 1. Cambiar de almacenamiento

El mismo caso de uso se conecta a repositorios diferentes mediante almacenes.ts. En PostgreSQL, Prisma cuenta las filas insertadas. En MongoDB, Mongoose distingue la colisión del identificador de otros errores. En ambos casos registrar vuelve a leer la cantidad para decidir si acepta el reintento.

1. Prepara bases de práctica locales y vacías. Utiliza cuentas de prueba con acceso limitado. Evita bases que contengan información real.
2. Para PostgreSQL crea la tabla una sola vez ejecutando tabla.sql en tu cliente SQL. Para MongoDB usa una base exclusiva para esta práctica. Los comandos siguientes añaden datos de ejemplo con un identificador nuevo.
3. Introduce en tu sesión la URL del motor correspondiente. Los ejemplos usan lectura silenciosa de Git Bash. Pulsa Enter al terminar cada URL. No guardes las cadenas de conexión en el repositorio.
4. Ejecuta solo el bloque del motor que tengas preparado.

```bash
read -rs -p "URL de PostgreSQL " DATABASE_URL
export DATABASE_URL
npm run comprobar -- postgres
```

```bash
read -rs -p "URL de MongoDB " MONGO_URL
export MONGO_URL
npm run comprobar -- mongo
```

**Resultado.** Cada comprobación presenta dos altas simultáneas, un intento de cambio y una lectura con otra conexión. Debe haber una creación, una repetición, un conflicto y una fila o documento de 10500 pesos. Revisa comprobar.ts y explica por qué dos lecturas previas no bastan para evitar dos inserciones.

### Práctica 2. Autorizar una operación

La demostración modela un único comercio. Para una aplicación con varias cuentas habría que restringir las consultas por propietario. Con npm test, abre permisos.test.ts y compara cuatro solicitudes. Falta de credencial o credencial vencida da 401, otro sujeto válido da 403, el titular crea con 201 y consulta con 200. La identidad de prueba se emite en el propio proceso y no se imprime.

Para levantar el servidor local conectado a una base ya preparada, usa el motor elegido y una clave efímera. Deja la terminal abierta y detén con Ctrl+C. Desde otra terminal, una consulta sin autorización a /pedidos/demo debe dar 401. El ejemplo de uso sin cuentas corresponde únicamente al modo de memoria sin CLAVE_AULA.

```bash
export CLAVE_AULA=$(node -p "require('node:crypto').randomBytes(32).toString('base64')")
export MOTOR=postgres
npm start
```

Sustituye postgres por mongo para el otro adaptador. Al terminar usa unset MOTOR CLAVE_AULA DATABASE_URL MONGO_URL en Git Bash. Las pruebas generan credenciales independientes. No compartas claves ni captures valores privados.

### Práctica 3. Cargar y procesar un comprobante

El laboratorio de avisos corre en un puerto temporal separado del servidor de pedidos. En permisos.test.ts, enviar REC-123 en un archivo de texto devuelve 200. Cambia el contenido por otro formato y espera 400. Supera 2048 bytes y espera 413. Multer limita lo recibido y la aplicación comprueba el formato. El archivo no se conserva.

### Práctica 4. Recibir dos veces y procesar una vez

Ejecuta npm run avisos. La simulación usa HTTP y WebSocket locales reales. Nodemailer genera un mensaje JSON sin contactar un proveedor. El webhook usa la autorización del laboratorio y no representa un proveedor externo.

**Secuencia.** HTTP 202 → clave reservada → repetición 200 → cron cada cinco segundos → cola → generación local → WebSocket con cero pendientes.

Un temporizador indica cuándo intentar el trabajo. La cola indica qué trabajo queda. En avisos.ts el trabajador procesa uno por turno, evita solapamientos y aparta el trabajo tras tres fallos. Las claves y la cola solo duran mientras vive el proceso. El límite de cien identificadores es deliberado para este ejemplo.

**Reto.** Predice qué cambia si sustituyes el segundo identificador por otro. Espera dos reservas nuevas y dos turnos del reloj. Adapta también la expectativa del segundo estado y espera dos mensajes en demo.ts. Explica por qué un reinicio puede perder trabajos y por qué necesitarías persistir el evento junto con el pedido.

### Hoja de referencia y entrega

- npm test compila y comprueba dominio, HTTP, autorización, archivos y avisos.
- npm run comprobar -- mongo y npm run comprobar -- postgres requieren bases separadas preparadas.
- npm run avisos inicia y cierra por sí mismo la demostración local.
- npm start deja el servidor activo en el puerto 3030. GET /salud indica vida del proceso.
- Node ejecuta el JavaScript compilado. TypeScript verifica tipos y Jest ejecuta pruebas. Un navegador no proporciona las conexiones de servidor de este laboratorio.

Entrega una tabla con petición, predicción, resultado, prueba y explicación. Incluye una repetición concurrente, una identidad rechazada y un fallo que se recupere. Marca como pendiente cualquier motor que no hayas ejecutado. Un despliegue público necesita controles y servicios adicionales.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [Especificación JWT (RFC 7519)](https://www.rfc-editor.org/rfc/rfc7519)
- [API Crypto: operaciones criptográficas](https://nodejs.org/docs/latest-v24.x/api/crypto.html)
