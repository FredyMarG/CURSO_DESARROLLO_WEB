# GUÍA COMPLETA — Funciones Flecha y Conceptos Avanzados de Funciones en JavaScript

> **Nivel:** JavaScript · Fundamentos (M13).  
> **Prerrequisitos:** Variables, operadores, condicionales, arrays y funciones (M01–M12). Objetos, this, clases, excepciones y temporizadores se presentan como adelantos y se practican de nuevo tras sus módulos respectivos.  
> **Objetivos:** Dominar el comportamiento de las funciones flecha, comprender la gestión avanzada del contexto `this`, y asimilar patrones clave del lenguaje como la recursividad, las cláusulas (closures), la desestructuración moderna y la manipulación avanzada de parámetros.

---

# ¿Por qué aparecieron las Funciones Flecha?

Las funciones flecha (o *arrow functions*) se introdujeron en **ECMAScript 6 (ES6)** en el año 2015. No aparecieron simplemente como una alternativa cosmética para escribir menos código, sino para resolver dos problemas históricos del lenguaje:

1. **Verbosidad excesiva:** Reducir el ruido visual en el código eliminando la necesidad de escribir las palabras clave `function` y `return` de manera repetitiva, especialmente en funciones cortas o funciones de callback.
2. **La pérdida de contexto de `this`:** Solucionar los dolores de cabeza que provocaban las funciones tradicionales al cambiar el valor de `this` dentro de métodos internos, callbacks o temporizadores, lo que obligaba a los desarrolladores a recurrir a trucos como `var self = this;` o la invocación explícita de `.bind(this)`.

---

# Sintaxis compacta y retornos implícitos

Una de las características más potentes de las funciones flecha es su capacidad de reducir el código a una sola línea gracias al **retorno implícito**.

Si el cuerpo de la función contiene **una sola expresión**, se pueden omitir por completo las llaves `{}` y la palabra clave `return`. El motor de JavaScript entiende que el resultado de esa expresión única debe devolverse inmediatamente al invocador.

```javascript
// Antigua forma (Función tradicional)
const duplicarTradicional = function(numero) {
    return numero * 2;
};

// Nueva forma (Función flecha con retorno implícito)
const duplicarFlecha = numero => numero * 2; 
```

---

# Reglas de parámetros: ¿Cuándo usar paréntesis?

La presencia de los paréntesis a la izquierda de la flecha (`=>`) está estrictamente determinada por la cantidad de parámetros que la función requiere recibir:

### 1. Un solo parámetro (Paréntesis Opcionales)
Si se declara un único parámetro que sea un identificador simple (sin valor por defecto, rest ni desestructuración), los paréntesis son opcionales, permitiendo una escritura ultra limpia.
```javascript
const saludar = nombre => `Hola ${nombre}`;
```

### 2. Cero parámetros (Paréntesis Obligatorios)
Si la función no recibe ningún argumento, es estrictamente necesario colocar los paréntesis vacíos para mantener la validez sintáctica.
```javascript
const inicializar = () => console.log("Sistema listo");
```

### 3. Múltiples parámetros (Paréntesis Obligatorios)
Si la función recibe dos o más argumentos separados por comas, los paréntesis deben incluirse de forma obligatoria.
```javascript
const sumar = (a, b) => a + b;
```

---

# Retorno de objetos literales

Cuando se desea utilizar un retorno implícito para devolver un **objeto literal**, ocurre una ambigüedad sintáctica. En JavaScript, las llaves `{}` sirven tanto para definir el bloque de código del cuerpo de una función como para declarar la estructura de un objeto literal.

Si intentas escribir la función de la siguiente forma, el motor interpretará las llaves como el bloque de la función, de modo que una etiqueta simple devuelve `undefined` y el caso con dos propiedades separadas por coma produce `SyntaxError`:
```javascript
// ❌ INCORRECTO: El motor piensa que las llaves definen el cuerpo ejecutable de la función
const crearUsuario = id => { id: id; }; // Válido: bloque con etiqueta, sin return.
console.log(crearUsuario(1)); // undefined
// const invalida = (id, nombre) => { id: id, nombre: nombre }; // SyntaxError (no ejecutar) 
```

Para solucionarlo, debes **envolver el objeto literal completo entre paréntesis `()`**. De esta forma, le indicas al intérprete que las llaves pertenecen a una expresión de valor que debe ser evaluada y retornada implícitamente:

```javascript
// ✅ CORRECTO: Envuelto entre paréntesis para forzar el retorno del objeto literal
const crearUsuario = (id, nombre) => ({ id: id, nombre: nombre });
```

---

# El comportamiento de `this` contextual (Ámbito léxico)

En las funciones tradicionales, el valor de la palabra clave `this` se define de forma dinámica por **la forma de invocación** la función. Esto causa que su contexto varíe constantemente según el entorno de ejecución.

Las funciones flecha cambian por completo esta regla: **no tienen su propio `this`**. En su lugar, capturan el valor de `this` del contexto que las rodea en el momento exacto en que son declaradas. A esto se le conoce como ámbito léxico (*lexical scope*).

```javascript
const contador = {
    valor: 0,
    iniciar: function() {
        // El receptor de un callback tradicional de setInterval depende de la implementación; no es el contador.
        const intervalo = setInterval(() => {
            // ✅ Gracias a la función flecha, 'this' sigue apuntando léxicamente al objeto 'contador'
            this.valor++;
            console.log(this.valor);
            if (this.valor === 3) clearInterval(intervalo); // Detiene la demostración.
        }, 1000);
    }
};
contador.iniciar(); // Imprime 1, 2 y 3; luego se detiene.
```

---

# Modos estrictos y el impacto en `this`

En JavaScript, activar el modo estricto (`"use strict";`) cambia, entre otras reglas, el `this` de una función ordinaria llamada sin receptor. Si invocas una función tradicional de forma suelta en el ámbito global bajo modo estricto, su `this` se evaluará como `undefined` en lugar de apuntar al objeto `window` o `global`.

Una flecha no tiene un enlace propio de `this`: conserva el del entorno que la contiene, que puede ser `undefined`. En un script clásico de navegador a nivel superior es `window`, incluso en modo estricto; en un módulo ECMAScript el `this` superior es `undefined`, y en un archivo CommonJS de Node es inicialmente `module.exports`. No equivale a `globalThis` en todos los entornos. El siguiente caso no depende del entorno:

```javascript
function fabrica() {
    "use strict";
    return () => this;
}
console.log(fabrica()() === undefined); // true
const receptor = {};
console.log(fabrica.call(receptor)() === receptor); // true
```

---

# Comportamiento con `call`, `apply` y `bind`

Las funciones tradicionales utilizan los métodos nativos del prototipo `call()`, `apply()` y `bind()` para alterar o forzar dinámicamente el valor de su contexto `this` durante la ejecución.

Si intentas invocar una función flecha utilizando estas herramientas, el lenguaje opera bajo las siguientes restricciones:
* Los argumentos normales que pases a través de `call`, `apply` o `bind` se enviarán y procesarán perfectamente.
* **El primer parámetro (el objeto que debe actuar como contexto de `this`) será completamente ignorado.**

```javascript
function crearSaludo() {
    return nombre => [this.nombre, nombre];
}
const mostrarNombre = crearSaludo.call({ nombre: "Origen" });
console.log(mostrarNombre.call({ nombre: "Carlos" }, "Ana")); // ["Origen", "Ana"]
```

---

# Restricciones: ¿Por qué no sirven como métodos de objetos?

Debido a que las funciones flecha heredan el `this` de su entorno exterior léxico, **no deben usarlas jamás para definir métodos dentro de un objeto literal** si necesitas que dicho método acceda a las propiedades internas del propio objeto.

```javascript
function crearCoche() {
    return {
        marca: "Toyota",
        // Retiene el receptor de crearCoche, no el objeto recién creado.
        obtenerMarca: () => `Este coche es un ${this.marca}`
    };
}
const coche = crearCoche.call({ marca: "Otra marca" });
console.log(coche.obtenerMarca()); // Este coche es un Otra marca
```

### La solución correcta:
Para los métodos de objetos, se debe utilizar la sintaxis abreviada de métodos introducida en ES6 (la cual preserva el comportamiento dinámico tradicional de `this`):
```javascript
const coche = {
    marca: "Toyota",
    obtenerMarca() { // ✅ Conserva el 'this' dinámico apuntando al objeto de la llamada
        return `Este coche es un ${this.marca}`;
    }
};
```

---

# Restricciones: La ausencia del constructor (`new`)

Las funciones flecha son funciones invocables, pero carecen del método interno oculto llamado `[[Construct]]`.

Por lo tanto, **no pueden ser llamadas jamás usando el operador `new`** para actuar como funciones constructoras de clases o instancias. Intentar hacerlo romperá la ejecución arrojando un error inmediato.

```javascript
const Persona = nombre => ({ nombre }); // Es una fábrica, no un constructor.

// ❌ ERROR CRÍTICO: TypeError: Persona is not a constructor
// const juan = new Persona("Juan"); // Descomenta únicamente para provocar TypeError. 
```

---

# La ausencia del objeto `arguments` y la propiedad `prototype`

Las flechas difieren en sus enlaces y capacidad de construcción; no se debe deducir de ello una garantía de consumo de memoria:

### 1. No tienen objeto `arguments`
En una función tradicional, la variable local `arguments` almacena un objeto similar a un array con todos los parámetros enviados a la función. Las funciones flecha no crean su propio `arguments`, pero pueden acceder al de una función envolvente. Si necesitas capturar parámetros dinámicos, debes usar la sintaxis moderna del **parámetro Rest (`...args`)**:

```javascript
// El valor de arguments depende del entorno envolvente.
function envolver(a) {
    const flecha = () => arguments[0];
    return flecha();
}
console.log(envolver(7)); // 7 

// ✅ CORRECTO: Usando parámetro Rest para capturar una lista dinámica en un array real
const miFuncionModerna = (...args) => console.log(args);
```

### 2. No tienen la propiedad `prototype`
Una flecha no tiene propiedad `.prototype` propia por defecto; aunque se le asigne una, no adquiere la capacidad interna de construcción `[[Construct]]`. Puede ser útil como callback o valor de una propiedad de un objeto.

---

# Restricciones sintácticas especiales

Las funciones flecha imponen restricciones de escritura muy particulares en el diseño del código fuente:

### ❌ Saltos de línea prohibidos antes de la flecha
No se permite colocar un salto de línea entre los parámetros de cierre y el token `=>`. El motor del navegador no sabrá cómo interpretar la instrucción y arrojará un error de sintaxis en la fase de análisis.

```javascript
// ❌ ERROR DE SINTAXIS (SyntaxError)
// const calcular = (a, b)
// => a + b;

// ✅ CORRECTO (Si el cuerpo es largo, el salto va estrictamente DESPUÉS de la flecha)
const calcularCorrecto = (a, b) => 
{
    return a + b;
};
```

### ❌ Prohibido el uso del operador `yield`
Una flecha no puede usar `yield` como expresión propia de un generador (una función generadora anidada sí puede usarlo). Esto significa que **es técnicamente imposible crear una función flecha generadora** (`function*`).

---

# Orden de parseo en el motor de JavaScript

Aunque la flecha (`=>`) no es un operador matemático ni de comparación convencional, tiene reglas de prioridad únicas durante la fase de lectura e interpretación del código (parseo). 

La flecha forma parte de la gramática de una expresión de función, no es un operador convencional. Al combinar con operadores, agrupa la función cuando sea necesario: `const fn = alternativa || (() => 0);`. El cuerpo de expresión puede contener una operación o un ternario. Un salto de línea antes de `=>` no es válido.

---

# Funciones Recursivas (Recursividad)

La **recursividad** es una técnica de programación donde una función se llama a sí misma para resolver un problema dividiéndolo en subtareas más pequeñas. Toda función recursiva requiere obligatoriamente una **condición base** para detener las llamadas y evitar un desbordamiento de memoria conocido como *Stack Overflow*.

Aunque la sintaxis de flecha no incluye un nombre de función propio (puede inferirse del binding), pueden ser recursivas perfectamente si se asignan a una constante o variable, permitiendo que hagan referencia a su propio identificador dentro de su cuerpo.

```javascript
// Cálculo de un factorial mediante una función flecha recursiva
const factorial = n => {
    if (!Number.isInteger(n) || n < 0 || n > 18) return null; // Dominio exacto con Number en este ejemplo.
    if (n <= 1) return 1; // Condición base: 0! y 1! = 1
    return n * factorial(n - 1); // Llamada recursiva
};

console.log(factorial(5)); // Imprime: 120
console.log(factorial(-1), factorial(2.5), factorial(19)); // null, null, null
```

---

# Cláusulas o Cierres (Closures)

Un **cierre** o *closure* es la combinación de una función empaquetada junto con referencias a su entorno léxico circundante. En términos sencillos, un closure le permite a una función interna **recordar y acceder a las variables de su función externa**, incluso después de que la función externa haya terminado de ejecutarse por completo.

Las funciones flecha son excelentes candidatas para escribir closures ultra compactos, muy comunes en la creación de fábricas de funciones o en la encapsulación de variables privadas.

```javascript
// Fábrica de contadores usando funciones flecha combinadas con closures
const crearContador = () => {
    let cuentaPrivada = 0; // Variable protegida por el entorno léxico
    
    return {
        incrementar: () => ++cuentaPrivada,
        obtenerValor: () => cuentaPrivada
    };
};

const miContador = crearContador();
console.log(miContador.incrementar()); // Imprime: 1
console.log(miContador.incrementar()); // Imprime: 2
console.log(miContador.obtenerValor()); // Imprime: 2 (cuentaPrivada está oculta al exterior)
```

---

# Parámetros por defecto: Validación antigua vs. actual

Los parámetros por defecto permiten inicializar una función con valores predeterminados en caso de que el invocador no envíe argumentos o envíe explícitamente el valor `undefined`.

### 🕰️ La validación antigua (Antes de ES6)
Históricamente, los desarrolladores debían evaluar de forma manual el estado de las variables dentro del cuerpo de la función utilizando operadores lógicos o typeof para asignar valores de respaldo:

```javascript
function configurarServidorAntiguo(puerto, timeout) {
    // Si puerto no es enviado, se evalúa como falso y toma 8080
    puerto = puerto || 8080; 
    // Si timeout es 0, el operador || fallaría erróneamente, por lo que requería validaciones más estrictas
    timeout = (typeof timeout !== "undefined") ? timeout : 5000;
    
    return `Servidor en puerto ${puerto} con timeout de ${timeout}ms`;
}
```

### 🚀 La validación moderna actual (ES6+)
Hoy en día, la inicialización se realiza directamente en la firma o cabecera de los parámetros de la función, limpiando por completo el código interno. Esta característica se acopla perfectamente con la estructura minimalista de las funciones flecha:

```javascript
// Parámetros por defecto integrados en una función flecha
const configurarServidor = (puerto = 8080, timeout = 5000) => 
    `Servidor en puerto ${puerto} con timeout de ${timeout}ms`;

console.log(configurarServidor()); // Usa ambos valores por defecto
console.log(configurarServidor(3000, 10000)); // Sobrescribe ambos valores
```

---

# Parámetros Rest (`...param`)

El parámetro **Rest** se representa con tres puntos suspensivos (`...`) seguidos del nombre de una variable. Su función es **capturar un número indefinido de argumentos adicionales pasados a la función y agruparlos automáticamente en un array real**.

Es la solución moderna y estándar que reemplaza al antiguo objeto `arguments`, permitiendo aplicar directamente métodos de arrays como `.map()`, `.filter()` o `.reduce()`.

```javascript
// La regla de oro: El parámetro Rest debe ir SIEMPRE al final de la lista de parámetros
const calcularTotal = (impuesto, ...precios) => {
    const subtotal = precios.reduce((acumulado, precio) => acumulado + precio, 0);
    return subtotal + (subtotal * impuesto);
};

console.log(calcularTotal(0.16, 10, 20, 30)); // 10, 20 y 30 se agrupan en el array 'precios'
```

---

# Desestructuración de Arrays y Objetos

La desestructuración (*destructuring*) es una expresión de JavaScript que permite desempacar valores de arrays o propiedades de objetos directamente en variables distintas, utilizando una sintaxis simétrica a la construcción de los mismos.

### 📦 Desestructuración de Objetos
Extrae propiedades basándose en el **nombre de la llave** del objeto. El orden en el que se declaren las variables no importa.

```javascript
const configuracion = { tema: "oscuro", fuente: "Helvetica", activo: true };

// Sintaxis de extracción directa
const { tema, fuente } = configuracion;
console.log(tema); // Imprime: "oscuro"

// Asignación con nombres de variables diferentes y valores por defecto
const { activo: cuentaActiva, idioma = "es" } = configuracion;
console.log(cuentaActiva); // Imprime: true
console.log(idioma); // Imprime: "es" (valor por defecto)
```

### 📐 Desestructuración de Arrays
Extrae valores basándose estrictamente en la **posición posicional** de los elementos dentro del array. Se utilizan los corchetes `[]`.

```javascript
const coordenadas = [40.7128, -74.0060, 25]; // Latitud, Longitud, Altitud

// Extracción posicional
const [latitud, longitud] = coordenadas;
console.log(latitud); // Imprime: 40.7128

// Omitir elementos intermedios dejando espacios vacíos
const [,, altitud] = coordenadas;
console.log(altitud); // Imprime: 25
```

---

# Desestructuración en Parámetros de Funciones

La potencia combinada de la desestructuración brilla cuando se aplica directamente en la firma de parámetros de una función (también conocida informalmente como **función desestructuradora**). 

En lugar de recibir un objeto completo y descomponerlo manualmente en su cuerpo, la función declara exactamente qué propiedades necesita extraer del argumento entrante, mejorando radicalmente la legibilidad del código.

```javascript
const producto = { id: 101, nombre: "Laptop", precio: 1200, stock: 45 };

// Función tradicional desestructurando el parámetro directamente en la firma
const procesarEnvio = ({ nombre, precio, stock }) => {
    return `Enviando ${nombre} que cuesta $${precio}. Stock restante: ${stock}`;
};

console.log(procesarEnvio(producto));
```

---

# Analogías del mundo real

### 1. El espejo reflectante (Para el contexto de `this`) 🪞
* Una función tradicional actúa como una cámara con flash propio: no importa a qué habitación entre, ella genera su propia luz dinámica basada en cómo decidas configurarla en ese instante.
* Una función flecha actúa como un espejo plano empotrado en la pared: carece de luz propia. Refleja fielmente la iluminación exacta de la habitación en la que fue construido. Si el entorno exterior cambia de luz, el espejo simplemente muestra el contexto preexistente.

### 2. El Archivador Automatizado (Para la Desestructuración) 🗂️
* Sin desestructuración, recibir un objeto es como recibir una caja gigante llena de carpetas. Tienes que abrir la caja, meter la mano, buscar la carpeta específica y sacarla manualmente línea por línea (`const tema = caja.tema`).
* Con la desestructuración en parámetros, es como si tuvieras un asistente robotizado en la entrada: tú le dejas la caja completa y él te entrega directamente en las manos solo los tres papeles exactos que le pediste, desechando el resto del embalaje al instante.

---

# Diagramas de flujo y contexto

### Flujo del ciclo de resolución de `this` en Funciones Flecha

```
   ¿Dónde se ejecuta el código global / padre?
                       │
                       ▼
    [ Ámbito Superior / Padre ] ──► Define un 'this' (Ej: Objeto 'Factura')
                       │
                       ▼
         ┌───────────────────────────┐
         │ Declaración Función Flecha│ ──► Captura el 'this' del padre permanentemente
         └─────────────┬─────────────┘
                       │
                       ▼
            ¿Se invoca con .call()? ──► El cambio de contexto es IGNORADO
                       │
                       ▼
           [ Ejecución del Cuerpo ] ──► Usa el 'this' original heredado ('Factura')
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Usa funciones flecha en métodos funcionales de arrays:** Son perfectas para operaciones concisas dentro de `.map()`, `.filter()`, `.reduce()` o en la captura de eventos asíncronos en cadenas de promesas.
* **Nombra tus funciones flecha asignándolas a constantes:** Al ser funciones anónimas por naturaleza, resguardarlas en una variable `const` ayuda al motor a identificar el nombre del elemento en los reportes de error de la consola (*stack traces*).
* **Usa el parámetro Rest en vez de arguments:** Garantiza que trabajas con un array legítimo de JavaScript, dándote acceso inmediato a herramientas de manipulación modernas.

### ❌ Errores Comunes
* **Intentar usar funciones flecha en listeners del DOM esperando el elemento interactivo:** Al adjuntar eventos a elementos HTML usando funciones flecha, `this` no apuntará al elemento que recibió la acción (como el botón), sino al `this` léxico del entorno envolvente.

```javascript
const boton = document.getElementById("miBoton");

// No presupongas que this es el botón; usa evento.currentTarget en una flecha.
// Incorrecto: boton.addEventListener("click", () => this.classList.add("activo"));
// Alternativa con flecha: el elemento está en currentTarget.
boton.addEventListener("click", evento => {
    evento.currentTarget.classList.add("activo");
});

// ✅ CORRECTO: Usar la estructura de función tradicional para enlazar el elemento dinámico
boton.addEventListener("click", function() {
    this.classList.add("activo"); 
});
```

* **Olvidar los paréntesis al retornar objetos literales implícitos:** Omitir los paréntesis al querer devolver un objeto en una sola línea causará un fallo de compilación o un comportamiento errático debido a la confusión sintáctica de las llaves.

---

# Ejercicios prácticos integradores

## Nivel 1 (Junior)
Optimiza la siguiente función tradicional pasándola a una estructura de función flecha moderna con retorno implícito en una sola línea, eliminando los paréntesis redundantes si el escenario lo permite:
```javascript
function calcularAreaCirculo(radio) {
    return Math.PI * radio * radio;
}
```

## Nivel 2 (Semi Senior)
Crea una función flecha llamada `crearCarrito` que implemente un *closure*. El entorno léxico debe resguardar un array privado de productos `const lista = [];`. La función debe retornar un objeto con dos métodos desestructuradores: `agregarProducto({ nombre, precio })` que añada un objeto al array, y `obtenerTotal()` que utilice un parámetro Rest o métodos de array modernos para calcular el costo total acumulado del carrito.

## Nivel 3 (Avanzado / Semi Senior)
Escribe un script que compare una flecha creada en un receptor conocido, la invoque con `.call()` y otros argumentos y luego intente usar `new`. Explica que `.call()` no falla: ignora su `thisArg` pero pasa datos. Captura el TypeError de `new` con try/catch (adelanto del módulo de excepciones).

---

# Resumen técnico

* **Las funciones flecha** ofrecen una sintaxis compacta ideal para escribir operaciones cortas y callbacks limpios sin verbosidad.
* **No poseen su propio `this`**, sino que lo heredan de forma fija del contexto que las rodea en el momento de su definición (ámbito léxico).
* **Los métodos de alteración de contexto** (`call`, `apply`, `bind`) no surten ningún efecto para cambiar el `this` de una función flecha.
* **Carecen de constructor**, por lo que lanzarían un TypeError si se intentan invocar mediante el operador `new`.
* **No crean un objeto `arguments` propio ni tienen una propiedad `.prototype` propia**, lo que las hace inadecuadas para patrones de herencia clásica u orientada a objetos en JavaScript.
* **La recursividad, los closures y las desestructuraciones en parámetros** se integran de forma natural y nativa dentro del ecosistema de las funciones flecha, potenciando la modularidad y la claridad del código JavaScript moderno.


---

# Solucionario de Ejercicios Integradores

## Soluciones de los tres enunciados

### Nivel 1 — Área del círculo (Math.PI se profundiza en M15)

```javascript
const calcularAreaCirculo = radio => Math.PI * radio * radio;
console.log(calcularAreaCirculo(0), calcularAreaCirculo(2)); // 0, 4π
```

### Nivel 2 — Carrito (objetos y métodos se profundizan en M16)

```javascript
const crearCarrito = () => {
    const lista = []; // Estado separado por cada llamada a la fábrica.
    return {
        agregarProducto({ nombre, precio }) {
            if (typeof nombre !== "string" || nombre.trim() === "" || !Number.isFinite(precio) || precio < 0) return false;
            lista.push({ nombre, precio }); // Guarda datos del producto, no el objeto de entrada.
            return true;
        },
        obtenerTotal() {
            return lista.reduce((total, producto) => total + producto.precio, 0);
        }
    };
};
const carrito = crearCarrito();
const otro = crearCarrito();
console.log(carrito.agregarProducto({ nombre: "Libro", precio: 20 })); // true
console.log(carrito.agregarProducto({ nombre: "Lápiz", precio: 0 })); // true
console.log(carrito.agregarProducto({ nombre: "Inválido", precio: NaN })); // false
console.log(carrito.obtenerTotal(), otro.obtenerTotal()); // 20, 0
```

### Nivel 3 — Contexto y constructor (ampliación)

```javascript
function crearServicio() {
    "use strict";
    return url => [this.nombre, url]; // Retiene el receptor de crearServicio, no el de call posterior.
}
const original = { nombre: "original" };
const Servicio = crearServicio.call(original);
const otro = { nombre: "inyectado" };
console.log(Servicio.call(otro, "/api")); // ["original", "/api"]: call sí transmite argumentos.
try {
    new Servicio("/api");
} catch (error) {
    console.log(error.name); // TypeError: la flecha no posee [[Construct]].
}
```

**Comprobación:** prueba una lista vacía, precio cero y otro carrito. El caso de área supone radio no negativo; para una aplicación valida el dominio. El nombre del error es estable, su mensaje depende del motor.

## Ejemplos complementarios conservados

### Saludo y cuadrado
```javascript
const saludar = (nombre = "Invitado") => `¡Hola, ${nombre}!`;
const calcularCuadrado = n => n * n;
console.log(saludar("Laura"), calcularCuadrado(9));
```

### Parámetro Rest y usuario
```javascript
const crearUsuario = (nombre, rol = "lector", ...permisos) => ({
    nombre,
    rol,
    permisos
});
console.log(crearUsuario("Carlos", "editor", "leer", "escribir"));
```

### Contador y factorial
```javascript
const crearContador = (inicio = 0) => {
    let cuenta = inicio;
    return () => ++cuenta;
};
const contar = crearContador(10);
console.log(contar(), contar()); // 11, 12

const factorial = n => {
    if (!Number.isInteger(n) || n < 0 || n > 18) return null;
    return n <= 1 ? 1 : n * factorial(n - 1);
};
console.log("5! =", factorial(5)); // 120
```

---

# Hoja de Trucos (Cheatsheet)

| Característica | Función Tradicional | Función Flecha (`=>`) |
| :--- | :--- | :--- |
| `this` propio | Según la forma de invocación | Léxico (hereda del entorno) |
| Uso con `new` | Sí en declaraciones/expresiones ordinarias constructoras | No (`TypeError`) |
| Objeto `arguments` | Propio en función ordinaria | No propio (usar `...rest`) |
| Retorno implícito | ❌ No | ✅ Sí (sin llaves `{}` o con `({})` para objetos) |

## Práctica de diagnóstico

**Prerrequisitos.** Funciones.

Compara x => { x * 2 } con x => x * 2 para 3.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La primera devuelve undefined. La segunda devuelve 6.

## Laboratorio paso a paso y evaluación

1. Abre el módulo y ejecuta el caso de retorno implícito. Predice duplicar(21) = 42.
2. Selecciona el preset de objetos: el bloque con una etiqueta retorna undefined, el objeto con paréntesis retorna un objeto. El caso con dos propiedades sin paréntesis es un error de sintaxis, no un resultado válido.
3. Ejecuta la prueba de modo estricto: una función ordinaria suelta retorna undefined; una flecha creada dentro de ella también. Una flecha creada dentro de un método conserva el receptor de ese método.
4. Repite los tres retos sin consultar el código; compara con el solucionario separado. Comprueba factorial(0) = 1, factorial(5) = 120 y factorial(-1) = null en el dominio del ejemplo (0 a 18, para resultados enteros exactos con Number).
5. Autoevaluación: ¿qué diferencia hay entre `call` y `new`? call ignora el receptor en una flecha pero transmite argumentos; new falla. ¿Puede heredarse arguments? Sí, de la función envolvente. ¿Una función flecha se convierte en método por asignarla a una propiedad? No adquiere un this propio.

## Referencias oficiales

- MDN: [Funciones flecha](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions), [this](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this), [Parámetros rest](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/rest_parameters).
