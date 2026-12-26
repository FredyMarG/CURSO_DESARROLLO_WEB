# GUÍA — AJAX y XMLHttpRequest

**Nivel:** Intermedio. **Prerrequisitos:** M36 HTTP, M19 Eventos, M32 Callbacks y M35 JSON; comparar con M37 Fetch.

## Objetivos verificables

Distinguir readyState de status, eventos load/error/timeout/abort, ejecutar XHR local, devolver errores a un callback y construir FormData sin cabecera multipart manual.

> **Nivel:** Desde principiante hasta avanzado (Junior → Semi Senior)
> **Objetivo:** Comprender la evolución de la carga asíncrona de datos mediante AJAX, dominar el uso clásico del objeto `XMLHttpRequest`, interactuar de forma segura con servidores locales y manejar formularios complejos con `FormData`.

---

# ¿Qué es AJAX?

AJAX significa **Asynchronous JavaScript And XML** (JavaScript Asíncrono y XML). No es un lenguaje de programación ni una tecnología única; es un **conjunto de técnicas de desarrollo web** que permite a las páginas actualizar datos en segundo plano.

Gracias a AJAX, el navegador puede pedirle datos al servidor y actualizar una parte de la pantalla **sin necesidad de recargar toda la página web**.

---

# Introducción e instalación del servidor local

Para practicar y realizar peticiones AJAX reales con JavaScript, **no puedes simplemente abrir un archivo `.html` haciendo doble clic en tu computadora**.

Una petición AJAX desde file:// puede bloquearse por políticas de origen del navegador. Para resultados reproducibles sirve los archivos mediante HTTP local. Necesitas un entorno que simule un servidor real de internet (`http://localhost`).

### 🚀 Herramientas rápidas para montar tu servidor:

1. **Live Server (Extensión de VS Code):**
   * Abre Visual Studio Code.
   * Ve a la sección de extensiones, busca **Live Server** e instálala.
   * Haz clic derecho sobre tu archivo `index.html` y selecciona **"Open with Live Server"**.
   * Levantará un servidor automático en la dirección `http://127.0.0.1:5500`.

2. **Servidor con Node.js (Si usas la terminal):**
   ```bash
   # Instalar una herramienta global
   npm install -g http-server
   
   # Arrancar el servidor en la carpeta de tu proyecto
   http-server
   ```

---

# El Objeto clásico `XMLHttpRequest`

Antes de que existiera el método moderno `fetch()`, el corazón de todo AJAX en el navegador era el objeto nativo **`XMLHttpRequest`** (XHR). Este objeto provee una API JavaScript completa para transferir datos de forma asíncrona.

Para iniciar cualquier petición, lo primero que se debe hacer es instanciar su constructor:

```javascript
const xhr = new XMLHttpRequest();
```

---

# Enviar peticiones GET

El método `GET` se utiliza para solicitar datos específicos a un servidor. El viaje básico con un objeto `XMLHttpRequest` requiere tres pasos fundamentales:

```javascript
const xhr = new XMLHttpRequest();

// 1. Configurar la petición: Método HTTP y URL destino
xhr.open("GET", "https://api.ejemplo.com/usuarios", true); // El tercer parámetro indica asincronía

// 2. Definir qué hacer cuando la petición responda con éxito
xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
        console.log("¡Datos recibidos!");
    }
};

// 3. Disparar el envío físico del mensaje por la red
xhr.send();
```

---

# Trabajar el resultado de las peticiones (Forma Antigua)

En los inicios de AJAX, para capturar la respuesta del servidor se utilizaba el evento `onreadystatechange`. Este evento se dispara cada vez que cambia el estado de la comunicación de la propiedad interna **`readyState`**.

El objeto `XMLHttpRequest` pasa por 5 estados progresivos (del 0 al 4):

| Código | Estado | Significado técnico |
| :--- | :--- | :--- |
| **0** | `UNSENT` | El objeto ha sido creado, pero aún no se llama a `.open()`. |
| **1** | `OPENED` | Ya se llamó al método `.open()`, la petición está configurada. |
| **2** | `HEADERS_RECEIVED` | Se ha llamado a `.send()` y las cabeceras de respuesta ya llegaron. |
| **3** | `LOADING` | Descargando el cuerpo de la respuesta del servidor. |
| **4** | `DONE` | **Operación completada.** Los datos están listos para ser usados. |

Por eso el código histórico requería obligatoriamente evaluar si el estado era igual a 4 antes de leer la propiedad `xhr.responseText`:

```javascript
xhr.onreadystatechange = function() {
    if (xhr.readyState === 4) { // ¿Llegó al estado final?
        if (xhr.status === 200) { // ¿El código HTTP dice que todo salió bien?
            const datos = JSON.parse(xhr.responseText);
            console.log(datos);
        }
    }
};
```

---

# Objeto `ActiveXObject` (Historial de compatibilidad)

Si revisas bases de código heredadas de empresas o sistemas legados muy antiguos de principios de los años 2000, te toparás con un objeto especial.

```javascript
// La famosa frase en foros antiguos: "Messirve" para Internet Explorer
var xhr = new ActiveXObject("Microsoft.XMLHTTP");
```

### ¿Por qué existe esto?
*   El concepto original de realizar peticiones en segundo plano fue inventado por ingenieros de Microsoft para la aplicación web de Outlook y se implementó primero en el navegador **Internet Explorer 5** como un control ActiveX especial.
*   Navegadores competidores posteriores (como Mozilla y Safari) decidieron estandarizar esta idea creando un objeto nativo directo en la ventana llamado `XMLHttpRequest`.
*   Para escribir código que funcionara en absolutamente cualquier computadora de la época, los programadores debían crear una estructura condicional que detectara el navegador:

```javascript
var xhr;
if (window.XMLHttpRequest) {
    xhr = new XMLHttpRequest(); // Para navegadores modernos y estándar de la época
} else {
    xhr = new ActiveXObject("Microsoft.XMLHTTP"); // Para Internet Explorer 6 e inferiores
}
```

---

# La nueva forma de trabajar el resultado (`onload`)

Con las actualizaciones de los estándares de desarrollo web (XHR Nivel 2), la sintaxis se simplificó drásticamente introduciendo el evento moderno **`onload`**. 

El evento `onload` elimina la necesidad de evaluar manualmente los códigos de cambio de estado `0` a `4`. El evento **solo se dispara cuando la petición ya terminó por completo de forma exitosa (estado DONE)**.

```javascript
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.ejemplo.com/perfil");

// Forma moderna: Ya no evalúas readyState
xhr.onload = function() {
    if (xhr.status === 200) {
        const respuesta = JSON.parse(xhr.responseText);
        console.log(respuesta);
    } else {
        console.error("Error en el servidor con código: " + xhr.status);
    }
};

xhr.onerror = function() {
    console.error("Error crítico de conexión de red.");
};

xhr.send();
```

---

# Enviar peticiones POST

El método `POST` se utiliza para enviar información en el cuerpo del mensaje hacia el servidor para crear recursos (como registrar un nuevo usuario).

Cuando usas `XMLHttpRequest` puro para enviar un objeto o datos de texto estructurados en formato JSON, debes **configurar manualmente la cabecera del tipo de contenido antes de enviar el mensaje**.

```javascript
const xhr = new XMLHttpRequest();
xhr.open("POST", "https://api.ejemplo.com/usuarios");

// Obligatorio: Avisarle al servidor que le enviaremos un JSON en el Body
xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");

xhr.onload = function() {
    if (xhr.status === 201) { // 201 = Creado con éxito
        console.log("Usuario registrado:", JSON.parse(xhr.responseText));
    }
};

const nuevoUsuario = {
    username: "dev_junior",
    correo: "junior@correo.com"
};

// Se debe convertir el objeto a string antes de inyectarlo en el send()
xhr.send(JSON.stringify(nuevoUsuario));
```

---

# Envío de formularios con el objeto `FormData`

Construir strings JSON de forma manual para formularios que contienen muchos campos, contraseñas o cargas físicas de imágenes y archivos puede ser muy engorroso. Para solucionar esto nació el objeto nativo **`FormData`**.

`FormData` compila automáticamente un mapa de llaves y valores emulando el comportamiento nativo de un formulario HTML (`enctype="multipart/form-data"`).

```javascript
// Supongamos que tienes un elemento formulario en tu HTML: <form id="miFormulario">
const formularioHTML = document.getElementById("miFormulario");

// Instanciamos FormData pasándole el elemento del DOM
const datosFormulario = new FormData(formularioHTML);

// También puedes añadir propiedades personalizadas al vuelo
datosFormulario.append("fecha_registro", "2026-10-19");

const xhr = new XMLHttpRequest();
xhr.open("POST", "/procesar-registro");

xhr.onload = function() {
    console.log("Formulario enviado con éxito.");
};

// ⚠️ NOTA DE ORO: Al enviar un objeto FormData, NUNCA debes configurar 
// la cabecera 'Content-Type'. El navegador la calculará e inyectará automáticamente.
xhr.send(datosFormulario);
```

---

# Analogía del mensajero de correspondencia 📬

Imagina que estás trabajando en tu escritorio y necesitas un reporte de la oficina central:

```
1. Instancias al mensajero (const xhr = new XMLHttpRequest()).
2. Le dices a dónde ir y qué tipo de paquete traer (xhr.open("GET", "/reporte")).
3. Le dejas una nota en la puerta diciendo qué hacer cuando él vuelva (xhr.onload = function(){...}).
4. Le das la orden de salir a la calle (xhr.send()).
5. Tú sigues escribiendo en tu computadora sin detener tu trabajo (Asincronía).
6. El mensajero regresa a tu oficina, toca la puerta y te entrega los documentos impresos (xhr.responseText).
```

---

# Diagrama del ciclo de vida de una petición

```
 [ XMLHttpRequest instanciado ] (readyState = 0)
              │
              ▼
   [ .open() configurado ]     (readyState = 1)
              │
              ▼
    [ .send() ejecutado ]      ──► Viaja por internet al servidor
              │
              ▼
 [ Cabeceras recibidas en red ] (readyState = 2)
              │
              ▼
  [ Descargando texto/JSON ]    (readyState = 3)
              │
              ▼
    [ Descarga Finalizada ]    (readyState = 4) ──► Dispara el evento .onload()
```

---

# Comparativa: `XMLHttpRequest` vs `fetch()` y código legacy

Hoy en día, **`fetch()`** (junto con `async/await`) ha reemplazado casi por completo a `XMLHttpRequest` en proyectos nuevos. Sin embargo, entender `XHR` sigue siendo valioso en el mundo profesional:

| Característica | `XMLHttpRequest` (XHR) | `fetch()` (Estándar moderno) |
| :--- | :--- | :--- |
| **Paradigma** | Basado en eventos y callbacks (`onload`, `onerror`). | Basado en **Promesas** (`async/await`, `.then()`). |
| **Manejo de errores HTTP** | Se verifica `xhr.status` dentro de `onload`. | `fetch()` no rechaza en `404`/`500`; se debe validar `if (!res.ok)`. |
| **Progreso de subida** | **Nativo y sencillo** via `xhr.upload.onprogress`. | Complejo (requiere `ReadableStream` en el body). |
| **Cancelación** | Método directo `xhr.abort()`. | `AbortController` y `AbortSignal`. |
| **Timeout** | Propiedad `xhr.timeout = 5000`. | `AbortSignal.timeout(5000)`. |
| **Lectura de cuerpo** | `xhr.responseText` o `xhr.response` (con `responseType`). | Métodos asíncronos: `.json()`, `.text()`, `.blob()`. |

### ¿Cuándo sigue apareciendo `XMLHttpRequest` hoy?
1. **Bases de código legacy y librerías clásicas:** Aplicaciones empresariales antiguas (jQuery `$.ajax`, sistemas bancarios o ERPs mantenidos por años).
2. **Barras de progreso de subida de archivos:** Cuando necesitas mostrar un porcentaje exacto (`0%` → `100%`) al subir un video o archivo grande, `xhr.upload.onprogress` sigue siendo la solución nativa más directa y compatible en todos los navegadores.
3. **Internamente en Axios (en navegadores o adaptadores):** Librerías HTTP populares encapsulan XHR por debajo para ofrecer compatibilidad uniforme y eventos de progreso (`onUploadProgress`).

---

# Buenas prácticas

✅ **Usa siempre `try/catch` al parsear la respuesta:** El servidor podría responder con un código HTTP 200 pero devolver un texto corrupto o un mensaje de error que no sea un JSON válido. El método `JSON.parse(xhr.responseText)` lanzará un error que debes capturar.

✅ **Aprovecha `xhr.timeout`:** Configura siempre un tiempo límite máximo de espera para tus peticiones (por ejemplo, `xhr.timeout = 5000;`). Esto evitará que tu aplicación se quede colgada indefinidamente si la conexión del usuario es extremadamente lenta.

✅ **No configures la cabecera de Content-Type si usas FormData:** Dejar que el navegador administre el límite de separación (`boundary`) de los datos multiparte de forma automática evita que el servidor falle al intentar descomponer los campos y archivos.

---

# Errores comunes

### ❌ Leer las propiedades de respuesta fuera de los eventos
Intentar hacer esto arrojará un valor vacío (`""`) o nulo debido a que la petición se ejecuta en segundo plano y la siguiente línea de código de tu script principal se procesará antes de que el servidor responda:
```javascript
const xhr = new XMLHttpRequest();
xhr.open("GET", "/datos");
xhr.send();
console.log(xhr.responseText); // ❌ ERROR: Estará vacío porque el mensajero no ha vuelto.
```

### ❌ Ignorar el estado del código HTTP en `onload`
El evento `.onload` se ejecutará de todas formas si la petición fue a un servidor y este respondió, incluso si respondió con un error catastrófico `500 Internal Server Error`. Verifica los códigos que admite el contrato; para éxito general usa el rango 200–299 y no intentes parsear JSON cuando no hay cuerpo.

---

# Ejercicios

## Nivel 1
Crea una instancia de un objeto `XMLHttpRequest` que realice una petición `GET` hacia un archivo de texto local simulado en tu servidor de desarrollo (`/datos.txt`) e imprime su contenido en un elemento HTML de tu página web utilizando el evento `.onload`.

## Nivel 2
Construye una función reutilizable llamada `hacerPeticion(url, callback)` que encapsule la lógica base de un objeto `XMLHttpRequest` moderno, aislando los estados y devolviendo la información parseada a la función callback provista una vez termine la descarga de forma correcta.

## Nivel 3
Escribe un script de JavaScript que capture el envío de un formulario de registro HTML utilizando `e.preventDefault()`, extraiga todos sus inputs usando un objeto `FormData`, agregue un campo de demostración no secreto con `.append()` (un token real de seguridad debe proceder de un mecanismo autorizado, no inventarse en el cliente) y despacha toda la carga hacia una API simulada mediante un método `POST` usando `XMLHttpRequest`.

---

# Resumen

*   **AJAX** permite actualizar secciones de una página web pidiendo datos asíncronos en segundo plano sin interrumpir la experiencia del usuario.
*   **`XMLHttpRequest`** es el objeto nativo histórico que orquesta este flujo de comunicación mediante eventos de estado (`readyState`).
*   **`ActiveXObject`** fue la implementación propietaria de Microsoft para permitir AJAX dentro de los ecosistemas antiguos de Internet Explorer.
*   El evento moderno **`.onload`** simplifica la lectura de respuestas al activarse cuando la descarga se completa, incluso si el estado HTTP indica error. error, timeout y abort son caminos distintos.
*   **`FormData`** permite agrupar y serializar colecciones complejas de inputs de formularios y archivos binarios nativos de forma automática y transparente antes de ser despachados mediante una petición `POST`.

---

# Hoja de Trucos (Cheatsheet)

| Elemento / Método | Descripción rápida | Ejemplo |
| :--- | :--- | :--- |
| `new XMLHttpRequest()` | Crea una nueva instancia XHR. | `const xhr = new XMLHttpRequest();` |
| `xhr.open(metodo, url)` | Configura verbo HTTP y destino. | `xhr.open("GET", "/api/datos");` |
| `xhr.setRequestHeader()` | Define cabecera HTTP antes de `send()`. | `xhr.setRequestHeader("Content-Type", "application/json");` |
| `xhr.send(body)` | Envía la petición por la red. | `xhr.send(JSON.stringify(datos));` |
| `xhr.onload` | Se ejecuta al completar la descarga (`readyState === 4`). | `xhr.onload = () => { ... };` |
| `xhr.onerror` | Se ejecuta ante fallo de red / CORS. | `xhr.onerror = () => console.error("Sin red");` |
| `xhr.timeout` / `ontimeout` | Tiempo máximo en ms y su manejador. | `xhr.timeout = 5000;` |
| `xhr.upload.onprogress` | Mide el progreso de subida de archivos. | `xhr.upload.onprogress = (e) => { ... };` |
| `xhr.abort()` | Cancela una petición en curso. | `xhr.abort();` |
| `xhr.status` / `responseText` | Código HTTP y texto de respuesta; 0 antes de cabeceras o sin respuesta. | `if (xhr.status >= 200 && xhr.status < 300) console.log(xhr.responseText);` |
| `new FormData(form)` | Serializa campos y archivos de un `<form>`. | `const fd = new FormData(formEl);` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — AJAX y XMLHttpRequest (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** HTTP y eventos.

Simula un 500 que llega al evento load de XMLHttpRequest.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** load permite leer la respuesta. Inspecciona status para clasificar el fallo.


## Laboratorio reproducible y evidencias

En el simulador manual prueba estados 0–4 con 200, 204, 500 y 0. Abre Ajax Editor desde HTTP local o Pages; pulsa Leer archivo local con XHR, observa status y texto real, y consulta transiciones de la consola. En la pestaña FormData crea un registro ficticio, prueba correo inválido y escribe una cadena con signos de etiquetas en nombre; el texto nunca se interpreta como HTML. La tabla solo es memoria local; no se envían datos a terceros. Al terminar M40, Lab 08 compara ambas implementaciones con plazo/cancelación.

**Ayudas progresivas.** 1. open configura, send transmite. 2. load no significa éxito HTTP. 3. Devuelve resultado o error una sola vez por callback. 4. Usa FormData real y deja al navegador generar la frontera multipart; no uses Token ficticio como autenticación.

### Soluciones razonadas

```javascript
function hacerPeticion(url, callback, comoJson = true) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET",url,true);
    xhr.timeout = 3000;
    xhr.onload = () => {
        if (xhr.status < 200 || xhr.status >= 300) return callback(new Error("HTTP " + xhr.status));
        if (xhr.status === 204 || xhr.status === 205) return callback(null,null);
        let resultado;
        try { resultado = comoJson ? JSON.parse(xhr.responseText) : xhr.responseText; }
        catch (error) { return callback(error); }
        callback(null,resultado);
    };
    xhr.onerror = () => callback(new Error("Fallo de red"));
    xhr.ontimeout = () => callback(new Error("Tiempo agotado"));
    xhr.onabort = () => callback(new Error("Cancelada"));
    xhr.send();
    return xhr; // Permite al llamador cancelar si sigue activa.
}
function enviarFormulario(evento, url, callback) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    datos.append("origen","practica");
    const xhr = new XMLHttpRequest();
    xhr.open("POST",url,true);
    xhr.timeout = 3000;
    xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ?
        callback(null,xhr.responseText) : callback(new Error("HTTP " + xhr.status));
    xhr.onerror = () => callback(new Error("Fallo de red"));
    xhr.ontimeout = () => callback(new Error("Tiempo agotado"));
    xhr.onabort = () => callback(new Error("Cancelada"));
    xhr.send(datos); // No fijar Content-Type: el navegador añade boundary.
    return xhr;
}
```

**Resultado y explicación.** Nivel 1: crea datos.txt con Hola JS en el directorio servido, llama hacerPeticion('./datos.txt',(error, texto)=>console.log(error ? error.message : texto),false); resultado Hola JS. Nivel 2: crea datos.json con {"curso":"JS"}; llama la misma función con comoJson por defecto; luego renombra archivo (HTTP 404) o introduce sintaxis inválida (SyntaxError), y compara con cancelación. Nivel 3: formulario con name en sus inputs, llama enviarFormulario desde el evento submit y muestra el resultado vía textContent. Un servidor de archivos estáticos puede no aceptar POST (405); es un resultado HTTP válido. Para 201 usa un endpoint de práctica autorizado que reciba multipart; no se exige backend previo. Contrasta la formación de campos y respuesta ficticia en Ajax Editor. ActiveXObject se conserva como historia, no requisito en un navegador actual.

**Evaluación.** Demuestra XHR real local, justifica 0 y 4 con un 500 y un fallo de red, distingue JSON inválido, muestra el contrato del callback y evita HTML no confiable.

**Referencias:** [XMLHttpRequest](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest), [readyState](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/readyState), [status](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest/status), [FormData](https://developer.mozilla.org/en-US/docs/Web/API/FormData).
