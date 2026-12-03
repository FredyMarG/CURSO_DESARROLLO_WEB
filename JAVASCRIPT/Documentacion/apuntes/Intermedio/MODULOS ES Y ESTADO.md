# GUÍA DE ESTUDIO — Módulos ES, Estado e Inmutabilidad

**Curso:** CURSO_DESARROLLO_WEB  
**Bloque:** JavaScript Mid Level  
**Objetivo:** Organizar aplicaciones medianas separando modelo, estado, cliente HTTP y renderizado mediante módulos ES (`export`/`import`) y actualizaciones inmutables.

## 1. Problema que resuelven los Módulos ES

Sin módulos, todas las variables comparten el ámbito global `window`, provocando colisiones y código difícil de probar. Con `<script type="module" src="app.js"></script>` cada archivo tiene su propio alcance y declara explícitamente qué exporta e importa.

```js
// math-utils.js — exporta funciones puras reutilizables
export function calcularSubtotal(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}
```

## 2. Separación de responsabilidades e inmutabilidad

- **Modelo / Lógica pura:** recibe datos, valida y retorna nuevos arreglos/objetos (`...spread`, `.map()`, `.filter()`), sin tocar el DOM.
- **Estado:** única fuente de verdad sincronizada con `localStorage` o `IndexedDB`.
- **UI:** lee el estado, crea nodos seguros con `textContent` y delega eventos.

## 3. Autoevaluación rápida

1. ¿Por qué evitar mutar directamente el arreglo de estado antes de validar?
   - Porque si falla una regla o el guardado, el estado quedaría inconsistente.
2. ¿Qué ventaja tiene separar funciones puras en un módulo aparte?
   - Pueden probarse con `node --test` o en consola sin necesidad de navegador.
