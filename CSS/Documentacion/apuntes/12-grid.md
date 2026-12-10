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

## Objetivos y criterios de dominio
- Distingue celda, línea, pista, área y cuadrícula implícita.
- Elige tamaños de pistas y explica cómo se distribuye el espacio.
- Construye un diseño con áreas nombradas y conserva el orden del documento.

## Analogía y diagrama
Grid se parece a una hoja cuadriculada donde puedes definir el ancho de cada columna y el alto de cada fila.

```text
          línea 1     línea 2     línea 3
fila 1    [       A       ][     B     ]
fila 2    [       C       ][     D     ]
          ← pista columna → 
```

## Tamaños y colocación
| Concepto | Explicación |
| --- | --- |
| auto | Tamaño calculado a partir de contenido, espacio y alineación. |
| fr | Factor flexible del espacio disponible tras tamaños no flexibles y gaps. |
| repeat(3, 1fr) | Tres pistas explícitas de factor igual; sus mínimos pueden ser diferentes. |
| minmax(0, 1fr) | Permite reducir una pista hasta cero y repartir espacio. |
| auto-fill | Crea tantas pistas como quepan; conserva las vacías. |
| auto-fit | Colapsa las pistas repetidas vacías tras colocar ítems. |
| grid-column: 1 / span 2 | Ocupa dos pistas desde la línea uno. |
| grid-auto-rows | Dimensiona filas implícitas. |
| grid-auto-flow: dense | Intenta rellenar huecos; puede cambiar el orden visual respecto al DOM. |

## Cálculo razonado
Una cuadrícula de 720px con columnas 200px 1fr 2fr y gap de 20px deja 480px para las pistas flexibles: 160 y 320px, si los mínimos no obligan a ampliar las pistas. En contenido largo, minmax(0,1fr) evita que la pista imponga su mínimo automático; también debes decidir cómo envolver o desplazar el contenido.

## Áreas nombradas y diseño móvil
```css
.page-layout {
  display: grid; /* Activa filas y columnas. */
  grid-template-columns: minmax(0, 1fr); /* Comienza con una columna adaptable. */
  grid-template-areas: "header" "nav" "main" "aside" "footer"; /* Mantiene la lectura lógica. */
  gap: 1rem; /* Separa las regiones. */
}
.page-layout > header { grid-area: header; } /* Asigna la cabecera. */
.page-layout > nav { grid-area: nav; } /* Asigna la navegación. */
.page-layout > main { grid-area: main; } /* Asigna el contenido principal. */
.page-layout > aside { grid-area: aside; } /* Asigna información complementaria. */
.page-layout > footer { grid-area: footer; } /* Asigna el pie. */
@media (min-width: 60rem) {
  .page-layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr); /* Divide espacio en tres pistas. */
    grid-template-areas: "header header header" "nav main aside" "footer footer footer"; /* Dibuja regiones rectangulares. */
  }
}
```
Las áreas deben ser rectangulares; un punto representa una celda sin nombre. El HTML debe seguir siendo legible sin estilos. Compara este patrón con el proyecto Holy Grail.

## Alineación y subgrid
justify-items y align-items alinean elementos dentro de su área en los ejes en línea y de bloque. place-items combina ambos. justify-content y align-content distribuyen las pistas cuando sobra espacio. place-self cambia la alineación de un ítem. Subgrid reutiliza las pistas del padre en el eje declarado, no copia arbitrariamente toda la cuadrícula; por ejemplo, una tarjeta que abarca tres filas puede alinear su encabezado, descripción y acción con tarjetas vecinas mediante grid-template-rows:subgrid.

## DevTools, errores y buenas prácticas
Activa la superposición Grid, muestra líneas, áreas y tamaños. Compara pistas explícitas e implícitas al añadir elementos. No uses auto-repeat con una pista flexible sin tamaño fijo válido; utiliza un mínimo acotado como minmax(min(100%, 16rem),1fr). Evita alturas fijas que corten texto y dense en secuencias cuyo orden sea significativo. Grid y Flexbox se complementan: estructura bidimensional y distribución interna.

## Hoja de trucos
Contenedor: grid-template-columns/rows, grid-template-areas, gap, grid-auto-flow, grid-auto-rows, place-items. Ítem: grid-column, grid-row, grid-area, place-self. Adaptación: repeat, minmax, auto-fit, auto-fill y subgrid.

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

## Práctica independiente
- [Lab 12 · Pistas vacías y filas implícitas con Grid](../../Laboratorios/Intermedio/12-lab-grid/index.html)

## Referencias
- https://www.w3.org/TR/css-grid-2/
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Errores frecuentes, compatibilidad, hoja de consulta y solucionario
- **Errores frecuentes:** usar `repeat(auto-fit, minmax(260px, 1fr))` sin `min(260px, 100%)` provoca desbordamiento horizontal en pantallas de `240`–`250` px; confundir `auto-fit` (colapsa pistas vacías estirando las ocupadas) con `auto-fill` (conserva pistas vacías reservando su ancho).
- **Compatibilidad:** CSS Grid (`fr`, `repeat`, `minmax`, `grid-template-areas`, `gap`) tiene soporte universal; `subgrid` cuenta con soporte moderno en Chrome, Edge, Firefox y Safari actuales.
- **Hoja de consulta y solucionario:** `grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));` crea rejillas adaptables sin media queries; `grid-auto-rows` controla la altura de las filas implícitas; recuerda respetar el orden del DOM para navegación con `Tab`. [MDN CSS Grid](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids).
