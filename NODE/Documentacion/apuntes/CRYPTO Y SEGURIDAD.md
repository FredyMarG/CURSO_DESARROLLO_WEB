# GUÍA DE ESTUDIO — Módulo 13: Criptografía y Seguridad con `node:crypto`

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Intermedio  
**Requisitos:** una rama LTS con soporte vigente (consulta M03), JavaScript, módulos M06, archivos M10 y asincronía M09  
**Objetivo:** Dominar `node:crypto` para generar identificadores y tokens seguros (`randomUUID`, `randomBytes`), verificar integridad con `SHA-256`, firmar mensajes con `HMAC`, derivar contraseñas con `scrypt` y comparar secretos con `timingSafeEqual`.

---


## 1. `randomUUID()` y `randomBytes()`

- **`randomUUID()`:** genera un UUID v4 criptográficamente aleatorio (ideal para IDs de registros, pedidos o trazas). **No es un secreto**.
- **`randomBytes(n)`:** genera `n` bytes aleatorios seguros (ideal para tokens de sesión, claves API o sales criptográficas).

```js
import { randomUUID, randomBytes } from 'node:crypto';

const idRegistro = randomUUID();
const tokenSeguro = randomBytes(32).toString('hex'); // 64 caracteres hexadecimales

console.log({ idRegistro, longitudToken: tokenSeguro.length }); // No imprimas tokens reales.
```

---

## 2. `createHash('sha256')`: integridad, NO contraseñas

Un **hash** transforma una entrada de cualquier tamaño en un resumen de longitud fija de manera determinista e irreversible. Es útil para comprobar si un archivo o mensaje fue alterado.

```js
import { createHash } from 'node:crypto';

const huella = createHash('sha256')
  .update('Contenido oficial del curso')
  .digest('hex');

console.log('SHA-256:', huella);
```

> **Regla de oro:** **Nunca** uses `SHA-256` simple para guardar contraseñas. Es demasiado rápido y vulnerable a ataques por fuerza bruta o tablas arcoíris si no tiene sal y factor de costo.

---

## 3. `createHmac()`: autenticidad con clave secreta

Un **HMAC** (*Hash-based Message Authentication Code*) combina un hash con una **clave secreta** compartida. Así verificas integridad y autenticidad respecto de la clave compartida, no la identidad individual de quien la conoce (muy usado en webhooks).

```js
import { createHmac } from 'node:crypto';

const secreto = 'clave-secreta-del-servidor';
const firma = createHmac('sha256', secreto)
  .update(JSON.stringify({ evento: 'pago.aprobado', id: 42 }))
  .digest('hex');

console.log('Firma HMAC:', firma);
```

---

## 4. Contraseñas seguras con `scrypt` y sal única

Para almacenar contraseñas en backend usa funciones lentas diseñadas para ese fin, como **`scrypt`**, siempre combinadas con una **sal aleatoria única por usuario**:

```js
import { scryptSync, randomBytes } from 'node:crypto';

function hashPassword(password) {
  const sal = randomBytes(16).toString('hex');
  const derivado = scryptSync(password, sal, 64).toString('hex');
  return `${sal}:${derivado}`;
}

const guardado = hashPassword('MiClaveSegura2026!');
console.log('Registro creado:', guardado.split(':').length === 2); // No se imprime el hash almacenado.
```

---

## 5. Comparación segura con `timingSafeEqual()`

Comparar firmas HMAC o hashes con `===` no garantiza tiempo constante y puede filtrar información (*timing attacks*). La protección de la comparación no garantiza que todo el flujo sea resistente a canales laterales. **`timingSafeEqual()`** compara dos `Buffer` de igual longitud en tiempo constante:

```js
import { scryptSync, timingSafeEqual } from 'node:crypto';

function verificarPassword(password, guardado) {
  // El registro se valida antes de convertirlo: Buffer puede truncar hexadecimal inválido.
  if (typeof password !== 'string' || typeof guardado !== 'string') return false;
  const partes = guardado.split(':'); // Formato sal:derivado generado en el ejemplo anterior.
  if (partes.length !== 2) return false; // Rechaza datos incompletos o separadores adicionales.
  const [sal, hashHex] = partes;
  if (!/^[a-f0-9]{32}$/i.test(sal) || !/^[a-f0-9]{128}$/i.test(hashHex)) return false;
  const hashOriginal = Buffer.from(hashHex, 'hex'); // Exactamente 64 bytes.
  const hashIntento = scryptSync(password, sal, 64); // Misma sal y longitud que al crear el registro.
  return timingSafeEqual(hashOriginal, hashIntento); // Solo se comparan buffers de igual tamaño.
}
```

---

**Entorno:** `scryptSync` bloquea el Event Loop durante la derivación. Úsalo aquí en una CLI de práctica; para solicitudes HTTP utiliza `scrypt` asíncrono como en M16 y aplica límites de entrada e intentos. Prueba registros inválidos y contraseñas erróneas sin imprimir credenciales.

### Verificación del HMAC hexadecimal

`Buffer.from(texto, 'hex')` puede ignorar caracteres finales inválidos. Valida exactamente 64 dígitos antes de compararlos. El ejemplo verifica un formato didáctico de 32 bytes sin prefijos, no un protocolo específico de webhooks ni su protección contra repetición.

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function firmaValida(rawBody, firmaRecibidaHex, secreto) {
  // SHA-256 produce 32 bytes: exige primero una representación hexadecimal completa.
  if (typeof firmaRecibidaHex !== 'string' || !/^[a-f0-9]{64}$/i.test(firmaRecibidaHex)) return false;
  const esperada = createHmac('sha256', secreto).update(rawBody).digest(); // Bytes crudos recibidos.
  const recibida = Buffer.from(firmaRecibidaHex, 'hex'); // 32 bytes tras validar.
  return timingSafeEqual(esperada, recibida); // Compara los dos MAC, no cadenas.
}
```

## 5B. Cifrado simétrico autenticado (`AES-256-GCM`)

Cuando sí necesitas **descifrar** un dato en el futuro (por ejemplo, guardar un token OAuth en base de datos), usa `createCipheriv('aes-256-gcm', clave, iv)` con una clave secreta de 32 bytes, un `iv` aleatorio único de 12 bytes y verifica siempre el `authTag` al descifrar:

```js
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

const clave = randomBytes(32);
const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', clave, iv);
const cifrado = Buffer.concat([cipher.update('secreto-oauth', 'utf8'), cipher.final()]);
const tag = cipher.getAuthTag();

const decipher = createDecipheriv('aes-256-gcm', clave, iv);
decipher.setAuthTag(tag);
const plano = Buffer.concat([decipher.update(cifrado), decipher.final()]).toString('utf8');
```

---

## 6. Buenas prácticas y errores comunes

| Buena práctica | Error que evita |
|---|---|
| Usar `scrypt` + sal aleatoria por usuario | Exponer contraseñas con hashes rápidos como MD5 o SHA-256 |
| Comparar tokens/firmas con `timingSafeEqual()` | Ataques de canal lateral por tiempo (*timing attacks*) |
| Usar `randomBytes()` en lugar de `Math.random()` | Tokens predecibles fáciles de adivinar |
| Guardar secretos en variables de entorno (`.env`), nunca en Git | Filtración de claves privadas en el repositorio |

---

## 7. Hoja de trucos (Cheatsheet)

```js
randomUUID()                                  // UUID v4 único
randomBytes(32).toString('hex')               // Token aleatorio seguro
createHash('sha256').update(txt).digest('hex')// Hash de integridad
createHmac('sha256', key).update(txt).digest('hex') // Firma HMAC
scryptSync(pass, sal, 64).toString('hex')     // Derivación segura de contraseña
timingSafeEqual(bufA, bufB)                   // Comparación en tiempo constante
```

---

## 8. Resumen técnico y checklist de dominio

- `Math.random()` **no es seguro** para criptografía; usa siempre `node:crypto` (`randomUUID`, `randomBytes`).
- Distingue **integridad** (`SHA-256`), **autenticidad** (`HMAC`) y **almacenamiento de contraseñas** (`scrypt` + sal + `timingSafeEqual`).

## 9. Analogía y diagrama Mermaid

- **`SHA-256`** es como comparar el contenido con una huella registrada y confiable: si alguien altera el texto y reemplaza también la huella, el hash por sí solo no detecta esa suplantación.
- **`HMAC`** es un **sello con clave compartida**: protege el mensaje respecto de quienes conocen esa clave, no identifica a una persona concreta.
- **`scrypt` + sal** es guardar una llave dentro de una **caja fuerte lenta** para frenar ataques por fuerza bruta.

```mermaid
flowchart TD
    A[Contraseña + Sal aleatoria] --> B[scryptSync 64 bytes]
    B --> C[Guardar sal:hash]
    D[Intento de login] --> E[Recalcular con la misma sal]
    E --> F[timingSafeEqual en tiempo constante]
```

## 10. Proyecto integrador con pruebas (`node --test`)

```js
// test/crypto.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, timingSafeEqual } from 'node:crypto';

test('HMAC + timingSafeEqual valida firma correctamente', () => {
  const firmaA = createHmac('sha256', 'secreto').update('hola').digest();
  const firmaB = createHmac('sha256', 'secreto').update('hola').digest();
  assert.equal(timingSafeEqual(firmaA, firmaB), true);
});
```

## 11. Ejercicios por niveles y solucionario

- **Básico:** genera un `randomUUID()` y un token de 16 bytes en hexadecimal con `randomBytes(16)`.
- **Intermedio:** calcula el `SHA-256` de un texto y una firma `HMAC` con una clave secreta.
- **Avanzado:** implementa `hashPassword(pass)` y `verificarPassword(pass, guardado)` con `scryptSync` y `timingSafeEqual`.

### Pistas antes de consultar la solución

1. Separa identificación, integridad y autenticidad: ninguna implica por sí sola permiso de acceso.
2. Consulta `randomUUID`, `randomBytes`, `createHash`, `createHmac`, `scryptSync` y `timingSafeEqual`.
3. Mide las longitudes esperadas, utiliza la misma sal y repite con una entrada incorrecta o un formato alterado.

### Solucionario rápido (cuarta ayuda)

**Básico:** `randomUUID()` genera un identificador público y `randomBytes(16).toString('hex')` genera 32 caracteres (16 bytes); comprueba la longitud, no divulgues el token.

**Intermedio:** `createHash('sha256').update('hola').digest('hex')` y `createHmac('sha256', 'clave-ficticia').update('hola').digest('hex')` resultan en 64 caracteres cada uno. Modifica un byte del mensaje: ambos cambian. La primera huella no tiene clave y la segunda sí.

**Avanzado:** guarda las funciones completas de los apartados 4 y 5 en `credenciales.mjs`, conservando una sola importación con sus funciones de crypto. Crea un registro para una contraseña ficticia, verifica la correcta, una incorrecta, el registro con un sufijo inválido y una sal vacía. Espera `true`, `false`, `false`, `false`. El fragmento siguiente aísla la comparación:
```js
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

const sal = randomBytes(16).toString('hex');
const hash = scryptSync('Clave123', sal, 64);
const intento = scryptSync('Clave123', sal, 64);
console.log('Válida:', timingSafeEqual(hash, intento));
```

## Laboratorio reproducible: formatos criptográficos

Desde una carpeta temporal de Git Bash, guarda la función `firmaValida` y su importación del apartado 5 en `firma.mjs`. Añade las siguientes líneas al mismo archivo; ejecuta `node firma.mjs`. No requiere red ni paquetes.

```js
const cuerpo = Buffer.from('pedido=42'); // Bytes ficticios recibidos, no un objeto reserializado.
const secreto = 'clave-solo-para-practica'; // Nunca reutilices este valor como secreto real.
const mac = createHmac('sha256', secreto).update(cuerpo).digest('hex'); // Firma de referencia.
console.log(firmaValida(cuerpo, mac, secreto)); // true: mensaje y clave coinciden.
console.log(firmaValida(cuerpo, mac + 'zz', secreto)); // false: formato hexadecimal estricto.
console.log(firmaValida(Buffer.from('pedido=43'), mac, secreto)); // false: bytes cambiados.
```

**Diagnóstico:** sin la validación estricta de formato, Node puede decodificar el sufijo inválido como si no existiera. Predice el resultado de quitar esa validación, compruébalo y restáurala. La autenticidad no garantiza ausencia de repetición de un mensaje válido.

## 12. Evaluación y checklist de dominio

- [ ] Uso `randomBytes()` en lugar de `Math.random()` para tokens y sales.
- [ ] Nunca guardo contraseñas con `SHA-256` simple, sino con `scrypt` + sal única.
- [ ] Comparo secretos y firmas usando `timingSafeEqual()`.

## Práctica de transferencia · Comparar huellas de archivos

**Requisitos previos.** Buffers y módulos nativos.

¿Produce la misma huella un salto de línea adicional? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
import { createHash } from "node:crypto";
const huella = texto => createHash("sha256").update(texto).digest("hex");
console.log(huella("dato") === huella("dato\n"), huella("dato").length);
```

**Resultado esperado**

```text
false 64
```

**Diagnóstico y variación.** El salto modifica los bytes. Prueba con dos cadenas idénticas. Esta comparación ilustra integridad frente a una referencia conocida y no acredita quién creó un archivo.

## Intermedio · Identidad y registro

El identificador correlaciona sucesos. Los permisos se comprueban por separado. Un registro de diagnóstico puede exponer campos innecesarios.

### Ejercicio guiado

Genera un identificador con randomUUID de node:crypto. Construye un evento con id, estado y duración a partir de un objeto que también contenga un correo ficticio.

### Solución razonada

Selecciona explícitamente los tres campos permitidos. Comprueba que el evento no incluya el correo ni el cuerpo completo.

### Reto autónomo

Explica qué ocurre si generas un identificador diferente en cada reintento del mismo pedido.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [API Crypto: hashes, HMAC, aleatoriedad y cifrado](https://nodejs.org/docs/latest-v24.x/api/crypto.html)
