# GUÍA COMPLETA — API de Intersection Observer en JavaScript

> **Nivel:** Avanzado, M52. Prerrequisitos: M18 DOM, M19 eventos, M26 Screen y Scroll; para el ejercicio 26, M33 Promesas, M34 Async y await y M37 Fetch.  
> **Objetivos:** distinguir geometría, umbral y visibilidad perceptual; predecir muestras iniciales y cruces en ambos sentidos; observar varios objetivos, retirar observaciones, manejar ausencia de la API y justificar el uso de carga diferida respecto de una petición común.

---

# ¿Qué es y para qué sirve?

La API de **Intersection Observer** proporciona una forma asíncrona y altamente eficiente de observar los cambios en la intersección de un elemento objetivo (*target*) con un elemento ancestro o con el área visible principal del documento (*viewport*).

Escuchar `scroll` y medir geometría repetidamente puede aumentar el trabajo de layout. Intersection Observer entrega muestras asíncronas; no promete cero trabajo ni que el callback JS corra en otro hilo. Si necesitas coordenadas exactas en cada fotograma, compara con una medición acotada; esta API no sustituye todos los usos de scroll. 

**Principales casos de uso:**
* **Carga diferida (*Lazy Loading*):** Cargar imágenes, videos o componentes pesados únicamente cuando el usuario está a punto de verlos.
* **Scroll Infinito (*Infinite Scroll*):** Detectar cuándo el usuario llega al final de una lista para solicitar nuevos datos a una API.
* **Animaciones al hacer scroll:** Disparar transiciones CSS cuando una sección entra en pantalla.
* **Control de reproducción multimedia:** Pausar automáticamente un video cuando sale del campo de visión y reanudarlo al volver.

---

# El constructor `IntersectionObserver()`

Para utilizar esta API, primero se debe instanciar un objeto mediante el constructor `new IntersectionObserver()`. Este recibe dos argumentos: una función ejecutada cuando ocurre un cruce (`callback`) y un objeto opcional de reglas (`options`).

```javascript
// Sintaxis base del constructor
const observador = new IntersectionObserver(callback, options);
```

Una vez creada la instancia, se le indica qué elemento o elementos del DOM debe vigilar utilizando el método `.observe(elemento)`.

```javascript
const caja = document.getElementById("caja-objetivo");

// Iniciamos la vigilancia sobre el elemento
observador.observe(caja);
```

---

# Parámetros clave: `callback` y `options`

El funcionamiento del observador depende de la interacción entre su función de respuesta y sus reglas de configuración.

### 1. El `callback`
El navegador entrega observaciones asíncronas: una primera muestra y posteriores cambios de intervalo de umbral o de `isIntersecting`. El callback se ejecuta en el hilo principal; puede agrupar varias entradas y no promete una entrega por cada porcentaje intermedio. Recibe dos parámetros:
* **`entries`:** Un arreglo (*Array*) de objetos `IntersectionObserverEntry`. Cada objeto contiene información detallada sobre el estado de intersección de un elemento vigilado.
* **`observer`:** Una referencia a la propia instancia del observador que disparó la función (útil para dejar de observar desde adentro).

```javascript
const verificarVisibilidad = (entries, observer) => {
    entries.forEach(entry => {
        console.log("Elemento evaluado:", entry.target);
        console.log("Porcentaje visible:", entry.intersectionRatio);
    });
};
```

### 2. El objeto `options`
Es un objeto literal opcional que define las condiciones exactas bajo las cuales se invocará el `callback`. Si se omite, el navegador utiliza valores predeterminados basados en la ventana completa (*viewport*).

---

# La propiedad `isIntersecting`

Dentro de cada objeto `entry` recibido en el `callback`, la propiedad booleana **`isIntersecting`** es la más importante y utilizada en el desarrollo diario.

* **`true`:** El rectángulo del objetivo intersecta los límites de la raíz; el contacto de bordes también puede dar true con ratio cero.
* **`false`:** No hay intersección según esa muestra. Puede ser el estado inicial, no necesariamente una salida.

`intersectionRatio` expresa la fracción de área intersectada, no opacidad, oclusión o atención del usuario. Si el requisito es 20%, valida ambos `entry.isIntersecting` y `entry.intersectionRatio >= 0.2`.

> **Nota importante:** El `callback` se ejecuta **una vez al inicializar** la observación para reportar el estado actual del elemento, incluso si no ha ocurrido ningún movimiento de scroll. Por ello, validar `if (entry.isIntersecting)` es fundamental.

```javascript
const callback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }
    });
};
```

---

# Configurar `options`

El objeto `options` configura la geometría y los hitos de notificación; no garantiza el instante exacto del callback:

```javascript
const options = {
    root: null,           // Contenedor de referencia
    rootMargin: "0px",    // Margen de expansión o contracción
    threshold: 0.5        // Umbral de visibilidad (50%)
};
```

### 1. `root`
Define el elemento contenedor que actúa como marco de visión para comprobar la visibilidad del objetivo.
* **`null` (por defecto):** Utiliza el *viewport* completo de la ventana del navegador.
* **Elemento DOM:** Puede ser cualquier contenedor padre con desplazamiento interno (por ejemplo, `document.querySelector(".contenedor-scroll")`).

### 2. `rootMargin`
Admite de uno a cuatro valores en píxeles o porcentajes con el orden CSS (`"top right bottom left"`); los valores porcentuales se resuelven respecto al ancho de la raíz. Permite agrandar o encoger el cuadro delimitador del `root` antes de calcular las intersecciones.
* **Valores positivos (ej. `"200px"`):** Amplía el rectángulo de la raíz y puede anticipar la petición. No garantiza que termine antes de que el usuario vea el recurso.
* **Valores negativos (ej. `"-50px"`):** Contrae la zona de intersección; no cambia el tamaño del elemento ni del contenedor.

### 3. `threshold` (Umbral)
Define hitos de proporción, no un filtro para `isIntersecting`.
* **Número único (`0` a `1`):** `0` (por defecto) permite el contacto de bordes; `1` es el hito de área completa. Incluso con 1 se recibe la muestra inicial y cambios de intersección.
* **Arreglo de números (ej. `[0, 0.25, 0.5, 1]`):** los hitos ordenados determinan el intervalo de cada muestra. Un salto rápido puede atravesar varios sin una notificación por cada uno. El getter se llama `thresholds`, la opción `threshold`.

---

# Métodos de control del observador

La instancia creada expone métodos esenciales para gestionar el ciclo de vida de la observación y evitar fugas de memoria:

* **`observer.observe(target)`:** Añade un elemento a la lista de vigilancia.
* **`observer.unobserve(target)`:** Detiene la vigilancia de un elemento específico (muy usado cuando una imagen ya cargó y no necesita volver a evaluarse).
* **`observer.disconnect()`:** Detiene por completo la observación de **todos** los elementos asociados a esa instancia.

---

# Analogías del mundo real

### 1. El Sensor de Movimiento de una Puerta Automática 🚪
* **`IntersectionObserver`** es el sensor infrarrojo instalado encima de la puerta de un supermercado. No está preguntando cada milisegundo "¿hay alguien ahí?" (como haría el evento `scroll`), sino que sirve de analogía para la notificación programada de cambios; no describe un hilo ni consumo de CPU.
* **`rootMargin`** es el alcance de detección configurado en el sensor para que la puerta comience a abrirse unos metros **antes** de que choques contra el vidrio.

### 2. El Marco de una Fotografía (`root` y `threshold`) 🖼️
* **`root`** es el marco físico de madera.
* **`isIntersecting`** es `true` en el instante en que deslizas una foto detrás del marco y parte de ella asoma por el cristal. Si necesitas que encaje totalmente, exige ratio >= 1 junto con isIntersecting. Un threshold de 1 no redefine el booleano.

---

# Diagrama de flujo del ciclo de observación

```
   [ Elemento Objetivo en el DOM ]
                  │
                  ▼
   ( new IntersectionObserver(cb, opt) ) ──► Define reglas (root, rootMargin, threshold)
                  │
                  ▼
       ( observer.observe(el) )          ──► Programa la primera muestra
                  │
                  ▼
     ¿Estado inicial o cambio de intervalo/intersección?
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
    [ SÍ ]                [ NO ] ──► No se entrega otra entrada
        │
        ▼
   ( Ejecuta Callback )                  ──► Recibe array de 'entries'
        │
        ▼
   ¿entry.isIntersecting === true?
        │
        ├───────────────────┐
        ▼                   ▼
    [ TRUE ]            [ FALSE ] ──► No intersecta en esta muestra
        │
        ▼
  ( Aplica lógica / Carga recurso )
        │
        ▼
  ( observer.unobserve(entry.target) ) ──► Retira ese objetivo si es acción única
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Deja de observar elementos de un solo uso:** Si utilizas el observador para cargar una imagen o disparar una animación inicial, llama a `observer.unobserve(entry.target)` inmediatamente después de ejecutar la acción para liberar recursos.
* **Usa `rootMargin` positivo para *Lazy Loading*:** Configurar `"150px"` o `"200px"` puede anticipar la solicitud; contrasta tamaño, latencia y ritmo de desplazamiento.
* **Reutiliza una misma instancia:** Si tienes 50 tarjetas en pantalla con las mismas reglas, usa un solo `IntersectionObserver` y aplica `.observe()` a cada tarjeta en un bucle, en lugar de crear 50 instancias distintas.

### ❌ Errores Comunes
* **Olvidar validar `entry.isIntersecting`:** El callback puede entregar una muestra fuera de la raíz y varias dentro; valida el booleano, ratio cuando corresponda y el estado de la acción.
* **Usar `threshold: 1` en elementos muy altos:** Si un elemento mide `1200px` de alto y la pantalla del celular mide `800px`, puede no alcanzar el ratio 1, aunque seguirá recibiendo la muestra inicial y cambios de intersección.

---

# Ejemplo práctico: Lazy Loading de Imágenes

A continuación se presenta una implementación real donde las imágenes mantienen su ruta pesada oculta en un atributo `data-src` y solo se descargan cuando se acercan al área visible del usuario:

```html
<!-- Estructura HTML -->
<div class="galeria">
    <img class="lazy-img" width="640" height="360" data-src="foto-alta-calidad-1.jpg" alt="Paisaje 1">
    <img class="lazy-img" width="640" height="360" data-src="foto-alta-calidad-2.jpg" alt="Paisaje 2">
    <img class="lazy-img" width="640" height="360" data-src="foto-alta-calidad-3.jpg" alt="Paisaje 3">
</div>
```

```javascript
// Lógica de JavaScript Moderno
const imagenes = document.querySelectorAll(".lazy-img");

// 1. Configuramos las opciones: precargar 150px antes de entrar en pantalla
const opcionesObservador = {
    root: null,
    rootMargin: "0px 0px 150px 0px",
    threshold: 0.1
};

// 2. Definimos el callback de intersección
const cargarImagen = (entries, observer) => {
    entries.forEach(entry => {
        // Exige la regla del 10% dentro de la raíz ampliada.
        if (!entry.isIntersecting || entry.intersectionRatio < 0.1) return;

        const img = entry.target;
        
        // Transferimos la URL real desde data-src hacia src
        // Registrar eventos antes de asignar src.
        // Asignar src inicia una solicitud; no afirma que se haya descargado.
        img.addEventListener("load", () => img.classList.add("cargada"), { once: true });
        img.addEventListener("error", () => img.alt += " (no se pudo cargar)", { once: true });
        img.src = img.dataset.src;

        // Detenemos la observación de esta imagen porque ya cumplió su objetivo
        observer.unobserve(img);
    });
};

// 3. Instanciamos y activamos el observador
if ("IntersectionObserver" in window) {
    const observadorImagenes = new IntersectionObserver(cargarImagen, opcionesObservador);
    imagenes.forEach(imagen => observadorImagenes.observe(imagen));
} else {
    // Fallback sin observador: preferir contenido disponible.
    imagenes.forEach(img => { img.src = img.dataset.src; });
}
```

---

# Resumen técnico

* **`IntersectionObserver`** evita algunos cálculos manuales de scroll mediante notificaciones de geometría; no mide visibilidad perceptual ni reemplaza mediciones continuas.
* **El constructor** requiere una función `callback(entries, observer)` y acepta un objeto opcional `options` (`root`, `rootMargin`, `threshold`).
* **La propiedad `entry.isIntersecting`** devuelve un booleano (`true` o `false`) que informa intersección geométrica, incluso en bordes, sin implicar cumplimiento de un umbral.
* **La gestión de memoria** se optimiza invocando `observer.unobserve(target)` una vez completadas tareas de un solo disparo como la carga diferida de recursos.


---

# Conceptos Complementarios: Scroll Infinito y Control de Video

### 1. Scroll Infinito con Elemento Centinela
En lugar de observar cada tarjeta individualmente, puedes colocar un `<div id="centinela"></div>` al final de la lista: cuando entra en pantalla, solicitas el siguiente lote a tu API.
```javascript
// Esquema: cargarSiguientePagina y cargando pertenecen a la aplicación (ver ejercicio 26).
const centinela = document.getElementById("centinela");
const ioScroll = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting) && !cargando) cargarSiguientePagina(); // La función debe mantener el bloqueo hasta terminar.
}, { rootMargin: "200px" });

ioScroll.observe(centinela);
```

### 2. Reproducción y Pausa Automática de Video
```javascript
const ioVideo = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.6) entry.target.pause();
        // Reanuda solo tras una decisión explícita del usuario; play() devuelve una promesa.
    });
}, { threshold: 0.6 });
```

---

# Ejercicios

## Nivel 1
Crea un `IntersectionObserver` que observe una caja `#caja` y muestre en consola `"¡Caja visible!"` únicamente cuando `entry.isIntersecting` sea `true`.

## Nivel 2
Configura un observador con `threshold: [0, 0.5, 1]` que imprima el porcentaje visible redondeado (`Math.round(entry.intersectionRatio * 100) + "%"`) cada vez que el elemento cruce uno de esos hitos.

## Nivel 3
Implementa un observador de animaciones de un solo disparo para todas las tarjetas `.card-animada`: al entrar al menos un `20%` (`threshold: 0.2`), añade la clase `"aparecer"` y llama a `observer.unobserve(entry.target)`.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
const io = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) console.log("¡Caja intersecta!");
});
io.observe(document.getElementById("caja"));
```

## Solución Nivel 2
```javascript
const ioPorcentaje = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
        console.log(`Visible: ${Math.round(e.intersectionRatio * 100)}%`);
    });
}, { threshold: [0, 0.5, 1] });
```

## Solución Nivel 3
```javascript
const ioAnimar = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.2) return;
        entry.target.classList.add("aparecer");
        observer.unobserve(entry.target);
    });
}, { threshold: 0.2 });

document.querySelectorAll(".card-animada").forEach((card) => ioAnimar.observe(card));
```

---

# Hoja de Trucos (Cheatsheet)

| Opción / Propiedad | Tipo | Uso Principal |
| :--- | :--- | :--- |
| `root` | Element \| null | Contenedor marco (`null` = viewport completo) |
| `rootMargin` | String | Margen CSS (`"150px"` precarga antes de entrar) |
| `threshold` | Number \| Array | Hitos de proporción (`0` a `1`) |
| `entry.isIntersecting` | Boolean | Estado geométrico; no equivale a superar el umbral |
| `observer.unobserve(el)` | Método | Libera un elemento tras una acción única |

## Referencias oficiales

- [MDN: Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).
- [MDN: observe() y primera notificación](https://developer.mozilla.org/en-US/docs/Web/API/IntersectionObserver/observe).
- [W3C: Intersection Observer](https://www.w3.org/TR/intersection-observer/), incluidas las reglas de contacto de bordes, proporción y cambios de índice de umbral.

## Práctica de diagnóstico

**Prerrequisitos.** DOM y eventos.

Observa un elemento fuera del área visible al iniciar.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La primera notificación puede indicar isIntersecting falso. Compruébalo antes de cargar.

## Laboratorio reproducible: marco, objetivo y proporción

1. Abre [M52 en el curso](../../../Avanzado/19.%20Intersection%20Observer/index.html) y la práctica del observador nativo. Predice qué reportarán los objetivos antes de desplazarte. No confundas el estado inicial con una salida.
2. Usa Tab para llegar al marco desplazable y las flechas para recorrerlo. Selecciona umbrales 0, 0.5, 1 y el arreglo. Compara el ratio y el booleano en el registro, no solo el color.
3. Compara rootMargin 0px, +40px y -40px. ¿Cambia el tamaño real del marco o solo los límites de detección? Limpia el registro y vuelve al inicio. El editor incluye un marco autónomo; no necesita red.
4. Para practicar carga progresiva con archivos locales, abre [ejercicio 26](../../../Ejercicios/Avanzado/Intersection%20Objects%20Lazyload/index.html) mediante servidor HTTP local. El JSON completo se recibe una vez; solo se difiere la creación de tarjetas, no la descarga de páginas de un servidor remoto.

**Reto de diagnóstico:** con ratio 0.1 e isIntersecting verdadero, ¿puedes activar una regla de 20%? ¿El modelo Node demuestra el cálculo geométrico? ¿Qué sucede si el GET falla?
**Pista 1:** separa medición, regla de negocio y acción.
**Pista 2:** consulta `intersectionRatio` y un bloqueo de petición asíncrona.
**Pista 3:** evalúa el booleano y ratio, deja de observar solo si se ejecutó la acción; registra y reintenta un fallo sin incrementar contador.

<details>
<summary>Solución razonada y evaluación</summary>

0.1 es menor que 0.2; se espera otro cambio que cumpla ambos campos. Node recibe muestras explícitas y no mide layout; contrasta en el navegador. En carga progresiva un fallo no añade tarjetas ni lotes; informa el error y ofrece reintentar. Explica por qué la petición inicial no equivale a paginación de red. Evalúa con los tres ejercicios previos, el reto y el caso de fallo. Una alternativa válida para imágenes simples es `loading="lazy"` con dimensiones y rutas locales reales; para una lista con paginación necesitas una función de carga protegida contra repeticiones.
</details>

Para el ejemplo de imágenes prepara archivos locales con esos nombres y ejecuta el HTML y JS mediante HTTP local; si no tienes imágenes, usa la práctica de marco sin recursos. No se acredita descarga por cambiar `src`. El modelo reproducible por terminal Bash es `node "JAVASCRIPT/Avanzado/19. Intersection Observer/main.js"`; su salida representa datos calculados por el modelo, no mediciones reales.
