# 18. Filtros, máscaras y efectos

Nivel: Avanzado. Prerrequisitos: módulos 01–17.

## Objetivo
Aplica efectos visuales manteniendo una alternativa legible.

## Conceptos
### Filtros
filter procesa la representación del elemento; blur, grayscale y brightness son ejemplos. No cambian la semántica ni sustituyen contraste suficiente.

### Fondo
backdrop-filter procesa lo que se ve detrás de una superficie; requiere transparencia parcial para apreciarse. Mantén un fondo sólido de respaldo.

### Recorte
clip-path delimita la región visible; no modifica el espacio de layout reservado. Evita recortar controles o indicadores de foco.

### Máscaras
mask-image modula visibilidad mediante alfa o luminancia según el caso. Aplica efectos decorativos con @supports y comprueba rendimiento.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  padding: 1rem; /* Separa texto del borde. */
  background: #e0f2fe; /* Respaldo sólido y legible. */
  color: #0c4a6e; /* Mantiene contraste. */
}
@supports (backdrop-filter: blur(6px)) {
  .tarjeta {
    background: rgb(224 242 254 / 85%); /* Permite ver el fondo. */
    backdrop-filter: blur(6px); /* Difumina lo que hay detrás. */
  }
}
```

4. Inspecciona el resultado en DevTools.
5. Compara respaldo y efecto, cambia la transparencia y comprueba contraste.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es backdrop-filter. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué propiedad filtra lo que se ve detrás de una superficie?

Respuesta: backdrop-filter.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 18 · Filtros, máscaras y respaldo visual](../../Laboratorios/Avanzado/18-lab-filtros-mascaras-y-efectos/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS
