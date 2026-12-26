# GUÍA — El Operador Ternario en JavaScript

> **Nivel:** Fundamentos · 08 (ampliación sobre funciones flecha después del módulo 13)
> **Prerrequisitos:** variables, operadores, condicionales y switch. La función flecha del ejercicio 3 se estudia más adelante; aquí puedes resolverlo usando solo constantes.
> **Objetivo:** Comprender la estructura del único operador de JavaScript que acepta tres operandos, dominar su sintaxis compacta y aprender cuándo es una buena práctica usarlo como alternativa a `if...else`.

---

# ¿Qué es el Operador Ternario?

El **operador ternario** es el único operador en JavaScript que toma **tres operandos**. Se utiliza comúnmente como un atajo abreviado y elegante para la instrucción condicional `if...else`.

A diferencia de un bloque `if...else` tradicional (que es una declaración o instrucción), el operador ternario es una **expresión**. Esto significa que evalúa una condición y **devuelve un valor inmediatamente**, lo que permite asignarlo directamente a una variable o pasarlo como argumento a una función.

---

# Sintaxis básica y anatomía

La sintaxis del operador ternario utiliza un signo de interrogación (`?`) y dos puntos (`:`):

```javascript
condicion ? expresion_si_es_verdadera : expresion_si_es_falsa;
```

### 🔍 Desglose de los 3 operandos:
1. **Condición:** Una expresión que se evalúa como *truthy* (verdadera) o *falsy* (falsa).
2. **`?` (Signo de interrogación):** Separa la condición del caso verdadero. Funciona como un "¿Es esto verdad?".
3. **Expresión si es verdadera:** El código que se ejecuta y devuelve si la condición es verdadera.
4. **`:` (Dos puntos):** Separa el caso verdadero del caso falso. Actúa como un "De lo contrario...".
5. **Expresión si es falsa:** El código que se ejecuta y devuelve si la condición es falsa.

---

# Evaluación y asignación implícita

Debido a que el operador ternario devuelve un valor, su uso más potente se da al inicializar variables basadas en una condición en una sola línea limpia de código.

```javascript
const edad = 20;

// El resultado de la evaluación se guarda directamente en 'estado'
const estado = edad >= 18 ? "Adulto" : "Menor de edad";

console.log(estado); // Imprime: "Adulto"
```

---

# Comparativa: `if...else` vs. Operador Ternario

Para entender su impacto visual y la reducción de verbosidad en el código, observemos cómo se resuelve el mismo problema con ambas estructuras:

### Estructura tradicional (`if...else`)
```javascript
let mensaje;
let esMiembro = true;

if (esMiembro) {
    mensaje = "La tarifa es de $2.00";
} else {
    mensaje = "La tarifa es de $10.00";
}
```

### Estructura moderna (Operador Ternario)
```javascript
const esMiembro = true;

// La expresión elige un valor y const impide reasignar el identificador
const mensaje = esMiembro ? "La tarifa es de $2.00" : "La tarifa es de $10.00";
```

---

# Analogía del mundo real: El interruptor de luz de dos vías 💡

Imagina que estás frente a un interruptor eléctrico en una habitación:

```
1. La condición es la posición del interruptor: ¿Está hacia arriba? (interruptorArriba).
2. Si la respuesta es SÍ (?), la consecuencia inmediata es que la bombilla se enciende ("Luz prendida").
3. Si la respuesta es NO (:), la consecuencia inmediata es que la habitación se queda a oscuras ("Luz apagada").

No hay estados intermedios ni caminos alternativos; es una bifurcación directa y binaria.
```

---

# Diagrama de flujo de decisión

```
               [ Evaluar Condición ]
                         │
            ┌────────────┴────────────┐
            ▼ ¿Es verdadera?          ▼ ¿Es falsa?
           [?]                       [:]
            │                         │
            ▼                         ▼
   [ Retorna Expresión 1 ]   [ Retorna Expresión 2 ]
            │                         │
            └────────────┬────────────┘
                         ▼
             [ Asignación Final ]
```

---

# Buenas prácticas

✅ **Úsalo solo para asignaciones simples:** Es ideal cuando el resultado final es una sola línea que asigna un string, un número, un booleano o ejecuta una función corta.

✅ **Prioriza la legibilidad:** Si la condición matemática o lógica es muy larga, envuelve la condición entre paréntesis `()` para que visualmente quede claro dónde termina la pregunta y dónde empieza la respuesta.

```javascript
const puntuacionCredito = 720; // Ejemplo ficticio, no una regla financiera real.
const ingresosMensuales = 3500;
const beneficio = (puntuacionCredito > 700 && ingresosMensuales > 3000) ? "Aprobado" : "Rechazado";
console.log(beneficio); // Aprobado
```

---

# Errores comunes

### ❌ Anidamiento excesivo (Ternarios encadenados)
Intentar replicar un `if...else if...else` usando múltiples operadores ternarios seguidos destruye por completo la legibilidad del código. Suele dificultar el mantenimiento; no es un error del lenguaje y puede ser apropiado si cada rama es breve y clara.

```javascript
// ❌ EVITAR ESTO: Es confuso y difícil de mantener
const tarifa = esEstudiante ? 5 : esAdultoMayor ? 7 : esSocio ? 10 : 15;
```

### ❌ Usarlo para ejecutar bloques de código complejos u operaciones múltiples
El operador ternario espera expresiones que devuelvan valores individuales. No intentes meter lógica compleja separada por comas o alterar múltiples estados dentro de las opciones.

```javascript
// ❌ INCORRECTO: Para lógica de control y múltiples acciones, usa if...else
autenticado ? (abrirSesion(), cargarPerfil(), redireccionar()) : mostrarError();
```

---

# Ejercicios

## Nivel 1
Escribe un operador ternario que evalúe si un número guardado en una variable `numero` es par o impar. El resultado debe asignar la cadena de texto `"Par"` o `"Impar"` a una constante llamada `resultado`.

## Nivel 2
Optimiza el siguiente bloque de código tradicional utilizando un único operador ternario dinámico:
```javascript
let acceso;
let rol = "admin";

if (rol === "admin") {
    acceso = true;
} else {
    acceso = false;
}
```

## Nivel 3
Primero resuelve la condición con dos constantes. Después del módulo Funciones flecha, crea una función llamada `obtenerMensajeEnvio` que reciba dos parámetros: `totalCompra` y `esPremium` (booleano). Utiliza un operador ternario dentro del retorno implícito de la función para devolver `"Envío Gratis"` si el total de la compra es mayor o igual a 50 o si el usuario es premium. De lo contrario, debe devolver `"Costo de envío: $5"`.

---

# Resumen

* **El operador ternario** (`? :`) es una expresión compacta de tres operandos que sirve como alternativa directa a la estructura `if...else`.
* **Retorna un valor implícitamente**, lo que lo hace perfecto para realizar asignaciones directas de variables basadas en condiciones específicas.
* **Evita anidar** si dificulta comprender las ramas; no está prohibido por la sintaxis.


---

# Conceptos Complementarios: Ternario vs `??` (*Nullish Coalescing*) y `&&`

* **Operador Ternario (`cond ? a : b`):** Ideal cuando necesitas elegir entre **dos valores distintos** según una condición booleana.
* **Nullish Coalescing (`valor ?? "defecto"`):** Úsalo cuando solo quieras asignar un respaldo si el valor es `null` o `undefined` (a diferencia del ternario, respeta `0`, `false` y `""`).
* **Cortocircuito (`cond && accion()`):** Útil en expresiones simples cuando no hay rama `else`; un `if` suele ser más legible. No requiere React ni JSX.

---

# Solucionario paso a paso

Trabaja primero sin ver las respuestas. Pista 1: el ternario selecciona uno de dos valores, no ambos. Pista 2: usa `%` para el resto, `===` para el rol y `||` para las condiciones alternativas. Pista 3: prueba los dos resultados y el límite de 50.

## Respuesta al ejercicio 1 · Par o impar

```javascript
const numero = 7; // Prueba también 0, 2 y -3.
const resultado = numero % 2 === 0 ? "Par" : "Impar"; // Resto cero significa par para un entero.
console.log(resultado); // Impar.
```

## Respuesta al ejercicio 2 · Acceso

```javascript
const rol = "admin"; // Cambia a "lector" para comprobar la otra rama.
const acceso = rol === "admin" ? true : false; // La comparación estricta entrega booleano.
console.log(acceso); // true.
```

La alternativa `const acceso = rol === "admin";` es más directa: no requiere ternario cuando la comparación ya es booleana.

## Respuesta al ejercicio 3 · Envío

```javascript
const totalCompra = 50; // Umbral inclusivo; cambia a 49.
const esPremium = false; // Cambia a true aunque el total sea menor.
const mensajeEnvio = totalCompra >= 50 || esPremium ? "Envío Gratis" : "Costo de envío: $5";
console.log(mensajeEnvio); // Envío Gratis.
```

Ampliación posterior con función flecha:

```javascript
const obtenerMensajeEnvio = (totalCompra, esPremium) =>
    (totalCompra >= 50 || esPremium) ? "Envío Gratis" : "Costo de envío: $5";
console.log(obtenerMensajeEnvio(49, false)); // Costo de envío: $5.
console.log(obtenerMensajeEnvio(50, false)); // Envío Gratis.
console.log(obtenerMensajeEnvio(0, true)); // Envío Gratis.
```

### Ejemplos complementarios conservados (no corresponden a las respuestas anteriores)

## Ejemplo adicional · Umbral de edad
```javascript
const edad = 20;
const acceso = edad >= 18 ? "Permitido" : "Denegado";
console.log(acceso);
```

## Ejemplo adicional · Descuento por membresía
```javascript
const esMiembro = true;
const total = 100;
const precioFinal = esMiembro ? total * 0.8 : total;
console.log(`Precio final: $${precioFinal}`);
```

## Ejemplo adicional · Calificación encadenada (compara con if/else)
```javascript
const nota = 85;
const calificacion = nota >= 90 ? "Excelente"
                   : nota >= 70 ? "Aprobado"
                   : "Reprobado";
console.log(calificacion);
```

---

# Hoja de Trucos (Cheatsheet)

| Patrón | Ejemplo | Recomendación |
| :--- | :--- | :--- |
| Asignación simple | `const tipo = ok ? "Sí" : "No";` | ✅ Muy limpio |
| Retorno en función flecha | `const par = n => n % 2 === 0 ? "Par" : "Impar";` | ✅ Excelente |
| Ternarios anidados profundos | `a ? b ? c : d : e` | ❌ Mejor usar `if/else` o `switch` |
| Respaldo de `null`/`undefined` | `const nombre = input ?? "Anónimo";` | ✅ Preferir `??` |

## Referencias oficiales

- [MDN: operador condicional](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/Conditional_operator) y [const](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/const).

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — El Operador Ternario en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Condicionales.

Usa puntos ? "sí" : "no" con -1 si necesitas saldo positivo.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Devuelve "sí". Una comparación > 0 expresa el requisito.

## Laboratorio: una sola rama se evalúa

1. Ejecuta el siguiente código en una consola nueva. Predice el contador antes de cambiar la condición.
2. Cambia `activo` a false. Compara el resultado con dos asignaciones independientes.

```javascript
const activo = true; // Selecciona la rama que se ejecutará.
let contador = 0; // Hace visible una posible ejecución de la rama alternativa.
const salida = activo ? "Activo" : ++contador; // Solo evalúa una alternativa.
console.log(salida, contador); // Activo, 0; con false: 1, 1.
```

**Precisión:** `const` impide reasignar el identificador, no vuelve inmutable un objeto. El ternario no garantiza inmutabilidad; también se puede asignar a let. `??` conserva 0, false y cadena vacía porque solo trata null y undefined como ausentes.

**Evaluación:** comprueba los tres ejercicios con casos normales y límites, explica por qué `const acceso = rol === "admin"` evita un ternario redundante y cuándo sería mejor if/else. El código de paridad presupone un entero; validar otros tipos es una tarea distinta.
