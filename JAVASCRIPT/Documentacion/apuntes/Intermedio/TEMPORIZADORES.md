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
let ticks = 0;
const relojId = setInterval(() => {
  ticks += 1;
  console.log(`Callbacks ejecutados: ${ticks}`);
  if (ticks >= 3) clearInterval(relojId);
}, 1000);
```

## 2. Precisión, Event Loop y limpieza

- El retardo indicado es un **mínimo aproximado**, no una garantía exacta: si el hilo principal está ocupado ejecutando código síncrono, el callback esperará en la cola de tareas.
- En pestañas en segundo plano, los navegadores reducen la frecuencia de temporizadores (`throttling`) para ahorrar batería.

## 3. Errores frecuentes y buenas prácticas

- **Error frecuente:** pasar el resultado de una llamada `setTimeout(miFuncion(), 1000)` en vez de la referencia `setTimeout(miFuncion, 1000)`.
- **Error frecuente:** crear múltiples `setInterval` al pulsar repetidamente un botón de "Iniciar" sin llamar antes a `clearInterval(relojId)`.
- **Buena práctica:** guarda siempre el identificador devuelto y límpialo al reiniciar, pausar o desmontar el componente.

## 4. Práctica paso a paso y casos límite

1. Implementa una cuenta regresiva desde `5` hasta `0` con una fecha límite medida por `performance.now()` y `setInterval` cada `1000 ms`, llamando a `clearInterval` al llegar a `0`.
2. Verifica el **caso límite** de pulsar dos veces seguidas el botón de inicio: limpia primero el identificador previo para que el reloj no avance al doble de velocidad.

## Referencias oficiales

- MDN Web Docs: `Window.setTimeout()`, `Window.clearTimeout()`, `Window.setInterval()`, `Window.clearInterval()`.

## Práctica de diagnóstico

**Prerrequisitos.** Funciones.

Programa un temporizador de 0 ms y escribe un mensaje síncrono.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Primero aparece el mensaje. El retraso mínimo no garantiza una hora exacta.

## Objetivos verificables
Distingue temporización única/repetida y sus identificadores, deduce el orden síncrono, mide tiempo real y evita tareas duplicadas.
**Analogía:** una alarma se agenda una vez; un metrónomo se repite, pero una tarea ocupada puede retrasar su sonido.

## Laboratorio paso a paso — temporización segura
1. En la presentación pulsa Iniciar dos veces; solo debe permanecer un intervalo.
2. Cambia el periodo con el deslizador. Debe detenerse hasta que reinicies. Compara ticks con tiempo medido.
3. Programa un retardo de 500 ms, cancela y verifica que no aparezca éxito. Prueba 0, vacío, negativo y 5001.
4. Ejecuta la prueba de orden. Primero el código síncrono; la demostración de microtareas anticipa M33 y no se exige dominarla aquí.

## Ejercicios por nivel
- Inicial: una alerta informativa diferida que se pueda cancelar.
- Intermedio: tres ticks, luego cancelación automática.
- Avanzado: cuenta regresiva de 1–30 segundos por tiempo medido, reiniciable incluso ante entrada inválida (actividad Temporizadores Seguros).

### Ayudas progresivas
1. Guarda el identificador en una variable que pueda quedar null.
2. Usa clearTimeout/clearInterval antes de reprogramar. Usa performance.now() para tiempo transcurrido.
3. Calcula fecha límite y deriva segundos restantes mediante Math.ceil; no restes uno por tick si necesitas tiempo real.
4. Solución razonada (las dos funciones son reutilizables en navegador):

```javascript
function restante(deadline, ahora) {
    return Math.max(0, Math.ceil((deadline - ahora) / 1000));
}
console.log([0, 1000, 2400, 5000, 6500].map(t => restante(5000,t)));
```

```javascript
let id = null;
function cancelar() {
    if (id !== null) clearInterval(id);
    id = null;
}
function iniciar(segundos, mostrar) {
    cancelar(); // Incluye reinicios inválidos: evita salidas antiguas.
    if (!Number.isInteger(segundos) || segundos < 1 || segundos > 30) return false;
    const fin = performance.now() + segundos * 1000;
    mostrar(segundos);
    id = setInterval(() => {
        const quedan = Math.max(0, Math.ceil((fin - performance.now()) / 1000));
        mostrar(quedan);
        if (quedan === 0) cancelar();
    }, 1000);
    return true;
}
```

**Evaluación:** ¿0 ms es inmediato? No. ¿Un tick equivale a un segundo exacto? No. ¿Puede cancelarse una tarea ya ejecutada? No. **Reto:** adapta el ejercicio para pausar y reanudar sin perder tiempo acumulado.
**Referencia rápida:** setTimeout(fn,ms) → clearTimeout(id); setInterval(fn,ms) → clearInterval(id); performance.now() → tiempo monotónico relativo (ms).
**Referencias:** [setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout), [setInterval](https://developer.mozilla.org/en-US/docs/Web/API/Window/setInterval), [performance.now](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now).
