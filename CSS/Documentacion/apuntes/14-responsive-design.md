# 14. Responsive Design

Nivel: Intermedio. Prerrequisitos: módulos 01–13.

## Objetivo
Adapta el contenido a diferentes ventanas y dispositivos con diseño mobile first.

## Conceptos
### Mobile first
Comienza con una disposición sencilla y agrega cambios cuando el contenido lo requiera. Usa viewport meta en HTML, anchuras fluidas y evita definir puntos de ruptura por modelos concretos de dispositivos.

### Media queries
@media (min-width:...) amplía la disposición a partir de un ancho. Consulta preferencias como reduced-motion cuando sea relevante. Prueba anchos intermedios, orientación y zoom.

### Multimedia adaptable
max-width:100% y height:auto conservan proporción en imágenes. object-fit:cover recorta contenido reemplazado dentro de una caja y contain lo mantiene completo; object-position controla alineación. picture, source, srcset y sizes seleccionan recursos desde HTML.

### Composición flexible
Flexbox y Grid permiten adaptar contenido sin muchas consultas. El patrón Holy Grail combina cabecera, columnas y pie; el DOM mantiene su orden de lectura. Container Queries y feature queries se profundizan en M19 y M20.

## Laboratorio paso a paso
1. Crea un HTML válido con lang, meta viewport y una hoja CSS externa vinculada.
2. Dentro de body, añade el fragmento de práctica. Los elementos se eligen por su significado; class permite seleccionar sin alterar la semántica.

```html
<main class="sitio"><article><h1>Portafolio</h1><p>Presentación del proyecto.</p></article><article><h2>Recursos</h2><p>Información complementaria.</p></article></main>
```

3. Copia las reglas en la hoja externa.

```css
.sitio {
  display: grid; /* Organiza el contenido en una columna inicial. */
  gap: 1rem; /* Separa las regiones. */
}
.sitio article {
  min-width: 0; /* Evita mínimos automáticos innecesarios. */
  padding: 1rem; /* Mantiene espacio de lectura. */
  background: #e0f2fe; /* Distingue la región. */
  color: #0c4a6e; /* Mantiene contraste. */
}
@media (min-width: 40rem) {
  .sitio {
    grid-template-columns: 2fr 1fr; /* Añade columnas cuando existe espacio. */
  }
}
```

4. Abre DevTools, inspecciona los estilos computados y cambia una declaración a la vez.
5. Reduce y amplía el visor alrededor de 40rem. Comprueba el orden de lectura, zoom y ausencia de desplazamiento horizontal.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica cada regla.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al portafolio HTML sin cambiar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica la propiedad que controla la distribución o estado.
2. Inspecciona la caja y las reglas aplicadas.
3. Cambia una declaración por vez y registra el resultado.
4. Mobile first parte de una composición sencilla y añade reglas para anchos mayores. En el reto abierto, comprueba el comportamiento en dos anchos y justifica la solución con evidencias.

## Autoevaluación
¿Qué enfoque comienza con un diseño pequeño y lo amplía según el espacio?

Respuesta: Mobile first. Mobile first parte de una composición sencilla y añade reglas para anchos mayores.

## Evidencia
Conserva HTML, CSS y capturas, verifica teclado, zoom y ausencia de contenido perdido.

## Referencias
- [Lab 14 · Punto de ruptura por contenido](../../Laboratorios/Intermedio/14-lab-responsive-design/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** *Mobile First* construye primero un puente peatonal sólido que cabe en cualquier calle estrecha y luego añade carriles con `@media (min-width: ...)` cuando el espacio real lo permite, en lugar de encoger una autopista a golpes de sobrescritura.
- **Ejemplo comentado línea por línea:**
```css
img {
  display: block;          /* Elimina el espacio inferior de línea base en imágenes. */
  max-width: 100%;         /* Evita que una imagen supere el ancho del contenedor móvil. */
  height: auto;            /* Conserva la proporción original al escalar horizontalmente. */
  object-fit: cover;       /* Recorta sin deformar cuando se fija relación de aspecto. */
}
@media (min-width: 48rem) {
  .reja { grid-template-columns: repeat(2, minmax(0, 1fr)); } /* Amplía solo cuando hay espacio. */
}
```
- **Buenas prácticas, compatibilidad y errores frecuentes:** define puntos de ruptura según el **contenido** (cuando el texto o tarjeta empieza a apretarse o estirarse de más), nunca por marcas de teléfonos; usa unidades `rem`/`em` en `@media` para respetar el zoom de fuente del usuario. Soporte universal en navegadores modernos. **Hoja de consulta y solucionario:** `max-width: 100%` + `height: auto` evita deformación; `object-fit: cover` rellena un marco con `aspect-ratio` sin estirar píxeles.
