# GUÍA COMPLETA — Page Visibility API (`visibilitychange`) en JavaScript

> **Nivel:** Avanzado · M43
> **Prerrequisitos:** M19 eventos, M31 temporizadores, M34 promesas y M42 sensores reactivos.
> **Objetivos:** leer visibilidad inicial, reaccionar a transiciones, separar foco y atención, medir tiempo por tramos y detener/reanudar trabajo con intención explícita.  
> **Objetivo:** Dominar la API nativa de Visibilidad de Página (*Page Visibility API*) en JavaScript para detectar cuándo el usuario cambia de pestaña, minimiza el navegador o bloquea la pantalla, optimizando así el consumo de batería, red y recursos del sistema.

---

# ¿Qué es la Page Visibility API?

La **Page Visibility API** proporciona una forma nativa y estandarizada de saber si una página web es visible actualmente para el usuario o si se encuentra oculta en segundo plano.

Anteriormente, los desarrolladores intentaban adivinar este comportamiento escuchando los eventos `focus` y `blur` del objeto `window`. Sin embargo, esos eventos fallaban con frecuencia: por ejemplo, si el usuario hacía clic en la barra de direcciones o abría las herramientas de desarrollo (*DevTools*), `window.blur` se disparaba aunque la página siguiera perfectamente visible en pantalla.

Hoy en día, el evento **`visibilitychange`** resuelve este problema informando el estado de visibilidad que comunica el navegador; no mide foco, atención ni visibilidad de cada región del DOM.

---

# El evento `visibilitychange`

El evento **`visibilitychange`** se dispara directamente sobre el objeto **`document`** cada vez que el estado de visibilidad de la pestaña cambia (al pasar de visible a oculta, o viceversa).

* **Objetivo de escucha:** El destino del evento es document; registra allí el manejador de forma explícita.
* **Parámetro del evento:** El objeto del evento (`e`) no contiene directamente el nuevo estado; este debe consultarse leyendo las propiedades del `document` dentro del *callback*.

```javascript
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        console.log("El usuario regresó a la pestaña");
    } else {
        console.log("El usuario ocultó o abandonó la pestaña");
    }
});
```

---

# Propiedades clave del `document`

Para conocer el estado exacto en el instante en que se dispara el evento, la API expone dos propiedades de solo lectura en el objeto `document`:

### 1. `document.visibilityState` (Recomendada)
Devuelve una cadena de texto (*string*) con el estado exacto de la página:
* **`"visible"`:** El contenido de la página es al menos parcialmente visible. En la práctica, significa que la pestaña está en primer plano y la ventana no está minimizada.
* **`"hidden"`:** El contenido de la página no es visible para el usuario. Ocurre cuando el usuario cambia a otra pestaña, minimiza el navegador, cambia de aplicación en el celular o bloquea la pantalla del dispositivo.

### 2. `document.hidden` (Booleana)
Devuelve un valor booleano simple:
* **`true`:** La página está oculta en segundo plano.
* **`false`:** La página está visible en primer plano.

```javascript
// Forma alternativa usando la propiedad booleana
document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        console.log("Pestaña en segundo plano (Pausando procesos...)");
    } else {
        console.log("Pestaña activa (Reanudando...)");
    }
});
```

---

# Principales usos en el desarrollo web

Controlar la visibilidad de la pestaña permite construir aplicaciones web mucho más respetuosas con el rendimiento y la experiencia de usuario:

### 1. Control de reproducción multimedia (Audio y Video) 🎬
* Pausar automáticamente un video, podcast o transmisión en vivo cuando el usuario cambia de pestaña o bloquea su teléfono, y reanudarlo solo cuando regresa.

### 2. Ahorro de red y peticiones a APIs (*Polling*) 🌐
* Si una aplicación consulta datos en tiempo real cada 5 segundos (por ejemplo, cotizaciones de bolsa, marcadores deportivos o notificaciones), detener los temporizadores (`setInterval`) mientras la pestaña esté en `"hidden"` evita gastar datos móviles y sobrecargar el servidor innecesariamente.

### 3. Pausa de animaciones y videojuegos en Canvas 🎮
* Detener motores de renderizado, bucles de juego o carruseles automáticos cuando nadie está mirando la pantalla, reduciendo el uso de CPU/GPU y ahorrando batería.

### 4. Analítica web y métricas reales de lectura 📊
* Estimar cuánto tiempo la página fue visible, sin confundirlo con lectura o atención real. Los intervalos se limitan en segundo plano; para duración usa diferencias de tiempo y transiciones.

### 5. Gestión de sesiones y seguridad 🔒
* Difuminar información sensible en la vista puede mejorar privacidad visual. No es una barrera de seguridad, no acredita inactividad ni sustituye expiración de sesión y autorización en el servidor.

---

# Analogías del mundo real

### 1. La Luz del Refrigerador (`visibilitychange`) 💡
* La página web es el interior de un refrigerador. Mientras la puerta está abierta (`"visible"`), la luz interna se enciende y todo funciona a plena vista. En el instante en que cierras la puerta (`"hidden"`), el interruptor detecta el cambio y apaga la luz para no desperdiciar energía hasta que vuelvas a abrirla.

### 2. El Marcador de un Libro 📖
* Cuando estás leyendo un libro y alguien te interrumpe, colocas un separador en la página (`visibilityState === "hidden"`) y detienes tu lectura. Cuando vuelves a abrir el libro (`visibilityState === "visible"`), retomas exactamente desde donde lo dejaste sin haberte perdido ningún párrafo.

---

# Diagrama de flujo del ciclo de visibilidad

```
   [ Usuario navega en la Pestaña Activa ]
                     │
                     ▼
   ( document.visibilityState === "visible" )
                     │
                     ▼
     ¿Cambia de pestaña, minimiza o bloquea?
                     │
           ┌─────────┴─────────┐
           ▼                   ▼
         [ SÍ ]              [ NO ] ──► Continúa ejecución normal
           │
           ▼
   ( Dispara evento: "visibilitychange" )
           │
           ▼
   ( document.visibilityState === "hidden" )
           │
           ▼
   [ Pausa videos, intervalos o animaciones ]
           │
           ▼
     ¿El usuario regresa a la pestaña?
           │
           ▼
   ( Dispara evento: "visibilitychange" )
           │
           ▼
   ( document.visibilityState === "visible" )
           │
           ▼
   [ Reanuda procesos y sincroniza datos ]
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Registra el evento en `document`:** Usa siempre `document.addEventListener("visibilitychange", ...)` para garantizar compatibilidad total en navegadores de escritorio y móviles.
* **Respeta la intención previa del usuario al reanudar:** Si un usuario pausó manualmente un video *antes* de cambiar de pestaña, no debes reproducirlo automáticamente cuando regrese. Guarda una bandera de estado (ej. `pausadoPorSistema = true`) para saber si fuiste tú quien lo pausó.
* **Combínalo con `requestAnimationFrame`:** Aunque los navegadores modernos ya reducen la frecuencia de `requestAnimationFrame` en pestañas ocultas, limpiar intervalos (`clearInterval`) manualmente garantiza cero consumo residual en lógica de negocio.

### ❌ Errores Comunes
* **Confundir `visibilitychange` con `window.onblur`:** Usar `blur` pausará tu aplicación incluso si el usuario solo hace clic en otra ventana dividida en pantalla (Split Screen) mientras sigue viendo tu web. `visibilitychange` sí sabe que la página sigue visible.
* **Intentar reproducir audio con sonido al volver sin interacción previa:** Si la página cargó directamente en una pestaña en segundo plano (por ejemplo, al abrir un enlace con clic central), los navegadores bloquearán el `video.play()` automático hasta que el usuario interactúe con la página.

---

# Proyecto Integrador: Reproductor de Video Inteligente

Práctica avanzada opcional con un archivo de video local propio llamado tutorial-javascript.mp4 junto al HTML (no se incluye ese video). El laboratorio de la presentación funciona sin archivo y modela la política. Los botones propios conservan la intención manual, y se controla el posible rechazo de play().

```html
<!-- Estructura HTML -->
<div class="contenedor-video">
    <video id="video-principal" width="640">
        <source src="tutorial-javascript.mp4" type="video/mp4">
        Tu navegador no soporta la etiqueta de video.
    </video>
    <button type="button" id="reproducir">Reproducir</button>
    <button type="button" id="pausar">Pausar</button>
    <p id="estado-reproductor" role="status">Estado: Listo para reproducir</p>
</div>
```

```javascript
const video = document.getElementById("video-principal");
const estado = document.getElementById("estado-reproductor");
let quiereReproducir = false;
let revision = 0;

async function sincronizar() {
    const actual = ++revision; // Solo la solicitud reciente actualiza el estado.
    if (document.hidden || !quiereReproducir) {
        video.pause();
        estado.textContent = "Pausa";
        return;
    }
    try {
        await video.play();
        // Puede haberse ocultado la página durante la promesa.
        if (document.hidden || !quiereReproducir) video.pause();
        if (actual === revision) estado.textContent = video.paused ? "Pausa" : "Reproduciendo";
    } catch {
        if (actual !== revision) return;
        estado.textContent = document.hidden || !quiereReproducir
            ? "Pausa" : "No se pudo reproducir: comprueba el archivo y reintenta.";
    }
}
document.getElementById("reproducir").addEventListener("click", () => {
    quiereReproducir = true;
    sincronizar();
});
document.getElementById("pausar").addEventListener("click", () => {
    quiereReproducir = false;
    sincronizar();
});
document.addEventListener("visibilitychange", sincronizar);
sincronizar();
```


Una variante con controles nativos guarda una bandera de pausa automática solo cuando estaba reproduciendo y la borra ante una pausa manual; hay que distinguir también eventos de pausa iniciados por el programa. Con los dos botones propios, la intención manual simplifica ese contrato. Para uso real incluye controles de volumen, subtítulos y alternativas de acceso adecuados al contenido.

---

# Resumen técnico

* **La Page Visibility API** permite detectar con precisión cuándo una pestaña pasa a primer o segundo plano mediante el evento **`visibilitychange`** en el objeto `document`.
* **La propiedad `document.visibilityState`** devuelve `"visible"` o `"hidden"` (mientras que `document.hidden` devuelve un booleano `true` o `false`).
* **Sus principales usos** incluyen pausar contenido multimedia, detener peticiones periódicas a APIs (*polling*), ahorrar batería en animaciones y estimar tiempo visible.
* **A diferencia de `window.blur`**, esta API informa visibilidad del documento, no pérdida de foco. Tampoco demuestra que el usuario lo esté mirando.


---

# Conceptos Complementarios: `pageshow` / `pagehide` y Polling Inteligente

### 1. Diferencia con `pageshow` y `pagehide` (*Back/Forward Cache*)
* `visibilitychange` detecta cambios de pestaña o minimización de la ventana mientras la página sigue viva en memoria.
* `pagehide` y `pageshow` detectan cuando el usuario navega hacia otra URL o vuelve con los botones Atrás/Adelante del navegador (donde entra en juego la caché *bfcache*).

### 2. Patrón de Polling Inteligente
El siguiente modelo usa consola, no HTTP real: inicia una vez si visible y cancela si oculto. Con HTTP real evita peticiones superpuestas, distingue peticiones en curso y usa AbortController si necesitas cancelarlas.
```javascript
let id = null;
function actualizar() { console.log('Tick de ejemplo'); }
function sincronizar() {
  if (document.hidden) {
    clearInterval(id); id = null;
  } else if (id === null) {
    actualizar(); id = setInterval(actualizar, 5000);
  }
}
document.addEventListener('visibilitychange', sincronizar);
sincronizar();
```

---

# Ejercicios

## Nivel 1
Escucha el evento `visibilitychange` en `document` y cambia `document.title` a `"¡Vuelve pronto!"` cuando `document.hidden` sea `true`, y a `"Bienvenido de nuevo"` cuando sea `false`.

## Nivel 2
Implementa una métrica de segundos transcurridos en estado visible (no número de ticks), conciliando tramos cuando cambia el estado. Pausa el refresco mientras el documento real está oculto.

## Nivel 3
Crea un controlador de temporizador para una API (`iniciarSincronizacion` / `pausarSincronizacion`) que ejecute una función de actualización inmediatamente cuando el usuario regrese a la pestaña tras haber estado oculta.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
const actualizarTitulo = () => {
    document.title = document.hidden ? "¡Vuelve pronto!" : "Bienvenido de nuevo";
};
actualizarTitulo();
document.addEventListener("visibilitychange", actualizarTitulo);
```

## Solución Nivel 2
```javascript
function crearMedidor(ahora, inicial) {
    let estado = inicial;
    let anterior = ahora();
    const acumulado = {visible:0, hidden:0};
    function cambio(siguiente) {
        const t = ahora();
        acumulado[estado] += Math.max(0, t - anterior);
        anterior = t;
        estado = siguiente;
    }
    return {
        cambio,
        leer() { cambio(estado); return {...acumulado}; }
    };
}

// Ejemplo de uso en una página: no hay reloj de refresco en segundo plano.
const medidor = crearMedidor(() => performance.now(), document.visibilityState);
document.addEventListener("visibilitychange", () => {
    medidor.cambio(document.visibilityState);
    console.log(medidor.leer()); // milisegundos de cada estado observado
});
```

## Solución Nivel 3
```javascript
let timer = null;
const sincronizar = () => console.log("🔄 Datos sincronizados:", new Date().toLocaleTimeString());

const gestionarVisibilidad = () => {
    if (document.visibilityState === "visible") {
        if (timer === null) {
            sincronizar();
            timer = setInterval(sincronizar, 10000);
        }
    } else {
        clearInterval(timer);
        timer = null;
    }
};

gestionarVisibilidad();
document.addEventListener("visibilitychange", gestionarVisibilidad);
```

---

# Hoja de Trucos (Cheatsheet)

| Elemento | Valor / Uso | Descripción |
| :--- | :--- | :--- |
| `document.addEventListener("visibilitychange", fn)` | Evento | Se dispara al mostrar u ocultar la pestaña |
| `document.visibilityState` | `"visible"` \| `"hidden"` | Estado descriptivo recomendado |
| `document.hidden` | `true` \| `false` | Booleano rápido de visibilidad |
| `window.onblur` ❌ | Evitar para visibilidad | Falla con DevTools o pantalla dividida |

## Referencias oficiales

- [WHATWG HTML — Page visibility](https://html.spec.whatwg.org/multipage/interaction.html#page-visibility).
- [MDN — visibilitychange](https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event).
- [MDN — Page Visibility API](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API).
- [MDN — HTMLMediaElement.play](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play).

## Práctica de diagnóstico

**Prerrequisitos.** Eventos y temporizadores.

Oculta y vuelve a mostrar tres veces una pestaña con un reloj.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Al volver debe quedar un único intervalo. Cancela el anterior al ocultar.


## Laboratorio paso a paso, reto y evaluación

1. Abre M43 y verifica la lectura inicial. En modo real cambia de pestaña durante varios segundos y regresa; se reconcilia el tiempo transcurrido, no una cantidad de callbacks. El refresco se cancela durante ocultación real. Los tiempos son aproximaciones de estado, no de atención.
2. Pulsa Simular Ocultar dos veces: solo la primera transición de visible a hidden suma una. Pulsa pausa manual mientras el modelo está oculto y después Simular Regresar; el reproductor permanece pausado. Solicita reproducción y repite: solo el modelo visible representa reproducción.
3. En modo modelo, cambia de pestaña real y vuelve: el estado del modelo no cambia por el sensor. Restablece sensor real: se reinician métricas para no mezclar fuentes.
4. Ejecuta el ejemplo del editor y cambia de pestaña real; un iframe oculto con CSS no necesariamente cambia su Page Visibility.
5. Desde la carpeta del módulo, `node main.js` en Git Bash o el botón de consola ejecuta el modelo local; no se altera document.title real. Prueba opcionalmente un video propio con los controles de la guía (no se requiere para el laboratorio). Si play falla, informa y vuelve a solicitar reproducción; nunca marques éxito antes de resolver.

### Pistas graduadas

- **Conceptual:** foco no equivale a visibilidad; un estado repetido no es una transición.
- **Herramienta:** lee document.hidden/visibilityState al inicio y en el evento; mide intervalos con performance.now, cancela el refresco si oculto.
- **Procedimiento:** predice el tiempo visible si entras en hidden a los 1500 ms, regresas a los 5000 ms y consultas a los 6200 ms.
- **Solución razonada:** 2700 ms visibles y 3500 ms ocultos; suma el lapso al estado anterior antes de actualizarlo. Un callback retrasado no pierde tiempo. La variante del Nivel 2 permite comprobarlo con un reloj controlado. Una sola ejecución inmediata al volver y un solo intervalo evitan solapamientos de la tarea modelada.

### Criterios de evaluación

Explica qué mide el sensor y qué no; reproduce y predice cambios reales y de modelo; demuestra pausa manual persistente, cancelación de intervalo y estado inicial oculto. Corrige un ejemplo que cuente ticks como segundos o presuponga que play siempre se resuelve. Completa [Medios y Visibilidad](../../../Ejercicios/Avanzado/Medios%20y%20Visibilidad/index.html) para contrastar ambas APIs. Estos criterios requieren una explicación y evidencia propia, no se aprueban por navegar.
