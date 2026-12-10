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
