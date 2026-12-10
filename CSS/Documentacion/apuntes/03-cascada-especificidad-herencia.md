# 03. Cascada, especificidad y herencia

**Nivel:** Fundamentos. **Prerrequisitos:** M01 y M02. **Competencia:** predecir qué declaración gana, justificar el resultado y depurar conflictos sin abusar de !important.

## La cascada: decisiones antes de la especificidad
Una declaración primero debe ser relevante (selector coincidente y condiciones activas). La cascada compara origen e importancia, incluidas las capas cuando se usan, antes de comparar especificidad. En reglas normales, las declaraciones de autor suelen ganar a las de usuario y navegador; en las importantes se invierte el orden de esos orígenes. Las transiciones activas tienen precedencia especial; las animaciones superan declaraciones normales pero no importantes. La arquitectura con capas se estudia en M21. A igualdad de precedencia y especificidad, y de proximidad de ámbito si existe @scope, gana la declaración posterior.

## Especificidad
Cuenta por separado (ID, clase/atributo/pseudoclase, tipo/pseudoelemento). Compara de izquierda a derecha, sin sumar ni convertir a decimal.

| Selector | Peso |
| --- | --- |
| p | (0,0,1) |
| .aviso | (0,1,0) |
| p.aviso | (0,1,1) |
| #principal | (1,0,0) |
| nav > a.activo | (0,1,2) |
| :where(#principal) | (0,0,0) |

Los combinadores y el selector universal no añaden peso. Los estilos en línea normales tienen prioridad sobre reglas normales de autor; no se les trata como otro selector. !important cambia la precedencia, no el peso del selector. Las reglas especiales de :is(), :not() y :has() se amplían en M10.

## Herencia y valores globales
El color y muchas propiedades tipográficas se heredan de forma natural; el margen y el borde normalmente no. Si un hijo tiene una declaración propia, incluso de baja especificidad, esta se resuelve antes de recurrir a la herencia.

- inherit: toma el valor computado del padre.
- initial: utiliza el valor inicial definido para la propiedad, no necesariamente el estilo de navegador.
- unset: equivale a inherit si la propiedad se hereda naturalmente, y a initial si no.
- revert: retrocede al origen anterior aplicable de la cascada.
- revert-layer: revierte la capa actual; ampliación en M21.

En el HTML del laboratorio de esta guía, añade `<h1>Avisos</h1>` al principio de `body`. Compara `initial` y `revert` sobre ese encabezado.

```css
h1 {
  font-weight: initial; /* Usa el peso inicial de la propiedad, normal (400). */
}
```

Inspecciona `font-weight` en Computed y cambia `initial` por `revert`. Sin estilos de usuario aplicables, el encabezado recupera el peso definido por la hoja del navegador. Registra ambos valores y la regla de origen. Si hay una hoja de usuario, verifica primero si contiene una declaración para el encabezado.

## Analogía y proceso de decisión
Imagina varias instrucciones para pintar una habitación. Primero importa quién emite la instrucción y si está vigente; solo después se compara su precisión. CSS no elige simplemente la regla que aparece al final.

```text
¿Coincide el selector y se cumple la condición?
              ↓
Origen, importancia y capa
              ↓
Especificidad del selector
              ↓
Proximidad de ámbito (si aplica)
              ↓
Orden de aparición
```

La herencia no es otro nivel de especificidad: si ninguna declaración establece el valor de una propiedad heredable, el elemento toma el valor de su padre. Para otras propiedades normalmente se utiliza el valor inicial.

## Conflictos reproducibles
```css
.aviso { color: #075985; } /* Primera regla de clase. */
p.aviso { color: #166534; } /* Mayor especificidad. */
.aviso { color: #991b1b; } /* Posterior, pero menor especificidad. */
```
En un párrafo con class="aviso", gana verde si las reglas tienen la misma precedencia. En un div con esa clase, gana rojo oscuro. Si eliminas la regla p.aviso, la última regla de clase gana también para el párrafo.

Un estilo en línea normal gana a una regla normal de autor de hoja externa, pero puede perder ante una declaración importante aplicable. No utilices !important para tapar un selector mal elegido. Una declaración importante tampoco equivale a una especificidad infinita: la precedencia depende del origen y las capas.

## Diagnóstico profesional
1. Selecciona el elemento exacto en DevTools.
2. Filtra por la propiedad que no produce el resultado esperado.
3. Identifica declaraciones tachadas, valores inválidos y estilos heredados.
4. Comprueba si el selector coincide y si hay condiciones activas.
5. Reduce el peso del selector o reorganiza las reglas según su intención.
6. Guarda el cambio en la hoja externa y vuelve a comprobar los componentes relacionados.

## Hoja de trucos
Compara el peso (ID, clase/atributo/pseudoclase, tipo/pseudoelemento) solo cuando corresponda. Una declaración propia gana frente a una herencia ordinaria. Usa clases reutilizables, inspecciona Computed y evita cadenas innecesarias de selectores. Las capas se practican en M21.

## Laboratorio con archivos externos
En un documento HTML válido enlaza style.css. Dentro de body escribe:

```html
<section class="panel">
  <p id="aviso" class="mensaje">Aviso importante</p>
  <p>Texto secundario</p>
</section>
```

```css
.panel { color: #075985; } /* El color puede heredarse a sus hijos. */
p { color: #334155; } /* Declaración directa para cada párrafo. */
.mensaje { color: #166534; } /* Clase: supera al selector de tipo. */
#aviso { color: #991b1b; } /* ID: supera a la clase en este caso. */
p.mensaje { color: #7e22ce; } /* Clase más tipo: no supera al ID. */
```

Predice los colores antes de abrir DevTools: primer párrafo rojo oscuro, segundo gris oscuro. Inspecciona Styles y Computed; desactiva temporalmente #aviso para comprobar el cambio. Sustituye la declaración de p por color: inherit y observa el segundo párrafo.

## Reset y buenas prácticas
Un reset modifica estilos iniciales del navegador, no la semántica. Comienza con un ajuste pequeño y comprensible:

```css
*, *::before, *::after {
  box-sizing: border-box; /* Incluye relleno y borde en dimensiones declaradas. */
}
body {
  margin: 0; /* Elimina el margen exterior predeterminado. */
}
```

No elimines contornos de foco ni marcadores de listas indiscriminadamente. Prefiere clases de peso bajo, evita cadenas de ID y usa el inspector para encontrar la causa.

## Ejercicios y solucionario
1. Predice el ganador entre .mensaje y p.mensaje en el mismo origen y capa. Solución: p.mensaje, por (0,1,1).
2. Dos reglas .mensaje declaran color distinto. Solución: gana la última si las demás condiciones son iguales.
3. Un padre declara color rojo y un hijo declara color azul. Solución: azul, porque la declaración directa evita recurrir a la herencia.
4. Corrige un conflicto entre #aviso y .mensaje sin !important. Solución: sustituye el selector ID por una clase apropiada y ordena las reglas según el propósito.

## Autoevaluación y evidencia
Explica la diferencia entre cascada, especificidad y herencia. Guarda el HTML y CSS del laboratorio, captura el panel Computed y describe qué regla ganó y por qué.

## Referencias
- [Cascada y herencia — W3C](https://www.w3.org/TR/css-cascade-5/).
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Cascade
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade/Specificity

## Práctica independiente y evidencia de dominio
- [Ejercicio 03 — Cascada y herencia](../../Ejercicios/Fundamentos/03-cascada-y-herencia/index.html)
- [Laboratorio 03 — Cascada y DevTools](../../Laboratorios/Fundamentos/03-lab-cascada-y-devtools/index.html)

Entrega los archivos HTML y CSS y una tabla de colores calculados, reglas ganadoras y motivos. Distingue declaraciones directas, herencia, importancia, especificidad y orden. Resuelve el conflicto sin ID ni !important innecesario; el corrector verifica resultados, no certifica la estrategia completa.

## Objetivos, errores frecuentes y hoja de consulta
- **Objetivos:** predecir qué declaración gana combinando origen, `@layer`, importancia (`!important`), especificidad `(A,B,C)` y orden de aparición, así como distinguir propiedades heredables de no heredables.
- **Errores frecuentes:** abusar de `!important` para tapar conflictos de especificidad, o confundir `initial` (valor inicial de la especificación) con `inherit` (valor computado del padre) o `revert` (origen anterior).
- **Hoja de consulta:** orden de cascada: `Origen + importancia` → `Capas (@layer)` → `Especificidad (ID, clase/atributo/pseudoclase, tipo/pseudoelemento)` → `Orden de aparición`. Usa `:where()` cuando quieras peso `0` fácil de sobrescribir.
