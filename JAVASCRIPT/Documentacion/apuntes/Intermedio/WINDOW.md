# 🌐 GUÍA OBJETO WINDOW EN JAVASCRIPT

**Nivel:** Intermedio (M24).  
**Prerrequisitos:** DOM (M18), eventos (M19), funciones y condicionales.  
**Objetivos verificables:** distinguir Window, Document y objeto global; tratar apertura bloqueada, cierre y mismo origen; comparar diálogo nativo y modal con teclado; medir viewport y desplazamiento. No requiere Node ni servicios externos.

---


## 🌎 ¿QUÉ ES EL OBJETO `window`?

El objeto `window` es el objeto principal del navegador.

Representa toda la ventana del navegador donde se ejecuta JavaScript.

TODO en el navegador vive dentro de `window`.

---

## 🧠 PIÉNSALO ASÍ

```txt
NAVEGADOR
 └── WINDOW
      ├── DOCUMENT (HTML)
      ├── SCREEN
      ├── LOCATION
      ├── HISTORY
      ├── CONSOLE
      ├── ALERT
      ├── PROMPT
      └── MUCHAS MÁS...
```

---

## 🔥 IMPORTANTE

Cuando escribes:

```js
alert("Hola")
```

REALMENTE estás escribiendo:

```js
window.alert("Hola")
```

El navegador permite omitir `window`.

---

## 🧩 RELACIÓN ENTRE WINDOW Y DOM

```txt
WINDOW
 └── DOCUMENT
      └── HTML
           └── BODY
                └── ELEMENTOS
```

---

## 🚪 OPEN(), CLOSE(), CLOSED Y STOP()

---

### 🔓 `window.open()`

Abre una nueva ventana o pestaña.

---

#### 📌 Sintaxis

```js
window.open(url, nombre, configuraciones)
```

---

#### ✅ Ejemplo básico

```js
window.open("https://google.com")
```

---

#### 🧠 VISUAL

```txt
Página actual
     ↓
window.open()
     ↓
Nueva pestaña
```

---

#### ✅ Ejemplo PRO

```js
window.open(
    "https://google.com",
    "MiVentana",
    "width=600,height=400"
)
```

---

#### 🔍 EXPLICACIÓN

| Parte     | Significado    |
| --------- | -------------- |
| width     | ancho          |
| height    | alto           |
| MiVentana | nombre interno |

---

### 🎛️ CONFIGURACIONES COMPLETAS DE `window.open()`

| Opción     | Valor  | Descripción                  |
| ---------- | ------ | ---------------------------- |
| width      | número | Ancho de la ventana          |
| height     | número | Alto de la ventana           |
| left       | número | Distancia desde la izquierda |
| top        | número | Distancia desde arriba       |
| toolbar    | yes/no | Mostrar barra herramientas   |
| menubar    | yes/no | Mostrar menú                 |
| location   | yes/no | Mostrar barra dirección      |
| status     | yes/no | Mostrar barra estado         |
| scrollbars | yes/no | Mostrar scroll               |
| resizable  | yes/no | Permitir redimensionar       |

---

#### ✅ Ejemplo completo

```js
const ventana = window.open(
    "https://google.com",
    "MiVentana",
    "width=800,height=600,left=100,top=50,toolbar=no,menubar=no,location=no,scrollbars=yes,resizable=yes"
)
```

---

### ⚠️ LIMITACIÓN IMPORTANTE

Los navegadores modernos pueden bloquear ventanas emergentes.

Necesita una acción del usuario:

```js
button.addEventListener('click', () => {
    window.open("https://google.com")
})
```

---

### 🔄 INTERACTUAR CON LA VENTANA ABIERTA

```js
// Ejecutar desde un botón. about:blank hereda el origen de quien abre.
const ventana = window.open("", "_blank", "width=400,height=300");
if (ventana && !ventana.closed) {
    ventana.document.title = "Mi Ventana";
    const titulo = ventana.document.createElement("h1");
    titulo.textContent = "Hola";
    ventana.document.body.replaceChildren(titulo);
}
// No intentes leer el DOM de un sitio de otro origen.
```

---

### ❌ `window.close()`

Cierra una ventana.

---

#### ✅ Ejemplo

```js
window.close()
```

---

#### ⚠️ IMPORTANTE

Solo funciona correctamente si la ventana fue abierta con JavaScript.

---

#### 🧠 Ejemplo real

```js
const ventana = window.open("https://google.com")

if (ventana && !ventana.closed) ventana.close();
```

---

### 🔍 `window.closed`

Propiedad de **sólo lectura** que devuelve un booleano. Es fundamental para evitar errores al intentar manipular una ventana que el usuario ya cerró.

---

#### ✅ Ejemplo

```js
const ventana = window.open("https://google.com")
if (ventana) {
    console.log(ventana.closed); // false
}
```

---

#### 📌 Resultado

```txt
false
```

Si el usuario la cierra:

```txt
true
```

---

### 🛑 `window.stop()`

Detiene la carga de la página.

Es como presionar la ❌ del navegador mientras carga.

---

#### ✅ Ejemplo

```js
window.stop()
```

---

#### 🧠 CASO REAL

Detener imágenes pesadas o scripts lentos.

---

## 🚨 ALERT(), PROMPT(), CONFIRM() Y PRINT()

---

### 🚨 `alert()`

Muestra una alerta.

---

#### ✅ Ejemplo

```js
alert("Hola mundo")
```

---

#### 🧠 VISUAL

```txt
┌─────────────┐
│ Hola mundo  │
│      OK     │
└─────────────┘
```

---

#### ⚠️ PROBLEMA

Bloquea toda la página hasta cerrarse.

---

### 🖨️ `print()`

Abre la ventana de impresión.

---

#### ✅ Ejemplo

```js
window.print()
```

---

#### 🧠 CASO REAL

Facturas, certificados y reportes PDF.

---

### ✍️ `prompt()`

Pide información al usuario.

---

#### ✅ Ejemplo

```js
const nombre = prompt("¿Cómo te llamas?")
```

---

#### 🧠 VISUAL

```txt
┌─────────────────────┐
│ ¿Cómo te llamas?    │
│ [______________]    │
│  OK    CANCELAR     │
└─────────────────────┘
```

---

#### 📌 Resultado

```js
console.log(nombre)
```

---

#### ⚠️ IMPORTANTE

Devuelve cadena (posiblemente vacía) si se acepta, o null si se cancela.

---

#### ❌ Error común

```js
const edad = prompt("Edad")

console.log(edad + 10)
```

Resultado:

```txt
2010
```

---

#### ✅ Solución

```js
const respuesta = prompt("Edad");
if (respuesta !== null && respuesta.trim() !== "") {
    const edad = Number(respuesta);
    if (Number.isFinite(edad) && edad >= 0) console.log(edad + 10);
}
```

---

### ✅ `confirm()`

Muestra una confirmación.

---

#### ✅ Ejemplo

```js
const respuesta = confirm("¿Deseas eliminar?")
```

---

#### 📌 Retorna

| Botón    | Resultado |
| -------- | --------- |
| OK       | true      |
| Cancelar | false     |

---

#### 🧠 Ejemplo real

```js
if(confirm("¿Salir?")){
    console.log("Saliendo...")
}
```

---

## 🧠 DIAGRAMAS VISUALES

---

### 🌎 ESTRUCTURA GENERAL DEL NAVEGADOR

```txt
NAVEGADOR
 └── WINDOW
      ├── DOCUMENT
      ├── SCREEN
      ├── LOCATION
      ├── HISTORY
      ├── ALERT
      ├── PROMPT
      └── CONFIRM
```

---

### 🪟 APERTURA DE VENTANAS

```txt
Página actual
     ↓
window.open()
     ↓
Nueva pestaña/ventana
```

---

### 🧾 INTERACCIÓN CON EL USUARIO

```txt
USUARIO
   ↓
prompt()
   ↓
Dato ingresado
   ↓
JavaScript procesa información
```

---

## 🚀 CASOS PRÁCTICOS

---

### ✅ Abrir ventana personalizada

```js
window.open(
    "https://google.com",
    "MiVentana",
    "width=500,height=500"
)
```

---

### ✅ Confirmar eliminación

```js
const eliminar = confirm("¿Eliminar producto?")

if(eliminar){
    console.log("Producto eliminado")
}
```

---

### ✅ Solicitar edad

```js
const respuesta = prompt("¿Edad?");
if (respuesta !== null && respuesta.trim() !== "") {
    const edad = Number(respuesta);
    if (Number.isInteger(edad) && edad >= 18) alert("Mayor de edad");
}
```

---

### ✅ Imprimir página

```js
window.print()
```

---

## ❌ ERRORES COMUNES

---

### ❌ Usar `prompt()` como número

```js
prompt() // devuelve string
```

---

### ❌ Abusar de `alert()`

Muchos alerts:

```txt
❌ Mala experiencia
❌ Bloquea interfaz
❌ Se ve anticuado
```

---

### ❌ Intentar cerrar pestañas normales

```js
window.close()
```

No siempre funciona.

---

### ❌ Abrir ventanas sin interacción

```js
window.open("https://google.com")
```

Puede ser bloqueado.

---

## ✅ BUENAS PRÁCTICAS PRO

---

### ✅ Usa `confirm()` para acciones peligrosas

```js
if(confirm("¿Eliminar cuenta?")){
    console.log("Cuenta eliminada")
}
```

---

### ✅ Convierte `prompt()` a número si es necesario

```js
const numero = Number(prompt("Número"))
```

---

### ✅ Evita exceso de alertas

Mejor usar:

```txt
✔ modales personalizados
✔ notificaciones visuales
✔ componentes UI modernos
```

---

### ✅ Usa `window.open()` con tamaños controlados

```js
window.open(
    "https://google.com",
    "Ventana",
    "width=600,height=400"
)
```

---

## 🧠 DEBUGGING

---

### ✅ Ver objeto window

```js
console.log(window)
```

---

### ✅ Verificar si ventana está cerrada

```js
console.log(ventana ? ventana.closed : "Sin referencia")
```

---

### ✅ Detener carga página

```js
window.stop()
```

---

### ✅ Ver datos ingresados

```js
const dato = prompt("Dato")
console.log(dato)
```

---

## 🚀 MINI PROYECTO PRÁCTICO

---

### 🎯 OBJETIVO

Crear una página que:

✅ pregunte nombre
✅ confirme entrada
✅ muestre alert
✅ abra una ventana

---

### ✅ Código

```js
const entrada = prompt("¿Nombre?");
const nombre = entrada?.trim();

const entrar = Boolean(nombre) && confirm(`Hola ${nombre}, ¿entrar?`)

if(entrar){

    alert(`Bienvenido ${nombre}`)

    const ventana = window.open(
        "", // ventana local de demostración; no requiere red
        "_blank",
        "width=600,height=400"
    )

    console.log(ventana ? ventana.closed : "Sin referencia de ventana");

}else{

    alert("Acceso cancelado")

}
```

---

## 🧠 RESUMEN FINAL

| Método/Propiedad | Función          |
| ---------------- | ---------------- |
| open()           | abrir ventana    |
| close()          | cerrar ventana   |
| closed           | saber si cerró   |
| stop()           | detener carga    |
| alert()          | mostrar alerta   |
| prompt()         | pedir datos      |
| confirm()        | confirmar acción |
| print()          | imprimir página  |

---

## 🏆 CONCLUSIÓN

El objeto `window` es el centro del navegador.

Dominarlo te permite:

✅ controlar ventanas
✅ interactuar con usuarios
✅ detener cargas
✅ abrir pestañas dinámicas
✅ crear experiencias reales

Es una de las bases MÁS importantes del desarrollo web frontend profesional.

---

## 🚀 Alternativas Modernas a `alert()`, `prompt()` y `confirm()`

Los diálogos nativos (`alert`, `prompt`, `confirm`) suspenden el flujo de script que espera la respuesta (el navegador puede suprimirlos) y no se pueden estilizar. En aplicaciones modernas se utiliza la etiqueta HTML nativa **`<dialog>`** con `.showModal()`:

```javascript
const modal = document.querySelector("#mi-dialogo");
modal.showModal(); // Abre modal accesible con soporte nativo para tecla ESC y ::backdrop
```

Además, al usar `window.open(url, "_blank", "noopener,noreferrer")`, evita que la pestaña abierta acceda a `window.opener` (protección contra tabnabbing); puede devolver null aun cuando se abra la página. No se usa ese modo cuando el ejercicio necesita controlar una ventana local de confianza.

---

## 📋 HOJA DE TRUCOS (CHEATSHEET)

| Propiedad / Método | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `window.open(url, target, features)` | Abre nueva pestaña o ventana segura. | `window.open(url, "_blank", "noopener,noreferrer")` |
| `ventana.close()` / `.closed` | Cierra ventana abierta por script y verifica estado. | `if (win && !win.closed) win.close();` |
| `window.innerWidth` / `innerHeight` | Ancho y alto del área visible del viewport. | `console.log(window.innerWidth)` |
| `window.devicePixelRatio` | Relación de píxeles físicos y CSS de la página; puede cambiar con zoom. | `window.devicePixelRatio` |
| `dialog.showModal()` | Reemplazo moderno, no bloqueante, de `alert`/`confirm`. | `document.querySelector("dialog").showModal()` |
| `window.print()` | Abre el diálogo de impresión del navegador. | `btnPrint.onclick = () => window.print()` |
| `window.stop()` | Detiene la descarga de recursos de la página. | `window.stop()` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🌐 GUÍA OBJETO WINDOW EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Eventos.

Abre una ventana bloqueada por el navegador y examina el retorno.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Si recibes null, ofrece un enlace y evita acceder a la ventana.

## Laboratorio autónomo de ventanas y diálogo accesible
Window es el contexto de navegación, como el marco de un escritorio; document es su hoja de contenido. Un WindowProxy puede seguir representando una ventana aunque navegue a otro origen. No es permiso para leer el DOM. En scripts clásicos, var global puede ser propiedad de Window; let/const global y declaraciones de módulo no tienen esa equivalencia; Node no ofrece window.

```text
clic → window.open → referencia o null
                          ↓
                 mismo origen + abierta → acceso al documento
                 otro origen → no leer DOM
```

1. Abre window.html. Antes de abrir, consulta estado; solicita ventana en blanco, lee closed y ciérrala. Si se bloquea la apertura, registra null y usa el diálogo local. No desactives protecciones.
2. Abre el modal con Tab/Enter. Envía solo espacios: permanece abierto. Confirma nombre ficticio; verifica texto y retorno de foco.
3. Vuelve a abrir, cancela con Escape; no debe conservar confirmación anterior. Prueba Cancelar explícito.
4. En inspector Window, reduce ancho, compara innerWidth y outerWidth; cambia selección a scroll. En marco incrustado las medidas son de su contexto.

## Ejercicios y evaluación
- Guiado: obtener ancho/alto interior y exterior; registrar una medida antes/después.
- Semiguiado: convertir prompt a número, distinguir cancelar, vacío, inválido y cero.
- Autónomo: reconstruir diálogo de confirmación con nombre accesible, validación, cancelar/Escape y retorno de foco. Alternativa enlace local si popup no está disponible.
- Evaluación: demuestra cuatro estados del valor, explica el límite cross-origin, prueba cancelar después de confirmar; no se acredita dominio por ejecutar referencia.

### Ayudas progresivas
1. Conceptual: open puede dar null; dialog conserva returnValue.
2. Herramienta: trim, Number.isFinite, showModal, close, eventos cancel y close.
3. Procedimiento: primero null/vacío, luego conversión; reinicia returnValue al abrir y restaura foco.
4. Solución: compara tu implementación con Window.js y este caso puro.

### Solución razonada
```javascript
function leerCantidad(valor) {
    if (valor === null) return "cancelado";
    if (valor.trim() === "") return "vacío";
    const numero = Number(valor);
    return Number.isFinite(numero) ? numero : "inválido";
}
console.log([null, "", "hola", "0", "12"].map(leerCantidad));
// ["cancelado", "vacío", "inválido", 0, 12]
```
El diálogo del ejercicio es formulario method="dialog": submit establece returnValue a confirmación; Escape no debe reutilizar resultado antiguo. Enlaces externos no necesitan acceso a ventana, usa noopener; la demostración local controlada se conserva.

Referencias: [Window](https://developer.mozilla.org/en-US/docs/Web/API/Window), [open](https://developer.mozilla.org/en-US/docs/Web/API/Window/open), [same-origin](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy), [HTMLDialogElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement).
