# 23. Rendimiento y calidad

Nivel: Avanzado. Prerrequisitos: módulos 01–22.

## Objetivo
Mide y corrige problemas de rendimiento, accesibilidad y compatibilidad.

## Conceptos
### Diagnóstico
DevTools Network permite revisar recursos; Performance permite estudiar renderizado; Coverage identifica código no utilizado durante un recorrido, no prueba que sea innecesario globalmente.

### Métricas
LCP mide carga del contenido principal, INP capacidad de respuesta a interacciones y CLS estabilidad visual. Mide en condiciones reales y distingue laboratorio de datos de campo.

### Recursos
Usa fuentes locales con licencias, formatos adecuados, dimensiones de imagen y CSS compartido. Elimina reglas solo tras comprobar todos los estados y rutas.

### Calidad
Comprueba contraste, teclado, zoom, tamaños de pantalla, preferencias y respaldo. Repite las pruebas tras refactorizar y registra evidencias.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  max-width: 40rem; /* Limita la longitud de lectura. */
  padding: 1rem; /* Mantiene separación. */
  background: #e0f2fe; /* Proporciona contraste de fondo. */
  color: #0c4a6e; /* Mantiene texto legible. */
}
.tarjeta img {
  max-width: 100%; /* Evita desbordamiento. */
  height: auto; /* Conserva la proporción intrínseca. */
}
```

4. Inspecciona el resultado en DevTools.
5. Inspecciona estilos, red y renderizado; documenta una mejora medible y repite la prueba.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es No, solo observa el recorrido medido. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Coverage demuestra que una regla nunca se usa en todo el sitio?

Respuesta: No, solo observa el recorrido medido.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 23 · Línea base de estilos y estabilidad del layout](../../Laboratorios/Avanzado/23-lab-rendimiento-y-calidad/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** *Coverage* de DevTools es como contar qué habitaciones visitaste en un solo recorrido: que no entraras al sótano hoy no significa que puedas demolerlo sin revisar si otra ruta o estado (`:hover`, modal, móvil) lo usa.
- **Ejemplo comentado línea por línea:**
```css
.galeria-media {
  aspect-ratio: 16 / 9;  /* Reserva proporción antes de que cargue la imagen o vídeo (CLS = 0). */
  width: 100%;           /* Escala al ancho disponible del contenedor. */
  object-fit: cover;     /* Mantiene el encuadre sin deformar la proporción. */
}
```
- **Buenas prácticas, accesibilidad y errores frecuentes:** evita animar propiedades que disparan *layout* (`width`, `top`, `margin`) y prioriza `transform`/`opacity`; reduce hojas bloqueantes innecesarias y reserva siempre espacio para imágenes, banners y fuentes (`font-display: swap`); audita contraste, teclado y reflujo a `320`–`1920` px. **Hoja de consulta y solucionario:** `CLS` mide estabilidad visual, `LCP` velocidad del elemento principal; comprueba consumidores reales antes de eliminar reglas detectadas por *Coverage*.
