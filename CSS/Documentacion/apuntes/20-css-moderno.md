# 20. CSS moderno

Nivel: Avanzado. Prerrequisitos: módulos 01–19.

## Objetivo
Incorpora funciones modernas con mejora progresiva.

## Conceptos
### Colores
color-mix() interpola colores en un espacio elegido; oklch expresa luminosidad, croma y tono. Mantén colores sRGB de respaldo y mide contraste.

### Propiedades lógicas
margin-inline, padding-block e inline-size siguen los ejes del modo de escritura. Evita asumir que inicio siempre significa izquierda.

### Viewport
svh representa viewport pequeño, lvh grande y dvh dinámico. Usa min-height con respaldo vh y evita alturas que impidan crecer al contenido.

### Soporte
@supports comprueba si el navegador acepta una declaración o selector, no garantiza ausencia de errores. initial-letter, scroll snap y funciones modernas requieren pruebas y respaldo.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  background: #e0f2fe; /* Respaldo de color. */
  color: #0c4a6e; /* Mantiene contraste. */
  padding-inline: 1rem; /* Espacio según el eje en línea. */
  padding-block: .75rem; /* Espacio según el eje de bloque. */
}
@supports (color: color-mix(in srgb, blue, white)) {
  .tarjeta { background: color-mix(in srgb, #075985 12%, white); /* Mezcla progresiva. */ }
}
```

4. Inspecciona el resultado en DevTools.
5. Prueba dirección rtl, desactiva la declaración moderna y verifica el respaldo.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es @supports. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué regla permite condicionar estilos a una declaración soportada?

Respuesta: @supports.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 20 · Mejora progresiva con color y propiedades lógicas](../../Laboratorios/Avanzado/20-lab-css-moderno/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS


## Compatibilidad, prefijos y mejora progresiva

No confundas una característica antigua con una obsoleta. Identifica el estado de cada propiedad en MDN y su soporte en los navegadores objetivo. Los prefijos históricos no garantizan compatibilidad universal; conserva solamente los justificados por pruebas. Aplica primero una base funcional, después la mejora mediante una declaración posterior o @supports. La consulta detecta aceptación sintáctica, no certifica comportamiento correcto. Documenta el navegador, versión, prueba y respaldo elegido.

Ejercicio: compara el fondo sólido del laboratorio con color-mix(). Desactiva la mejora y verifica que el contenido siga siendo legible; explica por qué conservarías o retirarías un prefijo histórico concreto.

Referencias: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Supporting_Older_Browsers y https://developer.mozilla.org/en-US/docs/Glossary/Progressive_Enhancement

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** las propiedades lógicas (`margin-inline`, `padding-block`, `border-inline-start`) son instrucciones relativas al sentido de lectura ("al inicio de la línea"), mientras que `left`/`right` son puntos cardinales fijos que se rompen al cambiar de LTR a RTL.
- **Ejemplo comentado línea por línea:**
```css
.aviso {
  border-inline-start: 4px solid #38bdf8; /* Se adapta automáticamente a LTR y RTL. */
  background: #0f172a;                    /* Respaldo sólido si color-mix() no aplica. */
  min-height: 100dvh;                     /* Viewport dinámico: evita cortes con barras móviles. */
}
@supports (background: color-mix(in srgb, #38bdf8 20%, #0f172a)) {
  .aviso { background: color-mix(in srgb, #38bdf8 18%, #0f172a); } /* Mejora progresiva segura. */
}
```
- **Buenas prácticas, hoja de consulta y solucionario:** declara primero el valor clásico de respaldo (`100vh`, `#0f172a`) y después la mejora moderna (`100dvh`, `color-mix()`) dentro o fuera de `@supports`; comprueba con `dir="rtl"` que `border-inline-start` cambia al borde derecho sin duplicar reglas.
