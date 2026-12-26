# GUÍA — Prototipos y Herencia Prototípica en JavaScript

> **Nivel:** Intermedio (M20).
> **Prerrequisitos:** M12 funciones, M16 POO; repasa igualdad estricta y objetos.
> **Objetivos:** inspeccionar la cadena, distinguir propia/heredada/ausente, explicar sombreado, compartir métodos y detectar estado mutable compartido.
> **Objetivo:** Comprender el funcionamiento interno de la orientación a objetos en JavaScript basada en prototipos, dominar la cadena de prototipos (`Prototype Chain`), manipular el `Prototype Object` y aprovechar sus características dinámicas en memoria.

---

# Prototipos: Definición

JavaScript permite definir clases y constructores, pero su modelo de resolución de propiedades se apoya en **prototipos**. Las implementaciones de otros lenguajes tienen reglas diferentes; no supongas que copian los métodos por instancia.

Un **prototipo** es un mecanismo mediante el cual los objetos en JavaScript heredan características entre sí. Cada objeto en JavaScript tiene una propiedad interna oculta (denominada `[[Prototype]]` en la especificación y consultable mediante `Object.getPrototypeOf()`) que apunta a un objeto o a null. `__proto__` es un accesor heredado legado y puede no existir.

```javascript
const usuario = {
    nombre: "Carlos"
};

// Aunque no definimos el método .toString(), podemos usarlo gracias a su prototipo
console.log(usuario.toString()); // "[object Object]"
```

---

# Prototype Chain (Cadena de Prototipos)

La **Prototype Chain** (Cadena de Prototipos) es el mecanismo de búsqueda escalonada que utiliza el motor de JavaScript cada vez que intentas acceder a una propiedad o método de un objeto.

Cuando solicitas una propiedad en un objeto, JavaScript sigue estos pasos:
1. Busca la propiedad directamente en el **objeto actual**.
2. Si no la encuentra, salta al **prototipo de ese objeto** (`[[Prototype]]`) y la busca allí.
3. Si tampoco está ahí, salta al **prototipo del prototipo**, subiendo eslabón por eslabón.
4. La búsqueda continúa hasta encontrar la propiedad o hasta llegar a `null`. Muchas cadenas pasan por Object.prototype, pero Object.create(null) no. Si no se encuentra la propiedad acaba devolviendo undefined; también puede devolver undefined si existe una propiedad con ese valor.

```javascript
const abuelo = { apellido: "Pérez" };
const padre = Object.create(abuelo);
padre.profesion = "Ingeniero";

const hijo = Object.create(padre);
hijo.nombre = "Lucas";

// JavaScript busca 'apellido' en hijo -> no está -> sube a padre -> no está -> sube a abuelo -> ¡Lo encuentra!
console.log(hijo.apellido); // "Pérez"
```

---

# Prototype Object (El Objeto Prototipo)

Es fundamental distinguir entre el enlace oculto de una instancia (`[[Prototype]]` / `__proto__`) y la propiedad explícita **`prototype`** que poseen las funciones constructoras.

Las funciones constructoras ordinarias y las clases disponen de una propiedad prototype cuyo objeto normalmente se asigna como prototipo a las instancias de new. No todas las funciones la tienen: las flechas y métodos abreviados no son constructores; un generador tiene prototype pero no puede usarse con new.

| Concepto | Dónde vive | Qué representa |
| :--- | :--- | :--- |
| **`Función.prototype`** | En funciones constructoras y clases | Es el contenedor (molde) que se asignará como prototipo a los futuros objetos creados con `new`. |
| **`Object.getPrototypeOf(objeto)`** | API estándar | Devuelve el prototipo real (objeto o null); no depende del accesor legado __proto__. |

```javascript
function Automovil(marca) {
    this.marca = marca;
}

// Agregamos un método al Prototype Object del constructor
Automovil.prototype.encender = function() {
    console.log(`El ${this.marca} está encendido.`);
};

const miAuto = new Automovil("Toyota");

// Comprobación de que apuntan al mismo objeto en memoria:
console.log(Object.getPrototypeOf(miAuto) === Automovil.prototype); // true
```

---

# Características de los Prototipos

Los prototipos en JavaScript no son plantillas estáticas bloqueadas en tiempo de compilación; son entidades vivas y flexibles con seis características fundamentales:

## 1. Un prototipo definido en su código fuente es mutable

Puedes alterar la estructura de un prototipo en tiempo de ejecución (incluso después de haber instanciado objetos). Los objetos que siguen vinculados a ese prototipo ven las propiedades modificadas si no las ocultan con propiedades propias. Reemplazar Constructor.prototype con otro objeto afecta futuras instancias, no cambia el enlace de las existentes. Las propiedades no configurables o no escribibles limitan cambios.

```javascript
function Robot(nombre) {
    this.nombre = nombre;
}

const bot1 = new Robot("R2-D2");

// Modificamos el prototipo DESPUÉS de haber creado la instancia 'bot1'
Robot.prototype.saludar = function() {
    return `Beep boop, soy ${this.nombre}`;
};

// ¡bot1 ya tiene acceso al nuevo método!
console.log(bot1.saludar()); // "Beep boop, soy R2-D2"
```

## 2. Es en sí mismo un objeto, así como otros

El prototipo no es un tipo de dato especial ni una estructura abstracta (como las clases en otros lenguajes). Es un **objeto común y corriente** de JavaScript con sus propias llaves y valores, y también tiene un prototipo, que puede ser null u otro objeto, no necesariamente Object.prototype directamente.

```javascript
function Persona() {}

console.log(typeof Persona.prototype); // "object"

// Como cualquier objeto, podemos inspeccionar sus llaves o agregarle atributos
Persona.prototype.especie = "Humano";
console.log(Object.keys(Persona.prototype)); // ["especie"]
```

## 3. Tiene una existencia física en la memoria

Un prototipo tiene identidad de objeto. El motor puede optimizar su representación y el código de las funciones; no se exponen direcciones físicas de memoria mediante igualdad de objetos.

> 💡 **Impacto en rendimiento:** Si creas 10 000 instancias y defines el método una vez en el prototipo sin sombrearlo, todos observan la misma identidad de función. Las funciones propias pueden también compartir referencias si se asigna una función ya creada. Mide memoria/perfil antes de afirmar un ahorro en bytes.

```javascript
function Enemigo() {
    // ❌ MALA PRÁCTICA: Esto creará 1,000 funciones distintas en memoria si instancias 1,000 enemigos
    // this.atacar = function() { console.log("Ataque"); };
}

// ✅ BUENA PRÁCTICA: Los 1,000 enemigos comparten la misma referencia de función
Enemigo.prototype.atacar = function() {
    console.log("Ataque compartido en memoria");
};

const orco1 = new Enemigo();
const orco2 = new Enemigo();

// Demostración de igualdad de identidad:
console.log(orco1.atacar === orco2.atacar); // true
```

## 4. Puede ser modificado y llamado

Al ser un objeto real en memoria, puedes agregarle, sobrescribirle o eliminarle propiedades con `delete`, e incluso **invocar sus métodos directamente** sin necesidad de crear una instancia primero.

```javascript
const PrototipoCalculadora = {
    version: "1.0",
    sumar: function(a, b) {
        return a + b;
    }
};

// 1. Llamado directo sin instanciar hijos
console.log(PrototipoCalculadora.sumar(5, 3)); // 8

// 2. Modificación directa en caliente
PrototipoCalculadora.version = "2.0";
delete PrototipoCalculadora.sumar;

console.log(PrototipoCalculadora.version); // "2.0"
```

## 5. Puede ser visto como un modelo ejemplar de una familia objeto

El prototipo actúa como el **patriarca o modelo ejemplar (arquetipo)** de una familia de objetos. Define el comportamiento y los rasgos genéticos base que caracterizan a todo un grupo o categoría de entidades dentro de tu aplicación.

```javascript
// Modelo ejemplar de la familia "Vehículo Acuático"
const ModeloAcuatico = {
    medio: "Agua",
    flotar() {
        console.log(`${this.nombre} está flotando en el ${this.medio}.`);
    }
};

// Familia de objetos creada a partir del modelo ejemplar
const barco = Object.create(ModeloAcuatico);
barco.nombre = "Titanic";

const submarino = Object.create(ModeloAcuatico);
submarino.nombre = "Nautilus";

barco.flotar();     // "Titanic está flotando en el Agua."
submarino.flotar(); // "Nautilus está flotando en el Agua."
```

## 6. Un objeto hereda propiedades (valores y métodos) de su prototipo

A través de la delegación en la cadena de prototipos, cualquier objeto hijo adquiere automáticamente acceso tanto a los **valores primitivos/propiedades** como a los **métodos (funciones)** declarados en su prototipo, ejecutándolos con su propio contexto (`this`).

```javascript
const PrototipoCuenta = {
    moneda: "USD", // Propiedad (Valor) heredado
    mostrarSaldo: function() { // Método heredado
        console.log(`Saldo actual: ${this.saldo} ${this.moneda}`);
    }
};

const cuentaAhorros = Object.create(PrototipoCuenta);
cuentaAhorros.saldo = 1500; // Propiedad propia de la instancia

// Accede tanto al método como al valor de su prototipo
cuentaAhorros.mostrarSaldo(); // "Saldo actual: 1500 USD"
```

---

# Analogía de la caja de herramientas familiar 🧰

Imagina cómo funciona el préstamo de herramientas en una familia de carpinteros:

```
1. Tú (El Objeto Instancia) necesitas un martillo para clavar un cuadro.
2. Revisas tu propio bolsillo (Tus propiedades propias). No tienes martillo.
3. En lugar de comprar uno nuevo, vas al taller de tu Padre (Tu Prototipo) y usas el suyo.
4. Si necesitas una sierra eléctrica y tu padre no la tiene, tu padre va al taller del Abuelo (El Prototipo del Prototipo).
5. Si el Abuelo compra un taladro nuevo hoy (Mutabilidad), tanto tu padre como tú pueden usarlo inmediatamente sin hacer nada extra.
6. El taller del padre existe físicamente en el garaje (Existencia en memoria), no es solo un dibujo en un plano.
```

---

# Diagrama de la Cadena de Prototipos

```
 [ Instancia: miAuto ]
   ├── marca: "Toyota" (Propiedad propia)
   └── [[Prototype]]
            │
            ▼
 [ Automovil.prototype ] (Existe físicamente en memoria)
   ├── encender: function()
   └── [[Prototype]]
            │
            ▼
 [ Object.prototype ] (Prototipo base de todo JS)
   ├── toString: function()
   ├── hasOwnProperty: function()
   └── [[Prototype]]
            │
            ▼
         [ null ] (Fin de la Prototype Chain)
```

---

# Buenas prácticas

✅ **Usa `Object.getPrototypeOf()` y `Object.create()`:** Evita usar la propiedad `__proto__` directamente en código de producción moderno, ya que fue estandarizada solo por razones de compatibilidad histórica y es lenta para el motor de JS. Usa `Object.getPrototypeOf(obj)` para leer y `Object.create(proto)` para heredar.

✅ **Coloca los métodos en el prototipo y los datos únicos en el constructor:** Define los atributos cambiantes (como `nombre`, `id`, `saldo`) dentro de la función constructora, y comparte los métodos que no necesitan estado privado de una clausura; no es obligatorio que todos los métodos estén en prototype.

✅ **Verifica propiedades propias con `Object.hasOwn()`:** Cuando recorras las llaves de un objeto (por ejemplo, con un bucle `for...in`), recuerda que este recorrerá también las propiedades heredadas del prototipo. Usa `Object.hasOwn(objeto, 'propiedad')` (o el clásico `objeto.hasOwnProperty()`) para filtrar solo las propias.

---

# Errores comunes

### ❌ Modificar el prototipo de objetos nativos globales (Monkey Patching)
Alterar `Object.prototype` o `Array.prototype` directamente es una mala práctica severa. Puede romper librerías de terceros o colisionar con futuras actualizaciones del lenguaje JavaScript.
```javascript
// ❌ PELIGRO: Nunca hagas esto en proyectos reales
// Antiejemplo (no ejecutar en la academia): Array.prototype.miMetodoInventado = function() {};
```

### ❌ Poner arrays u objetos mutables en el prototipo y modificarlos desde las instancias
Si colocas un Array en el prototipo y una instancia le hace `.push()`, **las instancias que no ocultan esa propiedad verán ese elemento agregado**, porque comparten el mismo objeto físico en memoria.
```javascript
const PrototipoUsuario = {
    amigos: [] // ⚠️ Compartido en la misma dirección de memoria
};

const user1 = Object.create(PrototipoUsuario);
const user2 = Object.create(PrototipoUsuario);

user1.amigos.push("Ana"); // Modifica el array del prototipo directamente

console.log(user2.amigos); // ❌ ["Ana"] -> ¡user2 ahora tiene los amigos de user1!
```

### ❌ Usar Arrow Functions (`=>`) para métodos en el prototipo
Las funciones flecha no tienen su propio contexto `this`, por lo que al ser llamadas desde una instancia no apuntarán al objeto hijo, sino al entorno global (`window` o `undefined`).
```javascript
function Perro(nombre) { this.nombre = nombre; }

// ❌ ERROR: 'this.nombre' dará undefined
Perro.prototype.ladrar = () => console.log(`${this.nombre} dice Guau!`);
```

---

# Ejercicios

## Nivel 1
Crea un objeto literal llamado `vehiculoPrototipo` que tenga una propiedad `ruedas: 4` y un método `arrancar()`. Luego, utilizando `Object.create()`, instancia un nuevo objeto `miCoche`, asígnale una propiedad propia `marca` y ejecuta el método heredado junto con la lectura de la propiedad `ruedas`.

## Nivel 2
Declara una función constructora `Personaje(nombre, vida)` e instancia dos objetos: `guerrero` y `mago`. Posterior a la creación de ambos, aprovecha la **mutabilidad** del prototipo para inyectar en `Personaje.prototype` un método `curar(puntos)` que incremente su vida. Comprueba en consola que ambos objetos comparten exactamente la misma referencia del método en memoria (`===`).

## Nivel 3
Construye una cadena de prototipos (`Prototype Chain`) de 3 niveles: `Entidad` -> `Empleado` -> `Desarrollador`. 
* `Entidad` debe tener un método `respirar()`.
* `Empleado` debe heredar de `Entidad` y tener una propiedad `empresa: "TechCorp"` y un método `trabajar()`.
* `Desarrollador` debe heredar de `Empleado` y tener un método `programar()`.
Instancia un objeto final y demuestra cómo puede invocar métodos de los 3 eslabones de la cadena, verificando con `Object.hasOwn()` cuáles propiedades le pertenecen directamente y cuáles son heredadas.

---

# Resumen

*   **Prototipo:** Es el objeto base del cual otros objetos heredan propiedades y comportamientos en JavaScript.
*   **Prototype Chain:** Es el camino de búsqueda ascendente que recorre JavaScript a través de los enlaces `[[Prototype]]` hasta encontrar una propiedad o toparse con `null`.
*   **Prototype Object:** Es el objeto contenedor alojado en `Constructor.prototype` que sirve como molde para las instancias creadas con `new`.
*   **Características clave:** Los prototipos son objetos reales con **identidad compartida de objeto**, son **mutables en tiempo de ejecución**, pueden **ser llamados o editados directamente**, actúan como **modelos ejemplares de una familia de objetos** y permiten **heredar tanto valores como métodos**.


---

# Conceptos Complementarios: `class` / `extends` (Azúcar Sintáctico ES6+)

En JavaScript moderno, la sintaxis **`class`** no crea un sistema de clases clásico como Java o C++; se construye sobre la herencia prototípica con reglas adicionales (modo estricto, métodos no enumerables, constructor no invocable sin new y campos privados):

```javascript
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, soy ${this.nombre}`;
    }
}

class Perro extends Animal {
    ladrar() {
        return "¡Guau!";
    }
}
// Internamente, Perro.prototype hereda de Animal.prototype
```

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
function Vehiculo(marca) {
    this.marca = marca;
}
Vehiculo.prototype.arrancar = function () {
    console.log(`${this.marca} ha arrancado.`);
};
const auto = new Vehiculo("Toyota");
auto.arrancar();
```

## Solución Nivel 2
```javascript
const base = { tipo: "Usuario", activo: true };
const admin = Object.create(base);
admin.nivel = "SuperAdmin";
console.log(admin.tipo, admin.nivel); // Hereda 'tipo' de base
```

## Solución Nivel 3
```javascript
class Cuenta {
    constructor(titular, saldo = 0) {
        this.titular = titular;
        this.saldo = saldo;
    }
    depositar(monto) {
        this.saldo += monto;
        return this.saldo;
    }
}
const c1 = new Cuenta("Ana", 100);
console.log("Nuevo saldo:", c1.depositar(50));
```

---

# Hoja de Trucos (Cheatsheet)

| Concepto / Método | Propósito |
| :--- | :--- |
| `Object.getPrototypeOf(obj)` | Inspecciona el prototipo real de un objeto (preferido sobre `__proto__`) |
| `Object.create(proto)` | Crea un objeto nuevo heredando directamente de `proto` |
| `Constructor.prototype` | Objeto compartido por todas las instancias creadas con `new` |
| `obj.hasOwnProperty(prop)` | Verifica si la propiedad es propia o heredada de la cadena |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — Prototipos y Herencia Prototípica en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Objetos e instancias.

Oculta una propiedad heredada con una propia y borra la propia.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La lectura vuelve al valor heredado. Verifica con Object.hasOwn.


## Laboratorio paso a paso: cadena y sombreado

1. En un archivo prototipos.js de práctica, declara un objeto base con una propiedad y un método que use this.
2. Crea dos objetos con Object.create(base) y predice los resultados de Object.hasOwn, in y Object.getPrototypeOf.
3. Establece una propiedad propia con el valor undefined en el primero. Distingue su valor de la existencia.
4. Reto semiguiado: cambia el método base y predice qué instancias observan el cambio; reemplaza luego el prototype de un constructor ordinario.
5. Reto autónomo: representa un diccionario de identificadores sin propiedades heredadas; compara Object.create(null) con {}. Incluye constructor y toString como claves de datos.

### Pistas progresivas

1. Concepto: los objetos tienen identidad; el valor se busca en la cadena.
2. Herramienta: Object.create, Object.getPrototypeOf, Object.hasOwn, in, delete.
3. Procedimiento: consulta los valores antes de crear una propiedad propia, después y tras borrarla; conserva el enlace base.
4. Compara con la solución razonada y verifica con Node o en consola local.

### Solución razonada

```javascript
const base = { capacidad: 2, informar() { return this.capacidad; } };
const a = Object.create(base); // El enlace apunta a base.
const b = Object.create(base);
console.log(Object.getPrototypeOf(a) === base, Object.hasOwn(a, "capacidad"), "capacidad" in a); // true false true
a.capacidad = undefined; // Propiedad propia que sombrea la heredada.
console.log(Object.hasOwn(a, "capacidad"), a.informar(), b.informar()); // true undefined 2
delete a.capacidad; // Elimina la propia, no la de base.
console.log(a.informar(), a.informar === b.informar); // 2 true
base.capacidad = 3;
console.log(a.informar(), b.informar()); // 3 3
const diccionario = Object.create(null);
diccionario.constructor = "dato";
console.log(Object.getPrototypeOf(diccionario), Object.hasOwn(diccionario, "constructor"), "toString" in diccionario); // null true false
function Vehiculo() {}
const previo = new Vehiculo();
const original = Vehiculo.prototype;
Vehiculo.prototype = { tipo: "nuevo" };
console.log(Object.getPrototypeOf(previo) === original, Object.getPrototypeOf(new Vehiculo()) === Vehiculo.prototype); // true true
```

*Evaluación:* explica por qué a.informar() usa a como this aunque el método esté en base; identifica una propiedad que no existe frente a una propia undefined; explica por qué dos funciones con mismo cuerpo pueden ser distintas. Justifica no alterar Object.prototype. Alternativa para estado mutable: crear un array propio por instancia mediante constructor o fábrica. Ejercicio asociado: Herencia por Prototipos.

Referencias específicas: [cadena de prototipos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain), [Function.prototype](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/prototype), [Object.hasOwn](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn).
