# GUÍA — PESTAÑA APPLICATION EN DEVTOOLS

**Nivel:** Fundamentos (M17).  
**Prerrequisitos:** Variables, strings y objetos (M01–M16). Storage, cookies, bases de datos locales y Service Workers se profundizan después.  
**Objetivos:** Distinguir almacenamiento persistente y de sesión, inspeccionar pares clave/valor sin afectar otros datos.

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

✅ Tokens.
✅ Configuraciones.
✅ Preferencias.
✅ Sesiones.
✅ Datos offline.

---

# 🧪 EJEMPLO REAL

Cuando activas:

```text
Modo oscuro
```

Muchas páginas guardan:

```javascript
localStorage.setItem("theme", "dark")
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

Aquí puedes ver todos los datos que la página guarda.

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
localStorage.setItem("usuario", "Fredy")
```

---

# 🔥 ¿QUÉ PUEDE GUARDARSE?

✅ Temas.
✅ Tokens.
✅ Configuraciones.
✅ Preferencias.

---

# ⚠️ IMPORTANTE

Local Storage:

✅ Persiste.
❌ No se elimina al cerrar navegador.

---

# 📦 SESSION STORAGE

Muy parecido a Local Storage.

---

# 🧠 DIFERENCIA PRINCIPAL

Session Storage:

```text
Se elimina al cerrar la pestaña
```

---

# 🧪 EJEMPLO

```javascript
sessionStorage.setItem("temp", "123")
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
El servidor guarda una cookie de sesión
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

IndexedDB permite guardar grandes cantidades de datos.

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

Spotify Web puede guardar información temporal usando IndexedDB.

---

# 🗄️ WEB SQL

Tecnología antigua.

Actualmente casi no se usa.

---

# ⚡ CACHE

Una de las secciones más importantes para performance.

---

# 🧠 ¿QUÉ ES EL CACHE?

El cache guarda archivos temporalmente para cargarlos más rápido.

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

Cache Storage es una API de almacenamiento de recursos HTTP utilizada principalmente por Service Workers para implementar aplicaciones offline y estrategias avanzadas de cache.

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

Son scripts que funcionan en segundo plano.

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

YouTube puede seguir funcionando parcialmente sin internet gracias al cache.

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
✅ Fetches automáticos.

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
<iframe src="https://youtube.com"></iframe>
```

---

# 🌳 ¿QUÉ MUESTRA FRAMES?

Muestra:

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
✅ Modo fullscreen.

---

# 🔬 INSPECCIÓN DE DATOS GUARDADOS

Application permite revisar datos fácilmente.

---

# 🧪 EJEMPLO LOCAL STORAGE

```javascript
localStorage.setItem("modo", "dark")
```

Application mostrará:

```text
modo → dark
```

---

# ✏️ MODIFICAR DATOS MANUALMENTE

Puedes cambiar valores directamente.

Ejemplo:

```text
isAdmin = true
```

Muy útil para testing.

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

Borra:

✅ Cookies.
✅ Tokens.
✅ Session Storage.

Y la aplicación actuará como usuario nuevo.

---

# 🐛 DEBUGGING REAL

---

# 🧪 CASO 1 — LOGIN NO FUNCIONA

Proceso:

1. Revisar cookies.
2. Revisar tokens.
3. Revisar Local Storage.
4. Limpiar datos.
5. Probar nuevamente.

---

# 🧪 CASO 2 — APP NO ACTUALIZA

Proceso:

1. Revisar cache.
2. Revisar Service Worker.
3. Borrar Cache Storage.
4. Hard reload.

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

Nunca debes exponer datos sensibles inseguramente.

---

# ❌ ERRORES COMUNES

---

# ❌ OLVIDAR LIMPIAR CACHE

Puede causar bugs falsos.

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

Muy útil.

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

Limpiar datos si es necesario.

---

## PASO 7

Probar nuevamente.

---

# 🧪 EJERCICIOS PRÁCTICOS

---

# 🧪 EJERCICIO 1

Entra a cualquier página.

Revisa:

✅ Cookies.
✅ Local Storage.

---

# 🧪 EJERCICIO 2

Guarda un dato:

```javascript
localStorage.setItem("test", "123")
```

Revísalo en Application.

---

# 🧪 EJERCICIO 3

Borra Session Storage.

Recarga página.

---

# 🧪 EJERCICIO 4

Revisa Cache Storage.

---

# 🧪 EJERCICIO 5

Explora Frames.

Busca iframes.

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

* **Storage Overview & Quota:** Gráfico de uso de almacenamiento por origen y botón **Clear site data** (incluye cookies de terceros y caché).
* **Manifest & PWA Checks:** Verifica en tiempo real si el `manifest.json`, iconos y Service Worker cumplen los requisitos de instalabilidad.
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
| **Storage (Clear site data)** | Limpia todo el almacenamiento del origen en 1 clic. | Solo para un origen de prueba desechable; nunca para el origen compartido de la academia. |


## Laboratorio paso a paso y evaluación

1. Abre el laboratorio Application mediante HTTP local o GitHub Pages. En el formulario, guarda tema=oscuro en localStorage y tema=claro en sessionStorage.
2. En DevTools filtra las claves que comienzan por `academy_devtools_demo:`. Recarga la misma pestaña para comprobar ambos valores.
3. Pulsa Borrar solo práctica y comprueba que las demás claves del origen se conservan. Prueba una clave vacía; debe aparecer un mensaje.
4. El editor aislado presenta una simulación en memoria: no almacena valores reales. No uses Clear site data ni clear() en el origen de la academia.

### Solución razonada

localStorage es por origen y normalmente se conserva entre sesiones; sessionStorage es por origen y contexto de navegación superior, sobrevive a una recarga de la misma pestaña y termina al cerrar la sesión de la pestaña. Una nueva pestaña puede heredar una copia inicial si tiene opener. Ambos almacenan strings; JSON es una forma de serializar datos, no un cifrado. La política de privacidad puede bloquear o limitar la API. La práctica elimina solo las claves prefijadas; no se borran claves de progreso ni evaluaciones. No guardes contraseñas, credenciales ni datos personales en este ejercicio.

**Referencia oficial de la herramienta:** <https://developer.chrome.com/docs/devtools/storage/localstorage/>.
