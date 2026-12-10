# 17. Transiciones y animaciones

Nivel: Avanzado. Prerrequisitos: módulos 01–16.

## Objetivo
Diseña movimiento controlado y accesible.

## Conceptos
### Transiciones
transition-property limita las propiedades animadas; duration, timing-function y delay controlan tiempo y ritmo. Evita transition:all indiscriminado.

### Keyframes
@keyframes describe estados intermedios. animation-name, duration, iteration-count, direction y fill-mode controlan la ejecución.

### Rendimiento
Transform y opacity suelen ser buenas candidatas para animar, pero mide el coste real. Evita will-change permanente y animaciones de layout innecesarias.

### Preferencias y scroll
prefers-reduced-motion permite reducir movimiento no esencial. Las animaciones vinculadas al desplazamiento requieren respaldo estático y comprobación de soporte.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  padding: 1rem; /* Define el espacio interior. */
  background: #e0f2fe; /* Distingue el elemento. */
  color: #0c4a6e; /* Mantiene legibilidad. */
  transition: transform 180ms ease; /* Limita la transición a transform. */
}
.tarjeta:hover, .tarjeta:focus-visible {
  transform: translateY(-.25rem); /* Eleva ligeramente el elemento. */
}
@media (prefers-reduced-motion: reduce) {
  .tarjeta { transition: none; /* Elimina transición no esencial. */ }
  .tarjeta:hover, .tarjeta:focus-visible { transform: none; /* Evita desplazamiento. */ }
}
```

4. Inspecciona el resultado en DevTools.
5. Prueba puntero y teclado, activa movimiento reducido en DevTools y compara.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es prefers-reduced-motion. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué consulta detecta una preferencia de movimiento reducido?

Respuesta: prefers-reduced-motion.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 17 · Movimiento con alternativa reducida](../../Laboratorios/Avanzado/17-lab-transiciones-y-animaciones/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** `transition` es un ascensor entre dos pisos conocidos (A → B al cambiar de estado); `@keyframes` + `animation` es una coreografía completa con múltiples paradas aunque no haya interacción.
- **Ejemplo comentado línea por línea:**
```css
.boton {
  transition: transform 0.2s ease, opacity 0.2s ease; /* Anima solo propiedades de composición rápida. */
}
@media (prefers-reduced-motion: reduce) {
  .boton, .animada {
    transition-duration: 0.01ms; /* Reduce transiciones para usuarios sensibles al movimiento. */
    animation: none;             /* Detiene animaciones continuas sin ocultar el contenido. */
  }
}
```
- **Buenas prácticas, accesibilidad y errores frecuentes:** anima preferentemente `transform` y `opacity` (evita animar `width`, `height`, `top` o `left` que disparan recálculos de layout); nunca uses `transition: all` indiscriminado; respeta siempre `@media (prefers-reduced-motion: reduce)` y ofrece controles de pausa si hay animación continua.
- **Compatibilidad y hoja de consulta:** `transition`, `@keyframes`, `animation` y `prefers-reduced-motion` cuentan con soporte universal moderno. **Solucionario:** `@media (prefers-reduced-motion: reduce)` permite desactivar o simplificar movimiento sin ocultar la información.
