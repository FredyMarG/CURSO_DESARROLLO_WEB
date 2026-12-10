# 15. Variables y funciones CSS

Nivel: Avanzado. Prerrequisitos: módulos 01–14.

## Objetivo
Centraliza valores y construye escalas fluidas.

## Conceptos
### Propiedades personalizadas
Declara --nombre en un selector; var(--nombre, respaldo) lee su valor. Se heredan normalmente; el respaldo no corrige todos los valores inválidos.

### Alcance y temas
Define tokens globales en :root y sobrescribe dentro de componentes o temas. Evita nombres ambiguos y dependencia circular.

### Funciones matemáticas
calc() combina unidades compatibles; min() elige el menor valor, max() el mayor y clamp(mínimo, preferido, máximo) limita el valor fluido.

### Registro
@property permite declarar syntax, inherits e initial-value; facilita interpolación de propiedades registradas. Mantén un respaldo sin registro.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
:root {
  --espacio: 1rem; /* Token compartido de separación. */
  --acento: #075985; /* Color de identidad. */
}
.tarjeta {
  padding: var(--espacio, 1rem); /* Lee el token con respaldo. */
  color: var(--acento); /* Aplica el color del tema. */
  font-size: clamp(1rem, 2vw + .5rem, 2rem); /* Limita la escala fluida. */
  max-width: min(100%, 40rem); /* Evita exceder el contenedor. */
}
```

4. Inspecciona el resultado en DevTools.
5. Cambia el token dentro de una segunda tarjeta y compara el alcance; prueba tres anchos.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es clamp(). Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué función limita un valor fluido entre mínimo y máximo?

Respuesta: clamp().

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 15 · Alcance, respaldo y escala fluida](../../Laboratorios/Avanzado/15-lab-variables-y-funciones-css/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** una variable CSS (`--espacio`) es una etiqueta viva en la cascada (si la redefines dentro de `.tarjeta`, cambia solo allí y en sus hijos), a diferencia de una constante fija; `clamp(min, ideal, max)` actúa como un termostato con topes mínimo y máximo.
- **Ejemplo comentado línea por línea:**
```css
:root {
  --titulo-fluido: clamp(1.5rem, 1.1rem + 2vw, 2.5rem); /* Escala con vw sin bajar de 1.5rem ni pasar de 2.5rem. */
}
.tarjeta {
  padding: var(--espacio-tarjeta, 1rem); /* Usa 1rem como respaldo si --espacio-tarjeta no existe. */
}
```
- **Buenas prácticas, accesibilidad, compatibilidad y errores frecuentes:** en `clamp()`, incluye siempre una base en `rem` dentro del valor central (`1.1rem + 2vw`, nunca solo `4vw`) para que el zoom del navegador siga ampliando el texto (WCAG 1.4.4); recuerda que `calc(10px + 2rem)` exige espacios alrededor de `+` y `-`. Custom properties, `calc()`, `min()`, `max()` y `clamp()` tienen soporte universal moderno; `@property` requiere respaldo para navegadores antiguos. **Solucionario:** si falta `--token`, `var(--token, respaldo)` aplica el respaldo sin romper la declaración.
