# 🖥️📜 GUÍA SCREEN, SCROLL, RESIZE Y MOVE EN JAVASCRIPT

**Nivel:** Intermedio (M26).  
**Prerrequisitos:** DOM (M18), eventos (M19), Window (M24).  
**Objetivos verificables:** diferenciar coordenadas de página/contenedor, screen/viewport; usar scrollTo y scrollBy, comparar medida antes/después y respetar reducción de movimiento. Resize/Move, temporizadores, matchMedia e IntersectionObserver se profundizan después: aquí son ampliaciones opcionales.

---


# 🖥️ ¿QUÉ ES `screen`?

El objeto `screen` contiene información reportada de la pantalla asociada a la ventana, en píxeles CSS. No certifica resolución física.

Permite conocer:

✅ resolución
✅ profundidad de color
✅ tamaño disponible
✅ dimensiones del monitor

---

# 🧠 PIÉNSALO ASÍ

```txt
PANTALLA REPORTADA POR EL NAVEGADOR
         ↓
      SCREEN
```

---

# 📜 ¿QUÉ ES EL SCROLL?

El scroll representa el desplazamiento vertical u horizontal de una página.

Cuando el usuario baja o sube:

```txt
scrollY cambia
```

Cuando se mueve horizontalmente:

```txt
scrollX cambia
```

---

# 🌎 DIFERENCIA ENTRE SCREEN, WINDOW Y VIEWPORT

```txt
MONITOR COMPLETO
 └── SCREEN
      └── NAVEGADOR
           └── VIEWPORT
                └── HTML
```

---

# 🖥️ PROPIEDADES DE SCREEN

---

# 📏 `screen.width`

Devuelve el ancho total reportado en píxeles CSS.

---

# ✅ Ejemplo

```js
console.log(screen.width)
```

---

# 📌 Resultado típico

```txt
1920
```

---

# 📐 `screen.height`

Devuelve el alto total reportado en píxeles CSS.

---

# ✅ Ejemplo

```js
console.log(screen.height)
```

---

# 📌 Resultado típico

```txt
1080
```

---

# 🧠 Visual

```txt
┌─────────────────────┐
│                     │
│     SCREEN          │ ← height
│                     │
└─────────────────────┘
         width
```

---

# 📱 Caso real responsive

```js
if(window.innerWidth < 768){
    console.log("Viewport estrecho")
}
```

---

# 🖥️ `screen.availWidth`

Muestra el ancho disponible.

Reporta el espacio disponible para ventanas; la diferencia no identifica una barra individual.

---

# ✅ Ejemplo

```js
console.log(screen.availWidth)
```

---

# 🖥️ `screen.availHeight`

Muestra el alto disponible.

---

# ✅ Ejemplo

```js
console.log(screen.availHeight)
```

---

# 🎨 `screen.colorDepth`

Muestra la profundidad de color.

---

# ✅ Ejemplo

```js
console.log(screen.colorDepth)
```

---

# 📌 Resultado típico

```txt
24
```

---

# 🧠 Significa

```txt
24 bits de color
```

---

# 🖼️ `screen.pixelDepth`

Muestra profundidad de píxeles.

---

# ✅ Ejemplo

```js
console.log(screen.pixelDepth)
```

---

# 📍 `screenLeft` y `screenTop`

Devuelven la posición exacta de la ventana del navegador respecto a la pantalla.

---

# 📌 ¿Qué devuelven?

* `screenLeft`: píxeles desde el borde izquierdo
* `screenTop`: píxeles desde el borde superior

---

# ✅ Ejemplo

```js
console.log(window.screenLeft)
console.log(window.screenTop)
```

---

# 📌 Resultado

```txt
screenLeft: 100
screenTop: 50
```

---

# 🧠 VISUAL

```txt
┌─ PANTALLA ────────────────┐
│                           │
│   ← screenLeft: 100       │
│   screenTop: 50 ↓         │
│   ┌───── NAVEGADOR ───┐   │
│   │                   │   │
│   │   Contenido       │   │
│   └───────────────────┘   │
│                           │
└───────────────────────────┘
```

---

# 📌 DIFERENCIA CON INNERWIDTH

| Propiedad   | Qué es                   |
| ----------- | ------------------------ |
| screenLeft  | posición X de la ventana |
| screenTop   | posición Y de la ventana |
| innerWidth  | ancho contenido          |
| innerHeight | alto contenido           |

---

# 🧠 CASO REAL — Detectar posición ventana

```js
function mostrarPosicion(){
    console.log(`Ventana en: (${window.screenLeft}, ${window.screenTop})`)
}

window.addEventListener("resize", mostrarPosicion)
```

---

# 🎯 CASO PRÁCTICO — Abrir ventana posición específica

```js
const ventana = window.open(
    "https://google.com",
    "MiVentana",
    `width=600,height=400,left=${window.screenLeft + 100},top=${window.screenTop + 100}`
)
```

---

# 📌 RESULTADO

La nueva ventana se abrirá 100px a la derecha y 100px abajo.

---

# 🧠 CASO REAL AVANZADO — Segundo monitor (aproximación, no detecta monitores; el navegador puede ignorarla)

```js
const anchoMonitor1 = screen.width

function abrirEnSegundoMonitor(url){
    window.open(
        url,
        "MiVentana",
        `width=800,height=600,left=${anchoMonitor1},top=0`
    )
}

abrirEnSegundoMonitor("https://google.com")
```

---

# ⚠️ LIMITACIONES

* Solo funciona correctamente con ventanas abiertas por JavaScript
* Navegadores modernos pueden restringir acceso
* En móviles normalmente devuelve 0

---

# ✅ Verificar diferentes dispositivos

```js
if(window.screenLeft === 0 && window.screenTop === 0){
    console.log("Probablemente móvil o navegador restringido")
}else{
    console.log(`Posición: (${window.screenLeft}, ${window.screenTop})`)
}
```

---

# 📜 PROPIEDADES DE SCROLL

---

# ↕️ `scrollY`

Indica cuánto bajó el usuario.

---

# ✅ Ejemplo

```js
console.log(scrollY)
```

---

# 🧠 VISUAL

```txt
Inicio página
     ↓
Usuario baja
     ↓
scrollY aumenta
```

---

# ↔️ `scrollX`

Indica cuánto se movió horizontalmente.

---

# ✅ Ejemplo

```js
console.log(scrollX)
```

---

# 📌 CASO REAL

Galerías horizontales.

---

# 🔽 MÉTODOS DE SCROLL

---

# 🔽 `scrollTo()`

Mueve el scroll a una posición exacta.

---

# ✅ Ejemplo

```js
window.scrollTo(0, 500)
```

---

# 📌 Significa

| Valor | Significado |
| ----- | ----------- |
| 0     | horizontal  |
| 500   | vertical    |

---

# 🧠 VISUAL

```txt
0px
↓
100px
↓
200px
↓
500px ← scrollTo
```

---

# 🔽 `scrollBy()`

Mueve el scroll relativo a la posición actual.

---

# ✅ Ejemplo

```js
window.scrollBy(0, 100)
```

---

# 📌 Significa

```txt
Baja 100px más desde la posición actual
```

---

# 🔽 `scroll()`

Funciona parecido a `scrollTo()`.

---

# ✅ Ejemplo básico

```js
window.scroll(0, 500)
```

---

# ✅ Ejemplo PRO

```js
window.scroll({
    left: 0,
    top: 500,
    behavior: "smooth"
})
```

---

# 📌 Opciones

| Opción   | Significado         |
| -------- | ------------------- |
| left     | posición horizontal |
| top      | posición vertical   |
| behavior | smooth o auto       |

---

# 🧠 Ejemplo real

```js
window.scroll(0, 0)

window.scroll({
    top: 0,
    behavior: "smooth"
})
```

---

# 🌊 SCROLL SUAVE

Permite desplazamiento animado.

---

# ✅ Ejemplo PRO

```js
window.scrollTo({
    top: 1000,
    behavior: "smooth"
})
```

---

# 🧠 VISUAL

```txt
❌ Salto brusco

✅ Movimiento suave
```

---

# 🎧 EVENTOS DE SCROLL

Puedes detectar cuando el usuario hace scroll.

---

# ✅ Ejemplo

```js
window.addEventListener("scroll", () => {
    console.log(scrollY)
})
```

---

# 🧠 Casos reales

✅ animaciones
✅ navbar dinámica
✅ lazy loading
✅ efectos parallax

---

# ⚡ OPTIMIZACIÓN DE RENDIMIENTO (ampliación tras temporizadores M31)

El evento `scroll` se dispara decenas de veces por segundo. Escucharlo sin control puede ralentizar la web (un fenómeno llamado "jank").

### ✅ Throttle (Control de frecuencia)
Limita la ejecución de una función para que solo ocurra, por ejemplo, cada 100ms.

```js
const throttle = (callback, delay) => {
    let lastTime = 0;
    return (...args) => {
        const now = new Date().getTime();
        if (now - lastTime < delay) return;
        lastTime = now;
        callback(...args);
    };
};

window.addEventListener("scroll", throttle(() => {
    console.log("Scroll optimizado ejecutándose...");
}, 100));
```

---

# 👁️ INTERSECTION OBSERVER API (adelanto opcional M52)

Observa intersecciones de un elemento con una raíz; no reemplaza la lectura de coordenada exacta. El callback se invoca inicialmente y al cruzar umbrales o cambiar isIntersecting.

```js
const opciones = {
    root: null, // usa el viewport
    threshold: 0.5 // se activa al ver el 50% del elemento
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            entry.target.classList.add("visible");
            console.log("Elemento detectado");
        }
    });
}, opciones);

observer.observe(document.querySelector(".mi-seccion"));
```

---

# ♿ ACCESIBILIDAD Y MOVIMIENTO REDUCIDO

Algunos usuarios tienen trastornos vestibulares y el scroll suave puede causarles náuseas. Es una buena práctica respetar sus ajustes de sistema.

```js
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion.matches ? "instant" : "smooth"
});
```

# ❌ ERRORES COMUNES

---

# ❌ Confundir screen con viewport

```txt
screen = monitor completo
viewport = navegador visible
```

---

# ❌ Usar demasiados eventos scroll

Puede afectar rendimiento.

---

# ❌ Scroll infinito mal optimizado

Consume muchos recursos.

---

# 🧠 DEBUGGING

---

# ✅ Ver propiedades screen

```js
console.table(screen)
```

---

# ✅ Ver scroll en vivo

```js
setInterval(() => {
    console.log(scrollY)
}, 1000)
```

---

# 🚀 MINI PROYECTO PRÁCTICO (temporizador opcional M31)

---

# 🎯 OBJETIVO

Crear un sistema que:

✅ detecte dimensiones CSS reportadas
✅ detecte scroll
✅ haga scroll automático
✅ muestre información consola

---

# ✅ Código

```js
console.log(`
Dimensiones CSS reportadas:
${screen.width} x ${screen.height}
`)

window.addEventListener("scroll", () => {
    console.log(`Scroll actual: ${scrollY}`)
})

setTimeout(() => {
    window.scrollTo({
        top: 800,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    })
}, 3000)
```

---

# 🧠 RESUMEN FINAL

| Propiedad/Método | Función                    |
| ---------------- | -------------------------- |
| screen.width     | ancho pantalla             |
| screen.height    | alto pantalla              |
| availWidth       | ancho disponible           |
| availHeight      | alto disponible            |
| colorDepth       | profundidad color          |
| pixelDepth       | profundidad píxeles        |
| screenLeft       | posición izquierda ventana |
| screenTop        | posición superior ventana  |
| scrollX          | scroll horizontal          |
| scrollY          | scroll vertical            |
| scrollTo()       | mover scroll exacto        |
| scrollBy()       | mover relativo             |
| scroll()         | mover scroll               |
| resizeTo()       | cambiar tamaño exacto      |
| resizeBy()       | cambiar tamaño relativo    |
| moveTo()         | mover ventana absoluto     |
| moveBy()         | mover ventana relativo     |
| minimize()       | minimizar ventana          |

---

# 🏆 CONCLUSIÓN

Dominar `screen`, `scroll`, `resize` y `move` te permite:

✅ crear interfaces responsive
✅ detectar comportamiento usuario
✅ controlar ventanas navegador
✅ construir animaciones modernas
✅ optimizar UX
✅ manipular posición y tamaño ventanas
✅ crear experiencias frontend avanzadas

Son herramientas FUNDAMENTALES en desarrollo web moderno.

---

# 🚀 Scroll Moderno: `scrollIntoView()` e `IntersectionObserver` (segunda API: adelanto M52)

1. **Desplazamiento suave a un elemento:**
```javascript
document.querySelector("#contacto").scrollIntoView({
    behavior: "smooth",
    block: "start"
});
```

2. **Detectar visibilidad al hacer scroll sin saturar el evento `scroll`:**
```javascript
const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".animar").forEach((el) => observer.observe(el));
```

---

# ✅ BUENAS PRÁCTICAS

* ✅ Usa `{ behavior: "smooth" }` en `scrollTo()` y `scrollIntoView()` respetando `prefers-reduced-motion` en CSS.
* ✅ Reemplaza listeners pesados de `scroll` por `IntersectionObserver` para *lazy loading*, animaciones o scroll infinito.
* ✅ Si usas `window.addEventListener("scroll", fn, { passive: true })`, evita trabajo costoso; passive no convierte la función en asíncrona ni impide tareas largas.

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Propiedad / Método | Función | Ejemplo |
| :--- | :--- | :--- |
| `screen.width` / `screen.height` | Dimensiones reportadas en píxeles CSS. | `screen.width` |
| `screen.availWidth` / `availHeight` | Espacio útil sin barra de tareas. | `screen.availHeight` |
| `window.scrollX` / `window.scrollY` | Desplazamiento actual en píxeles. | `if (window.scrollY > 300) ...` |
| `window.scrollTo({ top, behavior })` | Desplaza a una coordenada exacta. | `window.scrollTo({ top: 0, behavior: "smooth" })` |
| `window.scrollBy({ top, behavior })` | Desplaza de forma relativa. | `window.scrollBy({ top: 400, behavior: "smooth" })` |
| `el.scrollIntoView(opts)` | Lleva un elemento a la vista. | `el.scrollIntoView({ behavior: "smooth" })` |
| `IntersectionObserver` | Detecta cuando un elemento entra al viewport. | `new IntersectionObserver(cb, { threshold: 0.5 })` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🖥️📜 GUÍA SCREEN, SCROLL, RESIZE Y MOVE EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Window y DOM.

Desplaza una página larga 100 px desde arriba sin animación.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** scrollY cambia y screen.height permanece estable en la misma pantalla.

## Modelo mental y procedimiento de medición
Pantalla es el escritorio reportado; viewport, ventana sobre un documento largo. Un contenedor con overflow es ventana independiente dentro de la página.
```text
screen.width/height → tamaño de pantalla informado, no área de la web
innerWidth/innerHeight → viewport de la página
scrollY / scrollX → coordenada de desplazamiento de página
element.scrollTop → desplazamiento propio del contenedor
```
scrollTo establece posición absoluta; scrollBy suma desplazamiento relativo. El navegador limita coordenada al área realmente desplazable; el valor puede ser fraccional. Para medir sin esperar animación usa behavior:"instant"; "auto" puede seguir CSS scroll-behavior. Preferir control accionado por usuario. Desplazar no siempre cambia foco; si navegas mediante teclado, decide explícitamente el destino del foco.

## Laboratorio paso a paso
1. En simulador M26 compara screen.width con innerWidth; cambia tamaño de ventana, no resolución.
2. Selecciona 200 px de destino y pulsa botón; comprueba scrollTop de la caja. Usa Tab y flechas para desplazar contenedor (nombre y foco); vuelve a cero.
3. En scroll.html compara scrollY con desplazamiento interno. Comprueba preferencia de movimiento reducido.
4. Adelanto opcional M52: acerca tarjeta; el indicador exige ratio >=0.4, no contacto con borde.

## Ejercicios y reto autónomo
- Guiado: distinguir qué valores cambian al desplazar página, contenedor o cambiar viewport.
- Semiguiado: botón para ir a posición y otro para avanzar 100 px; medir scrollTop antes/después.
- Autónomo: lector de sección extensa con volver al inicio, teclado y reposo ante movimiento reducido. Probar contenido corto, fin y cambio de tamaño.
- Evaluación: registra predicción y resultado en dos anchos; explica si no hay espacio desplazable.

### Ayudas progresivas
1. Concepto: ¿cambió pantalla, recorte o posición?
2. Herramienta: scrollTo, scrollBy, scrollTop, scrollHeight/clientHeight.
3. Procedimiento: altura y overflow; calcula máximo, pide cambio y lee coordenada observada.
4. Solución: reproduce caso en página/iframe local.

### Solución razonada
```html
<div id="caja" tabindex="0" aria-label="Área larga" role="region" style="height:100px;overflow:auto">
  <div style="height:400px">Contenido de prueba</div>
</div>
<button id="avanzar">Avanzar 100</button>
<output id="medida" role="status"></output>
<script>
const caja = document.getElementById("caja");
const medida = document.getElementById("medida");
document.getElementById("avanzar").addEventListener("click", () => {
    caja.scrollBy({top:100, behavior:"instant"});
    medida.textContent = caja.scrollTop + " de " + (caja.scrollHeight - caja.clientHeight);
});
</script>
```
Resultados: 100, 200, 300, 300 px en caso normal de 400/100. Si contenido menor, máximo 0. El estilo es local del ejemplo, no CSS de la plataforma.

Referencias: [Screen](https://developer.mozilla.org/en-US/docs/Web/API/Screen), [scrollTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo), [Element.scrollTop](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollTop), [IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver), [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
