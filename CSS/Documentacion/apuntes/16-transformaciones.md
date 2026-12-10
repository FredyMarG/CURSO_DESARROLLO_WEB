# 16. Transformaciones

Nivel: Avanzado. Prerrequisitos: módulos 01–15.

## Objetivo
Modifica la representación visual sin reorganizar el flujo normal.

## Conceptos
### Transformaciones 2D
translate desplaza, rotate gira, scale escala y skew inclina. Las funciones de transform se componen; el orden modifica el resultado.

### Origen
transform-origin define el punto de referencia para rotación o escala. La caja conserva su posición de flujo aunque se transforme visualmente.

### 3D
perspective aporta profundidad; rotateX y rotateY giran en tres dimensiones. transform-style:preserve-3d mantiene descendientes en el espacio 3D cuando corresponde.

### Apilamiento y accesibilidad
transform distinto de none puede crear contexto de apilamiento y bloque contenedor. Evita tapar texto o controles y conserva orden del DOM.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  padding: 1rem; /* Reserva espacio interior. */
  background: #e0f2fe; /* Hace visible la caja. */
  color: #0c4a6e; /* Mantiene contraste. */
  transform-origin: left center; /* Define el origen del giro. */
  transform: translateX(1rem) rotate(5deg); /* Compone desplazamiento y giro. */
}
```

4. Inspecciona el resultado en DevTools.
5. Invierte el orden de las funciones y observa el resultado; comprueba que la caja no tape otros elementos.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es transform-origin. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué propiedad cambia el punto de giro?

Respuesta: transform-origin.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 16 · Caja de layout y caja transformada](../../Laboratorios/Avanzado/16-lab-transformaciones/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS
