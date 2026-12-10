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
