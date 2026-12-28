# GUÍA COMPLETA — Cache API (`caches`) en JavaScript

> **Nivel:** Avanzado · M56 (antes de Service Workers, M57)  
> **Objetivo:** Dominar la API nativa de Caché (`Cache` y `CacheStorage`) en JavaScript para almacenar, recuperar y eliminar pares de objetos `Request` y `Response`, y decidir cuándo emplearlos en estrategias offline. CacheStorage por sí solo no intercepta red ni hace navegable la aplicación sin conexión.

**Prerrequisitos:** objetos, promesas/async-await, try/catch, Fetch API, Request/Response, URLs y DOM. **Objetivos verificables:** distinguir CacheStorage de Cache y caché HTTP; predecir HIT/MISS; comprobar copia, coincidencia, borrado y errores; justificar versiones y ámbito propio sin borrar datos ajenos. No hace falta Service Worker para usar Cache API desde una página.

---

# Definición

La **Cache API** (expuesta globalmente a través del objeto **`caches`** o `window.caches`) es un almacenamiento programático que puede sobrevivir a recargas, pero no garantiza retención diseñado específicamente para guardar y recuperar pares de solicitudes de red (**`Request`**) y sus correspondientes respuestas HTTP (**`Response`**).

A diferencia de `localStorage` o `sessionStorage` (que solo almacenan cadenas de texto simples de forma síncrona y con cuotas que dependen del entorno), la Cache API expone operaciones asíncronas mediante promesas y soporta cuerpos binarios (HTML, CSS, JS, imágenes, fuentes, JSON). La cuota y expulsión dependen del navegador, origen/partición y espacio disponible. No usa automáticamente Cache-Control ni actualiza/expira entradas según esas cabeceras; la aplicación decide su política. No sustituye la caché HTTP del navegador ni una base de datos de dominio.

> **Disponibilidad:** Está disponible tanto en el hilo principal (`window.caches`) como dentro de los **Service Workers** (`self.caches`), y requiere un **contexto seguro (HTTPS o localhost HTTP)**; API presente no significa acceso garantizado (política, cuota, origen opaco). El laboratorio usa modelo en memoria desde file:// o a elección del estudiante; no confunde el modelo con acceso real.

---

# Principales usos

El almacenamiento programático en caché permite controlar con precisión cómo responde una aplicación ante la red:

### 1. Aplicaciones Web Progresivas (*PWA*) y modo *Offline* 📴
* Guardar los archivos estáticos esenciales (*App Shell*: `index.html`, `styles.css`, `app.js`, logotipos) para que una estrategia de respuesta (por ejemplo, un Service Worker) pueda utilizar copias disponibles cuando no haya red. Guardar archivos por sí solo no garantiza la navegación offline.

### 2. Aceleración de rendimiento (*Cache-First*) ⚡
* Servir recursos pesados (fuentes tipográficas, iconos, hojas de estilo o catálogos que cambian poco) desde almacenamiento gestionado por el navegador, sin nueva descarga de esos recursos, evitando latencia de red y ahorrando datos móviles.

### 3. Almacenamiento de respuestas de APIs 🌐
* Guardar respuestas `GET` de servicios REST o GraphQL para mostrar una copia disponible (puede estar obsoleta) mientras se actualiza en segundo plano (*Stale-While-Revalidate*).

### 4. Precarga inteligente de contenido 📦
* Descargar en segundo plano recursos que el usuario probablemente necesitará a continuación (por ejemplo, los capítulos siguientes de un curso o activos de un nivel en un videojuego web).

---

# Apertura y gestión de almacenes (`caches.open()`)

Antes de guardar o borrar archivos, es necesario abrir un espacio de almacenamiento con nombre (similar a abrir una carpeta o tabla) utilizando **`caches.open(nombreCache)`**. Si el almacén no existe, el navegador lo crea automáticamente.

```javascript
// Abrir o crear un almacén de caché con versión
const iniciarCache = async () => {
    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    console.log("Caché abierta y lista:", cache);
};
```

---

# Almacenar información

Una vez abierta la instancia de `cache`, existen **tres métodos principales** para guardar recursos dentro de ella:

### 1. `cache.add(request)`
Recibe una URL (o un objeto `Request`), realiza automáticamente la petición `fetch()` a la red y guarda tanto la solicitud como la respuesta resultante en la caché. Si la descarga falla (por ejemplo, error 404 o sin red), la promesa es rechazada y no guarda nada.

```javascript
const guardarUnRecurso = async () => {
    const cache = await caches.open("mi-app-v1");
    // Ejecuta en la pestaña del módulo por HTTP local; el archivo existe junto al HTML.
    await cache.add("./index.html");
};
```

### 2. `cache.addAll(requests)`
Recibe un arreglo (*Array*) de URLs, realiza las solicitudes y las almacena en bloque. Es **atómico**: si una solicitud o una respuesta no exitosa impide completar la operación, el lote no se escribe. No equivale a dos llamadas independientes a put; el almacén creado con open puede seguir existiendo.

```javascript
const precargarAppShell = async () => {
    const cache = await caches.open("mi-app-v1");
    const recursos = ["./index.html", "./app.js", "./main.js"]; // Archivos reales de M56.

    await cache.addAll(recursos);
    console.log("Todos los recursos base fueron almacenados.");
};
```

### 3. `cache.put(request, response)`
Permite almacenar manualmente un par `Request` / `Response` sin realizar una petición automática. Es indispensable cuando ya tienes la respuesta en memoria (por ejemplo, tras interceptar un `fetch` o al construir una respuesta personalizada con `new Response()`).

```javascript
const guardarRespuestaManual = async () => {
    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    // Respuesta sintética: no depende de una API ni de conexión externa.
    const respuestaRed = new Response(JSON.stringify([{ id: 1, nombre: "Cuaderno" }]), {
        headers: { "Content-Type": "application/json" }
    });

    // IMPORTANTE: Clonar la respuesta antes de guardarla si también se va a leer
    await cache.put("./__cache_m56_guia__/productos", respuestaRed.clone());
    const datos = await respuestaRed.json();
    return datos;
};
```

---

# Consultar información almacenada (`match()`, `matchAll()`, `keys()`)

Para inspeccionar y recuperar recursos guardados en caché existen **tres métodos principales**:

### 1. `cache.match(request)` (o `caches.match(request)`)
Busca y devuelve **la primera coincidencia** (`Response`) que corresponda con la petición indicada, o `undefined` si no existe. `caches.match()` busca por orden de creación entre almacenes del ámbito; se puede restringir con `{cacheName: nombre}`. `cache.match()` busca solo en la instancia; no se presupone que las URLs de otras cachés pertenezcan a tu aplicación.

```javascript
const obtenerDeCache = async (url) => {
    const respuestaEnCache = await caches.match(url, { cacheName: "curso-desarrollo-web-m56-guia-v1" });

    if (respuestaEnCache) {
        console.log("Recurso recuperado desde caché:", url);
        return respuestaEnCache;
    }

    console.log("No encontrado en caché, solicitando a la red...");
    return fetch(url); // Solo para una URL real y permitida; puede rechazar o devolver error HTTP.
};
```

### 2. `cache.matchAll(request, options)`
A diferencia de `match()` (que solo retorna la primera respuesta), **`matchAll()`** devuelve una Promesa con un **arreglo (`Array`) de todas las respuestas (`Response[]`)** que coinciden con la petición (muy útil cuando existen varias versiones de una misma ruta con distintos parámetros de consulta `?v=1`, `?v=2` usando `{ ignoreSearch: true }`).

```javascript
const buscarTodasLasCoincidencias = async () => {
    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    // Si omites request, lista todas las respuestas; ignoreSearch solo cambia la comparación de la consulta URL, no la ruta.
    const respuestas = await cache.matchAll("/api/productos", { ignoreSearch: true });
    console.log("Coincidencias encontradas:", respuestas.length);
};
```

### 3. `cache.keys()` y `caches.keys()`
* **`cache.keys()`:** Devuelve una Promesa con un arreglo de todos los objetos **`Request`** (llaves) almacenados dentro de ese almacén específico.
* **`caches.keys()`:** Devuelve una Promesa con un arreglo de cadenas de texto (`string[]`) con los **nombres de todos los almacenes** de caché creados por el origen.

```javascript
const listarContenido = async () => {
    const nombresAlmacenes = await caches.keys();
    console.log("Almacenes existentes:", nombresAlmacenes);

    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    const peticiones = await cache.keys();
    console.log("URLs guardadas:", peticiones.map((req) => req.url));
};
```

---

# Eliminar información

Mantener la caché limpia es vital para no saturar el almacenamiento del usuario ni servir versiones obsoletas de la aplicación. Existen dos niveles de eliminación:

### 1. Eliminar un recurso específico: `cache.delete(request)`
Borra una entrada puntual dentro de un almacén específico. Devuelve `true` si el elemento existía y fue eliminado, o `false` si no se encontró.

```javascript
const eliminarArchivo = async () => {
    const cache = await caches.open("mi-app-v1");
    const eliminado = await cache.delete("./index.html"); // Prueba después de add().

    if (eliminado) {
        console.log("Archivo eliminado correctamente de la caché.");
    }
};
```

### 2. Eliminar un almacén completo: `caches.delete(nombreCache)`
Borra toda la caché asociada a un nombre (muy utilizado al actualizar la versión de una aplicación de `"mi-app-v1"` a `"mi-app-v2"`). Devuelve `true` si el almacén fue borrado con éxito.

```javascript
const limpiarVersionesAntiguas = async () => {
    // Solo nombres exactos de versiones que esta aplicación creó y ya no usa.
    const propiasAntiguas = ["curso-desarrollo-web-m56-guia-v1"];
    const resultados = await Promise.all(propiasAntiguas.map(nombre => caches.delete(nombre)));
    console.log(resultados); // true: eliminado; false: ausente.
};
```

---

# Analogías del mundo real

### 1. La Despensa de la Cocina (`Cache` vs `Red`) 🥫
* Ir al supermercado cada vez que quieres cocinar un ingrediente es hacer una petición **`fetch()`** a la red: toma tiempo, depende del tráfico y si el supermercado está cerrado (sin internet), te quedas sin comer.
* Comprar los ingredientes básicos con anticipación y guardarlos en tu despensa es usar **`cache.addAll()`**: cuando necesitas cocinar, abres la puerta (`caches.match()`) y los tienes al instante. Si un producto caduca, lo tiras a la basura (`cache.delete()`).

### 2. Cajas Etiquetadas de Mudanza (`caches.open`) 📦
* Cada versión de tu aplicación es una caja sellada con etiqueta (`"app-v1"`, `"app-v2"`). Cuando lanzas una actualización, empacas en la caja nueva y desechas por completo únicamente tu caja vieja con `caches.delete("app-v1")` sin tener que revisar objeto por objeto.

---

# Diagrama de flujo del ciclo de caché

```
   [ Solicitud de Recurso (Request) ]
                   │
                   ▼
      ( caches.match(request) )      ──► Busca en el almacenamiento local
                   │
         ┌─────────┴─────────┐
         ▼                   ▼
   [ ENCONTRADO ]      [ NO EXISTE ]
         │                   │
         ▼                   ▼
 ( Devuelve Response )  ( fetch(request) ) ──► Descarga desde la red
   al instante               │
                             ▼
                  ( cache.put(req, res.clone()) ) ──► Guarda copia para el futuro
                             │
                             ▼
                  ( Devuelve Response al usuario )
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Clona si también necesitas consumir el original al usar `put()`:** Los objetos `Response` tienen un flujo (*stream*) de cuerpo que solo puede leerse una vez. Si guardas la respuesta en caché y también la consumes en tu código, usa `response.clone()`.
* **Versiona los nombres de tus cachés:** Nombra tus almacenes con un sufijo de versión (ej. `"static-v1"`, `"images-v1"`) para facilitar la limpieza masiva con `caches.delete()` en futuras actualizaciones.
* **Solo almacena peticiones `GET`:** Las escrituras de Cache requieren solicitudes GET. put rechaza, entre otros casos, respuestas 206, Vary: * y cuerpos ya utilizados. A diferencia de add/addAll, put puede guardar ciertos estados HTTP no exitosos: comprueba res.ok si no quieres conservarlos.

### ❌ Errores Comunes
* **Intentar guardar peticiones `POST`, `PUT` o `DELETE`:** Llamar a `cache.put()` con una solicitud distinta de `GET` lanzará inmediatamente un error `TypeError` en el navegador.
* **Usar `addAll()` con rutas rotas:** Si una sola ruta dentro del arreglo de `addAll()` devuelve un error `404`, toda la operación fallará y no se guardará ninguno de los archivos listados.
* **No eliminar cachés antiguas:** Dejar versiones viejas acumuladas consume cuota de disco del dispositivo y puede provocar rechazo por cuota o expulsión según la política del navegador.

---

# Proyecto Integrador: Gestor de Recursos Offline

El gestor prepara respuestas para una estrategia offline futura; no registra Service Workers (M57) ni intercepta la navegación. **Modo reproducible:** abre M56 por HTTP local (por ejemplo, ejecuta `python -m http.server 8000` desde la raíz en Git Bash si tienes Python, y navega al módulo). No requiere paquetes ni conexión externa. Ejecuta los ejemplos de consola en la pestaña de M56, no en la consola de otro sitio. No uses nombres de almacenes de otras aplicaciones.

## Proyecto guiado: dos respuestas sintéticas y ciclo de vida

1. En el gestor M56 elige CacheStorage real. Antes de tocar controles no se crea nada. Pulsa eliminar almacén propio y Listar. Espera 0; la consulta de saludo es MISS y no recrea el almacén.
2. Guarda con put (2 respuestas), lista (2 URLs), consulta (HIT, texto Hola desde Cache M56). Estos datos no se solicitan a un servidor y no se sirven automáticamente al navegador.
3. Recarga: si el navegador conserva la caché, vuelve a listar y verás 2; los contadores se reinician. Borra solo saludo, espera 1; vuelve a consultar (MISS). Elimina el almacén propio, espera 0 y repite (ausente). No se toca ningún almacén ajeno.
4. Selecciona modelo en memoria: las operaciones se distinguen visualmente; no persisten tras recarga. Si el navegador bloquea CacheStorage real, informa el error antes de elegir modelo.

El ejemplo mínimo de terminal de navegador reproduce el ciclo real con un nombre diferente al gestor. Crea y limpia explícitamente sus propios datos:

```javascript
async function diagnosticoReal() {
    const nombre = "curso-desarrollo-web-m56-guia-demo";
    const url = new URL("./__cache_m56_guia__/saludo", location.href).href;
    try {
        const cache = await caches.open(nombre);
        // put no descarga ni modifica recursos en red.
        await cache.put(url, new Response("Hola", { headers: { "Content-Type": "text/plain" } }));
        const primera = await cache.match(url);
        console.log(await primera.text()); // Hola
        const segunda = await cache.match(url); // Una nueva copia con cuerpo disponible.
        console.log(await segunda.text()); // Hola
        console.log(await cache.delete(url)); // true
        console.log(await cache.match(url)); // undefined
    } finally {
        // Solo el nombre exclusivo de este diagnóstico.
        await caches.delete(nombre);
    }
}
diagnosticoReal().catch(error => console.error(error.name, error.message));
```

### Interfaz independiente del proyecto guiado (HTML + JavaScript)

La implementación del panel de M56 demuestra estos mismos métodos con estados, serialización y modo de memoria. Si reconstruyes el proyecto desde cero, copia este HTML en una carpeta temporal servida por HTTP local y añade su script:

```html
<div>
    <button id="btn-guardar">Guardar</button>
    <button id="btn-listar">Ver entradas</button>
    <button id="btn-borrar-uno">Eliminar saludo</button>
    <button id="btn-vaciar">Eliminar almacén propio</button>
    <p id="consola-cache" role="status">Esperando acción</p>
</div>
<script src="gestor-cache.js" defer></script>
```

```javascript
// gestor-cache.js: nombre y claves exclusivos de esta práctica.
const nombre = "curso-desarrollo-web-m56-proyecto-v1";
const ruta = nombre => new URL("./__cache_m56_proyecto__/" + nombre, location.href).href;
const salida = document.getElementById("consola-cache");
const botones = [...document.querySelectorAll("button")];
const tareas = [
    async () => {
        const c = await caches.open(nombre);
        await c.put(ruta("config"), new Response('{"tema":"oscuro"}'));
        await c.put(ruta("saludo"), new Response("Hola"));
        return "Dos respuestas guardadas";
    },
    async () => {
        if (!await caches.has(nombre)) return "Almacén ausente";
        const c = await caches.open(nombre);
        return (await c.keys()).map(req => req.url).join(", ") || "Sin entradas";
    },
    async () => {
        if (!await caches.has(nombre)) return "Almacén ausente";
        const c = await caches.open(nombre);
        return await c.delete(ruta("saludo")) ? "Eliminado" : "Ausente";
    },
    async () => await caches.delete(nombre) ? "Almacén eliminado" : "Almacén ausente"
];
botones.forEach((b, i) => b.onclick = async () => {
    botones.forEach(el => el.disabled = true);
    try {
        salida.textContent = await tareas[i]();
    } catch (error) {
        salida.textContent = "Error: " + error.message + ". Estado no confirmado.";
    } finally {
        botones.forEach(el => el.disabled = false);
        if (document.activeElement === document.body) b.focus();
    }
});
```

Guardar seguido de listar debe mostrar dos claves; eliminar saludo deja una. Eliminar almacén dos veces debe indicar primero eliminado y después ausente. Al fallar una de las dos escrituras, no se asegura que ninguna se guardó: lista el inventario real.

## Proyecto semiguiado: versiones y parámetros de URL

Conserva dos versiones propias (v1/v2), responde solo desde v2, guarda también una URL `./__cache_m56_guia__/saludo?v=2` y comprueba que la coincidencia exacta no confunde la consulta. `ignoreSearch:true` ignora los parámetros, no la ruta. No lo uses si los parámetros cambian la respuesta o el usuario.

- Pista conceptual: un nombre de Cache y una clave de Request son dos ámbitos distintos.
- Pista de API: `caches.match(url, { cacheName: actual })`; `cache.match(url, {ignoreSearch:true})`.
- Pista de procedimiento: confirma primero v2 con un caso HIT; lista candidatas exactas propias; elimina solo v1.
- Solución orientativa: usa la función de nivel 3 con lista de versiones propias y actual; valida que v2 permanece y que una tercera caché de prueba ajena no se elimina.

## Proyecto autónomo: política de actualización y datos inválidos

Diseña un catálogo ficticio de tres productos con URL por versión, fecha de carga y estado visible. Define cuándo devolver copia, intentar red o informar fallo sin conexión. Usa respuestas públicas/sintéticas y evita almacenar secretos, cabeceras de autenticación, información personal o respuesta privada. Distingue HTTP 404/500 de rechazo de red; cache.put no aplica políticas HTTP de expiración. No exijas Service Worker hasta M57.

**Rúbrica/evaluación:** predice HIT/MISS con y sin parámetros, demuestra copia y lectura repetida, justifica versión y caducidad, distingue error/ausencia, comprueba conservación de almacén ajeno, recupera controles y explica por qué la API sola no hace una PWA offline. Una medición local no acredita rendimiento universal.

---

# Resumen técnico

* **La Cache API (`caches`)** permite almacenar de forma asíncrona pares `Request` / `Response` en contextos seguros (`HTTPS` o `localhost`) para habilitar recuperación local cuando hay una copia y soporte *offline*.
* **Para almacenar información** se utiliza `caches.open()` seguido de `cache.add(url)`, `cache.addAll(urls)` (atómico) o `cache.put(req, res)` (manual).
* **Para consultar información** se emplea `caches.match(req)` o `cache.match(req)`, devolviendo la respuesta almacenada sin tocar la red.
* **Para eliminar información** se usa `cache.delete(req)` para borrar un archivo puntual o `caches.delete(nombre)` para purgar un almacén completo.


---

# Estrategias Profesionales de Caché

1. **Cache-First (Caché primero):** Busca en caché; si existe lo devuelve al instante, si no, consulta la red y guarda copia. Ideal para fuentes, CSS, iconos y *App Shell*.
2. **Network-First (Red primero):** Intenta descargar datos frescos de la red; si falla (sin internet), recurre a la última copia guardada en caché. Ideal para noticias o feeds dinámicos.
3. **Stale-While-Revalidate:** Devuelve inmediatamente la copia en caché para mostrar una copia disponible, sin garantía de tiempo cero, mientras descarga una actualización en segundo plano para la próxima visita.

---

# Ejercicios

## Nivel 1
Abre (o crea) un almacén llamado `"curso-desarrollo-web-m56-guia-v1"` mediante `caches.open()` e imprime la instancia resultante en consola.

## Nivel 2
Guarda una respuesta JSON simulada en la ruta `"./__cache_m56_guia__/usuario"` usando `cache.put()` y `new Response(JSON.stringify({ nombre: "Ana" }))`, luego recupérala con `cache.match("./__cache_m56_guia__/usuario")` de la instancia propia e imprime el JSON leído.

## Nivel 3
Implementa una función `limpiarCachesAntiguas(cacheActual, propiasAntiguas)` que obtenga nombres con `caches.keys()` y elimine solamente los incluidos en una lista explícita de versiones propias, nunca la actual ni las ajenas.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
const iniciar = async () => {
    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    console.log("Caché lista:", cache);
};
iniciar();
```

## Solución Nivel 2
```javascript
const probarPutYMatch = async () => {
    const cache = await caches.open("curso-desarrollo-web-m56-guia-v1");
    await cache.put(
        "./__cache_m56_guia__/usuario",
        new Response(JSON.stringify({ nombre: "Ana" }), {
            headers: { "Content-Type": "application/json" }
        })
    );
    const res = await cache.match("./__cache_m56_guia__/usuario");
    if (res) console.log("Recuperado:", await res.json());
};
```

## Solución Nivel 3
```javascript
const limpiarCachesAntiguas = async (cacheActual, propiasAntiguas) => {
    const nombres = await caches.keys();
    // Ejemplo: lista de nombres propios exactos, no todos los almacenes del origen.
    const candidatas = nombres.filter(nombre => propiasAntiguas.includes(nombre) && nombre !== cacheActual);
    return Promise.all(candidatas.map(nombre => caches.delete(nombre)));
};
limpiarCachesAntiguas("curso-desarrollo-web-m56-guia-v2",
    ["curso-desarrollo-web-m56-guia-v1"]);
```

---

# Hoja de Trucos (Cheatsheet)

| Método | Propósito | Retorno (Promesa) |
| :--- | :--- | :--- |
| `caches.open(nombre)` | Abre o crea un almacén de caché | `Cache` |
| `cache.add(url)` / `addAll(urls)` | Descarga por red y guarda (atómico en `addAll`) | `undefined` |
| `cache.put(req, res.clone())` | Guarda manualmente un par `Request`/`Response` | `undefined` |
| `caches.match(req)` | Busca en todos los almacenes | `Response \| undefined` |
| `cache.keys()` / `caches.keys()` | Lista peticiones guardadas o nombres de cachés | `Array` |
| `cache.delete(req)` / `caches.delete(name)` | Elimina un recurso o un almacén entero | `Boolean` |

## Ayudas de los ejercicios

- **Nivel 1:** `open` crea; `has` verifica sin crear. Comprueba `true` y luego elimina solo el nombre de práctica. Si no hay contexto seguro, usa el modelo y declara la diferencia.
- **Nivel 2:** la clave es una URL y el valor una Response; usa la instancia propia, verifica ausencia antes de leer JSON. Esperado: `{nombre: "Ana"}`. Repite match para obtener otro cuerpo. Evita nombres compartidos.
- **Nivel 3:** enumera, interseca con una lista propia, excluye actual y observa los booleanos. Nunca uses «borrar todos menos actual» sin comprobar propiedad. La solución está separada arriba.

## Referencias oficiales

- [Cache (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Cache), [CacheStorage](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage), [match y cacheName](https://developer.mozilla.org/en-US/docs/Web/API/CacheStorage/match), [put](https://developer.mozilla.org/en-US/docs/Web/API/Cache/put), [addAll](https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll), [Response.clone](https://developer.mozilla.org/en-US/docs/Web/API/Response/clone).

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — Cache API (`caches`) en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Fetch y promesas.

Consulta una ruta ausente mediante cache.match en una caché vacía.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Se resuelve con undefined. Define una alternativa de red o una vista sin conexión.

**Comprobación ejecutable sin red, Node moderno o consola del navegador:** esto prueba la clonación del cuerpo y reglas del modelo Map, no CacheStorage nativo.

```javascript
(async () => {
    const modelo = new Map();
    const url = "https://m56.invalid/saludo?v=1";
    const original = new Response("Hola");
    modelo.set(url, original.clone());
    console.log(await original.text());
    console.log(await modelo.get(url).clone().text());
    console.log(modelo.has("https://m56.invalid/saludo?v=2"));
    console.log(modelo.delete(url), modelo.delete(url));
})();
```
Esperado: Hola, Hola, false, true false. El laboratorio real verifica el comportamiento nativo y el modelo de terminal se puede ejecutar con `node "JAVASCRIPT/Avanzado/21. Cache/main.js"` desde la raíz. El nombre histórico `archivos.estaticos` se conserva como referencia, no se borra ni se migra automáticamente porque podría contener registros de otros ejemplos.
