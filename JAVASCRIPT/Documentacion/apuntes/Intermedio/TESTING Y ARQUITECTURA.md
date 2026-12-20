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

Prueba total(3, () => 7) y luego un proveedor que lanza Error.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Espera 21 y la propagación del error. Comprueba por separado la conexión al proveedor real.
