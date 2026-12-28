# GUÍA COMPLETA — Service Workers en JavaScript

> **Nivel:** Avanzado · M57 (después de Web Workers y Cache).  
> **Objetivos:** Explicar registro, instalación, activación y control; predecir la respuesta de red/caché y diagnosticar un fallo; utilizar un protocolo PING/PONG y retirar únicamente recursos propios.  
> **Prerrequisitos:** DOM y eventos, Promesas y async/await, Fetch/HTTP, Web Workers (M55), CacheStorage (M56).  
> **Entorno:** HTTPS o localhost para las APIs reales; desde archivo la presentación y sus apuntes siguen disponibles y el panel ofrece un modelo explícito. Node ejecuta el modelo de consola, no un Service Worker. No requiere Express ni servidor externo.

---

# ¿Qué es un Service Worker y la interfaz `ServiceWorker`?

Un **Service Worker** es un tipo especializado de *Web Worker* que actúa como un **proxy programable de red** situado entre tu aplicación web, el navegador y la red (internet). Se ejecuta en un hilo independiente al hilo principal de la interfaz de usuario, no tiene DOM y no ejecuta el código en el hilo de interfaz. Una respuesta lenta del worker sí puede retrasar la carga solicitada.

### Características de la interfaz `ServiceWorker`
* **Sin acceso directo al DOM:** Al correr en un hilo secundario, no puede manipular etiquetas HTML ni acceder a `window` o `localStorage`. Su contexto global se referencia mediante `self`.
* **Orientado a eventos:** El navegador puede finalizar el proceso cuando está inactivo y recrearlo al recibir un evento relevante (`install`, `activate`, `fetch`, `message`, `push`).
* **Requisito estricto de HTTPS:** Por seguridad (ya que puede interceptar solicitudes de clientes controlados), requiere contexto seguro, normalmente **HTTPS** o un entorno local confiable (`localhost` / `127.0.0.1`).
* **Persistencia:** A diferencia de un *Dedicated Worker* que muere al cerrar la pestaña, el registro puede persistir después de cerrar la página; no implica que el proceso se ejecute continuamente o que sobreviva a la limpieza del navegador.

---

# Ciclo de vida (*Service Worker Lifecycle*)

El ciclo de vida de un Service Worker está diseñado para garantizar que una aplicación web se actualice sin romper las pestañas que el usuario ya tiene abiertas. Consta de tres fases principales:

### 1. Registro (*Registration*)
El script principal de la página (`app.js`) le indica al navegador dónde se encuentra el archivo del Service Worker (`sw.js`). El navegador lo descarga y lo analiza en segundo plano.

### 2. Instalación (`install`)
Se dispara para cada worker nuevo que el navegador instala, incluido un script actualizado (el mecanismo de actualización compara contenido de scripts).
* **Uso principal:** Es el momento ideal para abrir la **Cache API** y descargar los archivos estáticos esenciales de la aplicación (*App Shell*: HTML, CSS, JS, logotipos).
* **`event.waitUntil()`:** Se utiliza dentro de este evento para indicarle al navegador que no dé por terminada la instalación hasta que todos los archivos se hayan guardado en caché con éxito.

### 3. Activación (`activate`)
Una vez instalado, el Service Worker espera a que no queden pestañas abiertas controladas por una versión anterior. Cuando se activa dispara el evento `activate`; estar activo no equivale a controlar la página actual. Observa `navigator.serviceWorker.controller` y `controllerchange`.
* **Uso principal:** Si el relevo es compatible, retirar solo cachés antiguos propios que ya no usan los clientes. `event.waitUntil(self.clients.claim())` reclama clientes de su alcance durante la activación; no garantiza control fuera de él.

> **Estados internos de `ServiceWorker.state`:** A lo largo de este proceso, la instancia transita por los estados `"parsed"`, `"installing"`, `"installed"` (en espera), `"activating"`, `"activated"` y `"redundant"`.

---

# Registrar un Service Worker con `register()`

El registro se realiza desde el archivo JavaScript principal de la aplicación utilizando el método **`navigator.serviceWorker.register(url, options)`**, el cual devuelve una **Promesa** que resuelve con un objeto `ServiceWorkerRegistration`.

```javascript
// Invoca desde una acción voluntaria de la página.
async function registrar() {
    if (!isSecureContext || !("serviceWorker" in navigator)) {
        console.log("Usa HTTPS o localhost; el modelo no registra.");
        return;
    }
    try {
        // Ruta relativa: no invade el origen ni rompe el prefijo de Pages.
        const registro = await navigator.serviceWorker.register("./sw.js", {scope:"./"});
        console.log("Registrado:", registro.scope);
        console.log("Worker activo:", registro.active?.state || "aún no");
        console.log("Controlador:", navigator.serviceWorker.controller?.scriptURL || "sin control");
    } catch (error) {
        console.log("Registro rechazado:", error.message);
    }
}
```

### El concepto de Alcance (*Scope*)
* Por defecto, el `scope` de un Service Worker está determinado por la carpeta donde reside el archivo. Si `sw.js` está en la raíz (`/sw.js`), controlará todo el dominio (`/`). Si está en `/js/sw.js`, el alcance predeterminado para clientes es `/js/`; las peticiones hechas por tales clientes pueden apuntar a otras rutas u orígenes. Ampliar el alcance fuera del directorio exige configuración del servidor, innecesaria aquí. `register()` resuelto no acredita instalación ni control de la página.

---

# Comunicación bidireccional con `postMessage()`

Dado que el Service Worker y la página web viven en hilos aislados, se comunican enviando mensajes estructurados mediante el método **`postMessage()`** y escuchando el evento **`message`**.

### 1. Enviar mensaje desde la Página hacia el Service Worker
```javascript
// En main.js, después de registrar y comprobar controller.
navigator.serviceWorker.addEventListener("message", event => {
    console.log("Respuesta recibida:", event.data);
});
const controlador = navigator.serviceWorker.controller;
if (controlador) controlador.postMessage({tipo:"PING"});
else console.log("Sin controlador: consulta estado o recarga.");
```

### 2. Recibir y responder mensajes dentro del Service Worker
```javascript
// En sw.js: validar comando; responder al cliente de origen, no a todos.
self.addEventListener("message", event => {
    if (event.data?.tipo === "PING") {
        event.source?.postMessage({respuesta:"PONG"});
    }
});
```

---

# Interceptación de peticiones: El evento `fetch`

Una vez que el cliente está **controlado**, el Service Worker actúa como un intermediario de red: cuando la página solicita un recurso permitido por el navegador (una imagen, una hoja de estilos, un documento HTML o una petición `fetch()` a una API), se dispara el evento **`fetch`** dentro de `sw.js`.

El método clave de este evento es **`event.respondWith(promesa)`**, el cual permite proporcionar una respuesta a la petición y le entrega la respuesta que nosotros programemos (desde la caché, desde la red o una respuesta generada dinámicamente).

```javascript
// En sw.js: ejemplo mínimo de cache-first para una sola URL local.
const CACHE = "mi-practica-m57-v1";
const SONDA = new URL("./index.html", self.registration.scope).href;
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET" || event.request.url !== SONDA) return;
    event.respondWith(
        caches.match(event.request, {cacheName:CACHE}).then(hit =>
            hit || fetch(event.request).catch(() =>
                new Response("Sin conexión", {status:503})))
    );
});
```

---

# Registrar Caché y mostrar sitio web *offline*

Combinando los eventos **`install`**, **`activate`** y **`fetch`** junto con la **Cache API (`caches`)**, podemos ofrecer una respuesta offline para los recursos disponibles. No equivale a precargar todo el sitio, ni garantiza tiempo de respuesta.

### Flujo completo para soporte *Offline*:
1. **Durante `install`:** Se define un nombre de caché versionado (ej. `"sitio-static-v1"`) y se almacenan todos los recursos críticos usando `cache.addAll()`.
2. **Durante `activate`:** Se retiran solo nombres propios exactos, tras comprobar que no siguen siendo necesarios; la caché está compartida por el origen.
3. **Durante `fetch`:** Se intercepta cada solicitud; si el recurso está en caché se sirve de inmediato; si falla la red (modo *offline*) y el usuario navega a una página no guardada, se entrega una página de respaldo si existe y está guardada, o una respuesta 503 explícita. Un HTTP 404/500 recibido no es un rechazo de fetch.

---

# Analogías del mundo real

### 1. El Recepcionista Inteligente de un Hotel (`fetch` y Caché) 🛎️
* Cuando un huésped (el navegador) pide una toalla o un mapa de la ciudad (`fetch`), el recepcionista (el Service Worker) revisa primero el armario que tiene justo detrás de su mostrador (**Cache API**). Si lo tiene ahí, se lo entrega sin pedirlo a la red (no hay garantía temporal). Solo si no está en el armario, llama a la lavandería externa (**Internet**). Si se corta la línea telefónica (*Offline*), el recepcionista sigue atendiendo con todo lo que tiene guardado en su armario.

### 2. El Relevo de Guardia (`install` → `activate`) 🔄
* Cuando llega un guardia nuevo (`sw.js` actualizado), primero recibe el inventario y aprende las reglas (**`install`**). No puede echar a empujones al guardia anterior mientras este sigue atendiendo a un visitante en la puerta; espera a que el turno quede libre para asumir el puesto (**`activate`**) y archivar las bitácoras viejas.

---

# Diagrama de flujo del ciclo de vida y modo *Offline*

```
   [ Navegador carga main.js ]
                │
                ▼
  ( navigator.serviceWorker.register("./sw.js", {scope:"./"}) )
                │
                ▼
     ┌─────────────────────┐
     │  Evento: "install"  │ ──► Abre caché y guarda archivos estáticos (cache.addAll)
     └──────────┬──────────┘
                │
                ▼
     ┌─────────────────────┐
     │ Evento: "activate"  │ ──► Retira solo versiones propias si procede
     └──────────┬──────────┘
                │
                ▼
   [ Activo; controller confirma control de la página ]
                │
                ▼
   ( Usuario navega o pide recursos ──► Evento: "fetch" )
                │
                ▼
     ¿Existe la clave en nuestra caché?
                │
        ┌───────┴───────┐
        ▼               ▼
     [ SÍ ]           [ NO ]
        │               │
        ▼               ▼
  Devuelve desde   Intenta descargar de Internet (fetch)
  Caché (Rápido)        │
                ┌───────┴───────┐
                ▼               ▼
           [ Con Red ]     [ Sin Red (Offline) ]
                │               │
                ▼               ▼
         Entrega recurso   Entrega página de respaldo
           de la red         o Response 503
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Versiona siempre el nombre de tu caché:** Utiliza nombres como `"app-shell-v1"`, `"app-shell-v2"`. Cambiar el nombre en `sw.js` modifica el archivo byte a byte, lo que dispara automáticamente la actualización del Service Worker en los navegadores de tus usuarios.
* **No guardes el propio `sw.js` en caché:** El navegador debe poder consultar siempre la versión más reciente de `sw.js` en el servidor para detectar actualizaciones.
* **Usa `self.skipWaiting()` con precaución:** Permite que un Service Worker nuevo pase de `installed` a `activated` sin esperar a que el usuario cierre las pestañas abiertas, puede crear incompatibilidad entre una página antigua y un worker nuevo; aquí se conserva la espera normal.

### ❌ Errores Comunes
* **Intentar usar `localStorage` o `document` dentro de `sw.js`:** No están definidos en ServiceWorkerGlobalScope; acceder a ellos directamente lanzará un error de referencia (`ReferenceError`).
* **Olvidar `event.waitUntil()` en `install` o `activate`:** Si no envuelves las promesas de caché dentro de `waitUntil()`, el evento puede completarse antes de guardar; si la promesa de install rechaza, no culmina la instalación.
* **Cachear peticiones `POST` o de extensiones:** `cache.put()` solo admite peticiones con método `GET` y esquemas `http://` o `https://`. Intentar cachear peticiones `chrome-extension://` generará errores en consola.

---

# Proyecto Integrador: Sitio Web con Soporte *Offline*

Crea una carpeta exclusiva de práctica, por ejemplo `m57-proyecto/`, con estos archivos: `index.html`, `offline.html`, `styles.css`, `app.js` y `sw.js`. No los coloques en la raíz de la academia. En Git Bash desde la carpeta padre sirve la práctica con `python -m http.server 8080` si ya tienes Python instalado; también puedes usar tu servidor HTTP local conocido (no es un prerrequisito del curso). Abre `http://localhost:8080/m57-proyecto/index.html`.

**Preparación reproducible.** En `index.html` guarda `<!doctype html><html lang="es"><meta charset="utf-8"><title>Práctica M57</title><link rel="stylesheet" href="styles.css"><button id="reg">Registrar</button><button id="ping">PING</button><output id="estado"></output><script src="app.js" defer></script></html>`. En `offline.html` guarda `<!doctype html><html lang="es"><meta charset="utf-8"><title>Sin conexión</title><h1>Recurso no precargado</h1></html>`. En `styles.css` guarda `body { font-family: system-ui; }`. El archivo offline se incluye de forma explícita; no hay rutas inventadas. El panel de la lección implementa otra variante con sonda sintética y respuesta 503 sin archivo de respaldo.

### 1. Archivo Cliente (`app.js`)
```javascript
const estado = document.querySelector("#estado");
document.querySelector("#reg").addEventListener("click", async () => {
    if (!isSecureContext || !("serviceWorker" in navigator)) {
        estado.textContent = "Contexto no disponible";
        return;
    }
    try {
        const reg = await navigator.serviceWorker.register("./sw.js", {scope:"./"});
        estado.textContent = "Registrado: " + reg.scope + "; revisa controlador";
    } catch (error) { estado.textContent = error.message; }
});
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        estado.textContent = navigator.serviceWorker.controller ? "Controlador disponible" : "Sin controlador";
    });
    navigator.serviceWorker.addEventListener("message", event => {
        estado.textContent = String(event.data?.respuesta || "Mensaje inesperado");
    });
}
document.querySelector("#ping").addEventListener("click", () => {
    const control = navigator.serviceWorker?.controller;
    const propio = new URL("./sw.js", location.href).href;
    if (control?.scriptURL === propio) control.postMessage({tipo:"PING"});
    else estado.textContent = "Sin controlador propio; recarga tras activar.";
});
```

### 2. Archivo Service Worker (`sw.js`)
```javascript
const NOMBRE_CACHE = "mi-sitio-offline-m57-v1";
const scope = self.registration.scope;
const ARCHIVOS = ["./index.html", "./styles.css", "./app.js", "./offline.html"]
    .map(ruta => new URL(ruta, scope).href);
const RESPALDO = new URL("./offline.html", scope).href;

self.addEventListener("install", event => {
    event.waitUntil(caches.open(NOMBRE_CACHE).then(cache => cache.addAll(ARCHIVOS)));
});
self.addEventListener("activate", event => {
    // No se borra ninguna caché durante esta primera versión.
    event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", event => {
    const req = event.request;
    const url = new URL(req.url);
    if (req.method !== "GET" || url.origin !== new URL(scope).origin) return;
    const navegacion = req.mode === "navigate" && url.href.startsWith(scope);
    if (!navegacion && !ARCHIVOS.includes(url.href)) return;
    // La red primero mantiene fresca la aplicación; la caché respalda fallos de red.
    event.respondWith((async () => {
        try { return await fetch(req); }
        catch {
            const hit = await caches.match(req, {cacheName:NOMBRE_CACHE});
            if (hit) return hit;
            if (navegacion) {
                const respaldo = await caches.match(RESPALDO, {cacheName:NOMBRE_CACHE});
                if (respaldo) return respaldo;
            }
            return new Response("Recurso no disponible", {status:503});
        }
    })());
});
self.addEventListener("message", event => {
    if (event.data?.tipo === "PING") event.source?.postMessage({respuesta:"PONG"});
});
```

---

# Resumen técnico

* **La interfaz `ServiceWorker`** ejecuta scripts en segundo plano fuera del hilo principal, operando bajo HTTPS como un proxy programable sin acceso directo al DOM.
* **El ciclo de vida** atraviesa las fases de **registro** (`navigator.serviceWorker.register()`), **instalación** (`install`) y **activación** (`activate`), asegurando transiciones limpias entre versiones.
* **El método `postMessage()`** junto con el evento `message` habilita la comunicación bidireccional de datos entre las pestañas abiertas y el Service Worker.
* **El evento `fetch`** permite interceptar solicitudes con `event.respondWith()` para servir activos previamente guardados en la **Cache API** y ofrecer respuestas offline limitadas a los recursos precargados y a la estrategia elegida.


---

# Conceptos Complementarios: `skipWaiting()`, `clients.claim()`, `push` y `sync`

### 1. Actualización inmediata (`self.skipWaiting()` y `self.clients.claim()`)
* **`self.skipWaiting()` (en `install`):** Pide saltar la espera; no garantiza controlar todas las páginas ni que la actualización sea compatible. No se usa en M57.
* **`self.clients.claim()` (en `activate`):** Permite reclamar clientes de su alcance. Incluye la promesa en waitUntil y observa controllerchange.

### 2. Eventos avanzados en segundo plano
* **`push`:** Puede recibir mensajes de un servicio push con suscripción y permisos; depende de soporte y política del navegador.
* **`sync` (*Background Sync*):** Pospone una acción (como enviar un formulario sin conexión) y puede reintentar según soporte y condiciones del navegador; no garantiza envío, plazo ni disponibilidad.

---

# Ejercicios

## Nivel 1
Escribe el bloque de registro seguro de `./sw.js` desde un botón, comprueba contexto y distingue registro de controlador. Predice el caso en que active existe pero controller es null.

## Nivel 2
Implementa dentro de `sw.js` el evento `install` guardando `["./", "./index.html", "./style.css"]` en `"mi-app-v1"` usando `event.waitUntil()`, y el evento `activate` eliminando solo nombres propios explícitos después de comprobar que no se usan. Crea también style.css antes de instalar.

## Nivel 3
Implementa comunicación bidireccional: desde `main.js` envía `{ tipo: "PING" }` con `postMessage()`, y desde `sw.js` responde con `event.source.postMessage({ respuesta: "PONG" })`.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
async function iniciarRegistro() {
    if (!isSecureContext || !("serviceWorker" in navigator)) return "No disponible";
    try {
        const reg = await navigator.serviceWorker.register("./sw.js", {scope:"./"});
        return [reg.scope, navigator.serviceWorker.controller?.state || "sin controlador"];
    } catch (error) { return error.message; }
}
```

## Solución Nivel 2
```javascript
const CACHE = "mi-app-v2";
const propiasAntiguas = ["mi-app-v1"]; // No borrar cachés por descarte global.
self.addEventListener("install", e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./style.css"])));
});
self.addEventListener("activate", e => {
    e.waitUntil(Promise.all(propiasAntiguas.map(n => caches.delete(n))));
});
```

## Solución Nivel 3
```javascript
// En sw.js:
self.addEventListener("message", (e) => {
    if (e.data?.tipo === "PING") e.source?.postMessage({ respuesta: "PONG" });
});

// En main.js:
navigator.serviceWorker.addEventListener("message", (e) => console.log(e.data));
navigator.serviceWorker.controller?.postMessage({ tipo: "PING" });
```

---

# Hoja de Trucos (Cheatsheet)

| Elemento / Evento | Contexto | Propósito |
| :--- | :--- | :--- |
| `navigator.serviceWorker.register(url)` | Página (`main.js`) | Registra el Service Worker (requiere HTTPS/localhost) |
| `install` + `event.waitUntil()` | `sw.js` | Precarga el *App Shell* en Cache API |
| `activate` + `caches.delete()` | `sw.js` | Retira solo versiones propias si procede; `clients.claim()` dentro de waitUntil |
| `fetch` + `event.respondWith()` | `sw.js` | Intercepta peticiones de red para servir caché u *offline* |
| `postMessage()` + `message` | Ambos | Comunicación bidireccional entre página y Service Worker |

## Laboratorio paso a paso y evaluación

1. Abre M57 con servidor local y pulsa **Consultar estado** antes de registrar. Debe indicar ausencia (o un registro propio previo). Anota si hay controlador.
2. Pulsa **Registrar**, consulta estado y espera a que indique controlador propio. Si una versión espera, cierra clientes de ese scope y vuelve; no fuerces skipWaiting.
3. Envía PING. El resultado debe contener PONG real y la versión exacta del almacén. Prueba la sonda: HIT real confirma encabezado y cuerpo esperados.
4. Inspecciona Application → Service Workers y Cache Storage en DevTools. Una visita sin pulsar Registrar no crea el registro. Desactiva temporalmente la red desde DevTools: la sonda y recursos precargados pueden responder; un recurso ausente obtiene 503 si la red rechaza. Vuelve a activar red. No confundir un HTTP 404/500 con rechazo.
5. Pulsa **Retirar práctica**, comprueba que registro y almacén propio se retiraron, recarga o cierra esta pestaña. La página anterior puede seguir controlada hasta navegar. No borres otros almacenes ni registros.
6. Selecciona **Modelo** y repite las acciones: sus estados son predicciones, no pruebas de infraestructura real. En Git Bash: `node "JAVASCRIPT/Avanzado/24. Service Workers/main.js"` desde raíz, observa PING antes/tras registro y retirada.

### Ayudas graduadas antes de consultar el solucionario

1. Concepto: registro, worker instalado y controlador son hechos distintos; un HIT necesita una clave existente.
2. Herramienta: `getRegistration()`, `controller`, `controllerchange`, `waitUntil()`, `caches.match(req,{cacheName})`.
3. Procedimiento: registra con scope relativo, observa controller, manda PING, verifica la sonda, retira solo el nombre exacto. Si falla addAll, revisa cada URL en red.
4. Solucionario razonado: usa los tres bloques anteriores. El nivel 1 no afirma control al resolver registro; el nivel 2 espera la precarga y elimina por lista propia; el nivel 3 instala el receptor antes de enviar. Contrasta resultados con DevTools, no solo con una cadena de consola.

### Proyecto semiguiado

Añade una segunda página local a la práctica guiada y un cambio de versión. Decide cómo responder a un recurso no precargado sin red; comprueba que una caché ajena con la misma URL no se usa. Pista: lista de URLs absolutas y cacheName, no limpieza global.

### Reto autónomo y rúbrica

Construye un lector offline de notas ficticias en carpeta aislada; entrega código y evidencia de: (1) registro acotado y control observado, (2) install con fallo reproducible y recuperación, (3) PING/PONG validado, (4) una respuesta de red y una de caché propia sin red, (5) respuesta explícita a MISS y distinción de 404/500, (6) retiro sin borrar otra caché ni otro registro. Explica cuándo usar cache-first y network-first y cómo evitar mezclar versiones. Cada criterio requiere demostración y justificación; abrir la guía no acredita dominio.

## Referencias oficiales

- [ServiceWorkerContainer.register](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register) y [ServiceWorkerContainer.controller](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/controller).
- [ExtendableEvent.waitUntil](https://developer.mozilla.org/en-US/docs/Web/API/ExtendableEvent/waitUntil), [Clients.claim](https://developer.mozilla.org/en-US/docs/Web/API/Clients/claim), [CacheStorage.match](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage/match).
- [FetchEvent.respondWith](https://developer.mozilla.org/en-US/docs/Web/API/FetchEvent/respondWith), [MessageChannel](https://developer.mozilla.org/en-US/docs/Web/API/MessageChannel) y [Service Workers — especificación](https://w3c.github.io/ServiceWorker/).

## Práctica de diagnóstico

**Prerrequisitos.** Cache y eventos. Predice los resultados antes de ejecutar este modelo; cambia una condición y explica por qué.

```javascript
// Modelo puro: no consulta ni registra workers.
function diagnosticar(registro, controlador, hit) {
    if (!registro) return "sin registro";
    if (!controlador) return "registrado sin control";
    return hit ? "control + HIT" : "control sin HIT";
}
console.log(diagnosticar(false, false, false));
console.log(diagnosticar(true, false, false));
console.log(diagnosticar(true, true, false));
console.log(diagnosticar(true, true, true));
```

**Resultado esperado.** sin registro; registrado sin control; control sin HIT; control + HIT. En el navegador, una página recién registrada sin claim puede continuar sin controlador hasta la próxima navegación.
