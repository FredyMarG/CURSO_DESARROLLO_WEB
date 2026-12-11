# 06. Tipografía

Nivel: Fundamentos. Prerrequisitos: HTML y módulos CSS anteriores.

## Objetivo
Construye una jerarquía legible con fuentes, pesos y espaciado.

## Conceptos
### Familias y respaldo
font-family lista alternativas; termina con una familia genérica como sans-serif. Las fuentes locales funcionan sin conexión.

### Fuentes personalizadas
@font-face declara una familia y su archivo local; font-weight identifica el peso disponible y font-display: swap permite mostrar texto mientras carga.

### Jerarquía
font-size establece tamaño, font-weight destaca y line-height sin unidad escala con el tamaño de cada elemento.

### Legibilidad
letter-spacing cambia separación de caracteres; text-align alinea y text-decoration aporta señales. Limita líneas largas y comprueba zoom sin recortar texto.

## Objetivos y criterios de dominio
- Elige una pila de fuentes con respaldo y entiende la selección de peso.
- Construye una escala tipográfica que respete la configuración del usuario.
- Verifica legibilidad, reflujo, subrayado de enlaces y zoom.

## Analogía y modelo mental
La tipografía es como la señalización de una biblioteca: títulos, subtítulos y cuerpo orientan al lector. El tamaño no sustituye la semántica de h1 a h6 aprendida en HTML.

## Propiedades de referencia
| Propiedad | Función |
| --- | --- |
| font-family | Lista de familias preferidas y respaldo genérico. |
| font-size | Tamaño de los caracteres; rem facilita una escala coherente. |
| font-weight | Grosor; 400 suele corresponder a normal y 700 a negrita. |
| font-style | normal, italic u oblique según la familia. |
| font-variant | Variantes como small-caps cuando proceda. |
| line-height | Altura de la caja de línea; un número sin unidad escala con la fuente. |
| text-align | Alineación; start/end siguen la dirección de escritura. |
| text-decoration | Subrayado, tachado y otras líneas decorativas. |
| text-transform | Presentación en mayúsculas, minúsculas o capitalización. |
| letter-spacing / word-spacing | Separación de letras y palabras. |
| text-indent | Sangría de primera línea. |
| white-space | Tratamiento de espacios y saltos de línea. |
| overflow-wrap | Permite dividir palabras largas para evitar desbordamiento. |
| text-overflow | Indica recorte horizontal, por ejemplo con ellipsis. |

## Fuentes locales y respaldo
Para una fuente propia, guarda un archivo WOFF2 con licencia compatible junto al proyecto de práctica. El siguiente ejemplo requiere que exista fonts/mi-fuente.woff2 respecto a style.css; si no existe, utiliza directamente system-ui.

```css
@font-face {
  font-family: "Mi Fuente"; /* Nombre que utilizarás en las reglas. */
  src: url("fonts/mi-fuente.woff2") format("woff2"); /* Ruta relativa a la hoja CSS. */
  font-weight: 400; /* Peso real del archivo de ejemplo. */
  font-style: normal; /* Estilo real del archivo. */
  font-display: swap; /* Permite mostrar una fuente de respaldo mientras carga. */
}
.lectura {
  font-family: "Mi Fuente", system-ui, sans-serif; /* Prioriza la fuente local. */
  font-size: 1rem; /* Respeta la raíz. */
  line-height: 1.6; /* Mantiene separación vertical proporcional. */
  max-width: 65ch; /* Limita aproximadamente la longitud de línea. */
  text-align: start; /* Sigue la dirección de escritura. */
  overflow-wrap: break-word; /* Protege frente a palabras muy largas. */
}
.lectura a {
  text-decoration: underline; /* Distingue enlaces sin depender del color. */
}
```

### Comprueba qué fuente se dibuja

Copia [Montserrat Regular del ejemplo del curso](../../Fundamentos/09.%20Propiedades%20de%20texto/fonts/Montserrat-Regular.ttf) a una carpeta `fonts` junto a tu hoja de práctica. En el bloque `@font-face` anterior, sustituye la declaración de origen por esta:

```css
src: url("fonts/Montserrat-Regular.ttf") format("truetype"); /* Carga el archivo regular desde el disco. */
```

Inspecciona el párrafo en Computed → Rendered Fonts y registra el nombre de la fuente dibujada. Cambia temporalmente la URL a un archivo inexistente y recarga. En Network comprueba el fallo de carga y en Rendered Fonts identifica la fuente de respaldo. Restaura la ruta y repite la comprobación sin conexión. Usa el resultado para explicar por qué el valor declarado de `font-family` puede diferir de la fuente dibujada.

## Truncamiento y accesibilidad
text-overflow:ellipsis suele requerir overflow:hidden, white-space:nowrap y un ancho limitado para una sola línea; no lo uses para ocultar instrucciones esenciales. Prefiere envolver el texto. La justificación puede crear espacios incómodos entre palabras; text-align:start es una base legible. Verifica que no se pierda contenido al ampliar al 200% y al aplicar interlineado 1.5, espaciado entre párrafos de 2em, letras de .12em y palabras de .16em (criterio WCAG de espaciado de texto, cuando corresponda).

## Hoja de trucos
Familia → peso → tamaño → interlineado → longitud de línea → contraste. Inspecciona la fuente realmente renderizada, no solo el nombre declarado. Evita pesos extremadamente finos y no elimines indiscriminadamente subrayados.

## Laboratorio paso a paso
1. Crea un HTML con un article de clase tarjeta y un título y párrafo.
2. Añade una hoja externa y copia estas reglas.

```css
.tarjeta {
  font-family: system-ui, sans-serif; /* Usa fuentes del sistema sin red. */
  font-size: 1rem; /* Respeta el tamaño raíz. */
  line-height: 1.5; /* Interlineado proporcional. */
  max-width: 60ch; /* Limita la longitud aproximada de línea. */
}
.tarjeta h1 {
  font-size: 1.8rem; /* Distingue el encabezado del cuerpo. */
  font-weight: 700; /* Destaca la jerarquía. */
}
```

3. Abre DevTools e inspecciona los estilos computados.
4. Modifica tamaño raíz, peso e interlineado; comprueba el texto con zoom al 200 %.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada declaración con tus palabras.
2. Modifica dos valores y predice el resultado antes de comprobarlo.
3. Aplica lo aprendido a tu portafolio HTML sin cambiar la semántica.

## Pistas y solución
1. Concepto: identifica qué propiedad controla el resultado.
2. Herramienta: usa el inspector de estilos computados.
3. Procedimiento: cambia una propiedad cada vez y registra el antes y después.
4. Solución razonada: Un valor sin unidad multiplica el tamaño de fuente del elemento. En el reto abierto compara los valores computados y justifica tus decisiones; se aceptan soluciones alternativas que mantengan el contenido legible.

## Autoevaluación
¿Qué valor de line-height mantiene una proporción al cambiar font-size?

Respuesta: 1.5. Un valor sin unidad multiplica el tamaño de fuente del elemento.

## Evidencias
Conserva HTML, CSS y capturas de los resultados. Comprueba el contenido al ampliar texto y reducir el ancho.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Práctica independiente y evidencia de dominio

- [Ejercicio asociado](../../Ejercicios/Fundamentos/04a-tipografia/index.html)
- [Lab 06 · Jerarquía tipográfica y legibilidad](../../Laboratorios/Fundamentos/06-lab-tipografia/index.html)

Entrega los archivos, tabla de tamaños y pesos, capturas de lectura normal y ampliada, y nombre de la fuente realmente utilizada.

**Transferencia:** Prueba una fuente local instalada y una familia inexistente con respaldo sans-serif. Compara la fuente renderizada sin descargar recursos externos.

## Buenas prácticas, errores frecuentes, compatibilidad y hoja de consulta
- **Buenas prácticas y errores frecuentes:** declara siempre una pila de respaldo terminada en familia genérica (`sans-serif`, `serif`, `monospace`), usa `line-height` sin unidad (`1.5`–`1.65`) y limita el ancho de lectura con `max-width: 65ch`. Un error común es usar `line-height: 24px` fijo en títulos grandes, provocando solapamiento de líneas.
- **Compatibilidad:** `@font-face` con `woff2` y `font-display: swap` cuenta con soporte universal en navegadores modernos y evita texto invisible durante la carga.
- **Hoja de consulta, solucionario y referencias oficiales:** en `@font-face`, `src: local(...), url('...') format('woff2')` prioriza copia local; si la fuente principal falla, *DevTools → Computed → Rendered Fonts* muestra la fuente de respaldo realmente dibujada. [MDN Styling text](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Text_styling).
