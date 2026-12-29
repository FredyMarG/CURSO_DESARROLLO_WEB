# GUÍA DE ESTUDIO — Módulo 08: JSON en Node.js

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Principiante  
**Requisitos:** una rama LTS con soporte vigente (consulta M03), JavaScript y módulos M06  
**Objetivo:** Dominar **JSON** (*JavaScript Object Notation*), comprender todas sus características y reglas estrictas (RFC 8259), serializar y deserializar datos con `JSON.stringify()` y `JSON.parse()` (incluyendo `replacer`, `reviver` y `.toJSON()`), evitar trampas comunes en JavaScript y trabajar con archivos y flujos JSON en Node.js.

---

## 1. ¿Qué es JSON y cuáles son sus características?

**JSON** (*JavaScript Object Notation*) es un formato ligero de intercambio y almacenamiento de datos basado en texto plano. Aunque nació inspirado en la sintaxis de objetos de JavaScript, hoy es un estándar abierto (**RFC 8259** / **ECMA-404**) independiente del lenguaje.

### Características principales de JSON

1. **Texto plano y codificación UTF-8:** Cualquier lenguaje (JavaScript en Node.js, Python, Go, Java, Rust, C#) puede leerlo y generarlo sin librerías propietarias.
2. **Ligero y legible por humanos:** A menudo tiene menos verbosidad que XML, lo que facilita la inspección y puede reducir el tamaño en red.
3. **Admite dos tipos de colecciones (un documento también puede representar un valor primitivo, por ejemplo `42` o `null`):**
   - **Objetos** (`{ "clave": valor }`): pares clave–valor sin orden garantizado.
   - **Arreglos** (`[ valor1, valor2 ]`): listas ordenadas por índice.
4. **Sintaxis estricta (no es un objeto JS literal):** No admite comentarios, comas finales ni comillas simples; esas reglas favorecen la interoperabilidad. Para evitar interpretaciones distintas no repitas nombres de propiedades y considera límites de precisión numérica.
5. **Solo datos, sin lógica:** JSON no transporta funciones, métodos, clases ni prototipos; únicamente representa valores estáticos.
6. **Base de APIs REST, configuraciones y bases NoSQL:** Se utiliza con `fetch`/HTTP, `package.json`, JWT payloads y logs estructurados. También aparece en configuraciones de TypeScript (una herramienta complementaria que admite variantes de sintaxis, como comentarios en tsconfig.json), documentos MongoDB (BSON, modelo documental) y PostgreSQL (json/jsonb, motor relacional). No necesitas esas tecnologías para estudiar JSON con Node; primero aprende datos, HTTP, SQL o el modelo documental según corresponda.

---

## 2. Tipos de datos válidos y reglas de sintaxis

En JSON **solo existen 6 tipos de valores**:

| Tipo | Ejemplo válido | Notas clave |
| :--- | :--- | :--- |
| `string` | `"hola mundo"` | **Siempre** con comillas dobles `"..."` |
| `number` | `42`, `-3.14`, `1e5` | Enteros o decimales (sin `NaN`, `Infinity` ni `0xFF`) |
| `boolean` | `true`, `false` | En minúsculas |
| `null` | `null` | Representa ausencia explícita de valor |
| `object` | `{ "id": 1, "ok": true }` | Claves **siempre** entre comillas dobles |
| `array` | `["node", 20, null]` | Sin coma después del último elemento |

### JSON válido vs. Objeto JS (errores frecuentes)

El siguiente bloque es un literal de JavaScript acompañado de comentarios, mostrado como ejemplo deliberadamente inválido si se guarda como texto JSON.

```js
// ❌ INVÁLIDO como JSON (pero válido como expresión de objeto JS):
({
  nombre: 'Ana',          // claves sin comillas y comillas simples
  edad: 28,               // número
  activo: undefined,      // undefined no existe en JSON
  saludar: () => 'hola',  // funciones y coma final no existen en JSON
})
```

```json
{
  "nombre": "Ana",
  "edad": 28,
  "activo": true,
  "etiquetas": ["backend", "node"]
}
```

---

## 3. `JSON.parse()` y el parámetro `reviver`

`JSON.parse(texto, reviver?)` convierte una cadena JSON válida en valores nativos de JavaScript. Si el texto tiene un error de sintaxis, lanza `SyntaxError`.

```js
// Parsing seguro con try/catch
function parsearSeguro(texto) {
  if (typeof texto !== 'string') return { ok: false, error: 'Se requiere texto' };
  try {
    return { ok: true, data: JSON.parse(texto) };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}
```

### Transformar valores al vuelo con `reviver`

El segundo parámetro (`reviver`) es una función `(clave, valor) => nuevoValor` que recorre el árbol de abajo hacia arriba. Permite transformar campos conocidos y excluir claves, por ejemplo `__proto__` o `constructor`. Excluir dos nombres no garantiza protección completa frente a contaminación de prototipos: valida el esquema y evita fusiones indiscriminadas de datos. El ejemplo solo convierte el campo fecha en formato UTC canónico; el patrón por sí solo no comprueba que la fecha exista.

```js
const raw = '{"evento":"deploy","fecha":"2026-11-23T22:00:00.000Z"}';

const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/; // Forma UTC canónica.
const data = JSON.parse(raw, (clave, valor) => { // Recorre valores desde las hojas.
  if (clave === '__proto__' || clave === 'constructor') return undefined; // Excluye estas claves del resultado.
  if (clave === 'fecha' && typeof valor === 'string' && isoRegex.test(valor)) { // Solo el campo pactado.
    const fecha = new Date(valor); // Conviértelo a una instancia Date.
    if (Number.isFinite(fecha.getTime()) && fecha.toISOString() === valor) return fecha; // Rechaza normalizaciones.
  }
  return valor; // Conserva los demás datos; la validación del objeto sigue aparte.
});

console.log(data.fecha instanceof Date); // true
```

---

## 4. `JSON.stringify()`, `replacer`, `space` y `.toJSON()`

`JSON.stringify(valor, replacer?, space?)` serializa un valor de JavaScript a una cadena JSON si el valor es representable. Un undefined, una función o un Symbol como valor raíz devuelve undefined, no una cadena.

- **`replacer` como arreglo:** lista blanca de propiedades permitidas.
- **`replacer` como función:** `(clave, valor) => ...`; si retorna `undefined`, se omite una propiedad de objeto, pero en un arreglo se representa como null.
- **`space`:** número de espacios (ej. `2`) o cadena (ej. `'\t'`) para formateo legible (*pretty print*).

```js
const usuario = {
  id: 101,
  nombre: 'Lucía',
  passwordHash: 'scrypt$secreto',
  rol: 'admin'
};

// 1) Lista blanca con arreglo
console.log(JSON.stringify(usuario, ['id', 'nombre'], 2));

// 2) Filtro con función replacer
const publico = JSON.stringify(
  usuario,
  (clave, valor) => (clave === 'passwordHash' ? undefined : valor),
  2
);
console.log(publico); // Conserva id, nombre y rol; no incluye passwordHash.
```

### Personalizar la serialización con `.toJSON()`

Si un objeto implementa el método `toJSON()`, `JSON.stringify()` lo invoca automáticamente antes de serializar:

```js
class Cuenta {
  constructor(titular, saldo, tokenSecreto) {
    this.titular = titular;
    this.saldo = saldo;
    this.tokenSecreto = tokenSecreto;
  }
  toJSON() {
    return { titular: this.titular, saldo: this.saldo };
  }
}

console.log(JSON.stringify(new Cuenta('Carlos', 500, 'xyz')));
// '{"titular":"Carlos","saldo":500}'
```

---

## 5. Comportamientos especiales y trampas comunes

| Valor en JS | Resultado en `JSON.stringify()` | Solución / precaución |
| :--- | :--- | :--- |
| `undefined`, `Function`, `Symbol` en objeto | Se **omite** la propiedad | Usar `null` si quieres conservar la clave |
| `undefined`, `Function`, `Symbol` en array | Se convierte en **`null`** | Validar elementos antes de serializar |
| `NaN`, `Infinity`, `-Infinity` | Se convierte en **`null`** | Validar con `Number.isFinite()` |
| `Date` | Una fecha válida se convierte en **string ISO 8601**; una Date inválida en null | Usar `reviver` en `JSON.parse()` |
| `Map` / `Set` | Se serializa como **`{}`** vacío | Convertir con `Object.fromEntries(map)` o `[...set]` |
| `BigInt` (`10n`) | Lanza **`TypeError`** | Convertir a `String(n)` con `replacer` |
| Referencia circular (`a.self = a`) | Lanza **`TypeError`** | Evitar ciclos o detectar ancestros en el recorrido; un WeakSet global puede confundir referencias compartidas con ciclos |

---

## 6. JSON en Node.js: archivos, imports y NDJSON

### A) Leer y escribir JSON con `node:fs/promises`

```js
import { readFile, writeFile } from 'node:fs/promises';

export async function leerJson(ruta) {
  const texto = await readFile(ruta, 'utf8');
  return JSON.parse(texto);
}

export async function guardarJson(ruta, datos) {
  const texto = JSON.stringify(datos, null, 2) + '\n';
  await writeFile(ruta, texto, 'utf8');
}
```

Guarda el bloque como `archivos.mjs`. En una carpeta de práctica nueva crea `config.json` con `{"puerto":3000}` y añade a ese mismo archivo de JavaScript:

```js
try {
  const config = await leerJson('./config.json');
  // Comprueba que el dato sea un objeto con un puerto entero antes de escribir.
  if (config === null || typeof config !== 'object' || Array.isArray(config) || !Number.isInteger(config.puerto)) {
    throw new TypeError('Puerto inválido');
  }
  await guardarJson('./config-formateado.json', config);
  console.log(config.puerto); // 3000
} catch (error) {
  console.error(error.message); // Muestra el fallo sin inventar datos.
  process.exitCode = 1;
}
```

Ejecuta `node archivos.mjs`; debe crear config-formateado.json con sangría de dos espacios. Cambia solo config.json a `{"puerto":"3000"}` o a `{"puerto":}` y comprueba el código de salida 1 (en Git Bash, `echo $?`). Los archivos tienen rutas relativas al directorio de ejecución, no a la ubicación del script.

### B) Importar archivos `.json` directamente

- **CommonJS:** `const pkg = require('./package.json');` (sincrónico, cacheado).
- **ES Modules (LTS actual compatible con atributos de importación):** `import pkg from './package.json' with { type: 'json' };`
- **Alternativa portable en ESM:**

```js
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pkg = require('./package.json');
console.log(pkg.name); // practica-json
```

Crea package.json con `{"name":"practica-json"}`. Prueba CommonJS en un archivo lector.cjs y ESM en otro lector.mjs; ejecuta cada archivo con node. Si eliges atributos de importación en ESM, usa el import mostrado y añade console.log(pkg.name) en lugar del bloque createRequire. La salida es practica-json en los tres casos. No combines `require` de CommonJS con un import de ESM en el mismo archivo.

### C) NDJSON (Newline Delimited JSON) para archivos grandes

Si utilizas readFile y JSON.parse sobre un archivo JSON gigante (`[ {...}, {...} ]`), cargas su contenido entero en memoria. Hay otras técnicas de procesamiento incremental; M12 profundiza en streams. Con **NDJSON** (`.ndjson` / `.jsonl`), **cada línea es un JSON independiente**, ideal para logs y *streams* en Node.js:

```ndjson
{"ts":"2026-11-23T22:00:00Z","level":"info","msg":"Servidor iniciado"}
{"ts":"2026-11-23T22:00:05Z","level":"warn","msg":"Latencia alta"}
```

---

## 7. Buenas prácticas y seguridad

1. **Nunca uses `eval()` para leer JSON:** Usa siempre `JSON.parse()`, que no ejecuta código arbitrario.
2. **Envuelve `JSON.parse()` en `try/catch`:** Cualquier entrada externa (HTTP body, archivo, query) puede llegar corrupta.
3. **Valida la estructura tras parsear:** Que sea JSON válido no significa que tenga los campos esperados; valida tipos con JavaScript nativo; Zod o AJV son herramientas complementarias, no requisitos de este módulo.
4. **Limita el tamaño del payload en APIs:** Un JSON de decenas de megabytes bloquea el hilo principal durante `JSON.parse()`.
5. **No serialices secretos:** Define los campos públicos de forma explícita; replacer o toJSON ayudan a excluir campos conocidos, pero una lista de nombres no garantiza que no haya secretos en otras propiedades.
6. **Usa `structuredClone()` para clonar objetos en memoria:** No uses `JSON.parse(JSON.stringify(obj))` como clonador porque convierte `Date` en string, vacía `Map`/`Set` y falla con referencias circulares. `structuredClone()` conserva Date, Map, Set y ciclos, pero no funciones ni todos los prototipos/propiedades especiales. No es serialización ni validación. Un dato no clonable puede lanzar DataCloneError. En RegExp conserva patrón y banderas, pero no lastIndex.

---

Prueba la diferencia en `clonar.cjs` con `node clonar.cjs`. No requiere dependencias:

```js
const original = { fecha: new Date('2026-01-01T00:00:00.000Z'), patron: /a/g, etiquetas: new Set(['node']) };
original.patron.lastIndex = 1; // Estado de búsqueda mutable de RegExp.
original.self = original; // Referencia cíclica.
const copia = structuredClone(original);
console.log(copia.fecha instanceof Date, copia.etiquetas.has('node'), copia.self === copia); // true true true
console.log(copia.patron.lastIndex, original.patron.lastIndex); // 0 1
try {
  JSON.stringify(original); // El ciclo no tiene representación JSON directa.
} catch (error) {
  console.log(error.name); // TypeError
}
try {
  structuredClone(() => 1); // Las funciones no son clonables con este algoritmo.
} catch (error) {
  console.log(error.name); // DataCloneError
}
```

## 8. Analogía visual y flujo de serialización

Piensa en JSON como una **caja de envío internacional estandarizada**: antes de enviar un objeto vivo de JavaScript por red o guardarlo en disco, lo empaquetas en texto plano (`JSON.stringify`), y al recibirlo en otro servicio lo desempaquetas (`JSON.parse`).

```mermaid
flowchart LR
    A["Objeto JS en memoria<br/>{ id: 1, fecha: Date, pass: '...' }"] -->|"JSON.stringify(obj, replacer, 2)"| B["Texto JSON (UTF-8 / RFC 8259)<br/>solo strings, numbers, booleans, null, {}, []"]
    B -->|"Red HTTP / Disco .json / NDJSON"| C["Otro servicio o proceso Node.js"]
    C -->|"JSON.parse(txt, reviver)"| D["Objeto JS reconstruido<br/>{ id: 1, fecha: Date }"]
```

---

## 9. Pruebas automatizadas con `node --test`

Guarda como `json.test.mjs` y ejecuta `node --test json.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';

test('replacer oculta campos sensibles y reviver restaura Date', () => {
  const original = { user: 'ana', secret: '1234', createdAt: new Date('2026-01-01T00:00:00.000Z') };
  const texto = JSON.stringify(original, (k, v) => (k === 'secret' ? undefined : v));
  assert.equal(texto.includes('1234'), false);

  const restaurado = JSON.parse(texto, (k, v) => {
    if (k !== 'createdAt' || typeof v !== 'string') return v;
    const fecha = new Date(v);
    return Number.isFinite(fecha.getTime()) && fecha.toISOString() === v ? fecha : v;
  });
  assert.equal(restaurado.createdAt instanceof Date, true);
  assert.equal(restaurado.user, 'ana');
  assert.equal(restaurado.createdAt.toISOString(), '2026-01-01T00:00:00.000Z');
});
```

---

## 10. Ejercicios prácticos y solucionario

### Ejercicios

1. **Básico — Validador de configuración:** Escribe `parsearConfig(texto)` que distinga sintaxis y forma: acepta solo texto JSON cuya raíz sea un objeto no nulo y no un arreglo. Devuelve `{ ok: true, data }` cuando cumple y `{ ok: false, error: true, mensaje }` si falla. Este envoltorio evita confundir una propiedad error del objeto legítimo con un fallo del lector.
2. **Intermedio — Limpieza de datos sensibles:** Serializa `{ id: 7, email: 'a@b.com', token: 'abc', extra: undefined }` ocultando `token` con `replacer` e indentando con 2 espacios.
3. **Avanzado guiado — NDJSON parser:** Dado un texto con 3 líneas JSON separadas por `\n`, conviértelo en un arreglo de objetos ignorando líneas vacías o de espacios. En esta práctica cada registro debe ser un objeto; informa la línea si falla sintaxis o forma. A diferencia de este contrato, NDJSON en general también puede contener valores primitivos.

### Pistas progresivas

1. Un JSON sintácticamente válido no tiene que ser un objeto; comprueba el tipo de raíz y distingue resultado de error.
2. Usa JSON.parse con try/catch, Array.isArray, JSON.stringify con replacer y split por líneas.
3. Valida el tipo antes de parsear, rechaza null y arreglos, omite token de forma explícita; para NDJSON recorre las líneas con su índice original y descarta las que se queden vacías tras trim.
4. Comprueba los casos de la solución completa, incluyendo una raíz válida pero incompatible con el contrato.

### Solucionario

```js
// 1. Validador seguro
function parsearConfig(texto) {
  if (typeof texto !== 'string') return { ok: false, error: true, mensaje: 'Se requiere texto' }; // Evita coerción implícita.
  let data; // Guarda el valor parseado antes de validar su forma.
  try {
    data = JSON.parse(texto); // Comprueba la sintaxis y convierte los datos.
  } catch (err) {
    return { ok: false, error: true, mensaje: 'JSON inválido' }; // Diagnóstico de sintaxis.
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    return { ok: false, error: true, mensaje: 'Se requiere un objeto JSON' }; // Contrato de configuración.
  }
  return { ok: true, data }; // La forma es válida; aún puedes exigir campos concretos.
}

// 2. Limpieza de datos sensibles
const salida = JSON.stringify(
  { id: 7, email: 'a@b.com', token: 'abc', extra: undefined },
  (clave, valor) => (clave === 'token' ? undefined : valor),
  2
);

// 3. NDJSON parser
function parseNdjson(texto) {
  if (typeof texto !== 'string') throw new TypeError('Se requiere texto NDJSON'); // No convierte valores ajenos.
  const registros = []; // Acumula los objetos del ejemplo pequeño.
  texto.split(/\r?\n/).forEach((linea, indice) => { // Conserva el número de línea antes de filtrar.
    if (!linea.trim()) return; // Ignora líneas vacías o con espacios.
    const resultado = parsearConfig(linea); // Reutiliza el contrato de objeto.
    if (!resultado.ok) throw new Error(`Línea ${indice + 1}: ${resultado.mensaje}`); // Identifica el registro inválido.
    registros.push(resultado.data); // Añade el objeto válido en el orden original.
  });
  return registros; // Devuelve todos los registros si no hubo errores.
}
```

---

Resultados a comprobar: parsearConfig('{}') da ok true y data vacío; parsearConfig('null'), parsearConfig('[1]'), parsearConfig('3'), parsearConfig('{"x":}') y parsearConfig(undefined) dan ok false con diagnóstico. El objeto {"error":true} es válido y no se confunde con el fallo. La serialización intermedia conserva id y email; no incluye token ni extra. parseNdjson('{"a":1}\n  \n{"a":2}') produce dos objetos; si sustituyes la última línea por null, informa línea 3. Guarda el solucionario como `json-practica.cjs` y añade console.log o pruebas sobre los casos anteriores. No instala dependencias ni necesita MongoDB.

### Práctica semiguiada — Archivo de configuración local

Combina leerJson, guardarJson, parsearConfig y el ejemplo anterior: antes de guardar una nueva configuración, exige un nombre no vacío y un puerto entero entre 1 y 65535. Crea tú las entradas. Pista: trim, Number.isInteger, límites y try/catch al invocar la lectura/escritura; no sobrescribas el archivo original. Prueba un puerto válido, uno como cadena, 0, 65536 y texto corrupto. Entrega el archivo formateado y los diagnósticos. Solución esperada: guardar únicamente tras validar raíz y campos; para las otras entradas informa el error y no escribe. El reto de log autónomo: añade un contador por nivel al parser NDJSON sin perder el diagnóstico de línea, prueba una línea inválida y comprueba que no muestra un conteo parcial como éxito.

## ✅ Checklist de dominio del módulo

- [ ] Explicar las características principales de JSON y por qué no es un objeto JS literal.
- [ ] Identificar los 6 tipos válidos en JSON y detectar errores de sintaxis (comas finales, comillas simples, comentarios).
- [ ] Usar `JSON.parse()` dentro de `try/catch` y aplicar `reviver` para transformar tipos como `Date`.
- [ ] Usar `JSON.stringify()` con `replacer`, `space` y `.toJSON()` para formatear y filtrar datos sensibles.
- [ ] Prevenir trampas con `undefined`, `NaN`, `Map`/`Set`, `BigInt` y referencias circulares.
- [ ] Leer, escribir e importar archivos `.json` y `.ndjson` en Node.js.


---

## Hoja de Trucos (Cheatsheet) — JSON en Node.js

| Operación | Ejemplo |
| :--- | :--- |
| Parsear texto a objeto | `JSON.parse(str)` (siempre dentro de `try/catch`) |
| Serializar con formato | `JSON.stringify(obj, null, 2)` |
| Leer JSON síncrono/asíncrono | `JSON.parse(await fs.readFile('data.json', 'utf8'))` |
| Importar JSON en ESM | `import pkg from './package.json' with { type: 'json' };` |
| Clonar objeto seguro (Node 17+) | `structuredClone(obj)` (mejor que `JSON.parse(JSON.stringify(...))`) |

## Práctica de transferencia · Distinguir valores ausentes

**Requisitos previos.** Objetos y arreglos.

¿Cómo se representa undefined en un objeto y en una lista? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
console.log(JSON.stringify({ a: undefined, b: null }));
console.log(JSON.stringify([undefined, null]));
```

**Resultado esperado**

```text
{"b":null}
[null,null]
```

**Diagnóstico y variación.** La propiedad a se omite. La lista mantiene su longitud mediante null. Sustituye undefined por 0 y comprueba que el cero sí se conserva.


## Pedido de cuadernos · Paso 8 de 8

Conserva `total.mjs` y sustituye el contenido de `app.mjs` por este adaptador de entrada.

```js
import { total } from "./total.mjs";
// Simula el mensaje que más adelante podría llegar por HTTP.
const mensaje = '{"cantidad":3}';
try {
  // Primero verifica la sintaxis y luego las reglas del pedido.
  const pedido = JSON.parse(mensaje);
  const pesos = total(pedido?.cantidad);
  console.log(JSON.stringify({ pesos }));
} catch (error) {
  // Distingue errores de formato y de dominio. Propaga fallos imprevistos.
  if (error instanceof SyntaxError) console.error("JSON inválido");
  else if (error instanceof RangeError) console.error(error.message);
  else throw error;
  process.exitCode = 1;
}
```

Repite `npm start` después de cambiar únicamente el texto dentro de las comillas simples. En Git Bash consulta `echo $?` inmediatamente después.

| Mensaje | Salida del programa | Código |
|---|---|---|
| `{"cantidad":3}` | `{"pesos":10500}` | 0 |
| `{"cantidad":0}` | `{"pesos":0}` | 0 |
| `{"cantidad":"3"}` | Cantidad inválida | 1 |
| `{"cantidad":-1}` | Cantidad inválida | 1 |
| `{"cantidad":}` | JSON inválido | 1 |

**Reto.** Añade una segunda referencia de producto con precio diferente. Mantén la lectura de JSON fuera del cálculo. Entrega un pedido normal, uno vacío y uno con referencia desconocida. Explica qué función debe rechazar cada error y por qué.

## Principiante · Leer un pedido

JSON describe datos. La sintaxis correcta no garantiza que la cantidad sea utilizable.

### Ejercicio guiado

En pedido.json guarda {"cantidad":3}. Compara JSON.parse('{"cantidad":3}').cantidad con JSON.parse('{"cantidad":"3"}').cantidad usando typeof.

### Solución razonada

El primer resultado es number y el segundo string. Si falta la llave de cierre, el análisis falla antes de poder revisar el tipo.

### Reto autónomo

Entrega los tres casos y clasifica cada fallo como sintaxis o regla de negocio.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [Referencia JSON: análisis y serialización](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)
