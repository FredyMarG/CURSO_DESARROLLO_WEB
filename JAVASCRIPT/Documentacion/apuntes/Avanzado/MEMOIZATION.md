# GUÍA COMPLETA — Memoización (*Memoization*) en JavaScript

> **Nivel:** Avanzado · M41  
> **Objetivo:** Dominar el patrón de optimización **Memoization** en JavaScript combinando *Closures*, diccionarios de caché (`Map`, `WeakMap` u objetos) y funciones puras para evitar recalcular operaciones costosas repetidas y reducir drásticamente los tiempos de ejecución.

---

# ¿Qué es la Memoización (*Memoization*)?

La **memoización** es una técnica de optimización que consiste en **almacenar en memoria (caché) el resultado de una función costosa** asociado a los argumentos con los que fue invocada.

Cuando la función vuelve a llamarse más adelante con **exactamente los mismos argumentos**, en lugar de ejecutar todo el cálculo nuevamente, retorna de inmediato el resultado previamente guardado.

* **Cache Hit (Acierto de caché):** El resultado ya existe en memoria y se evita recalcular; el coste depende de crear la clave y de la implementación de Map.
* **Cache Miss (Fallo de caché):** Es la primera vez que se solicitan esos argumentos; se ejecuta la función original y se guarda su resultado para futuras llamadas.

---

# Requisitos fundamentales: Funciones Puras e Idempotencia

Para que la memoización sea segura y no introduzca errores ocultos, la función optimizada **debe ser una Función Pura**:

1. **Determinista:** Para las mismas entradas, siempre debe devolver exactamente la misma salida.
2. **Sin efectos secundarios (*Side Effects*):** No debe modificar variables externas, bases de datos, ni depender del reloj (`Date.now()`) o aleatoriedad (`Math.random()`).

```javascript
// ✅ PURA (Ideal para memoizar): siempre 2 + 3 === 5
const sumar = (a, b) => a + b;

// ❌ IMPURA (NUNCA memoizar): depende del tiempo o azar
const obtenerHora = () => Date.now();
const numeroAleatorio = (max) => Math.floor(Math.random() * max);
```

---

# Anatomía interna: *Closures* + Caché (`Map` vs `{}`)

La memoización en JavaScript se construye combinando dos pilares del lenguaje:
* **Un *Closure* (Cierre):** Permite que la función interna recuerde y conserve su propio diccionario `cache` privado entre múltiples llamadas.
* **Un almacén de caché (`Map` recomendado):** `Map` permite usar cualquier tipo de clave (números, cadenas, booleanos, objetos), conserva el orden de inserción y ofrece `.has()`, `.get()`, `.set()` y `.size`.

```javascript
const memoizarSimple = (fn) => {
    const cache = new Map(); // Privado gracias al Closure

    return (arg) => {
        if (cache.has(arg)) {
            return cache.get(arg); // ⚡ Cache Hit
        }
        const resultado = fn(arg); // 🐢 Cache Miss
        cache.set(arg, resultado);
        return resultado;
    };
};
```

---

# Memoización de múltiples argumentos (`...args`)

Cuando una función recibe varios parámetros (ej. `calcular(10, 20, "iva")`), necesitamos convertir la lista de argumentos en una **clave sin colisiones para el contrato admitido** para consultarla en el `Map`.

```javascript
const memoize = (fn) => {
    const cache = new Map();

    return (...args) => {
        // Sólo admite null, números finitos, booleanos y cadenas; distingue -0.
        if (!args.every(x => x === null || typeof x === "string" || typeof x === "boolean" ||
            (typeof x === "number" && Number.isFinite(x)))) throw new TypeError("Argumento inválido");
        const clave = JSON.stringify(args.map(x => Object.is(x, -0) ? ["number", "-0"] : [typeof x, x]));

        if (cache.has(clave)) {
            return cache.get(clave);
        }

        const resultado = fn(...args);
        cache.set(clave, resultado);
        return resultado;
    };
};
```

> **Nota técnica:** JSON.stringify sin validación no distingue elementos como undefined, NaN y null, ni -0 y 0, y falla ante BigInt/ciclos. La clave anterior restringe el dominio y etiqueta tipos, incluido -0. Para objetos define identidad o estructura explícita; Map simple usa SameValueZero, que equipara -0 y 0.

---

# El ejemplo clásico: Fibonacci Recursivo ($O(2^n)$ vs $O(n)$)

Calcular el término `n` de Fibonacci de forma recursiva tradicional repite millones de veces las mismas sumas, creciendo exponencialmente ($O(2^n)$). Con memoización, cada subproblema se calcula **una sola vez** ($O(n)$ con caché suficiente):

```javascript
// Sin memoización: crecimiento exponencial; prueba un n moderado (28).
const fibLento = (n) => (n <= 1 ? n : fibLento(n - 1) + fibLento(n - 2));

// Con memoización: menos subproblemas; mide sin prometer milisegundos.
const fibRapido = memoize((n) => {
    if (n <= 1) return n;
    return fibRapido(n - 1) + fibRapido(n - 2);
});
```

---

# Gestión de memoria: Caché con Límite y `WeakMap`

Guardar absolutamente todo para siempre puede provocar una **fuga de memoria (*Memory Leak*)** en aplicaciones de larga duración.

### 1. Caché con límite máximo (Evicción simple)
Aprovechando que `Map` mantiene el orden de inserción, si superamos el límite máximo (`maxSize`), eliminamos la entrada más antigua (`cache.keys().next().value`):
```javascript
if (cache.size >= maxSize) {
    const claveMasAntigua = cache.keys().next().value;
    cache.delete(claveMasAntigua);
}
```

### 2. `WeakMap` cuando las claves son Objetos
Si tu función recibe objetos grandes del DOM o modelos de datos como único argumento, usar **`WeakMap`** permite recolectar la clave cuando no está alcanzable por referencias fuertes; el momento no es determinista. Si el objeto cambia, la identidad no cambia: invalida o usa datos inmutables. WeakMap no permite enumerar claves ni medir size.

---

# Analogías del mundo real

### 1. El Estudiante con Post-its en su Cuaderno 📝
* Si te preguntan cuánto es `347 × 892`, la primera vez haces toda la multiplicación a mano y anotas `347 × 892 = 309,524` en una nota adhesiva (*Cache Miss*).
* Si cinco minutos después te hacen exactamente la misma pregunta, simplemente miras tu nota adhesiva y respondes en medio segundo (*Cache Hit*).

### 2. La Cafetería con Recetas Precalculadas ☕
* En lugar de pesar desde cero los gramos exactos cada vez que piden un pedido estándar repetido, el barista consulta su tabla de medidas ya calculadas para servir al instante.

---

# Diagrama de flujo (*Cache Hit* vs *Cache Miss*)

```
       [ Llamada: fnMemoizada(...args) ]
                       │
                       ▼
       [ Generar clave única de args ]
                       │
                       ▼
          ¿Existe 'clave' en caché?
                       │
          ┌────────────┴────────────┐
          ▼ SÍ (Cache Hit)          ▼ NO (Cache Miss)
  [ Leer cache.get(clave) ]   [ Ejecutar fn(...args) ]
          │                         │
          │                         ▼
          │                 [ Guardar en cache.set() ]
          │                         │
          └────────────┬────────────┘
                       ▼
           [ Retornar resultado final ]
```

---

# Buenas prácticas y errores comunes

### ✅ Buenas Prácticas
* **Memoiza únicamente cálculos costosos o frecuentes:** No envuelvas funciones triviales como `a + b` porque generar la clave y consultar el `Map` cuesta más que la suma misma.
* **Define un límite de caché (`maxSize`):** Especialmente en servidores Node.js o SPAs que permanecen abiertas horas.
* **Usa funciones puras:** Garantiza que el resultado dependa exclusivamente de sus parámetros.

### ❌ Errores Comunes
* **Memoizar funciones con efectos secundarios o estado externo:** Si una función lee una variable global mutable o `new Date()`, la caché devolverá resultados obsoletos.
* **Olvidar que en recursividad la llamada interna debe apuntar a la versión memoizada:** Si dentro de `fib` llamas a una función interna no memoizada, perderás el beneficio de la caché en los subproblemas.

---

# Proyecto Integrador: `memoize(fn)` Genérica con Métricas

Ejemplo FIFO para funciones puras sobre primitivas admitidas y capacidad entera positiva que soporta múltiples argumentos, límite máximo de caché (`maxSize`) y estadísticas de aciertos y fallos:

```javascript
const crearMemoizer = (fn, { maxSize = 100 } = {}) => {
    if (typeof fn !== "function") throw new TypeError("Se requiere una función");
    if (!Number.isSafeInteger(maxSize) || maxSize < 1) throw new RangeError("Capacidad inválida");
    const cache = new Map();
    const stats = { hits: 0, misses: 0 };

    const memoized = (...args) => {
        // Sólo admite null, números finitos, booleanos y cadenas; distingue -0.
        if (!args.every(x => x === null || typeof x === "string" || typeof x === "boolean" ||
            (typeof x === "number" && Number.isFinite(x)))) throw new TypeError("Argumento inválido");
        const key = JSON.stringify(args.map(x => Object.is(x, -0) ? ["number", "-0"] : [typeof x, x]));

        if (cache.has(key)) {
            stats.hits++;
            return cache.get(key);
        }

        stats.misses++;
        const result = fn(...args);

        if (cache.size >= maxSize) {
            const oldestKey = cache.keys().next().value;
            cache.delete(oldestKey);
        }

        cache.set(key, result);
        return result;
    };

    memoized.getStats = () => ({ ...stats, size: cache.size });
    memoized.clear = () => {
        cache.clear();
        stats.hits = 0;
        stats.misses = 0;
    };

    return memoized;
};
```

---

# Ejercicios

## Nivel 1
Crea una función memoizada `cuadradoMemo` que calcule `n * n` e imprima `"Calculando..."` únicamente cuando ocurra un *Cache Miss*. Pruébala llamando dos veces con `5` y verifica que la segunda vez no imprime `"Calculando..."`.

## Nivel 2
Implementa una función `memoizarSuma` que acepte múltiples argumentos numéricos finitos (`a, b, c`) usando una clave validada con JSON.stringify como clave dentro de un `Map`.

## Nivel 3
Construye una función `factorialMemo` recursiva utilizando un `Map` externo o *closure* que calcule factoriales eficientemente y devuelva también el tamaño actual de su caché.

---

# Solucionario paso a paso

## Solución Nivel 1
```javascript
const memoizar = (fn) => {
    const cache = new Map();
    return (n) => {
        if (cache.has(n)) return cache.get(n);
        const res = fn(n);
        cache.set(n, res);
        return res;
    };
};

const cuadradoMemo = memoizar((n) => {
    console.log("Calculando...");
    return n * n;
});

console.log(cuadradoMemo(5)); // Imprime "Calculando..." y 25
console.log(cuadradoMemo(5)); // Solo imprime 25 (desde caché)
```

## Solución Nivel 2
```javascript
const memoizarMulti = (fn) => {
    const cache = new Map();
    return (...args) => {
        // Sólo admite null, números finitos, booleanos y cadenas; distingue -0.
        if (!args.every(x => x === null || typeof x === "string" || typeof x === "boolean" ||
            (typeof x === "number" && Number.isFinite(x)))) throw new TypeError("Argumento inválido");
        const clave = JSON.stringify(args.map(x => Object.is(x, -0) ? ["number", "-0"] : [typeof x, x]));
        if (cache.has(clave)) return cache.get(clave);
        const res = fn(...args);
        cache.set(clave, res);
        return res;
    };
};

const sumarTres = memoizarMulti((a, b, c) => a + b + c);
console.log(sumarTres(10, 20, 30)); // 60 (Miss)
console.log(sumarTres(10, 20, 30)); // 60 (Hit)
```

## Solución Nivel 3
```javascript
const crearFactorialMemo = () => {
    const cache = new Map();
    const factorial = (n) => {
        if (!Number.isInteger(n) || n < 0 || n > 18) throw new RangeError("n fuera de 0–18");
        if (cache.has(n)) return cache.get(n);
        const res = n <= 1 ? 1 : n * factorial(n - 1);
        cache.set(n, res);
        return res;
    };
    factorial.cacheSize = () => cache.size;
    return factorial;
};

const fact = crearFactorialMemo();
console.log("6! =", fact(6), "| Entradas en caché:", fact.cacheSize());
```

---

# Resumen técnico y Hoja de Trucos (Cheatsheet)

| Concepto / Estructura | Propósito | Ventaja / Nota |
| :--- | :--- | :--- |
| **Closure + `Map`** | Base de toda memoización en JS | Mantiene la caché privada y permite claves de cualquier tipo |
| **Cache Hit / Miss** | Acierto vs Fallo en caché | Evita recomputaciones; la primera llamada y la clave siguen teniendo coste |
| **Función Pura** | Requisito indispensable | Mismas entradas = misma salida sin efectos secundarios |
| **`JSON.stringify(args)`** | Clave para múltiples argumentos | Puede confundir [undefined] y [null] |
| **`maxSize` (FIFO)** | Limita el número de entradas | Elimina la entrada más antigua con `cache.keys().next().value` |
| **`WeakMap`** | Caché con claves tipo Objeto | Permite recolección de basura automática (*Garbage Collection*) |


Referencia sobre orden de inserción en [Map](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Map).

## Práctica de diagnóstico

**Prerrequisitos.** M09–M16 (funciones, flechas, arrays y métodos), M31 (temporizadores/medición) y Map; el cierre léxico se introduce aquí como capacidad de conservar una variable privada y se profundiza en M59.

Con capacidad dos consulta A, B, A, C y vuelve a consultar A.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** FIFO recalcula A. LRU habría expulsado B al insertar C.


## Objetivos verificables

- Predecir acierto/fallo y comprobar que ambas versiones producen el mismo valor; distinguir consultas de primer nivel de subproblemas.
- Definir una clave acorde al contrato, prevenir colisiones, limitar capacidad y explicar FIFO frente a LRU.
- Medir con performance.now() sin prometer tiempos ni inferir complejidad de una sola medición; distinguir memoria ocupada de fuga.

## Laboratorio reproducible

En M41 compara el mismo n de 0 a 32 con y sin caché (0–42 para la ruta memoizada). Primero limpia la caché, prueba n=0 y repite: miss y luego hit; n=24 con ambas versiones da el mismo resultado. Introducir vacío, decimales o valores fuera del rango no calcula ni altera los contadores. El tiempo observado depende del motor y dispositivo. Abre el Lab 10 para ejecutar LRU y reproducir secuencias con capacidad 2.

## Ayudas progresivas

1. Identifica el contrato de entrada y el valor a reutilizar.
2. Consulta Map.has/get/set/delete; no uses la verdad del valor para decidir si existe.
3. Prueba una clave repetida, cero, -0 y una capacidad inválida antes de medir. Cambia orden de aciertos para distinguir políticas.
4. Soluciones: usa el proyecto FIFO de la guía, el Lab 10 LRU y el siguiente contraste de cálculos.

```javascript
function compararFib(n) {
    if (!Number.isInteger(n) || n < 0 || n > 32) throw new RangeError("n inválido");
    let llamadas = 0;
    function lento(k) {
        llamadas++;
        return k <= 1 ? k : lento(k - 1) + lento(k - 2);
    }
    const cache = new Map();
    let calculos = 0;
    function rapido(k) {
        if (cache.has(k)) return cache.get(k);
        calculos++;
        const valor = k <= 1 ? k : rapido(k - 1) + rapido(k - 2);
        cache.set(k, valor);
        return valor;
    }
    const a = lento(n);
    const b = rapido(n);
    return { a, b, llamadas, calculos, repetido: rapido(n), entradas:cache.size };
}
console.log(compararFib(10)); // ambos 55; 177 llamadas lentas, 11 cálculos distintos.
```

## Evaluación

Prueba resultado, aciertos, capacidad, invalidación y tipos fuera de contrato. Explica por qué FIFO conserva el orden de inserción, LRU refresca al consultar y WeakMap por identidad no detecta mutaciones. Compara resultados antes de medir tiempos; justifica cuándo no usar caché. La apertura de la actividad no acredita dominio.

Referencias: [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map), [WeakMap](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap), [JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify), [performance.now](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now).
