# 02. Sintaxis y estructura HTML

- **Nivel:** Fundamentos
- **Prerrequisitos:** Módulo 01 (entorno VS Code y Live Server).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Comprender qué es **HTML5** y cómo se interpreta un documento desde la primera línea.
2. Distinguir **etiqueta**, **elemento**, **atributo**, **valor** y **elementos vacíos** (`meta`, `br`, `hr`, `img`).
3. Aplicar **anidamiento correcto** sin cruces ni etiquetas sin cerrar.
4. Escribir la estructura obligatoria del documento: `<!doctype html>`, `<html>`, `<head>`, `<body>`, `<title>`, `<meta charset="utf-8">`, `<meta name="viewport">`, `lang`.
5. Documentar código HTML mediante **comentarios** claros e **indentación** coherente y validar el documento.

## Definiciones y sintaxis fundamental

### Anatomía de un elemento HTML
```text
<p class="aviso" lang="es">Texto visible del párrafo</p>
\_/ \___/ \_____/ \_______/ \_______________________/ \__/
 |    |      |        |             contenido        cierre
 |  nombre atributo  valor
apertura
```
- **Etiqueta (tag):** marca delimitada por `<` y `>`. Existen etiquetas de apertura (`<p>`) y de cierre (`</p>`).
- **Elemento:** unidad completa formada por apertura + contenido + cierre (o solo apertura en elementos vacíos).
- **Atributo:** información adicional escrita dentro de la etiqueta de apertura (`nombre="valor"`). Algunos son **booleanos** (`hidden`, `required`).
- **Elementos vacíos (void elements):** no tienen contenido ni etiqueta de cierre, por ejemplo `<meta>`, `<link>`, `<br>`, `<hr>`, `<img>`, `<input>`.

### Anidamiento correcto (regla LIFO: último en abrir, primero en cerrar)
- **Correcto:** `<p>Texto <strong>muy importante</strong> aquí.</p>`
- **Incorrecto (cruce):** `<p>Texto <strong>muy importante</p> aquí.</strong>`

### Estructura mínima de un documento HTML5
```html
<!doctype html>
<!-- Declara al navegador que el documento sigue el estándar HTML5 (evita el modo quirks). -->
<html lang="es">
<head>
    <!-- Define la codificación UTF-8 para soportar tildes, ñ y símbolos sin errores. -->
    <meta charset="utf-8">
    <!-- Ajusta el ancho de la página al ancho real de la pantalla en móviles. -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <!-- Título de la pestaña del navegador y referencia principal en buscadores. -->
    <title>Estructura HTML5 válida</title>
</head>
<body>
    <!-- Todo el contenido visible y accesible para el usuario vive dentro de body. -->
    <h1>Documento HTML5 bien formado</h1>
    <p>Indentación coherente y comentarios útiles facilitan el mantenimiento.</p>
</body>
</html>
```

## Comparativa: `head` vs `body`
| Región | Qué contiene | ¿Se ve en el área de la página? | Ejemplos |
| --- | --- | --- | --- |
| `<head>` | Metadatos e instrucciones para el navegador | No (salvo `<title>` en la pestaña) | `<meta>`, `<title>`, `<link>` |
| `<body>` | Contenido principal para la persona usuaria | Sí | `<h1>`, `<p>`, `<nav>`, `<main>` |

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Omitir `<!doctype html>`. En un documento HTML ordinario, el navegador puede entrar en *quirks mode* (compatibilidad antigua) y altera medidas.
- **Error frecuente 2:** Omitir `<meta charset="utf-8">` o colocarlo después de los primeros 1024 bytes. Puede interpretar incorrectamente caracteres (`Ã¡`, `Ã±`) si no dispone de otra señal de codificación.
- **Error frecuente 3:** Omitir `lang="es"` en `<html>`. Los lectores de pantalla pueden leer el texto con pronunciación de otro idioma.
- **Error frecuente 4:** Comentarios mal delimitados o anidados. Usa `<!-- comentario -->`; evita secuencias que abren o cierran comentarios dentro de ellos.

## Laboratorio y ejercicio asociados
- **Laboratorio 02:** `HTML/Laboratorios/Fundamentos/02-lab-documento-html5-valido/index.html`
- **Ejercicio 02:** `HTML/Ejercicios/Fundamentos/02-estructura-base-y-metadatos/index.html`

## Actividad de transferencia

Compara `<strong><em>texto</em></strong>` con `<strong><em>texto</strong></em>` en dos copias de un documento. Revisa el archivo en el editor, el árbol en DevTools y los mensajes del validador.

**Evidencia de dominio.** Justifica por qué el navegador puede mostrar la página defectuosa y por qué la apariencia por sí sola no verifica la estructura del documento.

## El DOM no es idéntico al archivo fuente

El analizador HTML construye un árbol y puede reparar errores de anidamiento. Algunos cierres son opcionales en contextos concretos, pero durante el aprendizaje conviene escribirlos explícitamente cuando corresponda. Los elementos vacíos no tienen cierre; una barra final no convierte un elemento normal en vacío.

Prueba `<p>Uno<div>Dos</div></p>`: el navegador cierra el párrafo antes del div. Compara Ver código fuente con Elements en DevTools. Corrige el ejemplo usando un div contenedor con un párrafo y otro div hermanos.

## Atributos booleanos y caracteres reservados
`hidden="false"` sigue ocultando el elemento: la presencia del atributo booleano activa su estado. Para desactivarlo, elimina el atributo. Escribe `&amp;lt;` en el código fuente para mostrar un signo menor que y `&amp;amp;` para mostrar un ampersand.

## Preparación para CSS
Una clase puede repetirse en varios elementos; un id debe identificar un único elemento. Usa clases descriptivas y conserva la semántica del HTML. La hoja de estilos externa se enlaza en head con link rel="stylesheet"; no necesita JavaScript.

## Referencias oficiales
- MDN — Conceptos básicos de HTML: https://developer.mozilla.org/es/docs/Learn/Getting_started_with_the_web/HTML_basics
- WHATWG — The document element & metadata: https://html.spec.whatwg.org/multipage/semantics.html
