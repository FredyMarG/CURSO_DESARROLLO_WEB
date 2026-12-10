# 09. Posicionamiento

Nivel: Intermedio. Prerrequisitos: módulos 01–8.

## Objetivo
Controla posición, referencias y apilamiento sin romper el flujo.

## Conceptos
### Static y relative
static es el valor inicial; relative desplaza visualmente la caja y conserva su espacio original. También establece referencia para descendientes absolutos.

### Absolute
absolute sale del flujo normal y se posiciona respecto a su bloque contenedor, frecuentemente el ancestro posicionado más próximo. Transformaciones también pueden establecer esa referencia.

### Fixed y sticky
fixed suele referirse al viewport; sticky conserva su lugar en flujo y se ajusta según el contenedor desplazable y un inset. Un ancestro con overflow puede alterar su comportamiento.

### Apilamiento
z-index compara niveles dentro de un contexto de apilamiento. Un descendiente no puede escapar del contexto de su ancestro únicamente aumentando z-index.

## Laboratorio paso a paso
1. Crea un archivo HTML y una hoja CSS externa enlazada desde head.
2. Copia el fragmento HTML dentro de body.

```html
<article class="tarjeta"><h1>Mi tarjeta</h1><p>Contenido principal</p><span class="insignia">Nuevo</span></article>
```

3. Copia las reglas en la hoja externa.

```css
.tarjeta {
  position: relative; /* Establece referencia para la insignia. */
  min-height: 8rem; /* Reserva espacio para el contenido. */
  padding: 1rem; /* Separa el texto del contorno. */
  border: 1px solid #075985; /* Visualiza el bloque contenedor. */
}
.insignia {
  position: absolute; /* Retira la insignia del flujo. */
  top: 0; /* Alinea con el borde superior del bloque contenedor. */
  right: 0; /* Alinea con el borde derecho del bloque contenedor. */
  background: #e0f2fe; /* Destaca el indicador. */
}
```

4. Abre DevTools, inspecciona la caja y cambia una declaración a la vez.
5. Quita position: relative del contenedor, compara el referente y restáuralo; verifica que la insignia no tape el texto.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica el efecto de cada propiedad.
2. Predice el resultado del reto del laboratorio, compruébalo y explica las diferencias.
3. Aplica el concepto al proyecto HTML sin alterar el orden de lectura ni ocultar información esencial.

## Pistas y solución razonada
1. Identifica qué caja o estado se está modificando.
2. Inspecciona los estilos computados y el DOM.
3. Aísla la declaración, compara el antes y el después y restaura una solución accesible.
4. relative desplaza la caja sin retirarla del flujo. Para el reto abierto, valida los resultados con capturas y explica por qué elegiste cada regla.

## Autoevaluación
¿Qué posición conserva el espacio original de la caja al desplazarla?

Respuesta: relative. relative desplaza la caja sin retirarla del flujo.

## Evidencia
Conserva el HTML, CSS y capturas en dos anchos de pantalla. Comprueba teclado, lectura y zoom.

- [Lab 09 · Posicionamiento y contextos de apilamiento](../../Laboratorios/Intermedio/09-lab-posicionamiento/index.html)

## Referencias
- https://www.w3.org/TR/css-position-3/
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** el flujo normal es una fila de asientos numerados; `relative` te permite inclinarte sin perder tu asiento; `absolute` te saca de la fila y te ubica respecto a la sala (`containing block` posicionado más cercano); `sticky` se comporta normal hasta tocar el borde de desplazamiento.
- **Ejemplo comentado línea por línea:**
```css
.tarjeta-aviso {
  position: relative;    /* Crea el bloque contenedor para la insignia absoluta hija. */
  z-index: 1;            /* Aísla un contexto de apilamiento local sin valores extremos. */
}
.insignia {
  position: absolute;    /* Se posiciona respecto a .tarjeta-aviso y sale del flujo normal. */
  inset-block-start: 8px;/* Separa 8 px desde el borde superior lógico. */
  inset-inline-end: 8px; /* Separa 8 px desde el borde derecho en lectura LTR. */
}
```
- **Buenas prácticas, accesibilidad y errores frecuentes:** un error clásico es olvidar `position: relative` en el contenedor padre y hacer que `position: absolute` se posicione respecto al `<body>`; otro error es usar `z-index: 99999` sin entender qué propiedad (`position` + `z-index`, `opacity < 1`, `transform`) creó un nuevo *stacking context*. En `sticky`, recuerda que un ancestro con `overflow: hidden` bloquea el pegado.
- **Compatibilidad y hoja de consulta:** `static`, `relative`, `absolute`, `fixed` y `sticky` cuentan con soporte universal moderno. **Solucionario:** solo `z-index` funciona en elementos posicionados (o hijos flex/grid); comprueba el contexto de apilamiento padre antes de subir el número.
