# 19. Container Queries

Nivel: Avanzado. Prerrequisitos: módulos 01–18.

## Objetivo
Adapta componentes al espacio de su contenedor.

## Conceptos
### Contención
container-type:inline-size habilita consultas del tamaño en línea de un contenedor. Sus descendientes pueden responder a ese tamaño.

### Consultas
@container (min-width:...) cambia estilos según el contenedor elegible, no el viewport. container-name permite seleccionar una referencia nombrada.

### Unidades
cqi representa un porcentaje del tamaño en línea del contenedor; cqw se refiere a su ancho. Mantén unidades convencionales como respaldo.

### Composición
Usa media queries para estructura global y container queries para componentes reutilizables. No consultes el propio tamaño del elemento que estás estilizando.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<div class="marco"><article class="tarjeta"><h2>Componente adaptable</h2><p>Redimensiona el marco.</p></article></div>
```

3. Copia las reglas en la hoja externa.

```css
.marco {
  container-type: inline-size; /* Habilita consultas de tamaño. */
  container-name: panel; /* Identifica el contenedor. */
  resize: horizontal; /* Permite variar su ancho en el laboratorio. */
  overflow: auto; /* Habilita redimensionamiento. */
  width: 90%; /* Da un ancho inicial. */
}
.tarjeta {
  padding: 1rem; /* Respaldo independiente de consultas. */
  background: #e0f2fe; /* Distingue la tarjeta. */
}
@container panel (min-width: 25rem) {
  .tarjeta { padding: 2rem; /* Ajusta al espacio disponible. */ }
}
```

4. Inspecciona el resultado en DevTools.
5. Redimensiona el marco sin cambiar la ventana y observa cuándo cambia la tarjeta.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es @container. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué regla consulta el tamaño del contenedor?

Respuesta: @container.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 19 · Tarjetas que responden a su contenedor](../../Laboratorios/Avanzado/19-lab-container-queries/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** una `@media` query pregunta qué tamaño tiene toda la **pantalla**; una `@container` query pregunta qué tamaño tiene la **estantería concreta** donde se colocó el componente, permitiéndole adaptarse si vive en una barra lateral estrecha o en el cuerpo principal.
- **Ejemplo comentado línea por línea:**
```css
.zona-tarjeta {
  container-type: inline-size; /* Convierte la zona en contenedor consultable por ancho. */
  container-name: tarjeta;     /* Nombra el contenedor para consultas explícitas. */
}
@container tarjeta (min-width: 28rem) {
  .ficha { display: grid; grid-template-columns: 120px 1fr; gap: 1rem; } /* Cambia solo si la zona supera 28rem. */
}
```
- **Buenas prácticas, compatibilidad y errores frecuentes:** un error frecuente es aplicar `@container` sin haber declarado `container-type: inline-size` en un ancestro (o intentar consultar un elemento que es el mismo contenedor); usa `inline-size` y evita `size` salvo que fijes también la altura. Soporte moderno amplio en Chrome 105+, Edge 105+, Firefox 110+ y Safari 16+. **Hoja de consulta y solucionario:** `container-type: inline-size` + `@container (min-width: ...)`; las unidades `cqi`/`cqw` escalan según el contenedor.
