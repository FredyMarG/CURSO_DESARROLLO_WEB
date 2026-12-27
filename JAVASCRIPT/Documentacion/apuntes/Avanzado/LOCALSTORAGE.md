# GUÍA — Almacenamiento Web: LocalStorage y SessionStorage

> **Nivel:** Avanzado · módulo 49 (fundamentos de Web Storage aplicados).
> **Prerrequisitos:** tipos, objetos, arrays, JSON, eventos, Window, DOM y manejo de errores. No requiere Node.js, una base de datos ni una biblioteca.
> **Objetivo:** Comprender los mecanismos de persistencia de datos en el navegador, dominar la API de Web Storage (`setItem`, `getItem`, `removeItem`, `clear`), aprender a serializar datos complejos y descubrir cómo implementar la persistencia de preferencias del usuario en producción.

- Diferenciar origen (protocolo, host y puerto), sesión de pestaña y caducidad; predecir el evento storage.
- Guardar, recuperar y eliminar datos ligeros sin eliminar el progreso ni otros datos del origen.
- Validar tipos después de recuperar JSON, comunicar fallos de cuota/acceso y elegir persistencia según el caso.

**Entorno y seguridad de las prácticas.** Los seis ejemplos y tres retos del editor de la presentación ejecutan JavaScript en un marco de origen opaco con dos modelos en memoria: cada ejecución empieza vacía. Los botones de teoría sí usan Storage nativo con el prefijo `academy.js.m49.demo.`. La lección no escribe automáticamente en el área real al abrirse. Los fragmentos siguientes usan nombres cortos para explicar la API; ejecútalos únicamente en una página de prueba HTTP local en un origen reservado (puerto diferente al de la academia) o en el modelo. Nunca pegues `clear()` en la consola de la academia: GitHub Pages comparte el origen entre sus rutas, incluido el progreso. En `file://` el comportamiento de Storage no está garantizado; comprueba persistencia en HTTP local. El archivo `main.js` de la presentación se puede ejecutar con `node main.js` como **simulación de terminal opcional**, no certifica la API del navegador.

---

# ¿Qué es el Almacenamiento Web?

El **Web Storage** (Almacenamiento Web) es una API nativa de los navegadores modernos que permite a las aplicaciones web guardar datos de manera local en el dispositivo del usuario, bajo un formato de **clave-valor** (key-value).

A diferencia de las cookies HTTP, el Web Storage está diseñado específicamente para el desarrollo web de Frontend: no se envía automáticamente al servidor en cada petición HTTP, ofrece una capacidad de almacenamiento mucho mayor (cuota limitada según navegador, entorno y política) y cuenta con una interfaz de JavaScript sumamente limpia y fácil de utilizar.

---

# Diferencias clave: LocalStorage vs. SessionStorage

Aunque ambos comparten exactamente los mismos métodos y propiedades, difieren drásticamente en su ciclo de vida y persistencia:

| Característica | LocalStorage 💾 | SessionStorage ⏱️ |
| :--- | :--- | :--- |
| **Persistencia** | No tiene vencimiento propio; puede sobrevivir cierres, sujeto a borrado, cuota y políticas. | Por sesión de pestaña; sobrevive recargas y puede restaurarse. |
| **Ámbito (Scope)** | Compartido entre todas las pestañas/ventanas con el mismo origen (protocolo, dominio y puerto). | Por origen y contexto de navegación superior. Una nueva pestaña con opener puede iniciar con una copia; luego ambas áreas son independientes. |
| **Capacidad** | Cuota variable por origen. | Cuota variable por sesión y origen. |
| **Casos de uso** | Preferencias de tema (oscuro/claro), idioma elegido, carrito de compras. | Datos de un formulario multipaso, estados temporales de una sola sesión de navegación. |

### Comparativa General de Almacenamiento en el Navegador

| Mecanismo | Capacidad típica | Persistencia | ¿Se envía en HTTP? | Tipo de datos / Uso ideal |
| :--- | :--- | :--- | :--- | :--- |
| **`localStorage`** | Cuota variable | Sin caducidad propia | No | Strings síncronos (preferencias, estado ligero) |
| **`sessionStorage`** | Cuota variable | Sesión de pestaña | No | Strings síncronos por pestaña (formularios) |
| **`IndexedDB`** | Cuota variable | Sujeto a políticas y borrado | No | Base de datos NoSQL asíncrona (archivos, offline) |
| **`Cookies`** | ~4 KB por cookie | Configurable (`Expires`) | Sí, las aplicables a la petición según atributos y contexto | Sesiones de servidor, flags HTTP-only |
| **`Cache API`** | Cuota variable | Sujeto a políticas y borrado | No | Peticiones y respuestas HTTP (`Request`/`Response`) para PWAs |

---

# Métodos fundamentales y anatomía de la API

La API de Web Storage es idéntica tanto para `localStorage` como para `sessionStorage`. Utiliza los siguientes cuatro métodos principales para gestionar la información:

### 1. Guardar datos: `setItem(clave, valor)`
Inserta un par clave-valor. Si la clave ya existe, actualiza su valor.
```javascript
localStorage.setItem("usuario", "Carlos");
```

### 2. Leer datos: `getItem(clave)`
Recupera el valor asociado a la clave. Si la clave no existe, devuelve `null`.
```javascript
const usuario = localStorage.getItem("usuario");
console.log(usuario); // Imprime: "Carlos"
```

### 3. Eliminar un elemento específico: `removeItem(clave)`
Borra la clave y su valor asociado del almacenamiento.
```javascript
localStorage.removeItem("usuario");
```

### 4. Vaciar todo el almacenamiento: `clear()`
Elimina **todas** las claves y valores de esa área de almacenamiento. Para localStorage afecta al área del origen actual y para sessionStorage a la sesión correspondiente. No hay papelera; usa removeItem con una clave propia. Solo ejecuta el siguiente método en el modelo o un origen de pruebas desechable.
```javascript
localStorage.clear();
```

### 5. Enumeración: length y key(indice)

`storage.length` cuenta pares, no bytes. `storage.key(i)` devuelve una clave o null fuera del rango. No dependas del orden de enumeración; puede variar cuando cambia la colección. No recorras datos ajenos o confidenciales: inspecciona solo las claves de tu aplicación. Antes de eliminar un grupo de claves propias crea una lista de claves con tu prefijo; eliminar durante la enumeración puede saltar entradas.

---

# Manejo de tipos de datos: JSON.stringify y JSON.parse

El protocolo de Web Storage **solo almacena cadenas de texto (strings)**. Si intentas guardar un objeto, un array o un booleano directamente, la API convierte a cadena. Un objeto literal produce normalmente "[object Object]" y pierde su estructura; los booleanos y números llegan como texto.

### ❌ El error de la conversión implícita:
```javascript
const configuracion = { tema: "oscuro", volumen: 80 };
localStorage.setItem("config", configuracion);

console.log(localStorage.getItem("config")); // Imprime: "[object Object]" (¡Datos perdidos!)
```

### ✅ La solución profesional (Serialización):
Para guardar estructuras de datos complejas, debes transformarlas a texto plano usando `JSON.stringify()` al guardar, y devolverlas a su estado original con `JSON.parse()` al leer.

```javascript
const configuracion = { tema: "oscuro", volumen: 80 };

// 1. Convertimos el objeto a string antes de guardar
localStorage.setItem("config", JSON.stringify(configuracion));

// 2. Recuperamos el string y lo transformamos de vuelta a un objeto JS
const configGuardada = JSON.parse(localStorage.getItem("config"));
console.log(configGuardada.tema); // Imprime: "oscuro"
```

---

# Analogía del mundo real: El archivador del escritorio 📂

Imagina que estás trabajando en tu oficina:

```
1. Tu escritorio de trabajo representa la Memoria RAM (las variables de JavaScript). Cuando te vas a dormir, el escritorio se limpia.
2. LocalStorage es como un archivador metálico en el rincón de tu oficina. Lo que guardes ahí puede conservarse entre visitas mientras no se borre ni se desaloje, incluso si apagas la luz y cierras la oficina durante las vacaciones.
3. SessionStorage es como un bloc de notas temporal sobre tu escritorio que usas para un cliente específico. Mientras atiendas a ese cliente (la pestaña abierta), el bloc mantiene sus notas; en cuanto el cliente se va y tiras el papel (cierras la pestaña), normalmente termina esa sesión (la restauración puede conservarla).
```

---

# Diagrama de flujo de decisión

```
                ¿Necesitas guardar datos en el cliente?
                                  │
                                  ▼
               ¿Deben persistir al cerrar el navegador?
                                  │
         ┌────────────────────────┴────────────────────────┐
         ▼ SÍ                                              ▼ NO
  [ Usar LocalStorage ]                             [ Usar SessionStorage ]
         │                                                 │
         ├─────────────────────────<───────────────────────┘
         ▼
    ¿El dato es un Objeto o Array?
         │
         ├─────────────────────────┬───────────────────────┐
         ▼ SÍ                      │                       ▼ NO
[ Serializar con JSON.stringify ]  │              [ Guardar valor directo ]
         │                         │                       │
         ▼                         │                       ▼
 [ Guardar con .setItem() ] <──────┴─────────────── [ Guardar con .setItem() ]
```

---

# Buenas prácticas y limitaciones

✅ **Envuelve `JSON.parse` en un `try...catch`:** Si por algún motivo el contenido del almacenamiento se corrompe o es modificado externamente y no es un JSON válido, JSON.parse lanzará SyntaxError; capturar la excepción permite informar y recuperar un valor válido.

```javascript
const cargarAjustes = () => {
    try {
        const datos = localStorage.getItem("ajustes");
        return datos === null ? null : JSON.parse(datos);
    } catch (error) {
        console.error("Error al parsear los datos de almacenamiento:", error);
        return null;
    }
};
```

✅ **Verifica la existencia antes de usar un dato:** Recuerda que `.getItem()` devuelve `null` si la clave no existe. Siempre define valores por defecto.

❌ **No guardes información confidencial:** Nunca almacenes contraseñas, números de tarjetas de crédito o datos médicos en Web Storage. Cualquier script de JavaScript ejecutado en tu sitio (incluyendo librerías externas o ataques XSS) puede leer esta información fácilmente mediante `localStorage.getItem()`.

---

# Errores comunes

### ❌ Asumir que los booleanos o números regresan con su tipo original
Dado que todo se transforma a texto, el valor `"false"` o el número `"0"` se recuperan como strings. En JavaScript, cualquier string no vacío es evaluado como verdadero (*truthy*).

```javascript
localStorage.setItem("estaLogueado", false);

// ❌ ERROR: El string "false" evalúa como true en un condicional
if (localStorage.getItem("estaLogueado")) {
    console.log("¡Bienvenido!"); // Se ejecutará erróneamente
}
```

### ❌ Intentar guardar datos sin límite en dispositivos móviles (y no manejar `QuotaExceededError`)
Como referencia habitual, MDN documenta hasta 5 MiB para localStorage y 5 MiB para sessionStorage por origen; no se garantiza que todo ese espacio esté disponible. La cuota efectiva y el modo privado dependen del navegador. El acceso al getter puede lanzar SecurityError y setItem puede lanzar QuotaExceededError. No asumas que una escritura se guardó ni borres claves ajenas para liberar espacio. Envuelve siempre las escrituras críticas en `try...catch`:

```javascript
const guardarSeguro = (clave, valor) => {
    try {
        localStorage.setItem(clave, valor);
        return true; // La escritura no lanzó excepción.
    } catch (error) {
        if (error.name === "QuotaExceededError") {
            console.warn("Almacenamiento lleno. Libera únicamente datos propios o permite seguir en memoria.");
        } else {
            console.error("Error de almacenamiento:", error);
        }
        return false; // No se debe anunciar una persistencia fallida.
    }
};
```

---

# Ejercicios

## Nivel 1
Escribe un script que guarde una clave de prueba llamada `token` (valor ficticio; nunca un token de autenticación real) con el valor `"xyz123"` en el `sessionStorage`. Luego, recupera dicho valor, muéstralo en la consola del navegador y finalmente elimínalo de forma selectiva sin borrar el resto de elementos del almacenamiento.

## Nivel 2
Crea una función llamada `guardarHistorial` que reciba un array de strings (por ejemplo, búsquedas recientes de un usuario). La función debe almacenar dicho array en el `localStorage` de manera correcta bajo la clave `"busquedas"`. Crea también una función complementaria llamada `obtenerHistorial` que retorne el array original desde el almacenamiento (si no existe nada guardado, debe retornar un array vacío `[]`).

## Nivel 3 (Ejemplo de uso en producción: Sistema de Idioma)
Desarrolla un sistema básico para gestionar las preferencias de idioma de una aplicación web. Debes programar un objeto o conjunto de funciones que realicen lo siguiente:
1. Una función `cambiarIdioma(nuevoIdioma)` que guarde la preferencia en `localStorage`.
2. Una función `inicializarIdioma()` que verifique si ya existe un idioma guardado previamente por el usuario. Si existe, debe retornarlo; si no existe, debe guardar y retornar por defecto el idioma `"es"` (Español).

---

# Solucionario paso a paso

## Solución Nivel 1: Uso de SessionStorage

```javascript
// 1. Guardamos un valor ficticio en la sesión de prueba
sessionStorage.setItem("token", "xyz123");

// 2. Recuperamos el valor y lo imprimimos
const miToken = sessionStorage.getItem("token");
console.log("El token recuperado es:", miToken); // Imprime: xyz123

// 3. Eliminamos el token de forma específica
sessionStorage.removeItem("token");
```

## Solución Nivel 2: Guardar y recuperar Estructuras Complejas (Arrays)

```javascript
const guardarHistorial = (listaBusquedas) => {
    // Convertimos el array a una cadena JSON texto plano
    const arraySerializado = JSON.stringify(listaBusquedas);
    localStorage.setItem("busquedas", arraySerializado);
};

const obtenerHistorial = () => {
    // Acceder a Storage también puede fallar; incluye la lectura en el try.
    try {
        const datosRaw = localStorage.getItem("busquedas");

        // Si datosRaw es null (no existe la clave), retornamos el array vacío [].
        if (datosRaw === null) {
            return [];
        }

        // Convertimos la cadena de texto de vuelta a un array de JavaScript
        const datos = JSON.parse(datosRaw);
        // JSON válido no implica esquema válido. Solo se admiten arrays de textos.
        return Array.isArray(datos) && datos.every(x => typeof x === "string") ? datos : [];
    } catch (error) {
        console.error("Historial corrupto, usando respaldo sin borrar...", error);
        return [];
    }
};

// Pruebas:
guardarHistorial(["cursos js", "fetch api", "flexbox css"]);
console.log(obtenerHistorial()); // Imprime: ["cursos js", "fetch api", "flexbox css"]
```

## Solución Nivel 3: Sistema de Preferencia de Idioma

```javascript
// Llave de configuración global
const IDIOMA_KEY = "app_lang";

/**
 * Guarda una preferencia no sensible sin prometer permanencia
 */
const cambiarIdioma = (nuevoIdioma) => {
    // Rechaza idiomas sin traducciones conocidas.
    if (nuevoIdioma !== "es" && nuevoIdioma !== "en") throw new RangeError("Idioma no admitido");
    localStorage.setItem(IDIOMA_KEY, nuevoIdioma);
    console.log(`Idioma cambiado con éxito a: ${nuevoIdioma}`);
    
    // Aquí se ejecutaría la lógica para renderizar los textos de la interfaz (i18n)
};

/**
 * Determina el idioma inicial al cargar la aplicación
 */
const inicializarIdioma = () => {
    const idiomaGuardado = localStorage.getItem(IDIOMA_KEY);

    if (idiomaGuardado === "es" || idiomaGuardado === "en") {
        console.log(`Idioma cargado desde la configuración del usuario: ${idiomaGuardado}`);
        return idiomaGuardado;
    }

    // Configuración por defecto si el usuario entra por primera vez
    const idiomaPorDefecto = "es";
    localStorage.setItem(IDIOMA_KEY, idiomaPorDefecto);
    console.log(`Primera visita. Configurando idioma por defecto: ${idiomaPorDefecto}`);
    return idiomaPorDefecto;
};

// --- Ejemplo de flujo de ejecución al iniciar la App ---
const idiomaActual = inicializarIdioma(); // Imprime: "Primera visita..." y guarda "es"

// El usuario decide cambiar el idioma en la interfaz a inglés
cambiarIdioma("en"); // Imprime: "Idioma cambiado con éxito a: en"

// Si el usuario refresca la pantalla o vuelve días después:
const idiomaAlRecargar = inicializarIdioma(); // Imprime: "Idioma cargado desde la configuración del usuario: en"
```

---

# Resumen

* **`localStorage`** no impone fecha de expiración, mientras que **`sessionStorage`** se vincula a la sesión de pestaña. Ambos pueden perderse; no son una copia de seguridad.
* Los métodos fundamentales son idénticos para ambos componentes: `.setItem()`, `.getItem()`, `.removeItem()` y `.clear()`.
* **Web Storage solo entiende strings**. El uso de `JSON.stringify()` y `JSON.parse()` es indispensable para manipular objetos y arrays sin corromperlos.
* Por motivos de **seguridad**, nunca debe utilizarse para almacenar credenciales críticas, tokens vulnerables a robo de identidad o información sensible de los usuarios.


---

# Conceptos Complementarios: Sincronización entre Pestañas (`evento storage`)

Cuando un usuario tiene abiertas dos pestañas del mismo sitio y cambia el tema o cierra sesión en una de ellas, la otra pestaña puede reaccionar en vivo escuchando el evento **`storage`** en `window`:

```javascript
window.addEventListener("storage", (e) => {
    console.log("Clave modificada:", e.key);
    console.log("Valor anterior:", e.oldValue, "-> Nuevo:", e.newValue);
});
```
*(Nota: El evento `storage` se dispara en otros documentos que comparten esa área, no en quien efectuó el cambio. Para sessionStorage se limita a la misma sesión, por ejemplo iframes del mismo origen. Cambiar al mismo valor no emite evento. En removeItem, newValue es null; con clear, key, oldValue y newValue son null. Lee storageArea y key antes de reaccionar; no retransmitas el cambio en bucle.).*

---

# Hoja de Trucos (Cheatsheet)

| Método / Propiedad | Descripción |
| :--- | :--- |
| `localStorage.setItem(k, v)` | Guarda un par de cadenas; puede fallar |
| `localStorage.getItem(k)` | Recupera el valor o `null` si no existe |
| `localStorage.removeItem(k)` | Elimina una clave específica |
| `localStorage.clear()` | Borra todas las claves del área; jamás en un origen compartido |
| `JSON.stringify` / `JSON.parse` | Necesarios para guardar objetos y arreglos |
| `window.addEventListener("storage", ...)` | Sincroniza cambios de `localStorage` entre otras pestañas abiertas |

## Práctica de diagnóstico

**Prerrequisitos.** JSON y Window.

Guarda false en localStorage y evalúa el valor recuperado como condición.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La cadena "false" es verdadera en contexto booleano. Recupera el booleano con JSON.parse.


## Laboratorio paso a paso: pares reales, recarga, errores y sincronización

En una carpeta nueva, abre este archivo con Live Server en un **puerto de prueba distinto**. No se requiere conexión externa, npm ni base de datos. Abre otra pestaña con la misma URL. El archivo tiene HTML y JavaScript únicamente como ejemplo autocontenido; el curso mantiene sus recursos activos centralizados.

```html
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Prueba de preferencias</title>
<label for="tema">Tema</label>
<select id="tema"><option value="claro">Claro</option><option value="oscuro">Oscuro</option></select>
<button id="guardar" type="button">Guardar</button>
<button id="borrar" type="button">Eliminar preferencia</button>
<p id="estado" role="status"></p>
<script>
  // Una clave de práctica; permite borrar selectivamente.
  const clave = "curso.practica.m49.tema";
  const control = document.getElementById("tema");
  const estado = document.getElementById("estado");
  // Valida los valores antes de mostrarlos o emplearlos en la interfaz.
  function restaurar() {
    try {
      const crudo = localStorage.getItem(clave);
      const valido = crudo === "claro" || crudo === "oscuro";
      control.value = valido ? crudo : "claro";
      estado.textContent = valido ? "Leído: " + crudo : "Sin preferencia válida";
    } catch (error) {
      estado.textContent = "No se pudo leer: " + error.name;
    }
  }
  document.getElementById("guardar").addEventListener("click", () => {
    try {
      localStorage.setItem(clave, control.value);
      restaurar(); // No esperamos un evento storage en quien escribe.
    } catch (error) {
      estado.textContent = "No guardado: " + error.name;
    }
  });
  document.getElementById("borrar").addEventListener("click", () => {
    try {
      localStorage.removeItem(clave);
      restaurar();
    } catch (error) {
      estado.textContent = "No eliminado: " + error.name;
    }
  });
  // Otros documentos que comparten el área pueden actualizar sus controles.
  window.addEventListener("storage", evento => {
    if (evento.storageArea === localStorage && (evento.key === clave || evento.key === null)) restaurar();
  });
  restaurar();
</script>
</html>
```

1. En A elige oscuro y guarda. A debe indicar "Leído: oscuro"; B debe actualizar su selector. Recarga A: el valor persiste. Cambia a claro desde B: se sincroniza A.
2. Abre DevTools de la página de prueba, inspecciona esa clave y modifica su valor a `desconocido`. Recarga: el selector vuelve a claro, pero el texto explica que no hay preferencia válida.
3. Crea otra clave de prueba, luego pulsa Eliminar preferencia. Solo se elimina la clave del tema; la segunda permanece. B muestra "Sin preferencia válida".
4. En el origen de pruebas utiliza `sessionStorage.setItem("curso.practica.m49.paso", "2")` en A y recarga. La misma pestaña conserva el valor. Abre una nueva pestaña escribiendo la URL (sin opener): verifica que su sessionStorage no contiene esa clave. No confundas una sesión restaurada con una nueva.
5. Si una política impide guardar, la interfaz debe informar "No guardado" y no afirmar que persistió. No fuerces el almacenamiento lleno ni borres datos reales para provocar el error.

**Evidencias:** anota origen, claves, estado antes/después de recargar, estado en B, retorno null después de eliminar, y el comportamiento de la clave ajena. Comprueba con teclado la selección y los botones. El editor de la lección no puede acreditar las recargas o el evento nativo.

## Reto autónomo y cuatro niveles de ayuda

Construye una lista de búsquedas versionada con un máximo de diez entradas de texto, guardada bajo una clave propia. Debe restaurarse al recargar, rechazar JSON de forma incorrecta sin borrar datos automáticamente, funcionar en memoria si falla una escritura (avisa al usuario) y permitir borrar únicamente su clave. No guardes búsquedas sensibles.

1. **Conceptual:** los datos son cadenas, y guardar no implica validar; separa estado de la UI y persistencia.
2. **API:** usa getItem, JSON.parse, Array.isArray, every, setItem, removeItem y try/catch; selecciona las últimas diez entradas.
3. **Procedimiento:** valida el esquema al leer; al agregar, recorta la lista, intenta guardar y actualiza el estado aunque falle. Diferencia aviso persistido vs. temporal.
4. **Solución razonada (núcleo, sin depender de la UI):**

```javascript
function crearHistorial(storage, clave) {
    let lista = [];
    function cargar() {
        try {
            const crudo = storage.getItem(clave);
            const datos = crudo === null ? { version: 1, items: [] } : JSON.parse(crudo);
            if (datos?.version !== 1 || !Array.isArray(datos.items) ||
                !datos.items.every(x => typeof x === "string")) throw new Error("Esquema inválido");
            lista = datos.items.slice(-10);
            return { items: [...lista], estado: "leído" };
        } catch {
            lista = [];
            return { items: [], estado: "respaldo" };
        }
    }
    function agregar(texto) {
        if (typeof texto !== "string" || !texto.trim()) throw new TypeError("Texto requerido");
        lista = [...lista, texto.trim()].slice(-10);
        // Conserva el estado en memoria aun si se deniega la persistencia.
        try {
            storage.setItem(clave, JSON.stringify({ version: 1, items: lista }));
            return { items: [...lista], estado: "persistido" };
        } catch {
            return { items: [...lista], estado: "temporal" };
        }
    }
    function borrar() {
        try {
            storage.removeItem(clave);
            lista = [];
            return { items: [], estado: "eliminado" };
        } catch {
            return { items: [...lista], estado: "no eliminado" };
        }
    }
    return { cargar, agregar, borrar };
}
```

En navegador inicializa el objeto dentro de try/catch al obtener localStorage (el propio getter podría fallar). En el modelo del editor usa una instancia; enlaza el estado a textContent. La operación lectura-modificación-escritura no es una transacción multi-pestaña: si dos documentos modifican simultáneamente, la última escritura puede sobrescribir otra. Para datos que necesitan transacciones considera IndexedDB (módulo 51).

## Evaluación de comprensión y diagnóstico

- ¿Por qué getItem de una clave ausente da null y el valor guardado vacío da ""? ¿Qué devuelve Boolean("false")?
- ¿Por qué dos rutas GitHub Pages pueden compartir Storage? ¿Qué ocurriría al cambiar puerto?
- Predice qué documentos reciben storage tras setItem con el mismo valor, removeItem y clear.
- Explica cómo comprobar el tipo de un JSON válido que no tiene la estructura esperada y cómo recuperar ante una cuota agotada.
- Justifica elegir sessionStorage para un borrador de pestaña, localStorage para tema, IndexedDB para datos grandes y cookies adecuadamente configuradas para sesión de servidor. La elección no convierte Storage en autenticación segura.

**Criterio:** demuestra las predicciones con el laboratorio, reconstruye el reto sin copiar la solución, prueba datos faltantes, corruptos, esquema incorrecto y error de escritura. No se acredita dominio por visitar la presentación.

## Referencias oficiales

- [HTML Living Standard · Web storage](https://html.spec.whatwg.org/multipage/webstorage.html)
- [MDN · Web Storage API](https://developer.mozilla.org/es/docs/Web/API/Web_Storage_API)
- [MDN · Storage](https://developer.mozilla.org/en-US/docs/Web/API/Storage)
- [MDN · Window: sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)
- [MDN · Window: storage event](https://developer.mozilla.org/en-US/docs/Web/API/Window/storage_event)
- [MDN · Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)
