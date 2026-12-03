# 21. Arquitectura CSS

Nivel: Avanzado. Prerrequisitos: módulos 01–20.

## Objetivo
Organiza reglas para evitar duplicaciones y conflictos.

## Conceptos
### Responsabilidades
Separa reset, tokens, base, componentes y utilidades según necesidad. Mantén una sola fuente para reglas compartidas.

### BEM
Bloque, elemento y modificador permiten identificar componentes y variantes sin depender de una estructura profunda del DOM.

### Capas
@layer establece orden de capas para reglas normales antes de comparar especificidad; las reglas normales sin capa tienen prioridad sobre las capas. La prioridad de important se invierte entre capas.

### Nesting y refactorización
El anidamiento nativo facilita agrupar selectores, pero evita profundidad innecesaria. Antes de eliminar archivos comprueba referencias, páginas y pruebas.

## Laboratorio paso a paso
1. Crea un documento HTML válido con una hoja externa.
2. Añade el fragmento dentro de body. Las clases identifican los componentes sin sustituir su semántica.

```html
<article class="tarjeta tarjeta--destacada"><h2 class="tarjeta__titulo">Componente BEM</h2><p>Contenido.</p></article>
```

3. Copia las reglas en la hoja externa.

```css
@layer base, componentes; /* Declara el orden de capas. */
@layer base {
  body { font-family: system-ui; /* Define tipografía base. */ }
}
@layer componentes {
  .tarjeta { padding: 1rem; /* Regla base del bloque. */ }
  .tarjeta__titulo { color: #075985; /* Estilo del elemento. */ }
  .tarjeta--destacada { border: 2px solid #075985; /* Variante del bloque. */ }
}
```

4. Inspecciona el resultado en DevTools.
5. Crea dos variantes, elimina una regla repetida y comprueba que ambas conservan su aspecto.

## Ejercicios progresivos
1. Reproduce el ejemplo y explica las declaraciones.
2. Realiza el reto del laboratorio y registra las diferencias.
3. Aplica la técnica al proyecto HTML/CSS con un respaldo cuando corresponda.

## Pistas y solución
Identifica la propiedad o condición que controla el resultado, cambia una declaración por vez, verifica estilos computados y compara capturas. La respuesta de autoevaluación es @layer. Para el reto abierto, contrasta el resultado con las condiciones indicadas y justifica cada decisión.

## Autoevaluación
¿Qué mecanismo establece el orden explícito de capas de cascada?

Respuesta: @layer.

## Evidencias
Conserva HTML, CSS y capturas. Comprueba teclado, contraste, zoom y diferentes anchos.

## Referencias
- https://developer.mozilla.org/en-US/docs/Web/CSS
