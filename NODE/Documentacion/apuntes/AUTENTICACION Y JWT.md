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

Diseña una tabla para una ruta privada con tres situaciones: sesión ausente, sesión de otro propietario y sesión del titular. Usa identidades ficticias. La API local de prácticas todavía no incorpora cuentas.

### Solución razonada

En este contrato se esperan 401, 403 y 200. En los dos primeros casos el cuerpo no incluye el pedido. El identificador de la URL por sí solo no acredita propiedad.

### Reto autónomo

Añade una sesión vencida y especifica qué dato debe comprobarse antes de consultar el pedido.
