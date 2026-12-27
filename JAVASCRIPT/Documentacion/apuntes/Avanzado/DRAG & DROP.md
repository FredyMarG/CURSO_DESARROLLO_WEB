# GUÍA COMPLETA — API de Drag & Drop en JavaScript

> **Nivel:** Avanzado; práctica progresiva  
> **Objetivo:** Dominar la API nativa de Arrastre y Soltar (*Drag & Drop*) en JavaScript, comprender la gestión del ciclo de vida de los eventos tanto en el objeto como en la zona de destino, y asimilar la transferencia temporal de datos mediante la propiedad `dataTransfer`.

---

# Introducción a la API nativa de Drag & Drop

La API de **Drag & Drop** (Arrastrar y Soltar) de HTML5 proporciona soporte nativo para interactuar con elementos de la interfaz de usuario mediante gestos de arrastre que el navegador admite; en dispositivos táctiles el soporte y la experiencia varían. Anteriormente, lograr este comportamiento requería calcular manualmente coordenadas de posición (`clientX`, `clientY`) con eventos redundantes de ratón. 

Hoy en día, el lenguaje expone un ecosistema especializado de eventos arquitectónicos que permiten no solo mover elementos visualmente, sino también **transferir cadenas por formato y archivos** entre componentes de la aplicación o incluso desde el sistema operativo del usuario hacia el navegador.

---

# Configuración inicial: El atributo `draggable`

Para que un elemento del DOM pueda iniciar el ciclo de vida de arrastre, es un requisito estrictamente obligatorio declarar de forma explícita el atributo enumerado `draggable` (`true`, `false` o estado automático) en su etiqueta HTML. Por defecto, las imágenes (`<img>`), los enlaces con `href` y el texto seleccionado pueden arrastrarse de forma nativa. Un atributo vacío no equivale a `draggable="true"`.

```html
<!-- Configuración correcta en un elemento personalizado -->
<div id="objeto-textura" draggable="true">Arrástrame</div>
```

---

# Eventos del Objeto

Los **eventos del objeto** gestionan exclusivamente el comportamiento y el estado del elemento que el usuario ha seleccionado y está moviendo por la pantalla.

* **`dragstart`**: Se dispara cuando el navegador reconoce el comienzo del arrastre; un clic por sí solo no lo activa. Es el único momento adecuado para inicializar la carga de datos que se va a transportar.
* **`drag`**: Se ejecuta continuamente (periódicamente, con frecuencia decidida por el navegador) mientras el objeto está siendo desplazado por el cursor. Es ideal para actualizar interfaces dinámicas o coordenadas temporales.
* **`dragend`**: Se gatilla al finalizar la operación de arrastre, ya sea porque el objeto se soltó con éxito en una zona válida o porque el usuario canceló la acción (por ejemplo, presionando la tecla `Esc`). Se utiliza para restaurar estilos visuales u opacidades.

```javascript
const objeto = document.getElementById("objeto-textura");

objeto.addEventListener("dragstart", (e) => {
    objeto.style.opacity = "0.5";
    console.log("Inicio del arrastre");
});

objeto.addEventListener("dragend", () => {
    objeto.style.opacity = "1"; // Restauramos el estado visual
    console.log("Fin del arrastre");
});
```

---

# Eventos de Zona

Los **eventos de zona** controlan los contenedores o elementos del DOM destinados a actuar como receptores (*drop zones*) de los objetos arrastrados.

* **`dragenter`**: Se dispara cuando el cursor del ratón (llevando el objeto arrastrable) entra por primera vez en los límites geométricos de la zona de destino. Sirve para iluminar o cambiar el diseño de la zona indicando que es un receptor válido.
* **`dragover`**: Se ejecuta de forma repetitiva mientras el elemento permanezca flotando dentro de los márgenes de la zona receptora. **Nota crítica de la API nativa:** Por defecto, los navegadores prohíben soltar cosas en elementos genéricos. Para permitir el evento `drop`, es obligatorio anular el comportamiento base en este evento usando `e.preventDefault()`.
* **`dragleave`**: Se activa cuando el usuario saca el cursor de los límites de la zona receptora sin haber soltado el archivo u objeto. Se usa para limpiar los estilos de resaltado de la interfaz.
* **`drop`**: El evento culmen del ciclo de vida. Se dispara cuando el usuario suelta el botón del ratón exactamente encima de la zona receptora habilitada. Aquí es donde se procesa la lógica final del negocio.

```javascript
const zonaDestino = document.querySelector(".drop-zone");

zonaDestino.addEventListener("dragover", (e) => {
    e.preventDefault(); // ✅ OBLIGATORIO: Permite que ocurra el evento 'drop'
});

zonaDestino.addEventListener("drop", (e) => {
    e.preventDefault();
    console.log("¡Objeto depositado con éxito!");
});
```

---

# Manipulación de datos con la propiedad `dataTransfer`

El verdadero motor de la API es el objeto **`dataTransfer`**, el cual se expone de manera nativa como una propiedad interna del evento de arrastre (`e.dataTransfer`). Este actúa como una caja de seguridad o contenedor temporal de memoria encargado de custodiar la información durante el viaje del objeto desde el origen hasta su destino final.

### 📥 Inserción con `setData(formato, valor)`
Este método almacena la información durante el evento `dragstart`. Requiere dos argumentos de tipo cadena de texto:
1. **Formato**: El tipo de datos (por ejemplo, `text/plain`, `text/html` o formatos personalizados).
2. **Valor**: La cadena de texto real o el ID del recurso que se desea transportar.

```javascript
// Dentro del evento dragstart del objeto
e.dataTransfer.setData("text/plain", objeto.id);
```

### 📤 Extracción con `getData(formato)`
Este método recupera la información durante `dragstart` (lectura y escritura) o `drop` (solo lectura); en eventos protegidos se pueden consultar los formatos en `types`, pero no la carga útil. Requiere el formato exacto con el que fue registrado inicialmente.

```javascript
// Dentro del evento drop de la zona destino
const idRecuperado = e.dataTransfer.getData("text/plain");
// Comprobar que pertenece al conjunto permitido antes de utilizarlo.
const elementoArrastrado = document.getElementById(idRecuperado);
```

---

# Analogías del mundo real

### 1. El Camión de Mudanzas (`dataTransfer`) 🚚
* **`setData()`** representa el momento en que cargas las cajas con tus pertenencias en el camión en tu casa de origen (`dragstart`). No puedes meter más cosas al camión a mitad de camino.
* **`getData()`** representa la apertura de las compuertas del camión para descargar las cajas únicamente cuando este ya ha estacionado de manera segura en el garaje de tu nuevo hogar (`drop`).

### 2. El Tapete de Bienvenida de una Tienda (`dragenter` y `dragleave`) 🚪
* Cuando das el primer paso dentro de la tienda, suena una campana de aviso (`dragenter`). Si decides dar marcha atrás y salirte del local sin comprar nada, la campana deja de sonar y la tienda vuelve a su estado normal (`dragleave`).

---

# Diagrama de flujo del ciclo de arrastre

```
   [ Objeto con draggable="true" ]
                  │
                  ▼
         ( Evento dragstart )  ──► Se define la carga útil con e.dataTransfer.setData()
                  │
                  ▼
         ( Evento drag )       ──► Ciclo continuo de movimiento en pantalla
                  │
                  ▼
     ¿Entra en Zona de Destino?
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
    [ SÍ ]                [ NO ] ──► ( Evento dragend ) ──► Cancela la operación
        │
        ▼
   ( Evento dragenter )        ──► Ilumina visualmente la zona receptora
        │
        ▼
   ( Evento dragover ) ──► Ejecuta e.preventDefault() para desbloquear la zona
        │
        ▼
    ¿Se suelta el objeto?
        │
        ├───────────────────┐
        ▼                   ▼
    [ SÍ ]                [ NO ] ──► ( Evento dragleave ) ──► Restaura interfaz original
        │
        ▼
    ( Evento drop )            ──► Recupera datos con e.dataTransfer.getData() y aplica cambios
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Cancela siempre los eventos por defecto en `dragover`:** Si olvidas invocar `e.preventDefault()`, el puntero del mouse mostrará un icono de bloqueo y el evento `drop` jamás se ejecutará.
* **Utiliza clases CSS para los cambios de estado visual:** Modifica los estilos añadiendo o removiendo clases (`zona.classList.add('highlight')`) en los eventos de zona en lugar de escribir estilos en línea directamente en JavaScript.

### ❌ Errores Comunes
* **Intentar leer `getData()` en una fase protegida:** Por motivos estrictos de seguridad del navegador, los datos guardados en `dataTransfer` están protegidos y aislados de la lectura durante los eventos intermediarios como `dragover` o `dragenter`; si intentas leerlos ahí, devolverán una cadena vacía.

---

# Ejemplo práctico: Implementando un Texturizador

A continuación se presenta un desarrollo integrado donde se arrastran miniaturas de texturas hacia un lienzo central para cambiar de forma dinámica su patrón de fondo interactivo:

```html
<!-- Los botones permiten tanto arrastre nativo como selección sin arrastrar. -->
<button id="textura-madera" class="textura" draggable="true">Madera</button>
<button id="textura-metal" class="textura" draggable="true">Metal</button>
<div id="canvas-destino" class="drop-zone" style="min-height: 100px; border: 1px solid">
    <p role="status">Arrastra o selecciona una textura</p>
</div>
```

```javascript
// Ejecuta después del HTML; los patrones son fijos y no requieren imágenes remotas.
const texturas = document.querySelectorAll(".textura");
const lienzo = document.getElementById("canvas-destino");
const catalogo = new Map([
    ["textura-madera", "repeating-linear-gradient(45deg, #78350f 0 12px, #92400e 12px 24px)"],
    ["textura-metal", "linear-gradient(135deg, #334155, #94a3b8, #1e293b)"]
]);

// Una sola lógica para teclado, toque, clic y drop: nunca se aplica CSS externo.
function aplicar(id) {
    if (!catalogo.has(id)) {
        lienzo.querySelector("p").textContent = "Textura no admitida.";
        return;
    }
    lienzo.style.background = catalogo.get(id);
    lienzo.querySelector("p").textContent = "Textura aplicada: " + id;
}
texturas.forEach(textura => {
    textura.addEventListener("dragstart", ({ dataTransfer, currentTarget }) => {
        dataTransfer.setData("text/plain", currentTarget.id); // Solo se transfiere el ID.
        dataTransfer.effectAllowed = "copy"; // No se mueve la miniatura original.
        currentTarget.classList.add("arrastrando");
    });
    textura.addEventListener("dragend", ({currentTarget}) => currentTarget.classList.remove("arrastrando"));
    textura.addEventListener("click", () => aplicar(textura.id)); // Botón: Enter, Espacio o toque.
});
lienzo.addEventListener("dragenter", () => lienzo.classList.add("zona-activa"));
lienzo.addEventListener("dragleave", e => {
    if (!lienzo.contains(e.relatedTarget)) lienzo.classList.remove("zona-activa");
});
lienzo.addEventListener("dragover", e => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
});
lienzo.addEventListener("drop", e => {
    e.preventDefault();
    lienzo.classList.remove("zona-activa");
    aplicar(e.dataTransfer.getData("text/plain"));
});
```

El ejemplo conserva la selección después de soltar; `currentTarget` identifica al elemento cuyo manejador se ejecuta, aunque el evento nazca en un hijo. Prueba arrastrar texto que no corresponda a un ID: se rechaza sin cambiar el fondo. Si necesitas transportar varios formatos, `setData("text/url-pattern", "...")` es una clave personalizada de ejemplo, pero no debes aplicar directamente CSS o HTML recibido. Si el patrón se obtiene de otro origen, valida el identificador y resuelve el valor en un catálogo propio.

---

# Resumen técnico

* **El ciclo de vida** del arrastre se divide conceptualmente en dos frentes: el control del objeto emisor (`dragstart`, `drag`, `dragend`) y el control de la zona receptora (`dragenter`, `dragover`, `dragleave`, `drop`).
* **El atributo `draggable="true"`** es el interruptor de encendido mandatorio en HTML para otorgarle propiedades de arrastre a cualquier nodo de la estructura jerárquica del DOM.
* **El método `e.preventDefault()`** debe ser invocado de forma mandatoria en los eventos de movimiento intermedios de la zona objetivo para abrir los canales de comunicación y permitir la liberación del objeto.
* **El objeto `dataTransfer`** no garantiza autenticidad, integridad ni persistencia del dato; transporta cadenas y archivos mediante los métodos `setData()` y `getData()`.


---

# Conceptos Complementarios: Archivos del Escritorio (`dataTransfer.files`) y `dropEffect`

### 1. Recibir archivos arrastrados desde el sistema operativo
Cuando el usuario arrastra un archivo desde su explorador hacia una zona web, el evento `drop` expone la lista de archivos en **`e.dataTransfer.files`**:
```javascript
zona.addEventListener("drop", (e) => {
    e.preventDefault();
    const archivos = e.dataTransfer.files;
    if (archivos.length > 0) {
        console.log("Archivo soltado:", archivos[0].name);
    }
});
```

### 2. Control visual de la operación (`effectAllowed` y `dropEffect`)
* En `dragstart`: `e.dataTransfer.effectAllowed = "move"` (o `"copy"`, `"link"`).
* En `dragover`: `e.dataTransfer.dropEffect = "move"` para que el cursor del sistema muestre el icono correcto de mover/copiar.

---

# Ejercicios

## Nivel 1
Habilita el atributo `draggable="true"` en un elemento `#ficha` y registra un evento `dragstart` que guarde el texto `"ficha-azul"` usando `e.dataTransfer.setData("text/plain", ...)`.

## Nivel 2
Configura una zona receptora `#tablero` escuchando `dragover` (sin olvidar `e.preventDefault()`) y `drop`, recuperando el dato guardado con `getData("text/plain")` para mostrarlo en consola.

## Nivel 3
Implementa un sistema de dos listas (`#pendientes` y `#completadas`) donde puedas arrastrar cualquier tarjeta `.tarea` de una columna a otra añadiendo una clase visual `.sobre-zona` durante `dragenter` y removiéndola en `dragleave` y `drop`.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
const ficha = document.getElementById("ficha");
ficha.addEventListener("dragstart", (e) => {
    e.dataTransfer.setData("text/plain", "ficha-azul");
});
```

## Solución Nivel 2
```javascript
const tablero = document.getElementById("tablero");
tablero.addEventListener("dragover", (e) => e.preventDefault());
tablero.addEventListener("drop", (e) => {
    e.preventDefault();
    const dato = e.dataTransfer.getData("text/plain");
    console.log("Elemento soltado:", dato);
});
```

## Solución Nivel 3
```javascript
const zonas = document.querySelectorAll(".columna");
document.querySelectorAll(".tarea").forEach((t) => {
    t.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", t.id));
});

zonas.forEach((zona) => {
    zona.addEventListener("dragover", (e) => e.preventDefault());
    zona.addEventListener("dragenter", () => zona.classList.add("sobre-zona"));
    zona.addEventListener("dragleave", () => zona.classList.remove("sobre-zona"));
    zona.addEventListener("drop", (e) => {
        e.preventDefault();
        zona.classList.remove("sobre-zona");
        const id = e.dataTransfer.getData("text/plain");
        const tarea = document.getElementById(id);
        if (tarea?.matches('.tarea') && tarea.closest('.columna')) zona.appendChild(tarea);
    });
});
```

---

# Hoja de Trucos (Cheatsheet)

| Evento / Propiedad | Objetivo | Cuándo ocurre |
| :--- | :--- | :--- |
| `dragstart` | Elemento arrastrado | Al iniciar el arrastre (`setData`) |
| `dragover` | Zona receptora | Continuo encima (`e.preventDefault()` obligatorio) |
| `drop` | Zona receptora | Al soltar (`e.preventDefault()` + `getData` / `files`) |
| `dragend` | Elemento arrastrado | Al finalizar o cancelar el arrastre |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA COMPLETA — API de Drag & Drop en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **WHATWG HTML Living Standard, Drag and drop:** <https://html.spec.whatwg.org/multipage/dnd.html> (almacén, fases y eventos).
- **MDN FileReader loadend:** <https://developer.mozilla.org/en-US/docs/Web/API/FileReader/loadend_event>.
- **MDN FileReader abort:** <https://developer.mozilla.org/en-US/docs/Web/API/FileReader/abort>.
- **MDN URL.revokeObjectURL:** <https://developer.mozilla.org/en-US/docs/Web/API/URL/revokeObjectURL_static>.

## Práctica de diagnóstico

**Prerrequisitos.** Eventos del DOM.

Arrastra un elemento sobre un destino sin aceptar dragover.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Para habilitar drop cancela el comportamiento predeterminado de dragover.


## Laboratorio reproducible: diferencia entre gesto, modelo y archivo local

**Preparación:** abre la presentación de Drag & Drop y la práctica vinculada File Reader. No se necesita un servidor externo. El editor de la presentación trabaja con modelos JavaScript; una llamada manual a un manejador o un `new DataTransfer()` no certifican un gesto nativo ni su modo protegido.

1. Arrastra el círculo hasta el cuadrado; observa `dragstart`, `dragover` y `drop`. Repite saliendo antes de soltar: no hay recepción; el origen recupera su estado en `dragend`. El botón de simulación describe la secuencia, no dispara los mismos eventos del navegador.
2. Selecciona una textura con Tab y Enter o Espacio. Repite arrastrando esa textura: compara el fondo y el resultado. Arrastra una selección de texto ajena y verifica que no se interprete como HTML o CSS.
3. Crea un archivo `prueba.txt` con el texto literal `<b>hola</b>`. Selecciónalo y suéltalo en File Reader: ambos caminos entregan el mismo resultado y no crean una etiqueta de negrita.
4. Elige un archivo vacío o uno de formato no admitido, y después un PNG válido. El progreso representa la lectura de bytes, no la decodificación; un medio dañado puede fallar después.
5. Elige dos archivos rápidamente y verifica que solo aparezca el último. El lector anterior se aborta y se descartan los callbacks tardíos. La URL temporal de una imagen o vídeo se revoca al sustituirlo o abandonar la página. El límite de 20 MiB pertenece a esta demostración (no es un límite de FileReader).

**Predicción:** durante `dragover` nativo, `types` puede anunciar `text/plain` aunque `getData("text/plain")` sea vacío. Los archivos del explorador se obtienen de `files` al soltar; no dependen de un `dragstart` de nuestro documento.

### Evaluación y solución razonada

- ¿Por qué un evento sintético con un objeto de datos no prueba el modo protegido? **Respuesta:** el modo depende del almacén y las fases gestionadas por el navegador durante un gesto, no del nombre del evento.
- ¿Por qué validar incluso si la aplicación produce un ID correcto? **Respuesta:** el origen puede ser externo; la validación y las salidas literales evitan interpretar entradas no confiables.
- ¿Qué diferencia a `load` de `loadend`? **Respuesta:** `load` informa éxito de lectura; `loadend` también se ejecuta tras error o aborto. Ninguno acredita la decodificación de un vídeo.
- Reto autónomo: diseña un tablero de tareas con una acción equivalente «Mover a…» accesible por teclado. Verifica que un ID desconocido no mueve nodos y que el foco permanece en un control lógico. Alternativa: botones en cada tarjeta o un selector con destino explícito.
