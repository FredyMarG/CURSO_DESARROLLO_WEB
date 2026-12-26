# ⚡ Guía Completa de Funciones en JavaScript

**Nivel:** JavaScript · Fundamentos (M12).  
**Prerrequisitos:** variables, operadores, condicionales, arrays y bucles (M01–M11).  
**Objetivos:** declarar, invocar y retornar resultados; validar parámetros antes de operar; distinguir una referencia de una invocación. Flechas, callbacks y closures son avances que se profundizan después.

Las funciones son bloques de código reutilizables que encapsulan lógica. En JavaScript las funciones son **ciudadanos de primera clase**: pueden guardarse en variables, pasarse como argumentos (*callbacks*) y devolverse desde otras funciones (funciones de orden superior); una clausura conserva acceso al entorno léxico.

---

## 1. Formas de Definir Funciones

### A. Declaración de Función (*Function Declaration*)
Tiene **Hoisting completo**: puedes invocarla incluso líneas antes de su definición.

```javascript
console.log(saludar("Ana")); // ✅ Funciona por hoisting

function saludar(nombre) {
    return `Hola, ${nombre}`;
}
```

### B. Expresión de Función (*Function Expression*)
Se asigna a una variable (`const`). No tiene hoisting usable antes de su línea (está en la TDZ).

```javascript
const sumar = function (a, b) {
    return a + b;
};
```

### C. Funciones Flecha (*Arrow Functions* — ES6+)
Sintaxis concisa, ideal para callbacks y funciones cortas.

```javascript
// Forma completa
const multiplicar = (a, b) => {
    return a * b;
};

// Retorno implícito (sin llaves)
const doble = n => n * 2;

// ⚠️ Para retornar implícitamente un objeto literal, envuélvelo en paréntesis:
const crearUsuario = (nombre, rol) => ({ nombre, rol });
```

**Diferencia clave (`this`):** Las *Arrow Functions* no crean su propio contexto `this`; heredan el `this` del ámbito donde fueron creadas. Además, no poseen el objeto `arguments` ni pueden usarse como constructores con `new`.

---

## 2. Parámetros Modernos: Por Defecto y Rest (`...`)

### Parámetros por Defecto (ES6)
Se aplican cuando el argumento no se envía o es `undefined`:

```javascript
function crearSaludo(nombre = "Invitado", idioma = "es") {
    return idioma === "es" ? `Hola, ${nombre}` : `Hello, ${nombre}`;
}
```

### Parámetros Rest (`...args`)
Agrupa un número indefinido de argumentos en un **array real**:

```javascript
function sumarTodos(...numeros) {
    return numeros.reduce((total, n) => total + n, 0);
}

console.log(sumarTodos(10, 20, 30, 40)); // 100
```

---

## 3. `return` y Retorno Temprano (*Early Return*)

Una función ordinaria cuyo cuerpo de bloque termina sin `return` devuelve `undefined`; una flecha con cuerpo de expresión retorna implícitamente. Usar `return` al inicio para descartar casos inválidos evita anidar `if/else` innecesarios:

```javascript
function dividir(a, b) {
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
    const resultado = a / b;
    return Number.isFinite(resultado) ? resultado : null;
}
```

---

## 4. Callbacks (Introducción)

Un **callback** es una función que se pasa como argumento a otra función para que esta la ejecute en el momento adecuado:

```javascript
function procesarOperacion(a, b, operacionCallback) {
    return operacionCallback(a, b);
}

const resultado = procesarOperacion(5, 3, (x, y) => x * y); // 15
```

Los callbacks pueden ser síncronos o asíncronos. Son la base de eventos del DOM (`addEventListener`), temporizadores (`setTimeout`) y métodos de array (`.map()`, `.filter()`).

---

## 5. Closures (Introducción)

Un **closure** (clausura) ocurre cuando una función interna recuerda y puede acceder a las variables de su función padre, incluso después de que la función padre haya terminado de ejecutarse:

```javascript
function crearContador(inicial = 0) {
    let cuenta = inicial; // Variable privada protegida por el closure

    return function incrementar() {
        cuenta++;
        return cuenta;
    };
}

const contadorA = crearContador(10);
console.log(contadorA()); // 11
console.log(contadorA()); // 12

const contadorB = crearContador(100);
console.log(contadorB()); // 101
console.log(contadorA()); // 13
console.log(contadorB()); // 102
```

---

### Práctica: estado independiente

Cada llamada a crearContador crea un entorno léxico independiente. La función devuelta conserva acceso a la variable cuenta de esa llamada, no una copia congelada de su valor. Esto es distinto del valor de this.

Predice las cinco salidas del ejemplo antes de ejecutarlo: 11, 12, 101, 13, 102. Explica por qué crear otro contador no reinicia el primero. Como reto adicional, devuelve también una función de consulta que lea cuenta sin incrementarla. Ambas funciones de una misma llamada compartirán esa variable.

## ⚠️ Errores Comunes

* **Confundir referencia con invocación:** Pasar `miFuncion()` en lugar de `miFuncion` a un `addEventListener` la ejecuta inmediatamente en lugar de esperar al clic.
* **Olvidar paréntesis al retornar un objeto en Arrow Function:** `x => { id: x }` interpreta `{}` como bloque de función y devuelve `undefined`. Usa `x => ({ id: x })`.
* **Mutar parámetros u objetos externos sin intención:** Modificar un objeto recibido por parámetro afecta al objeto original fuera de la función (efectos secundarios).
* **Olvidar `return`:** Si una función ordinaria con cuerpo de bloque calcula un valor pero termina sin `return`, devolverá `undefined`.

## ✅ Buenas Prácticas

* **Responsabilidad única:** Cada función debe hacer una sola tarea bien definida y tener un nombre verbal claro (`calcularTotal`, `validarEmail`).
* Usa `const` para declarar expresiones y *arrow functions*.
* Prefiere funciones puras (mismos argumentos → mismo resultado, sin efectos secundarios) siempre que sea posible.
* Si resulta difícil recordar muchos parámetros posicionales, considera pasar un objeto de opciones con destructuring: `function crear({ nombre, edad, rol = "user" }) {}`.

---

## Hoja de Trucos (Cheatsheet) — Funciones

| Concepto | Sintaxis | Característica clave |
| :--- | :--- | :--- |
| **Declaración** | `function fn(a) { return a; }` | Tiene hoisting completo |
| **Expresión** | `const fn = function(a) { return a; };` | Sin hoisting usable antes de la línea |
| **Arrow Function** | `const fn = a => a * 2;` | Retorno implícito y `this` léxico |
| **Retornar objeto** | `const fn = id => ({ id });` | Paréntesis obligatorios alrededor de `{}` |
| **Valor por defecto** | `function fn(x = 10) {}` | Se usa si `x` es `undefined` |
| **Parámetro Rest** | `function fn(...args) {}` | Recibe N argumentos como Array |
| **Callback** | `arr.map(item => item * 2)` | Función pasada como argumento |
| **Closure** | Función interna que recuerda su scope | Permite estado privado sin clases |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para ⚡ Guía Completa de Funciones en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Expresiones.

Compara imprimir 4 en una función con devolver 4 al llamador.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Sin return el resultado es undefined y no sirve para sumar.

## Laboratorio paso a paso: contratos y retorno

Una función es una herramienta con una entrada y una salida: `argumentos → cuerpo → return → llamador`. Imprimir en la consola no entrega un valor al llamador. El ejemplo de división del apartado 3 acepta números finitos y devuelve null si no puede producir un resultado finito.

1. Predice el resultado de las dos funciones siguientes, ejecuta el bloque en consola y explica la diferencia.
2. Usa el laboratorio con nombre vacío y con "Ana": el primero usa el parámetro por defecto, el segundo usa el argumento.
3. Prueba la lista `10,25,15,50`: suma 100, promedio 25. Prueba `0,2`: suma 2, promedio 1. Prueba `2,,3`, vacío o `Infinity`: aviso, sin inventar números.
4. Incrementa el contador dos veces y reinícialo. Compara su estado con el de otro contador creado por separado.

### Ejercicios y reto

- Básico: devuelve el doble de 4 y usa el resultado en una suma.
- Intermedio: prueba dividir con 8 y 2; con cero, NaN, Infinity y dos valores finitos que desbordan.
- Reto opcional (closures): amplía crearContador para que tenga incrementar y consultar sin cambiar la cuenta al consultar.

### Solución razonada

```javascript
function imprime() {
    console.log(4); // Efecto visible, sin retorno
}
function devuelve() {
    return 4; // Valor disponible para otra operación
}
console.log(imprime()); // Primero 4, después undefined
console.log(devuelve() * 2 + 1); // 9

function crearContadorConsultable(inicial = 0) {
    let cuenta = inicial; // Cada invocación tiene su propia variable
    return {
        incrementar() { cuenta++; return cuenta; },
        consultar() { return cuenta; }
    };
}
const a = crearContadorConsultable(10);
const b = crearContadorConsultable(0);
console.log(a.incrementar(), a.consultar(), b.consultar()); // 11, 11, 0
```

Para la división espera 4 con (8, 2), y null con (1, 0), (NaN, 2), (Infinity, 2) o (1e308, 1e-308). **Autoevaluación:** ¿el valor por defecto se usa con null? No, solo al omitir el argumento o pasar undefined. ¿Un callback tiene que ser asíncrono? No, el ejemplo de operación lo invoca sincrónicamente.
