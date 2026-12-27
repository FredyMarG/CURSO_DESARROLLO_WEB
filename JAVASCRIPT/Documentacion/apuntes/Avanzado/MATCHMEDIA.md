# GUÍA — `window.matchMedia()` en JavaScript (Media Queries Dinámicas)

> **Nivel:** Avanzado · M42
> **Prerrequisitos:** M19 eventos, M30 tamaño del viewport y media queries del curso CSS. M41 aporta criterio de rendimiento.
> **Objetivos:** interpretar matches/media, configurar una lectura inicial, suscribir y retirar listeners, comparar resize y CSS y distinguir sensor real de simulación.
> **Objetivo:** Comprender cómo evaluar consultas de medios (*Media Queries*) de CSS directamente desde JavaScript, dominar la propiedad `matches` y el evento `change` (`onchange`), y aprender cuándo utilizar `matchMedia()` frente al evento `resize` tradicional para crear interfaces adaptativas y eficientes.

---

# ¿Qué es `window.matchMedia()`?

El método **`window.matchMedia()`** es una API nativa del navegador que permite **evaluar una Media Query de CSS desde JavaScript** y reaccionar dinámicamente cuando el estado de dicha consulta cambia (por ejemplo, al redimensionar la ventana, rotar un dispositivo móvil o alternar entre modo claro y oscuro).

A diferencia de las *Media Queries* tradicionales en hojas de estilo CSS —que solo modifican la apariencia visual—, `matchMedia()` devuelve un objeto **`MediaQueryList`**. Esto permite ejecutar **lógica de programación condicional**, montar o desmontar componentes complejos del DOM, pausar animaciones pesadas o activar comportamientos táctiles únicamente cuando se cumple una condición de pantalla o preferencia del sistema.

---

# Sintaxis básica y anatomía de una consulta

La sintaxis moderna en JavaScript consiste en pasar una cadena de texto con una consulta CSS válida (características entre paréntesis; tipos como screen o print sin ellos) al método `window.matchMedia()`:

```javascript
const mediaQueryList = window.matchMedia("(max-width: 768px)");
console.log(mediaQueryList.matches, mediaQueryList.media);
```

### 🔍 Desglose de los elementos clave:
1. **Cadena de Media Query (`mediaQueryString`):** Una expresión idéntica a la usada en CSS, como `"(max-width: 768px)"`, `"(orientation: landscape)"` o `"(prefers-color-scheme: dark)"`.
2. **Objeto `MediaQueryList`:** El valor que retorna `matchMedia()`. Contiene el estado actual de la consulta y permite suscribirse a sus cambios.
3. **Propiedad `matches` (Booleano):** Devuelve `true` si el documento cumple actualmente con la *Media Query* especificada, o `false` en caso contrario.
4. **Propiedad `media` (String):** Devuelve la cadena de la consulta serializada que se está evaluando.
5. **Evento `change` / propiedad `onchange`:** Se dispara cuando el navegador notifica una transición del resultado de `matches` de `true` a `false` o de `false` a `true`.

---

# Evaluación inicial (`matches`) y escucha dinámica (`change` / `onchange`)

Para trabajar profesionalmente con `matchMedia()`, debes combinar la **comprobación inicial** al cargar la página (usando `.matches`) con un **observador de cambios** en tiempo real (usando `addEventListener("change", ...)` o `.onchange`).

```javascript
// 1. Definimos la consulta de medios (ej. pantallas de escritorio grandes)
const consultaEscritorio = window.matchMedia("(min-width: 1024px)");

// 2. Creamos una función manejadora que recibe el estado actual
const manejarCambioPantalla = (evento) => {
    if (evento.matches) {
        console.log("Modo Escritorio activo: Mostrando menú lateral completo.");
    } else {
        console.log("Modo Móvil/Tablet activo: Colapsando menú hamburguesa.");
    }
};

// 3. Evaluamos el estado inicial apenas carga el script
manejarCambioPantalla(consultaEscritorio);

// 4. Escuchamos futuros cambios de estado (cruzar el punto de quiebre)
consultaEscritorio.addEventListener("change", manejarCambioPantalla);
```

---

# Comparativa: `resize` tradicional vs. `matchMedia()` Moderno

Para entender por qué `matchMedia()` es el estándar recomendado para lógica *responsive*, observemos cómo se detectaba un cambio de resolución con el enfoque tradicional frente al moderno:

### Estructura tradicional (`window.resize` + `innerWidth`)
```javascript
// Puede ejecutarse con frecuencia durante un redimensionamiento.
window.addEventListener("resize", () => {
    if (window.innerWidth <= 768) {
        console.log("Estás en móvil");
    } else {
        console.log("Estás en escritorio");
    }
});
```

### Estructura moderna (`window.matchMedia`)
```javascript
// Notifica cambios en la coincidencia; no mide con precisión el instante del cruce.
const mqMovil = window.matchMedia("(max-width: 768px)");

const mostrar = e => console.log(e.matches ? "Ancho <= 768px" : "Ancho > 768px");
mostrar(mqMovil);
mqMovil.onchange = mostrar;
```

---

# Analogía del mundo real: El termostato inteligente 🌡️

Imagina cómo funciona el sistema de climatización de una oficina:

```
1. El enfoque tradicional (resize) es como una persona mirando el termómetro cada segundo 
   y gritando "¡Hacen 24°C!", "¡Hacen 23.9°C!", "¡Hacen 23.8°C!" sin parar.
2. El enfoque con matchMedia() es un termostato inteligente programado a 22°C.
3. Puedes consultarlo en cualquier momento para saber si el aire está encendido (propiedad matches).
4. El termostato guarda silencio mientras la temperatura fluctúa arriba o abajo, y SOLO envía 
   una alerta en el momento exacto en que se cruza la barrera de los 22°C (evento onchange).
```

---

# Diagrama de flujo de decisión

```
       [ Definir const mq = window.matchMedia("(max-width: 768px)") ]
                                     │
                                     ▼
                    [ Evaluar estado inicial: mq.matches ]
                          ┌──────────┴──────────┐
                          ▼ true                ▼ false
               [ Ejecutar lógica A ]  [ Ejecutar lógica B ]
                          │                     │
                          └──────────┬──────────┘
                                     ▼
               [ Registrar listener: mq.addEventListener("change") ]
                                     │
                                     ▼
               ( Usuario redimensiona ventana o gira pantalla )
                                     │
                        ¿Se cruzó el punto de quiebre?
                          ┌──────────┴──────────┐
                          ▼ No                  ▼ Sí
               [ Sin callback de change ] [ Disparar callback con e.matches ]
```

---

# ¿Cuándo debería usar `matchMedia()`?

Debes utilizar `window.matchMedia()` siempre que necesites **sincronizar el comportamiento lógico de JavaScript con las reglas de diseño de CSS**, especialmente en los siguientes escenarios:

* **Alterar la estructura del DOM:** Cuando en móvil necesitas mover un elemento de lugar (por ejemplo, pasar un buscador del encabezado al menú lateral) en lugar de duplicarlo y ocultarlo con `display: none`.
* **Activar o destruir librerías de terceros:** Inicializar un carrusel táctil (*Swiper*), un mapa interactivo o una gráfica pesada únicamente en pantallas grandes o pequeñas.
* **Detectar preferencias del sistema operativo:** Adaptar la lógica de tu aplicación al tema oscuro (`(prefers-color-scheme: dark)`), reducción de movimiento (`(prefers-reduced-motion: reduce)`) o alto contraste.
* **Cambios de orientación o dispositivo de puntero:** Detectar precisión del puntero principal (`coarse`, `fine`, `none`) y relación ancho/alto del viewport (`orientation`). No identifica un dispositivo ni excluye teclado u otros punteros.

> **💡 Regla de oro:** Si el cambio es **puramente visual** (colores, tamaños de fuente, columnas de Grid o márgenes), usa **solo CSS (`@media`)**. Si el cambio requiere **ejecutar código, cargar datos o modificar eventos**, usa **`window.matchMedia()`**.

---

# Buenas prácticas

✅ **Usa paréntesis en la consulta:** Encierra las características de medios entre paréntesis; los tipos como screen o print y operadores no los requieren. Por ejemplo, tal como lo harías en una hoja de estilos: `"(max-width: 600px)"`.

✅ **Prefiere `addEventListener("change", fn)` sobre `onchange` en aplicaciones grandes:** Mientras que `mq.onchange = fn` sobrescribe cualquier manejador previo si otro módulo usa la misma referencia, `addEventListener` permite múltiples suscripciones limpias y facilita su eliminación con `removeEventListener`.

✅ **Ejecuta la función tanto al inicio como en el evento:** El evento `change` **no se dispara al cargar la página**; solo ocurre cuando hay una transición. Llama siempre a tu función manejadora manualmente una vez al iniciar el script pasando el objeto `MediaQueryList`.

```javascript
const temaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

const aplicarTema = (e) => {
    document.body.dataset.tema = e.matches ? "oscuro" : "claro";
};

aplicarTema(temaOscuro); // Evaluación inicial obligatoria
temaOscuro.addEventListener("change", aplicarTema); // Escucha reactiva
```

---

# Errores comunes

### ❌ Usar el método obsoleto `addListener()`
En versiones antiguas de Safari e Internet Explorer se utilizaba `mq.addListener(callback)`. Hoy en día está **deprecado** (obsoleto) en los estándares web modernos.

```javascript
// ❌ EVITAR ESTO: Método obsoleto
const mq = window.matchMedia("(min-width: 800px)");
// Histórico; no registrar los dos a la vez.
// mq.addListener((e) => console.log(e.matches));
const registrar = e => console.log(e.matches);
mq.addEventListener("change", registrar);
// Al desmontar el componente:
// mq.removeEventListener("change", registrar);
```

### ❌ Olvidar los paréntesis en la Media Query
Si pasas una característica como max-width sin paréntesis, el navegador no podrá interpretar la regla correctamente y `matches` devolverá siempre `false` sin lanzar un error evidente.

```javascript
// ❌ INCORRECTO: Falta de paréntesis, siempre evaluará a false
const mq = window.matchMedia("max-width: 768px"); 

// ✅ CORRECTO: Sintaxis CSS válida
const mqValida = window.matchMedia("(max-width: 768px)");
```

---

# Ejercicios

## Nivel 1
Crea una consulta con `window.matchMedia()` para detectar si el ancho de la pantalla es igual o menor a `600px`. Evalúa inmediatamente su propiedad `matches` y muestra en consola `"Vista móvil"` si es verdadero, o `"Vista amplia"` si es falso.

## Nivel 2
Escribe un script que detecte si el usuario tiene activado el modo oscuro en su sistema operativo mediante `"(prefers-color-scheme: dark)"`. Utiliza la propiedad `onchange` para imprimir en consola `"Cambiado a modo oscuro"` cuando se active y `"Cambiado a modo claro"` cuando se desactive.

## Nivel 3
Crea una función llamada `configurarNavegacionAdaptativa` que evalúe la consulta `"(min-width: 992px)"`. La función debe:
1. Definir una subfunción interna `actualizarInterfaz(evento)` que agregue la clase `"desktop-nav"` al `document.body` si `evento.matches` es `true`, o la elimine (`classList.remove`) si es `false`.
2. Ejecutar `actualizarInterfaz` inmediatamente al cargar para establecer el estado inicial.
3. Registrar un `addEventListener("change", ...)` para mantener sincronizada la clase cada vez que el usuario redimensione la ventana cruzando los `992px`.

---

# Solucionario paso a paso

## Solución Nivel 1: Evaluación inicial con `matches`

### 🎯 Objetivo
Instanciar un objeto `MediaQueryList` y leer su estado booleano inmediato sin necesidad de esperar eventos.

```javascript
// 1. Creamos la consulta con paréntesis válidos
const consultaMovil = window.matchMedia("(max-width: 600px)");

// 2. Comprobamos la propiedad booleana .matches
if (consultaMovil.matches) {
    console.log("Vista móvil");
} else {
    console.log("Vista amplia");
}
```

> **💡 Nota clave:** La propiedad `matches` refleja el estado exacto del *viewport* en el milisegundo en que se ejecuta esa línea de código.

## Solución Nivel 2: Escucha dinámica con `onchange`

### 🎯 Objetivo
Detectar cambios en las preferencias de accesibilidad o tema del sistema operativo en tiempo real.

```javascript
// 1. Apuntamos a la media query de esquema de color del sistema
const consultaTemaOscuro = window.matchMedia("(prefers-color-scheme: dark)");

// 2. Asignamos el manejador al evento onchange
consultaTemaOscuro.onchange = (evento) => {
    if (evento.matches) {
        console.log("Cambiado a modo oscuro");
    } else {
        console.log("Cambiado a modo claro");
    }
};
```

> **💡 Nota clave:** Para probar este código en tu navegador, abre las herramientas de desarrollo (*DevTools*), presiona `Ctrl + Shift + P` (o `Cmd + Shift + P` en Mac) y busca *"Emulate CSS prefers-color-scheme: dark"*.

## Solución Nivel 3: Patrón completo (Estado inicial + `addEventListener`)

### 🎯 Objetivo
Implementar el patrón estándar de producción que evita fallos de sincronización entre la carga inicial y los redimensionamientos posteriores.

```javascript
const configurarNavegacionAdaptativa = () => {
    // 1. Definimos el punto de quiebre (breakpoint)
    const consultaEscritorio = window.matchMedia("(min-width: 992px)");

    // 2. Función reutilizable que acepta tanto MediaQueryList como MediaQueryListEvent
    const actualizarInterfaz = (evento) => {
        if (evento.matches) {
            document.body.classList.add("desktop-nav");
            console.log("Clase 'desktop-nav' aplicada.");
        } else {
            document.body.classList.remove("desktop-nav");
            console.log("Clase 'desktop-nav' removida.");
        }
    };

    // 3. Ejecución inmediata para el estado inicial al abrir la web
    actualizarInterfaz(consultaEscritorio);

    // 4. Suscripción eficiente a futuros cruces del breakpoint
    consultaEscritorio.addEventListener("change", actualizarInterfaz);
    // Conservamos la misma referencia de función para desmontar el componente.
    return () => consultaEscritorio.removeEventListener("change", actualizarInterfaz);
};

// Inicializamos la configuración
const desmontar = configurarNavegacionAdaptativa();
```

> **💡 Nota clave:** Observa que tanto el objeto `MediaQueryList` inicial como el objeto `MediaQueryListEvent` que recibe el *callback* poseen la propiedad `.matches`, lo que permite reutilizar exactamente la misma función `actualizarInterfaz` en ambos pasos.

---

# Resumen

* **`window.matchMedia()`** permite evaluar reglas *Media Query* de CSS directamente desde JavaScript devolviendo un objeto `MediaQueryList`.
* **La propiedad `matches`** indica con un booleano (`true`/`false`) si la condición se cumple en ese instante, mientras que **`change` (`onchange`)** dispara una notificación únicamente cuando ese estado cambia.
* **Evita callbacks innecesarios frente a `window.resize` cuando solo interesa la coincidencia**; ambos tienen coste y resize sigue siendo útil para medidas continuas, siendo la herramienta ideal para controlar lógica del DOM, librerías y preferencias del sistema.


---

# Conceptos Complementarios: Combinación de Consultas y `Hoja de Trucos`

### 1. Consultas compuestas (`and`, `,`, `not`)
Puedes combinar múltiples condiciones CSS dentro de la misma cadena de `matchMedia()`:
```javascript
// Tablet en orientación horizontal
const tabletHorizontal = window.matchMedia("(min-width: 600px) and (max-width: 1023px) and (orientation: landscape)");

// Móvil o usuario con reducción de movimiento activa
const modoLigero = window.matchMedia("(max-width: 599px), (prefers-reduced-motion: reduce)");
```

---

# Hoja de Trucos (Cheatsheet)

| Elemento | Tipo | Descripción |
| :--- | :--- | :--- |
| `window.matchMedia("(regla)")` | Método | Evalúa una consulta CSS (características entre paréntesis) |
| `mql.matches` | Boolean | `true` si la condición se cumple actualmente |
| `mql.media` | String | Cadena serializada de la consulta |
| `mql.addEventListener("change", fn)` | Evento | Notifica un cambio del booleano, incluidas preferencias sin redimensionar |
| `mql.addListener()` ❌ | Obsoleto | Deprecado; usar siempre `addEventListener("change")` |

## Práctica de diagnóstico

**Prerrequisitos.** Eventos y CSS.

Carga la vista ya por debajo del umbral de una media query.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Lee matches al iniciar. Esperar solo change deja la vista inicial sin configurar.


## Laboratorio paso a paso y evaluación

1. Abre el laboratorio M42, en modo real. Predice el valor de la consulta `(width < 600px)` antes de ver la tarjeta. El valor inicial es obtenido sin esperar eventos.
2. Selecciona el modelo 375, luego 375 otra vez: el segundo clic no suma cambios a ninguna consulta. Cambia a 768: móvil y tablet cambian; escritorio no.
3. Redimensiona la ventana real sin salir del modelo: el contador real puede aumentar, pero el ancho modelado permanece fijo. Las preferencias y orientación se leen del navegador, no del modelo.
4. Restaura medición real; no debe inventarse un evento nativo. Prueba el editor de la última lámina: el resultado corresponde al viewport del iframe, no al documento superior.
5. Ejecuta en Git Bash `node main.js` desde la carpeta del módulo, o pulsa el botón de consola. Es un modelo limitado (1024 px, preferencias fijadas), no una implementación de CSS ni un sustituto del navegador.

### Reto y pistas graduadas

- **Conceptual:** predice por qué dos lecturas consecutivas no constituyen dos eventos.
- **Herramienta:** `matches` para fotografía inicial, `change` para transición y `removeEventListener` para desmontaje.
- **Procedimiento:** en una página de prueba, compara un ancho inferior a 600, uno entre 600 y 1024 y uno mayor o igual a 1024; registra las tres coincidencias. Usa rangos sin huecos: `(width < 600px)`, `(600px <= width < 1024px)` y `(width >= 1024px)`.
- **Solución razonada:** el siguiente observador registra estado inicial y solo las transiciones de la consulta; devuelve una limpieza que conserva la identidad del handler.

```javascript
function observarConsulta(mql, pintar) {
    pintar(mql.matches); // Sin esperar el primer cambio.
    const cambiar = evento => pintar(evento.matches);
    mql.addEventListener("change", cambiar);
    return () => mql.removeEventListener("change", cambiar);
}
```

En una página de prueba: `const parar = observarConsulta(window.matchMedia("(width < 600px)"), console.log)`. Cruza el umbral en ambos sentidos y llama a `parar()`; después de parar no debe aparecer otro registro. Para estilos basta CSS. La prueba mide el contrato del evento, no CPU ni dominio. Completa también [Medios y Visibilidad](../../../Ejercicios/Avanzado/Medios%20y%20Visibilidad/index.html) después de M43.

### Criterios de evaluación

Explica los dos tipos de estado, predice dos transiciones y una ausencia de cambio, justifica cuándo usar CSS/resize/matchMedia, corrige la falta de lectura inicial y verifica retirada del listener. No supongas tipo de dispositivo ni cuantifiques CPU sin medición.

## Referencias oficiales específicas

- [CSSOM View — MediaQueryList](https://drafts.csswg.org/cssom-view/#the-mediaquerylist-interface).
- [MDN — Window.matchMedia](https://developer.mozilla.org/en-US/docs/Web/API/Window/matchMedia).
- [MDN — MediaQueryList change](https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/change_event).
- [MDN — pointer](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/pointer).
