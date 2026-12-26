# 🧠 Guía Completa de Programación Orientada a Objetos (POO) en JavaScript

**Nivel:** JavaScript · Fundamentos (M16).  
**Prerrequisitos:** variables, arrays, funciones y flechas (M01–M13). Los prototipos, manejo de errores y DOM se profundizan después; ejecuta los ejemplos sin implementar esas herramientas todavía.  
**Objetivos:** crear instancias independientes, encapsular invariantes, distinguir métodos de instancia/estáticos, y elegir herencia o composición según el modelo.

La **Programación Orientada a Objetos (POO)** organiza el código en torno a **objetos** que combinan **datos (propiedades)** y **comportamiento (métodos)**. Desde ES6, JavaScript ofrece la sintaxis `class` (azúcar sintáctico sobre su sistema de prototipos) y en ES2022+ incorporó campos privados reales (`#`).

---

## 1. Clases, Constructor e Instancias

Una **clase** es el molde; un **objeto (instancia)** es cada entidad creada a partir de ese molde usando `new`.

```javascript
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    describir() {
        return `${this.nombre} — $${this.precio}`;
    }
}

const laptop = new Producto("Laptop Pro", 1200);
console.log(laptop.describir()); // "Laptop Pro — $1200"
console.log(laptop instanceof Producto); // true
```

---

## 2. Encapsulamiento Real con Campos Privados (`#`) (ES2022)

Antes se usaba el prefijo `_propiedad` por convención, pero seguía siendo accesible desde fuera. Hoy el prefijo `#` protege el acceso a ese elemento privado según las reglas del lenguaje; no es un mecanismo de cifrado:

```javascript
class CuentaBancaria {
    #saldo = 0; // Cada instancia tiene su propio estado privado.

    constructor(titular, saldoInicial = 0) {
        if (!Number.isFinite(saldoInicial) || saldoInicial < 0) throw new RangeError("Saldo inicial inválido.");
        this.titular = titular;
        this.#saldo = saldoInicial;
    }

    depositar(monto) {
        if (!Number.isFinite(monto) || monto <= 0) throw new RangeError("El monto debe ser positivo y finito.");
        const siguiente = this.#saldo + monto;
        if (!Number.isFinite(siguiente)) throw new RangeError("Saldo fuera del rango finito.");
        this.#saldo = siguiente;
    }

    get saldo() {
        return this.#saldo;
    }
}

const cuenta = new CuentaBancaria("Ana", 100);
cuenta.depositar(50);
console.log(cuenta.saldo); // 150
// console.log(cuenta.#saldo); // SyntaxError si se descomenta fuera de la clase.
```

---

## 3. Getters y Setters (`get` / `set`)

Permiten leer o modificar propiedades ejecutando validaciones o cálculos automáticos, pero usándolas con la sintaxis limpia de una propiedad (`obj.prop`) en lugar de un método (`obj.prop()`).

```javascript
class Usuario {
    #edad;

    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad; // Invoca al setter automáticamente
    }

    get edad() {
        return this.#edad;
    }

    set edad(valor) {
        if (!Number.isInteger(valor) || valor < 0) {
            throw new RangeError("La edad debe ser un entero no negativo.");
        }
        this.#edad = valor;
    }
}
```

---

## 4. Herencia (`extends`), `super` y Polimorfismo

Una subclase hereda propiedades y métodos de una clase padre con `extends`. Si defines un `constructor` en la subclase, **debes llamar a `super(...)` antes de usar `this`**.

```javascript
class Empleado {
    constructor(nombre, salarioBase) {
        this.nombre = nombre;
        this.salarioBase = salarioBase;
    }

    calcularPago() {
        return this.salarioBase;
    }
}

class Desarrollador extends Empleado {
    constructor(nombre, salarioBase, bono = 0) {
        super(nombre, salarioBase); // Llama al constructor de Empleado
        this.bono = bono;
    }

    // Polimorfismo: sobrescribe el método del padre
    calcularPago() {
        return super.calcularPago() + this.bono;
    }
}

const dev = new Desarrollador("Carlos", 2000, 500);
console.log(dev.calcularPago());      // 2500
console.log(dev instanceof Empleado); // true
```

---

## 5. Métodos y Propiedades Estáticas (`static`)

Pertenecen a la **clase en sí misma**, no a las instancias. Son ideales para utilidades o métodos fábrica (*factory methods*).

```javascript
class Validador {
    static LONGITUD_MINIMA = 4;

    static esNombreValido(nombre) {
        return typeof nombre === "string" && nombre.trim().length >= this.LONGITUD_MINIMA;
    }
}

console.log(Validador.esNombreValido("Sofía")); // true
console.log(Validador.esNombreValido("Ana"));   // false
```

---

## ⚠️ Errores Comunes

* **Olvidar `new` al instanciar:** `const p = Producto("TV", 500)` lanza `TypeError: Class constructor Producto cannot be invoked without 'new'`.
* **Usar `this` antes de `super()` en una subclase:** Lanza `ReferenceError`.
* **Perder el contexto de `this` al pasar métodos como callbacks:** `btn.addEventListener("click", obj.metodo)` hace que `this` sea el botón. Solución: `() => obj.metodo()` o `obj.metodo.bind(obj)`.
* **Llamar a un método `static` desde una instancia:** `new Validador().esNombreValido(...)` lanza `TypeError`.

## ✅ Buenas Prácticas

* Nombra las clases en `PascalCase` (`CuentaBancaria`, `CarritoCompras`).
* Protege el estado interno crítico con campos privados `#` y valida en los `setters` o métodos públicos.
* Prefiere la **composición** sobre jerarquías de herencia demasiado profundas (evalúa la relación es-un y las responsabilidades; no hay un máximo universal de niveles).
* Usa `instanceof` cuando necesites verificar si un objeto pertenece a una clase o subclase específica.

---

## Hoja de Trucos (Cheatsheet) — POO en JavaScript

| Elemento | Sintaxis | Propósito |
| :--- | :--- | :--- |
| **Clase** | `class Nombre { ... }` | Plantilla para crear objetos |
| **Constructor** | `constructor(a, b) { this.a = a; }` | Se ejecuta automáticamente con `new` |
| **Campo privado** | `#secreto = 0;` | Propiedad encapsulada accesible solo dentro de la clase |
| **Getter / Setter** | `get prop() {}` / `set prop(v) {}` | Lectura calculada y escritura validada |
| **Herencia** | `class Hija extends Padre {}` | Reutiliza y extiende otra clase |
| **`super()`** | `super(arg)` / `super.metodo()` | Invoca constructor o método de la clase padre |
| **Estático** | `static utilidad() {}` | Se llama directo en la clase (`Clase.utilidad()`) |
| **Verificar tipo** | `obj instanceof Clase` | Devuelve `true` si `obj` deriva de `Clase` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🧠 Guía Completa de Programación Orientada a Objetos (POO) en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Objetos y funciones.

Crea dos instancias con saldo propio y modifica una.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** La segunda conserva su saldo. Si cambia, busca estado compartido.

## Laboratorio paso a paso: objetos independientes y estado

Una clase es el molde; cada instancia contiene su estado. El flujo válido es entrada → validación → actualización del saldo → lectura por getter. Si la entrada falla, no debe cambiar el estado. Esta cuenta es una simulación de Number, no una aplicación bancaria; para importes reales usa unidades enteras seguras y reglas de redondeo explícitas.

1. Crea un perro; observa que el método describir de Animal llama al sonido sobrescrito en Perro. Prueba nombres/razas vacíos: el simulador usa Rex y Mestizo.
2. Saldo inicial 100: deposita 50 y retira 20 (130). Prueba vacío, 0, negativo o una cantidad superior al saldo; el estado debe conservarse. Dos depósitos muy grandes no deben dejar Infinity.
3. Compara un método estático de validación con saldo de una instancia. La guía de Validador con mínimo 4 y el simulador con mínimo 3 son ejemplos de reglas diferentes; no existe un mínimo universal.
4. Reto: crea dos instancias y un método de retiro que rechace saldo insuficiente. Explica qué estado cambia y por qué. Las excepciones se profundizan más adelante.

### Solución razonada

```javascript
class Contador {
    #valor = 0;
    incrementar() { this.#valor++; }
    get valor() { return this.#valor; }
}
const a = new Contador();
const b = new Contador();
a.incrementar();
a.incrementar();
console.log(a.valor, b.valor); // 2, 0
```

Para el reto, comprueba con la CuentaBancaria del apartado 2 que dos instancias no comparten saldo. Un retiro válido exige Number.isFinite(monto), monto > 0 y monto <= saldo; solo después resta. Ante error retorna un aviso/lanza una excepción y conserva el saldo. **Autoevaluación:** ¿static se invoca con new? No se necesita instancia. ¿Se puede acceder a #saldo fuera de la clase? La sintaxis directa no es válida. ¿La composición siempre es mejor? No: compara si una relación representa realmente un subtipo y evita duplicar responsabilidad.
