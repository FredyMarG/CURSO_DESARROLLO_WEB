# Guía Completa sobre Cookies en JavaScript

**Nivel:** Avanzado · M50. **Prerrequisitos:** HTTP, Document, Window, fechas, cadenas, codificación de URI y manejo de errores.

**Objetivos:** distinguir Cookie/Set-Cookie y document.cookie; explicar alcance, duración y atributos; crear, leer y eliminar una cookie propia con validación; distinguir cookies de Storage y privacidad.

**Entorno:** ejecuta fragmentos con path=/ únicamente en un origen de prueba HTTP local, nunca en la academia. Las cookies no se aíslan por puerto como localStorage; utiliza un host de prueba y nombre único. Los botones del módulo delimitan el prefijo academy_m50_ y la ruta de la lección; no inspeccionan otras cookies. En file:// el laboratorio usa un modelo efímero, no HTTP. El main.js de consola usa solo memoria. El ejercicio 30 mantiene sus claves históricas y, en file://, el respaldo local identificado. No hay analítica real ni datos personales.

Las **cookies** son pequeños fragmentos de datos (en formato texto) que un sitio web envía al navegador del usuario y que este almacena localmente en su dispositivo. Su objetivo principal es permitir que el servidor recuerde información sobre la visita del usuario.

---

## 1. Definición y usos comunes

Dado que el protocolo **HTTP es sin estado** (*stateless*), HTTP no vincula peticiones consecutivas por sí mismo; el servidor puede conservar estado y asociarlo a una clave. Las cookies resuelven este problema mediante los siguientes usos principales:

* **Gestión de sesiones y diferenciación de usuarios:** Mantener la sesión iniciada, recordar los productos añadidos a un carrito de compras o identificar si un usuario es nuevo o recurrente.
* **Personalización y experiencia de usuario (UX):** Guardar preferencias locales como el idioma seleccionado, el tema visual (modo oscuro/claro) o la región geográfica.
* **Seguimiento, analítica y publicidad (Ads):** Analizar el comportamiento de navegación del usuario dentro y fuera del sitio para medir métricas de tráfico o mostrar anuncios personalizados.

---

## 2. Formas de clasificar cookies

Las cookies pueden agruparse bajo distintos criterios técnicos y funcionales:

### Según su tiempo de vida (Duración)
* **Cookies de sesión:** No tienen vencimiento explícito; el navegador define cuándo termina una sesión y puede restaurarlas. No se limitan a una pestaña. No tienen fecha de expiración (`expires` o `max-age`).
* **Cookies persistentes:** Solicitan conservarse durante un tiempo determinado (pueden borrarse, desalojarse o rechazarse) (definido mediante `expires` o `max-age`), incluso después de cerrar el navegador.

### Según su procedencia (Dominio)
* **Cookies propias (*First-party*):** Se usan en el contexto del sitio visitado.
* **Cookies de terceros (*Third-party*):** Se corresponden con un contexto entre sitios; su disponibilidad depende de los atributos y de la política de privacidad del navegador (por ejemplo, redes publicitarias, mapas incrustados o herramientas de analítica).

### Según su finalidad
* **Técnicas o necesarias:** Imprescindibles para el funcionamiento básico y la seguridad de la web.
* **De preferencias o personalización:** Recuerdan configuraciones elegidas por el usuario.
* **De análisis o medición:** Permiten cuantificar el número de usuarios y analizar su actividad.
* **De publicidad comportamental:** Almacenan información del comportamiento para crear perfiles publicitarios.

---

## 3. Crear una cookie

En JavaScript, las cookies se gestionan a través de la propiedad `document.cookie`. Cada cookie sigue el formato `clave=valor` y puede acompañarse de atributos opcionales separados por punto y coma (`;`).

```javascript
// Cookie básica de sesión
document.cookie = "usuario=JuanPerez";

// Cookie persistente con atributos de configuración
document.cookie = "tema=oscuro; max-age=86400; path=/; Secure; SameSite=Lax";
```

### Atributos principales
* `expires=FECHA_UTC`: Fecha exacta de caducidad en formato UTC (ej. `Thu, 31 Dec 2026 23:59:59 GMT`).
* `max-age=SEGUNDOS`: Tiempo de vida en segundos desde su creación (ej. `3600` para 1 hora). Tiene prioridad sobre `expires`.
* `path=RUTA`: Indica en qué rutas del dominio es accesible la cookie (por defecto es el directorio de la URL; `/` la hace accesible en todo el sitio).
* `domain=DOMINIO`: Si se omite, la cookie se restringe al host emisor; un dominio válido amplía a sus subdominios. El puerto no aísla cookies.
* `Secure`: Restringe el envío a conexiones seguras (hay un tratamiento especial de localhost); no cifra el valor almacenado.
* `SameSite=Strict | Lax | None`: Controla envío entre sitios y reduce algunos CSRF; no sustituye autorización ni tokens/origen de petición.

---

## 4. Métodos `encodeURIComponent()` y `decodeURIComponent()`

Los valores sin codificar tienen un repertorio acotado: punto y coma, comas, espacios, controles, comillas y barra inversa no son válidos. Otros signos igual sí pueden formar parte del valor; separa el par solo por el primer igual.

* **`encodeURIComponent(valor)`:** Codifica caracteres especiales reemplazándolos por secuencias de escape UTF-8 (por ejemplo, un espacio pasa a ser `%20`). Es una convención para representar caracteres especiales en valores; usa nombres de token válidos y controla la decodificación. No es cifrado ni una defensa XSS.
* **`decodeURIComponent(valorCodificado)`:** Realiza el proceso inverso, restaurando el texto original legible al leer la cookie.

```javascript
const nombre = "María José; Admin";
const valorSeguro = encodeURIComponent(nombre);

// Guardar codificado
document.cookie = `usuario=${valorSeguro}; path=/`;

// Recuperar decodificado
console.log(decodeURIComponent(valorSeguro)); // "María José; Admin"
```

---

## 5. Leer una cookie

Al consultar `document.cookie`, JavaScript devuelve una única cadena de texto con las cookies accesibles para la ruta y dominio del documento (no incluye HttpOnly ni atributos), separadas por punto y coma; recorta espacios:

```text
"usuario=JuanPerez; tema=oscuro; idioma=es"
```

Para obtener el valor de una cookie específica, es necesario dividir y buscar dentro de esa cadena:

```javascript
function obtenerCookie(nombre) {
  const nombreBuscado = encodeURIComponent(nombre) + "=";
  const cookies = document.cookie.split(";").map(par => par.trim());

  for (let cookie of cookies) {
    if (cookie.startsWith(nombreBuscado)) {
      const valor = cookie.substring(nombreBuscado.length);
      try { return decodeURIComponent(valor); } catch { return null; } // Codificación inesperada.
    }
  }
  return null;
}

// Ejemplo de uso
const temaActual = obtenerCookie("tema"); // "oscuro"
```

---

## 6. Modificar una cookie

En JavaScript no existe un método específico para editar una cookie; para modificarla se debe **sobrescribir** asignando una nueva cadena a `document.cookie` con el **mismo nombre** y los **mismos atributos `path` y `domain`** con los que fue creada originalmente.

```javascript
// Creación original
document.cookie = "tema=oscuro; max-age=86400; path=/";

// Modificación (mismo nombre y mismo path)
document.cookie = "tema=claro; max-age=86400; path=/";
```

> **Nota:** Si se cambia el `path` o el `domain` al intentar modificarla, el navegador puede crear otra cookie con el mismo nombre en lugar de actualizar la existente.

---

## 7. Borrar una cookie

Para eliminar una cookie desde JavaScript, se debe sobrescribir asignándole una **fecha de expiración en el pasado** o un **`max-age` igual a `0`** (o negativo), manteniendo exactamente el mismo `path` y `domain` originales.

```javascript
// Opción 1: Usando max-age=0 (recomendada)
document.cookie = "tema=; max-age=0; path=/";

// Opción 2: Usando una fecha pasada en expires
document.cookie = "usuario=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
```


---

## Atributos de Seguridad Críticos

| Atributo | Función | Recomendación |
| :--- | :--- | :--- |
| `Secure` | Solo se envía por HTTPS | Obligatorio en producción |
| `HttpOnly` | Inaccesible desde `document.cookie` (JS) | Reduce lectura directa de secretos; un XSS aún puede enviar peticiones autenticadas |
| `SameSite=Lax` | Permite navegación entre sitios de nivel superior con métodos seguros; reduce algunos CSRF; no sustituye otras defensas | Valor recomendado por defecto |
| `SameSite=Strict` | Restringe el envío a contextos same-site | Puede afectar flujos de entrada desde otro sitio |
| `Path=/` | Rutas donde aplica la cookie | Usar `/` si aplica a toda la app |
| `Max-Age=3600` | Vida en segundos (preferible a `Expires`) | Define expiración explícita |

---

## API Moderna Asíncrona (`cookieStore`)

Algunos navegadores ofrecen `cookieStore` en contextos seguros; comprueba disponibilidad como alternativa limpia con Promesas (evita parsear strings manualmente):

```js
async function probarCookieStore() {
  if (!('cookieStore' in window)) return;
  try {
    await cookieStore.set({ name: 'tema', value: 'oscuro', path: '/' });
    const cookie = await cookieStore.get('tema');
    console.log(cookie?.value);
  } catch (error) { console.log(error.name); }
}
probarCookieStore();
```

---

## ❌ Errores Comunes con Cookies

1. **Guardar JWT o sesiones sensibles sin `HttpOnly`:** Cualquier script inyectado (XSS) podría leer `document.cookie` y robar la sesión.
2. **Olvidar `encodeURIComponent()` / `decodeURIComponent()`:** Caracteres como `;` o espacios pueden romper el formato de `document.cookie`.
3. **Almacenar datos grandes en cookies:** El límite es ~4 KB por cookie y las cookies aplicables se adjuntan a las peticiones HTTP según atributos, sitio y política, ralentizando la red. Para estado local grande usa `localStorage` o `IndexedDB`.
4. **Usar `SameSite=None` sin `Secure`:** Los navegadores modernos rechazan cookies `SameSite=None` si no llevan `Secure` sobre HTTPS.

---

## ✅ Buenas Prácticas

- Para sesión/autenticación, usa cookies emitidas por servidor con atributos apropiados (`HttpOnly; Secure`, SameSite según flujo), renovación, revocación y defensas CSRF. No las emitas desde JavaScript ni guardes contraseñas.
- Para preferencias de interfaz (tema, idioma, carrito local), prefiere `localStorage`.
- Elige una ruta adecuada y reutiliza nombre, dominio y ruta al eliminar. Path reduce en qué solicitudes se envía; no es una frontera que aísle scripts del mismo origen.

---

## Hoja de Trucos (Cheatsheet) — Cookies

| Operación | Ejemplo |
| :--- | :--- |
| Crear / Actualizar | `document.cookie = "tema=dark; max-age=86400; path=/; SameSite=Lax"` |
| Borrar cookie | `document.cookie = "tema=; max-age=0; path=/"` |
| Leer cookie por nombre | `leerCookieDeTexto(document.cookie, 'tema')` (función más abajo) |
| Límite aproximado | Tamaño aproximado de ~4 KiB, sujeto a implementación y políticas; se envía solo cuando corresponde. |

## Práctica de diagnóstico

**Prerrequisitos.** HTTP y Document.

Expira una cookie creada en /curso usando primero otra ruta.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Puede persistir la original. Usa el mismo nombre, dominio y ruta.


## Laboratorio real paso a paso

Usa una carpeta temporal con una página HTML sin credenciales, fuera del repositorio. Si ya dispones de un servidor local, úsalo en un host de práctica. Como herramienta auxiliar opcional (no requisito de Node), desde Git Bash puedes crear `mktemp -d`, entrar con `cd` y escribir un index.html; si Python está instalado, `python -m http.server 8765 --bind 127.0.0.1`. Abre http://127.0.0.1:8765 y detén con Ctrl+C. No uses el mismo host de la academia; cambiar solo el puerto no aísla cookies. utiliza un host de práctica separado y nombres con prefijo propio. DevTools → Application/Storage → Cookies permite observar atributos; Network muestra el encabezado Cookie de una solicitud aplicable. En el editor de la academia la cabecera es ilustrativa; no atribuye tráfico real.

1. Crea `document.cookie = "curso_m50_tema=claro; Max-Age=300; Path=/; SameSite=Lax"`. Lee la cookie por nombre; refresca y observa el valor.
2. Cambia a oscuro con el mismo nombre/ruta. Crea un valor de prueba con `encodeURIComponent("María; rol=demo")` y verifica la decodificación.
3. Expira la cookie de tema con el mismo nombre, dominio y ruta, Max-Age=0. Comprueba que una segunda cookie ficticia se mantiene.
4. En el laboratorio de la presentación desactiva la codificación e intenta un valor con punto y coma: debe rechazarlo; actívala y verifica la lectura. Selecciona SameSite=None sin Secure: el laboratorio debe avisar, no reportar escritura exitosa.
5. Recarga la prueba y contrasta duración. Si una política bloquea cookies o el contexto es file://, no infieras éxito de una asignación: lee de vuelta. El modelo en memoria solo simula pares y vencimiento, no envío, HttpOnly, Secure ni política de SameSite.

**Diagrama:** respuesta Set-Cookie → almacén del navegador (dominio/ruta/atributos) → solicitud aplicable con Cookie → servidor. `document.cookie` es un acceso síncrono limitado a cookies que JavaScript puede ver; no lee Set-Cookie ni HttpOnly. Cookie no equivale a sesión de servidor.

## Ejercicios y reto

- Nivel 1: dado un string con `a=1; b=x=y; c=`, predice la lectura de b, c y una clave ausente.
- Nivel 2: compara expiración por ruta correcta e incorrecta; explica por qué `delete document.cookie` no elimina cookies.
- Nivel 3: reconstruye un sistema de preferencia ficticia (aceptar/rechazar, leer de vuelta, borrar solo clave propia), sin rastreadores ni datos reales. Explica qué cambia si Storage bloquea cookies.

**Ayudas graduales:** 1) separa nombre y valor por el primer igual; 2) split(";"), trim, startsWith, slice, decodeURIComponent con try/catch; 3) valida nombre y protocolo, escribe con atributos, verifica lectura; 4) solución razonada del lector puro:

```javascript
function leerCookieDeTexto(texto, nombre) {
    // Solo nombres de token acotados en esta práctica.
    if (!/^[A-Za-z0-9_-]+$/.test(nombre)) return { estado: "nombre inválido" };
    const par = texto.split(";").map(p => p.trim()).find(p => p.startsWith(nombre + "="));
    if (par === undefined) return { estado: "ausente" };
    try {
        // Conserva los otros '=' del valor, y distingue cadena vacía de ausente.
        return { estado: "encontrado", valor: decodeURIComponent(par.slice(nombre.length + 1)) };
    } catch {
        return { estado: "codificación inválida" };
    }
}
```

La función anterior no crea cookies; para actividad real lee `document.cookie` dentro de try/catch y prueba cada caso con el host de práctica. Si coinciden varios nombres de distintas rutas, el getter no incluye atributos: reduce duplicados definiendo una identidad y ruta propias. La alternativa moderna Cookie Store API es complementaria y exige detección de soporte.

## Evaluación y criterio de dominio

Predice cuándo una cookie será adjuntada a una solicitud distinta de origen pero same-site, explica SameSite y la diferencia entre origen y sitio; contrasta HttpOnly y Secure con JS/HTTPS, demuestra expiración, codificación, valor vacío, rechazo y eliminación selectiva. Justifica cuándo una preferencia puede vivir en Storage, cuándo usar una cookie emitida por servidor y por qué el consentimiento de esta demo no constituye una implementación legal/real. Reconstruye el reto sin copiar y documenta resultados de navegador y errores reproducibles.

## Resumen

Cookie permite asociar peticiones con estado, no autentica por sí sola. El getter sin atributos permite leer pares observables; el setter solicita una escritura. Verifica en navegador identidad, valores, expiración y política; no confundas un modelo con HTTP ni Path con seguridad.

## Referencias oficiales

- [MDN · Using HTTP cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
- [MDN · Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
- [MDN · Document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie)
- [MDN · Cookie Store API](https://developer.mozilla.org/en-US/docs/Web/API/Cookie_Store_API)
