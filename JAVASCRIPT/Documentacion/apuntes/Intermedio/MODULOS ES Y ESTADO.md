# GUÍA DE ESTUDIO — Módulos ES, Estado e Inmutabilidad

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Intermedio  
**Prerrequisitos:** Funciones (M12), POO (M16), DOM (M18).  
**Objetivo:** Organizar aplicaciones medianas separando modelo, estado, cliente HTTP y renderizado mediante módulos ES (`export`/`import`) y actualizaciones inmutables.

## 1. Problema que resuelven los Módulos ES

Sin módulos, los scripts tradicionales comparten el ámbito global `window`, generando colisiones de nombres y acoplamiento. Con `<script type="module" src="app.js"></script>`, cada archivo mantiene su propio ámbito aislado, se ejecuta en modo estricto por defecto y declara explícitamente sus dependencias:

```javascript
// math-utils.js — módulo puro sin dependencias del DOM.
export function calcularSubtotal(items) {
  if (!Array.isArray(items)) return 0;
  return items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

// app.js — importa solo lo que necesita.
// import { calcularSubtotal } from './math-utils.js';
```

## 2. Separación de responsabilidades e inmutabilidad

- **Modelo / Lógica pura:** recibe datos, valida y retorna nuevos arreglos u objetos (`...spread`, `.map()`, `.filter()`), sin tocar el DOM.
- **Estado:** única fuente de verdad sincronizada con `localStorage` o `IndexedDB`.
- **UI:** lee el estado, construye nodos seguros con `textContent` y delega eventos.

```javascript
// Actualización inmutable: nunca muta el arreglo original recibido.
export function agregarTarea(lista, nuevaTarea) {
  if (!nuevaTarea || !nuevaTarea.trim()) return lista;
  return [...lista, { id: Date.now(), texto: nuevaTarea.trim(), hecha: false }];
}
```

## 3. Buenas prácticas, errores frecuentes y autoevaluación

- **Buena práctica:** mantén el estado en un único objeto o módulo dedicado y evita que distintos archivos modifiquen el DOM de forma desordenada.
- **Error frecuente:** abrir archivos HTML con `<script type="module">` directamente mediante `file://` suele fallar por política CORS del navegador; pruébalos sobre un servidor HTTP local.
- **¿Por qué evitar mutar el estado antes de validar?** Si falla una validación o el guardado en almacenamiento, el estado quedaría corrupto.
- **¿Qué ventaja tiene aislar funciones puras?** Permiten pruebas automatizadas rápidas (`node --test`) sin depender del navegador.

## 4. Práctica paso a paso

1. Crea `estado.js` exportando `agregarTarea` y `completarTarea(lista, id)` de forma inmutable.
2. Verifica en consola que `listaOriginal.length` no cambia tras llamar a `agregarTarea`.

## Referencias oficiales

- MDN Web Docs: JavaScript modules (`import` / `export`), `Array.prototype.map()`, `Array.prototype.filter()`.
