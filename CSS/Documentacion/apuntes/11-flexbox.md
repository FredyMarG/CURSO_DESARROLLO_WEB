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

## Objetivos y criterios de dominio
- Dibuja los dos ejes de cualquier contenedor, considerando la dirección de escritura.
- Calcula el espacio libre y predice crecimiento y encogimiento.
- Construye una barra, una fila adaptable y un panel sin depender de posiciones absolutas.

## Analogía y diagrama
Una fila de cajas sobre una estantería: cada caja propone un tamaño, pero las reglas de flex deciden cuánto espacio recibe cuando sobra o falta.

```text
row:      eje principal → [A] [B] [C]
                          eje cruzado ↓
column:   eje principal ↓ [A]
                           [B]   eje cruzado →
                           [C]
```

## Referencia de propiedades del padre
| Propiedad | Valores y comportamiento |
| --- | --- |
| display | flex crea un contenedor de bloque; inline-flex participa como caja en línea. |
| flex-direction | row sigue el eje en línea, column el eje de bloque; reverse invierte el sentido visual. |
| flex-wrap | nowrap forma una sola línea, wrap permite nuevas líneas y wrap-reverse invierte el lado transversal de apilamiento. |
| flex-flow | Atajo de direction y wrap: row wrap. |
| justify-content | flex-start, center, flex-end, space-between, space-around, space-evenly. |
| align-items | stretch, center, baseline, flex-start, flex-end; actúa sobre ítems de cada línea. |
| align-content | Distribuye líneas en el eje cruzado de contenedores multilínea cuando hay espacio disponible. |
| gap | Separación entre ítems y líneas; row-gap y column-gap permiten diferenciarlas. |

## Referencia de propiedades de los hijos
| Propiedad | Interpretación |
| --- | --- |
| flex-grow | Factor de reparto del espacio positivo; 0 no crece. |
| flex-shrink | Factor de reducción ponderado por el tamaño base; 0 impide encogerse. |
| flex-basis | Tamaño inicial en el eje principal; auto considera dimensiones y contenido. |
| flex | Atajo grow shrink basis; flex:auto equivale a 1 1 auto y flex:none a 0 0 auto. |
| align-self | Sobrescribe align-items para un ítem. |
| order | Modifica orden visual, no garantiza cambiar la lectura ni el foco. |

## Cálculo razonado
Con 600px disponibles, tres ítems de base 100px y dos gaps de 20px, sobran 260px. Con grow 1:2:1 reciben 65, 130 y 65px adicionales, si no intervienen mínimos o máximos: 165, 230 y 165px. Si falta espacio, shrink se pondera por la base: dos cajas de 200 y 100px con shrink 1 pierden 40 y 20px ante un déficit de 60px, si sus límites lo permiten. El mínimo automático puede impedir el resultado; inspecciona el tamaño computado.

## Patrones aplicados
```css
.toolbar {
  display: flex; /* Organiza las acciones por líneas. */
  align-items: center; /* Alinea los controles transversalmente. */
  flex-wrap: wrap; /* Permite reflujo en móvil. */
  gap: 1rem; /* Separa controles. */
}
.toolbar .ultima {
  margin-inline-start: auto; /* Consume espacio libre antes de la acción final. */
}
.layout {
  display: flex; /* Distribuye panel y contenido. */
  flex-wrap: wrap; /* Permite apilar ambos paneles. */
  gap: 1rem; /* Separa paneles. */
}
.layout > aside {
  flex: 0 1 14rem; /* Propone ancho sin crecer innecesariamente. */
}
.layout > article {
  flex: 1 1 18rem; /* Adapta el contenido al espacio disponible. */
  min-width: 0; /* Permite reducir el mínimo automático. */
}
```

Para centrar un único elemento, usa justify-content:center y align-items:center con espacio disponible en ambos ejes. En formularios utiliza labels asociados, no solo placeholders. Para galerías de imágenes, limita max-width y conserva proporciones; object-fit actúa dentro de una caja de dimensiones definidas.

## Errores frecuentes
- Confundir flex:1 con width:100%: el primero comparte espacio libre.
- Usar align-content en un contenedor de una sola línea.
- Fijar todos los anchos sin permitir wrap ni shrink.
- Invertir el orden visual de enlaces con order o reverse y romper la secuencia de teclado.
- Olvidar min-width:0 en un ítem con texto largo. No lo apliques indiscriminadamente: comprueba qué contenido debe conservar su tamaño.

## Hoja de trucos
Padre: display, direction, wrap, justify-content, align-items, align-content, gap. Hijo: grow, shrink, basis, align-self, order. Decide primero el eje, después el tamaño y finalmente la alineación.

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

## Práctica independiente
- [Lab 11 · Reparto y salto de línea con Flexbox](../../Laboratorios/Intermedio/11-lab-flexbox/index.html)

## Referencias
- https://www.w3.org/TR/css-flexbox-1/
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Buenas prácticas, errores frecuentes, hoja de consulta y solucionario
- **Buenas prácticas y errores frecuentes:** recuerda que los ítems flexibles tienen `min-width: auto` por defecto, lo que puede impedir que se encojan si contienen código `<pre>` o palabras largas (corrígelo con `min-width: 0`); evita usar `order` para alterar visualmente el orden lógico de lectura respecto al DOM y teclado.
- **Hoja de consulta:** `flex-direction` define el eje principal; `justify-content` reparte en el eje principal; `align-items` alinea en el eje cruzado; `flex-wrap: wrap` permite saltar de fila; `gap` separa ítems sin márgenes externos; `flex: 1 1 240px` combina `grow`, `shrink` y `basis`.
- **Solucionario y referencias:** [MDN Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox). Si una tarjeta flex desborda en móvil, añade `flex-wrap: wrap` al contenedor y `min-width: 0` al ítem hijo.
