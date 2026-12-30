# GUÍA DE ESTUDIO — Módulo 16: Autenticación, Sesiones y JWT en Node.js

> **Nivel:** Avanzado · Seguridad backend | **Modalidad:** Teoría + Flujo Auth | **Requisitos:** Módulos 13, 14 y 15

## Objetivos y prerrequisitos

Antes de comenzar, debes poder usar funciones asíncronas, comparar datos con Node, ejecutar pruebas nativas, distinguir métodos y estados HTTP y explicar qué es una variable de entorno (módulos 09, 11, 13–15). No necesitas Express, TypeScript ni bases externas.

Al terminar podrás:

- Distinguir identidad, credencial, permiso y propiedad del recurso.
- Reproducir el hash con sal y la verificación de una contraseña de práctica sin guardar ni imprimir credenciales reales.
- Explicar la diferencia entre una sesión con identificador opaco y un JWT firmado; identificar qué datos son públicos al decodificar el token.
- Probar las decisiones 401, 403 y 200, incluida la expiración, con identidades ficticias y un reloj controlable.

## 1. Autenticación vs Autorización

- **Autenticación (AuthN):** Verificar **quién eres** (ej. comprobar correo y contraseña al iniciar sesión).
- **Autorización (AuthZ):** Verificar **qué puedes hacer** según tu rol o propiedad del recurso (ej. solo `admin` puede borrar cursos; un usuario solo edita sus propias tareas).

**Analogía:** la recepción de un edificio comprueba tu identificación (autenticación); la llave que te habilita una habitación concreta representa el permiso (autorización). Una identificación válida no abre todas las habitaciones. En una API de tareas, se diferencia comprobar la sesión de comprobar quién es propietario de la tarea.

## 2. Registro y Verificación Segura de Contraseñas

Nunca guardes contraseñas en texto plano ni con `SHA-256` simple. Usa `crypto.scrypt` con sal aleatoria por usuario y `crypto.timingSafeEqual` al verificar (como vimos en el Módulo 13). Guarda el ejemplo como `credenciales.mjs` y ejecútalo mediante el laboratorio de identidad posterior. El límite de 1024 bytes evita entradas desmesuradas en esta práctica; no trunca contraseñas ni sustituye una política de acceso:

```js
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt); // Permite esperar la derivación sin bloquear el hilo JS.
// Límite de entrada del laboratorio, no una política universal de contraseñas.
const entradaValida = p => typeof p === 'string' && p.length > 0 && Buffer.byteLength(p) <= 1024;

export async function hashPassword(password) {
  if (!entradaValida(password)) throw new TypeError('Contraseña de práctica inválida');
  const salt = randomBytes(16).toString('hex'); // Sal aleatoria; no es secreta.
  const derived = await scryptAsync(password, salt, 64); // Usa la sal hex como texto.
  return `${salt}:${derived.toString('hex')}`; // Formato de este ejemplo, no imprimir.
}

export async function verifyPassword(password, storedHash) {
  if (!entradaValida(password) || typeof storedHash !== 'string') return false;
  const parts = storedHash.split(':'); // Valida formato antes de derivar.
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!/^[a-f0-9]{32}$/i.test(salt) || !/^[a-f0-9]{128}$/i.test(keyHex)) return false;
  const keyBuf = Buffer.from(keyHex, 'hex'); // 64 bytes.
  const derived = await scryptAsync(password, salt, 64); // Misma sal y longitud.
  return timingSafeEqual(keyBuf, derived); // Compara buffers del mismo tamaño.
}
```

## 3. Sesiones con Cookies `HttpOnly` vs JWT (Stateless)

| Enfoque | Cómo funciona | Ventajas | Precauciones |
| :--- | :--- | :--- | :--- |
| **Sesiones + Cookie `HttpOnly`** | El servidor guarda el estado de sesión (memoria en un laboratorio; un almacén compartido si procede en producción) y envía un `session_id` en cookie | Fácil de revocar al instante; JS del navegador no puede leerla | Proteger contra CSRF; usar `SameSite=Lax` o `Strict` según el flujo, junto con controles de solicitudes de cambio de estado |
| **JWT (JSON Web Token)** | Token JWS compacto (`Header.Payload.Signature`) que puede viajar en `Authorization: Bearer <token>` | Puede evitar guardar cada sesión, pero aún requiere verificar identidad y permisos | Expiración corta (`exp`); nunca guardar secretos en el Payload |

Un JWT y una sesión opaca son tipos de credencial; una cookie y la cabecera Authorization son mecanismos de transporte. El JWT también puede viajar en cookie; las precauciones dependen del transporte y almacenamiento. La revocación puede requerir estado incluso si el token es autocontenido.

## 4. Anatomía de un JWT y Verificación

El siguiente ejemplo de JWT firmado con HMAC (JWS compacto) tiene 3 partes separadas por puntos (`header.payload.signature`) codificadas en Base64URL:
- **Header:** algoritmo (`HS256`) y tipo (`JWT`).
- **Payload:** *claims* como `sub` (ID usuario), `rol`, `iat` (emitido) y `exp` (expiración). **El payload NO está cifrado, solo codificado** — cualquiera puede leerlo.
- **Signature:** valor de autenticación HMAC calculado con una clave secreta compartida; verifica integridad y autenticidad frente a quien no posee la clave, no confidencialidad.

```js
// Demostración de un único contrato JWS HS256; no es un verificador JWT general.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';

const secret = randomBytes(32); // Clave efímera de esta ejecución, nunca se imprime.
const b64 = dato => Buffer.from(JSON.stringify(dato)).toString('base64url');
const header = b64({ alg: 'HS256', typ: 'JWT' }); // Encabezado fijo del laboratorio.
const firma = dato => createHmac('sha256', secret).update(dato).digest();
const emitir = claims => {
  const dato = header + '.' + b64(claims);
  return dato + '.' + firma(dato).toString('base64url');
};

function verificar(token, ahora) {
  // Rechaza entradas grandes, formas no canónicas y algoritmos ajenos al contrato.
  if (typeof token !== 'string' || token.length > 2048 || !Number.isSafeInteger(ahora)) return null;
  const partes = token.split('.');
  if (partes.length !== 3 || partes[0] !== header) return null;
  if (!partes.every(p => /^[A-Za-z0-9_-]+$/.test(p) &&
      Buffer.from(p, 'base64url').toString('base64url') === p)) return null;
  const recibida = Buffer.from(partes[2], 'base64url');
  const esperada = firma(partes[0] + '.' + partes[1]);
  if (recibida.length !== esperada.length || !timingSafeEqual(recibida, esperada)) return null;
  try {
    const c = JSON.parse(Buffer.from(partes[1], 'base64url').toString('utf8'));
    if (!c || c.iss !== 'aula' || c.aud !== 'tareas' || typeof c.sub !== 'string' || !c.sub ||
        !Number.isSafeInteger(c.iat) || !Number.isSafeInteger(c.exp) ||
        c.iat > ahora || c.exp <= ahora || c.exp - c.iat > 600) return null;
    return c.sub; // Identidad comprobada; aún falta autorizar el recurso.
  } catch {
    return null; // JSON inválido: no se concede identidad.
  }
}

const claims = { iss: 'aula', aud: 'tareas', sub: 'ana', iat: 100, exp: 160 };
test('firma y claims válidos', () => assert.equal(verificar(emitir(claims), 101), 'ana'));
test('firma alterada', () => {
  const [h, p, s] = emitir(claims).split('.');
  const alterada = (s[0] === 'A' ? 'B' : 'A') + s.slice(1);
  assert.equal(verificar([h, p, alterada].join('.'), 101), null);
});
test('expiración exacta, futura emisión y ausencia de exp', () => {
  assert.equal(verificar(emitir(claims), 160), null);
  assert.equal(verificar(emitir({ ...claims, iat: 102 }), 101), null);
  assert.equal(verificar(emitir({ ...claims, exp: undefined }), 101), null);
});
test('contexto distinto y vigencia excesiva', () => {
  for (const cambio of [{ iss: 'otro' }, { aud: 'otra' }, { sub: '' }, { exp: 701 }]) {
    assert.equal(verificar(emitir({ ...claims, ...cambio }), 101), null);
  }
});
test('formato y algoritmo no admitidos', () => {
  const [, p, s] = emitir(claims).split('.');
  for (const token of [null, 'a.b', header + '.' + p + '.AA',
    b64({ alg: 'none', typ: 'JWT' }) + '.' + p + '.' + s]) {
    assert.equal(verificar(token, 101), null);
  }
});
```

**Ejecución:** en una carpeta local guarda el bloque como `jwt.test.mjs` y ejecuta `node --test jwt.test.mjs`. Espera cinco pruebas aprobadas. Predice qué caso falla si la comprobación `c.exp <= ahora` cambia a `c.exp < ahora`; restaura después. El reloj y la clave son ficticios/efímeros; no se emiten credenciales reutilizables.

**Límite del ejemplo:** firmar no equivale a verificar. Este laboratorio acepta únicamente el encabezado exacto emitido por él mismo; comprueba firma antes de leer claims, emisor, audiencia, sujeto y vigencia con reloj en segundos. No es un verificador general de JWT (no admite otros encabezados equivalentes, algoritmos, rotación ni otras formas JOSE). En producción utiliza una biblioteca mantenida con algoritmos permitidos y reglas específicas de la aplicación según RFC 8725. Un token válido no sustituye autorizar cada recurso. No despliegues este ejemplo como sistema de autenticación completo.

## 5. Flujo de Protección de Rutas

La responsabilidad es independiente del framework: primero verifica la credencial, después la autorización del recurso, y finalmente responde. En HTTP nativo puede ser una función llamada por `createServer`; Express la organiza como middleware en una práctica complementaria. Un 401 debe incluir el desafío de autenticación apropiado (en el laboratorio, `WWW-Authenticate: Bearer`).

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
        alt Sin permiso sobre el recurso
            R-->>C: 403 Forbidden
        else Con permiso
            R-->>C: 200 OK + Datos del usuario
        end
    end
```

## 6. Buenas prácticas y errores frecuentes

| Síntoma o error | Motivo | Corrección y verificación |
| --- | --- | --- |
| Dos usuarios con la misma contraseña tienen el mismo hash | Se usó una función rápida, sin sal independiente | Genera una sal aleatoria; prueba que dos hashes del mismo texto sean distintos y ambos verifiquen. |
| Una cuenta puede leer la tarea de otra | Se comprobó solo el token, no el recurso | Evalúa propietario o rol en el servidor; prueba 403 con identidad válida pero ajena. |
| Un JWT decodificado se acepta sin verificar | Base64URL codifica, no autentica | La decodificación permite leer; la verificación criptográfica y de claims determina si se acepta. |
| Una sesión vencida sigue autorizando | Se omitió comprobar su vigencia antes de consultar el recurso | Compara la expiración con el reloj actual; prueba el instante exacto del vencimiento. |
| Se imprime la contraseña, el token o el hash almacenado | Se expone material sensible a los registros | Registra resultado y motivo general sin credenciales ni secretos. |

`HttpOnly` evita que JavaScript lea el valor de la cookie, pero no evita que el navegador envíe la cookie en una solicitud; por eso se evalúan CSRF y XSS por separado. `Secure` limita el envío a HTTPS (los navegadores contemplan excepciones locales); `SameSite` reduce CSRF, pero no reemplaza controles de cambio de estado. Valida tipos y límites de los datos antes de derivar claves. En producción se requiere además limitar intentos, proteger el transporte y gestionar sesiones y secretos; este módulo no implementa un sistema de acceso completo.

## 7. Checklist de Seguridad Auth

- [ ] Contraseñas hasheadas con `scrypt` / `argon2` / `bcrypt` y sal única.
- [ ] Tokens con vigencia ajustada al riesgo y clave HMAC aleatoria de suficiente entropía, custodiada fuera del repositorio; plan de rotación y revocación.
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



## Laboratorio guiado nativo — Verificar identidad y permiso

Trabaja en una carpeta local vacía, con Node y Git Bash. El laboratorio no necesita paquetes npm, base de datos, navegador ni credenciales reales. Las funciones de contraseña del apartado 2 son el primer archivo; el control de permisos del segundo ejemplo representa **solo la decisión** después de verificar una credencial, no un mecanismo de autenticación completo.

1. Guarda exactamente el ejemplo de `hashPassword` y `verifyPassword` del apartado 2 en `credenciales.mjs`. La extensión .mjs activa ESM sin package.json.
2. Guarda el siguiente archivo como `identidad.test.mjs` junto al anterior:

```js
import { test } from 'node:test'; // Ejecuta casos nativos sin dependencias.
import assert from 'node:assert/strict'; // Distingue igualdad de identidad y comparación profunda.
import { hashPassword, verifyPassword } from './credenciales.mjs'; // Reutiliza las funciones aprendidas.

test('sal independiente y contraseña correcta', async () => {
  const primero = await hashPassword('secreto-ficticio'); // Texto exclusivo del laboratorio.
  const segundo = await hashPassword('secreto-ficticio'); // Otra sal para la misma entrada.
  assert.notEqual(primero, segundo); // Dos representaciones con sal propia.
  assert.equal(await verifyPassword('secreto-ficticio', primero), true); // Comprueba una derivación.
  assert.equal(await verifyPassword('secreto-ficticio', segundo), true); // La otra también verifica.
});

test('rechaza contraseña equivocada y formato inválido', async () => {
  const guardado = await hashPassword('secreto-ficticio'); // Prepara un hash válido.
  assert.equal(await verifyPassword('otra', guardado), false); // La clave derivada no coincide.
  assert.equal(await verifyPassword('otra', 'formato-invalido'), false); // No compara buffers inválidos.
  for (const entrada of [null, 42, '', 'a'.repeat(1025)]) {
    assert.equal(await verifyPassword(entrada, guardado), false); // No deriva tipos inválidos.
    await assert.rejects(hashPassword(entrada), TypeError); // Tampoco crea hashes inválidos.
  }
});

function estado(sesion, tarea, ahora) {
  // Rechaza también expiración ausente, no numérica o identidad vacía.
  if (!sesion || typeof sesion.usuario !== 'string' || !sesion.usuario ||
      !Number.isSafeInteger(sesion.expira) || !Number.isSafeInteger(ahora) ||
      sesion.expira <= ahora) return 401;
  if (sesion.usuario !== tarea.propietario) return 403; // Identidad válida sin propiedad.
  return 200; // Identidad vigente y propietaria.
}

test('identidad ausente y expiración exacta', () => {
  const tarea = { propietario: 'ana' }; // Recurso ficticio compartido por los casos.
  assert.equal(estado(null, tarea, 100), 401); // Sesión inexistente.
  assert.equal(estado({usuario: 'ana', expira: 100}, tarea, 100), 401); // En el instante final ya venció.
  for (const sesion of [{usuario: 'ana'}, {usuario: 'ana', expira: NaN},
      {usuario: 'ana', expira: '101'}, {usuario: '', expira: 101}]) {
    assert.equal(estado(sesion, tarea, 100), 401); // No concede identidad por coerción.
  }
});

test('identidad ajena frente al titular', () => {
  const tarea = { propietario: 'ana' }; // Mantiene fijo el recurso para comparar.
  assert.equal(estado({usuario: 'luis', expira: 101}, tarea, 100), 403); // No pertenece al usuario autenticado.
  assert.equal(estado({usuario: 'ana', expira: 101}, tarea, 100), 200); // Identidad vigente y propietaria.
});
```

3. Ejecuta `node --test identidad.test.mjs`. Espera cuatro pruebas aprobadas y cero fallos. No hace falta imprimir los hashes ni la contraseña.
4. Cambia temporalmente `expira <= ahora` por `expira < ahora`. Predice qué prueba falla y por qué. Ejecuta, observa la diferencia y restaura la condición. Vuelve a ejecutar hasta obtener cuatro aciertos.
5. Explica por qué recibir `usuario: 'ana'` en un cuerpo JSON no crea una sesión autenticada. La función presupone que el servidor ya verificó la credencial y comparó los permisos del recurso.

## Laboratorio de integración HTTP nativo — Proteger una ruta real

Completa M14 y M15 antes de este laboratorio. Abre Git Bash en una carpeta local vacía. Copia el siguiente archivo como `ruta-privada.test.mjs` y ejecuta `node --test ruta-privada.test.mjs`. La prueba abre y cierra un servidor local en un puerto asignado por el sistema; no requiere red externa, Express ni paquetes npm. Usa un identificador opaco emitido dentro de la prueba (no JWT, login ni cookie real).

```js
// HTTP real en loopback, sin login, Express, bases ni credenciales externas.
import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';

test('ruta privada: ausencia, permiso, expiración y revocación', async t => {
  let ahora = 100; // Reloj ficticio, en segundos.
  const sesiones = new Map(); // El estado dura solo esta prueba.
  const emitir = usuario => {
    const token = randomBytes(32).toString('base64url'); // Identificador opaco.
    sesiones.set(token, { usuario, expira: 101 });
    return token;
  };
  const ana = emitir('ana');
  const luis = emitir('luis');
  const tarea = { propietario: 'ana', titulo: 'Práctica' };
  const servidor = createServer((req, res) => {
    let estado = 404, cuerpo = { error: 'Ruta no encontrada' };
    const headers = { 'Content-Type': 'application/json; charset=utf-8' };
    if (req.method === 'GET' && req.url === '/tarea') {
      const token = /^Bearer ([A-Za-z0-9_-]{43})$/i.exec(req.headers.authorization || '')?.[1];
      const sesion = sesiones.get(token);
      if (!sesion || !Number.isSafeInteger(sesion.expira) || sesion.expira <= ahora) {
        estado = 401; cuerpo = { error: 'Credencial inválida' };
        headers['WWW-Authenticate'] = 'Bearer'; // Desafío HTTP al faltar autenticación.
      } else if (sesion.usuario !== tarea.propietario) {
        estado = 403; cuerpo = { error: 'Sin permiso' }; // No expone el recurso.
      } else {
        estado = 200; cuerpo = tarea; // Identidad vigente y titular.
      }
    }
    res.writeHead(estado, headers);
    res.end(JSON.stringify(cuerpo));
  });
  servidor.listen(0, '127.0.0.1'); // Puerto temporal y solo local.
  t.after(() => new Promise((resolve, reject) => {
    servidor.close(error => error ? reject(error) : resolve());
  }));
  await once(servidor, 'listening');
  const url = 'http://127.0.0.1:' + servidor.address().port + '/tarea';
  async function consulta(token, esperado, cuerpo) {
    const headers = token ? { Authorization: 'Bearer ' + token } : {};
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
    assert.equal(res.status, esperado);
    assert.equal(res.headers.get('www-authenticate'), esperado === 401 ? 'Bearer' : null);
    assert.deepEqual(await res.json(), cuerpo);
  }
  await consulta(null, 401, { error: 'Credencial inválida' });
  await consulta(luis, 403, { error: 'Sin permiso' });
  await consulta(ana, 200, tarea);
  ahora = 101;
  await consulta(ana, 401, { error: 'Credencial inválida' });
  ahora = 100;
  sesiones.delete(ana); // Simula cierre de sesión en servidor.
  await consulta(ana, 401, { error: 'Credencial inválida' });
});
```

**Salida esperada:** una prueba aprobada con cinco solicitudes: 401 sin credencial, 403 para otro usuario, 200 para el titular, 401 al vencer y 401 al retirar sesión. Comprueba también el desafío HTTP y la ausencia del recurso en respuestas rechazadas.

**Reto semiguiado:** antes de ver la solución, predice qué ocurre si se elimina `sesiones.delete(ana)`. Ejecuta en una copia y restaura. Pista 1: el reloj ficticio vuelve a 100 antes de revocar. Pista 2: el identificador opaco solo identifica si sigue en el servidor. Solución: la última petición daría 200 en lugar de 401; la aserción fallaría. Reto autónomo: incorpora otra tarea y prueba que una sesión válida no accede a recursos ajenos. No aceptes el propietario enviado por el cliente.

## Transferencia, evaluación y hoja de referencia nativa

**Ejercicios progresivos:** (1) identifica qué corresponde a AuthN y qué a AuthZ en una consulta autenticada; (2) predice si un JWT legible pero con firma inválida debe autorizar; (3) añade una prueba para la misma identidad que solicita dos tareas con propietarios distintos. Para el reto autónomo, describe cómo se invalidaría una sesión cerrada y qué cambiaría para credenciales firmadas con expiración.

**Pistas escalonadas para el reto:** 1) recuerda que la vigencia de la credencial precede al permiso; 2) utiliza el reloj controlado y el identificador de sesión; 3) compara una sesión ausente, una vigente y una retirada sin consultar datos reales; 4) contrasta tu diseño con el solucionario a continuación.

**Solucionario separado:** (1) verificar la sesión es AuthN y comprobar propiedad es AuthZ; (2) no debe aceptarse: sin verificación válida se responde 401; (3) espera 200 cuando es propietaria y 403 para la otra tarea. Una sesión de servidor se puede retirar de su almacén; un JWT emitido necesita expirar o un mecanismo explícito de revocación adicional.

**Criterios de evaluación:** presenta la salida de las cuatro pruebas de identidad, cinco de JWS y una de integración HTTP, el fallo de las mutaciones y su restauración; explica los tres estados HTTP y el límite de la simulación; identifica al menos dos errores de protección de credenciales y su corrección. No se evalúa aquí la instalación ni el despliegue de frameworks o motores de base de datos.

| Referencia | Uso |
| --- | --- |
| `randomBytes(16)` | Sal aleatoria por contraseña. |
| `scryptAsync(password, salt, 64)` | Derivación de clave de 64 bytes para verificar. |
| `timingSafeEqual(a, b)` | Comparación de buffers de igual longitud. |
| `401 / 403 / 200` | Identidad no válida / permiso insuficiente / operación autorizada. |
| `exp` y reloj actual | Comprobación de vencimiento; JWT expresa el tiempo en segundos. |
| `node --test identidad.test.mjs` | Repite la evidencia nativa. |

**Resumen técnico:** autenticación no es autorización, codificar no es cifrar ni verificar, y una credencial válida no concede acceso universal. Primero comprueba la identidad y vigencia; después toma una decisión sobre el recurso.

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

Contrasta primero el laboratorio HTTP nativo con el middleware de `permisos.ts`: Express ofrece `req`, `res.status(...).json(...)` y `next()` como abstracciones del flujo HTTP. Si falla la verificación, el middleware termina la respuesta 401; solo una identidad verificada se adjunta a la solicitud y permite continuar. La autorización de propiedad/rol corresponde a una decisión posterior. No es necesario instalar Express para entender ni verificar el flujo nativo.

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
- [RFC 8725: buenas prácticas de JWT](https://www.rfc-editor.org/rfc/rfc8725.html)
- [RFC 9110: semántica HTTP](https://www.rfc-editor.org/rfc/rfc9110.html)
- [MDN: Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
