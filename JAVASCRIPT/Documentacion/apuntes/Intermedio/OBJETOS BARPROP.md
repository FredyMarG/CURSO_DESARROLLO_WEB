# GUÍA COMPLETA — Objetos `BarProp` en JavaScript

**Prerrequisitos:** M24 Window, M28 Navigator. Fullscreen, PWA y ResizeObserver son ampliaciones, no requisitos.
**Objetivos verificables:** leer las seis propiedades, explicar el indicador popup según HTML y elegir la API adecuada para el ancho, scroll o pantalla completa.

> **Nivel:** JavaScript Mid Level (BOM — Browser Object Model)  
> **Objetivo:** Comprender qué son los objetos `BarProp` del objeto `window`, qué representa cada una de sus seis propiedades (`locationbar`, `menubar`, `personalbar`, `scrollbars`, `statusbar`, `toolbar`), por qué hoy son de solo lectura por seguridad y qué APIs modernas los reemplazan.

---

## 1. ¿Qué son los objetos `BarProp`?

La interfaz **`BarProp`** (propiedad de barra) del *Browser Object Model* (BOM) conserva seis nombres históricos de la interfaz del navegador. La especificación HTML define el indicador `visible` a partir del estado popup del contexto; no es una medición de barras reales.

Cada propiedad devuelve una instancia de `BarProp` cuya única propiedad estándar es:

- **`.visible`** (*booleano de solo lectura*): en el estándar actual es falso en un contexto marcado como popup y verdadero en otro caso. No concluyas que una barra física está presente, ausente ni que mide cierta altura.

```javascript
console.log(window.locationbar);         // Objeto BarProp, si está disponible
console.log(window.locationbar?.visible); // indicador reportado, no observación física
```

> **Importante:** En navegadores modernos, `BarProp.visible` es **solo lectura**. Intentar asignar `window.toolbar.visible = false` no oculta la barra y se ignora silenciosamente (o lanza TypeError en modo estricto al asignar esta propiedad de solo lectura).

---

## 2. Estructura en `window`

```text
window
 ├── locationbar  ──▶ Barra de direcciones (URL)
 ├── menubar      ──▶ Barra de menú (Archivo, Editar, Ver...)
 ├── personalbar  ──▶ Barra de marcadores / favoritos
 ├── scrollbars   ──▶ Barras de desplazamiento de la ventana
 ├── statusbar    ──▶ Barra de estado inferior
 └── toolbar      ──▶ Barra de herramientas (Atrás, Adelante, Recargar)
```

Esquema visual en una ventana clásica de escritorio:

```text
┌─────────────────────────────────────────────────────────────┐
│ Archivo  Editar  Ver  Historial                 (menubar)   │
├─────────────────────────────────────────────────────────────┤
│ ←  →  ⟳  🏠  │ https://ejemplo.com              (toolbar /  │
│              │                                  locationbar)│
├─────────────────────────────────────────────────────────────┤
│ ⭐ Favoritos  ⭐ Docs  ⭐ GitHub               (personalbar)│
├───────────────────────────────────────────────────────────┬─┤
│                                                           │▲│
│  Contenido de la página web (Viewport)                    │█│ ← scrollbars
│                                                           │▼│
├───────────────────────────────────────────────────────────┴─┤
│ Listo / Cargando...                             (statusbar) │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Las 6 propiedades `BarProp`

### 🌍 `window.locationbar`
Representa la **barra de direcciones** donde el usuario escribe o verifica la URL y el candado HTTPS.
```javascript
console.log("Indicador:", window.locationbar?.visible ?? "N/D");
```

### 🍔 `window.menubar`
Representa la **barra de menú superior** (Archivo, Editar, Ver). En muchos navegadores modernos de escritorio y móviles está oculta o unificada en un menú de tres puntos, aunque `visible` suele devolver `true` por compatibilidad.

### ⭐ `window.personalbar`
Representa la **barra personal o de marcadores/favoritos**. El nombre es histórico; el valor no acredita que los favoritos estén visibles.

### 📜 `window.scrollbars`
Nombre histórico de las **barras de desplazamiento**; el booleano no acredita su presencia.
> **Aclaración:** `window.scrollbars` **no** mide la posición del scroll ni permite hacer scroll. Para eso existen `window.scrollY` y `window.scrollTo()`.

### 🔔 `window.statusbar`
Representa la **barra de estado inferior** clásica. Hoy casi ha desaparecido como barra fija (los navegadores suelen mostrar un aviso flotante temporal al pasar el cursor sobre un enlace).

### 🛠️ `window.toolbar`
Representa la **barra de herramientas principal** (botones Atrás, Adelante, Recargar, Inicio).

---

## 4. Inspección rápida en consola

Puedes inspeccionar todas las propiedades `BarProp` de una sola vez usando `console.table()`:

```javascript
const estadoBarras = {
  locationbar: window.locationbar?.visible ?? null,
  menubar: window.menubar?.visible ?? null,
  personalbar: window.personalbar?.visible ?? null,
  scrollbars: window.scrollbars?.visible ?? null,
  statusbar: window.statusbar?.visible ?? null,
  toolbar: window.toolbar?.visible ?? null
};

console.table(estadoBarras);
console.dir(window.locationbar);
```

---

## 5. Compatibilidad moderna, historia y seguridad

En los inicios de la web, los scripts podían abrir ventanas con `window.open()` ocultando casi todas las barras (`toolbar=no,location=no,status=no`). Esto generó graves problemas:

- **Phishing y suplantación:** un sitio malicioso podía ocultar la barra de direcciones (`locationbar`) y dibujar una barra falsa para engañar al usuario.
- **Popups agresivos:** ventanas sin controles difíciles de cerrar o navegar.

Por **seguridad y privacidad**, los navegadores modernos:
1. Impiden ocultar la `locationbar` desde JavaScript estándar.
2. Hacen `.visible` **de solo lectura** en todas las propiedades `BarProp`.
3. Mantienen el indicador dependiente del contexto popup según HTML. Modo standalone o pantalla completa se consultan por separado.

---

## 6. Alternativas modernas recomendadas

En desarrollo web actual, **no dependas de `BarProp`** para tomar decisiones de diseño o lógica. Usa las APIs modernas equivalentes:

| Necesidad actual | No uses (`BarProp`) | Usa en su lugar |
| :--- | :--- | :--- |
| Detectar si la app corre como PWA sin barras | `window.toolbar.visible` | `window.matchMedia("(display-mode: standalone)").matches` |
| Conocer el tamaño útil de pantalla | `window.toolbar` / `menubar` | `window.innerWidth`, `window.innerHeight` y `ResizeObserver` |
| Leer o mover el desplazamiento | `window.scrollbars` | `window.scrollY`, `window.scrollTo()`, CSS `overflow` |
| Ocultar interfaz del navegador bajo permiso del usuario | `window.menubar.visible = false` | Fullscreen API (`element.requestFullscreen()`) |

### Ejemplo moderno: detectar modo aplicación (PWA)

```javascript
const standalone = window.matchMedia("(display-mode: standalone)").matches;
console.log("¿Modo standalone?:", standalone); // No prueba instalación.
```

---

## 7. Errores comunes y buenas prácticas

### ❌ Errores comunes
1. **Intentar modificar `.visible`:** `window.statusbar.visible = false` no tiene efecto en navegadores modernos.
2. **Confundir `window.scrollbars` con el scroll real:** `scrollbars` no indica la posición ni acredita la barra física; para mover la página usa `window.scrollTo({ top: 0, behavior: "smooth" })`.
3. **Usar `BarProp` para diseño responsivo:** usa Media Queries CSS, Container Queries o `window.matchMedia()`.

### ✅ Buenas prácticas
- Trata `BarProp` como **propiedad informativa de solo lectura** y de valor histórico/diagnóstico.
- Verifica siempre la existencia con encadenamiento opcional si trabajas en entornos híbridos (`window.locationbar?.visible`).
- Prefiere `matchMedia("(display-mode: standalone)")` para adaptar la interfaz en PWAs instaladas.

---

## 8. Ejercicios y solucionario

## Ejercicios
1. **Nivel 1 (Inspección):** Imprime en consola una tabla (`console.table`) con el estado `.visible` de las 6 propiedades `BarProp`.
2. **Nivel 2 (Diagnóstico):** Crea una función `obtenerResumenInterfaz()` que devuelva un objeto con el estado de las barras, el ancho interno (`innerWidth`) y si la app está en modo `standalone` (PWA).
3. **Nivel 3 (Comprobación):** Demuestra en código qué ocurre al intentar asignar `window.toolbar.visible = false` y explica por qué el valor no cambia.

## Solucionario paso a paso

```javascript
// Nivel 1 y 2: Resumen completo de interfaz y diagnóstico
function obtenerResumenInterfaz() {
  return {
    barras: {
      locationbar: window.locationbar?.visible ?? null,
      menubar: window.menubar?.visible ?? null,
      personalbar: window.personalbar?.visible ?? null,
      scrollbars: window.scrollbars?.visible ?? null,
      statusbar: window.statusbar?.visible ?? null,
      toolbar: window.toolbar?.visible ?? null
    },
    viewport: {
      ancho: window.innerWidth,
      alto: window.innerHeight
    },
    standalone: window.matchMedia("(display-mode: standalone)").matches
  };
}

console.table(obtenerResumenInterfaz().barras);

// Nivel 3: Demostración de solo lectura
if (window.toolbar) {
  const antes = window.toolbar.visible;
  try { (function () { "use strict"; window.toolbar.visible = false; })(); }
  catch (error) { console.log(error.name); }
  console.log(antes, window.toolbar.visible); // No se controla la interfaz física.
}
```

---

## 9. Hoja de trucos (Cheatsheet)

| Propiedad | Qué representa | Estado actual |
| :--- | :--- | :--- |
| `window.locationbar.visible` | Barra de direcciones (URL) | Solo lectura / diagnóstico |
| `window.menubar.visible` | Barra de menú | Solo lectura / compatibilidad |
| `window.personalbar.visible` | Barra de favoritos / marcadores | Solo lectura |
| `window.scrollbars.visible` | Barras de desplazamiento | Solo lectura (usa CSS `overflow`) |
| `window.statusbar.visible` | Barra de estado inferior | Solo lectura / obsoleta visualmente |
| `window.toolbar.visible` | Barra de herramientas principal | Solo lectura |
| `matchMedia("(display-mode: standalone)")` | Modo app instalada (PWA) | **Estándar moderno recomendado** |

## Resumen técnico
- `BarProp` forma parte del BOM (`window`) y expone únicamente `.visible`.
- Por seguridad anti-phishing, los navegadores modernos impiden ocultar barras desde JavaScript.
- Para interfaces modernas, utiliza `matchMedia()`, `ResizeObserver`, `scrollY`/`scrollTo()` y la Fullscreen API.

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — Objetos `BarProp` en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Window.

Inspecciona locationbar.visible en una pestaña normal.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Un booleano no indica cuántos píxeles ocupa la barra. Mide el área visible.



## Laboratorio paso a paso — comparar indicadores
1. Selecciona las seis propiedades en el inspector. Anota true, false o N/D sin deducir la interfaz física.
2. Cambia el ancho de la ventana. Contrasta con `window.innerWidth`, que sí mide el viewport en píxeles CSS.
3. Abre la práctica auxiliar y compara display-mode; no prueba que una aplicación esté instalada.
4. Como variante, compara una ventana emergente iniciada por clic (si está permitida), y ciérrala. Fullscreen API, si existe, se consulta mediante `document.fullscreenElement` (no equivale necesariamente a F11).

### Ayudas progresivas
1. El nombre histórico no define lo medido hoy.
2. `?.visible` y `?? null` conservan ausencia.
3. Imprime el indicador y el ancho como datos independientes.
4. Solución razonada:

```javascript
function resumenBarra(win) {
    return { indicador: win.locationbar?.visible ?? null, ancho: win.innerWidth };
}
console.log(resumenBarra({locationbar:{visible:false},innerWidth:375}));
console.log(resumenBarra({innerWidth:800}));
```

**Evaluación:** ¿false implica barra oculta? No; ¿null equivale a false? No. **Reto:** implementa un diagnóstico que no cambie diseño por BarProp.
**Referencias:** [HTML Standard — BarProp](https://html.spec.whatwg.org/multipage/nav-history-apis.html#the-barprop-interface), [MDN Window.locationbar](https://developer.mozilla.org/en-US/docs/Web/API/Window/locationbar).
