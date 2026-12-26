# 🌐 GUÍA — LOCATION EN JAVASCRIPT

**Nivel:** Intermedio (M25).  
**Prerrequisitos:** cadenas (M07), DOM (M18), Window (M24).  
**Objetivos verificables:** identificar componentes de URL, distinguir lectura/construcción de navegación, conservar parámetros repetidos y fragmento, tratar entradas inválidas. No exige temporizadores ni History API, que llegan después.

---


# 🌍 ¿QUÉ ES `LOCATION`?

`location` es un objeto que contiene información sobre la URL actual del navegador.

Permite:

✅ leer URLs  
✅ redireccionar páginas  
✅ detectar rutas  
✅ obtener dominio  
✅ conocer protocolo  
✅ navegar entre páginas  

---

# 🧠 RELACIÓN CON `WINDOW`

`location` pertenece al objeto:

```js
window
```

---

# ✅ Ejemplo

```js
console.log(window.location)
```

---

# 📌 También puede escribirse así

```js
console.log(location)
```

Porque `window` es el objeto global del navegador.

---

# 🌐 ANATOMÍA DE UNA URL

Supongamos esta URL:

```txt
https://www.google.com:8080/search?q=js#p1
```

---

# 🧠 DESCOMPOSICIÓN

```txt
https: // www.google.com : 8080 /search ?q=js #p1
  │            │           │      │      │     │
  │            │           │      │      │     └── hash
  │            │           │      │      └──────── search
  │            │           │      └─────────────── pathname
  │            │           └────────────────────── port
  │            └────────────────────────────────── hostname
  └─────────────────────────────────────────────── protocol
```

---

# 📦 ESTRUCTURA DEL OBJETO LOCATION

```txt
window.location
 ├── href
 ├── hostname
 ├── host
 ├── pathname
 ├── protocol
 ├── port
 ├── origin
 ├── search
 ├── hash
 ├── assign()
 ├── replace()
 └── reload()
```

---

# 🔗 `window.location.href`

Devuelve la URL completa actual.

---

# ✅ Ejemplo

```js
console.log(window.location.href)
```

---

# 🧠 RESULTADO

```txt
https://www.google.com/search/images
```

---

# 📌 ¿QUÉ RETORNA?

Toda la dirección completa de la página.

---

# 🚀 CASO REAL

---

# ✅ Mostrar URL actual

```js
const url = window.location.href

console.log(url)
```

---

# 🚀 REDIRECCIÓN USANDO `href`

---

# ✅ Cambiar página

```js
window.location.href = "https://youtube.com"
```

---

# 🧠 ¿QUÉ OCURRE?

```txt
Página actual
       ↓
Cambio de href
       ↓
Nueva página
```

---

# ⚠️ IMPORTANTE

Esto recarga completamente el navegador.

---

# 🌍 `window.location.hostname`

Devuelve el dominio del sitio.

---

# ✅ Ejemplo

```js
console.log(window.location.hostname)
```

---

# 🧠 RESULTADO

```txt
www.google.com
```

---

# 📌 ¿QUÉ ES EL HOSTNAME?

El nombre del dominio.

---

# 🧠 VISUAL

```txt
https://www.google.com/search

        ↑
     hostname
```

---

# 🚀 CASO REAL

---

# ✅ Detectar dominio

```js
if(window.location.hostname === "localhost"){

    console.log("Entorno local")

}
```

---

# 🔥 Otro ejemplo

```js
console.log(`Dominio: ${location.hostname}`)
```

---

# 📂 `window.location.pathname`

Devuelve la ruta de la página.

---

# ✅ Ejemplo

```js
console.log(window.location.pathname)
```

---

# 🧠 RESULTADO

```txt
/search/images
```

---

# 🧠 VISUAL

```txt
https://google.com/search/images

                    ↑
                 pathname
```

---

# 📌 ¿PARA QUÉ SIRVE?

Para detectar páginas específicas.

---

# 🚀 CASO REAL

---

# ✅ Detectar sección actual

```js
if(location.pathname === "/admin"){

    console.log("Panel administrador")

}
```

---

# ✅ Sistema de rutas simple

```js
switch(location.pathname){

    case "/":
        console.log("Inicio")
        break

    case "/contacto":
        console.log("Contacto")
        break

}
```

---

# 🔒 `window.location.protocol`

Devuelve el protocolo usado.

---

# ✅ Ejemplo

```js
console.log(window.location.protocol)
```

---

# 🧠 RESULTADO

```txt
https:
```

---

# 📌 POSIBLES VALORES

| Protocolo | Significado |
| --- | --- |
| http: | conexión normal |
| https: | conexión segura |
| file: | archivo local |

---

# 🧠 VISUAL

```txt
https://google.com

↑
protocol
```

---

# 🚀 CASO REAL

---

# ✅ Detectar HTTPS

```js
if(location.protocol === "https:"){

    console.log("Conexión segura")

}
```

---

# 🚨 IMPORTANCIA DE HTTPS

HTTPS protege:

✅ contraseñas  
✅ datos  
✅ sesiones  
✅ formularios  

---

# 🔄 `window.location.assign()`

Carga una nueva página.

---

# ✅ Sintaxis

```js
window.location.assign(url)
```

---

# ✅ Ejemplo

```js
window.location.assign("https://youtube.com")
```

---

# 🧠 ¿QUÉ OCURRE?

```txt
Página actual
      ↓
assign()
      ↓
Nueva página
```

---

# 📌 DIFERENCIA ENTRE `href` Y `assign()`

---

# ✅ Ambos redireccionan

```js
location.href = "https://google.com"
```

```js
location.assign("https://google.com")
```

---

# 🧠 DIFERENCIA PRINCIPAL

`assign()` es un método.

`href` es una propiedad.

---

# 📊 COMPARACIÓN

| Método | Tipo |
| --- | --- |
| href | propiedad |
| assign() | método |

---

# 🚀 CASOS REALES

---

# ✅ Sistema login

```js
if(usuarioLogueado){

    location.assign("/dashboard")

}
```

---

# ✅ Redirección automática

```js
setTimeout(() => {

    location.href = "/inicio"

}, 3000)
```

---

# ✅ Detectar entorno desarrollo

```js
if(location.hostname === "localhost"){

    console.log("Modo desarrollo")

}
```

---

# ✅ Detectar protocolo inseguro

```js
if(location.protocol === "http:"){

    console.log("Sitio inseguro")

}
```

---

# 🚨 ERRORES COMUNES

---

# ❌ Confundir hostname con href

---

# ✅ Incorrecto

```js
console.log(location.href)
```

Devuelve TODO.

---

# ✅ Correcto

```js
console.log(location.hostname)
```

Devuelve solo dominio.

---

# ❌ Olvidar que assign recarga

```js
location.assign("/home")
```

La página se recarga completamente.

---

# ❌ Comparar pathname incorrectamente

---

# 🚫 Incorrecto

```js
if(location.pathname === "admin")
```

---

# ✅ Correcto

```js
if(location.pathname === "/admin")
```

---

# 🔍 DEBUGGING

---

# ✅ Ver objeto completo

```js
console.log(location)
```

---

# ✅ Ver URL actual

```js
console.log(location.href)
```

---

# ✅ Ver dominio

```js
console.log(location.hostname)
```

---

# ✅ Ver ruta

```js
console.log(location.pathname)
```

---

# ✅ Ver protocolo

```js
console.log(location.protocol)
```

---

# 🧠 INSPECCIÓN COMPLETA

```js
console.dir(location)
```

---

# 🏆 BUENAS PRÁCTICAS

---

# ✅ Usar HTTPS

Siempre que sea posible.

---

# ✅ Validar rutas

Antes de redireccionar.

---

# ✅ Evitar redirecciones infinitas

---

# ❌ Malo

```js
location.href = "/home"
```

en cada carga.

---

# ✅ Usar pathname para rutas

Muy útil en SPA y routing.

---

# ✅ Mantener URLs limpias

Buenas URLs ayudan al SEO y organización.

---

# 🌎 FLUJO COMPLETO

```txt
Usuario entra a URL
           ↓
location obtiene información
           ↓
JavaScript analiza ruta
           ↓
Se ejecuta lógica específica
```

---

# 🧪 EJERCICIOS

---

# ✅ Ejercicio 1

Mostrar la URL actual en pantalla.

---

# ✅ Ejercicio 2

Detectar si el usuario está en HTTPS.

---

# ✅ Ejercicio 3

Ampliación opcional tras temporizadores (M31): en página de pruebas, simular redirección después de 5 segundos con alternativa para cancelar.

---

# 💡 PISTA

```js
setTimeout()
```

---

# ✅ Ejercicio 4

Detectar si el usuario está en `/admin`.

---

# 🧠 RESUMEN FINAL

| Propiedad/Método | Función |
| --- | --- |
| href | URL completa |
| hostname | dominio |
| pathname | ruta |
| protocol | protocolo |
| assign() | redireccionar |

---

# 🏆 CONCLUSIÓN

El objeto `location` es una de las herramientas más importantes del navegador.

Permite:

✅ navegar  
✅ detectar páginas  
✅ controlar rutas  
✅ manejar redirecciones  
✅ trabajar con URLs  

Es fundamental para:

🔥 aplicaciones web  
🔥 routing  
🔥 autenticación  
🔥 dashboards  
🔥 SPAs  
🔥 navegación dinámica

---

# 🚀 Estándar Moderno: `URL` y `URLSearchParams`

Aunque `window.location` sigue vigente para leer o navegar, para **construir o manipular URLs y parámetros de búsqueda (`?q=js&page=2`)** sin errores de concatenación se usan las clases nativas `URL` y `URLSearchParams`:

```javascript
// Parsear la URL actual de forma segura
const urlActual = new URL(window.location.href);
const pagina = urlActual.searchParams.get("page") ?? "1";

// Construir o modificar parámetros sin recargar
const params = new URLSearchParams(window.location.search);
params.set("orden", "recientes");
params.delete("debug");

// Actualizar la barra de direcciones sin recargar (adelanto opcional M44; mismo origen).
urlActual.search = params.toString();
history.replaceState(null, "", urlActual); // Conserva el fragmento.
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Propiedad / API | Qué hace | Ejemplo |
| :--- | :--- | :--- |
| `location.href` | Lee la URL completa o redirige al asignarle valor. | `location.href = "/dashboard";` |
| `location.pathname` | Componente de ruta sin host, consulta ni fragmento. | `"/productos/42"` |
| `location.search` | Cadena de parámetros desde `?`. | `"?categoria=tech&page=2"` |
| `location.hash` | Fragmento ancla desde `#`. | `"#seccion-precios"` |
| `location.assign(url)` | Navega guardando entrada en el historial. | `location.assign("https://ejemplo.com")` |
| `location.replace(url)` | Sustituye la entrada actual; Atrás puede acceder a otras entradas anteriores. | `location.replace("/login")` |
| `location.reload()` | Recarga la página actual. | `location.reload()` |
| `new URL(str)` | Parsea protocolo, host, pathname y searchParams. | `new URL(location.href).hostname` |
| `new URLSearchParams(str)` | Lee, agrega, modifica o serializa query params. | `params.get("orden")` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🌐 GUÍA — LOCATION EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Window.

Separa ?q=azul#lista en search y hash.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Obtienes ?q=azul y #lista. El fragmento no es parte de la consulta.

## Distinciones y diagnóstico
Location es la dirección actual; URL es un objeto para analizar y construir direcciones sin navegar. Como una dirección postal, hostname es el edificio, port la puerta de servicio, pathname el recorrido, search filtros y hash destino dentro del documento. El fragmento no se envía en la petición HTTP al servidor. No uses una URL como HTML ni como prueba de identidad; https protege transporte, no garantiza legitimidad.

```text
URL escrita → new URL (puede lanzar) → componentes / searchParams
                         ↓
                   decisión de navegación separada
```

```javascript
const url = new URL("https://curso.dev:8080/temas?q=azul&q=verde&x=#lista");
console.log(url.host, url.hostname, url.port); // curso.dev:8080 curso.dev 8080
console.log(url.search, url.hash); // ?q=azul&q=verde&x= #lista
console.log(url.searchParams.get("q"), url.searchParams.getAll("q")); // azul ["azul","verde"]
console.log(url.searchParams.get("x"), url.searchParams.get("ausente")); // "" null
url.searchParams.append("q", "rojo");
url.searchParams.set("x", "uno dos");
console.log(url.href); // conserva q repetidos y #lista; espacio serializado como +
const relativa = new URL("../index.html", "https://curso.dev/temas/js/");
console.log(relativa.href); // https://curso.dev/temas/index.html
```

Una URL absoluta puede usar otros esquemas (file:, data:, etc.). Que new URL funcione no autoriza navegar a ella. Si el destino depende de datos, verifica origen y protocolo contra destinos permitidos; no guardes secretos en consulta. assign y href pueden navegar y crear entrada; replace sustituye la actual, reload solicita recarga. Cambiar solo hash normalmente no recarga el documento. Una URL relativa exige base; file: suele tener host vacío.

## Laboratorio paso a paso
1. En el simulador introduce https://curso.dev:8080/temas?q=azul&q=verde#lista; predice host, hostname, port, search y hash.
2. Usa URL inválida y corrígela; debe aparecer error sin navegación. Usa file: para observar host vacío. El texto se presenta literalmente.
3. Abre location.html: agrega promo=2026, verifica repetidos y fragmento. Si promo ya existe, set reemplaza sus apariciones.
4. En Mostrar Datos Web abre ruta local con query/hash ficticios y compara campos; registra viewport y scrollY sin confundirlo con screen.

## Ejercicios y evaluación
- Guiado: mostrar URL actual y si protocol es https:, sin deducir seguridad del destino.
- Semiguiado: construir enlace relativo con base y consulta conservando repetidos.
- Autónomo: inspector que maneje URL inválida, muestre pathname/search/hash/host/hostname como texto y no navegue a partir de datos arbitrarios.
- Ampliación: temporizador cancelable en M31, History API en M44.
- Evaluación: URL con puerto, repetidos, valor vacío, hash, file: e inválida. Entrega casos y justificación de por qué no navegar.

### Ayudas progresivas
1. Concepto: separa análisis de navegación.
2. Herramienta: new URL, searchParams.getAll, set y append.
3. Procedimiento: try/catch, leer propiedades y conservar pares ordenados en array, salida literal.
4. Solución: compara location.js y ejemplo puro.

### Solución razonada

```javascript
function inspeccionarURL(texto) {
    try {
        const u = new URL(texto);
        return { protocol: u.protocol, host: u.host, pathname: u.pathname, search: u.search, hash: u.hash, params: [...u.searchParams] };
    } catch {
        return null;
    }
}
console.log(inspeccionarURL("https://curso.dev:8080/?q=uno&q=dos#final"));
console.log(inspeccionarURL("file:///curso/index.html")); // host vacío
console.log(inspeccionarURL("no es una URL")); // null
```

Object.fromEntries perdería valores de una clave repetida. Conservamos pares y hash. Ninguna llamada navega.

Referencias: [Location](https://developer.mozilla.org/en-US/docs/Web/API/Location), [URL](https://developer.mozilla.org/en-US/docs/Web/API/URL), [URLSearchParams.getAll](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams/getAll), [Location.replace](https://developer.mozilla.org/en-US/docs/Web/API/Location/replace).
