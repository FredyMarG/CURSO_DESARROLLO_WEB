# 🌐 GUÍA — EVENTOS JAVASCRIPT

**Nivel:** Intermedio (M19).

**Prerrequisitos:** M12 funciones, M18 DOM, formularios y botones de HTML. Las APIs de red, almacenamiento y medios de las secciones complementarias no son necesarias para aprobar este módulo.

**Objetivos:** Registrar y retirar manejadores, distinguir target/currentTarget y las fases, aplicar delegación a elementos nuevos, manejar teclado y formularios accesibles, y explicar cancelación, errores y alternativas.

Ejecuta los bloques de DOM en un HTML local con sus elementos y un script defer. Los fragmentos de API son referencia y sus variables representan nodos ya seleccionados.


# ESTRUCTURA DE DOCUMENTACIÓN PARA CADA EVENTO

## 📌 Qué es
Define el suceso que se entrega al listener.

## 🧠 Cuándo se dispara
Identifica el objetivo, las condiciones y si se propaga.

## ⚙️ Sintaxis
Registra con addEventListener(nombre, función, opciones).

## 📦 Ejemplo básico
Aísla un solo listener en un botón o campo.

## 🌎 Ejemplo del mundo real
Relaciona el suceso con una decisión de interfaz.

## 🔍 Propiedades relacionadas
Inspecciona target, currentTarget, eventPhase y cancelable según el evento.

## ⚠️ Errores comunes
Comprueba identidad del listener, alcance y activaciones repetidas.

## 🚀 Buenas prácticas
Usa controles nativos y evita interferir con acciones del navegador.

## 🧪 Ejercicio práctico
Predice el orden, modifica una condición y contrasta la salida.

## 🏆 Mini proyecto
Integra delegación con un tablero de tareas y mensajes accesibles.

---

# 🎯 ¿QUÉ SON LOS EVENTOS?

Los eventos son acciones o sucesos que ocurren dentro de una página web.

JavaScript puede “escuchar” esos sucesos y ejecutar código automáticamente.

---

# 🧠 EJEMPLOS DEL MUNDO REAL

| Acción del usuario  | Evento      |
| ------------------- | ----------- |
| Hacer click         | `click`     |
| Mover el mouse      | `mousemove` |
| Escribir en teclado | `keydown`   |
| Enviar formulario   | `submit`    |
| Cargar página       | `load`      |
| Cambiar un input    | `change`    |

---

# 🧩 DEFINICIÓN DE EVENTOS

Un evento representa un suceso notificado a un EventTarget: puede proceder del usuario, del navegador o de dispatchEvent(). No todos se originan en una interacción humana.

JavaScript trabaja así:

```txt
Usuario hace algo
       ↓
El navegador detecta el evento
       ↓
JavaScript ejecuta una función
```

---

# 📦 ESTRUCTURA BÁSICA

```js
elemento.addEventListener("click", funcion);
```

---

# 🔍 DESGLOSE

| Parte              | Explicación                  |
| ------------------ | ---------------------------- |
| `elemento`         | El objeto HTML               |
| `addEventListener` | Método para escuchar eventos |
| `click`            | Tipo de evento               |
| `funcion`          | Código que se ejecuta        |

---

# 🖱️ EJEMPLO SIMPLE

```html
<button id="btn">Haz click</button>
```

```js
let boton = document.getElementById("btn");

boton.addEventListener("click", () => {
    console.log("Botón presionado");
});
```

---

# 🎮 EVENTOS O “EVENT HANDLERS”

Los Event Handlers son funciones que reaccionan a eventos.

---

# 📌 FORMAS DE USAR EVENT HANDLERS

## 1️⃣ Inline HTML

```html
<button onclick="saludar()">Click</button>
```

```js
function saludar(){
    alert("Hola");
}
```

---

## ⚠️ PROBLEMAS DEL INLINE

❌ Mezcla HTML con JavaScript

❌ Difícil de mantener

❌ Poco escalable

---

## 2️⃣ Propiedades de eventos

```js
boton.onclick = function(){
    console.log("Click detectado");
}
```

---

## ⚠️ PROBLEMA

La propiedad onclick mantiene un único manejador para ese tipo en ese nodo; no impide otros tipos ni listeners registrados mediante addEventListener.

```js
boton.onclick = funcion1;
boton.onclick = funcion2;
```

La segunda reemplaza la primera.

---

## 3️⃣ addEventListener() ✅

La forma moderna y profesional.

```js
boton.addEventListener("click", funcion);
```

---

# ✅ VENTAJAS

✔ Permite múltiples listeners

✔ Código organizado

✔ Más control

✔ Compatible con bubbling/capturing

✔ Más limpio

---

# 👂 ESCUCHA DE EVENTOS O “EVENT LISTENERS”

Los Event Listeners son “escuchas” esperando que ocurra un evento.

---

# 🧠 ANALOGÍA

Imagina un vigilante:

```txt
👮 “Estoy esperando que alguien toque la puerta”
```

Cuando alguien toca:

```txt
🚪 TOC TOC
```

El vigilante responde.

Eso es exactamente un listener.

---

# 📦 SINTAXIS COMPLETA

```js
elemento.addEventListener(tipoEvento, callback, opciones);
```

---

# 🔍 PARÁMETROS

| Parámetro    | Explicación         |
| ------------ | ------------------- |
| `tipoEvento` | Evento a escuchar   |
| `callback`   | Función ejecutada   |
| `opciones`   | Configuración extra |

---

# 🎯 EJEMPLO

```js
let caja = document.querySelector(".caja");

caja.addEventListener("mouseenter", () => {
    console.log("Mouse dentro");
});
```

---

# ⚡ MÚLTIPLES LISTENERS

```js
boton.addEventListener("click", () => {
    console.log("Evento 1");
});

boton.addEventListener("click", () => {
    console.log("Evento 2");
});
```

Ambos funcionan.

---

# 🧠 EL OBJETO EVENT

Cuando ocurre un evento, JavaScript crea automáticamente un objeto especial llamado:

```js
event
```

Contiene información del evento.

---

# 📦 EJEMPLO

```js
boton.addEventListener("click", (event) => {
    console.log(event);
});
```

---

# 🔍 INFORMACIÓN DEL EVENTO

| Propiedad        | Explicación                    |
| ---------------- | ------------------------------ |
| `target`         | Elemento que originó el evento |
| `type`           | Tipo de evento                 |
| `clientX`        | Posición X del mouse           |
| `clientY`        | Posición Y del mouse           |
| `key`            | Tecla presionada               |
| `currentTarget`  | Elemento escuchando            |
|                  |                                |
| preventDefault() | Cancela comportamiento         |

---

# 🎯 EJEMPLO CON TARGET

```html
<button id="btn">Aceptar</button>
```

```js
let boton = document.getElementById("btn");

boton.addEventListener("click", (event) => {
    console.log(event.target);
});
```

---

# 🧠 DIFERENCIA ENTRE target Y currentTarget

## `target`

Elemento que originó el evento.

## `currentTarget`

Elemento que tiene el listener.

---

# 📊 EJEMPLO VISUAL

```txt
DIV
 └── BUTTON
```

Si haces click en BUTTON:

| Propiedad       | Resultado |
| --------------- | --------- |
| `target`        | BUTTON    |
| `currentTarget` | DIV       |

---

# 🌊 FLUJO DE EVENTOS O EVENT FLOW

Los eventos no aparecen mágicamente.

Siguen una ruta.

---

# 📦 FASES DEL EVENT FLOW

```txt
1. Capturing Phase
2. Target Phase
3. Bubbling Phase
```

---

# 📊 VISUALIZACIÓN

```txt
HTML
 ↓
BODY
 ↓
DIV
 ↓
BUTTON ← click
 ↑
DIV
 ↑
BODY
 ↑
HTML
```

---

# 🔵 CAPTURING

El evento baja desde el elemento más grande.

```txt
HTML → BODY → DIV → BUTTON
```

---

# 🔴 BUBBLING

El evento sube desde el elemento interno.

```txt
BUTTON → DIV → BODY → HTML
```

---

# ⚔ EVENT BUBBLING VS EVENT CAPTURING

---

# 🔴 EVENT BUBBLING

Los listeners se registran sin captura por defecto; solo los eventos cuyo atributo bubbles es true ascienden en esta fase.

El evento “burbujea” hacia arriba.

---

# 📦 EJEMPLO

```html
<div id="padre">
    <button id="hijo">Click</button>
</div>
```

```js
padre.addEventListener("click", () => {
    console.log("PADRE");
});

hijo.addEventListener("click", () => {
    console.log("HIJO");
});
```

---

# 🎯 RESULTADO

```txt
HIJO
PADRE
```

Porque el evento sube.

---

# 🔵 EVENT CAPTURING

Ocurre antes del bubbling.

Se activa de arriba hacia abajo.

---

# 📦 EJEMPLO

```js
padre.addEventListener(
    "click",
    () => {
        console.log("PADRE");
    },
    true
);
```

El `true` activa capturing.

---

# 🎯 RESULTADO

```txt
PADRE
HIJO
```

---

# 🧠 DIFERENCIA CLAVE

| Bubbling  | Capturing  |
| --------- | ---------- |
| Sube      | Baja       |
| Default   | Opcional   |
| Más usado | Poco usado |

---

# ✋ event.stopPropagation()

Detiene la propagación del evento.

---

# 📦 EJEMPLO

```js
hijo.addEventListener("click", (event) => {
    event.stopPropagation();

    console.log("Solo hijo");
});
```

---

# 🎯 RESULTADO

```txt
Solo hijo
```

En este escenario de burbujeo no llega al padre. Si un listener del padre se registró en captura, pudo ejecutarse antes. stopPropagation no evita otros listeners del mismo nodo ni cancela la acción nativa; usa stopImmediatePropagation o preventDefault (si cancelable) para esos comportamientos distintos.

---

# 🚨 ¿CUÁNDO USAR stopPropagation?

✔ Modales

✔ Menús desplegables

✔ Componentes interactivos

✔ Sistemas complejos de UI

---

# ⚠️ ABUSAR DE stopPropagation()

Puede romper:

❌ Delegación

❌ Otros listeners

❌ Librerías

❌ Comportamientos globales

---

# 10. EVENTOS DE TECLADO

## 10.1 keydown

Se dispara al presionar y puede repetirse si se mantiene la tecla. Útil para atajos; no para conocer el texto final de un campo.
## 10.2 keyup

Al soltar una tecla. Úsalo para liberar un estado de control; si la ventana pierde foco, restablece también el estado.
## 10.3 keypress (obsoleto)

No se recomienda. Para texto usa input; para teclas y atajos, keydown.
## 10.4 event.key

Significado de la tecla según el teclado y modificadores: por ejemplo "a", "A" o "Enter".
## 10.5 event.code

Identifica la posición física de la tecla, por ejemplo "KeyA", independientemente de la distribución. No equivale siempre al carácter escrito.
## 10.6 event.repeat

true en repeticiones automáticas de keydown; compruébalo para que una orden no se dispare múltiples veces.
## 10.7 event.ctrlKey

Booleano: Control estaba presionada durante el evento. No interceptes atajos de sistema sin una razón.
## 10.8 event.altKey

Booleano: Alt estaba presionada. El navegador o sistema puede reservar combinaciones.
## 10.9 event.shiftKey

Booleano: Shift estaba presionada. No detectes mayúsculas únicamente con esta propiedad.
## 10.10 event.metaKey

Booleano de Meta (por ejemplo Command). Los atajos del navegador pueden no entregarse a la página.
## 10.11 Atajos de teclado

Registra el listener en el control o región correspondiente. No cambies Tab ni bloquees teclas durante composición (isComposing); conserva el comportamiento nativo de botones y formularios.
## 10.12 Casos reales

Un buscador puede actualizarse con input, mientras Escape cierra su lista cuando está abierta. Prueba navegación Tab, Enter y Espacio con botones nativos.

---

# 11. EVENTOS DE MOUSE

## 11.1 click

Activación, también puede provenir del teclado sobre botones/enlaces; burbujea. Preferirlo para acciones de interfaz.
## 11.2 dblclick

Doble activación del puntero; pueden ocurrir clicks antes. No ocultes una acción indispensable exclusivamente tras doble clic.
## 11.3 mousedown

Un botón del ratón comenzó a pulsarse; button indica cuál. No equivale a click completo.
## 11.4 mouseup

Se soltó un botón del ratón. Puede ocurrir fuera del elemento inicial.
## 11.5 mousemove

Movimiento del ratón; puede producir muchos eventos. Actualiza solo lo imprescindible.
## 11.6 mouseenter

El puntero entra en un elemento o sus descendientes desde fuera; no burbujea.
## 11.7 mouseleave

El puntero sale del elemento y sus descendientes; no burbujea.
## 11.8 mouseover

El puntero entra en un elemento, incluso al cambiar entre descendientes; burbujea. relatedTarget ayuda a identificar origen.
## 11.9 mouseout

Sale de un elemento hacia otro, incluso descendiente; burbujea. relatedTarget ayuda a verificar límites.
## 11.10 contextmenu

Solicitud de menú contextual. Puede cancelarse cuando cancelable, pero conserva el menú por defecto salvo demostración o alternativa accesible.
## 11.11 wheel

Movimiento de rueda o gesto equivalente; deltaY y deltaMode describen el movimiento, no necesariamente el desplazamiento efectivo.
## 11.12 auxclick

Activación con botón no primario; button distingue el botón. No sustituyas la navegación nativa de enlaces.
## 11.13 Propiedades clientX/clientY

Coordenadas CSS respecto al viewport; al restar getBoundingClientRect().left/top obtienes posición dentro del rectángulo del elemento.
## 11.14 Propiedades offsetX/offsetY

Coordenadas relativas al borde de padding del objetivo del evento; pueden variar cuando se pulsa un descendiente.
## 11.15 Casos reales

Un inspector de coordenadas puede escuchar mousemove; una orden como guardar usa click sobre un botón y sigue funcionando con teclado.

---

# 12. EVENTOS DE FORMULARIOS

## 12.1 submit

Se dispara en el formulario cuando se intenta enviar válidamente, mediante botón, teclado o requestSubmit(). form.submit() omite el evento y la validación.
## 12.2 input

Se dispara durante edición por el usuario. Asignar value por código no lo dispara automáticamente.
## 12.3 change

Se dispara cuando se confirma un cambio; en texto normalmente al perder foco, en select al elegir.
## 12.4 focus

Un elemento recibe foco; no burbujea. Útil en el control directo.
## 12.5 blur

Un elemento pierde foco; no burbujea. No supongas que toda pérdida de foco es un envío.
## 12.6 reset

Al pedir restaurar valores iniciales del formulario; es cancelable. No asumas que todos los campos quedan vacíos.
## 12.7 invalid

Falla la validación de restricciones HTML. No burbujea; la escucha puede usar captura. Un formulario inválido no emite submit normal.
## 12.8 select

El texto de input/textarea fue seleccionado. selectionStart y selectionEnd permiten leer el rango.
## 12.9 focusin

Recibe foco y burbujea; admite una escucha delegada en un grupo de campos.
## 12.10 focusout

Pierde foco y burbujea; comprueba relatedTarget para decidir si el foco salió de un grupo.

---

# 13. EVENTOS DEL NAVEGADOR

## 13.1 DOMContentLoaded

Documento analizado y scripts defer/módulo ejecutados. No espera todas las imágenes; un script tardío debe consultar document.readyState.
## 13.2 load

Recursos correspondientes cargados; window load espera recursos dependientes habituales, no necesariamente imágenes lazy.
## 13.3 beforeunload

Puede solicitar confirmación al abandonar una página con cambios no guardados; es limitado y poco fiable, especialmente en móviles.
## 13.4 unload

Evento legado poco fiable y perjudicial para la caché de navegación. Evítalo; para estado usa visibilitychange o pagehide según el caso (adelanto M43).
## 13.5 resize

En window, cambio en tamaño de viewport. Para el tamaño de un elemento se estudia ResizeObserver más adelante.
## 13.6 scroll

Notifica desplazamiento; consulta scrollTop o scrollY. No cancelable; no es sinónimo de wheel.
## 13.7 online

Cambio al estado online según el navegador; no garantiza acceso a un servidor específico.
## 13.8 offline

Cambio al estado offline según el navegador. La interfaz puede informar, pero confirma errores reales de las solicitudes.
## 13.9 hashchange

Cambió el fragmento de la URL (hash); no se dispara con pushState o replaceState. Adelanto de ubicación e historial.
## 13.10 popstate

Cambio de entrada activa en historial al navegar. pushState por sí solo no dispara este evento; adelanto M44.
## 13.11 error

Puede notificar fallo de recurso o excepción de script según el objetivo; no significa necesariamente HTTP 404.

---

# 14. EVENTOS TÁCTILES

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## touchstart

Comienza un contacto táctil; changedTouches identifica los contactos afectados.
## touchmove

Cambio de posición de contacto; no bloquees el desplazamiento sin necesidad.
## touchend

Termina un contacto; changedTouches contiene los que terminaron, no necesariamente touches.
## touchcancel

El navegador interrumpe el gesto; limpia estado provisional como al finalizar.

---

# 15. POINTER EVENTS

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## pointerdown

Primer botón/contacto activo de un puntero (ratón, lápiz, táctil); pointerId distingue contactos.
## pointerup

Deja de estar activo el puntero; no representa necesariamente una activación click.
## pointermove

Movimiento de puntero; pointerType y presión (cuando disponible) ayudan a distinguir dispositivos.
## pointerenter

Entra en el límite lógico del objetivo; no burbujea.
## pointerleave

Sale del límite lógico del objetivo; no burbujea.
## pointercancel

El navegador cancela la secuencia (por ejemplo inicia desplazamiento); limpia estado del gesto.

---

# 16. DRAG & DROP

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## dragstart

Comienza arrastre nativo; configura DataTransfer únicamente en el marco de práctica autorizado.
## drag

Notificaciones durante arrastre. No exige trabajo continuo pesado.
## dragenter

Elemento arrastrado entra en posible destino; no confirma una entrega.
## dragover

Durante sobrevuelo; normalmente se llama preventDefault para habilitar drop en destinos autorizados.
## dragleave

Sale del destino; retira resaltado sin borrar datos.
## drop

Entrega de datos en destino; valida el contenido de DataTransfer y conserva una forma alternativa por teclado.
## dragend

Finaliza el arrastre, aun si no se entregó; restaura el estado visual.

---

# 17. EVENTOS DEL PORTAPAPELES

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## copy

Solicitud de copiar; clipboardData describe los datos cuando están disponibles. No leas información privada.
## cut

Solicitud de cortar; conserva la acción nativa a menos que exista una razón de edición clara.
## paste

Solicitud de pegar. Si lees clipboardData, trata el texto como entrada no confiable y no lo insertes como HTML.

---

# 18. EVENTOS MULTIMEDIA

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## play

El reproductor deja estado paused; no garantiza que ya esté reproduciendo sin espera.
## pause

Reproducción pausada; actualiza controles de estado.
## ended

Se alcanzó el final del contenido, según configuración; no se dispara al repetir normalmente con loop.
## volumechange

Cambió volumen o muted; lee las propiedades del reproductor.
## seeking

Comenzó una búsqueda de posición temporal.
## seeked

Finalizó la búsqueda de posición; consulta currentTime para actualizar la posición visible.
## timeupdate

Avanzó currentTime; frecuencia variable, no sirve como reloj de precisión.
## canplay

Hay datos suficientes para iniciar reproducción; no garantiza llegar al final sin pausas.

---

# 19. EVENTOS DE IMÁGENES

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## load

La imagen pudo cargarse. Consulta naturalWidth y muestra una alternativa de texto si falla.
## error

No se pudo cargar o decodificar la imagen; no inferir un código HTTP de este evento.

---

# 20. EVENTOS DE ANIMACIONES

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## animationstart

Comienza una animación CSS; animationName identifica cuál.
## animationiteration

Termina una iteración antes de empezar otra, no la última.
## animationend

Termina normalmente una animación; no asumas que se dispara si se cancela.
## animationcancel

Se cancela una animación. Restaura estado sin depender exclusivamente de animationend.

---

# 21. EVENTOS DE TRANSICIONES CSS

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## transitionstart

Comienza la transición después de su demora.
## transitionrun

Se crea una transición, antes de finalizar el delay.
## transitionend

Termina normalmente la transición; propertyName indica la propiedad. Puede ocurrir por cada propiedad.
## transitioncancel

Se interrumpe una transición. No dependas solo de transitionend para limpiar.

---

# 22. EVENTOS DE STORAGE

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## storage

Otro documento del mismo origen modificó Storage compatible (localStorage, o sessionStorage en el mismo contexto superior). No se dispara en la ventana que realiza el cambio. Adelanto M41.

---

# 23. EVENTOS DE WEBSOCKET

*Consulta complementaria:* reconoce los nombres; sus APIs especializadas se practican en sus módulos posteriores.

## open

Conexión WebSocket abierta. Especificidad de la API de red, no requisito del módulo.
## message

Mensaje recibido; event.data contiene datos que deben validarse antes de usarse.
## error

Ocurrió un fallo de WebSocket; el evento no expone necesariamente el motivo completo. Comunica el estado y no reintentes indefinidamente.
## close

Se cerró conexión; code y reason describen el cierre cuando están disponibles.

---

# 24. DELEGACIÓN DE EVENTOS Y PATRONES MODERNOS

En lugar de asignar un `addEventListener` a cientos de botones o elementos dinámicos, se asigna **un solo listener al contenedor padre** aprovechando el *bubbling*:

```javascript
const lista = document.querySelector("#lista-tareas");

lista.addEventListener("click", (e) => {
    const botonEliminar = e.target.closest("[data-action='delete']");
    if (!botonEliminar || !lista.contains(botonEliminar)) return;

    const item = botonEliminar.closest("li");
    if (item && lista.contains(item)) item.remove();
});
```

### Opciones modernas de `addEventListener(tipo, fn, opciones)`
* **`{ once: true }`:** Ejecuta el listener una sola vez y se auto-elimina.
* **`{ passive: true }`:** Indica que no se cancelará la acción nativa; puede favorecer la respuesta de rueda o interacción táctil, sin garantizar FPS. No tiene ventaja de cancelación para scroll, que ya no es cancelable.
* **`{ signal: controller.signal }`:** Permite remover múltiples listeners de golpe llamando `controller.abort()`.

### Eventos Personalizados (`CustomEvent`)
Permiten comunicar módulos desacoplados emitiendo datos en `detail`:
```javascript
// Registra antes de emitir: dispatchEvent ejecuta listeners sincrónicamente.
document.addEventListener("carrito:actualizado", (e) => {
    console.log("Items:", e.detail.totalItems);
});

document.dispatchEvent(new CustomEvent("carrito:actualizado", {
    detail: { totalItems: 3, subtotal: 120 }
})); // Items: 3
```

---

# 25. BUENAS PRÁCTICAS

* ✅ **Usa Delegación de Eventos** con `e.target.closest(selector)` para listas dinámicas y tablas.
* ✅ **Limpia listeners innecesarios** con `AbortController` en componentes que se montan y desmontan.
* ✅ **Aplica `{ passive: true }`** en eventos `wheel` y `touchstart` cuando no bloquees el desplazamiento.
* ✅ **Usa `pointerdown` / `pointerup`** en lugar de duplicar lógica para `mouse` y `touch`.

---

# 26. ERRORES COMUNES

* ❌ **Confundir `e.target` con `e.currentTarget`:** `target` es el elemento exacto donde ocurrió el clic (puede ser un `<span>` o `<svg>` dentro del botón); `currentTarget` es el elemento que tiene el listener.
* ❌ **Usar funciones anónimas si luego necesitas `removeEventListener`:** Sin una referencia guardada a la función (o un `AbortController`), no podrás removerla.
* ❌ **Abusar de `e.stopPropagation()`:** Puede romper librerías de analítica, menús que se cierran al hacer clic fuera o delegación en ancestros.

---

# 27. HOJA DE TRUCOS (CHEATSHEET)

| API / Patrón | Propósito | Ejemplo |
| :--- | :--- | :--- |
| `el.addEventListener(ev, fn, opts)` | Registra un manejador de eventos. | `btn.addEventListener("click", fn, { once: true })` |
| `{ passive: true }` | Permite no bloquear acciones cancelables de rueda/touch. | `window.addEventListener("scroll", fn, { passive: true })` |
| `{ signal: ctrl.signal }` | Remueve listeners con `ctrl.abort()`. | `el.addEventListener("click", fn, { signal })` |
| `e.target.closest(sel)` | Encuentra el ancestro más cercano que coincide. | `const btn = e.target.closest(".btn-edit");` |
| `e.preventDefault()` | Cancela la acción nativa (ej. submit de `<form>`). | `form.addEventListener("submit", e => e.preventDefault())` |
| `e.stopPropagation()` | Detiene la propagación (bubbling) hacia padres. | `modal.addEventListener("click", e => e.stopPropagation())` |
| `new CustomEvent(name, { detail })` | Crea un evento personalizado con payload. | `el.dispatchEvent(new CustomEvent("saved", { detail }))` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🌐 GUÍA — EVENTOS JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** DOM y funciones.

Pulsa un icono dentro de un botón con listener en el botón.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** target identifica el icono y currentTarget el botón durante el manejo.


## Laboratorio paso a paso: propagación real y formulario

1. Crea index.html y app.js en una carpeta de práctica, enlaza el script con defer.
2. Copia el HTML siguiente y escribe los listeners. Abre index.html localmente, sin red.
3. Antes de cada activación, predice qué listener se ejecutará y cuál será target/currentTarget.
4. Activa el hijo con ratón y después con Enter. Cambia la casilla y repite. Escribe Ana y envía con teclado; después prueba solo espacios.
5. Reto autónomo: agrega una segunda acción en el contenedor sin añadir listeners por botón. No confundas stopPropagation con preventDefault.
   
```html
<div id="padre">
  <button id="hijo" type="button">Activar</button>
</div>
<label><input id="detener" type="checkbox"> Detener en el hijo</label>
<form id="formulario">
  <label for="nombre">Nombre</label>
  <input id="nombre" required>
  <button>Registrar</button>
</form>
<p id="salida" role="status"></p>
<script src="app.js" defer></script>
```

### Pistas progresivas

1. Concepto: los ancestros pueden observar una fase antes o después del objetivo.
2. Herramientas: addEventListener con capture, eventPhase, stopPropagation, preventDefault y textContent.
3. Procedimiento: registra captura y burbujeo en el padre; en el hijo consulta la casilla; en submit lee y recorta el texto.
4. Solución razonada, más abajo: compara mensajes y registro real, no una tabla de resultados prefabricada.

### Solución razonada

```javascript
const padre = document.querySelector("#padre");
const hijo = document.querySelector("#hijo");
const detener = document.querySelector("#detener");
const formulario = document.querySelector("#formulario");
const salida = document.querySelector("#salida");
// El tercer parámetro true permite observar la captura antes del objetivo.
padre.addEventListener("click", e => console.log("captura", e.target.id, e.currentTarget.id), true);
hijo.addEventListener("click", e => {
    console.log("objetivo", e.eventPhase); // 2: AT_TARGET.
    if (detener.checked) e.stopPropagation(); // No deshace la captura anterior.
});
padre.addEventListener("click", () => console.log("burbujeo"));
formulario.addEventListener("submit", e => {
    e.preventDefault(); // Cancela navegación, no la propagación.
    const nombre = document.querySelector("#nombre").value.trim();
    salida.textContent = nombre ? "Registro: " + nombre : "Nombre inválido";
});
```

**Verificación:** sin marcar: captura hijo padre, objetivo 2, burbujeo; marcada: captura y objetivo, sin burbujeo. Ana produce Registro: Ana; espacios, Nombre inválido; entrada completamente vacía bloquea submit por required. El lector recibe una región status y no se necesita red. Alternativa: retirar listeners concretos con removeEventListener usando la referencia y el mismo capture, o abortar un grupo con AbortController.

**Evaluación y dominio:** explica por qué focus no se delega por burbujeo, cómo se delegaría con focusin, qué cambia al detener en captura en el padre, por qué un click de botón admite teclado, y justifica por qué preservarías el menú contextual por defecto. Prueba una tarea nueva y una eliminación sin perder foco (Ejercicio Delegación).

**Resumen:** evento no es sinónimo de acción de ratón; el listener observa un objeto Event en una fase. Separa cancelación de acción nativa, propagación y retirada de listeners. Usa botones, formularios y texto seguro.

Referencias específicas: [EventTarget.addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener), [Event.stopPropagation](https://developer.mozilla.org/en-US/docs/Web/API/Event/stopPropagation), [Event.preventDefault](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault), [índice de eventos](https://developer.mozilla.org/en-US/docs/Web/Events).
