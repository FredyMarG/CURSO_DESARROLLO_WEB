# 03. Textos y listas

- **Nivel:** Fundamentos
- **Prerrequisitos:** Módulo 02 (estructura y anidamiento HTML5).
- **Conexión:** 100 % offline.

## Objetivos de aprendizaje
1. Construir una **jerarquía lógica de encabezados** (`<h1>` a `<h6>`) sin saltar niveles por estética.
2. Estructurar párrafos (`<p>`), saltos de línea semánticos (`<br>`) y separadores temáticos (`<hr>`).
3. Aplicar énfasis y semántica en línea: `<strong>`, `<em>`, `<blockquote cite>`, `<q>`, `<cite>`, `<abbr title>`, `<time datetime>`, `<code>`, `<pre>`.
4. Representar caracteres especiales mediante entidades HTML (`&lt;`, `&gt;`, `&amp;`, `&quot;`, `&nbsp;`).
5. Elegir correctamente entre **listas ordenadas** (`<ol>`), **listas desordenadas** (`<ul>`), **listas de descripción** (`<dl>`, `<dt>`, `<dd>`) y **listas anidadas**.

## Jerarquía de encabezados y texto semántico
- Usa **un único `<h1>` principal** por página que resuma el tema central.
- Respeta el orden `<h1>` → `<h2>` → `<h3>` sin saltar de `<h1>` a `<h4>` solo porque quieres letra más pequeña (el tamaño visual corresponde a CSS).
- `<p>` agrupa párrafos independientes; `<br>` solo se usa cuando el salto forma parte del contenido (poemas, direcciones postales), **nunca** para crear espacio vertical entre párrafos.
- `<hr>` representa un cambio de tema o escena dentro de una sección, no una simple línea decorativa.

### Comparativa de etiquetas en línea
| Etiqueta | Significado semántico | Cuándo usarla |
| --- | --- | --- |
| `<strong>` | Gran importancia, urgencia o gravedad | Advertencias clave o términos críticos |
| `<em>` | Énfasis que cambia el matiz de la frase | «No *hoy*, sino mañana» |
| `<blockquote cite="...">` | Cita extensa en bloque con fuente opcional | Párrafos citados de otro autor |
| `<q>` / `<cite>` | Cita corta en línea / título de obra | Referenciar un libro o artículo |
| `<abbr title="...">` | Abreviatura o acrónimo con expansión | `<abbr title="HyperText Markup Language">HTML</abbr>` |
| `<time datetime="...">` | Fecha u hora legible por máquinas | `<time datetime="2026-12-02">2 de diciembre</time>` |
| `<code>` / `<pre>` | Fragmento de código / texto preformateado | Comandos, etiquetas y bloques con indentación |

### Entidades de caracteres esenciales
- `&lt;` produce `<` (evita que el navegador interprete una etiqueta real al mostrar código).
- `&gt;` produce `>`.
- `&amp;` produce `&`.
- `&quot;` produce `"`.

## Tipos de listas en HTML5
```html
<!-- Lista desordenada: el orden de los elementos no altera el significado. -->
<ul>
    <li>HTML5 para estructura</li>
    <li>Accesibilidad desde el inicio</li>
</ul>

<!-- Lista ordenada: secuencia estricta de pasos o clasificación. -->
<ol>
    <li>Crear el archivo index.html</li>
    <li>Abrir con Live Server
        <ul>
            <li>Revisar consola sin errores</li>
            <li>Verificar codificación UTF-8</li>
        </ul>
    </li>
</ol>

<!-- Lista de descripción: pares término-definición ideales para glosarios. -->
<dl>
    <dt>HTML</dt>
    <dd>Lenguaje de marcado para estructurar documentos web.</dd>
    <dt>DOM</dt>
    <dd>Representación en árbol del documento que construye el navegador.</dd>
</dl>
```

> **Regla crítica de anidamiento:** dentro de `<ul>` o `<ol>`, los hijos directos **solo pueden ser `<li>`**. Si anidas una sublista, colócala *dentro* de un `<li>`, nunca como hermana directa entre dos `<li>`.

## Buenas prácticas y errores frecuentes
- **Error frecuente 1:** Usar `<b>` e `<i>` por defecto para resaltar importancia. Usa `<strong>` y `<em>` cuando haya intención semántica.
- **Error frecuente 2:** Escribir `<br><br><br>` para separar secciones. Usa `<p>` o `<section>`.
- **Error frecuente 3:** Anidar `<ul>` directamente dentro de `<ul>` sin envolverla en un `<li>`.

## Laboratorio y ejercicio asociados
- **Laboratorio 03:** `HTML/Laboratorios/Fundamentos/03-lab-articulo-tecnico-y-glosario/index.html`
- **Ejercicio 03:** `HTML/Ejercicios/Fundamentos/03-jerarquia-de-textos-y-listas/index.html`

## Actividad de transferencia

Estructura las instrucciones de una receta y su glosario. Representa los pasos con una lista ordenada, los utensilios con una lista sin ordenar y dos términos con una lista de descripciones.

**Evidencia de dominio.** Explica a partir del significado qué cambiaria si el lector reordenara cada lista. Comprueba que las sublistas están dentro de un elemento de lista.

## Referencias oficiales
- MDN — Fundamentos de texto en HTML: https://developer.mozilla.org/es/docs/Learn/HTML/Introduction_to_HTML/HTML_text_fundamentals
- WHATWG — Grouping content (`ol`, `ul`, `dl`, `pre`, `blockquote`): https://html.spec.whatwg.org/multipage/grouping-content.html
