# 01. Introducción a CSS

**Nivel:** Fundamentos. **Prerrequisito:** HTML5 básico. **Objetivo:** conectar una hoja externa, interpretar una regla e inspeccionar el estilo aplicado.

## Concepto
CSS describe la presentación de un documento; HTML conserva su estructura y significado. El navegador aplica las reglas a los elementos seleccionados. Los conflictos entre reglas se estudian en el módulo 03.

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
- [Material original de fundamentos](apuntes/CSS.md).
- [Curso CSS](../index.html).
