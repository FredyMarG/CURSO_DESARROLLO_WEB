# GUÍA DE ESTUDIO — Módulo 15: Testing Nativo (`node:test` y `node:assert`)

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** Avanzado  
**Requisitos:** una rama LTS con soporte vigente (consulta M03), módulos M06, asincronía M09, archivos M10 y servicios HTTP M14 cuando se prueben rutas  
**Objetivo:** Dominar el corredor nativo de pruebas de Node.js (**`node:test`**) y las aserciones estrictas (**`node:assert/strict`**) para probar funciones síncronas, asíncronas, errores, archivos temporales aislados y *mocks* sin instalar dependencias externas.

---

## 1. ¿Por qué `node:test` y `node:assert/strict`?

En Node.js LTS 24 puedes comprobar comportamiento sin instalar Jest, Mocha ni Vitest. Son herramientas externas con usos propios, no requisitos de Node. El corredor nativo **`node:test`**:
- Descubre archivos de prueba, incluidos `*.test.js`, `*.test.cjs` y `*.test.mjs`. Puede ejecutar archivos en procesos separados con concurrencia configurable; los casos de un archivo no son concurrentes por defecto.
- Soporta *ES Modules*, `async/await` y `--watch` de fábrica.
- Se combina con **`node:assert/strict`**. `assert.equal` usa `Object.is`, sin convertir tipos (`1` y `'1'` son distintos), a diferencia de `==`. Tampoco es idéntico a `===`: `NaN` es igual a sí mismo para `Object.is`, y `0` y `-0` se distinguen.

```bash
node --test
node --test --watch
```

Trabaja en una carpeta de práctica nueva: `lab=$(mktemp -d)`, `cd "$lab"`. Para cada bloque JavaScript que importa `node:test` y declara sus propios casos, crea un archivo distinto con extensión `.test.mjs` (ES Modules sin modificar package.json) y ejecuta `node --test archivo.test.mjs`, sustituyendo archivo por el nombre elegido. Los bloques de tabla son ejemplos de firma, no programas completos. El modo watch repite pruebas al editar y se detiene con Ctrl+C. Inicia con un archivo y después prueba todos desde esa carpeta; no abras el corredor recursivo sobre todo el repositorio.

---

## 2. Aserciones esenciales con `node:assert/strict`

| Método | Qué comprueba | Ejemplo |
|---|---|---|
| `assert.equal(a, b)` | Igualdad mediante `Object.is` | `assert.equal(sumar(2, 3), 5)` |
| `assert.deepEqual(a, b)` | Igualdad profunda de objetos y arreglos | `assert.deepEqual(res, { ok: true })` |
| `assert.ok(valor)` | Que el valor sea *truthy* | `assert.ok(usuario.id)` |
| `assert.throws(fn, err)` | Que una función **síncrona** lance un error | `assert.throws(() => dividir(1, 0), /cero/)` |
| `assert.rejects(fn, err)` | Que una **promesa / async** sea rechazada | `await assert.rejects(() => crear(''), { code: 'validation' })` |

---

## 3. Suites (`describe`/`it`) y Hooks (`beforeEach`, `afterEach`, `t.after`)

Puedes organizar pruebas relacionadas con `describe()` e `it()`, y limpiar estado entre pruebas con *hooks*:

```js
import { describe, it, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

describe('Carrito de compras', () => {
  let items;
  beforeEach(() => { items = []; });

  it('agrega un producto correctamente', () => {
    items.push('Curso Node');
    assert.equal(items.length, 1);
  });
});
```

---

## 4. Pruebas aisladas con carpetas temporales (`mkdtemp` + `t.after`)

Nunca pruebes escritura de archivos sobre tu carpeta real de datos. Usa `os.tmpdir()` + `fs/promises.mkdtemp()` y registra la limpieza con `t.after()`: el hook devuelve la promesa de borrado y el corredor espera su finalización aunque una aserción falle. El cierre forzado del proceso, un fallo de disco o permisos pueden impedir la limpieza. No borres un directorio ajeno para compensarlo.

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('guarda y lee JSON en carpeta temporal aislada', async (t) => {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'test-node-'));
  t.after(() => rm(dir, { recursive: true, force: true }));

  const archivo = path.join(dir, 'datos.json');
  await writeFile(archivo, JSON.stringify({ ok: true }), 'utf8');
  const leido = JSON.parse(await readFile(archivo, 'utf8'));
  assert.deepEqual(leido, { ok: true });
});
```

---

## 5. *Mocks* y espías nativos con `t.mock`

Una dependencia inyectada permite probar una regla sin ejecutar su efecto externo. Usa `t.mock.fn()` como espía/sustituto cuando necesites observar argumentos y llamadas; si entregas una implementación, esa implementación sí se ejecuta. `t.mock.timers` simula APIs de tiempo seleccionadas, no conexiones HTTP ni el tiempo físico. El contexto de prueba restaura sus mocks al finalizar.

```js
import test from 'node:test';
import assert from 'node:assert/strict';

test('espía llamadas con t.mock.fn()', (t) => {
  const notificar = t.mock.fn((email) => `Enviado a ${email}`);
  notificar('ana@curso.dev');

  assert.equal(notificar.mock.callCount(), 1);
  assert.deepEqual(notificar.mock.calls[0].arguments, ['ana@curso.dev']);
});
```

---

## 6. Buenas prácticas de testing (Patrón AAA)

1. **AAA (*Arrange – Act – Assert*):** prepara datos, ejecuta la función y verifica el resultado.
2. **Pruebas independientes:** ninguna prueba debe depender de que otra haya corrido antes.
3. **Prueba casos límite:** cadenas vacías, `null`, IDs inexistentes y errores esperados (`assert.rejects`).
4. **Cobertura integrada (experimental en Node 24):** ejecuta `node --test --experimental-test-coverage` para observar líneas, ramas y funciones ejecutadas; normalmente no incluye los propios archivos de pruebas. No mide por sí sola si las aserciones detectan fallos de la regla.

---

## 7. Diagrama del ciclo AAA

```mermaid
flowchart LR
    A["Arrange<br/>Preparar entradas y entorno temporal"] --> B["Act<br/>Ejecutar la función o endpoint"]
    B --> C["Assert<br/>Comprobar resultado o error esperado"]
    C --> D["Teardown (t.after)<br/>Limpiar archivos y mocks"]
```

---

## 8. Ejercicios

Intenta los tres casos antes de consultar el bloque de solución. Evalúa qué observa cada aserción y justifica por qué un mock no confirma la entrega de un correo real.

1. Escribe una prueba para `sumar(a, b)` usando `assert.equal()`.
2. Escribe una prueba con `assert.rejects()` para verificar que `buscarPorId('')` rechaza con `TypeError`.
3. Crea un mock con `t.mock.fn()` y comprueba que se llamó exactamente 2 veces.

### Solucionario de los tres ejercicios

Guarda como `ejercicios.test.mjs` y ejecuta `node --test ejercicios.test.mjs`. Deben pasar tres casos. Comenta la segunda llamada del espía: la última prueba debe fallar; restaura la llamada. El patrón AAA separa el dato, la ejecución y la comprobación.

```js
import test from 'node:test';
import assert from 'node:assert/strict';

const sumar = (a, b) => a + b;
async function buscarPorId(id) {
  if (!id) throw new TypeError('ID obligatorio');
  return { id };
}

test('1. sumar devuelve la suma exacta', () => {
  assert.equal(sumar(4, 6), 10);
});

test('2. buscarPorId rechaza ID vacío', async () => {
  await assert.rejects(() => buscarPorId(''), TypeError);
});

test('3. mock cuenta 2 llamadas', (t) => {
  const log = t.mock.fn();
  log('a'); log('b');
  assert.equal(log.mock.callCount(), 2);
});
```

---

## Laboratorio nativo · Del fallo controlado a una integración HTTP

**Nivel y prerrequisitos:** M06 módulos, M09 async/await y errores, M10 archivos; M12 eventos y M14 HTTP nativo para la segunda parte. No necesita Express, TypeScript, Jest ni base de datos. Un puerto loopback local requiere permiso del sistema, no acceso a Internet. La miniatura del navegador en la presentación es un modelo síncrono de AAA, no Node real.

**Objetivos:** separar una prueba unitaria de una de integración, diagnosticar una aserción fallida, verificar los límites temporales y restaurar los recursos de cada prueba. Una analogía: comprobar una válvula en una mesa de trabajo es unitario; comprobar la válvula conectada a la tubería es integración. No es lo mismo que comprobar todo el sistema en producción.

1. Crea una carpeta temporal nueva con `lab=$(mktemp -d)` y `cd "$lab"` en Git Bash.
2. Practica los contratos en el [ejercicio 03](../../Ejercicios/Avanzado/03-pruebas-validacion/index.html); descarga la solución y las pruebas juntas solo después de resolverlo. Ejecuta `node --test solucion.test.cjs`. Predice qué ocurre si se acepta -1, cambia únicamente tu copia y restaura. El estado de salida se consulta inmediatamente con `echo $?`: 0 si no hay fallos, distinto de cero si los hay.
3. Construye una API nativa con dos rutas: GET /salud debe devolver 200 y JSON con ok true; una ruta inexistente devuelve 404 y un mensaje JSON. Cada prueba crea su servidor, pide un puerto al sistema y registra el cierre. Distingue error de red (promesa rechazada) y respuesta HTTP 404 (promesa resuelta).
4. Diseña dos casos AAA. Comprueba cabecera, estado y datos donde corresponda. No uses un puerto fijo ni un servidor externo; no introduzcas una espera arbitraria, espera listening.

### Ayudas en cuatro niveles (consulta de menos a más)

1. Conceptual: una prueba válida debe detectar también una salida errónea, no solo que se ejecutó el código.
2. Herramienta: usa createServer, once, fetch, assert.equal, assert.deepEqual y t.after; el puerto 0 delega su selección al sistema.
3. Procedimiento: crea la instancia, registra el cierre, espera listening, obtiene address().port, realiza la petición y consume el JSON; compara el contrato antes de cerrar.
4. Solución razonada: consulta el código siguiente solo tras plantear ambos casos. Se usa loopback y un límite temporal en fetch; la limpieza devuelve una promesa para que el corredor espere. El 404 es un resultado HTTP esperado, no una excepción de red.

### Solución de integración

Guarda como `salud.test.mjs`. Es el mismo ejemplo que puedes copiar de la presentación.

```js
// Propósito: verificar una API real únicamente en loopback, sin servicios externos.
import test from 'node:test'; // Ejecutor de casos.
import assert from 'node:assert/strict'; // Comprobaciones estrictas.
import { createServer } from 'node:http'; // Servidor de M14.
import { once } from 'node:events'; // Espera el evento listening.

async function arrancar(t) {
  const servidor = createServer((req, res) => {
    const encontrado = req.method === 'GET' && req.url === '/salud';
    const estado = encontrado ? 200 : 404; // Contrato HTTP observable.
    res.writeHead(estado, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(encontrado ? { ok: true } : { error: 'No encontrada' }));
  });
  servidor.listen(0, '127.0.0.1'); // El sistema asigna un puerto libre local.
  t.after(() => new Promise((resolve, reject) => {
    servidor.close(error => error ? reject(error) : resolve()); // Espera el cierre.
  }));
  await once(servidor, 'listening'); // No hay peticiones antes de escuchar.
  return 'http://127.0.0.1:' + servidor.address().port; // Puerto real asignado.
}
test('GET /salud devuelve estado y JSON', async t => {
  const base = await arrancar(t); // Arrange: instancia independiente.
  const res = await fetch(base + '/salud', { signal: AbortSignal.timeout(5000) }); // Act.
  assert.equal(res.status, 200); // Assert: estado, formato y cuerpo.
  assert.match(res.headers.get('content-type'), /^application\/json/);
  assert.deepEqual(await res.json(), { ok: true });
});
test('ruta ausente devuelve 404', async t => {
  const base = await arrancar(t); // Su propio puerto y estado.
  const res = await fetch(base + '/ausente', { signal: AbortSignal.timeout(5000) });
  assert.equal(res.status, 404); // fetch no rechaza por una respuesta 404.
  assert.deepEqual(await res.json(), { error: 'No encontrada' });
});
```

Ejecuta:

```bash
node --test salud.test.mjs
echo $?
```

**Verificación:** dos pruebas aprobadas y código de salida 0. En una copia cambia el estado 200 a 201; debe fallar el primer caso, no el segundo, y devolver código distinto de 0. Restaura y ejecuta otra vez. Un error EADDRINUSE indica un conflicto de escucha si has reemplazado el puerto 0 por uno fijo; vuelve al puerto dinámico. Un timeout indica que no se completó la petición, no que el servidor respondió 404.

### Tiempo virtual y cobertura

Guarda el siguiente fragmento como `tiempo.test.mjs`, ejecuta `node --test tiempo.test.mjs`. Verifica justo antes y al llegar al límite; no se espera un minuto real.

```js
// Propósito: verificar el instante de expiración sin esperar un minuto real.
import test from 'node:test';
import assert from 'node:assert/strict';

test('expira el token tras 60s al instante', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] }); // Solo simula este temporizador.
  let expirado = false; // Estado antes del vencimiento.
  setTimeout(() => { expirado = true; }, 60_000); // Programa la transición.
  t.mock.timers.tick(59_999); // Avanza hasta justo antes del límite.
  assert.equal(expirado, false); // Todavía no debe cambiar.
  t.mock.timers.tick(1); // Alcanza 60 segundos virtuales; no mide latencia real.
  assert.equal(expirado, true); // Verifica la transición.
});
```

El contexto restaura los temporizadores simulados. La API de Node 24 no intercepta las funciones desestructuradas importadas de node:timers; este ejemplo usa setTimeout global. Además de comprobar errores, usa la cobertura para identificar casos posiblemente olvidados, no para afirmar calidad por el porcentaje.

### Evaluación y transferencia

- Reto semiguiado: añade un caso para un método distinto de GET sobre /salud. Describe el contrato antes de modificarlo; si decides devolver 405, adapta el servidor y comprueba también Allow. No exijas 405 para una ruta inexistente.
- Reto autónomo: diseña un servicio de consulta para un recurso conocido y uno ausente, con dos pruebas independientes. Entrega el contrato, el código, la ejecución verde, una mutación que provoque fallo y la restauración. Compara con un mock de fetch y explica por qué este último no prueba la comunicación HTTP real.
- Criterios: preparación aislada, resultado normal y error observado, prueba que detecta la regresión, recursos cerrados, justificación de la capa probada. Una prueba verde no acredita por sí sola dominio. Tras M17, continúa con el [laboratorio de salud y disponibilidad](../../Laboratorios/Avanzado/03-salud-y-disponibilidad/index.html).

## ✅ Checklist de dominio del módulo

- [ ] Ejecutar pruebas con `node --test` y `node --test --watch`.
- [ ] Elegir entre `assert.equal`, `assert.deepEqual`, `assert.throws` y `assert.rejects`.
- [ ] Organizar pruebas con `describe`/`it` y limpiar recursos con `beforeEach` / `t.after()`.
- [ ] Aislar pruebas de archivos con `mkdtemp()` y `os.tmpdir()`.
- [ ] Simular y verificar llamadas con `t.mock.fn()`.
- [ ] Explicar diferencia entre unidad e integración, detectar una mutación, comprobar una API local y cerrar el servidor.
- [ ] Interpretar el límite temporal y la cobertura sin confundirlos con dominio.


---

## Mocks y Cobertura de Código Nativa

El corredor nativo `node:test` incluye mocks y reporte de cobertura sin instalar Jest ni Vitest:

```js
import test from 'node:test';
import assert from 'node:assert/strict';

test('llama al callback con el usuario', (t) => {
  const notificar = t.mock.fn();
  notificar('ana@dev.com');
  assert.equal(notificar.mock.callCount(), 1);
  assert.deepEqual(notificar.mock.calls[0].arguments, ['ana@dev.com']);
});
```

```bash
# Ejecutar tests con cobertura nativa en terminal
node --test --experimental-test-coverage
```

---

## ❌ Errores Comunes en Testing

1. **Testear detalles internos de implementación:** Acopla los tests al código privado y rompe al refactorizar; testea entradas, salidas y comportamiento observable.
2. **Compartir estado mutable entre tests:** Hace que un test pase solo y falle en grupo; usa `beforeEach()` para reiniciar estado.
3. **Olvidar `await` en tests asíncronos:** El test termina en verde antes de que la promesa se rechace.
4. **No limpiar mocks o timers externos al contexto:** los creados con `t.mock` se restauran al finalizar el caso; si empleas un objeto mock global, registra su restauración. No confundas el reloj virtual con la latencia real.

---

## Hoja de Trucos (Cheatsheet) — `node:test` & `node:assert`

| API / Comando | Uso |
| :--- | :--- |
| `node --test` | Descubre archivos de pruebas según las reglas del corredor; usa un nombre explícito para aislar una suite |
| `describe` / `it` / `test` | Agrupa y define casos de prueba |
| `beforeEach` / `afterEach` | Prepara y limpia estado por cada test |
| `assert.strictEqual(a, b)` | Igualdad estricta mediante `Object.is` (distingue `+0` y `-0`, y considera igual `NaN` a sí mismo) |
| `assert.deepStrictEqual(a, b)` | Compara objetos y arrays en profundidad |
| `assert.rejects(fn, /err/)` | Verifica que una función asíncrona rechace |
| `t.mock.fn(impl)` | Crea un espía/mock nativo con historial de llamadas |

## Práctica de transferencia · Probar los límites de una regla

**Requisitos previos.** Funciones y errores.

¿Qué caso detecta el cambio de >= a >? Anota tu predicción. En una carpeta de práctica guarda el ejemplo como `prueba.mjs` y ejecuta `node prueba.mjs` sin argumentos.

```js
import assert from "node:assert/strict";
const admite = n => Number.isInteger(n) && n >= 0;
assert.equal(admite(0), true);
assert.equal(admite(-1), false);
console.log("dos casos aprobados");
```

**Resultado esperado**

```text
dos casos aprobados
```

**Diagnóstico y variación.** El cero distingue las dos reglas. Introduce el cambio, identifica la aserción fallida y restaura la función. Agrega una tercera aserción para 0.5.

## Ampliación complementaria · Diseño por contratos

El núcleo de este módulo es `node:test` y `node:assert/strict`; no necesitas instalar Jest, Express, TypeScript ni motores de bases de datos para aprenderlo. Antes de la extensión, ejecuta las pruebas nativas del gestor desde la raíz del repositorio: `node --test NODE/Proyectos/Tareas/tests/tareas.test.js NODE/Proyectos/Tareas/pedidos/repositorio.test.js`. El gestor usa JavaScript y los adaptadores locales; explica primero las decisiones del dominio, los límites y la persistencia en memoria o JSON.

La extensión siguiente es práctica avanzada opcional. Reutiliza el contrato ya estudiado, en otra implementación. Si aún no conoces los tipos o HTTP, no necesitas escribir esa extensión para terminar el núcleo de Node.js.

Una prueba de comportamiento debe sobrevivir al cambio del repositorio. La interfaz de TypeScript describe la forma del contrato y Jest comprueba el comportamiento observable.

### Ejercicio guiado

En la extensión de pedidos ejecuta npm ci y npm test. Lee pedidos.test.ts. Cambia el límite superior en una copia de pedidos.ts de 50 a 49. Repite y restaura el límite.

### Solución razonada

Falla la prueba de dos entregas de 50. Compilar no detecta ese error de negocio. Con la regla restaurada ambas entregas producen un solo pedido.

### Reto autónomo

Añade un caso en el que insertar rechace la promesa y comprueba que no se devuelva éxito.

## Proyecto complementario avanzado — Pedidos con TypeScript, Jest y Express

### Antes de ejecutar: distinguir las herramientas

| Herramienta | Qué aporta | Prerrequisito y comparación |
|---|---|---|
| Node.js | Runtime que ejecuta JavaScript y ofrece APIs de servidor | JavaScript, módulos, asincronía y archivos (01–12). |
| Express | Framework externo sobre HTTP que organiza rutas y middleware | Construir primero una API con `node:http` (14); comparar método, ruta, cuerpo y estado. |
| TypeScript | Lenguaje que añade comprobaciones de tipos sobre JavaScript | Funciones, objetos, módulos y contratos. `type` describe un dato; `interface` describe operaciones; al compilar, esas declaraciones no verifican por sí solas la entrada recibida. |
| Jest | Ejecutor externo de pruebas | Dominar primero `node:test` y `node:assert/strict` (15). |
| PostgreSQL / Prisma | Motor relacional / herramienta de acceso a datos | Entender tabla, fila, clave primaria, `INSERT`, `SELECT`, unicidad y transacciones antes de conectar el adaptador. |
| MongoDB / Mongoose | Motor documental / biblioteca de modelado y acceso | Entender colección, documento, `_id`, consulta y unicidad antes de conectar el adaptador. |

**Predicción de tipos:** una firma como `cantidad: number` permite comprobar llamadas en código TypeScript, pero el texto JSON de una petición puede contener `"3"` (cadena). El código de esta extensión recibe `cantidad: unknown` y valida el tipo antes de escribir. Predice e intenta `Number.isInteger(3)` y `Number.isInteger('3')` con Node nativo: se obtienen `true` y `false`. La validación del dato en ejecución sigue siendo necesaria.

La ruta básica no cambia: primero reproduce las pruebas nativas, luego compara el mismo concepto en esta extensión; si eliges persistencia externa, estudia los modelos de la sección 4 antes de ejecutar los adaptadores. No se requiere instalar ambos motores ni demostrar dominio de otros cursos.

Trabaja con Node 24 en NODE/Proyectos/Tareas/extension desde la raíz del repositorio. El navegador de GitHub Pages muestra el material. El servidor se ejecuta en tu equipo.

### 1. Del dominio al transporte

Piensa en el número de un recibo. Si la caja registró una venta y después se cortó la conexión, repetir el mismo recibo debe recuperar la venta original. Cambiar la cantidad con ese número crea un conflicto. El límite de 50 unidades pertenece a la regla de negocio.

Cliente → middleware JSON → ruta PUT → registrar → interfaz Repositorio → memoria

En pedidos.ts, crearPedido valida la cantidad y fija el importe. registrar decide si el pedido se puede guardar. En servidor.ts, la ruta traduce la decisión a HTTP. Ejecuta primero las pruebas de pedidos.test.ts y después busca en qué archivo se toma cada decisión.

#### Diseño guiado por el dominio (DDD)

El catálogo llama producto al artículo disponible. Ventas llama pedido al compromiso de compra. Aunque ambos mencionan un precio, cambiar el catálogo mañana no debería modificar el importe ya acordado. El pedido conserva su identidad por id. Dos pedidos de tres cuadernos pueden tener el mismo importe sin ser el mismo pedido.

**Predicción.** Un recibo anterior contiene tres unidades por 9000. Hoy la unidad cuesta 3500. Llega otra vez la misma petición. Antes de ejecutar la prueba de precio original, elige entre 9000 y 10500 y justifica tu respuesta.

**Solución.** El cálculo actual produce 10500 para un pedido nuevo. Si la clave existe y coincide la cantidad, registrar recupera el documento anterior con 9000. Cambiar la cantidad bajo la misma clave devuelve conflicto. El límite de 50 unidades es una regla de este ejercicio. Una venta real con varios productos tendría que comparar también los artículos y otras condiciones pactadas.

#### Clean Architecture y Repository Pattern

La interfaz Repositorio declara las operaciones requeridas por registrar. memoria.ts aporta una implementación con Map y almacenes.ts contiene los adaptadores de Prisma y Mongoose. La función iniciar de servidor.ts elige el adaptador y lo pasa como argumento. Esa entrega explícita es la inyección de dependencias. Los tipos del dominio se pueden compilar sin importar Express.

| Decisión | Archivo | Evidencia |
| --- | --- | --- |
| Aceptar cantidades de 1 a 50 | pedidos.ts | 0, 51 y texto no producen escrituras |
| Garantizar una sola alta por clave | memoria.ts o almacenes.ts | Dos altas simultáneas producen creado y repetido |
| Interpretar un reintento | pedidos.ts | Se conserva el importe anterior |
| Traducir resultados a HTTP | servidor.ts | creado 201, repetido 200, conflicto 409, inválido 400 |

**Ejercicio de transferencia.** Antes de abrir comprobar.ts, diseña un consumidor de consola para registrar. Imprime el total al crear o repetir. Devuelve un código de salida distinto de cero ante conflicto. Si falla insertar, evita imprimir una confirmación.

**Pista.** El consumidor solo necesita observar resultado.tipo. En el caso de un error de conexión se rechaza la promesa antes de obtener un resultado.

**Solución de referencia.** En la carpeta de la extensión, tras npm test, guarda este ejemplo como cliente.cjs y ejecuta node cliente.cjs.

```js
const { registrar } = require('./dist/pedidos.js');
const { memoria } = require('./dist/memoria.js');
async function ejecutar() {
  const repo = memoria();
  for (const cantidad of [3, 3, 4]) {
    const resultado = await registrar(repo, 'recibo', cantidad);
    if ('pedido' in resultado) console.log(resultado.tipo, resultado.pedido.total);
    else {
      console.error(resultado.tipo);
      process.exitCode = 1;
    }
  }
}
ejecutar().catch(() => {
  console.error('No fue posible confirmar el pedido');
  process.exitCode = 1;
});
```

Comprueba creado 10500, repetido 10500 y conflicto. En Git Bash consulta echo $? justo después de ejecutar el programa. Debe ser 1. Explica qué puedes reutilizar al sustituir la consola por HTTP.

### 2. Ejecutar y observar

En Git Bash, desde la raíz del repositorio:

```bash
cd NODE/Proyectos/Tareas/extension
npm ci
npm test
unset MOTOR CLAVE_AULA
npm start
```

El compilador verifica tipos y escribe dist. Jest ejecuta el JavaScript compilado. `unset MOTOR CLAVE_AULA` selecciona la demostración por defecto en memoria, sin credenciales; no uses esta configuración en un servicio publicado. El servidor escucha solo en tu equipo. Abre otra terminal y ejecuta:

```bash
curl -i -X PUT http://127.0.0.1:3030/pedidos/demo -H 'Content-Type: application/json' -d '{"cantidad":3}'
curl -i http://127.0.0.1:3030/pedidos/demo
```

Repite el PUT sin cambios y después con 4. Debes ver 201, 200 en la consulta, 200 en el reintento y 409 al cambiar la cantidad. El importe sigue en 10500. Detén con Ctrl+C.

### 3. Laboratorio de fallos

Envía la cantidad entre comillas. Aunque TypeScript compile, los datos recibidos son desconocidos hasta validarlos. Espera 400. Retira la cabecera JSON y espera 415. Compara una clave inexistente (404) con una operación de almacenamiento rechazada (500). Inyecta un repositorio cuya función insertar lance un error. El middleware final debe ocultar los detalles internos.

### 4. Persistencia relacional y documental (complementaria)

Una tabla organiza datos por filas y columnas con restricciones; una colección contiene documentos con campos. Ambos ejemplos conservan el mismo contrato del dominio, pero no son el mismo modelo ni usan el mismo lenguaje de consulta. Primero interpreta o ejecuta los siguientes comandos nativos del motor en un entorno de práctica y predice la segunda inserción. Solo después compara las operaciones del adaptador en `almacenes.ts`: no hace falta memorizar Prisma o Mongoose para comprender la regla de unicidad.

Diseño para practicar en bases desechables independientes. La configuración inicial utiliza memoria. La guía de Autenticación y JWT incluye los dos adaptadores ejecutables. Estos fragmentos no instalan motores ni cambian su configuración.

En PostgreSQL, modela el identificador como clave primaria. La exclusión la garantiza la base incluso si dos procesos reciben el mismo pedido. Usa parámetros del controlador para los valores.

```sql
CREATE TABLE pedidos (
  id varchar(40) PRIMARY KEY,
  cantidad integer NOT NULL CHECK (cantidad BETWEEN 1 AND 50),
  total integer NOT NULL CHECK (total = cantidad * 3500)
);
INSERT INTO pedidos (id,cantidad,total) VALUES ('demo',3,10500)
ON CONFLICT (id) DO NOTHING RETURNING id;
SELECT cantidad,total FROM pedidos WHERE id = 'demo';
```

Repite la inserción. La segunda vez no devuelve una fila nueva. Con Prisma mapea id como @id, conserva las restricciones en la migración y distingue el error de clave única de un fallo de conexión. Si además se descuenta inventario, registra ambos cambios en una transacción y comprueba el stock antes de confirmar.

En MongoDB usa una colección de prueba y conserva el identificador como _id. En mongosh:

```js
db.pedidos.updateOne({_id:'demo'},{$setOnInsert:{cantidad:3,total:10500}},{upsert:true})
db.pedidos.findOne({_id:'demo'})
```

La primera operación inserta y la segunda ejecución encuentra un documento existente. Compara la cantidad almacenada antes de aceptar la repetición. Con Mongoose declara _id como String, cantidad con límites y validación de entero, y activa runValidators en actualizaciones. Comprueba el contrato desde dos clientes. Si el proceso se reinicia y conserva el pedido, explica dónde vive el estado.

### 5. Diseño de entrega de eventos

En una copia del proyecto, modela un evento pedido.creado con identificador propio. Guarda pedido y evento en la misma transacción. Un trabajador toma el evento de la cola y envía un correo de prueba. Si falla, registra el intento, limita los reintentos y conserva los fallos agotados. Un cron puede recoger trabajos vencidos. Dos trabajadores no deben reservar el mismo trabajo a la vez.

Un webhook recibe notificaciones HTTP de otro servicio. Valida su origen con el mecanismo oficial del proveedor y deduplica por identificador antes de producir efectos. Un WebSocket puede avisar al navegador conectado. Tras reconectar, recupera el estado por GET. Para adjuntar comprobantes, limita tamaño, valida contenido, asigna nombres internos y verifica el permiso al descargar.

**Reto de diseño.** El proveedor aceptó el correo y el trabajador se detuvo antes de registrar la confirmación. ¿Basta con una cola? No. Si el proveedor admite idempotencia, reutiliza la clave del evento. En caso contrario, concilia el estado antes de repetir el envío. Simula con un registro local de identificadores sin enviar correo real.

### 6. Entrega y evaluación

Presenta las cuatro respuestas HTTP, una prueba que falle al romper el límite, el resultado tras restaurarlo y un diagrama del almacenamiento elegido. Diferencia resultados ejecutados de diseños pendientes de integración. Antes de desplegar necesitarás identidad verificada, permisos, persistencia, configuración separada y una prueba de recuperación. La siguiente práctica incorpora permisos y almacenamiento para ensayos locales. No se ha desplegado en producción.

## Referencias oficiales de consulta

Estas fuentes complementan el material local; no se requiere conexión para leer la guía ni resolver sus ejercicios offline. Consulta la versión de Node.js usada en tu práctica.

- [Ejecutor nativo de pruebas y mock timers](https://nodejs.org/docs/latest-v24.x/api/test.html)
- [HTTP: apertura y cierre del servidor](https://nodejs.org/docs/latest-v24.x/api/http.html)
- [Eventos: once](https://nodejs.org/docs/latest-v24.x/api/events.html)
- [Aserciones](https://nodejs.org/docs/latest-v24.x/api/assert.html)
