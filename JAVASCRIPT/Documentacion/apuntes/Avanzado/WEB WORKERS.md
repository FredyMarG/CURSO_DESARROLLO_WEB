# GUÍA COMPLETA — API de Web Workers en JavaScript

> **Nivel:** Avanzado (M55; requiere fundamentos de JavaScript y DOM)  
> **Objetivo:** Dominar la API nativa de **Web Workers** en JavaScript para ejecutar tareas pesadas en hilos secundarios en segundo plano sin bloquear el hilo principal (*Main Thread*), comprender los tipos de workers, la comunicación bidireccional mediante mensajes (`postMessage` y `onmessage`), el ciclo de vida y las restricciones de seguridad (*Same-Origin*).

---

# ¿Qué son los Web Workers?

Cada contexto de JavaScript tiene su propia ejecución. En la página, las tareas largas en el hilo principal pueden retrasar el procesamiento de eventos y la actualización visual. No toda animación depende necesariamente de ese hilo.

Cuando ejecutas una operación muy costosa (como procesar un archivo CSV gigante, aplicar filtros a una imagen o realizar cálculos complejos), la tarea puede mantener ocupado el hilo principal e impedir que atienda otros eventos a tiempo.

La **API de Web Workers** resuelve este problema permitiendo ejecutar JavaScript en contextos separados. El navegador y el sistema planifican el trabajo; no se garantiza otro núcleo ni fluidez permanente. Crear y comunicar workers también cuesta tiempo y memoria.

---

# Tipos de Web Workers

Dentro del ecosistema web existen distintas variantes según su alcance y propósito:

### 1. Dedicated Worker (Worker Dedicado)
* Es el tipo más común. Tiene un canal dedicado con el contexto que lo creó.
* Solo puede comunicarse con el contexto padre que lo instanció. Termina cuando deja de estar asociado a sus propietarios; para tareas puntuales, termina explícitamente.

### 2. Service Worker
* Actúa como un proxy programable entre la aplicación web, el navegador y la red.
* Intercepta peticiones HTTP (`fetch`), gestiona cachés para funcionamiento *offline* (PWAs) y recibe notificaciones *push* en segundo plano incluso cuando la pestaña está cerrada.

### 3. Shared Worker (Worker Compartido)
* Permite conectar contextos compatibles del mismo origen mediante puertos. Comprueba soporte antes de usarlo.

### Interfaz común: AbstractWorker (no es otro tipo de Worker)
* No es un worker que se instancie directamente, sino la interfaz abstracta base de la cual heredan propiedades y eventos comunes (como `onerror`) tanto `Worker` (Dedicated) como `SharedWorker` (workers compartidos entre múltiples pestañas del mismo origen).

---

# Dedicated Worker: El constructor `Worker()`

Para crear un trabajador dedicado, se utiliza el constructor global **`new Worker(url, options)`**, pasando como primer argumento obligatorio la ruta del archivo JavaScript que se ejecutará en el hilo secundario.

```javascript
// En el archivo principal (main.js)
const miWorker = new Worker("doble.js");
```

> **Importante:** El código del worker debe residir en un archivo separado (o crearse dinámicamente mediante un `Blob`), ya que cada ejecución tiene su propio ámbito global.

---

# El parámetro `options`

El segundo argumento del constructor `new Worker(url, options)` es un objeto opcional que permite configurar cómo el navegador debe cargar e identificar el script del worker:

```javascript
// Variante del constructor (ejecutar en lugar del ejemplo anterior).
const miWorker = new Worker("doble.js", {
    type: "module",
    credentials: "same-origin",
    name: "procesador-datos"
});
```

* **`type`:** Define el tipo de script a ejecutar. Puede ser `"classic"` (por defecto, script tradicional) o `"module"` (permite utilizar `import` y `export` nativos de ES Modules dentro del worker).
* **`credentials`:** Indica si el navegador debe enviar credenciales (cookies o cabeceras de autorización) al descargar el archivo del worker cuando `type` es `"module"`. Sus valores posibles son `"omit"`, `"same-origin"` o `"include"`.
* **`name`:** Asigna un nombre identificativo legible al `DedicatedWorkerGlobalScope` (accesible dentro del worker mediante `self.name`), muy útil para depurar en las DevTools cuando tienes varios workers activos.

---

# Comunicación bidireccional: `postMessage()` y `onmessage`

Dado que el hilo principal y el Web Worker viven en entornos aislados y **no comparten variables globales**, el mecanismo habitual es el intercambio de mensajes. La clonación estructurada admite más que JSON (por ejemplo Map y referencias cíclicas); ciertos objetos se transfieren. La memoria compartida mediante SharedArrayBuffer requiere condiciones adicionales y queda como ampliación.

### 📤 Enviar datos: `postMessage(datos)`
Este método serializa el dato (usando el *Structured Clone Algorithm*) y lo envía al otro extremo. Funciona tanto desde `main.js` hacia `worker.js` como en sentido inverso.

```javascript
// Desde main.js hacia el worker
// Ejemplo separado: usa doble.js y registra el receptor antes de enviar.
miWorker.onmessage = (e) => { console.log(e.data); miWorker.terminate(); };
miWorker.postMessage({ accion: "calcular", limite: 10000000 });
```

### 📥 Recibir datos: Evento `onmessage` (o `addEventListener("message")`)
Se dispara cada vez que llega un mensaje desde el otro hilo. La información enviada se encuentra dentro de la propiedad **`e.data`**.

```javascript
// Dentro de doble.js (ejemplo independiente del laboratorio de sumas)
self.onmessage = (e) => {
    const { accion, limite } = e.data;
    
    if (accion === "calcular") {
        const resultado = limite * 2;
        // Enviamos la respuesta de vuelta al hilo principal
        self.postMessage(resultado);
    }
};
```

El siguiente receptor es una alternativa al anterior: define uno solo antes de enviar.

```javascript
// De vuelta en main.js
miWorker.onmessage = (e) => {
    console.log("Respuesta recibida del worker:", e.data);
    miWorker.terminate();
};
```

---

# Finalización del ciclo de vida: `terminate()`

Los Web Workers consumen memoria y recursos de CPU del sistema operativo mientras están activos. Cuando ya no los necesitas, debes detenerlos explícitamente:

### 1. Desde el hilo principal: `worker.terminate()`
Detiene de inmediato la ejecución del worker sin esperar a que termine lo que estaba haciendo. Una vez terminado, no puede reutilizarse.

```javascript
// Detener el worker desde main.js
miWorker.terminate();
console.log("Worker finalizado por el hilo principal.");
```

### 2. Desde el interior del propio worker: `self.close()`
El propio script del worker puede finalizar su propia ejecución tras completar su tarea.

```javascript
// Dentro de worker.js
self.postMessage("Tarea completada");
self.close(); // Se cierra a sí mismo
```

---

# Política de Origen Cruzado (*Same-Origin Policy*)

Por razones estrictas de seguridad, los Web Workers están sujetos a la **Política del Mismo Origen (*Same-Origin Policy*)**:

1. **Mismo protocolo, dominio y puerto:** El archivo JavaScript del worker (`worker.js`) **debe cargarse desde exactamente el mismo origen** (`https://midominio.com`) que la página principal que lo invoca. Intentar instanciar un worker directamente desde una URL externa (CDN o dominio distinto) lanzará un error de seguridad (`SecurityError`).
2. **Protocolo `file://`:** la carga de un archivo Worker externo puede estar bloqueada por el navegador. Usa un servidor HTTP local para la práctica reproducible; el laboratorio intenta un Blob local cuando se abre desde disco, sin garantizar soporte de todas las políticas.
3. **Sin acceso al DOM ni a `window`:** Dentro de un Web Worker **no existen** `document`, `window` ni `parent`. El worker no puede manipular etiquetas HTML directamente; solo puede procesar datos y enviar los resultados al hilo principal para que este actualice la interfaz.

---

# Analogías del mundo real

### 1. El Chef Principal y el Ayudante de Cocina (`Main Thread` y `Worker`) 👨‍🍳
* El **hilo principal** es el chef que atiende directamente a los clientes en la barra y emplata los pedidos (la interfaz de usuario).
* Si llega un pedido que requiere picar 50 kilos de cebolla, el chef no se pone a hacerlo él mismo porque dejaría de atender a los clientes y el restaurante se paralizaría. En su lugar, le pasa las cebollas por la ventanilla (`postMessage`) a un **ayudante en la cocina trasera (`Dedicated Worker`)**.
* El ayudante pica todo sin interrumpir el servicio y, cuando termina, devuelve el recipiente listo por la ventanilla (`onmessage`).

### 2. La Oficina de Correo Neumático (`postMessage` / `onmessage`) 📬
* El hilo principal y el worker están en habitaciones separadas sin contacto visual. Para comunicarse, meten documentos en cápsulas y las envían por un tubo neumático (`postMessage`). Al otro lado, suena una campana cuando cae la cápsula (`onmessage`) y extraen el contenido (`e.data`).

---

# Diagrama de flujo del ciclo de comunicación

```
   [ Hilo Principal (main.js) ]                  [ Hilo Secundario (worker.js) ]
                │                                               │
   new Worker("worker.js", options) ───────────────────────────►│ (Se crea e inicia el hilo)
                │                                               │
   worker.postMessage(datos) ──────────────────────────────────►│ (Envía carga de trabajo)
                │                                               │
   ( La UI sigue fluida y                                  self.onmessage(e)
     respondiendo a clics )                                     │
                │                                       [ Procesa datos pesados ]
                │                                               │
   worker.onmessage(e) ◄────────────────────────────────── self.postMessage(resultado)
                │                                               │
   [ Actualiza el DOM con e.data ]                              │
                │                                               │
   worker.terminate() ─────────────────────────────────────────►✕ (Hilo destruido y memoria liberada)
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Usa el algoritmo de clonación estructurada con cuidado:** `postMessage()` copia los datos enviados. Si transfieres objetos gigantescos de cientos de megabytes, considera usar **Transferable Objects** (como `ArrayBuffer`) para ceder la propiedad de la memoria sin clonar el bloque transferido; mide el tiempo total si necesitas comparar rendimiento.
* **Maneja siempre los errores con `onerror`:** Registra `miWorker.onerror = (err) => console.error(err.message)` en el hilo principal para capturar fallos de sintaxis o excepciones ocurridas dentro del hilo secundario.
* **Termina workers temporales:** Si creas un worker para una única exportación o cálculo puntual, llama a `worker.terminate()` al recibir la respuesta para liberar RAM.

### ❌ Errores Comunes
* **Intentar usar `document.getElementById()` dentro del worker:** Provocará un `ReferenceError: document is not defined`. Toda modificación visual debe ocurrir en el hilo principal tras recibir `onmessage`.
* **Abrir el proyecto sin servidor local (`file://`):** Puede impedir cargar el script Worker. Usa `localhost`; no necesitas un framework ni instalar paquetes para esta práctica.
* **Crear demasiados workers simultáneos:** Cada worker tiene un contexto de ejecución y consume recursos; crear decenas de ellos degradará el rendimiento del dispositivo.

---

# Proyecto Integrador: Cálculo Pesado sin Congelar la UI

**Prerrequisitos:** eventos y DOM, funciones, objetos, excepciones, promesas, enteros seguros y scripts separados. No se requiere Express, Node.js como runtime del navegador ni paquetes externos.

**Objetivos:** crear un Dedicated Worker, predecir y validar el resultado, distinguir envío/recepción/errores, cancelar una ejecución, comparar copia/transferencia y separar manipulación del DOM de cálculo.

## Proyecto guiado: calculadora dedicada

1. Abre el laboratorio del módulo por HTTP local (por ejemplo, `python -m http.server 8000` desde la raíz si tienes Python). Cada archivo es del mismo origen; no se necesita Internet. En el modo `file://` se intenta el Blob local sujeto a las políticas del navegador.
2. Predice la suma de 0 a n−1 con n=5: 10. Prueba n=0, 1, 5 y 1000 (499500).
3. Prueba varias veces 10 000 000, el contador de UI y Cancelar. Un cálculo puede concluir antes de otro clic; inicia y cancela antes de recibir la respuesta. El tiempo incluye arranque y mensajería, no prueba que otro núcleo se usó.
4. Intenta -1, vacío y 10000001. Debe informar error sin lanzar trabajo. Si falla el constructor, la UI se recupera.

### Archivo worker.js (protocolo del módulo)
```javascript
/**
 * Protocolo del cálculo de M55, compartido por el Worker de archivo y el Blob local.
 */
"use strict";

// Recibe datos (no código) y devuelve un resultado o un error de validación.
function calcularSumaMensaje(datos) {
    // La entrada debe ser un entero seguro; el límite protege tiempo y precisión.
    const n = datos?.iteraciones;
    if (!Number.isSafeInteger(n) || n < 0 || n > 10_000_000) {
        return { ok: false, error: "Usa un entero entre 0 y 10000000." };
    }
    // Sumamos de 0 a n-1: con este límite todos los acumulados son enteros seguros.
    let suma = 0;
    for (let i = 0; i < n; i++) {
        suma += i; // Incorporamos únicamente el entero de esta iteración.
    }
    // El receptor identifica el tipo de mensaje y la carga que lo originó.
    return { ok: true, iteraciones: n, suma };
}

// Solo instalamos el receptor en el ámbito de un Worker, no en window.
if (typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope) {
    self.onmessage = (evento) => {
        // La clonación estructurada entrega la carga en evento.data.
        self.postMessage(calcularSumaMensaje(evento.data));
    };
}

// Permite comprobar el mismo cálculo en Node.js sin simular un hilo de navegador.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { calcularSumaMensaje };
}
```

### Interfaz y controlador mínimo reproducible

Crea dos archivos separados junto a worker.js. La primera versión deja el resultado en texto y recupera los controles al terminar.

```html
<label for="n">Iteraciones</label>
<input id="n" type="number" min="0" max="10000000" value="1000">
<button id="start">Calcular</button>
<button id="cancel" disabled>Cancelar</button>
<button id="test">Probar UI</button>
<p id="out" role="status">En espera</p>
<p id="clicks">0</p>
<script src="principal.js" defer></script>
```

```javascript
// principal.js: el DOM solo se modifica desde el hilo que lo posee.
const by = id => document.getElementById(id);
let active = null;
let clicks = 0;
by("test").onclick = () => by("clicks").textContent = String(++clicks);
function end(worker, text) {
    if (worker !== active) return; // Ignora respuestas tardías.
    active = null;
    worker.terminate();
    by("out").textContent = text;
    by("start").disabled = false;
    by("cancel").disabled = true;
}
by("start").onclick = () => {
    const n = by("n").valueAsNumber;
    if (active || !Number.isSafeInteger(n) || n < 0 || n > 10000000) {
        by("out").textContent = "Entrada inválida"; return;
    }
    try {
        const w = new Worker("worker.js");
        active = w;
        w.onmessage = e => end(w, e.data.ok ? String(e.data.suma) : e.data.error);
        w.onerror = e => { e.preventDefault(); end(w, "Error de ejecución"); };
        w.onmessageerror = () => end(w, "Error de recepción");
        by("start").disabled = true;
        by("cancel").disabled = false;
        by("out").textContent = "Calculando…";
        w.postMessage({ iteraciones: n });
    } catch (e) {
        if (active) end(active, e.message);
        else by("out").textContent = e.message;
    }
};
by("cancel").onclick = () => { if (active) end(active, "Cancelado"); };
window.addEventListener("pagehide", () => { if (active) end(active, "Descartado"); });
```

**Precisión:** el ejemplo histórico de 500 000 000 o 2 000 000 000 iteraciones no es un valor seguro para sumar con Number. La fórmula exacta para 500 millones es `500000000n * 499999999n / 2n` (BigInt), cuyo resultado supera `Number.MAX_SAFE_INTEGER`. No ejecutes millones o miles de millones de iteraciones solo para comprobar la fórmula.

## Proyecto semiguiado: lotes de registros

Adapta el protocolo para recibir un arreglo de enteros y devolver cuántos son pares. Empieza con [1,2,3,4,6] (3), vacío (0) y entrada inválida. Limita el tamaño. Conserva la cancelación y los mensajes de error.

- Pista conceptual: el DOM permanece en el principal.
- Pista de estrategia: valida el objeto recibido antes de recorrer.
- Pista de código: `const pares = datos.filter(n => n % 2 === 0).length`.
- Solución de referencia: si `Array.isArray(datos) && datos.length <= 10000 && datos.every(Number.isSafeInteger)`, responde `{ok:true, pares: datos.filter(n => n % 2 === 0).length}`; si no, `{ok:false,error:"Entrada inválida"}`. Verifica los tres casos.

## Proyecto autónomo: procesamiento de imagen o datos binarios

Propón un filtro de bytes sobre un ArrayBuffer pequeño. Envía una copia primero, luego transfiere el buffer; explica qué ocurre con byteLength en el emisor. Incluye límite, cancelación, error y salida visible por teclado. Compara exactitud con una entrada de 4 bytes (por ejemplo invierte [0, 127, 128, 255] a [255, 128, 127, 0]). No dependas de datos personales, archivos enormes ni servicios externos.

**Criterios de aceptación:** transformación correcta, ningún HTML dinámico con datos de mensajes, resultado y error anunciados, controles recuperados, transferencia verificable y explicación de por qué una medición no certifica rendimiento universal.

---

# Resumen técnico

* **Los Web Workers** permiten ejecutar código JavaScript en hilos secundarios paralelos para evitar bloquear el hilo principal (*Main Thread*) y mantener fluida la interfaz.
* **Los tipos principales** son Dedicated Worker, Shared Worker y Service Worker. AbstractWorker es una interfaz común.
* **El constructor `new Worker(url, options)`** acepta configuraciones clave mediante `options`: `type` (`"classic"` o `"module"`), `credentials` y `name`.
* **La comunicación habitual** se realiza mediante paso de mensajes usando **`postMessage()`** para enviar datos y el evento **`onmessage`** (`e.data`) para recibirlos.
* **El método `terminate()`** finaliza inmediatamente la ejecución del worker desde el hilo principal, liberando sus recursos del sistema.
* **Por seguridad (*Same-Origin*)**, el script del worker debe pertenecer al mismo origen que la página principal y no tiene acceso directo al DOM ni al objeto `window`.


---

# Conceptos Complementarios: Transferable Objects, `messageerror` y Blob Workers

### 1. Transferable Objects (`ArrayBuffer`)
Por defecto `postMessage(datos)` clona los datos. Si necesitas mover decenas de megabytes (audio, imágenes, buffers binarios) sin duplicar memoria RAM, transfiere la propiedad del buffer sin clonar el bloque (sin garantía de tiempo cero):
```javascript
const buffer = new ArrayBuffer(1024 * 1024 * 32); // 32 MB
worker.postMessage(buffer, [buffer]);
// Aquí buffer.byteLength ahora es 0 porque pertenece al Worker
```

### 2. Workers Dinámicos en Línea (`Blob` + `URL.createObjectURL`)
Permite crear un worker sin un archivo `.js` externo separado:
```javascript
const codigo = `self.onmessage = (e) => self.postMessage(e.data * 2);`;
const blob = new Blob([codigo], { type: "application/javascript" });
const url = URL.createObjectURL(blob);
try {
    const worker = new Worker(url);
    worker.onmessage = e => { console.log(e.data); worker.terminate(); };
    worker.onerror = e => { console.error(e.message); worker.terminate(); };
    worker.postMessage(12); // Resultado: 24.
} finally {
    URL.revokeObjectURL(url); // Libera la URL incluso si falla el constructor.
}
```

### 3. Errores de envío y recepción
Un valor no clonable (función o nodo DOM) puede lanzar `DataCloneError` **sincrónicamente** en `postMessage()`. Captúralo con `try/catch`. `messageerror` indica que el receptor no pudo deserializar un mensaje. `onerror` notifica fallos del Worker, incluyendo errores de carga o ejecución. Un rechazo no sustituye a otro.

### 4. `SharedWorker` vs `DedicatedWorker`
* **`DedicatedWorker` (`new Worker(...)`):** Exclusivo de la pestaña o script que lo creó. Su ciclo de vida depende del contexto propietario; termina explícitamente cuando ya no se necesite.
* **`SharedWorker` (`new SharedWorker(...)`):** Puede ser compartido simultáneamente por **múltiples pestañas, ventanas o iframes del mismo origen**. La comunicación se realiza a través de un puerto (`worker.port.postMessage()` y `worker.port.onmessage` tras llamar a `worker.port.start()`), y dentro del worker se escucha el evento `onconnect`.

```javascript
// En cualquier pestaña (main.js)
const shared = new SharedWorker("shared-worker.js");
shared.port.start();
shared.port.onmessage = (e) => { console.log("SharedWorker dice:", e.data); shared.port.close(); };
shared.port.postMessage("Hola desde una pestaña");
```

Archivo separado `shared-worker.js`, si el navegador admite SharedWorker:

```javascript
self.onconnect = e => {
    const port = e.ports[0]; // Canal de este cliente.
    port.onmessage = msg => port.postMessage(msg.data); // Eco de su mensaje.
};
```

---

# Ejercicios

## Nivel 1
Crea un Web Worker que reciba un número mediante `postMessage()` y devuelva su cuadrado (`n * n`) al hilo principal.

## Nivel 2
Configura un worker con `{ name: "validador-datos" }` que escuche errores mediante `worker.onerror` y se cierre a sí mismo desde su interior usando `self.close()` tras responder.

## Nivel 3
Implementa `ejecutarEnWorker(codigoWorker, datos)` con código fijo de confianza (nunca texto libre de usuarios), Blob temporal, Promise, límites y limpieza al resolver o rechazar.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
// En worker.js:
self.onmessage = (e) => self.postMessage(e.data * e.data);

// En main.js:
const w = new Worker("worker.js");
w.onmessage = (e) => { console.log("Cuadrado:", e.data); w.terminate(); };
w.onerror = () => w.terminate();
w.postMessage(12);
```

## Solución Nivel 2
```javascript
// En worker.js:
self.onmessage = (e) => {
    self.postMessage(`Procesado por ${self.name}: ${e.data}`);
    self.close();
};

// En main.js:
const w = new Worker("worker.js", { name: "validador-datos" });
w.onmessage = e => console.log(e.data); // "Procesado por validador-datos: OK"
w.onerror = (err) => { console.error(err.message); w.terminate(); };
w.postMessage("OK");
```

## Solución Nivel 3
```javascript
const ejecutarEnWorker = (codigoWorker, datos) => new Promise((resolve, reject) => {
    let url, worker, timer;
    const limpiar = () => {
        clearTimeout(timer);
        if (worker) worker.terminate();
        if (url) URL.revokeObjectURL(url);
    };
    const fallar = error => { limpiar(); reject(error); };
    try {
        url = URL.createObjectURL(new Blob([codigoWorker], { type: "application/javascript" }));
        worker = new Worker(url);
        worker.onmessage = e => { limpiar(); resolve(e.data); };
        worker.onerror = e => { e.preventDefault(); fallar(new Error(e.message)); };
        worker.onmessageerror = () => fallar(new Error("No se pudo deserializar"));
        timer = setTimeout(() => fallar(new Error("Tiempo agotado")), 5000);
        worker.postMessage(datos); // Captura DataCloneError si la carga no se puede clonar.
    } catch (e) { fallar(e); }
});
// Solo código constante conocido:
ejecutarEnWorker("self.onmessage = e => self.postMessage(e.data * 2);", 12)
    .then(console.log, console.error); // 24
```

---

# Hoja de Trucos (Cheatsheet)

| Elemento | Dónde se usa | Función |
| :--- | :--- | :--- |
| `new Worker(url, options)` | Main Thread | Crea hilo secundario (`type`, `credentials`, `name`) |
| `postMessage(data, [transfer])` | Ambos | Envía copia o transfiere `ArrayBuffer` |
| `onmessage` / `addEventListener` | Ambos | Recibe datos en `e.data` |
| `worker.terminate()` / `self.close()` | Main / Worker | Destruye el hilo y libera memoria |
| `worker.onerror` | Main Thread | Captura excepciones del hilo secundario |

## Ayudas de los ejercicios

- **Nivel 1:** piensa qué dato llega en `e.data`; prueba 12→144 y 0→0. Consulta el solucionario solo después de intentar. Termina al recibir la respuesta.
- **Nivel 2:** registra `onmessage` y `onerror` antes de enviar; verifica el nombre y añade un error de prueba en un archivo separado. La respuesta esperada es `Procesado por validador-datos: OK`.
- **Nivel 3:** separa la creación, el envío, el éxito y el fallo; concentra la limpieza en una función. Prueba 12→24, un código fijo que lanza Error y un dato función (DataCloneError). No ejecutes código suministrado por terceros.

## Referencias oficiales

- [Worker y opciones (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Worker/Worker), [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Worker/postMessage), [clonación estructurada](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Structured_clone_algorithm), [messageerror](https://developer.mozilla.org/en-US/docs/Web/API/Worker/messageerror_event), [terminate](https://developer.mozilla.org/en-US/docs/Web/API/Worker/terminate).

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — API de Web Workers en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Eventos y objetos.

Envía un objeto simple a un worker y modifica la copia.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El original conserva su valor. Comunica el resultado con postMessage. El editor del laboratorio propone además un Blob Worker de cuadrado a demanda (12 → 144), con aviso si el marco lo rechaza.

**Comprobación literal de diagnóstico (Node moderno o consola del navegador, sin Worker real):**

```javascript
const original = { datos: [1, 2] };
const copia = structuredClone(original);
copia.datos.push(3);
const buffer = new ArrayBuffer(4);
const recibido = structuredClone(buffer, { transfer: [buffer] });
console.log(original.datos.length, copia.datos.length, buffer.byteLength, recibido.byteLength); // 2 3 0 4
try { structuredClone(() => 1); } catch (e) { console.log(e.name); } // DataCloneError
```
La prueba verifica clonación y transferencia, no un hilo real. Repite a través de postMessage con el Worker de archivo y captura el error en el emisor.
