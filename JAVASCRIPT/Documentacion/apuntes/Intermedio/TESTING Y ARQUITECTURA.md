# GUÍA DE ESTUDIO — Testing de Funciones, Debounce y AbortController

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Intermedio  
**Prerrequisitos:** Funciones (M12), Try/catch (M22), Temporizadores (M31), Promesas (M33), Async/Await (M34) y Fetch (M37).  
**Objetivo:** Evitar condiciones de carrera en búsquedas asíncronas mediante `debounce` y `AbortController`, y verificar la lógica de negocio con pruebas unitarias deterministas y fixtures locales sin depender de red externa.

## 1. ¿Por qué fallan las búsquedas sin control?

Cuando el usuario escribe `"Bat"` (petición lenta) y enseguida `"Matrix"` (petición rápida), la respuesta lenta de `"Bat"` puede llegar **después** que `"Matrix"` y sobrescribir la interfaz con datos obsoletos. Esta falla se conoce como **condición de carrera (*race condition*)**.

## 2. Solución combinada: `debounce` + `AbortController`

- **`debounce(fn, espera)`:** retrasa la ejecución hasta que el usuario deja de teclear durante `espera` ms, evitando disparos por cada tecla.
- **`AbortController`:** cancela la petición `fetch()` anterior cuando comienza una nueva mediante `signal`.

```javascript
// Controlador activo de la última consulta en curso.
let controller = null;

/**
 * Ejecuta una búsqueda cancelando cualquier solicitud previa pendiente.
 * @param {string} termino - Texto ingresado por el usuario.
 * @returns {Promise<Array|null>} Lista de resultados o null si fue cancelada.
 */
async function buscar(termino) {
  const consulta = String(termino || '').trim();
  if (!consulta) return [];

  // Si existe una petición anterior en vuelo, la cancela antes de lanzar la nueva.
  if (controller) controller.abort();
  controller = new AbortController();

  try {
    const res = await fetch(`/api?q=${encodeURIComponent(consulta)}`, {
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    // AbortError es una cancelación intencional, no un fallo real de red.
    if (err.name === 'AbortError') return null;
    throw err;
  }
}
```

## 3. Pruebas unitarias deterministas (`node --test`)

Para que una función sea fácil de probar, separa el cálculo puro de la interfaz DOM y cubre siempre cuatro escenarios:
1. **Entrada vacía o nula:** `""`, `[]`, `null`.
2. **Caso normal:** datos válidos con resultado esperado verificable.
3. **Error controlado:** `!res.ok` (`HTTP 404/500`), JSON corrupto o tipo inválido.
4. **Casos límite:** división por cero, fechas límite, caracteres especiales en `encodeURIComponent`.

## 4. Errores frecuentes y buenas prácticas

- **Error frecuente:** mostrar `AbortError` como un error rojo al usuario cuando la cancelación fue provocada por escribir más rápido.
- **Error frecuente:** probar solo el "camino feliz" ignorando respuestas vacías o errores HTTP.
- **Buena práctica:** usa fixtures JSON locales o funciones inyectadas para probar sin depender de Internet.

## 5. Autoevaluación rápida

1. ¿Qué propiedad de `err` distingue una cancelación de `AbortController` frente a un fallo de red? (`err.name === 'AbortError'`).
2. ¿Por qué `debounce` por sí solo no elimina todas las condiciones de carrera? (Porque dos búsquedas espaciadas pueden seguir superponiéndose si la primera tarda más en responder).

## Referencias oficiales

- MDN Web Docs: `AbortController`, `AbortSignal`, `fetch()`, `Window.setTimeout()`.
- Node.js Documentation: Test runner (`node:test`) y `node:assert/strict`.
