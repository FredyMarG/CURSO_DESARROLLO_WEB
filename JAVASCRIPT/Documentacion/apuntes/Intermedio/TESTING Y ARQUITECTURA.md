# GUÍA DE ESTUDIO — Testing de Funciones, Debounce y AbortController

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Avanzado  
**Prerrequisitos:** Funciones (M12), Try/catch (M22), Temporizadores (M31), Promesas (M33), Async/Await (M34) y Fetch (M37).  
**Objetivo:** Evitar condiciones de carrera en búsquedas asíncronas mediante `debounce` y `AbortController`, y verificar la lógica de negocio con pruebas unitarias deterministas y fixtures locales sin depender de red externa.

## 1. ¿Por qué fallan las búsquedas sin control?

Cuando el usuario escribe `"Bat"` (petición lenta) y enseguida `"Matrix"` (petición rápida), la respuesta lenta de `"Bat"` puede llegar **después** que `"Matrix"` y sobrescribir la interfaz con datos obsoletos. Esta falla se conoce como **condición de carrera (*race condition*)**.

## 2. Solución combinada: `debounce` + `AbortController`

- **`debounce(fn, espera)`:** retrasa el inicio de una consulta hasta que el usuario deja de escribir durante `espera` ms.
- **`AbortController`:** solicita la cancelación de la petición anterior en cuanto cambia la entrada, incluso antes de que termine el período de espera.
- **Identidad de consulta:** un contador se incrementa con cada cambio, incluso si el texto queda vacío. Solo la versión vigente puede publicar resultados o errores. La cancelación por sí sola no ofrece esa garantía cuando una operación ya terminó o no coopera con la señal.

### Ejemplo reutilizable

La función recibe sus dependencias: así puede trabajar con `fetch` real desde el navegador o con funciones simuladas desde Node.js.

```javascript
function crearBuscador({ solicitar, mostrar, mostrarError, espera = 250,
  programar = setTimeout, cancelar = clearTimeout }) {
  let version = 0; // Identifica el texto más reciente, incluso durante el debounce.
  let temporizador = null; // Conserva la tarea pendiente para poder cancelarla.
  let controlador = null; // Conserva el controlador de la solicitud en curso.

  return function cambiarConsulta(valor) {
    const consulta = String(valor ?? '').trim(); // Normaliza el texto de entrada.
    const actual = ++version; // Invalida inmediatamente todas las consultas anteriores.
    if (temporizador !== null) cancelar(temporizador); // Evita iniciar una búsqueda obsoleta.
    temporizador = null; // Restablece la referencia al temporizador.
    controlador?.abort(); // Cancela la solicitud en curso, aunque todavía no haya nueva petición.
    controlador = null; // Libera la referencia al controlador anterior.
    if (!consulta) { // Una entrada vacía también invalida el trabajo anterior.
      mostrar([]); // Limpia la interfaz sin consultar el servidor.
      return; // Termina sin programar una búsqueda para texto vacío.
    }

    temporizador = programar(async () => { // Espera a que el usuario deje de escribir.
      temporizador = null; // La tarea programada ya empezó.
      const propio = new AbortController(); // Cada solicitud conserva su propio controlador.
      controlador = propio; // Permite cancelar esta solicitud con la siguiente entrada.
      try {
        const resultados = await solicitar(consulta, propio.signal); // Espera respuesta y datos.
        if (actual === version && !propio.signal.aborted) mostrar(resultados); // Solo publica datos vigentes.
      } catch (error) {
        if (actual === version && !propio.signal.aborted && error.name !== 'AbortError') {
          mostrarError(error); // Solo comunica fallos de la consulta vigente.
        }
      } finally {
        if (controlador === propio) controlador = null; // Una respuesta antigua no borra el controlador nuevo.
      }
    }, espera); // El tiempo de espera controla la frecuencia, no la identidad de la consulta.
  };
}
```

En una aplicación, conecta el evento `input` directamente con `cambiarConsulta` (no retrases la invalidación). La función `solicitar` puede usar el siguiente adaptador; `/api` es una ruta de ejemplo que debes implementar o sustituir por un servidor propio.

```javascript
async function solicitar(consulta, signal) {
  const res = await fetch(`/api?q=${encodeURIComponent(consulta)}`, { signal }); // Codifica el texto y vincula la cancelación.
  if (!res.ok) throw new Error(`HTTP ${res.status}`); // Convierte una respuesta HTTP fallida en error controlado.
  return await res.json(); // Procesa los datos antes de comprobar su vigencia.
}
```

Si escribes «Bat», luego «Matrix» y finalmente borras el campo, la versión cambia tres veces. Aunque el servidor entregue la respuesta de «Bat» después del borrado, su versión es antigua: no puede volver a llenar la pantalla.


## 3. Pruebas unitarias deterministas (`node --test`)

Para que una función sea fácil de probar, separa el cálculo puro de la interfaz DOM y cubre siempre cuatro escenarios:
1. **Entrada vacía o nula:** `""`, `[]`, `null`.
2. **Caso normal:** datos válidos con resultado esperado verificable.
3. **Error controlado:** `!res.ok` (`HTTP 404/500`), JSON corrupto o tipo inválido.
4. **Casos límite:** división por cero, fechas límite, caracteres especiales en `encodeURIComponent`.

### Práctica determinista: respuesta antigua durante el debounce

Guarda la función `crearBuscador` en `buscador.cjs` y añade al final `module.exports = { crearBuscador };`. Guarda el siguiente archivo como `buscador.test.cjs` y ejecuta `node --test buscador.test.cjs` desde Git Bash. El temporizador y la red son simulados: no se necesita servidor ni conexión.

```javascript
const { test } = require('node:test'); // Importa el corredor de pruebas nativo.
const assert = require('node:assert/strict'); // Compara valores sin coerción.
const { crearBuscador } = require('./buscador.cjs'); // Importa la función que se va a probar.

test('la respuesta anterior no aparece durante el debounce', async () => {
  const tareas = new Map(); // Conserva temporizadores simulados por identificador.
  const resultados = []; // Registra exclusivamente las publicaciones de la interfaz.
  const solicitudes = []; // Permite resolver manualmente las consultas.
  let id = 0; // Genera claves únicas para los temporizadores.
  const cambiar = crearBuscador({
    solicitar: (texto, signal) => new Promise(resolve => {
      solicitudes.push({ texto, signal, resolve }); // Simula una petición que puede terminar tarde.
    }),
    mostrar: datos => resultados.push(datos), // Registra cada resultado publicado.
    mostrarError: error => assert.fail(error.message), // Ningún error es esperado en este caso.
    programar: fn => { tareas.set(++id, fn); return id; }, // Guarda una tarea en vez de esperar tiempo real.
    cancelar: clave => tareas.delete(clave) // Elimina una tarea cancelada.
  });
  cambiar('Bat'); // Programa la búsqueda inicial.
  const [clave, ejecutar] = tareas.entries().next().value; // Recupera el temporizador programado.
  tareas.delete(clave); // Simula que el temporizador salió de la cola.
  const primera = ejecutar(); // Inicia la solicitud pendiente.
  cambiar('Matrix'); // Invalida «Bat» sin iniciar aún «Matrix».
  assert.equal(solicitudes[0].signal.aborted, true); // Verifica cancelación inmediata.
  solicitudes[0].resolve(['Bat']); // Simula una respuesta que no respetó la cancelación.
  await primera; // Espera que termine la lógica de la consulta antigua.
  assert.deepEqual(resultados, []); // Prueba que no alteró la interfaz.
});
```

**Retos de ampliación:** verifica también que una consulta vacía limpia los resultados, que el debounce descarta el temporizador anterior, que una respuesta antigua no reemplaza una nueva, que un error obsoleto no se muestra y que un fallo HTTP vigente sí se informa. Incluye una cancelación intencional con `AbortError`.

## 4. Errores frecuentes y buenas prácticas

- **Error frecuente:** mostrar `AbortError` como un error rojo al usuario cuando la cancelación fue provocada por escribir más rápido.
- **Error frecuente:** probar solo el "camino feliz" ignorando respuestas vacías o errores HTTP.
- **Buena práctica:** usa fixtures JSON locales o funciones inyectadas para probar sin depender de Internet.

- **Error frecuente:** cancelar únicamente al iniciar la nueva petición. Durante el debounce la anterior podría publicar datos. Invalida desde el evento de entrada.
- **Error frecuente:** permitir que el bloque `finally` de una solicitud antigua borre el controlador de otra. Compara la identidad del controlador antes de limpiarlo.

## 5. Autoevaluación rápida

1. ¿Qué propiedad de `err` distingue una cancelación de `AbortController` frente a un fallo de red? (`err.name === 'AbortError'`).
2. ¿Por qué `debounce` por sí solo no elimina todas las condiciones de carrera? (Porque dos búsquedas espaciadas pueden seguir superponiéndose si la primera tarda más en responder).

3. ¿Qué ocurre si el usuario borra la consulta antes de recibir una respuesta? (Se incrementa la versión, se cancela el trabajo pendiente y se limpia la interfaz; la respuesta antigua queda descartada).

## Referencias oficiales

- MDN Web Docs: `AbortController`, `AbortSignal`, `fetch()`, `Window.setTimeout()`.
- Node.js Documentation: Test runner (`node:test`) y `node:assert/strict`.

## Práctica de diagnóstico

**Prerrequisitos.** Funciones y excepciones.

Usa la función total definida en la extensión M60 de esta guía: prueba total(3, () => 7) y luego un proveedor que lanza Error.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Espera 21 y la propagación del error. Comprueba por separado la conexión al proveedor real.

## Extensión avanzada M60 — Pruebas de comportamiento y dependencias

**Objetivos y prerrequisitos.** Funciones, excepciones, números, módulos (M59). Define un contrato antes de programar, distingue caso normal, límite, excepción propia y error externo, e inyecta una dependencia determinista sin red ni librerías.

Como una calculadora de tienda con una lista de precios intercambiable, el cálculo no consulta directamente el servidor. Entrada → validación → proveedor síncrono → validación del precio → cálculo → validación del total. Acordamos cantidades y pesos enteros no negativos dentro del rango seguro de Number. No es un modelo universal de dinero: para centavos acuerda esa unidad en todo el sistema; no mezcles unidades ni redondees sin reglas.

### Laboratorio reproducible

```javascript
// La dependencia es una función síncrona que devuelve pesos enteros no negativos.
function total(n, precio) {
  // Rechaza cantidades inválidas antes de consultar la dependencia.
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError("Cantidad");
  // Un valor que no sea función viola el contrato de llamada.
  if (typeof precio !== "function") throw new TypeError("Proveedor");
  const unitario = precio(); // Una sola consulta; su error se propaga intacto.
  // No admite coerción de texto ni valores fraccionarios o negativos.
  if (!Number.isSafeInteger(unitario) || unitario < 0) throw new RangeError("Precio");
  const monto = n * unitario; // Calcula con la unidad monetaria acordada.
  // Un producto fuera del rango seguro no es un total válido.
  if (!Number.isSafeInteger(monto)) throw new RangeError("Total");
  return monto; // Devuelve incluso cero, que es un resultado permitido.
}

// El proveedor fijo no consulta servicios externos.
console.log(total(2, () => 500), total(0, () => 500), total(3, () => 7)); // 1000 0 21
```

El cero es válido, el proveedor se ejecuta exactamente una vez para cantidades válidas y sus errores se propagan. Una promesa no es un precio síncrono válido. Un resultado fuera de Number.MAX_SAFE_INTEGER no se acepta; rechazarlo evita presentar precisión perdida como válida.

| Entrada | Proveedor | Resultado |
| --- | --- | --- |
| 2 | 500 | 1000 |
| 0 | 500 | 0 |
| -1 o 1.5 | No se invoca | RangeError Cantidad |
| 2 | texto "7" | RangeError Precio |
| 2 | Number.MAX_SAFE_INTEGER | RangeError Total |
| 3 | Lanza un error | El mismo error |

### Reto y ayudas

Prueba fracciones y fallos externos; verifica la identidad del error, no solo el nombre. Comprueba si el proveedor se llama ante una cantidad inválida. **Ayudas:** 1. Escribe la expectativa sin usar la implementación. 2. Usa un contador de consultas. 3. Atrapa el error de la dependencia y compara con ===. 4. Añade este bloque debajo de total:

```javascript
// Comprueba excepciones sin confundir su identidad con el mensaje.
const fallo = new Error("Proveedor desconectado");
let consultas = 0; // Espía: registra cuántas veces se invoca el proveedor.
const precioFijo = () => { consultas++; return 7; };
let fraccion = false, externo = false, desborde = false;
try { total(1.5, precioFijo); } catch (e) { fraccion = e instanceof RangeError && e.message === "Cantidad"; }
try { total(3, () => { throw fallo; }); } catch (e) { externo = e === fallo; }
try { total(2, () => Number.MAX_SAFE_INTEGER); } catch (e) { desborde = e instanceof RangeError && e.message === "Total"; }
console.log(fraccion, externo, desborde, consultas); // true true true 0
```

### Pruebas automatizadas opcionales con el corredor nativo

Si ya tienes Node.js, guarda la función total del laboratorio en total.cjs y añade module.exports = { total }; al final. Guarda las siguientes pruebas como total.test.cjs, en la misma carpeta. Ejecuta node --test total.test.cjs desde Git Bash. No hay red ni dependencias de terceros. Si no tienes Node, reproduce cada aserción en el laboratorio del navegador con comparaciones y try/catch.

```javascript
const test = require('node:test'); // Corredor nativo.
const assert = require('node:assert/strict'); // Aserciones sin coerción.
const { total } = require('./total.cjs'); // Función real del laboratorio.
test('normal, cero y promoción', () => {
  assert.equal(total(2, () => 500), 1000);
  assert.equal(total(0, () => 500), 0);
  assert.equal(total(2, () => 0), 0);
});
test('entrada inválida no consulta precio', () => {
  let llamadas = 0;
  for (const n of [-1, 1.5, NaN, Infinity, '2']) {
    assert.throws(() => total(n, () => { llamadas++; return 7; }), { name: 'RangeError', message: 'Cantidad' });
  }
  assert.equal(llamadas, 0);
});
test('valida dependencia, precio y total', () => {
  assert.throws(() => total(2, 7), TypeError);
  for (const p of [-1, 0.5, '7', NaN, Infinity]) {
    assert.throws(() => total(2, () => p), { name: 'RangeError', message: 'Precio' });
  }
  assert.throws(() => total(2, () => Number.MAX_SAFE_INTEGER), { name: 'RangeError', message: 'Total' });
});
test('consulta una vez y conserva el error externo', () => {
  let llamadas = 0;
  assert.equal(total(3, () => { llamadas++; return 7; }), 21);
  assert.equal(llamadas, 1);
  const fallo = new Error('Sin conexión');
  assert.throws(() => total(3, () => { throw fallo; }), e => e === fallo);
});
```

Comprueba cuatro pruebas aprobadas. Cambia temporalmente n < 0 por n <= 0: debe fallar la prueba de cero. Cambia multiplicación por suma: los casos normales deben fallar. Restaura el código y ejecuta de nuevo. No adaptes las expectativas para ocultar fallos. Una prueba unitaria no certifica el proveedor real: allí se comprueba su contrato, HTTP, parseo, errores y límites mediante integración controlada.

### Proyectos por grado de autonomía

- Guiado: crea el total y las cuatro pruebas, provoca una regresión y recupérala.
- Semiguiado: añade descuento con contrato explícito, separa valor límite y ausencia y escribe pruebas antes de implementar.
- Autónomo: diseña un módulo de compra con proveedor inyectable, casos de promoción y fallo, UI separada y prueba de integración local. Documenta qué no cubren las pruebas.

**Evaluación:** contrato y unidad coherentes (30 %), límites y errores (30 %), pruebas reproducibles que detectan mutaciones (30 %), explicación de límites y responsabilidades (10 %).

Referencias: [Number.isSafeInteger (MDN)](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger), [Test runner (Node.js)](https://nodejs.org/api/test.html), [Assert (Node.js)](https://nodejs.org/api/assert.html).
