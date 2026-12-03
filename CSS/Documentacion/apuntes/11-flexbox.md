# 11. Flexbox

Nivel: Intermedio. Prerrequisitos: módulos 01–10.

## Objetivo
Construye filas y columnas flexibles con tamaños, alineación y orden accesibles.

## Conceptos
### Contenedor y ejes
display:flex convierte a los hijos directos en flex items. flex-direction establece el eje principal; el transversal es perpendicular. row sigue el eje en línea y column el eje de bloque.

### Alineación
justify-content reparte espacio libre en el eje principal; align-items alinea en el transversal; align-self ajusta un elemento. gap separa elementos sin añadir margen exterior.

### Tamaños y envoltura
flex-basis propone el tamaño inicial; flex-grow distribuye espacio sobrante y flex-shrink interviene cuando falta espacio. flex-wrap:wrap permite varias líneas; align-content alinea líneas cuando sobra espacio transversal. min-width:0 permite encoger elementos cuyo mínimo automático impediría hacerlo.

### Orden y aplicación
order cambia la presentación, no el orden de lectura ni tabulación. Mantén el DOM en orden lógico. Flexbox es ideal para una dimensión; Grid para controlar filas y columnas a la vez.

## Laboratorio paso a paso
1. Crea un HTML válido con lang, meta viewport y una hoja CSS externa vinculada.
2. Dentro de body, añade el fragmento de práctica. Los elementos se eligen por su significado; class permite seleccionar sin alterar la semántica.

```html
<section class="fila" aria-label="Servicios"><article class="tarjeta"><h2>Diseño</h2><p>Contenido corto.</p></article><article class="tarjeta"><h2>Desarrollo</h2><p>Contenido de longitud distinta.</p></article><article class="tarjeta"><h2>Soporte</h2><p>Otra tarjeta.</p></article></section>
```

3. Copia las reglas en la hoja externa.

```css
.fila {
  display: flex; /* Activa el contexto flexible. */
  flex-wrap: wrap; /* Permite varias líneas. */
  gap: 1rem; /* Separa las tarjetas. */
  align-items: stretch; /* Iguala el tamaño transversal cuando procede. */
}
.tarjeta {
  flex: 1 1 12rem; /* Crece, encoge y parte de 12rem. */
  min-width: 0; /* Permite reducir el mínimo automático. */
  padding: 1rem; /* Añade espacio interior. */
  background: #e0f2fe; /* Distingue cada caja. */
  color: #0c4a6e; /* Conserva contraste. */
}
```

4. Abre DevTools, inspecciona los estilos computados y cambia una declaración a la vez.
5. Reduce el ancho del visor, compara wrap con nowrap y cambia flex-basis. Explica qué ocurre cuando falta espacio.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada regla.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al portafolio HTML sin cambiar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica la propiedad que controla la distribución o estado.
2. Inspecciona la caja y las reglas aplicadas.
3. Cambia una declaración por vez y registra el resultado.
4. justify-content distribuye el espacio libre en el eje principal. En el reto abierto, comprueba el comportamiento en dos anchos y justifica la solución con evidencias.

## Autoevaluación
¿Qué propiedad alinea los elementos en el eje principal?

Respuesta: justify-content. justify-content distribuye el espacio libre en el eje principal.

## Evidencia
Conserva HTML, CSS y capturas, verifica teclado, zoom y ausencia de contenido perdido.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS
