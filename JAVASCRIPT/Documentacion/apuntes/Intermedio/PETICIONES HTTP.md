# GUÍA — Peticiones HTTP

**Nivel:** Intermedio. **Prerrequisitos:** M25 Location, M35 JSON; Fetch se practica en M37.

## Objetivos verificables

Interpretar solicitud y respuesta, métodos seguros/idempotentes, estados HTTP, cabeceras y respuestas sin cuerpo; diferenciar HTTP, red y permisos del navegador.

> **Nivel:** Desde principiante hasta avanzado (Junior → Semi Senior)
> **Objetivo:** Comprender completamente cómo funcionan las peticiones HTTP, el modelo Cliente-Servidor, la naturaleza sin estado del protocolo, sus métodos y los códigos de respuesta del mundo real.

---

# ¿Qué es una petición HTTP?

HTTP (**Hypertext Transfer Protocol**) es el idioma que utilizan las computadoras en internet para comunicarse y transmitirse datos entre sí (textos, imágenes, videos o archivos JSON).

Cada vez que entras a una página web o usas una app en tu teléfono, se están realizando cientos de peticiones HTTP en segundo plano.

---

# El Modelo Cliente - Servidor

La comunicación en la web es un viaje de ida y vuelta que siempre involucra a dos actores principales:

### 1. El Cliente (El que pide)
Es el dispositivo o programa que inicia la comunicación porque necesita información. 
*   **Ejemplos:** Tu navegador web (Chrome, Safari), una aplicación móvil, o un script de Node.js usando `fetch`.

### 2. El Servidor (El que responde)
Es una computadora remota conectada a internet las 24 horas que recibe la solicitud del cliente, procesa la lógica necesaria (como buscar en una base de datos) y devuelve un resultado.

```
[ Cliente ]  --- ( Petición / Request ) --->  [ Servidor ]
[ Cliente ]  <--- ( Respuesta / Response ) ---  [ Servidor ]
```

En el intercambio petición/respuesta HTTP ordinario el cliente inicia la solicitud y el servidor responde. Otros mecanismos de comunicación persistente pertenecen a protocolos o APIs posteriores.

---

# Protocolo sin estado (Stateless)

Una de las características más importantes de HTTP es que es un protocolo **sin estado**.

> **Definición:** El servidor procesa cada petición de manera completamente aislada. No guarda memoria, registro, ni información de las peticiones pasadas.

Para el servidor, cada petición que llega es como si viniera de un completo desconocido, incluso si esa misma computadora le envió otra petición hace un milisegundo.

```
Petición 1: "Hola, soy Juan y quiero ver mi perfil" 
Servidor: "Aquí tienes tu perfil."

Petición 2: "Ahora quiero ver mis fotos"
Servidor: "¿Quién eres? No sé de quién me hablas, vuelve a identificarte."
```

### ¿Por qué se diseñó así?
*   **Escalabilidad:** Al no tener que recordar a millones de usuarios activos, los servidores consumen menos memoria y son muchísimo más rápidos.
*   **Simplicidad:** Si un servidor se cae y la petición se redirige a otro, el nuevo servidor puede procesarla sin necesidad de conocer el historial del usuario.

---

# ¿Cómo se soluciona la falta de estado?

Como los usuarios necesitan iniciar sesión y mantener carritos de compras, los desarrolladores añadieron mecanismos para "simular" el estado. En lugar de que el servidor recuerde, **el cliente debe identificarse en cada una de las peticiones**.

Se utilizan principalmente dos herramientas:

*   **Cookies:** Pequeños fragmentos de texto que el servidor le pide a tu navegador que guarde. El navegador los envía automáticamente de vuelta en cada petición posterior.
*   **Tokens (JWT — JSON Web Tokens):** Una cadena de texto cifrada que la aplicación del cliente almacena en su memoria y adjunta manualmente en las cabeceras de sus peticiones HTTP para demostrar quién es.

---

# Estructura de una Petición y Respuesta

Para que ambos extremos se entiendan, los mensajes HTTP tienen una estructura fija dividida en tres partes obligatorias:

```
┌────────────────────────────────────────┐
│  Línea de Inicio (Método/Ruta/Código)   │
├────────────────────────────────────────┤
│  Headers (Metadatos: Tipo, Auth, etc)  │
├────────────────────────────────────────┤
│  Body (Datos reales en JSON o texto)   │
└────────────────────────────────────────┘
```

1.  **Línea de Inicio:** En la petición indica qué acción hacer y dónde (ej. `GET /usuarios`). En la respuesta indica si salió bien o mal (ej. `200 OK`).
2.  **Cabeceras (Headers):** Metadatos complementarios que describen el mensaje. Indican cosas como el idioma, el tipo de datos (ej. `Content-Type: application/json`) o credenciales de autenticación.
3.  **Cuerpo (Body):** Los datos reales del mensaje. En un `POST`, es la información que el cliente envía al servidor para guardarla. En una respuesta, suele ser el JSON con los datos solicitados. *(Nota: Métodos como `GET` normalmente no llevan Body)*.

---

# Métodos HTTP (Verbos)

Los métodos HTTP le indican al servidor **qué tipo de acción** queremos realizar sobre un recurso. Los más utilizados en el desarrollo profesional son:

| Método | Propósito Semántico | ¿Lleva Body en la Petición? |
| :--- | :--- | :--- |
| **`GET`** | **Leer** o recuperar información existente. | No |
| **`POST`** | **Crear** un recurso totalmente nuevo. | Sí |
| **`PUT`** | **Reemplazar** un recurso existente por completo. | Sí |
| **`PATCH`** | **Modificar parcialmente** un recurso existente. | Sí |
| **`DELETE`** | **Eliminar** un recurso del servidor. | Opcional (Raro) |

### Ejemplo visual de rutas en una API:
*   `GET /productos` ➡️ Trae la lista de todos los productos.
*   `POST /productos` ➡️ Agrega un nuevo producto (los datos van en el Body).
*   `PATCH /productos/45` ➡️ Cambia únicamente el precio del producto con ID 45.
*   `DELETE /productos/45` ➡️ Borra el producto 45 del inventory.

---

# Códigos de Estado (Status Codes)

El servidor utiliza un número de 3 dígitos para informarle rápidamente al cliente cuál fue el resultado de su petición. Se dividen en 5 familias numéricas:

### 🟢 2xx — Respuestas Exitosas (Todo salió bien)
*   **`200 OK`:** La petición fue exitosa y se devuelven los datos (común en `GET` y `PUT`).
*   **`201 Created`:** El recurso se creó con éxito (común en respuestas de `POST`).
*   **`204 No Content`:** Operación exitosa sin cuerpo de respuesta (muy común en `DELETE`).

### 🟡 3xx — Redirecciones y Caché
*   **`301 Moved Permanently`:** El servidor indica una nueva dirección permanente; el cliente puede seguirla o almacenarla según sus reglas.
*   **`304 Not Modified`:** El recurso no cambió desde la última petición; el navegador usa su caché local.

### 🔴 4xx — Error relacionado con la solicitud o sus condiciones
*   **`400 Bad Request`:** Los datos enviados están mal formateados o incompletos.
*   **`401 Unauthorized`:** No has iniciado sesión o tu token es inválido/expirado.
*   **`403 Forbidden`:** El servidor sabe quién eres, pero **no tienes permisos** para entrar ahí.
*   **`404 Not Found`:** El recurso o la ruta solicitada no existe.
*   **`409 Conflict`:** Conflicto con el estado actual (ej. registrar un correo que ya existe).
*   **`422 Unprocessable Entity`:** Sintaxis JSON válida, pero errores de validación de negocio.
*   **`429 Too Many Requests`:** Superaste el límite de peticiones permitidas (Rate Limiting).

### 💥 5xx — El servidor no pudo completar la solicitud
*   **`500 Internal Server Error`:** El código del servidor falló catastróficamente (un bug, base de datos caída, etc.).
*   **`502 Bad Gateway` / `503 Service Unavailable` / `504 Gateway Timeout`:** Fallos de proxy, sobrecarga temporal o tiempo de espera agotado entre servidores.

---

# CORS (Cross-Origin Resource Sharing) y Preflight `OPTIONS`

Por seguridad (**Same-Origin Policy**), el navegador restringe el acceso de scripts a respuestas de otro origen (diferente protocolo, dominio o puerto, ej. de `http://localhost:5173` a `https://api.miweb.com`), a menos que el servidor responda con cabeceras **CORS** explícitas:

*   **`Access-Control-Allow-Origin`:** Indica qué dominios pueden leer la respuesta (`*` o `https://miweb.com`).
*   **`Access-Control-Allow-Methods`:** Verbos permitidos (`GET, POST, PUT, DELETE`).
*   **`Access-Control-Allow-Headers`:** Cabeceras personalizadas permitidas (ej. `Authorization, Content-Type`).
*   **Petición Preflight (`OPTIONS`):** En una solicitud CORS no simple, por ejemplo POST con application/json o Authorization, el navegador normalmente realiza una petición previa OPTIONS (puede reutilizar una autorización de preflight almacenada) para preguntar al servidor si tiene permiso. **CORS se configura en el servidor, nunca se "desactiva" en JavaScript del cliente.**

---

# Analogía con un restaurante de comida rápida 🍔

Volvamos a la analogía para conectar todos los conceptos:

```
Tú (Cliente) llegas al mostrador (Servidor).

1. Haces una petición POST (Pides una hamburguesa nueva).
2. Pagas y te identificas (Envías tu token/ticket de compra).
3. Te dan un número y te sientas. 
4. El cajero te olvida inmediatamente debido al flujo sin estado (Stateless).
5. Vuelves al mostrador mostrando tu ticket (Cookie/Token) para pedir salsa.
6. El cajero mira tu ticket, verifica que pagaste y te da la salsa (Respuesta 200 OK).
```

---

# Diagrama de flujo mental

Para saber qué método y código usar en tu código backend o frontend:

```
¿Quieres obtener información o enviar datos?
 ├── Obtener ──► Usa GET ──► ¿Existe el recurso?
 │                            ├── SÍ ──► Respuesta 200 OK
 │                            └── NO ──► Respuesta 404 Not Found
 │
 └── Enviar ───► ¿Vas a crear o modificar?
                  ├── Crear ───► Usa POST  ──► Respuesta 201 Created
                  └── Modificar ──► ¿Total o Parcial?
                                     ├── Total ───► Usa PUT ──► Respuesta 200 OK
                                     └── Parcial ─► Usa PATCH ─► Respuesta 200 OK
```

---

# Buenas prácticas

✅ **Respeta la semántica de los métodos:** No uses `GET` para eliminar un usuario de la base de datos ni `POST` solo para listar información.

✅ **Envía siempre el Content-Type correcto:** Si estás enviando datos en formato JSON, asegúrate de que tu petición incluya la cabecera `Content-Type: application/json`.

✅ **Controla los errores 4xx y 5xx en el cliente:** Nunca asumas que una petición HTTP siempre devolverá un código `200`. Envuelve tus peticiones en bloques condicionales o `try/catch` para capturar respuestas fallidas.

✅ **Aprovecha el flujo stateless:** No diseñes aplicaciones guardando sesiones críticas pesadas directamente en la memoria volátil del servidor; utiliza bases de datos de sesión como Redis o tokens autocontenidos (JWT).

---

# Errores comunes

### ❌ Pensar que un fetch fallido siempre va al catch
En JavaScript, `fetch()` solo arroja un error real (entra al `catch`) si hay un fallo de red o el servidor no responde. Si el servidor te responde con un error `404 Not Found` o `500 Error`, la promesa se resolverá como exitosa. Debes evaluar la propiedad `response.ok`.

### ❌ Tratar PUT y PATCH como si fueran idénticos
Si usas `PUT` enviando solo el campo `{ edad: 30 }` a un usuario que tiene nombre, correo y edad, podrías borrar accidentalmente el nombre y el correo. Usa `PATCH` si solo vas a alterar propiedades específicas.

### ❌ Enviar datos sensibles en la URL de un GET
Las URLs quedan grabadas en el historial del navegador, en los logs del servidor y en los proxies de red. Nunca pases contraseñas o tokens directamente dentro de los parámetros de búsqueda de un método `GET`; usa mecanismos apropiados de autenticación y HTTPS. El cuerpo de un POST tampoco garantiza secreto si se registra o se transmite sin TLS.

---

# Ejercicios

## Nivel 1
Dibuja un diagrama de bloques del flujo Cliente-Servidor detallando qué elementos viajan en el Request y cuáles en el Response al momento de cargar el feed de una red social.

## Nivel 2
Analiza la pestaña **Network** (Red) de las herramientas de desarrollador de tu navegador web favorito. Identifica al menos una petición estática (`GET` de una imagen o script) y una petición dinámica (`Fetch/XHR`). Anota sus cabeceras principales y sus códigos de estado.

## Nivel 3
Diseña conceptualmente las rutas para una API REST de una biblioteca de libros. Define qué métodos HTTP utilizarías y qué códigos de estado debería devolver el servidor si:
1. El libro solicitado no existe.
2. El libro se registró con éxito.
3. El usuario intentó borrar un libro sin haber iniciado sesión.

---

# Resumen

*   El **Modelo Cliente-Servidor** dicta que el cliente siempre inicia una petición y el servidor devuelve una respuesta.
*   HTTP es **Stateless (sin estado)** por diseño para ser eficiente y escalable; cada petición se procesa de forma independiente.
*   Para simular memoria y mantener sesiones abiertas, el cliente recurre a **Cookies y Tokens** en cada Request.
*   Los **Métodos HTTP** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) aportan un estándar de comportamiento semántico a las acciones web.
*   Los **Códigos de Estado** le informan al navegador el destino de la operación de forma estandarizada mediante números de 3 dígitos divididos en familias del `100` al `500`.

---

# Hoja de Trucos (Cheatsheet)

| Concepto / Código | Significado / Uso | Ejemplo práctico |
| :--- | :--- | :--- |
| `GET` / `POST` | Leer recurso / Crear nuevo recurso. | `GET /api/users` · `POST /api/users` |
| `PUT` / `PATCH` / `DELETE` | Reemplazar completo / Modificar parcial / Eliminar. | `PATCH /api/users/1` · `DELETE /api/users/1` |
| `200` / `201` / `204` | OK / Creado / Éxito sin contenido en body. | Respuesta tras `DELETE` → `204` |
| `301` / `304` | Redirección permanente / Usar caché local. | Optimización de recursos estáticos |
| `400` / `401` / `403` | Petición inválida / Sin autenticar / Sin permisos. | Falta token JWT → `401` |
| `404` / `409` / `422` / `429` | No existe / Conflicto / Validación fallida / Rate limit. | Email duplicado → `409` |
| `500` / `502` / `503` | Error interno del servidor / Bad Gateway / No disponible. | Excepción no controlada en backend |
| `Content-Type` / `Authorization` | Tipo de formato del body y credenciales Bearer/JWT. | `Content-Type: application/json` |
| `CORS` + `OPTIONS` | Permiso entre orígenes distintos (preflight automático). | `Access-Control-Allow-Origin: *` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — Peticiones HTTP (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Datos JSON.

Compara una respuesta 204 y una 404 en un cliente HTTP.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** 204 indica éxito sin contenido. 404 señala un recurso ausente.


## Laboratorio reproducible y evidencias

En la presentación, elige GET/200, HEAD/200, DELETE/204, GET condicional/304, POST/201, PATCH/400 y GET/503. Explica por qué HEAD, 204 y 304 no llevan cuerpo y por qué 304 no sirve para una actualización. Luego abre la academia por un servidor HTTP local (cualquiera disponible, sin instalar frameworks), F12 → Red, recarga una página, selecciona un archivo CSS y una guía o JSON de la academia; contrasta método, estado, URL y cabeceras de solicitudes reales. Si no hay una petición Fetch/XHR en esa vista, abre el lector de apuntes por HTTP o el sublaboratorio AJAX local. Registra los valores observados, no supongas que el caché siempre devuelve 304.

**Ayudas progresivas.** 1. Separa request de response. 2. Consulta método, status y Content-Type. 3. Distingue fallo de red del estado HTTP y respuesta vacía de JSON. 4. Para la biblioteca define método, ruta, código y efecto; no deduzcas el estado solo del verbo.

### Soluciones razonadas

```javascript
function clasificarHttp(metodo, status) {
    // La semántica no depende del formato JSON.
    const familia = Math.floor(status / 100);
    const sinCuerpo = metodo === "HEAD" || familia === 1 || status === 204 || status === 205 || status === 304;
    return {familia, sinCuerpo, exito: familia === 2};
}
for (const [m,s] of [["GET",200],["HEAD",200],["DELETE",204],["GET",304],["POST",201],["GET",404],["GET",503]]) {
    console.log(m,s,clasificarHttp(m,s));
}
```

**Resultado y explicación.** Nivel 1: cliente → GET /feed con Accept; servidor → status, Content-Type y contenido si procede; navegador actualiza la vista. Nivel 2: usa el registro real de Red, compara cabeceras de una solicitud estática y otra dinámica; 304 es validación condicional, no error de red. Nivel 3: GET /libros/999 → 404; POST /libros → 201 y Location cuando se conoce la URI creada; DELETE /libros/1 sin autenticación → 401 (con desafío apropiado); 403 si se reconoce la identidad pero se rechaza el acceso. Los estados son diseño del servidor, deben comprobarse en cada respuesta. GET, HEAD y OPTIONS son seguros en su semántica; PUT y DELETE son idempotentes (mismo efecto pretendido tras repetir, no necesariamente mismo estado), POST/PATCH no tienen garantía general. CORS controla la exposición de respuestas al script y puede impedir una preflight; una solicitud simple puede llegar aunque el script no pueda leer su respuesta. No es autenticación y no se desactiva como solución.

**Evaluación.** Predice familia, cuerpo y sentido de cada caso, justifica qué método puede repetirse, observa las cabeceras reales y explica por qué una respuesta 404 no prueba que falló la conexión.

**Referencias:** [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP), [métodos](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods), [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110), [CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).
