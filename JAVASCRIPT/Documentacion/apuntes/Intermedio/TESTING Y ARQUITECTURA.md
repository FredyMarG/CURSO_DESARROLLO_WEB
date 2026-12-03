# GUÍA DE ESTUDIO — Testing de Funciones, Debounce y AbortController

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** JavaScript Mid Level  
**Objetivo:** Evitar condiciones de carrera en búsquedas asíncronas usando `AbortController` + `debounce`, y verificar la lógica de negocio con pruebas reproducibles y fixtures locales.

## 1. Evitar race conditions con `AbortController`

Cuando el usuario escribe `"Bat"` (petición lenta) y luego `"Matrix"` (petición rápida), la respuesta lenta podría llegar después y sobrescribir la pantalla. `AbortController` cancela la solicitud obsoleta:

```js
let controller = null;

async function buscar(termino) {
  if (controller) controller.abort();
  controller = new AbortController();
  try {
    const res = await fetch(`/api?q=${encodeURIComponent(termino)}`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    if (err.name === "AbortError") return null; // Cancelación esperada, no es error de red
    throw err;
  }
}
```

## 2. Pruebas unitarias deterministas

Prueba siempre:
1. Entrada vacía (`[]`, `""`).
2. Caso nominal.
3. Error HTTP (`!res.ok`) o JSON corrupto.
4. Valores límite (fechas solapadas, stock exacto, división por cero).
