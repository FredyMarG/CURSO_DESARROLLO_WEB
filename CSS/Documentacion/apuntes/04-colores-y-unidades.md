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
  width: 90%; /* Porcentaje del ancho disponible. */
  max-width: 36rem; /* Limita el ancho en pantallas grandes. */
  margin: 1rem auto; /* Centra horizontalmente y separa verticalmente. */
  padding: 1rem; /* Espacio interior basado en la raíz. */
  box-sizing: border-box; /* Incluye relleno en el ancho. */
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

Prueba el ancho a 320px y 1024px, amplía el zoom al 200% y cambia el tamaño de fuente predeterminado. Inspecciona width, font-size y padding computados. No fijes la fuente raíz en píxeles solo para simplificar conversiones.

## Ejercicios y solucionario
1. Convierte #ff0000 a RGB. Solución: rgb(255 0 0).
2. Si la raíz mide 20px, calcula 1.25rem. Solución: 25px.
3. Una caja con font-size: 18px tiene padding: 2em. Solución: 36px en cada lado.
4. Diferencia rgba con alfa de opacity: la primera afecta al color, la segunda al grupo visual completo.
5. Corrige una tarjeta que desborda a 320px por width: 600px. Solución: usa width: 90%, max-width: 600px y box-sizing: border-box; comprueba también el contenido.

## Autoevaluación y evidencia
Explica por qué rem resulta útil para tamaños de texto, cuándo un porcentaje depende de la propiedad y cómo validar contraste. Guarda los archivos del laboratorio y registra los valores computados a dos tamaños de pantalla.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS/length
- https://developer.mozilla.org/en-US/docs/Web/CSS/color_value
- https://www.w3.org/TR/WCAG22/
