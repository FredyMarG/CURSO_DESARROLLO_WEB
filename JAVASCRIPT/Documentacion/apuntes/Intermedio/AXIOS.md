# GUÍA — Librería Axios

> **Nivel:** Intermedio · M39, complemento del cliente HTTP nativo.
> **Objetivo:** Comprender en profundidad el funcionamiento de la librería Axios, su instalación, su arquitectura basada en promesas, la manipulación de los métodos `get()` y `post()`, y las diversas formas profesionales de enviar datos al servidor.

---

# ¿Qué es Axios?

Axios es un **cliente HTTP basado en promesas** muy popular en el ecosistema de JavaScript. Ofrece una interfaz similar en navegador y Node.js, con adaptadores, restricciones y detalles de transporte diferentes, lo que la convierte en una herramienta "isomórfica" o universal.

A diferencia de la API Fetch nativa, Axios actúa como un envoltorio inteligente (wrapper) que simplifica drásticamente la sintaxis y automatiza las tareas más repetitivas del manejo de peticiones de red.

---

# Introducción e instalación

Para poder utilizar Axios en tu proyecto, primero debes incluir la librería dentro de tu entorno de desarrollo. Se conservan dos vías habituales. En JavaScript del navegador basta cargar una copia aprobada para la práctica opcional; npm/gestores y empaquetadores se estudian después.

### 1. Usando un Gestor de Paquetes (Recomendado para Node.js / React / Vue)
Si estás construyendo una aplicación moderna con un empaquetador de módulos, ejecútala en tu terminal:

```bash
# Con NPM
npm install axios

# Con Yarn
yarn add axios
```

Una vez instalado, lo importas en tu archivo de JavaScript:
```javascript
import axios from 'axios';
```

### 2. A través de una red de distribución de contenido (CDN para HTML puro)
Si estás trabajando en un proyecto frontend clásico sin empaquetadores, agrega esta etiqueta `<script>` en el `<head>` o al final del `<body>` de tu archivo HTML:

```html
<script src="https://cdn.jsdelivr.net/npm/axios@1/dist/axios.min.js"></script>
```

---

# Arquitectura basada en Promesas

Al igual que las APIs modernas de JavaScript, Axios es **completamente asíncrono y está basado en Promesas**. Esto significa que se integra de manera nativa y elegante con la sintaxis moderna de `async` y `await`.

### El objeto de respuesta unificado
A diferencia de Fetch, que te obliga a realizar un proceso en dos fases (esperar los encabezados y luego esperar la lectura del cuerpo del mensaje), Axios resuelve la promesa entregándote un **único objeto de respuesta enriquecido**:

```javascript
async function obtenerRespuesta() {
    try {
        const respuesta = await axios.get("./informacion.txt", { responseType: "json", timeout: 4000 });
        
        // Si el cuerpo es JSON válido y la transformación lo analiza, lo encuentras en la propiedad 'data'
        console.log(respuesta.data); 
        
        // También tienes acceso directo a otros metadatos útiles:
        console.log(respuesta.status);     // Código de estado HTTP (ej. 200)
        console.log(respuesta.statusText); // Puede estar vacío, por ejemplo HTTP/2
        console.log(respuesta.headers);    // Cabeceras enviadas por el servidor
        console.log(respuesta.config.method); // No vuelques cabeceras con credenciales
    } catch (error) {
        console.error("Error en la petición");
    }
}
```

---

# El Objeto global `axios`

Cuando cargas el script clásico mediante CDN suele exponerse un objeto global llamado `axios`. Un import ESM declara un enlace local, no un global. El cliente puede invocarse directamente como una función pasando un objeto de configuración general:

```javascript
// Método de configuración genérica
axios({
    method: 'get',
    url: 'https://api.ejemplo.com/usuarios/1',
    timeout: 4000 // Límite de espera según adaptador; combina signal para cancelación explícita
})
.then(response => console.log(response.data));
```

Sin embargo, para mejorar la legibilidad y la rapidez al escribir código, el objeto expone **métodos de acceso directo (shorthand methods)** para cada verbo HTTP, como `axios.get()`, `axios.post()`, `axios.delete()`, entre otros.

---

# Peticiones de lectura con `get()`

El método `axios.get()` está diseñado exclusivamente para solicitar y leer información del servidor de forma asíncrona.

### Sintaxis básica:
```javascript
async function listarProductos() {
    try {
        const url = "https://jsonplaceholder.typicode.com/posts";
        const respuesta = await axios.get(url);
        
        // Imprimimos la lista de posts devuelta de forma automática
        console.log(respuesta.data);
    } catch (error) {
        console.error("Ocurrió un error al consultar los productos:", error.message);
    }
}
```

---

# Peticiones de creación con `post()`

El método `axios.post()` se utiliza para enviar nuevos datos en el cuerpo del mensaje hacia el servidor con el fin de registrar o crear recursos.

### Sintaxis básica:
A diferencia de `get()`, el método `post()` acepta como **segundo parámetro el cuerpo de los datos (payload)** que deseas enviar. Axios detecta automáticamente que es un objeto de JavaScript y lo transforma a un string JSON tras bambalinas, configurando por ti la cabecera `Content-Type: application/json`.

```javascript
async function crearUsuario() {
    try {
        const url = "https://jsonplaceholder.typicode.com/users";
        
        // Datos del nuevo usuario como un objeto de JavaScript puro
        const nuevoUsuario = {
            name: "Juan Perez",
            email: "juan@correo.com"
        };

        // Realizamos el envío POST
        const respuesta = await axios.post(url, nuevoUsuario);
        
        console.log("Servidor responde con código:", respuesta.status); // 201 Created
        console.log("Recurso creado en el servidor:", respuesta.data);
    } catch (error) {
        console.error("Error al intentar registrar el usuario:", error.message);
    }
}
```

---

# Formas de enviar los datos

Dependiendo de los requerimientos de la API con la que estés interactuando, existen tres maneras principales de transmitir información utilizando Axios:

### 1. Parámetros en la URL (Query Parameters)
Utilizados habitualmente en métodos `GET` para filtrar, ordenar o paginar listas (por ejemplo: `?categoria=libros&limite=5`). En lugar de concatenar manualmente strings en la URL, Axios te permite pasarlos de manera limpia usando la propiedad `params`:

```javascript
async function buscarLibros() {
    // Generará la URL: https://api.ejemplo.com/buscar?categoria=libros&limite=5
    const respuesta = await axios.get("https://api.ejemplo.com/buscar", {
        params: {
            categoria: "libros",
            limite: 5
        }
    });
    console.log(respuesta.data);
}
```

### 2. Cuerpo de la petición (Request Body / Payload)
Utilizado de forma estándar en métodos de escritura como `POST`, `PUT` y `PATCH` para transmitir objetos de datos complejos.

```javascript
// Los datos se pasan directamente como el segundo argumento en métodos cortos
axios.post("/api/guardar", { token: "abc456", total: 150 });
```

### 3. Formularios nativos y binarios (`FormData`)
Si necesitas enviar archivos adjuntos (imágenes, PDFs, videos) o emular un formulario web tradicional, puedes pasar una instancia del objeto `FormData` directamente como el cuerpo de la petición.

```javascript
const formulario = new FormData();
formulario.append("foto_perfil", archivoInput.files[0]);
formulario.append("usuario_id", "99");

// Axios reconocerá el FormData y configurará las cabeceras multipart de forma transparente
const respuesta = await axios.post("/api/subir", formulario);
```

---

# Instancias con `axios.create()` e Interceptores

En aplicaciones reales no se usa el objeto global `axios` directamente en cada archivo; se crea una **instancia configurada** con dominio base, cabeceras por defecto y timeout, y se conectan **interceptores** para lógica transversal (autenticación, logs o renovación de tokens).

### 1. Crear una instancia reutilizable
```javascript
const api = axios.create({
    baseURL: "https://api.miapp.com/v1",
    timeout: 8000,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
    }
});
```

### 2. Interceptores de Request y Response
* **Interceptor de Request:** Se ejecuta *antes* de enviar cualquier petición. Útil para añadir cabeceras de diagnóstico de una API confiable; autenticación requiere diseño específico.
* **Interceptor de Response:** Se ejecuta *al recibir* la respuesta o el error. Ideal para manejar `401 Unauthorized` o formatear errores globales.

```javascript
// Ejemplo didáctico sin credenciales, solo para rutas relativas del propio origen
api.interceptors.request.use(
    (config) => {
        config.headers.Accept = "application/json"; // No guarda ni envía credenciales.
        return config;
    },
    (error) => Promise.reject(error)
);

// Manejo centralizado de respuestas y errores
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn("401: autenticación requerida o inválida; decide según el contrato.");
        }
        return Promise.reject(error);
    }
);
```

---

# Cancelación con `AbortController` (reemplazo de `CancelToken`)

> ⚠️ **Nota de actualización:** En versiones antiguas de Axios se usaba `axios.CancelToken`, pero **está obsoleto (deprecated)** desde Axios v0.22+. La alternativa admitida a partir de esa versión es usar la Web API nativa **`AbortController`**, exactamente igual que en `fetch()`.

```javascript
// Una señal abortada no se reutiliza; recibe una por cada búsqueda.
async function buscarProductos(termino, signal) {
    try {
        const res = await api.get("/productos", {
            params: { q: termino },
            signal // Conectamos la señal de la búsqueda vigente
        });
        return res.data;
    } catch (error) {
        if (axios.isCancel(error)) {
            console.info("Petición cancelada por el usuario.");
        } else {
            throw error;
        }
    }
}

// Ejemplo de llamada en contexto async: const controller = new AbortController();
// const pendiente = buscarProductos("libro", controller.signal);
// controller.abort(); await pendiente; // absorbe sólo cancelación intencional.
```

---

# Manejo profesional de errores en Axios

Cuando Axios entra al `catch(error)`, el objeto `error` puede clasificarse en tres escenarios distintos:

```javascript
try {
    const res = await api.get("/usuarios/999");
    console.log(res.data);
} catch (error) {
    if (axios.isCancel(error)) {
        console.log("Petición abortada intencionalmente.");
    } else if (axios.isAxiosError(error)) {
        if (error.response) {
            // 1. El servidor respondió con código fuera de 2xx (400, 401, 404, 500)
            console.error("Error HTTP:", error.response.status, error.response.data);
        } else if (error.request) {
            // 2. La petición se envió pero no hubo respuesta (sin red, CORS, timeout)
            console.error("Sin respuesta del servidor:", error.message);
        } else {
            // 3. Error al construir la configuración de la petición
            console.error("Error de configuración:", error.message);
        }
    } else {
        // Error de JavaScript ajeno a Axios
        console.error("Error inesperado:", error);
    }
}
```

---

# Ventajas competitivas frente a Fetch

| Característica | API Fetch Nativa | Librería Axios |
| :--- | :--- | :--- |
| **Transformación de datos** | Requiere conversión manual (`res.json()`). | **Automatizada.** Retorna el cuerpo en `.data`, transformado según configuración; comprueba formato. |
| **Manejo de errores HTTP** | Un estado 4xx/5xx por sí solo no rechaza Fetch; el parseo o transporte sí pueden fallar. | **Automático.** Por defecto rechaza fuera de 2xx; `validateStatus` lo cambia. |
| **Soporte para navegadores** | No soporta navegadores obsoletos sin polyfills. | Consulta compatibilidad de la versión y adaptador. |
| **Protección CSRF** | Requiere configuración e implementación manual. | Puede ayudar a enviar una cabecera XSRF con configuración y cookies adecuadas; no sustituye validación del servidor. |
| **Cancelación de peticiones** | Acepta `AbortController.signal`. | Acepta `signal` y timeout; distingue ambas causas. |

---

# Analogía del asistente de mensajería VIP 🤵

Imagina que necesitas enviar un paquete a otra oficina:

```
Con Fetch Nativo:
Llamas al mensajero tradicional. Tienes que envolver el paquete tú mismo, rotular la dirección con las reglas de correo exactas, y cuando el mensajero vuelve con la respuesta, tienes que desempaquetar la caja tú mismo para ver qué te trajeron.

Con Axios:
Tienes un asistente VIP privado. Solo le das el objeto en las manos ("Toma estas llaves") y le dices a dónde ir. El asistente se encarga de empacar los datos, poner las etiquetas correctas de aduana (Cabeceras) y cuando regresa, te entrega la información ya abierta y lista sobre tu escritorio.
```

---

# Diagrama de flujo de Axios

```
  Petición Axios Disparada (get / post)
                 │
                 ▼
     [ Serialización Automática ]  ──► Transforma objetos JavaScript a texto JSON
                 │
                 ▼
     [ Envío de datos a la Red ]
                 │
                 ▼
       ¿Código HTTP de Respuesta?
        ├── Es de la familia 2xx ──► Resuelve la promesa ──► Entra al .then() / await
        └── Es de la familia 4xx/5xx ─► Rechaza la promesa ─► Entra directo al catch()
```

---

# Buenas prácticas

✅ **Clasifica los errores en el `catch`:** Al capturar un error en Axios, evalúa si `error.response` está presente. Esto te permite separar un error real del servidor (como un código 404) de un error donde el servidor nunca contestó (cancelación, timeout, CORS u otra causa todavía no determinada).

✅ **Define una URL base reutilizable:** Si todas tus peticiones van al mismo servidor, evita reescribir todo el dominio. Puedes crear una instancia personalizada:
```javascript
const clienteAPI = axios.create({
    baseURL: 'https://api.miweb.com/v1',
    timeout: 5000
});
// Ahora usas: clienteAPI.get('/usuarios')
```

✅ **Usa la propiedad `params` para peticiones GET limpias:** Evita concatenar strings manualmente con variables (`url + "?id=" + id`), ya que esto abre la puerta a caracteres inválidos o problemas de codificación URL. Dejar que Axios limpie los parámetros con `params` es más seguro.

---

# Errores comunes

### ❌ Buscar la respuesta directamente en el objeto de retorno
Olvidar que Axios envuelve el JSON del servidor dentro de una propiedad intermedia llamada `data`:
```javascript
const respuesta = await axios.get('/api/usuario');
console.log(respuesta.nombre); // ❌ ERROR: Dará undefined.
console.log(respuesta.data.nombre); //  CORRECTO
```

### ❌ Intentar usar `.json()` en la respuesta de Axios
Debido a la costumbre de usar Fetch nativo, muchos desarrolladores intentan hacer esto, lo cual desatará un error en la consola dado que esa función no existe en el objeto de respuesta de Axios:
```javascript
const respuesta = await axios.get('/api/datos');
const datos = await respuesta.json(); // ❌ ERROR CRÍTICO: respuesta.json no es una función
```

---

# Ejercicios

## Nivel 1
Instala o carga Axios mediante CDN en un archivo HTML de prueba. Realiza una petición `GET` hacia una API pública (como `https://jsonplaceholder.typicode.com/todos/1`) e imprime el título de la tarea directamente en el cuerpo de tu página web utilizando `async/await`.

## Nivel 2
Crea un script que realice una petición de creación `POST` utilizando `axios.post()`. Debes enviar un objeto que simule un nuevo artículo de blog (título, cuerpo y ID de usuario). Asegúrate de capturar la respuesta y comprobar en la consola que el servidor te devuelva el código de estado `201 Created`.

## Nivel 3
Desarrolla una función de búsqueda avanzada que reciba dos argumentos de texto: `genero` y `anio`. La función debe despachar una petición `GET` utilizando Axios hacia la ruta `/peliculas`, inyectando de forma limpia ambos argumentos a través del objeto de configuración `params`. Envuelve la lógica en un bloque `try/catch` profesional capaz de desglosar el mensaje de error si la petición falla.

---

# Resumen

*   **Axios** es un cliente HTTP isomórfico y moderno basado íntegramente en el ecosistema de **Promesas** de JavaScript.
*   Automatiza la **serialización y deserialización** de datos, abstrayendo al desarrollador del uso de procesos manuales como `JSON.stringify()` o `.json()`.
*   El método **`get()`** acepta la propiedad `params` para formatear de manera segura parámetros de búsqueda en la URL.
*   El método **`post()`** inyecta objetos complejos directamente como segundo parámetro para ser transmitidos en el cuerpo del mensaje.
*   El criterio predeterminado de éxito HTTP es 2xx; puede cambiarse con `validateStatus`. Un 2xx no garantiza un cuerpo JSON válido ni éxito de negocio.

---

# Hoja de Trucos (Cheatsheet)

| API / Patrón | Propósito | Ejemplo |
| :--- | :--- | :--- |
| `axios.create(config)` | Crea una instancia aislada con `baseURL`, `timeout` y `headers`. | `const api = axios.create({ baseURL: "/api" })` |
| `api.get(url, { params })` | Envía `GET` con query params serializados automáticamente. | `await api.get("/users", { params: { page: 2 } })` |
| `api.post(url, data)` | Envía `POST` serializando `data` a JSON automáticamente. | `await api.post("/users", { name: "Ana" })` |
| `api.put` / `patch` / `delete` | Métodos abreviados para actualizar o eliminar recursos. | `await api.delete("/users/5")` |
| `interceptors.request.use` | Intercepta peticiones antes de salir (ej. inyectar JWT). | `api.interceptors.request.use(cfg => ...)` |
| `interceptors.response.use` | Intercepta respuestas/errores globales (ej. `401`). | `api.interceptors.response.use(res => res, err => ...)` |
| `signal: controller.signal` | Cancela peticiones con `AbortController` (estándar actual). | `api.get("/search", { signal: controller.signal })` |
| `axios.isAxiosError(err)` | Verifica de forma segura si el error proviene de Axios. | `if (axios.isAxiosError(err)) { ... }` |
| `axios.isCancel(err)` | Comprueba si el error se debe a una cancelación con `AbortController`. | `if (axios.isCancel(err)) return;` |
| `err.response` / `err.request` | Distingue error HTTP del servidor vs. fallo de red sin respuesta. | `err.response?.status` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — Librería Axios (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** M33–38: Promesas, async/await, JSON, HTTP, Fetch y XHR.

Compara un 404 y una desconexión con Axios por defecto.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El primero incluye error.response. La desconexión puede dejarlo ausente.


## Objetivos verificables y límites

1. Distinguir Fetch/XHR nativos de Axios, una dependencia opcional que no reemplaza HTTP ni sortea CORS.
2. Predecir el resultado de validateStatus, diferenciar error HTTP, timeout, cancelación, configuración y formato.
3. Interpretar status, data y headers sin presumir que el cuerpo es un objeto; decidir cuándo usar una instancia y retirar interceptores (eject(id)) al desactivar la función.
4. Conservar la interfaz estable al cambiar de cliente y procesar datos externos como texto, no HTML.

## Laboratorio reproducible — modelo local antes de instalar

Desde el módulo M39 abre el simulador con red externa bloqueada. Elige GET, 404 de texto y criterio 2xx; después el criterio menor que 500. Cambia 204, 500 y sin respuesta. Predice el estado y verifica el mensaje. Guarda el siguiente código como modelo.js y ejecútalo en la consola del navegador (no necesita Axios). Es un modelo de política, no un adaptador de Axios ni una petición real.

```javascript
// Modelo M39: respuesta de prueba y criterio de aceptación explícito.
async function resolverModelo(status, data, validateStatus = n => n >= 200 && n < 300) {
    if (status === null) throw new Error("Sin respuesta HTTP");
    const response = { status, data }; // Conserva cuerpo y código por separado.
    if (!validateStatus(status)) {
        throw Object.assign(new Error("HTTP " + status), { response });
    }
    return response;
}
async function probarModelo() {
    for (const [status, data, relaxed] of [[200, {id:1}, false], [204, "", false],
        [404, "No encontrado", false], [404, "No encontrado", true], [500, {}, true], [null, "", false]]) {
        try {
            const res = await resolverModelo(status, data, relaxed ? n => n < 500 : undefined);
            console.log("resuelta", res.status, typeof res.data);
        } catch (error) {
            console.log("rechazada", error.response?.status ?? "sin estado");
        }
    }
}
```

Ejecuta probarModelo(). Esperado, en orden: resuelta 200 object; resuelta 204 string; rechazada 404; resuelta 404 string (no es éxito HTTP); rechazada 500; rechazada sin estado.

## Práctica complementaria con biblioteca real

En la academia servida por HTTP local abre Axios Editor y pulsa Cargar Axios (requiere conexión CDN); la biblioteca se ejecuta en ese origen como cualquier script de terceros. Si practicas con una instalación propia, fija una versión revisada y conserva lockfile; para la página HTML clásica usa una copia local del build de esa versión. No insertes scripts de terceros en una aplicación con datos sensibles sin revisarlos. El servidor de demostración JSONPlaceholder no persiste creaciones ni garantiza disponibilidad.

En Axios-Fetch-Htdocs, por defecto el formulario usa un modelo local sin transmisión, con nombre y ocupación ficticios; la lectura de informacion.txt sí realiza un GET HTTP local. Selecciona POST externo sólo para datos ficticios y sólo si quieres comparar servicios reales. El modo Fetch no necesita Axios. No necesitas XAMPP: sirve la carpeta por HTTP local.

## Ayudas progresivas

- Conceptual: ¿una promesa resuelta indica siempre éxito HTTP? ¿qué significa error.response ausente?
- API: consulta validateStatus, responseType, signal, URLSearchParams y textContent.
- Procedimiento: separa construcción de solicitud, estado, tipo de cuerpo y vista; prueba una respuesta sin cuerpo, una no aceptada y otra sin respuesta.
- Solución: contrasta el modelo anterior y las soluciones separadas de los ejercicios. No marques como tráfico lo que sólo son datos locales.

## Soluciones razonadas de los ejercicios

**Nivel 1:** con la biblioteca ya cargada en la página Axios-Fetch-Htdocs servida por HTTP local, ejecuta el siguiente bloque en una función async (o consola que soporte await). Usa el archivo real de esa carpeta, no una URL inventada.

```javascript
async function leerLocal(cliente, salida) {
    const res = await cliente.get("./informacion.txt", {responseType:"json", timeout:4000});
    if (!res.data || typeof res.data.Nombre !== "string") throw new Error("Contrato inválido");
    salida.textContent = res.data.Nombre;
    return res.status;
}
// En una página de prueba, con salida de texto y Axios disponible:
// await leerLocal(axios, document.querySelector("#salida")); // 200 y Pedro
```

**Nivel 2 (opcional externo):** POST con objeto ficticio, verifica status 201 sin asumir persistencia; maneja un fallo de red sin inventar respuesta.

```javascript
async function crearDemo(cliente) {
    try {
        const res = await cliente.post("https://jsonplaceholder.typicode.com/posts",
            {title:"Prueba", body:"Dato ficticio", userId:1}, {timeout:4000});
        return {creado:res.status === 201, estado:res.status, data:res.data};
    } catch (error) {
        return {creado:false, estado:error.response?.status ?? null, mensaje:error.message};
    }
}
```

**Nivel 3:** aplica una búsqueda a una API que documente género y año; para probar sin servicio inyecta una función GET local con el mismo contrato. No exige una API inexistente.

```javascript
async function buscarPelicula(cliente, genero, anio, signal) {
    if (!genero.trim() || !/^\d{4}$/.test(anio)) throw new Error("Filtros inválidos");
    const res = await cliente.get("/peliculas", {params:{genero:genero.trim(), anio}, signal});
    if (!Array.isArray(res.data)) throw new Error("Contrato inválido");
    return res.data;
}
// Prueba local explícita, no implementación de Axios:
const clientePrueba = {get: async (ruta, config) => ({status:200, data:[{ruta, ...config.params}]})};
```

## Evaluación y diagnóstico

Explica la diferencia entre 404 resuelto bajo una política personalizada, 204 sin cuerpo, rechazo sin respuesta y error de contrato posterior. Ejecuta el nivel 1 o su equivalente Fetch y el modelo local, presenta la tabla de resultados esperados/observados, justifica la elección del cliente, comprueba teclado y foco y no registres credenciales. La práctica externa es complemento, no condición para estudiar Node nativo ni para dominar Fetch.

Referencias: [Axios errores](https://axios-http.com/docs/handling_errors), [configuración](https://axios-http.com/docs/req_config), [cancelación](https://axios-http.com/docs/cancellation), [interceptores](https://axios-http.com/docs/interceptors) y [Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API).
