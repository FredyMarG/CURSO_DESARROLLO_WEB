# 22. Design Systems

Nivel: Avanzado. Prerrequisitos: módulos 01–21.

## Objetivo
Construye una biblioteca de componentes y estados reutilizables.

## Conceptos
### Tokens
Define nombres semánticos para color, espacio, tipografía y radios. Separa valores primitivos de roles como --color-texto.

### Componentes
Documenta estructura HTML, clases, variantes y estados; un botón debe conservar su semántica y foco en todas las variantes.

### Temas
Sobrescribe tokens mediante un atributo de tema o preferencias del usuario. Comprueba contraste en cada combinación, no solo en el tema base.

### Gobernanza
Mantén catálogo, ejemplos, criterios de aceptación y registro de cambios. Reutiliza patrones existentes antes de crear otro componente.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta" tabindex="0"><h2>Mi portafolio</h2><p>Ejemplo de aplicación CSS.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
:root {
  --superficie: #e0f2fe; /* Token semántico de fondo. */
  --texto: #0c4a6e; /* Token de texto. */
  --radio: .75rem; /* Token de esquinas. */
  --espacio: 1rem; /* Token de separación. */
}
.tarjeta {
  background: var(--superficie); /* Consume el token. */
  color: var(--texto); /* Reutiliza el color semántico. */
  border-radius: var(--radio); /* Unifica esquinas. */
  padding: var(--espacio); /* Unifica separación. */
}
```

4. Inspecciona el resultado en DevTools.
5. Crea dos componentes que consuman los mismos tokens y modifica el tema desde un único lugar.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es Tokens semánticos. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué conviene compartir entre componentes de un sistema de diseño?

Respuesta: Tokens semánticos.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- [Lab 22 · Tokens, temas y estados de un componente](../../Laboratorios/Avanzado/22-lab-design-systems/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS

## Analogía, ejemplo comentado y errores frecuentes
- **Analogía:** los **tokens primitivos** (`--azul-400: #38bdf8`) son los frascos de pintura en almacén; los **tokens semánticos** (`--color-accion-primaria: var(--azul-400)`) indican dónde va cada color en la interfaz, permitiendo cambiar de tema sin reescribir cada componente.
- **Ejemplo comentado línea por línea:**
```css
:root {
  --superficie: #0f172a;     /* Token semántico de fondo en tema oscuro. */
  --texto: #f8fafc;          /* Contraste superior a 12:1 sobre --superficie. */
  --foco: #38bdf8;           /* Anillo visible compartido entre botones y enlaces. */
}
[data-tema="claro"] {
  --superficie: #f8fafc;     /* Invierte solo el token semántico sin duplicar componentes. */
  --texto: #0f172a;          /* Conserva contraste alto en el tema alternativo. */
}
```
- **Buenas prácticas, compatibilidad y errores frecuentes:** un error frecuente es usar nombres ligados al aspecto (`--gris-oscuro`) en lugar del rol (`--borde-tarjeta`), rompiendo la coherencia al cambiar de tema; comprueba siempre el contraste de estados `:hover`, `:disabled` y `:focus-visible` en ambos temas. Soporte universal con Custom Properties. **Hoja de consulta y solucionario:** primitivos → semánticos → componentes; documenta cada variante y su criterio de uso.
