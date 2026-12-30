# GUÍA — PESTAÑA APPLICATION EN DEVTOOLS

**Nivel:** Fundamentos (M17).  
**Prerrequisitos:** Variables, strings y objetos (M01–M16). Storage, cookies, bases de datos locales y Service Workers se profundizan después.  
**Objetivos:** Distinguir almacenamiento persistente y de sesión, inspeccionar pares clave/valor sin afectar otros datos.

**Entorno de práctica (HTTP):** abre el [laboratorio Application](../../../Fundamentos/20.%20Pestañas%20DevTools/Application/index.html) mediante HTTP local o Pages. Ejecuta los ejemplos de Storage de esta guía solo en DevTools de esa pestaña. El origen (protocolo, host y puerto) es compartido por los cursos: escribe únicamente claves `academy_devtools_demo:` y usa **Borrar solo práctica**. No uses `Clear site data`, `Clear all` ni `Storage.clear()` en ese origen. Inspecciona cookies, cachés y Service Workers sin modificarlos; las limpiezas globales se estudian solo en un origen desechable propio.

---


# 🌐 ¿QUÉ ES LA PESTAÑA APPLICATION?

La pestaña Application es una herramienta enfocada en almacenamiento, cache y servicios internos de una aplicación web.

---

# 🧠 DEFINICIÓN SIMPLE

Application permite ver y controlar los datos que una página guarda en el navegador.

---

# 🧠 DEFINICIÓN PROFESIONAL

La pestaña Application es una herramienta de inspección y administración de almacenamiento web, cache, service workers y recursos persistentes utilizados por aplicaciones web modernas.

---

# 🚀 ¿PARA QUÉ SIRVE REALMENTE?

Application se usa para:

✅ Ver datos guardados.
✅ Debuggear sesiones.
✅ Revisar cache.
✅ Analizar PWAs.
✅ Controlar cookies.
✅ Revisar almacenamiento local.
✅ Inspeccionar servicios en segundo plano.

---

# 🧠 ¿QUÉ SIGNIFICA “ALMACENAMIENTO WEB”?

Las páginas modernas pueden guardar información dentro del navegador.

Ejemplo:

✅ Configuraciones y preferencias ficticias.
✅ Datos offline.
✅ Datos de sesión, según la estrategia de la aplicación y el servidor.

Los tokens pueden aparecer en una inspección, pero no son datos de práctica ni se recomienda guardarlos en Web Storage.

---

# 🧪 EJEMPLO REAL

Cuando activas:

```text
Modo oscuro
```

Muchas páginas guardan:

```javascript
// Guarda una preferencia de demostración, no el tema de la academia.
localStorage.setItem("academy_devtools_demo:theme", "dark");
```

---

# 🧩 INTERFAZ DE APPLICATION

La pestaña normalmente está organizada así:

```text
┌─────────────────────────┬────────────────────┐
│ Panel lateral           │ Información        │
│                         │ detallada          │
│ Storage                 │                    │
│ Cache                   │                    │
│ Background Services     │                    │
│ Frames                  │                    │
└─────────────────────────┴────────────────────┘
```

---

# 📦 APPLICATION

Application reúne herramientas relacionadas con:

✅ Almacenamiento.
✅ Cache.
✅ Datos persistentes.
✅ Recursos internos.

---

# 🧠 ¿POR QUÉ ES IMPORTANTE?

Porque muchas aplicaciones modernas funcionan gracias a datos guardados localmente.

Ejemplo:

✅ Gmail.
✅ YouTube.
✅ Spotify.
✅ Discord.

---

# 💾 STORAGE

Una de las secciones más importantes.

---

# 🧠 ¿QUÉ ES STORAGE?

Storage significa:

```text
Almacenamiento
```

Aquí inspeccionas los almacenamientos accesibles al origen o marco seleccionado; no todos los datos del servidor.

---

# 📦 LOCAL STORAGE

Muy usado en frontend.

---

# 🧠 DEFINICIÓN SIMPLE

Local Storage guarda datos persistentes en el navegador.

---

# 🧠 DEFINICIÓN PROFESIONAL

Local Storage es un sistema de almacenamiento clave-valor persistente del navegador que permite guardar información localmente sin expiración automática.

---

# 🧪 EJEMPLO

```javascript
// Utiliza un nombre ficticio para observar un valor de tipo string.
localStorage.setItem("academy_devtools_demo:usuario", "Estudiante");
```

---

# 🔥 ¿QUÉ PUEDE GUARDARSE?

✅ Temas.
✅ Configuraciones.
✅ Preferencias.

No guardes tokens ni contraseñas: un script que se ejecute en el origen puede leer Web Storage.

---

# ⚠️ IMPORTANTE

Local Storage:

✅ Normalmente persiste entre sesiones del navegador.
⚠️ Puede perderse por limpieza, políticas de privacidad, fin de una sesión privada o restricciones de almacenamiento. No sustituye una copia de seguridad.

---

# 📦 SESSION STORAGE

Muy parecido a Local Storage.

---

# 🧠 DIFERENCIA PRINCIPAL

Session Storage:

```text
Termina con la sesión de la pestaña; sobrevive a una recarga.
```

---

# 🧪 EJEMPLO

```javascript
// Esta clave de demostración permanece al recargar la pestaña.
sessionStorage.setItem("academy_devtools_demo:temp", "123");
```

---

# 🍪 COOKIES

Extremadamente importantes.

---

# 🧠 DEFINICIÓN SIMPLE

Las cookies son pequeños datos que el navegador guarda para una página.

---

# 🧠 DEFINICIÓN PROFESIONAL

Las cookies son fragmentos de datos enviados entre servidor y navegador utilizados para autenticación, sesiones, seguimiento y personalización.

---

# 🧪 EJEMPLO REAL

Cuando haces login:

```text
El servidor envía Set-Cookie; el navegador la guarda y la incluye
en las peticiones que coinciden con sus atributos.
```

---

# 🍪 ¿QUÉ PUEDES VER?

✅ Nombre.
✅ Valor.
✅ Expiración.
✅ Dominio.
✅ Seguridad.

---

# ⚠️ IMPORTANCIA DE LAS COOKIES

Muchas autenticaciones dependen de ellas.

---

# 🗃️ INDEXEDDB

Base de datos interna del navegador.

---

# 🧠 DEFINICIÓN SIMPLE

IndexedDB permite guardar datos estructurados e indexarlos dentro de los límites de cuota del navegador.

---

# 🧠 DEFINICIÓN PROFESIONAL

IndexedDB es una base de datos NoSQL integrada en el navegador que permite almacenamiento estructurado y consultas complejas offline.

---

# 🚀 ¿PARA QUÉ SE USA?

✅ Apps offline.
✅ PWAs.
✅ Datos grandes.
✅ Caché avanzado.

---

# 🧪 EJEMPLO REAL

Una aplicación de notas offline puede usar IndexedDB para guardar objetos de notas e índices. La cuota y disponibilidad dependen del navegador.

---

# 🗄️ WEB SQL

Referencia histórica: Web SQL se retiró de Chromium 119 y su sección desapareció de DevTools en Chrome 124. No es una API disponible para nuevas prácticas en Chrome. Se conserva su explicación para reconocer código antiguo; IndexedDB se estudia en M51.

---

# ⚡ CACHE

Una de las secciones más importantes para performance.

---

# 🧠 ¿QUÉ ES EL CACHE?

El caché HTTP del navegador puede reutilizar respuestas según sus cabeceras y vigencia. Cache Storage es otra API: la aplicación decide qué respuestas guarda, consulta y elimina.

---

# 🧪 EJEMPLO

Cuando visitas una web:

```text
CSS
JS
Imágenes
```

Pueden guardarse en cache.

---

# 🚀 BENEFICIO

La siguiente carga es más rápida.

---

# ⚠️ PROBLEMA DEL CACHE

Puede causar:

✅ Archivos viejos.
✅ Bugs falsos.
✅ CSS desactualizado.

---

# 📦 CACHE STORAGE

Muy usado por PWAs y Service Workers.

---

# 🧠 DEFINICIÓN SIMPLE

Cache Storage almacena recursos web para usarlos offline.

---

# 🧠 DEFINICIÓN PROFESIONAL

Cache Storage almacena pares de solicitud y respuesta. La página o un Service Worker puede gestionarlos; guardar una respuesta no garantiza que se use offline. La estrategia de entrega y vigencia debe implementarse explícitamente (M56–M57).

---

# 🧪 EJEMPLO

Una app puede guardar:

✅ HTML
✅ CSS
✅ JS

Para funcionar sin internet.

---

# ⚙️ SERVICE WORKERS

Muy importantes en aplicaciones modernas.

---

# 🧠 DEFINICIÓN SIMPLE

Son scripts activados por eventos, fuera del DOM de la página; el navegador puede detenerlos cuando no hay trabajo.

---

# 🧠 DEFINICIÓN PROFESIONAL

Un Service Worker es un script ejecutado independientemente de la página principal que permite manejar cache, requests, sincronización y funcionalidades offline.

---

# 🚀 ¿QUÉ PERMITEN?

✅ Apps offline.
✅ Push notifications.
✅ Cache inteligente.
✅ Background sync.

---

# 🧪 EJEMPLO REAL

Una aplicación que precarga HTML, CSS y JavaScript y cuyo Service Worker responde desde Cache Storage puede abrir su interfaz sin red. No garantiza acceso a contenido remoto no guardado.

---

# 🔄 BACKGROUND SERVICES

Servicios que trabajan detrás de la aplicación.

---

# 🧠 ¿QUÉ SON?

Procesos ejecutados en segundo plano.

---

# 🚀 EJEMPLOS

✅ Push notifications.
✅ Background sync.
✅ Periodic sync.
✅ Eventos de red y sincronización admitidos por el navegador (no una tarea permanente).

---

# 🧠 ¿POR QUÉ SON IMPORTANTES?

Porque muchas PWAs modernas dependen de ellos.

---

# 🖼️ FRAMES

Una sección muy importante.

---

# 🧠 ¿QUÉ ES UN FRAME?

Un frame es un contexto independiente de renderizado dentro de la página.

---

# 🧪 EJEMPLO

```html
<iframe title="Marco de demostración" sandbox srcdoc="&lt;p&gt;Contenido local&lt;/p&gt;"></iframe>
```

---

# 🌳 ¿QUÉ MUESTRA FRAMES?

Pega el ejemplo en el editor HTML del laboratorio (sin JavaScript) y ejecútalo. `srcdoc` no requiere red ni un sitio externo que autorice la integración. Abre Frames y distingue el marco superior, el editor y este marco aislado. El panel muestra, según el recurso y la versión:

✅ Origen.
✅ Recursos.
✅ Storage.
✅ Seguridad.

---

# 🧠 ¿POR QUÉ ES IMPORTANTE?

Porque muchas páginas usan:

✅ iframes.
✅ publicidad.
✅ widgets externos.

---

# 📄 MANIFEST

Muy usado en PWAs.

---

# 🧠 ¿QUÉ ES?

Archivo que describe la aplicación web.

---

# 📦 INFORMACIÓN DEL MANIFEST

✅ Nombre.
✅ Iconos.
✅ Tema.
✅ Preferencia de presentación (`display`, por ejemplo `standalone` o `fullscreen`).

---

# 🔬 INSPECCIÓN DE DATOS GUARDADOS

Application permite revisar datos fácilmente.

---

# 🧪 EJEMPLO LOCAL STORAGE

```javascript
// Esta clave también usa el prefijo del laboratorio.
localStorage.setItem("academy_devtools_demo:modo", "dark");
```

Application mostrará:

```text
academy_devtools_demo:modo → dark
```

---

# ✏️ MODIFICAR DATOS MANUALMENTE

Puedes cambiar valores directamente **solo en tu práctica**. Por ejemplo, edita `academy_devtools_demo:modo` de `dark` a `light`, recarga y comprueba el valor. Un dato cliente como `isAdmin = true` no acredita permisos: la autorización real debe verificarse en el servidor. Nunca modifiques credenciales o roles de otra aplicación.

---

# 🗑️ ELIMINAR ALMACENAMIENTO

Puedes borrar:

✅ Cookies.
✅ Cache.
✅ Local Storage.
✅ Session Storage.

---

# 🔥 CLEAR STORAGE

Herramienta muy importante.

Puede limpiar datos seleccionados del origen. No lo ejecutes en el origen del curso: elimina solo claves de práctica.

---

# 🧠 ¿PARA QUÉ SIRVE?

Muy útil cuando:

✅ El login falla.
✅ Hay cache corrupto.
✅ La sesión se rompe.

---

# 🧪 SIMULAR LIMPIEZA DE SESIÓN

En el laboratorio de la academia, simula la pérdida de un dato de sesión borrando únicamente su clave de prueba:

```javascript
// Quita solo el dato creado por el ejemplo de Session Storage.
sessionStorage.removeItem("academy_devtools_demo:temp");
```

Recarga la pestaña: la clave local sigue presente y la de sesión eliminada ya no aparece. Para estudiar cierre de sesión real usa un servidor y origen desechables propios; borrar datos del navegador no revoca necesariamente una sesión del servidor.

---

# 🐛 DEBUGGING REAL

---

# 🧪 CASO 1 — LOGIN NO FUNCIONA

Proceso:

1. Inspeccionar atributos de cookies sin copiar sus valores ni capturar tokens.
2. Comprobar si la sesión expiró, si se envía la cookie y si el servidor rechaza la petición.
3. Revisar preferencias de prueba en Local Storage sin exponer datos reales.
4. Reproducir el fallo con una cuenta y origen desechables propios; utilizar el cierre de sesión previsto por la aplicación.
5. Probar nuevamente y registrar resultados no sensibles.

---

# 🧪 CASO 2 — APP NO ACTUALIZA

Proceso:

1. Inspeccionar caché HTTP y Cache Storage por separado.
2. Revisar estado y ámbito del Service Worker, si existe.
3. En un origen desechable propio, eliminar únicamente la caché de prueba creada.
4. Recargar y comprobar el resultado; una recarga forzada no equivale a eliminar todas las cachés ni a desregistrar un Service Worker.

---

# 🧪 CASO 3 — PWA FALLA OFFLINE

Proceso:

1. Revisar cache.
2. Revisar manifest.
3. Revisar Service Worker.
4. Revisar recursos guardados.

---

# 🔒 SEGURIDAD Y SESIONES

Application es clave para seguridad.

---

# ⚠️ TOKENS VISIBLES

Muchos sitios guardan:

```text
JWT
Tokens
Sesiones
```

---

# ⚠️ IMPORTANCIA

No copies tokens a la consola, capturas ni registros. No almacenes credenciales en Web Storage. Un servidor puede gestionar sesiones mediante cookies `HttpOnly`, `Secure` y `SameSite` adecuadas; estos atributos no sustituyen autorización, validación ni protección frente a CSRF/XSS.

---

# ❌ ERRORES COMUNES

---

# ❌ CONFUNDIR CACHÉ CON CÓDIGO ACTUAL

Una respuesta antigua puede ocultar una corrección; diagnostica primero su procedencia y evita eliminar cachés ajenas.

---

# ❌ CONFUNDIR LOCAL STORAGE Y SESSION STORAGE

Persisten diferente.

---

# ❌ IGNORAR SERVICE WORKERS

Pueden mantener archivos viejos.

---

# ❌ BORRAR DATOS SIN SABER

Puede cerrar sesiones importantes.

---

# ✅ BUENAS PRÁCTICAS

---

## ✅ Revisa storage cuando algo no actualiza

Muchos bugs vienen de datos guardados.

---

## ✅ Aprende cookies profundamente

Son esenciales profesionalmente.

---

## ✅ Limpia solo datos de un origen desechable

En la academia retira únicamente las claves de práctica prefijadas. Para probar una limpieza global, usa un origen propio sin datos valiosos.

---

## ✅ Aprende Service Workers

Cada vez son más importantes.

---

# 🚀 FLUJO PROFESIONAL DE ANÁLISIS

---

## PASO 1

Abrir Application.

---

## PASO 2

Revisar Storage.

---

## PASO 3

Revisar Cookies.

---

## PASO 4

Revisar Cache.

---

## PASO 5

Revisar Service Workers.

---

## PASO 6

Repetir el experimento con claves prefijadas; si requiere limpiar almacenamiento completo, trasladarlo a un origen desechable.

---

## PASO 7

Probar nuevamente.

---

# 🧪 EJERCICIOS PRÁCTICOS

---

# 🧪 EJERCICIO 1

Entra al laboratorio Application del curso en HTTP local o Pages. Inspecciona sin modificar datos ajenos y predice qué ocurre al recargar. Revisa:

✅ Cookies.
✅ Local Storage.

---

# 🧪 EJERCICIO 2

Guarda un dato:

```javascript
// Guarda texto de prueba sin reemplazar una clave de otro ejercicio.
localStorage.setItem("academy_devtools_demo:test", "123");
console.log(localStorage.getItem("academy_devtools_demo:test")); // «123» (string).
```

Revísalo en Application.

---

# 🧪 EJERCICIO 3

Crea `academy_devtools_demo:temp` con el ejemplo de Session Storage. Selecciona solo esa fila y bórrala con Delete. Recarga la misma pestaña. Predice y comprueba qué queda en ambos almacenamientos; nunca pulses Clear all.

---

# 🧪 EJERCICIO 4

Inspecciona Cache Storage sin eliminar nada. Si no hay entradas, registra ese resultado; no se exige tener un Service Worker instalado en Fundamentos.

---

# 🧪 EJERCICIO 5

Explora Frames.

Busca los marcos del laboratorio (incluido el editor aislado); distingue origen y ámbito del documento superior. No necesitas entrar en otro sitio.

---

# 🏁 RESUMEN FINAL

La pestaña Application es:

✅ Un administrador de almacenamiento.
✅ Un inspector de cache.
✅ Un debugger de sesiones.
✅ Un explorador de PWAs.
✅ Una herramienta profesional de análisis.

Dominarla significa:

🔥 Entender cómo una web guarda datos.
🔥 Debuggear sesiones reales.
🔥 Resolver problemas de cache.
🔥 Trabajar con PWAs.
🔥 Pensar como desarrollador frontend profesional.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ Local Storage.
✅ Cookies.
✅ Session Storage.

---

## Nivel Intermedio

✅ Cache.
✅ Service Workers.
✅ Clear Storage.

---

## Nivel Profesional

✅ PWAs.
✅ IndexedDB.
✅ Background Services.
✅ Estrategias de cache.
✅ Debugging avanzado de almacenamiento.

---

# 🚀 Funciones Modernas en Chrome DevTools (Application)

* **Storage Overview & Quota:** resumen de cuota y opción **Clear site data** para limpiar los tipos seleccionados del origen. Solo para un origen de prueba desechable, nunca el curso.
* **Manifest & PWA Checks:** informa sobre el manifiesto, iconos y requisitos de instalabilidad según la plataforma. Un manifiesto no garantiza una PWA offline.
* **Service Workers:** Permite activar *Update on reload*, *Bypass for network* y simular eventos *Push* o *Sync* sin servidor.
* **Cookies particionadas (CHIPS):** Inspección de atributos `SameSite`, `HttpOnly`, `Secure` y `Partition Key`.

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Sección | Qué inspecciona / Permite | Caso de uso |
| :--- | :--- | :--- |
| **Local / Session Storage** | Pares clave-valor persistentes o por pestaña. | Inspeccionar preferencias ficticias; no guardar tokens ni credenciales reales. |
| **IndexedDB** | Base de datos NoSQL asíncrona en el navegador. | Apps offline y almacenamiento de archivos/objetos. |
| **Cookies** | `Name`, `Value`, `Domain`, `SameSite`, `HttpOnly`. | Depurar autenticación y expiración de sesión. |
| **Service Workers** | Estado, actualización forzada y simulación offline. | Probar PWAs y estrategias de caché. |
| **Cache Storage** | Respuestas HTTP cacheadas por Service Workers. | Auditar recursos guardados para modo offline. |
| **Storage (Clear site data)** | Elimina los tipos de almacenamiento seleccionados del origen. | Solo para un origen de prueba desechable; nunca para el origen compartido de la academia. |


## Laboratorio paso a paso y evaluación

1. Abre el laboratorio Application mediante HTTP local o GitHub Pages. En el formulario, guarda tema=oscuro en localStorage y tema=claro en sessionStorage.
2. En DevTools filtra las claves que comienzan por `academy_devtools_demo:`. Recarga la misma pestaña para comprobar ambos valores.
3. Pulsa Borrar solo práctica y comprueba que las demás claves del origen se conservan. Prueba una clave vacía; debe aparecer un mensaje.
4. El editor aislado presenta una simulación en memoria: no almacena valores reales. No uses Clear site data ni clear() en el origen de la academia.

### Ayudas progresivas

1. **Conceptual:** persistencia no equivale a identidad ni autorización; una recarga no termina la sesión de la pestaña.
2. **Herramienta:** usa Application → Local Storage / Session Storage y el filtro `academy_devtools_demo:`.
3. **Procedimiento:** guarda valores distintos, predice qué persiste, recarga, elimina una sola fila del ejemplo y verifica las otras. No copies credenciales. Si Storage no está disponible, utiliza HTTP local y comprueba la política del navegador.
4. **Solucionario razonado:** consulta la solución siguiente después de registrar tu predicción y resultado.

### Solución razonada

localStorage es por origen y normalmente se conserva entre sesiones; sessionStorage es por origen y contexto de navegación superior, sobrevive a una recarga de la misma pestaña y termina al cerrar la sesión de la pestaña. Una nueva pestaña puede heredar una copia inicial si tiene opener. Ambos almacenan strings; JSON es una forma de serializar datos, no un cifrado. La política de privacidad puede bloquear o limitar la API. La práctica elimina solo las claves prefijadas; no se borran claves de progreso ni evaluaciones. No guardes contraseñas, credenciales ni datos personales en este ejercicio.

**Referencias oficiales:** [Local Storage](https://developer.chrome.com/docs/devtools/storage/localstorage/), [Session Storage](https://developer.chrome.com/docs/devtools/storage/sessionstorage/), [retirada de Web SQL](https://developer.chrome.com/blog/web-sql-deprecation-timeline-updated/), [cambios en Chrome 124](https://developer.chrome.com/blog/new-in-devtools-124).
