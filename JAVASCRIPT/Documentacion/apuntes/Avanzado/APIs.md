# GUÍA — Las APIs en el Desarrollo Web (Consumo con Fetch)

> **Nivel:** Avanzado · M53 (con repaso progresivo: básico, intermedio y avanzado).
> **Prerrequisitos:** objetos y JSON, promesas y `async/await`, navegador y origen HTTP. No requiere Express, TypeScript ni bases de datos.
> **Objetivo:** Comprender la arquitectura de comunicación entre cliente y servidor mediante APIs REST, dominar la sintaxis moderna de `fetch()` con `async/await` y aprender cuándo y cómo manejar respuestas, cabeceras y errores de red de forma profesional.

---

# ¿Qué es una API?

Una **API** (*Application Programming Interface* o Interfaz de Programación de Aplicaciones) es un contrato que permite a un programa utilizar funciones o servicios de otro componente. DOM, Array y las APIs HTTP son ejemplos; no toda API implica red ni JSON. En el desarrollo web, se utiliza comúnmente para que el *Frontend* (navegador) solicite o envíe datos al *Backend* (servidor).

Una API web puede utilizar HTTP y el ciclo **petición-respuesta**. REST es un estilo arquitectónico (recursos identificables, interfaz uniforme, ausencia de estado de sesión en el servidor entre solicitudes y otras restricciones); no es un protocolo ni exige JSON. Esto significa que el cliente realiza una llamada a una dirección específica y el servidor **procesa y devuelve datos estructurados** (generalmente en formato JSON), permitiendo construir aplicaciones dinámicas y conectadas en tiempo real.

---

# Sintaxis básica y anatomía de una petición

La sintaxis moderna en JavaScript para interactuar con una API utiliza la función nativa `fetch()` combinada con un objeto de configuración:

```javascript
// Ejemplo de contrato ficticio: no lo envíes a Internet.
fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre: "Ana" })
});
```

### 🔍 Desglose de los elementos clave:
1. **Endpoint (URL):** La dirección única a la que apuntamos para acceder a un recurso específico (ej. `https://api.tienda.com/productos`).
2. **Método HTTP (`method`):** Define la intención de la acción. Los habituales son `GET` (obtener representación), `POST` (procesar datos; puede crear), `PUT` (reemplazar o crear), `PATCH` (modificar parcialmente) y `DELETE` (solicitar eliminación). GET y HEAD no admiten cuerpo en Fetch. El contrato del servidor define los estados concretos.
3. **Cabeceras (`headers`):** Metadatos adicionales enviados en la petición, como el tipo de contenido (`Content-Type: application/json`) o credenciales de autorización (`Authorization`).
4. **Cuerpo (`body`):** Los datos reales que enviamos al servidor (usado en `POST` o `PUT`), convertidos previamente a cadena de texto JSON.
5. **Respuesta (`Response`):** El paquete que devuelve el servidor, el cual incluye un código de estado HTTP (ej. `200 OK`, `404 Not Found`, `500 Server Error`) y los datos solicitados.

---

# Evaluación y conversión implícita (JSON)

Debido a que `fetch()` devuelve una **Promesa** que se resuelve con los encabezados de la respuesta antes de descargar todo el contenido, si el contrato promete JSON con cuerpo, usamos `.json()` para leer y analizarlo. El cuerpo es un flujo consumible una vez; el resultado puede ser un objeto, arreglo, valor primitivo o null. Para texto usa `.text()`; para 204 no leas JSON.

```javascript
const obtenerUsuario = async () => {
    // 1. Realizamos la petición al endpoint
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    
    // 2. Transformamos el flujo de datos JSON en un objeto de JavaScript
    const usuario = await respuesta.json();

    console.log(usuario.name); // Imprime: "Leanne Graham"
};

obtenerUsuario().catch(error => console.error(error.message));
```

---

> **Práctica opcional en red:** JSONPlaceholder es un servicio externo de demostración; la respuesta depende de disponibilidad, CORS y contrato. No se usa para evaluar el dominio. Los dominios `api.ejemplo.com`, `api.tienda.com`, `api.ficticia.com` y `api.clima.com` representan contratos ficticios, no servicios que debas contactar. Ejecuta los casos locales de esta guía y de la presentación sin Internet.

# Comparativa: `XMLHttpRequest` vs. `fetch()` Moderno

Para entender la evolución del lenguaje y la reducción de código repetitivo (*boilerplate*), observemos cómo se realiza una petición HTTP con el enfoque antiguo frente al estándar moderno:

### Estructura tradicional (`XMLHttpRequest`)
```javascript
const xhr = new XMLHttpRequest();
xhr.open("GET", "https://api.ejemplo.com/datos");

xhr.onload = function() {
    if (xhr.status === 200) {
        const datos = JSON.parse(xhr.responseText);
        console.log(datos);
    } else {
        console.error("Error en la petición");
    }
};

xhr.send();
```

### Estructura moderna (`fetch` con `async/await`)
```javascript
// Código limpio, secuencial y fácil de leer
const cargarDatos = async () => {
    const res = await fetch("https://api.ejemplo.com/datos");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const datos = await res.json();
    console.log(datos);
};
```

---

# Analogía del mundo real: El camarero en un restaurante 🍽️

Imagina que estás sentado en la mesa de un restaurante con el menú en la mano:

```
1. Tú eres el Cliente (Frontend) y la Cocina es el Servidor (Backend) donde están los ingredientes (Base de Datos).
2. No puedes entrar directamente a la cocina por seguridad; necesitas un intermediario: el Camarero (la API).
3. Le haces un pedido específico al camarero (Petición HTTP / Request).
4. El camarero lleva la orden a la cocina, espera a que esté lista y regresa a tu mesa con tu plato servido (Respuesta HTTP / JSON).

Si pides algo que no existe en el menú, el camarero vuelve y te dice: "Lo siento, no tenemos ese plato" (Error 404 Not Found).
```

---

# Diagrama de flujo de decisión

```
             [ Enviar Petición fetch(url) ]
                           │
                           ▼
             [ Recibir Objeto Response ]
                           │
              ┌────────────┴────────────┐
              ▼ ¿response.ok === true?  ▼ ¿response.ok === false?
         (Status 200-299)          (Fuera de 200-299)
              │                         │
              ▼                         ▼
    [ Validar contrato y cuerpo ]     [ Lanzar throw new Error() ]
              │                         │
              ▼                         ▼
    [ Usar Datos en App ]      [ Capturar en bloque catch ]
```

---

# Buenas prácticas

✅ **Valida siempre `response.ok`:** `fetch()` puede rechazar por red, CORS, abortos o parámetros inválidos. Si recibe HTTP `404` o `500`, la promesa normalmente se resuelve con una respuesta cuyo `ok` es falso. Una resolución de promesa no equivale a éxito HTTP ni a datos válidos.

✅ **Envuelve tus llamadas en bloques `try...catch`:** Las operaciones de red son propensas a fallos externos. Maneja siempre los errores para evitar que tu aplicación se rompa silenciosamente.

```javascript
const obtenerProductos = async () => {
    try {
        const res = await fetch("https://api.tienda.com/items");
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    } catch (error) {
        console.error("No se pudieron cargar los productos:", error.message);
    }
};
```

✅ **Oculta tus credenciales (API Keys):** Nunca escribas llaves secretas directamente en el código del navegador. Configura secretos en un servidor intermedio y excluye archivos de secretos del control de versiones. Las variables incluidas en un bundle del navegador son públicas independientemente de su nombre. Nunca registres claves o tokens en consola.

---

# Errores comunes

### ❌ Olvidar el `await` al convertir a `.json()`
El método `.json()` también es asíncrono y devuelve una Promesa. Si olvidas colocar `await` delante de él, obtendrás `Promise { <pending> }` en lugar de tus datos.

```javascript
// ❌ EVITAR ESTO: 'datos' será una promesa pendiente, no el objeto real
const res = await fetch("https://api.ejemplo.com/usuarios");
const datos = res.json(); 
console.log(datos); // Imprime: Promise { <pending> }
```

### ❌ Enviar objetos planos en el `body` sin serializar
HTTP transporta bytes; el receptor interpreta el formato según el contrato y las cabeceras. Enviar un objeto directamente en una petición `POST` sin usar `JSON.stringify()` ni declarar la cabecera `Content-Type` hará que el servidor rechace o malinterprete los datos.

```javascript
// ❌ INCORRECTO: El servidor recibirá "[object Object]"
await fetch("https://api.ejemplo.com/usuarios", {
    method: "POST",
    body: { nombre: "Carlos" } 
});
```

---

# Ejercicios

## Nivel 1
Escribe una función asíncrona llamada `obtenerClima` para una petición `GET` al contrato ficticio `"https://api.clima.com/hoy"`. Para resolverlo sin red, inyecta un cliente que devuelva una Response local. Convierte la respuesta a formato JSON y guarda el resultado en una constante llamada `datosClima`, imprimiéndola por consola.

## Nivel 2
Optimiza y corrige el siguiente bloque de código agregando manejo de errores con `try...catch` y verificando que `respuesta.ok` sea verdadero antes de procesar el JSON. Si no es `ok`, informa el estado (404: recurso no encontrado; otros: error HTTP). El endpoint de PokeAPI es una práctica de red opcional; usa respuestas inyectadas para la prueba:
```javascript
const buscarPokemon = async (nombre, cliente = fetch) => {
    const respuesta = await cliente(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nombre)}`);
    const data = await respuesta.json();
    console.log(data.name);
};
```

## Nivel 3
Crea una función flecha asíncrona llamada `crearPublicacion` que reciba dos parámetros: `titulo` y `contenido`. La función debe enviar una petición `POST` a `"https://jsonplaceholder.typicode.com/posts"`, configurando los `headers` con `"Content-Type": "application/json"` y enviando en el `body` un objeto serializado con ambas propiedades. Finalmente, debe retornar el objeto JSON devuelto por el servidor.

---

# Ayudas progresivas para los ejercicios

| Reto | 1. Concepto | 2. Herramienta | 3. Procedimiento |
| --- | --- | --- | --- |
| 1. Clima | Separa URL, Response y datos | Cliente inyectado, await y json | Comprueba ok, lee JSON, muestra temperatura |
| 2. Pokémon | Una respuesta HTTP puede tener error sin rechazo de fetch | response.ok, status y try/catch | Prueba 200 y 404 locales; analiza JSON solo en éxito |
| 3. Publicación | HTTP transporta bytes, no objetos JS | POST, Content-Type y JSON.stringify | Verifica 201 en el cliente simulado; prueba datos mal formados |

La cuarta ayuda es el solucionario de abajo. Intenta primero una solución propia y predice los resultados; son válidas otras implementaciones que respeten el contrato.

# Solucionario paso a paso

## Solución Nivel 1: Petición `GET` básica

### 🎯 Objetivo
Realizar una consulta simple utilizando `async/await` y desempaquetar el cuerpo de la respuesta mediante `.json()`.

```javascript
const obtenerClima = async (cliente = fetch) => {
    // 1. Esperamos a que el servidor responda a nuestra solicitud GET (método por defecto)
    const respuesta = await cliente("https://api.clima.com/hoy");
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
    
    // 2. Esperamos la conversión del flujo de datos JSON a un objeto de JavaScript
    const datosClima = await respuesta.json();
    
    // 3. Mostramos el resultado final en consola
    console.log(datosClima);
};

// Response real con un cuerpo controlado, sin contactar a ningún servicio.
obtenerClima(async () => new Response('{"temperatura":18}')).catch(console.error);
```

> **💡 Nota clave:** Recuerda que tanto `fetch()` como `.json()` son métodos asíncronos que devuelven Promesas, por lo que **ambos** requieren la palabra reservada `await`.

## Solución Nivel 2: Manejo de errores con `try...catch` y `response.ok`

### 🎯 Objetivo
Proteger la aplicación frente a caídas de red y errores de estado HTTP (como un `404 Not Found` cuando un Pokémon no existe).

```javascript
const buscarPokemon = async (nombre, cliente = fetch) => {
    try {
        const respuesta = await cliente(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(nombre)}`);
        
        // Validamos si el código de estado HTTP NO está en el rango 200-299
        if (!respuesta.ok) {
            throw new Error(respuesta.status === 404 ? "Recurso no encontrado" : `HTTP ${respuesta.status}`);
        }
        
        const data = await respuesta.json();
        console.log(data.name);
    } catch (error) {
        // Captura tanto fallos de red como el error personalizado que lanzamos arriba
        console.error("Hubo un problema con la petición:", error.message);
    }
};

// Pruebas:
buscarPokemon("pikachu", async () => new Response('{"name":"pikachu"}')); // pikachu
buscarPokemon("noexiste123", async () => new Response(null, { status: 404 })); // Recurso no encontrado
```

> **💡 Nota clave:** Al lanzar `throw new Error(...)`, la ejecución salta inmediatamente al bloque `catch`, evitando que el programa intente ejecutar `respuesta.json()` sobre una respuesta fallida.

## Solución Nivel 3: Petición `POST` con `headers` y `body`

### 🎯 Objetivo
Enviar información nueva hacia un servidor configurando los metadatos de la petición y serializando el objeto de JavaScript a texto plano JSON.

```javascript
const crearPublicacion = async (titulo, contenido, cliente = fetch) => {
    try {
        const respuesta = await cliente("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // Especificamos que vamos a crear un recurso
            headers: {
                // Indicamos al servidor que le estamos enviando texto en formato JSON
                "Content-Type": "application/json"
            },
            // Convertimos el objeto de JS a una cadena de texto JSON válida
            body: JSON.stringify({
                titulo: titulo,
                contenido: contenido
            })
        });

        if (!respuesta.ok) {
            throw new Error(`Error al crear la publicación: ${respuesta.status}`);
        }

        // Convertimos y retornamos la respuesta del servidor (que suele incluir el ID asignado)
        const publicacionCreada = await respuesta.json();
        return publicacionCreada;

    } catch (error) {
        console.error(error.message);
        return null;
    }
};

// Ejemplo de uso:
// Simulación explícita de POST; JSONPlaceholder real es opcional y no persiste altas.
crearPublicacion("Aprendiendo APIs", "El uso de fetch es muy poderoso.",
    async (_url, opciones) => new Response(JSON.stringify({ ...JSON.parse(opciones.body), id: 101 }), { status: 201 }))
    .then(resultado => console.log("Respuesta del servidor:", resultado));
```

> **💡 Nota clave:** En JavaScript moderno (ES6+), cuando el nombre de la propiedad de un objeto coincide exactamente con el nombre de la variable (`titulo: titulo`), puedes abreviarlo simplemente escribiendo `JSON.stringify({ titulo, contenido })`.

---

# Resumen

* **Una API** es el puente de comunicación que permite intercambiar información entre el cliente y el servidor mediante peticiones HTTP.
* **`fetch()` junto con `async/await`** es el estándar moderno en JavaScript para consumir APIs de manera asíncrona y legible.
* **La lectura del cuerpo es asíncrona y depende del contrato.** Comprueba el estado, la presencia de cuerpo, el formato y los campos antes de utilizar datos.


---

# Conceptos Complementarios: `AbortController` y Peticiones en Paralelo

### 1. Cancelar una petición `fetch()` o aplicar Timeout (`AbortController`)
```javascript
const controller = new AbortController();
const temporizador = setTimeout(() => controller.abort(), 5000); // Cancela si tarda más de 5 segundos

try {
    const res = await fetch("https://api.ejemplo.com/datos", { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    if (res.status !== 204) console.log(await res.json());
} catch (err) {
    if (err.name === "AbortError") console.warn("Petición cancelada por tiempo límite.");
    else console.error(err.message);
} finally {
    clearTimeout(temporizador);
}
```

### 2. Múltiples peticiones simultáneas (`Promise.all`)
```javascript
async function leerJSON(url) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.status === 204 ? null : r.json();
}
// Contratos de ejemplo; Promise.all rechaza si alguna promesa rechaza.
const [usuarios, productos] = await Promise.all([
    leerJSON("/api/usuarios"), leerJSON("/api/productos")
]);
```

---

# Hoja de Trucos (Cheatsheet)

| Elemento | Propósito |
| :--- | :--- |
| `fetch(url, options)` | Realiza peticiones HTTP asíncronas (retorna Promesa) |
| `response.ok` | `true` si el código HTTP está entre `200` y `299` |
| `response.json()` | Parsea el cuerpo de la respuesta JSON (asíncrono) |
| `JSON.stringify(obj)` | Convierte un objeto JS en texto JSON para `body` en `POST`/`PUT` |
| `AbortController` | Permite abortar peticiones `fetch()` en curso |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — Las APIs en el Desarrollo Web (Consumo con Fetch) (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico: contrato, transporte y cuerpo

**Objetivos verificables:** distinguir rechazo de transporte, error HTTP, éxito sin cuerpo, JSON ilegible y datos que no cumplen el contrato. Ejecuta el ejemplo en la consola del navegador o en Node moderno (sin paquetes). Predice primero las seis salidas.

### Pistas progresivas

1. Inspecciona primero `response.ok` y `response.status`; un 404 puede ser una respuesta perfectamente legible.
2. Si el contrato no incluye cuerpo, no llames a `json()`.
3. Un JSON válido puede incumplir el esquema: compara el tipo de `nombre` después de analizarlo.
4. Separa el rechazo de `fetch` del rechazo al leer el cuerpo; usa respuestas nativas locales y una señal ya abortada.

### Solución reproducible

```javascript
async function leerContrato(response) {
    // Primero distinguimos estados HTTP de errores de transporte.
    if (!response.ok) return { estado: response.status, resultado: "HTTP" };
    // Un 204 no tiene cuerpo y no se analiza con json().
    if (response.status === 204) return { estado: 204, resultado: "sin cuerpo" };
    try {
        const data = await response.json(); // Lee el cuerpo una sola vez.
        // El JSON puede ser válido pero incumplir la estructura esperada.
        if (typeof data?.nombre !== "string") return { estado: response.status, resultado: "datos inválidos" };
        return { estado: response.status, resultado: data.nombre };
    } catch {
        return { estado: response.status, resultado: "JSON inválido" };
    }
}

(async () => {
    // Respuestas nativas reproducibles sin depender de un servidor externo.
    const casos = [
        new Response('{"nombre":"Ana"}', { status: 200 }),
        new Response('{"error":"no existe"}', { status: 404 }),
        new Response(null, { status: 204 }),
        new Response('no es JSON', { status: 200 }),
        new Response('{"nombre":42}', { status: 200 })
    ];
    for (const r of casos) console.log(await leerContrato(r));
    const c = new AbortController();
    c.abort();
    // Prueba cancelación de Fetch nativo sin depender de la red.
    try { await fetch("data:application/json,%7B%7D", { signal: c.signal }); }
    catch (error) { console.log(error.name); }
})();
```

**Resultado esperado, en orden:** 200 Ana; 404 HTTP; 204 sin cuerpo; 200 JSON inválido; 200 datos inválidos; AbortError.

### HTTP real en el mismo origen

Desde la raíz del repositorio ejecuta `python -m http.server 8000` (en Windows también `py -m http.server 8000`). Abre `http://localhost:8000/`, abre la consola y ejecuta:

```javascript
(async () => {
    // El archivo JSON del ejercicio anterior ya existe en este repositorio.
    const r = await fetch("/JAVASCRIPT/Ejercicios/Avanzado/Intersection%20Objects%20Lazyload/informacion.txt");
    if (!r.ok) throw new Error("HTTP " + r.status);
    const datos = await r.json();
    console.log(Array.isArray(datos.content), datos.content.length);
})().catch(console.error);
```

Comprueba HTTP 200 y `true 45` en consola. Cambia el nombre del archivo deliberadamente y verifica el 404. Detén el servidor con Ctrl+C. Al abrir con file://, no presupongas que fetch puede leer otros archivos locales.

**CORS:** el origen incluye protocolo, host y puerto. Una petición a otro origen queda sujeta a las reglas del navegador y a las cabeceras del servidor; algunas requieren una solicitud previa OPTIONS. `mode: "no-cors"` no autoriza leer JSON: normalmente entrega una respuesta opaca. No desactives la seguridad del navegador. Un proxy propio exige autorización, límites y gestión de secretos del lado servidor.

### Transferencia a Node.js

En Node se aprende primero HTTP nativo y el contrato de petición/respuesta. Express simplifica rutas y middleware; no es HTTP ni el runtime. El contrato JSON y sus pruebas no requieren Express, TypeScript, ORM ni base de datos.

### Referencias específicas

- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [WHATWG: Fetch Standard](https://fetch.spec.whatwg.org/)
- [RFC 9110: HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
- [MDN: CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
