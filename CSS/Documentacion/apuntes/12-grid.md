# 12. Grid

Nivel: Intermedio. Prerrequisitos: módulos 01–11.

## Objetivo
Controla una cuadrícula bidimensional, sus pistas, áreas y distribución adaptable.

## Conceptos
### Pistas y líneas
display:grid establece la cuadrícula. grid-template-columns y grid-template-rows definen pistas explícitas; las líneas delimitan sus posiciones. fr reparte espacio flexible disponible después de considerar otros tamaños.

### Tamaños adaptables
repeat() evita repetir patrones; minmax() establece mínimo y máximo. auto-fit colapsa pistas vacías mientras auto-fill las conserva. gap separa filas y columnas.

### Ubicación y cuadrícula implícita
grid-column y grid-row indican líneas; grid-template-areas nombra regiones rectangulares. grid-auto-rows define pistas implícitas; grid-auto-flow controla colocación. dense puede alterar el orden visual sin cambiar el DOM.

### Alineación y subgrid
justify-items y align-items alinean elementos dentro de sus áreas. subgrid permite heredar pistas del grid padre en el eje correspondiente; usa un diseño básico como respaldo si no está disponible.

## Laboratorio paso a paso
1. Crea un HTML válido con lang, meta viewport y una hoja CSS externa vinculada.
2. Dentro de body, añade el fragmento de práctica. Los elementos se eligen por su significado; class permite seleccionar sin alterar la semántica.

```html
<section class="panel" aria-label="Portafolio"><article><h2>Proyecto A</h2></article><article><h2>Proyecto B</h2></article></section>
```

3. Copia las reglas en la hoja externa.

```css
.panel {
  display: grid; /* Activa filas y columnas. */
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr)); /* Crea pistas adaptables sin exceder el ancho disponible. */
  gap: 1rem; /* Separa las celdas. */
  grid-auto-rows: minmax(5rem, auto); /* Da altura mínima a filas implícitas. */
}
.panel article {
  padding: 1rem; /* Deja espacio interior. */
  background: #e0f2fe; /* Destaca cada celda. */
  color: #0c4a6e; /* Mantiene contraste. */
}
```

4. Abre DevTools, inspecciona los estilos computados y cambia una declaración a la vez.
5. Compara auto-fit y auto-fill con dos elementos y un visor ancho; agrega cuatro elementos y observa pistas implícitas.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada regla.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al portafolio HTML sin cambiar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica la propiedad que controla la distribución o estado.
2. Inspecciona la caja y las reglas aplicadas.
3. Cambia una declaración por vez y registra el resultado.
4. minmax() define los límites de tamaño de una pista. En el reto abierto, comprueba el comportamiento en dos anchos y justifica la solución con evidencias.

## Autoevaluación
¿Qué función permite establecer un mínimo y un máximo para una pista?

Respuesta: minmax(). minmax() define los límites de tamaño de una pista.

## Evidencia
Conserva HTML, CSS y capturas, verifica teclado, zoom y ausencia de contenido perdido.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS
