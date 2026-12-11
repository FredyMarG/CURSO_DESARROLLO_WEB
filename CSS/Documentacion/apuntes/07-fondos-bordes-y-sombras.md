# 07. Fondos, bordes y sombras

Nivel: Fundamentos. Prerrequisitos: HTML y módulos CSS anteriores.

## Objetivo
Estiliza componentes sin comprometer la lectura ni la semántica.

## Conceptos
### Capas de fondo
background-color aporta respaldo; background-image admite gradientes e imágenes. La primera capa se dibuja encima de las posteriores.

### Imágenes y gradientes
background-size: cover llena el área y puede recortar; contain conserva la imagen completa. background-position decide su alineación.

### Bordes
border define ancho, estilo y color; border-radius redondea esquinas. Un borde no sustituye el indicador de foco.

### Sombras
box-shadow recibe desplazamiento horizontal, vertical, desenfoque, expansión y color; text-shadow no tiene expansión. Conserva contraste sin depender de sombras.

## Objetivos y criterios de dominio
- Diferencia fondo, borde, contorno y sombra.
- Construye fondos con color de respaldo, imágenes locales o gradientes.
- Explica cómo el orden de capas y la transparencia afectan a la lectura.

## Analogía y diagrama
Una tarjeta es una superficie pintada; el borde define su límite y la sombra sugiere profundidad. Un contorno de foco funciona como señal de interacción, no como decoración prescindible.

```text
texto y contenido
        ↓
primera capa de background-image
capas de fondo posteriores
background-color (respaldo)
        ↓
borde; sombra alrededor de la caja
```

## Referencia de fondos y bordes
| Propiedad | Uso |
| --- | --- |
| background-color | Color de respaldo. |
| background-image | Una o varias imágenes o gradientes. |
| background-repeat | Controla repetición. |
| background-position | Posición de la imagen dentro del área de posicionamiento. |
| background-size | cover, contain, auto o dimensiones explícitas. |
| background-attachment | scroll, fixed o local; fixed se refiere normalmente al viewport. |
| background-origin / background-clip | Área de posicionamiento y área hasta la que se pinta. |
| border | Grosor, estilo y color; se puede especificar por lado. |
| border-radius | Radio de esquinas; admite valores elípticos con /. |
| outline | Contorno que no ocupa espacio del modelo de caja; útil para foco. |

Un atajo background reinicia también propiedades de fondo no especificadas. Conserva el color de respaldo dentro del atajo o decláralo después. Una imagen decorativa de fondo no reemplaza una imagen HTML informativa con texto alternativo.

## Gradientes y composición
linear-gradient sigue una dirección, radial-gradient se expande desde un centro y conic-gradient gira alrededor de un centro. Todos producen imágenes CSS. El ejemplo histórico con una imagen base64 se sustituye por una composición reproducible sin datos incrustados extensos.

```css
.muestra-lineal {
  background-color: #e0f2fe; /* Respaldo sólido. */
  background-image: linear-gradient(135deg, #fff, #e0f2fe); /* Mezcla en diagonal. */
}
.muestra-radial {
  background-color: #0f172a; /* Respaldo oscuro. */
  background-image: radial-gradient(circle, #075985, #0f172a); /* Expande color desde el centro. */
  color: #f8fafc; /* Mantiene texto claro. */
}
.muestra-conica {
  width: 8rem; /* Ancho de la muestra. */
  height: 8rem; /* Alto de la muestra. */
  border-radius: 50%; /* Forma circular. */
  background: conic-gradient(#075985, #38bdf8, #075985); /* Mezcla angular. */
}
```
Si quieres una imagen de fondo local, guarda foto.jpg junto a la hoja y utiliza background: #0f172a url("foto.jpg") center / cover no-repeat. No incorpores texto esencial en la imagen.

## Sombras y contornos
```css
.panel {
  border: 1px solid #64748b; /* Delimita la superficie. */
  border-radius: .75rem; /* Redondea esquinas. */
  box-shadow: 0 4px 12px 0 rgb(0 0 0 / 15%); /* X, Y, desenfoque, expansión y color. */
}
.panel h2 {
  text-shadow: 0 1px 2px rgb(0 0 0 / 15%); /* X, Y, desenfoque y color, sin expansión. */
}
.panel a:focus-visible {
  outline: 2px solid #075985; /* Señala foco de teclado. */
  outline-offset: 3px; /* Separa el contorno del enlace. */
}
```
box-shadow admite inset para sombras interiores y varias sombras separadas por comas. En color #0007 el alfa es 7/15, aproximadamente 47%, no 70%. filter:drop-shadow() sigue la silueta visible del contenido y se amplía en M18; no se exige en Fundamentos.

## Errores y hoja de trucos
Evita fondos animados que interfieran con la lectura, texto sobre imágenes sin respaldo y sombras tan intensas que parezcan bordes. Comprueba el contraste del texto y de los indicadores de foco. Distingue cover (puede recortar) de contain (puede dejar espacio). El orden de box-shadow es X, Y, blur, spread, color; text-shadow no usa spread. Un borde ocupa espacio de caja; un outline normalmente no.

## Laboratorio paso a paso
1. Crea un HTML con un article de clase tarjeta y un título y párrafo.
2. Añade una hoja externa y copia estas reglas.

```css
.tarjeta {
  background-color: #e0f2fe; /* Respaldo si el gradiente no se aplica. */
  background-image: linear-gradient(135deg, #fff, #e0f2fe); /* Transición suave. */
  color: #0c4a6e; /* Texto oscuro para contraste. */
  border: 1px solid #075985; /* Delimita la tarjeta. */
  border-radius: 12px; /* Redondea esquinas. */
  padding: 1rem; /* Separa contenido del borde. */
  box-shadow: 0 4px 12px #0002; /* Añade profundidad moderada. */
}
```

3. Abre DevTools e inspecciona los estilos computados.
4. Crea una tarjeta legible con fondo sólido de respaldo, compara sombras y verifica contraste.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada declaración con tus palabras.
2. Modifica dos valores y predice el resultado antes de comprobarlo.
3. Aplica lo aprendido a tu portafolio HTML sin cambiar la semántica.

## Pistas y solución
1. Concepto: identifica qué propiedad controla el resultado.
2. Herramienta: usa el inspector de estilos computados.
3. Procedimiento: cambia una propiedad cada vez y registra el antes y después.
4. Solución razonada: border-radius define los radios de las esquinas. En el reto abierto compara los valores computados y justifica tus decisiones; se aceptan soluciones alternativas que mantengan el contenido legible.

## Autoevaluación
¿Qué propiedad redondea las esquinas de una tarjeta?

Respuesta: border-radius. border-radius define los radios de las esquinas.

## Evidencias
Conserva HTML, CSS y capturas de los resultados. Comprueba el contenido al ampliar texto y reducir el ancho.

## Referencias
- https://www.w3.org/TR/css-backgrounds-3/
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Práctica independiente y evidencia de dominio

- [Ejercicio asociado](../../Ejercicios/Fundamentos/04b-fondos-bordes-y-sombras/index.html)
- [Lab 07 · Tarjeta con gradiente, borde y sombra](../../Laboratorios/Fundamentos/07-lab-fondos-bordes-y-sombras/index.html)

Entrega HTML y CSS, capturas con y sin gradiente/sombra, medidas de borde y contraste comprobado sobre ambos fondos.

**Transferencia:** Personaliza la tarjeta de presentación del curso con una combinación legible. Distingue borde, sombra y outline sin retirar el foco.

En el laboratorio registra el ancho de borde en Box Model y enfoca el enlace con Tab. Desactiva temporalmente la sombra de la tarjeta y comprueba que el ancho de borde se conserva y que el foco sigue visible. Desactiva después el gradiente y verifica que el texto se mantiene legible sobre el fondo sólido. Restaura ambas declaraciones al concluir.

## Buenas prácticas, errores frecuentes, compatibilidad y hoja de consulta
- **Buenas prácticas y errores frecuentes:** declara siempre un `background-color` sólido antes de `background-image: linear-gradient(...)` como respaldo para alto contraste o fallo de carga; nunca sustituyas `outline` de `:focus-visible` por un `box-shadow` tenue sin contraste (`>= 3:1`). Recuerda que `border` suma al tamaño total si no usas `box-sizing: border-box`, mientras que `box-shadow` y `outline` no alteran las dimensiones del layout.
- **Compatibilidad:** `background`, `linear-gradient()`, `border-radius`, `box-shadow` y `text-shadow` tienen soporte universal en navegadores modernos.
- **Hoja de consulta y solucionario:** `background-color` (respaldo) + `background-image` (gradiente o imagen); `border: ancho estilo color`; `box-shadow: x y desenfoque extensión color`. Al desactivar la sombra, `Box Model` conserva idéntico el ancho de `border`.
