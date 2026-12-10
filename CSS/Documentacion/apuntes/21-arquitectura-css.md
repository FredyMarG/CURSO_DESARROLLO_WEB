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
- [Lab 21 · Migración de reglas a capas y componentes](../../Laboratorios/Avanzado/21-lab-arquitectura-css/index.html)
- https://developer.mozilla.org/en-US/docs/Web/CSS


## Refactorización de código histórico y redundante

Reto: sustituye la maquetación flotante de tarjetas por Flexbox, conserva float únicamente cuando sea apropiado (por ejemplo, texto alrededor de una imagen), y consolida declaraciones repetidas. El prefijo de border-radius del ejemplo es histórico; verifica la matriz de navegadores antes de retirar cualquier prefijo.

Código de partida:

```css
.tarjeta {
  width: 300px; /* Ancho fijo: puede desbordar. */
  float: left; /* Técnica válida, pero inadecuada aquí para el layout. */
  -webkit-border-radius: 8px; /* Prefijo histórico. */
  border-radius: 8px; /* Equivalente estándar. */
  color: #075985; /* Color repetido. */
}
.destacada {
  width: 300px; /* Duplicación del ancho. */
  color: #075985; /* Duplicación del color. */
  border: 2px solid #075985; /* Diferencia real de la variante. */
}
```

Pistas: 1) identifica reglas compartidas; 2) introduce un token y un modificador BEM; 3) usa flex-wrap y flex-basis; 4) compara con la solución completa.

```html
<section class="lista" aria-label="Proyectos"><article class="tarjeta"><h2>Proyecto A</h2><p>Contenido.</p></article><article class="tarjeta tarjeta--destacada"><h2>Proyecto B</h2><p>Contenido destacado.</p></article></section>
```

```css
:root {
  --acento: #075985; /* Centraliza el color compartido. */
}
.lista {
  display: flex; /* Distribuye elementos en el eje principal. */
  flex-wrap: wrap; /* Permite saltos de línea. */
  gap: 1rem; /* Separa las tarjetas. */
}
.tarjeta {
  flex: 1 1 12rem; /* Permite crecer y encoger. */
  min-inline-size: 0; /* Evita un mínimo automático excesivo. */
  box-sizing: border-box; /* Incluye bordes y relleno en el tamaño. */
  padding: 1rem; /* Espacio interior. */
  border-radius: .5rem; /* Propiedad estándar. */
  color: var(--acento); /* Reutiliza el token. */
  overflow-wrap: anywhere; /* Permite partir cadenas largas. */
}
.tarjeta--destacada {
  border: 2px solid var(--acento); /* Solo declara la diferencia. */
}
```

Comprueba a 320px y 1366px, zoom y teclado. Registra cambios, referencias y capturas antes/después. No elimines archivos educativos necesarios para ejecutar los proyectos de manera independiente.

Referencia: https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing/HTML_and_CSS

## Analogía, errores frecuentes, hoja de consulta y solucionario
- **Analogía:** `@layer` funciona como pisos numerados en un edificio de reglas: una regla en un piso superior (`@layer utilidades`) gana aunque en el piso inferior (`@layer componentes`) hubiera un selector con ID, y las reglas **sin capa** siempre se sitúan por encima de todas las capas declaradas.
- **Buenas prácticas y errores frecuentes:** declara el orden de capas al inicio del archivo (`@layer base, componentes, utilidades;`) para que no dependa del orden en que se importen los módulos; en BEM (`.bloque__elemento--modificador`), no encadenes niveles (`.bloque__a__b`) ni mezcles estado con modificador si `aria-*` o `[data-state]` lo expresan mejor.
- **Hoja de consulta y solucionario:** `@layer base, componentes, utilidades;` fija la precedencia explícita; el nesting nativo (`&`) mantiene la especificidad del selector padre, por lo que conviene no anidar más de 2–3 niveles. [W3C CSS Cascade Layers](https://www.w3.org/TR/css-cascade-5/#layering).
