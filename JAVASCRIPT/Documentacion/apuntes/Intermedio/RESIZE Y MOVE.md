# 🌐 GUÍA RESIZE, MOVE Y SCROLL EN JAVASCRIPT

**Prerrequisitos:** Window (M24), Screen y Scroll (M26–27), eventos (M19). ResizeObserver y matchMedia son ampliaciones de componente, no requisito.
**Objetivos verificables:** distinguir tamaño exterior, viewport, posición y desplazamiento; solicitar cambios de ventana y comprobar el resultado sin inferir dispositivo.

**Nivel:** JavaScript · Intermedio

---


# 🪟 ¿QUÉ SON LOS MÉTODOS DE CONTROL DE VENTANA?

JavaScript permite manipular ciertas características de la ventana del navegador.

Podemos:

✅ Cambiar tamaño  
✅ Mover ventanas  
✅ Detectar scroll  
✅ Hacer scroll automático  
✅ Clasificar anchos de viewport (no dispositivos)  

Todo esto se hace mediante el objeto:

```js
window
```

---

# 🧠 DIFERENCIA ENTRE TAMAÑO Y POSICIÓN

| Concepto | Qué modifica |
| --- | --- |
| Resize | Tamaño |
| Move | Posición |
| Scroll | Desplazamiento interno |

---

# 📐 `resizeTo()`

Solicita un tamaño exterior de ventana; puede ignorarse o aplicarse después.

---

# ✅ Sintaxis

```js
window.resizeTo(ancho, alto)
```

---

# ✅ Ejemplo

```js
window.resizeTo(800, 600)
```

---

# 📌 Parámetros

| Parámetro | Significado |
| --- | --- |
| 800 | ancho |
| 600 | alto |

---

# 🧠 VISUAL

```txt
ANTES
┌─────────────────────┐
│                     │
│                     │
│                     │
└─────────────────────┘

window.resizeTo(800, 600)

DESPUÉS
┌───────────────┐
│               │
│               │
└───────────────┘
```

---

# ⚠️ IMPORTANTE

Solo funciona normalmente en ventanas abiertas con:

```js
window.open()
```

---

# ❌ En pestañas normales puede fallar

Los navegadores modernos bloquean esto por seguridad.

---

# 🚀 CASO REAL

---

# ✅ Popup personalizado

```js
const ventana = window.open("", "", "width=300,height=300")

if (ventana) ventana.resizeTo(500, 500); // Solicitud, no garantía
```

---

# 📐 `resizeBy()`

Modifica el tamaño relativo al tamaño actual.

---

# ✅ Sintaxis

```js
window.resizeBy(x, y)
```

---

# ✅ Ejemplo

```js
window.resizeBy(100, 50)
```

---

# 🧠 VISUAL

```txt
Ventana actual: 1000x600
            ↓
window.resizeBy(100, 50)
            ↓
Nueva ventana: 1100x650
```

---

# 📌 DIFERENCIA CLAVE

| Método | Tipo |
| --- | --- |
| resizeTo | Tamaño solicitado (puede ignorarse) |
| resizeBy | Cambio relativo |

---

# 📍 `moveTo()`

Mueve la ventana a una posición exacta en pantalla.

---

# ✅ Sintaxis

```js
window.moveTo(x, y)
```

---

# ✅ Ejemplo

```js
window.moveTo(100, 200)
```

---

# 📌 Parámetros

| Parámetro | Significado |
| --- | --- |
| 100 | píxeles x |
| 200 | píxeles y |

---

# 🧠 VISUAL

```txt
(0,0) ┌─ PANTALLA ─────┐
      │                │
      │ (100,200)      │
      │ ┌─ VENTANA ─┐  │
      │ │           │  │
      │ │           │  │
      │ └───────────┘  │
      └────────────────┘
```

---

# 📍 `moveBy()`

Mueve la ventana relativo a la posición actual.

---

# ✅ Sintaxis

```js
window.moveBy(x, y)
```

---

# ✅ Ejemplo

```js
window.moveBy(50, 30)
```

---

# 🧠 VISUAL

```txt
Posición actual: (100, 200)
          ↓
window.moveBy(50, 30)
          ↓
Nueva posición: (150, 230)
```

---

# 📌 DIFERENCIA CLAVE

| Método | Tipo |
| --- | --- |
| moveTo | Posición exacta |
| moveBy | Movimiento relativo |

---

# 🪟 `minimize()`

Referencia histórica o propietaria, no API web estándar. No la invoques sin comprobar disponibilidad.

---

# ✅ Ejemplo

```js
if (typeof window.minimize === "function") window.minimize(); // No estándar
```

---

# ⚠️ IMPORTANTE

No es estándar.

---

# ❌ Problema

Muchos navegadores NO soportan este método.

---

# 🧠 REALIDAD MODERNA

Actualmente los navegadores restringen mucho:

✅ mover ventanas  
✅ redimensionar  
✅ minimizar  

por razones de seguridad.

---

# 🚀 SCROLL EN JAVASCRIPT

El scroll es el desplazamiento vertical u horizontal de la página.

---

# 📍 `scrollTo()`

Mueve el scroll a una posición exacta.

---

# ✅ Sintaxis

```js
window.scrollTo(x, y)
```

---

# ✅ Ejemplo simple

```js
window.scrollTo(0, 500)
```

---

# 🧠 VISUAL

```txt
INICIO
│
│
│
▼ ScrollTo(0,500)
│
│
▼ NUEVA POSICIÓN
```

---

# 🚀 Scroll suave moderno

```js
window.scrollTo({
    top: 0,
    behavior: "smooth"
})
```

---

# 🧠 EXPLICACIÓN

| Propiedad | Función |
| --- | --- |
| top | posición vertical |
| behavior | animación |

---

# ✅ CASO REAL — BOTÓN “IR ARRIBA”

```html
<button id="btnTop">Subir</button>
```

```js
const btn = document.getElementById("btnTop")

btn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    })

})
```

---

# 📌 RESULTADO

Cuando el usuario hace click:

✅ la página sube  
✅ suavemente  
✅ con animación moderna  

---

# 📏 DISTINGUIR TAMAÑO DE PANTALLA Y VIEWPORT

La pantalla reportada se consulta con screen.width; para diseño utiliza el viewport:

```js
window.innerWidth
```

---

# ✅ Clasificar el ancho, no detectar el dispositivo

```js
if(window.innerWidth <= 768){

    console.log("Viewport estrecho")

}
```

---

# 🧠 EXPLICACIÓN

| Ancho CSS del viewport | Categoría de diseño |
| --- | --- |
| <= 768 | estrecho |
| 769–1024 | mediano |
| > 1024 | amplio |

---

# 🚀 CASO REAL

---

# ✅ Cambiar diseño según ancho

```js
if(window.innerWidth <= 768){

    document.body.style.background = "lightblue"

}
```

---

# 📜 DETECTAR SCROLL EN TIEMPO REAL

---

# ✅ Ejemplo

```js
window.addEventListener("scroll", () => {

    console.log(`Scroll: ${scrollY}`)

})
```

---

# 🧠 EXPLICACIÓN

| Elemento | Función |
| --- | --- |
| scroll | evento al desplazarse |
| scrollY | posición vertical |

---

# 📌 RESULTADO

```txt
Scroll: 0
Scroll: 50
Scroll: 120
Scroll: 500
```

---

# 🚀 CASOS REALES PROFESIONALES

---

# ✅ Navbar dinámica

```js
window.addEventListener("scroll", () => {

    if(scrollY > 100){

        console.log("Navbar compacta")

    }

})
```

---

# ✅ Mostrar botón flotante

```js
window.addEventListener("scroll", () => {

    if(scrollY > 300){

        console.log("Mostrar botón")

    }

})
```

---

# ✅ Lazy loading

```js
window.addEventListener("scroll", () => {

    console.log("Cargar imágenes")

})
```

---

# ⚠️ RESTRICCIONES MODERNAS

---

# ❌ Muchos métodos están limitados

Los navegadores modernos bloquean:

❌ resize agresivo  
❌ mover pestañas normales  
❌ minimizar ventanas  
❌ popups automáticos  

---

# 🧠 ¿POR QUÉ?

Por seguridad y experiencia de usuario.

Antes las páginas abusaban de esto.

---

# 🚨 ERRORES COMUNES

---

# ❌ Usar resize en pestaña normal

```js
window.resizeTo(300, 300)
```

Puede no funcionar.

---

# ❌ Usar scrollY sin scroll

```js
console.log(scrollY)
```

Siempre será 0 si no hay desplazamiento.

---

# ❌ Confundir screen con window

```js
screen.width
```

NO es lo mismo que:

```js
window.innerWidth
```

---

# 📌 DIFERENCIA

| Propiedad | Qué mide |
| --- | --- |
| screen.width | pantalla total |
| innerWidth | ventana navegador |

---

# 🔥 DEBUGGING PROFESIONAL

---

# ✅ Ver tamaño ventana

```js
console.log(window.innerWidth)
console.log(window.innerHeight)
```

---

# ✅ Ver scroll actual

```js
console.log(scrollY)
```

---

# ✅ Detectar resize

```js
window.addEventListener("resize", () => {

    console.log("Ventana redimensionada")

})
```

---

# 🧠 EVENTOS IMPORTANTES

| Evento | Cuándo ocurre |
| --- | --- |
| scroll | al desplazar |
| resize | al cambiar tamaño |
| load | al cargar |
| beforeunload | antes de cerrar |

---

# 🚀 EJEMPLO NIVEL PRO

---

# ✅ Sistema responsive dinámico

```js
window.addEventListener("resize", () => {

    if(window.innerWidth <= 768){

        console.log("Viewport estrecho")

    }else{

        console.log("Viewport amplio")

    }

})
```

---

# 🧠 FLUJO COMPLETO

```txt
Usuario cambia tamaño
           ↓
Evento resize
           ↓
JavaScript detecta ancho
           ↓
Cambian estilos/comportamiento
```

---

# 🏆 BUENAS PRÁCTICAS

---

# ✅ Usar resize con moderación

Muchos eventos resize consumen rendimiento.

---

# ✅ Usar scroll optimizado

El evento scroll ocurre MUCHÍSIMAS veces.

---

# ✅ Preferir CSS responsive

No depender solo de JS.

---

# ✅ Usar smooth scroll moderno

```js
behavior: "smooth"
```

---

# ❌ NO abusar de popups

Los navegadores pueden bloquearlos.

---

# 🧪 EJERCICIOS

---

# ✅ Ejercicio 1

Crear un botón que haga scroll abajo.

---

# ✅ Ejercicio 2

Mostrar en consola el tamaño de la ventana.

---

# ✅ Ejercicio 3

Detectar cuándo el usuario llega al final.

---

# 💡 PISTA

```js
window.innerHeight
document.body.scrollHeight
scrollY
```

---

# 🧠 RESUMEN FINAL

| Método | Función |
| --- | --- |
| resizeTo | tamaño solicitado (puede ignorarse) |
| resizeBy | cambio relativo |
| moveTo | posición exacta |
| moveBy | movimiento relativo |
| scrollTo | mover scroll |
| scrollY | posición scroll |
| screen.width | ancho pantalla |

---

# 🏆 CONCLUSIÓN

El control de ventanas y scroll permite:

✅ interfaces dinámicas  
✅ experiencia moderna  
✅ efectos visuales  
✅ responsive design  
✅ navegación avanzada  

Pero los navegadores modernos limitan varias funciones por seguridad.

Hoy en día lo más usado realmente es:

🔥 scroll  
🔥 resize  
🔥 responsive  
🔥 eventos dinámicos  

mientras que mover/minimizar ventanas es cada vez menos común.

---

# 🚀 Alternativa Moderna: `ResizeObserver` y `matchMedia`

Dado que `resizeTo()` y `moveTo()` están bloqueados en pestañas normales por seguridad, en desarrollo web moderno se reacciona al tamaño real del viewport o de cada componente usando:

```javascript
// 1. Observar cambios de tamaño de un elemento específico (sin evento global resize)
const panel = document.querySelector(".panel-grafico");
if (panel && typeof ResizeObserver === "function") {
const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
        console.log("Nuevo ancho:", entry.contentRect.width);
    }
});
observer.observe(panel);
window.addEventListener("pagehide", () => observer.disconnect());
}

// 2. Detectar breakpoints CSS desde JavaScript
const estrecho = window.matchMedia("(max-width: 768px)");
estrecho.addEventListener("change", (e) => {
    console.log("¿Viewport estrecho?:", e.matches);
});
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Método / API | Función | Estado en navegadores modernos |
| :--- | :--- | :--- |
| `window.innerWidth` / `innerHeight` | Tamaño interno del viewport (px). | Estándar, muy usado. |
| `window.outerWidth` / `outerHeight` | Tamaño total de la ventana del navegador. | Estándar. |
| `ResizeObserver` | Observa cambios de tamaño de cualquier elemento DOM. | **Estándar moderno recomendado.** |
| `window.matchMedia(query)` | Evalúa media queries CSS en JS con eventos. | **Estándar moderno recomendado.** |
| `window.resizeTo(w, h)` / `resizeBy(dw, dh)` | Cambia tamaño de ventana. | Restringido a popups abiertos por script. |
| `window.moveTo(x, y)` / `moveBy(dx, dy)` | Mueve posición de ventana. | Restringido a popups abiertos por script. |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🌐 GUÍA RESIZE, MOVE Y SCROLL EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Window y eventos.

Intenta resizeTo en una pestaña ordinaria.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El navegador puede ignorarlo. Adapta el diseño al tamaño observado.



## Laboratorio paso a paso — solicitar frente a observar
1. Cambia el deslizador de la presentación. Es un ancho simulado; después redimensiona de verdad la ventana de práctica y compara inner/outer.
2. Pulsa abrir popup. Si se bloquea, identifica el caso sin error. Si se abre, contrasta las medidas antes y después y cierra mediante el botón.
3. Comprueba comportamiento al cambiar el tamaño de un elemento; si ResizeObserver falta, el ejercicio de ventana sigue disponible.
4. Comprueba scroll en contenido suficientemente largo, incluido movimiento reducido (CSS/Scroll de M26).

### Ayudas progresivas y solucionario separado
1. No confundas coordenadas del viewport con las de pantalla.
2. Usa `document.scrollingElement`, `scrollTop`, `clientHeight` y `scrollHeight`.
3. Al pulsar el botón de bajar mide la altura real; al desplazar evalúa distancia restante (tolerancia de un píxel).
4. Solución razonada para los tres ejercicios (con HTML `<button id="bajar">Bajar</button>` y contenido desplazable; inserta JS después de ese HTML):

```javascript
const bajar = document.getElementById("bajar");
bajar.addEventListener("click", () => {
    const area = document.scrollingElement;
    if (area) window.scrollTo({top: area.scrollHeight, behavior:"instant"});
});
function medirVentana() {
    console.log(window.innerWidth, window.innerHeight);
}
window.addEventListener("resize", medirVentana);
medirVentana();
function llegoAlFinal(area) {
    return area.scrollHeight - area.clientHeight - area.scrollTop <= 1;
}
window.addEventListener("scroll", () => {
    if (document.scrollingElement) console.log(llegoAlFinal(document.scrollingElement));
});
```

**Evaluación:** ¿resizeTo devuelve el nuevo tamaño? No. ¿Ancho 375 demuestra un móvil? No. **Reto:** mostrar el tamaño real y una alerta de fin de lectura sin crear eventos duplicados.
**Referencias:** [resizeTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/resizeTo), [moveTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/moveTo), [ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver).
