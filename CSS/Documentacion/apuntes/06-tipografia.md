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
