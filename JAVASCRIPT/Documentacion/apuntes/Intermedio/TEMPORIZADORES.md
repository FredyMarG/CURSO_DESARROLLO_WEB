# GUÍA DE ESTUDIO — Temporizadores del navegador (`setTimeout` y `setInterval`)

**Curso:** CURSO_DESARROLLO_WEB  
**Nivel:** JavaScript · Intermedio  
**Prerrequisitos:** Funciones (M12), Eventos (M19), Window (M24).  
**Objetivo:** Programar tareas diferidas y periódicas sin bloquear el hilo principal del navegador, cancelando identificadores pendientes para evitar fugas de ejecución.

## 1. Diferencia entre `setTimeout` y `setInterval`

- **`setTimeout(fn, ms)`:** ejecuta `fn` una sola vez después de transcurrir **al menos** `ms` milisegundos.
- **`setInterval(fn, ms)`:** repite la llamada aproximadamente cada `ms` milisegundos hasta que se detenga con `clearInterval(id)`.

```javascript
// Programa un aviso diferido y lo cancela antes de que venza.
const avisoId = setTimeout(() => console.log('Listo'), 1000);
clearTimeout(avisoId);

// Contador periódico que se detiene automáticamente al llegar a 3.
let segundos = 0;
const relojId = setInterval(() => {
  segundos += 1;
  console.log(`Transcurrido: ${segundos}s`);
  if (segundos >= 3) clearInterval(relojId);
}, 1000);
```

## 2. Precisión, Event Loop y limpieza

- El retardo indicado es un **mínimo aproximado**, no una garantía exacta: si el hilo principal está ocupado ejecutando código síncrono, el callback esperará en la cola de tareas.
- En pestañas en segundo plano, los navegadores reducen la frecuencia de temporizadores (`throttling`) para ahorrar batería.

## 3. Errores frecuentes y buenas prácticas

- **Error frecuente:** pasar el resultado de una llamada `setTimeout(miFuncion(), 1000)` en vez de la referencia `setTimeout(miFuncion, 1000)`.
- **Error frecuente:** crear múltiples `setInterval` al pulsar repetidamente un botón de "Iniciar" sin llamar antes a `clearInterval(relojId)`.
- **Buena práctica:** guarda siempre el identificador devuelto y límpialo al reiniciar o desmontar el componente.

## Referencias oficiales

- MDN Web Docs: `Window.setTimeout()`, `Window.clearTimeout()`, `Window.setInterval()`, `Window.clearInterval()`.
