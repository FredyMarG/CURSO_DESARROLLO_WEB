# GUÍA COMPLETA — El Objeto `screen` (`window.screen`) en JavaScript

**Prerrequisitos:** Window (M24), Screen y Scroll (M26).  
**Objetivos verificables:** observar dimensiones total/disponible y viewport; interpretar color/orientación y DPR con límites; justificar por qué no verifica hardware ni se usa screen para breakpoints.

> **Nivel:** Intermedio (M27)  
> **Objetivo:** Dominar la API del objeto `window.screen` en JavaScript para consultar dimensiones reportadas en píxeles CSS, el área disponible libre de barras del sistema operativo, la profundidad de color y la orientación del dispositivo.

---

# Definición

El objeto **`screen`** (accesible globalmente como `screen` o `window.screen`) contiene información de **solo lectura** sobre la pantalla asociada a la ventana del navegador, en valores reportados.

A diferencia de `window.innerWidth` (que mide el área visible de la pestaña web), `screen` informa sobre la pantalla en píxeles CSS; no certifica hardware.

---

# Dimensiones Totales vs Disponibles

* **`screen.width` / `screen.height`:** Ancho y alto total de la pantalla (ej. `1920` × `1080` píxeles CSS).
* **`screen.availWidth` / `screen.availHeight`:** Ancho y alto disponible para ventanas, descontando elementos permanentes del sistema operativo como la barra de tareas de Windows o el Dock/barra de menús de macOS.

```javascript
console.log("Resolución total:", screen.width, "x", screen.height);
console.log("Área disponible:", screen.availWidth, "x", screen.availHeight);

// Diferencia de alturas reportadas; no identifica una barra concreta.
const diferenciaAlto = screen.height - screen.availHeight;
console.log("Diferencia total-disponible:", diferenciaAlto, "px CSS");
```

---

# Profundidad de Color (`colorDepth` y `pixelDepth`)

* **`screen.colorDepth`:** Cantidad de bits utilizados para representar el color de un píxel (muchos navegadores reportan 24; no prueba HDR, panel ni gamut).
* **`screen.pixelDepth`:** Profundidad de bits por píxel de la pantalla; en navegadores modernos normalmente coincide con `colorDepth`; datos pueden limitarse por compatibilidad o privacidad.

```javascript
console.log("Profundidad de color:", screen.colorDepth, "bits");
console.log("Profundidad de píxel:", screen.pixelDepth, "bits");
```

---

# Orientación de Pantalla (`screen.orientation`)

Permite conocer si la pantalla está en formato horizontal (*landscape*) o vertical (*portrait*), su ángulo (`0`, `90`, `180`, `270`) y reaccionar cuando el usuario gira su teléfono o tablet.

```javascript
if (screen.orientation) {
    console.log("Tipo:", screen.orientation.type);   // ej. "landscape-primary"
    console.log("Ángulo:", screen.orientation.angle); // ej. 0

    screen.orientation.addEventListener("change", () => {
        console.log("Nueva orientación:", screen.orientation.type);
    });
}
```

---

# Comparativa: `screen` vs `innerWidth` vs `outerWidth`

| Propiedad | Qué mide | Cambia al redimensionar la ventana |
| :--- | :--- | :--- |
| `screen.width` / `screen.height` | Monitor completo | No |
| `screen.availWidth` / `screen.availHeight` | Área disponible reportada | No |
| `window.outerWidth` / `window.outerHeight` | Ventana del navegador con marcos/pestañas | Sí |
| `window.innerWidth` / `window.innerHeight` | Solo el viewport de la página web | Sí |

---

# Densidad de Píxeles (`window.devicePixelRatio`)

En pantallas Retina o móviles de alta densidad, `screen.width` reporta **píxeles CSS lógicos**, no píxeles físicos reales de hardware. DPR puede cambiar con zoom de página. Multiplicar screen.width por DPR es un producto orientativo, no medición fiable de resolución física:

```javascript
const dpr = window.devicePixelRatio || 1;
console.log("Producto screen × DPR (no prueba hardware):", screen.width * dpr, "x", screen.height * dpr);
```

---

# Analogía del mundo real

Imagina un **escritorio físico** sobre el que colocas una **hoja de papel**:
* `screen.width` × `screen.height` es el **tamaño total del escritorio**.
* `screen.availWidth` × `screen.availHeight` es el **espacio libre del escritorio** después de restar el portalápices fijo en la esquina (la barra de tareas).
* `window.innerWidth` × `window.innerHeight` es el **tamaño de la hoja de papel** (la ventana de tu navegador) que puedes abrir grande o pequeña encima del escritorio.

---

# Diagrama de flujo de decisión

```
[ ¿Necesitas adaptar tu diseño CSS o JS? ]
                  │
     ┌────────────┴────────────┐
     ▼                         ▼
¿Tamaño de tu página?    ¿Tamaño del monitor/SO?
     │                         │
     ▼                         ▼
window.innerWidth       screen.width / availWidth
o matchMedia()          screen.orientation / colorDepth
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Usa `window.innerWidth`, consultas CSS o (adelanto M42) `matchMedia()` para diseño responsivo:** El usuario puede tener una ventana estrecha en un monitor 4K.
* **Usa `screen.availWidth` / `screen.availHeight` cuando calcules dimensiones máximas para `window.open()`:** Es una estimación: el navegador puede modificar o ignorar dimensiones y posición.

### ❌ Errores Comunes
* **Asumir que `screen.width` es el ancho disponible de tu sitio web:** En escritorio la ventana rara vez ocupa toda la pantalla si el usuario usa pantalla dividida.
* **Intentar asignar valores a `screen.width = 800`:** Las propiedades de `screen` son de solo lectura.

---

# Ejercicios

## Nivel 1
Imprime en consola las dimensiones totales de la pantalla (`screen.width` y `screen.height`) y el área disponible (`screen.availWidth` y `screen.availHeight`).

## Nivel 2
Calcula diferencia entre dimensiones de pantalla total y disponible. No atribuyas la diferencia a una barra específica.

## Nivel 3
Crea una función `obtenerResumenPantalla()` que retorne un objeto con: `resolucionLogica`, `productoScreenPorDPR` (orientativo, no resolución física), `colorDepth` y `orientacion` (`screen.orientation?.type || "desconocida"`).

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
console.log(`Total: ${screen.width}x${screen.height}`);
console.log(`Disponible: ${screen.availWidth}x${screen.availHeight}`);
```

## Solución Nivel 2
```javascript
const barraHorizontal = screen.width - screen.availWidth;
const barraVertical = screen.height - screen.availHeight;
console.log(`Diferencia total-disponible -> Ancho: ${barraHorizontal}px, Alto: ${barraVertical}px`);
```

## Solución Nivel 3
```javascript
function obtenerResumenPantalla() {
    const dpr = window.devicePixelRatio || 1;
    return {
        resolucionLogica: `${screen.width}x${screen.height}`,
        productoScreenPorDPR: `${Math.round(screen.width * dpr)}x${Math.round(screen.height * dpr)}`,
        colorDepth: `${screen.colorDepth} bits`,
        orientacion: screen.orientation?.type || "desconocida"
    };
}
console.log(obtenerResumenPantalla());
```

---

# Hoja de Trucos (Cheatsheet)

| Propiedad | Descripción |
| :--- | :--- |
| `screen.width` / `screen.height` | Ancho y alto total del monitor en píxeles CSS |
| `screen.availWidth` / `screen.availHeight` | Área útil descontando barra de tareas / dock |
| `screen.colorDepth` / `screen.pixelDepth` | Bits por píxel para representar colores (ej. `24`) |
| `screen.orientation.type` | Orientación actual (`landscape-primary`, `portrait-primary`) |
| `screen.orientation.angle` | Ángulo de rotación (`0`, `90`, `180`, `270`) |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — El Objeto `screen` (`window.screen`) en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Window.

Reduce el ancho de la ventana y compara innerWidth y screen.width.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Cambia el área visible aunque la pantalla sea la misma.

## Laboratorio paso a paso
1. Abre Inspector Real de tu Pantalla y actualiza; contrasta JSON con tarjetas y consola.
2. Reduce ventana y vuelve a medir; anota diferencias entre innerWidth/innerHeight y screen. Cambiar pantalla, orientación, zoom o privacidad puede cambiar datos; screen no es invariable.
3. Copia reporte. Si navegador impide portapapeles, debe anunciar alternativa de copia manual. No envía datos.
4. Ejecuta node main.js desde el módulo en Git Bash: Node imprime datos de pantalla simulados, no tiene Window nativo.

## Práctica semiguiada y reto
Reconstruye resumen de dimensiones CSS pantalla/viewport, diferencia total/disponible, DPR y orientación desconocida si no existe API. Usa datos ficticios para 1920x1080 y viewport 375x667. Reto autónomo: reescribe Comprar Computador para aceptar umbral CSS (no certificación de hardware), mostrar decisión, cancelación y medida. En evaluación compara antes/después de redimensionar, explica por qué screen × DPR no prueba Full HD real y entrega una prueba sin orientación.

### Ayudas progresivas
1. Concepto: pantalla, ventana y relación de densidad.
2. Herramienta: screen.width/availWidth, innerWidth, devicePixelRatio y acceso opcional.
3. Procedimiento: función con datos inyectados, calcula diferencias y trata orientación ausente; conecta interfaz.
4. Solución: comprueba ejercicios anteriores con datos fijos o esta función.

### Solución razonada
```javascript
function resumen(pantalla, viewport, dpr) {
    return {
        pantallaCSS: [pantalla.width, pantalla.height],
        viewportCSS: [viewport.width, viewport.height],
        disponibleCSS: [pantalla.availWidth, pantalla.availHeight],
        diferenciasCSS: [pantalla.width - pantalla.availWidth, pantalla.height - pantalla.availHeight],
        productoOrientativo: [pantalla.width * dpr, pantalla.height * dpr],
        orientacion: pantalla.orientation?.type ?? "no disponible"
    };
}
console.log(resumen({ width:1920, height:1080, availWidth:1920, availHeight:1040 }, {width:375,height:667}, 1.25));
// pantallaCSS [1920,1080], viewportCSS [375,667], diferenciasCSS [0,40], orientación no disponible
```
Producto 2400×1350 no acredita resolución física. Los datos se simulan para prueba repetible.

Referencias: [Screen.width](https://developer.mozilla.org/en-US/docs/Web/API/Screen/width), [Screen.availHeight](https://developer.mozilla.org/en-US/docs/Web/API/Screen/availHeight), [Screen.colorDepth](https://developer.mozilla.org/en-US/docs/Web/API/Screen/colorDepth), [devicePixelRatio](https://developer.mozilla.org/en-US/docs/Web/API/Window/devicePixelRatio), [ScreenOrientation](https://developer.mozilla.org/en-US/docs/Web/API/ScreenOrientation).
