# GUÍA COMPLETA — History API en JavaScript

> **Nivel:** Avanzado (M44).
> **Prerrequisitos:** M25 Location, objetos, eventos y DOM de JavaScript.  
> **Objetivo:** Dominar el objeto nativo `history` del navegador, comprender la manipulación de la pila de navegación con `back()`, `forward()` y `go()`, inspeccionar `history.length`, y gestionar el enrutamiento dinámico en aplicaciones SPA mediante `pushState()`, `replaceState()`, la propiedad `state` y el evento `popstate`.

---

# Introducción a la API de Historial

El objeto global **`window.history`** (accesible simplemente como `history`) forma parte del BOM (*Browser Object Model*) y permite interactuar directamente con la pila de navegación de la pestaña o sesión actual del navegador.

Históricamente, su funcionalidad se limitaba a simular las acciones de los botones de avanzar y retroceder. Sin embargo, con la llegada de HTML5, la History API evolucionó para permitir que las aplicaciones modernas de una sola página (**SPA**, *Single Page Applications*) manipulen la URL visible y almacenen estados en memoria sin provocar una recarga completa de la página (`full page reload`).

```javascript
// Acceso directo al objeto history
console.log(window.history);
console.log(history.length);
```

---

# Métodos de navegación básica: `back()` y `forward()`

Estos dos métodos emulan de forma exacta el comportamiento de los botones físicos de navegación del navegador web:

* **`history.back()`**: Hace retroceder una posición en la pila del historial de la sesión actual. Equivale a hacer clic en la flecha "Atrás" del navegador o ejecutar `history.go(-1)`. Si no existen páginas anteriores en la sesión, la llamada se ignora de forma silenciosa sin arrojar error.
* **`history.forward()`**: Avanza una posición hacia adelante en la pila de navegación. Equivale al botón "Adelante" del navegador o a `history.go(1)`. Si la página actual es la más reciente de la pila, la invocación no produce ningún efecto.

```javascript
// Botón para retroceder
document.getElementById("btn-volver").addEventListener("click", () => {
    history.back();
});

// Botón para avanzar
document.getElementById("btn-avanzar").addEventListener("click", () => {
    history.forward();
});
```

---

# Tamaño del historial (`history.length`)

La propiedad de solo lectura **`history.length`** retorna un número entero que representa la cantidad total de entradas almacenadas en la pila de historial de la pestaña activa, incluyendo la página cargada actualmente.

* Si el usuario abre una pestaña nueva y entra por primera vez a un sitio, `history.length` suele ser `1` o `2` (dependiendo de la configuración inicial de la pestaña del navegador).
* Si estás en la última entrada, `history.pushState()` agrega una y aumenta `history.length` en uno. Si retrocediste, descarta las entradas posteriores y agrega una nueva: la longitud total puede mantenerse o reducirse.
* No es posible leer la lista de URLs que componen el historial por motivos estrictos de privacidad y seguridad del usuario.

```javascript
console.log(`Número de páginas en la sesión actual: ${history.length}`);

if (history.length > 1) {
    // Es seguro mostrar un botón de "Atrás"
    document.getElementById("btn-atras").style.display = "block";
}
```

---

# Navegación relativa con `go()`

El método **`history.go([delta])`** permite desplazarse a una posición específica de la pila de historial tomando como punto de referencia cero (`0`) la página actual.

* **Valores negativos (`delta < 0`)**: Retrocede tantas páginas como indique el número (ej. `history.go(-2)` retrocede dos entradas).
* **Valores positivos (`delta > 0`)**: Avanza tantas páginas hacia adelante como indique el número (ej. `history.go(2)` avanza dos entradas).
* **Valor cero (`0`) o sin argumentos**: Recarga la página actual de la misma manera que `location.reload()`.
* Si el número especificado excede los límites disponibles en la pila, el navegador omite la instrucción sin lanzar excepciones.

```javascript
history.go(-1); // Equivalente exacto a history.back()
history.go(1);  // Equivalente exacto a history.forward()
history.go(-3); // Retrocede 3 páginas de golpe
history.go(0);  // Recarga la página actual
```

---

# Modificación de URL con `pushState()`

El método **`history.pushState(state, unused, url)`** agrega una nueva entrada a la parte superior de la pila del historial, actualiza la dirección visual en la barra del navegador y **no provoca una recarga de la página**.

Acepta tres parámetros:
1. **`state`**: Valor compatible con la serialización estructurada para almacenamiento (por ejemplo, objeto, cadena, número o null). Las funciones no son clonables; algunos navegadores limitan tamaño y frecuencia, sin cuota portátil garantizada.
2. **`unused`**: Argumento de compatibilidad que no cambia el título; pasa una cadena vacía `""`.
3. **`url`**: La nueva dirección URL relativa o absoluta que se mostrará en la barra de direcciones. Debe pertenecer obligatoriamente al **mismo origen** (*Same-Origin Policy*: mismo protocolo, dominio y puerto).

```javascript
// Agrega una nueva ruta y almacena un estado personalizado
const datosEstado = { seccion: "perfil", usuarioId: 104 };
history.pushState(datosEstado, "", "/usuario/perfil");

console.log(location.pathname); // Muestra: "/usuario/perfil"
console.log(history.state);    // Muestra: { seccion: "perfil", usuarioId: 104 }
```

---

# Reemplazo de URL con `replaceState()`

El método **`history.replaceState(state, unused, url)`** comparte la misma firma y sintaxis que `pushState()`, pero se comporta de forma diferente en la estructura de la pila: en lugar de insertar una entrada nueva encima, **sobrescribe la entrada actual**.

* Modifica la URL visible y el objeto `state` de la página activa.
* **No altera el valor de `history.length`**, ya que el tamaño total de la pila no cambia.
* Resulta ideal para guardar filtros de búsqueda, pestañas activas o estados temporales donde no deseas que el usuario tenga que presionar "Atrás" diez veces consecutivas para salir de la página.

```javascript
// Sobrescribe la entrada actual sin inflar el historial
const filtroActual = { categoria: "tecnologia", pagina: 2 };
history.replaceState(filtroActual, "", "/articulos?cat=tecnologia&p=2");
```

---

# Propiedad `state` y el evento `popstate`

### 📥 La propiedad `history.state`
Permite inspeccionar directamente el objeto de estado asociado a la entrada del historial sobre la cual está situado el navegador en ese instante. Si no se ha asociado ningún estado mediante `pushState()` o `replaceState()`, su valor es `null`.

```javascript
const estadoActual = history.state;
if (estadoActual) {
    console.log("Datos recuperados:", estadoActual);
}
```

### 🔔 El evento `popstate`
El evento `popstate` se dispara en la ventana global (`window`) en una navegación por el historial que restaura una entrada del mismo documento, según las condiciones del navegador, ya sea presionando los botones físicos Atrás / Adelante del navegador o ejecutando `history.back()`, `history.forward()` o `history.go()`.

> **Nota crítica:** Llamar directamente a `pushState()` o `replaceState()` **no dispara** el evento `popstate`.

El objeto del evento expone la propiedad `e.state`, que entrega una copia clonada del objeto `state` guardado previamente en esa entrada:

```javascript
window.addEventListener("popstate", (event) => {
    console.log("El usuario navegó en el historial.");
    console.log("Estado restaurado:", event.state);
    
    if (event.state) {
        cargarContenido(event.state.seccion);
    } else {
        cargarContenido("inicio");
    }
});
```

---

# Analogías del mundo real

### 1. La Pila de Platos en la Cocina (`pushState` vs `replaceState`) 🍽️
* **`pushState()`** es como lavar un plato nuevo y colocarlo encima de la pila: la torre se hace más alta (`history.length` sube en 1) y el plato de arriba es el nuevo visible.
* **`replaceState()`** es como cambiar el plato que está en la cima por otro diferente sin alterar la altura de la torre: la pila sigue teniendo la misma cantidad de platos.

### 2. El Álbum de Fotos con Notas al Dorso (`state` y `popstate`) 📸
* Cuando pasas de página en un álbum, miras una foto vieja y lees la nota escrita al dorso (`popstate` recibiendo `event.state`).
* Las notas te recuerdan qué estaba pasando en ese momento sin necesidad de volver a viajar físicamente hasta ese lugar.

---

# Diagrama de flujo de la pila de navegación

```
                     [ Pila de Historial Actual ]
                                  │
          ┌───────────────────────┴───────────────────────┐
          ▼                                               ▼
[ Llamada a pushState(data, "", url) ]      [ Llamada a replaceState(data, "", url) ]
          │                                               │
          ▼                                               ▼
  Crea nueva entrada en la cima               Sobrescribe la entrada actual
  URL cambia sin recargar                     URL cambia sin recargar
  Agrega entrada; descarta posteriores             history.length se mantiene intacto
  (NO dispara popstate)                       (NO dispara popstate)
          │                                               │
          └───────────────────────┬───────────────────────┘
                                  ▼
                ¿Usuario presiona botón Atrás/Adelante
                      o invoca history.go()?
                                  │
                                  ▼
                        [ Dispara evento popstate ]
                                  │
                                  ▼
                     window.onpopstate(event)
                                  │
                                  ▼
           Acceso al estado mediante event.state o history.state
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Maneja siempre el caso `event.state === null`:** La primera carga inicial de una página o una visita directa no contiene un objeto `state`; tu aplicación debe estar preparada para cargar la vista por defecto basada en `location.pathname`.
* **Configura el servidor para SPA (*Fallback Routing*):** Al modificar URLs con `pushState()`, si el usuario recarga la página o comparte el enlace (ej. `/catalogo/zapatos`), el servidor debe servir el mismo `index.html` para no responder con un error `404 Not Found`.

### ❌ Errores Comunes
* **Intentar cambiar de dominio (*Cross-Origin Error*):** Pasar una URL con un dominio o protocolo diferente a `pushState()` o `replaceState()` provocará un error de seguridad irrecuperable de tipo `SecurityError: Blocked cross-origin navigation`.
* **Esperar que `pushState()` active `popstate`:** Un error clásico en desarrolladores junior es escuchar `popstate` creyendo que se ejecutará cada vez que llaman a `pushState()`. Se debe actualizar la UI de manera explícita tras invocar `pushState()`.

---

# Ejemplo práctico: Enrutador SPA sin recarga

A continuación se presenta un sistema completo de navegación SPA que permite cambiar de pestañas, modificar la URL, conservar el historial y restaurar las vistas al usar los botones de navegación del navegador:

```html
<!-- Estructura HTML -->
<nav class="barra-navegacion">
    <button data-ruta="/inicio" data-seccion="inicio">Inicio</button>
    <button data-ruta="/productos" data-seccion="productos">Productos</button>
    <button data-ruta="/contacto" data-seccion="contacto">Contacto</button>
</nav>

<main id="contenido-vista">
    <h1>Inicio</h1>
    <p>Bienvenido a nuestra aplicación SPA.</p>
</main>
```

```javascript
// Lógica de Enrutamiento SPA con History API
const contenido = document.getElementById("contenido-vista");
const botones = document.querySelectorAll("nav button");

// Vistas simuladas en memoria
const vistas = {
    inicio: { titulo: "Inicio", texto: "Bienvenido a nuestra aplicación SPA." },
    productos: { titulo: "Catálogo", texto: "Descubre nuestros productos exclusivos." },
    contacto: { titulo: "Contacto", texto: "Escríbenos a soporte@ejemplo.com." }
};

// Función para renderizar la interfaz
const renderizarVista = (nombreSeccion) => {
    const vista = vistas[nombreSeccion] || vistas.inicio;
    contenido.innerHTML = `<h1>${vista.titulo}</h1><p>${vista.texto}</p>`;
};

// Manejo de clics en los enlaces de navegación
botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const ruta = boton.dataset.ruta;
        const seccion = boton.dataset.seccion;

        // 1. Añadimos la nueva entrada a la pila del historial con su estado
        history.pushState({ seccion }, "", ruta);

        // 2. Actualizamos la vista visualmente
        renderizarVista(seccion);
    });
});

// Manejo de la navegación del usuario (Atrás / Adelante)
window.addEventListener("popstate", (e) => {
    // Si existe estado recuperamos la sección; si no, volvemos al inicio
    const seccionActiva = e.state ? e.state.seccion : "inicio";
    renderizarVista(seccionActiva);
});

// Inicialización en la primera carga
window.addEventListener("DOMContentLoaded", () => {
    // Si ya existe un estado previo (ej. tras recargar), lo respetamos
    if (history.state && history.state.seccion) {
        renderizarVista(history.state.seccion);
    }
});
```

---

# Resumen técnico

* **`history.back()` y `history.forward()`** mueven el cursor de navegación una posición hacia atrás o hacia adelante respectivamente.
* **`history.length`** expone la cantidad de entradas registradas en la sesión actual de la pestaña.
* **`history.go(n)`** ejecuta saltos relativos hacia atrás (números negativos), hacia adelante (números positivos) o recarga la página (`0`).
* **`history.pushState()`** inserta una nueva URL y objeto de estado en la pila sin recargar la página.
* **`history.replaceState()`** reemplaza la URL y el estado de la entrada activa sin alterar el tamaño de la pila.
* **El evento `popstate`** reacciona a las navegaciones del usuario en la pila y entrega el objeto asociado a través de `event.state` y `history.state`.


---

# Conceptos Complementarios: `scrollRestoration` y `hashchange` vs `popstate`

### 1. Control del Scroll al Navegar (`history.scrollRestoration`)
Por defecto los navegadores recuerdan la posición del scroll al pulsar "Atrás" (`"auto"`). En aplicaciones SPA con transiciones personalizadas puedes desactivarlo:
```javascript
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual"; // Tú decides dónde posicionar el scroll
}
```

### 2. `popstate` vs `hashchange`
* **`popstate`:** Puede notificarse al recorrer entradas del mismo documento; no es un aviso de cada cambio de URL.
* **`hashchange`:** Se dispara exclusivamente cuando cambia la parte `#ancla` de la URL (`window.location.hash`).

### 3. La evolución moderna: `Navigation API` (`window.navigation`)
La **Navigation API** es el sucesor moderno de `History API` diseñado específicamente para aplicaciones SPA. A diferencia de `history.pushState()` (que no dispara `popstate` ni intercepta clics en enlaces `<a>` automáticamente), `window.navigation` permite observar navegaciones compatibles con un evento `navigate`:
```javascript
if ("navigation" in window) {
    navigation.addEventListener("navigate", (event) => {
        // Permite interceptar navegaciones del mismo origen sin recargar la página
        if (event.canIntercept) {
            event.intercept({
                async handler() {
                    console.log("Navegando a:", event.destination.url);
                }
            });
        }
    });
}
```
*(Nota: Al ser una API moderna, verifica siempre `"navigation" in window` o mantén `History API` como respaldo para máxima compatibilidad).*

---

# Ejercicios

## Nivel 1
Muestra en consola la cantidad de entradas en la sesión actual usando `history.length` y crea dos funciones que naveguen atrás y adelante con `history.back()` y `history.forward()`.

## Nivel 2
Usa `history.pushState({ seccion: "productos" }, "", "?vista=productos")` para cambiar la URL sin recargar la página y verifica el valor de `history.state`.

## Nivel 3
Implementa un escuchador `window.addEventListener("popstate", ...)` que lea `e.state` y actualice el título del documento o muestre qué vista se recuperó al pulsar los botones Atrás/Adelante del navegador.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
console.log("Páginas en historial:", history.length);
const irAtras = () => history.back();
const irAdelante = () => history.forward();
```

## Solución Nivel 2
```javascript
history.pushState({ seccion: "productos" }, "", "?vista=productos");
console.log("Estado actual:", history.state);
```

## Solución Nivel 3
```javascript
window.addEventListener("popstate", (e) => {
    const vista = e.state?.seccion || "inicio";
    document.title = `App | ${vista}`;
    console.log("Navegación restaurada hacia:", vista);
});
```

---

# Hoja de Trucos (Cheatsheet)

| Método / Propiedad | Propósito | ¿Recarga la página? |
| :--- | :--- | :--- |
| `history.back()` / `forward()` | Navega 1 paso atrás o adelante | Depende del origen |
| `history.go(n)` | Salta `n` pasos relativos (`0` recarga) | Sí en `go(0)` |
| `history.pushState(state, "", url)` | Añade nueva entrada al historial | No |
| `history.replaceState(state, "", url)` | Reemplaza la entrada actual sin apilar | No |
| `window.onpopstate` | Detecta navegación por el historial | No |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — History API en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Location y eventos.

Añade un estado con pushState y después usa Atrás.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La inserción no dispara popstate. La navegación al estado anterior sí puede hacerlo.


## Laboratorio paso a paso: distinguir modelo y API real

Referencia normativa: [WHATWG HTML — History interface](https://html.spec.whatwg.org/multipage/nav-history-apis.html#the-history-interface).

1. En la presentación M44, abre el editor y ejecuta los ejemplos 1, 2 y 5. Predice la URL de prueba después de cada back/forward y comprueba la salida. El modelo en memoria guarda las entradas con clonación estructurada y notifica inmediatamente: no recarga ni altera el historial de la academia.
2. Ejecuta el ejercicio 31B «Historial SPA» mediante el servidor HTTP local de la academia (no requiere internet). Abre DevTools y registra location.href y history.length.
3. Elige Resumen, después Detalle. La ruta del documento y los demás parámetros deben conservarse y la longitud aumenta al crear entradas al final.
4. Repite Detalle: no agrega una entrada. Pulsa «Normalizar entrada actual»: replaceState cambia el estado asociado sin añadir una entrada. Confirma que la longitud permanece igual.
5. Pulsa Atrás y espera popstate: la vista vuelve a Resumen. Después elige Ajustes; el camino futuro se descarta. Comprueba que no se presupone un incremento de longitud de uno.
6. Recarga o abre directamente la URL con ?vista=detalle: la carga inicial recupera la vista desde la URL, incluso si history.state es null. Si un navegador rechaza la operación bajo file://, usa HTTP local; la práctica informa el error sin fingir una transición.

**Evaluación.** Explica por qué el modelo no es una implementación del navegador, por qué pushState y replaceState no emiten popstate directamente y qué diferencia hay entre modificar URL, estado y DOM. Predice el efecto de una URL cross-origin y una función como state; justifica por qué no se guardan secretos en history.state.

**Solución razonada.** En el modelo la URL y la clonación se validan antes de truncar la pila. Una URL de otro origen da SecurityError y una función no clonable da DataCloneError sin alterar entradas previas. En 31B la URL identifica la vista y el estado la acompaña; el render se llama explícitamente después de pushState/replaceState y al cargar, mientras popstate se escucha para restaurar tras la navegación asíncrona real. La longitud total depende de la posición y del historial anterior.
