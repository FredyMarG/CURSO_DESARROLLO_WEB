# 02. Selectores y combinadores

**Nivel:** Fundamentos. **Prerrequisito:** M01. **Competencia:** seleccionar exactamente los elementos previstos sin afectar a otros.

## Selectores simples
`p` selecciona párrafos; `.aviso` selecciona una clase reutilizable; `#principal` selecciona el identificador único; `[required]` selecciona elementos con ese atributo; `[type="email"]` exige ese valor. `*` selecciona todos los elementos.

## Combinadores y agrupación
| Regla | Significado |
| --- | --- |
| `nav a` | Enlaces descendientes de nav a cualquier profundidad |
| `nav > a` | Enlaces hijos directos de nav |
| `h2 + p` | Párrafo inmediatamente siguiente, con el mismo padre |
| `h2 ~ p` | Párrafos hermanos posteriores |
| `h1, h2` | Elementos que coinciden con cualquiera de los selectores |
| `p.aviso` | Párrafos que además tienen la clase aviso |

## Analogía y precisión
Un selector funciona como una condición de búsqueda, no como una instrucción que modifica HTML. La clase etiqueta un grupo de elementos; el ID identifica un elemento único. Un combinador expresa una relación en el árbol del documento.

```text
nav
├── a (hijo directo)
└── div
    └── a (descendiente, no hijo directo)
```

## Atributos y listas de selectores
[attr] comprueba presencia; [attr="valor"] comprueba coincidencia exacta; [attr^="prefijo"] comprueba comienzo, [attr$="final"] terminación y [attr*="parte"] coincidencia de una subcadena. [class~="aviso"] comprueba una palabra completa de una lista separada por espacios. Usa clases para los componentes y reserva selectores de atributo para estados o datos que realmente necesites seleccionar.

## Ejemplo integrado del archivo histórico
```html
<ul class="ingredientes">
  <li>Harina</li>
  <li class="ingrediente-faltante">Levadura</li>
  <li id="ingrediente-secreto">Canela</li>
</ul>
```
```css
.ingredientes li {
  color: #475569; /* Aplica el color base a los elementos de esta lista. */
}
.ingredientes .ingrediente-faltante {
  color: #991b1b; /* Distingue los ingredientes que faltan. */
}
#ingrediente-secreto {
  color: #075985; /* Selecciona un único elemento identificado. */
}
```
Los colores son ilustrativos; comunica también el significado con texto. No se trata de sumar puntos decimales: el módulo 03 explica cómo se comparan selectores en la cascada.

## Comprobación y errores
Predice cuántos elementos coinciden antes de escribir cada regla. Inspecciona las reglas activas. No uses selectores globales como div para un componente específico. Evita cadenas largas que dependen de la estructura exacta del documento. Una lista separada por comas selecciona alternativas; un espacio expresa descendencia. Las pseudoclases y pseudoelementos se estudian sistemáticamente en M10.

## Hoja de trucos
Tipo: p; clase: .aviso; ID: #principal; atributo: [required]; descendiente: nav a; hijo: nav > a; hermano inmediato: h2 + p; hermanos posteriores: h2 ~ p; alternativas: h1, h2.

## Laboratorio reproducible
Crea un archivo HTML con una hoja externa style.css. Añade este contenido dentro de body:

```html
<nav>
  <a href="#inicio">Inicio</a>
  <div><a href="#contacto">Contacto</a></div>
</nav>
<section id="inicio">
  <h2>Noticias</h2>
  <p class="aviso">Primera noticia</p>
  <p>Segunda noticia</p>
</section>
<section id="contacto">
  <label for="correo">Correo</label>
  <input id="correo" type="email" required>
</section>
```

```css
nav a { color: #075985; } /* Selecciona ambos enlaces. */
nav > a { font-weight: bold; } /* Selecciona solo Inicio. */
h2 + p { border-left: 3px solid #075985; } /* Marca la primera noticia. */
h2 ~ p { padding: 8px; } /* Aplica espacio a los dos párrafos. */
input[required] { border: 2px solid #075985; } /* Marca el campo obligatorio. */
```

Inspecciona cada elemento con DevTools. Identifica las reglas coincidentes. No confundas el selector de descendiente con el hijo directo. No elimines el indicador de foco del teclado.

## Ejercicios y soluciones
1. Inicial: selecciona ambos encabezados h1 y h2. Solución: `h1, h2`.
2. Intermedio: selecciona exclusivamente los párrafos con clase aviso. Solución: `p.aviso`.
3. Reto: añade otro párrafo antes del h2 y predice qué ocurre con h2 ~ p. Solución: solo afecta a los hermanos posteriores, no al anterior.

## Autoevaluación
¿Por qué nav > a no selecciona Contacto? Porque el enlace está dentro de un div. ¿Por qué una clase puede reutilizarse mientras que un id debe ser único? Porque la clase agrupa elementos y el id identifica un elemento dentro del documento.

## Siguiente módulo
La cascada y la especificidad explicarán qué declaración gana cuando dos reglas coinciden.

## Referencia

- [Selectores y combinadores — W3C](https://www.w3.org/TR/selectors-4/).

## Práctica independiente y dominio
- [Ejercicio 02 — Selectores y combinadores](../../Ejercicios/Fundamentos/02-selectores-y-combinadores/index.html)
- [Laboratorio 02 — Selectores y árbol DOM](../../Laboratorios/Fundamentos/02-lab-selectores-y-dom/index.html)

Entrega los archivos y una tabla selector → elementos coincidentes antes y después de insertar el div. Explica por qué cambia el resultado.

**Transferencia:** Añade un tercer enlace anidado y un párrafo aviso fuera de section. Limita el selector a section p.aviso y justifica la diferencia.

**Criterio de dominio:** Colorea ambos enlaces con #075985. Aplica negrita exclusivamente a Inicio. Añade al primer párrafo un borde izquierdo sólido de 4px de color #075985. Colorea el texto del párrafo aviso con #991b1b. Explica qué elementos quedan fuera del alcance de cada selector.

## Objetivos, buenas prácticas, compatibilidad y hoja de consulta
- **Objetivos:** distinguir selectores de tipo, clase, ID y atributo, y combinar relaciones de descendencia (` `), hijo directo (`>`), hermano adyacente (`+`) y hermanos generales (`~`).
- **Buenas prácticas y errores frecuentes:** evita cadenas largas de descendientes o selectores por ID para estilos reutilizables; recuerda que `+` y `~` solo seleccionan hermanos **posteriores** y nunca anteriores.
- **Compatibilidad:** todos los selectores básicos y combinadores (` `, `>`, `+`, `~`) cuentan con soporte universal en navegadores modernos.
- **Hoja de consulta y solucionario:** `.clase` selecciona múltiples elementos; `#id` identifica un elemento único; `nav > a` selecciona hijos directos; en el reto, `h2 ~ p` ignora párrafos anteriores a `<h2>`.
