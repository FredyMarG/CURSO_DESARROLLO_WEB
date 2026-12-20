# GUÍA DE ESTUDIO — Módulos ES, Estado e Inmutabilidad

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Avanzado  
**Prerrequisitos:** Funciones (M12), POO (M16), DOM (M18).  
**Objetivo:** Organizar aplicaciones medianas separando modelo, estado, cliente HTTP y renderizado mediante módulos ES (`export`/`import`) y actualizaciones inmutables.

## 1. Problema que resuelven los Módulos ES

Sin módulos, los scripts clásicos pueden compartir el ámbito global (no todas las declaraciones globales son propiedades de `window`), generando colisiones de nombres y acoplamiento. Con `<script type="module" src="app.js"></script>`, cada módulo mantiene su propio ámbito, se ejecuta en modo estricto por defecto y declara explícitamente sus dependencias:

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
- **Estado:** única fuente de verdad en memoria; la persistencia es opcional y se estudiará con localStorage o IndexedDB.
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

## 5. Laboratorio breve: importar y exportar de verdad

Crea estos tres archivos en la misma carpeta y abre index.html mediante el servidor local de la academia (HTTP).

**estado.js**
```javascript
export function completarTarea(lista, id) {
  // Crea un arreglo nuevo y copia solo el registro modificado.
  return lista.map(tarea => tarea.id === id ? { ...tarea, hecha: true } : tarea);
}
```

**app.js**
```javascript
import { completarTarea } from './estado.js';

const original = [{ id: 1, hecha: false }];
const resultado = completarTarea(original, 1);
console.log(original[0].hecha, resultado[0].hecha); // false, true
console.assert(original !== resultado, 'Debe crear otro arreglo');
console.assert(original[0] !== resultado[0], 'Debe copiar la tarea modificada');
```

**index.html**
```html
<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><title>Prueba de módulos</title></head>
<body><h1>Abre la consola para comprobar el resultado</h1>
<script type="module" src="./app.js"></script></body>
</html>
```

**Diagnóstico:** cambia temporalmente la ruta de importación a './inexistente.js' y observa el error en Red/Consola. Restaura la ruta y comprueba las dos aserciones. Después prueba con un identificador que no exista: ningún registro debe cambiar. No se necesita una API externa.

## Referencias oficiales

- MDN Web Docs: JavaScript modules (`import` / `export`), `Array.prototype.map()`, `Array.prototype.filter()`.

## Práctica de diagnóstico

**Prerrequisitos.** Funciones y ámbito.

Crea dos contadores desde una fábrica que inicia en cero y preincrementa. Llama A, A, B.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Esperas 1, 2, 1. Un 3 final revela estado compartido fuera de la fábrica.
