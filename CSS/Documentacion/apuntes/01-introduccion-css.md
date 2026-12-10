# 01. Introducción a CSS

**Nivel:** Fundamentos. **Prerrequisito:** HTML5 básico. **Objetivo:** conectar una hoja externa, interpretar una regla e inspeccionar el estilo aplicado.

## Concepto
CSS describe la presentación de un documento; HTML conserva su estructura y significado. El navegador aplica las reglas a los elementos seleccionados. Los conflictos entre reglas se estudian en el módulo 03.

## Objetivos y criterios de dominio
- Identifica selector, declaración, propiedad y valor.
- Diferencia estilos en línea, internos y externos; explica cuándo conviene cada uno.
- Comprueba que una hoja externa puede reutilizarse entre páginas y diagnostica una ruta incorrecta.

## Analogía y modelo mental
HTML aporta la estructura y el significado, como los planos y paredes de una casa; CSS decide sus acabados y distribución visual. Cambiar una regla no cambia el significado de un encabezado o un enlace.

```text
HTML (estructura) + CSS (reglas)
                 ↓
        navegador: selección y cascada
                 ↓
         cálculo de cajas y dibujo
```

## Sintaxis de una regla
```css
/* El selector identifica los elementos que recibirán las declaraciones. */
p {
  color: #1e293b; /* Propiedad: color; valor: un color oscuro. */
  font-size: 1rem; /* Segunda declaración, separada por punto y coma. */
}
```
Las llaves delimitan un bloque de declaraciones. Los comentarios se escriben entre /* y */. Una declaración no reconocida normalmente se ignora; un error de sintaxis puede afectar también a declaraciones vecinas. No confundas el nombre de una propiedad con su valor.

## Formas de aplicar CSS
| Método | Dónde se escribe | Cuándo utilizarlo |
| --- | --- | --- |
| Externo | Archivo .css enlazado desde head | Sitios y componentes reutilizables; opción habitual. |
| Interno | Elemento style dentro de head | Pruebas pequeñas o documentos autónomos. |
| En línea | Atributo style de un elemento | Demostración puntual de una declaración; evita repetirlo para diseñar sitios. |

Una misma hoja puede enlazarse en index.html y contacto.html. Desde una subcarpeta, la ruta cambia según la posición del documento. El navegador resuelve las rutas de imágenes de una hoja CSS respecto a la propia hoja, no al HTML.

## Inspección paso a paso
1. Abre DevTools y selecciona un elemento en Elements.
2. En Styles, identifica las declaraciones activas, tachadas e inválidas.
3. En Computed, observa el valor resuelto y su origen.
4. En Network, recarga y comprueba que el archivo CSS se entrega correctamente. Si trabajas con file://, no esperes necesariamente una respuesta HTTP.
5. Cambia una declaración en el inspector; recargar descarta normalmente el cambio. Traslada la corrección al archivo real.

## Errores frecuentes
No uses etiquetas antiguas como font para presentar contenido. No agregues extensiones dobles como style.css.txt. Respeta rutas y mayúsculas, especialmente al publicar. Si el navegador conserva una versión anterior, comprueba caché y el contenido de la respuesta antes de añadir !important.

## Hoja de trucos
selector { propiedad: valor; } → regla; link rel="stylesheet" → hoja externa; Styles → reglas coincidentes; Computed → valores resueltos; Network → carga de recursos.

## Laboratorio con archivos reales
Crea una carpeta `primera-css` con `index.html` y `style.css` en VS Code. Abre la carpeta y usa Live Server o abre el HTML directamente sin conexión.

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Primera hoja CSS</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Mi portafolio</h1>
  <p>Estoy aprendiendo CSS.</p>
</body>
</html>
```

El enlace en `head` carga el archivo relativo a `index.html`; el encabezado y el párrafo mantienen su semántica HTML. La declaración del viewport permite probar distintos anchos de pantalla.

```css
/* Selecciona los encabezados de nivel uno. */
h1 {
  color: #075985; /* Define un azul oscuro legible sobre blanco. */
}
/* Selecciona todos los párrafos. */
p {
  font-size: 1rem; /* Usa el tamaño de fuente raíz como referencia. */
}
```

## Comprobación y errores frecuentes
Inspecciona el h1 en DevTools > Styles, cambia el color y localiza el archivo de origen. Renombra temporalmente style.css y comprueba qué ocurre; restaura el nombre. Si el estilo no se aplica, revisa la ruta, las llaves y la ortografía de la propiedad. El editor integrado del módulo simula CSS interno; no sustituye la práctica con dos archivos.

## Reto y solucionario
Cambia únicamente el título a otro azul oscuro y añade un segundo párrafo. Verifica que los dos párrafos reciben la misma declaración. Solución: modifica `color` dentro de `h1` y añade el elemento `p` en HTML; no repitas la regla CSS. Explica por qué el contenido sigue visible sin la hoja de estilos.

## Referencia y ampliación
- [Material original de fundamentos](CSS.md).
- [Curso CSS](../../index.html).
- [Sintaxis CSS — W3C](https://www.w3.org/TR/css-syntax-3/).

### Estilos del navegador

Abre el HTML del laboratorio con la hoja vinculada y desactiva temporalmente el elemento `link` desde Elements. Inspecciona el título de nuevo. En Chrome y Edge, Styles muestra las reglas predeterminadas bajo «user agent stylesheet». Anota qué tamaño y márgenes aporta el navegador y qué declaración de autor desaparece al desactivar la hoja. Vuelve a activar el enlace y comprueba el valor resultante en Computed.

## Práctica independiente y dominio
- [Ejercicio 01 — Primera hoja de estilos](../../Ejercicios/Fundamentos/01-primera-hoja-de-estilos/index.html)
- [Laboratorio 01 — CSS externo y DevTools](../../Laboratorios/Fundamentos/01-lab-css-externo-y-devtools/index.html)

Entrega ambos archivos, captura de Styles con el origen de color y explicación del fallo de ruta. La simulación no sustituye la comprobación de la hoja externa.

**Transferencia:** Añade otra página en una subcarpeta y enlaza la misma hoja mediante ../style.css; verifica la carga.

**Criterio de dominio:** Aplica #075985 únicamente al título mediante una regla h1. Configura font-size: 16px para los dos párrafos con una regla p. Conserva el contenido HTML y verifica que la regla se reutiliza. Explica por qué funciona sin depender del color solamente.

## Buenas prácticas y hoja de consulta
- **Buenas prácticas:** mantén el CSS en hojas externas (`.css`) enlazadas en `<head>`, evita estilos `style=""` en línea y comenta el propósito de cada bloque o regla no obvia.
- **Hoja de consulta rápida:** `<link rel="stylesheet" href="estilos.css">` conecta la hoja; `selector { propiedad: valor; }` define una regla; en DevTools, *Elements → Styles* muestra el origen y *Computed* el valor final aplicado.
