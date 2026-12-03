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
