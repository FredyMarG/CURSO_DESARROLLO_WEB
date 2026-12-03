# 10. Pseudoclases y pseudoelementos

Nivel: Intermedio. Prerrequisitos: módulos 01–9.

## Objetivo
Distingue estados, relaciones y partes de elementos; conserva accesibilidad.

## Conceptos
### Estados de interacción
:hover responde al puntero, :focus-visible al foco que requiere indicador visible, :checked al estado seleccionado. No dependas solo de hover.

### Selección estructural
:nth-child() cuenta elementos hermanos según su posición; :not(), :is() y :where() agrupan o excluyen selectores. :where() aporta especificidad cero.

### Pseudoelementos
::before y ::after generan cajas decorativas cuando content está definido; ::first-letter selecciona la primera letra elegible. No uses contenido generado como única fuente de información importante.

### Selección relacional
:has() permite seleccionar un elemento según relaciones con otros elementos; su especificidad depende del argumento más específico. Estudia su aplicación avanzada y respaldo en M19–M20.

## Laboratorio paso a paso
1. Crea un archivo HTML y una hoja CSS externa enlazada desde head.
2. Copia el fragmento HTML dentro de body.

```html
<button class="accion" type="button">Abrir detalles</button>
```

3. Copia las reglas en la hoja externa.

```css
.accion {
  color: #075985; /* Mantiene texto oscuro. */
  background: #e0f2fe; /* Distingue el botón del fondo. */
  padding: .5rem 1rem; /* Amplía la zona de interacción. */
}
.accion:hover {
  background: #bae6fd; /* Informa al puntero. */
}
.accion:focus-visible {
  outline: 3px solid #075985; /* Hace visible el foco. */
  outline-offset: 3px; /* Separa el indicador del borde. */
}
.accion::before {
  content: ""; /* Añade decoración sin información semántica. */
}
```

4. Abre DevTools, inspecciona la caja y cambia una declaración a la vez.
5. Navega con Tab y comprueba que el foco se distingue; prueba con ratón y explica ambos estados.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica el efecto de cada propiedad.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al proyecto HTML sin alterar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica qué caja o estado se está modificando.
2. Inspecciona los estilos computados y el DOM.
3. Aísla la declaración, compara el antes y el después y restaura una solución accesible.
4. :focus-visible selecciona un elemento enfocado cuando el navegador determina que el foco debe ser visible. Para el reto abierto, valida los resultados con capturas y explica por qué elegiste cada regla.

## Autoevaluación
¿Qué pseudoclase sirve para mostrar un indicador de foco adecuado al teclado?

Respuesta: :focus-visible. :focus-visible selecciona un elemento enfocado cuando el navegador determina que el foco debe ser visible.

## Evidencia
Conserva el HTML, CSS y capturas en dos anchos de pantalla. Comprueba teclado, lectura y zoom.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS
