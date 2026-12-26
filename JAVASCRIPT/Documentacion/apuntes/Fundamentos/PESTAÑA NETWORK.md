# GUÍA — PESTAÑA NETWORK EN DEVTOOLS

**Nivel:** Fundamentos (M17).  
**Prerrequisitos:** HTML, URLs y herramientas del navegador; HTTP, Fetch y promesas se profundizan después.  
**Objetivos:** Identificar método, código, respuesta y errores de red; distinguir peticiones reales de simulaciones.

---


# 🌐 ¿QUÉ ES LA PESTAÑA NETWORK?

La pestaña Network es una herramienta que permite inspeccionar peticiones y respuestas registradas por el navegador para el contexto seleccionado.

---

# 🧠 DEFINICIÓN SIMPLE

Network muestra todas las peticiones que una página web hace mientras funciona.

---

# 🧠 DEFINICIÓN PROFESIONAL

La pestaña Network es una herramienta de monitoreo y análisis de tráfico HTTP/HTTPS que permite inspeccionar recursos, tiempos de carga, APIs, respuestas del servidor y comportamiento de red de una aplicación web.

---

# 🌍 ¿QUÉ SIGNIFICA “RED”?

Cuando visitas una página:

```text
https://ejemplo.com
```

Tu navegador empieza a pedir archivos.

Ejemplo:

```text
Navegador → Servidor
```

Pide:

✅ HTML
✅ CSS
✅ JavaScript
✅ Imágenes
✅ APIs
✅ Videos
✅ Fuentes

Todo eso pasa por la red.

---

# 🔄 CÓMO FUNCIONA UNA PETICIÓN WEB

---

# 📤 PASO 1 — REQUEST

El navegador solicita información.

Ejemplo:

```http
GET /usuarios
```

---

# 📥 PASO 2 — RESPONSE

El servidor responde.

Ejemplo:

```json
[
  {
    "nombre": "Fredy"
  }
]
```

---

# 🌐 TODO ESO APARECE EN NETWORK

Network registra:

✅ Qué se pidió.
✅ Cuándo se pidió.
✅ Cuánto tardó.
✅ Qué respondió.
✅ Si falló.

---

# 🚀 ¿PARA QUÉ SIRVE REALMENTE?

Network es una herramienta extremadamente profesional.

Se usa para:

✅ Debugging.
✅ Revisar APIs.
✅ Optimizar rendimiento.
✅ Detectar errores.
✅ Analizar tiempos.
✅ Ver tráfico real.

---

# 🧩 INTERFAZ DE NETWORK

La pestaña normalmente se divide así:

```text
┌────────────────────────────────────┐
│ Barra superior                     │
│ Filtros y búsqueda                 │
├────────────────────────────────────┤
│ Lista de requests                  │
│                                    │
│ Nombre | Status | Type | Time      │
├────────────────────────────────────┤
│ Información detallada              │
│ Headers | Preview | Response       │
└────────────────────────────────────┘
```

---

# 🎛️ BARRA SUPERIOR

Aquí están herramientas importantes.

---

# 🔴 BOTÓN RECORD

Activa o desactiva captura.

```text
●
```

Rojo:

```text
Network está grabando tráfico
```

---

# 🗑️ BOTÓN CLEAR

Limpia la lista de requests.

Muy útil para:

✅ Empezar análisis limpio.
✅ Revisar solo nuevas peticiones.

---

# 🚫 DISABLE CACHE

Opción:

```text
Disable cache
```

Hace que el navegador NO use cache.

---

# 🧠 ¿QUÉ ES EL CACHE?

El cache guarda archivos temporalmente.

Ejemplo:

```text
CSS
JS
Imágenes
```

Para cargarlos más rápido.

---

# ⚠️ PROBLEMA DEL CACHE

A veces el navegador sigue usando archivos viejos.

Resultado:

```text
Tus cambios no aparecen
```

---

# ✅ SOLUCIÓN

Activar:

```text
Disable cache
```

---

# 📊 LISTA PRINCIPAL DE REQUESTS

Aquí aparece cada petición.

Ejemplo:

```text
index.html
styles.css
app.js
usuarios.json
```

---

# 📋 COLUMNAS IMPORTANTES

---

## Name

Nombre del recurso.

---

## Status

Código de respuesta.

Ejemplo:

```text
200
404
500
```

---

## Type

Tipo de archivo.

---

## Size

Peso del recurso.

---

## Time

Tiempo de carga.

---

## Waterfall

Muestra visualmente cuánto tarda cada recurso.

---

# 🌊 TIMELINE Y WATERFALL

Muestran el orden y duración de las cargas.

Ejemplo:

```text
HTML ━━━━━━━
CSS      ━━━
JS         ━━━━━━━
API             ━━
```

---

# 🧠 ¿PARA QUÉ SIRVE?

Permite detectar:

✅ Recursos lentos.
✅ APIs lentas.
✅ Bloqueos.
✅ Problemas de rendimiento.

---

# 📦 TIPOS DE RECURSOS

---

# 🌐 FETCH/XHR

Requests de APIs.

Muy importante para frontend moderno.

Ejemplo:

```javascript
fetch("/usuarios")
```

---

# ⚡ JS

Archivos JavaScript.

---

# 🎨 CSS

Hojas de estilo.

---

# 🖼️ IMG

Imágenes.

---

# 🎥 MEDIA

Videos y audio.

---

# 🔤 FONT

Fuentes tipográficas.

---

# 📄 DOC

Documento HTML principal.

---

# 🔌 WS

WebSockets.

Usados para:

✅ Chats.
✅ Juegos.
✅ Tiempo real.

---

# 🔍 SORT BY Y FILTROS DE BÚSQUEDA

Una de las herramientas más importantes.

---

# 🔎 FILTRAR POR TIPO

Botones:

```text
All
Fetch/XHR
JS
CSS
Img
Media
Font
Doc
WS
```

---

# 🧠 EJEMPLO REAL

Si quieres ver solo APIs:

```text
Fetch/XHR
```

---

# 🔎 BUSCAR REQUESTS

Barra de búsqueda:

```text
Buscar...
```

Puedes buscar:

✅ URLs.
✅ APIs.
✅ Archivos.
✅ Palabras clave.

---

# 🔎 BUSCAR POR PALABRAS CLAVE

Ejemplo:

```text
usuarios
```

Mostrará:

```text
/api/usuarios
```

---

# 🔎 FILTROS AVANZADOS

Ejemplo:

```text
status-code:404
```

Busca errores 404.

---

# 🔎 OTROS FILTROS ÚTILES

---

## Requests lentos

```text
larger-than:100k
```

---

## Método HTTP

```text
method:POST
```

---

## Dominio

```text
domain:api.com
```

---

# 📊 SORT BY

Puedes ordenar columnas.

Ejemplo:

✅ Por tamaño.
✅ Por tiempo.
✅ Por status.

---

# 🚀 ¿PARA QUÉ SIRVE ORDENAR?

Permite detectar:

✅ Recursos enormes.
✅ APIs lentas.
✅ Archivos problemáticos.

---

# 📨 HEADERS

Muestran información de la petición.

---

# 📤 REQUEST HEADERS

Información enviada.

Ejemplo:

```http
Authorization
Content-Type
Cookies
```

---

# 📥 RESPONSE HEADERS

Información recibida.

Ejemplo:

```http
Content-Length
Cache-Control
```

---

# 👀 PREVIEW

Muestra respuesta visual.

Muy útil con JSON.

---

# 📄 RESPONSE

Muestra respuesta real del servidor.

Ejemplo:

```json
{
  "nombre": "Fredy"
}
```

---

# ⏱️ TIMING

Muestra cuánto tardó cada fase.

Ejemplo:

✅ DNS
✅ SSL
✅ Request
✅ Download

---

# 📦 PAYLOAD

Muestra datos enviados.

Ejemplo:

```json
{
  "email": "test@test.com"
}
```

---

# 🚦 STATUS CODES

---

# ✅ 200

Todo correcto.

---

# ❌ 404

Archivo no encontrado.

---

# ❌ 500

Error del servidor.

---

# 🔒 401

No autorizado.

---

# 🚫 403

Acceso prohibido.

---

# 🍪 LIMPIAR COOKIES Y CACHE

Muy importante en debugging.

---

# 🧠 ¿POR QUÉ LIMPIAR CACHE?

Porque archivos viejos pueden causar:

✅ Bugs falsos.
✅ CSS viejo.
✅ JS antiguo.

---

# 🗑️ HARD RELOAD

Mantén presionado click en recargar.

Opciones:

```text
Normal Reload
Hard Reload
Empty Cache and Hard Reload
```

---

# 🚀 EMPTY CACHE AND HARD RELOAD

Hace:

✅ Borra cache.
✅ Fuerza descargar todo otra vez.

Muy útil profesionalmente.

---

# 🍪 LIMPIAR COOKIES

Desde:

```text
Application → Cookies
```

Puedes eliminar:

✅ Sesiones.
✅ Tokens.
✅ Datos temporales.

---

# 📤 IMPORTAR Y EXPORTAR

Muy útil para debugging profesional.

---

# 📦 ¿QUÉ ES UN HAR?

HAR significa:

```text
HTTP Archive
```

Es un archivo que guarda todo el tráfico Network.

---

# 📤 EXPORT HAR

Click derecho:

```text
Save all as HAR with content
```

---

# 🧠 ¿PARA QUÉ SIRVE?

Permite:

✅ Compartir debugging.
✅ Analizar requests.
✅ Revisar rendimiento.

---

# 📥 IMPORT HAR

Puedes abrir archivos HAR.

Y analizar tráfico grabado previamente.

---

# 🚀 SIMULAR INTERNET LENTO

Dropdown:

```text
No throttling
Fast 3G
Slow 3G
```

---

# 🧠 ¿PARA QUÉ SIRVE?

Permite probar:

✅ Apps móviles.
✅ Rendimiento.
✅ Experiencia real.

---

# 🔥 MONITOREAR APIs

Network es esencial para APIs.

---

# 🧪 EJEMPLO FETCH

```javascript
fetch("/usuarios")
```

Network muestra:

✅ URL.
✅ Status.
✅ Tiempo.
✅ Respuesta.

---

# 🐛 DEBUGGING PROFESIONAL

---

# 🧪 CASO 1 — API NO FUNCIONA

Proceso:

1. Abrir Network.
2. Filtrar Fetch/XHR.
3. Revisar status.
4. Revisar response.
5. Encontrar error.

---

# 🧪 CASO 2 — PÁGINA LENTA

Proceso:

1. Revisar waterfall.
2. Ordenar por tiempo.
3. Detectar archivos lentos.
4. Optimizar.

---

# 🧪 CASO 3 — LOGIN FALLA

Proceso:

1. Revisar payload.
2. Revisar headers.
3. Revisar cookies.
4. Revisar response.

---

# ❌ ERRORES COMUNES

---

# ❌ NO LIMPIAR CACHE

Puede mostrar resultados falsos.

---

# ❌ NO FILTRAR REQUESTS

La lista puede ser gigantesca.

---

# ❌ IGNORAR STATUS CODES

Ahí suelen estar los errores.

---

# ❌ NO REVISAR RESPONSE

La respuesta suele explicar el problema.

---

# ✅ BUENAS PRÁCTICAS

---

## ✅ Usa filtros constantemente

Ahorran muchísimo tiempo.

---

## ✅ Aprende status codes

Es obligatorio profesionalmente.

---

## ✅ Revisa y sanitiza HAR antes de compartir

Muy usado en equipos.

---

## ✅ Analiza waterfall

Ayuda muchísimo a optimizar.

---

# 🚀 FLUJO PROFESIONAL DE ANÁLISIS

---

## PASO 1

Abrir Network.

---

## PASO 2

Limpiar requests.

---

## PASO 3

Recargar página.

---

## PASO 4

Filtrar recursos.

---

## PASO 5

Revisar status.

---

## PASO 6

Revisar response.

---

## PASO 7

Encontrar problema.

---

# 🧪 EJERCICIOS PRÁCTICOS

---

# 🧪 EJERCICIO 1

Abre una página.

Filtra:

✅ JS
✅ CSS
✅ Img

---

# 🧪 EJERCICIO 2

Busca:

```text
api
```

Encuentra requests.

---

# 🧪 EJERCICIO 3

Ordena por:

```text
Time
```

Encuentra recurso más lento.

---

# 🧪 EJERCICIO 4

Activa:

```text
Disable cache
```

Recarga.

---

# 🧪 EJERCICIO 5

Exporta solo un HAR de una práctica ficticia y revisa datos sensibles antes de compartirlo.

---

# 🏁 RESUMEN FINAL

La pestaña Network es:

✅ Un monitor de tráfico.
✅ Un analizador de APIs.
✅ Un debugger de requests.
✅ Una herramienta de rendimiento.
✅ Un laboratorio de red.

Dominarla significa:

🔥 Entender cómo se comunica una web.
🔥 Debuggear APIs profesionalmente.
🔥 Detectar problemas reales.
🔥 Optimizar rendimiento.
🔥 Trabajar como desarrollador frontend/backend real.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ Filtrar requests.
✅ Revisar status.
✅ Revisar response.

---

## Nivel Intermedio

✅ Headers.
✅ Payload.
✅ Waterfall.
✅ Cache.

---

## Nivel Profesional

✅ HAR.
✅ APIs complejas.
✅ Performance.
✅ Debugging avanzado.
✅ Optimización de tráfico.

---

# 🚀 Funciones Modernas en Chrome DevTools (Network)

* **Network Throttling:** Simula redes reales (*Fast 4G*, *Slow 4G*, *3G*, *Offline* o perfiles personalizados) para probar tiempos de carga, spinners y `AbortSignal.timeout()`.
* **Override Content / Response Headers (Local Overrides):** Haz clic derecho en una petición → **Override content** o **Override headers**. Permite modificar el JSON de respuesta o añadir cabeceras CORS localmente para probar casos extremos en el frontend sin tocar el backend.
* **Copy as `fetch` / Copy as cURL:** Clic derecho → *Copy* para reproducir exactamente la misma petición con sus headers y payload en la consola o terminal.
* **Initiator & Waterfall:** La columna *Initiator* (con `Shift` sobre la fila) muestra exactamente qué línea de JavaScript disparó la petición.

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Función / Filtro | Qué hace | Uso práctico |
| :--- | :--- | :--- |
| Filtro `Fetch/XHR` | Muestra solo peticiones API dinámicas. | Depurar llamadas `fetch()`, `Axios` o `XHR`. |
| Filtro `status-code:404` / `method:POST` | Filtra por código HTTP, método o dominio. | Encontrar errores en cientos de peticiones. |
| **Disable cache** | Ignora la caché mientras DevTools está abierto. | Evitar falsos positivos al probar cambios. |
| **Preserve log** | Mantiene el historial aunque recargues o navegues. | Depurar redirecciones `301`/`302` y logins. |
| **Override content** | Sustituye la respuesta de una API por un JSON local. | Simular errores `500` o datos nuevos en UI. |
| **Throttling (Slow 4G / Offline)** | Limita ancho de banda y latencia simulada. | Verificar UX en conexiones móviles lentas. |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — PESTAÑA NETWORK EN DEVTOOLS (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.


## Laboratorio paso a paso y evaluación

1. Abre el laboratorio Network a través de HTTP local, abre Network y pulsa GET local. No requiere Internet ni una API remota.
2. Selecciona networks.html, inspecciona Method, Status, Response, Size y Timing. Repite con caché habilitada y luego con Disable cache.
3. Opcionalmente prueba 200/404/POST externos (necesitan conexión y servicio disponible). Si no hay red, explica el error y conserva el resultado local.
4. Como reto, ejecuta dos peticiones seguidas y comprueba que solo la más reciente actualiza el resultado.

### Solución razonada

La petición local normalmente responde 200 con HTML; no es una API JSON. Una recarga/caché puede cambiar el código o el tamaño observado. Un 404 es respuesta HTTP; un fallo de CORS, DNS, timeout o desconexión puede impedir obtener una respuesta. El POST de la API de ejemplo no persiste datos. Un HAR puede incluir URLs, parámetros, cabeceras, cookies o cuerpos sensibles: no compartas contenido sin sanitizar, y revisa incluso la exportación sanitizada.

**Referencia oficial de la herramienta:** <https://developer.chrome.com/docs/devtools/network/>.
