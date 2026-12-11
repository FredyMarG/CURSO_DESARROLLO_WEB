# 04. Colores y unidades

**Nivel:** Fundamentos. **Prerrequisitos:** M01–M03. **Competencia:** elegir colores accesibles y unidades adecuadas al contexto, comprobar su resultado en DevTools y adaptar un componente sin romper su lectura.

## Formatos de color
HEX expresa canales rojo, verde y azul en hexadecimal. #075985 equivale a rgb(7 89 133). #fff abrevia #ffffff. El cuarto canal de #RRGGBBAA expresa alfa. RGB combina tres canales; HSL representa tono, saturación y luminosidad. El tono se expresa habitualmente en grados y las otras dos cantidades en porcentajes.

```css
.aviso {
  color: #075985; /* Color del texto. */
  background-color: rgb(224 242 254 / 80%); /* Fondo con alfa parcial. */
  border-color: hsl(201 80% 35%); /* Tono, saturación y luminosidad. */
}
```

Alfa en un color afecta a ese color; opacity afecta al elemento completo, incluido su contenido, y puede crear un contexto de apilamiento. El resultado de la transparencia depende del fondo real. currentColor toma el valor de color del elemento.

## Contraste y significado
WCAG 2.2 AA exige normalmente 4.5:1 para texto de tamaño normal y 3:1 para texto grande (al menos 18 pt o 14 pt en negrita); hay excepciones específicas. Comprueba el contraste efectivo, especialmente con gradientes o transparencias. No uses únicamente el color para comunicar un error: añade texto, icono o una indicación equivalente.

## Unidades y contexto
| Unidad | Referencia |
| --- | --- |
| px | Píxel CSS; no necesariamente un píxel físico |
| % | Referencia definida por la propiedad; por ejemplo, el ancho del bloque contenedor en width |
| em | Tamaño de fuente del propio elemento; en font-size, el tamaño de fuente heredado |
| rem | Tamaño de fuente del elemento raíz |
| vw / vh | 1% del ancho / alto de viewport de referencia |
| vmin / vmax | 1% de la menor / mayor dimensión de viewport de referencia |
| svh / lvh / dvh | Viewport pequeño, grande o dinámico; ampliación M20 |

Si la fuente raíz es 16px, 1.5rem equivale a 24px. Si un elemento tiene font-size: 20px, su padding: 1em equivale a 20px. Los porcentajes no siempre se calculan respecto de la misma dimensión. Un valor cero sin unidad es válido para muchas longitudes. Para line-height, un número sin unidad permite un interlineado proporcional.

## Conversión de colores y mediciones
Un color hexadecimal de seis dígitos representa rojo, verde y azul en pares. Cada canal va de 00 a ff (0 a 255). Por ejemplo, #e7ac08 equivale a rgb(231 172 8). #000 es negro, #fff es blanco y las formas cortas duplican cada dígito. Un octavo dígito hexadecimal permite incorporar alfa mediante el formato #RRGGBBAA de ocho dígitos. En rgb(), el valor posterior a / representa alfa.

## Ejemplos recuperados de las hojas originales
```css
.muestra-color {
  width: 100px; /* Define un ancho para observar el color. */
  height: 100px; /* Define un alto cuadrado de demostración. */
  background-color: rgb(231 172 8); /* Combina tres canales de color. */
  margin: 20px; /* Separa la muestra de otras cajas. */
}
.muestra-unidades {
  width: 90%; /* Se adapta al ancho del bloque contenedor. */
  max-width: 60ch; /* Limita el ancho aproximadamente por la medida del carácter cero. */
  min-height: 50vh; /* Ilustra una altura mínima basada en el viewport. */
  padding: 1em; /* Usa la fuente computada del elemento como referencia. */
  line-height: 1.5; /* Mantiene un interlineado proporcional y legible. */
  color: #334155; /* Define un texto oscuro. */
  background-color: #ededed; /* Proporciona fondo claro. */
}
```
ch no es el número exacto de caracteres que caben: se basa en la medida de avance del glifo cero de la fuente. Evita line-height:1ch, porque puede resultar demasiado pequeño para una línea de texto. La altura de 50vh es una demostración; usar min-height permite crecer si el contenido lo necesita.

## Diagrama de referencias
```text
raíz: font-size 16px → 2rem = 32px
elemento: font-size 20px → padding 2em = 40px
contenedor: ancho 400px → width 50% = 200px
viewport: ancho 1000px → 1vw = 10px
```

## Errores frecuentes y criterios de dominio
- No confundas transparencia de color con opacity de un elemento completo.
- No presupongas que todos los porcentajes se calculan con el mismo tamaño.
- No limites la altura de texto con un valor fijo solo para igualar cajas.
- Comprueba contraste sobre el fondo efectivo y conserva información textual.
- Predice el valor computado de una medida antes de inspeccionarla en DevTools.

## Hoja de trucos
px: píxel CSS; rem: fuente raíz; em: fuente contextual; ch: avance del cero; %: referencia de la propiedad; vw/vh: viewport. HEX, RGB y HSL son representaciones de color; alfa controla transparencia.

## Laboratorio reproducible
Crea un HTML válido con una hoja externa style.css. Dentro de body añade:

```html
<article class="tarjeta">
  <h1>Aprender CSS</h1>
  <p>Unidades relativas y contraste.</p>
  <p class="aviso">Importante: conserva la legibilidad.</p>
</article>
```

```css
.tarjeta {
  max-width: 36rem; /* Limita el ancho en pantallas grandes. */
  margin: 1rem auto; /* Centra horizontalmente y separa verticalmente. */
  padding: 1rem; /* Espacio interior basado en la raíz. */
  background-color: #fff; /* Fondo claro. */
  color: #1e293b; /* Texto oscuro. */
  font-size: 1rem; /* Respeta el tamaño base del navegador. */
  line-height: 1.5; /* Proporción sin unidad. */
}
.aviso {
  color: #075985; /* Texto azul oscuro. */
  background-color: #e0f2fe; /* Fondo azul claro opaco. */
  padding: .5em; /* Depende de la fuente del elemento. */
}
```

Prueba el ancho a 320px y 1024px, amplía el zoom al 200% y cambia el tamaño de fuente predeterminado. Inspecciona width, font-size y padding computados. La tarjeta usa el ancho automático del bloque. Para estudiar porcentajes sin sumar relleno al ancho declarado, prueba `width: 50%` en el encabezado y mide el resultado respecto al espacio que tiene dentro de la tarjeta. Conserva el tamaño raíz predeterminado al terminar.

## Ejercicios y solucionario
1. Convierte #ff0000 a RGB. Solución: rgb(255 0 0).
2. Si la raíz mide 20px, calcula 1.25rem. Solución: 25px.
3. Una caja con font-size: 18px tiene padding: 2em. Solución: 36px en cada lado.
4. Diferencia rgba con alfa de opacity: la primera afecta al color, la segunda al grupo visual completo.
5. Corrige una tarjeta que desborda a 320px porque tiene `width: 600px`. Solución: retira el ancho fijo y conserva `max-width: 600px`. Comprueba el ancho calculado y que se lea todo el texto. En M05 estudiarás cómo el relleno y el borde influyen en la medida exterior.

## Autoevaluación y evidencia
Explica por qué rem resulta útil para tamaños de texto, cuándo un porcentaje depende de la propiedad y cómo validar contraste. Guarda los archivos del laboratorio y registra los valores computados a dos tamaños de pantalla.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS/length
- https://developer.mozilla.org/en-US/docs/Web/CSS/color_value
- https://www.w3.org/TR/WCAG22/

## Práctica independiente y evidencia de dominio

- [Ejercicio de colores y unidades](../../Ejercicios/Fundamentos/03a-colores-y-unidades/index.html)
- [Laboratorio 04 — Colores, contraste y unidades](../../Laboratorios/Fundamentos/04-lab-colores-y-unidades/index.html)

Predice y comprueba la fuente, el relleno y el tamaño del título para raíces de 16px y 20px. Entrega HTML, CSS, valores calculados, comprobación de contraste y explicación de la diferencia entre alfa y opacity. Aplica lo aprendido al proyecto de tarjeta de presentación sin exigir contenidos de niveles posteriores.

## Objetivos, analogía, buenas prácticas y hoja de consulta
- **Objetivos:** elegir entre `hex`, `rgb()`, `hsl()` y canales alfa sin afectar la legibilidad, y distinguir unidades absolutas (`px`) de relativas (`%`, `em`, `rem`, `vw`/`vh`).
- **Analogía:** `rem` es como medir en múltiplos de la regla maestra del documento (`html`), mientras que `em` cambia de escala según el tamaño de fuente de cada caja local.
- **Buenas prácticas:** usa `rem` para tipografía y espaciados globales, respeta el contraste mínimo WCAG (`4.5:1` en texto normal y `3:1` en texto grande), y prefiere `rgba()`/`hsla()` sobre `opacity` cuando solo el fondo deba ser translúcido.
- **Referencias oficiales y hoja de consulta:** [MDN CSS Values and Units](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Values_and_units) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/). Usa `max-width: 100%` para evitar desbordamientos con `px` fijos.
