# 🚦 Guía Completa de Estructuras Condicionales

**Nivel:** Fundamentos · 06. **Objetivos:** elegir una rama, expresar un límite inclusivo, distinguir ausencia y falsedad y verificar entradas antes de comparar.

**Prerrequisitos:** variables, operadores y consola. Los ejemplos con funciones, objetos, arrays, switch y ternario anticipan contenidos posteriores; la primera práctica usa comparaciones y bloques.

Las estructuras condicionales controlan el flujo de ejecución de un programa permitiendo tomar decisiones según si una expresión es verdadera (*truthy*) o falsa (*falsy*).

---

## 1. Bloques `if`, `else if` y `else`

Evalúan condiciones booleanas en orden secuencial. En cuanto una rama resulta verdadera, se ejecuta y el resto se omite.

```javascript
const nota = 85;

if (nota >= 90) {
    console.log("Excelente (A)");
} else if (nota >= 70) {
    console.log("Aprobado (B)");
} else {
    console.log("Necesita mejorar");
}
```

---

## 2. Truthy y Falsy

En JavaScript, cualquier valor puede evaluarse dentro de un `if` como booleano mediante coerción implícita.

### Valores *falsy* del lenguaje:
1. `false`
2. `0`, `-0` y `0n` (`BigInt` cero)
3. `""`, `''`, `` `` `` (string vacío)
4. `null`
5. `undefined`
6. `NaN`

En el navegador existe además la excepción histórica `document.all` (no imitarla en código nuevo).

### Valores *Truthy* (los demás valores):
`"0"`, `"false"`, `" "`, `[]` (array vacío), `{}` (objeto vacío), `function() {}`, cualquier número distinto de `0` o `NaN`.

```javascript
const carrito = [];
if (carrito) {
    // ⚠️ Entra aquí porque [] es truthy, ¡aunque esté vacío!
}
if (carrito.length > 0) {
    // ✅ Forma correcta de verificar si un array tiene elementos
}
```

---

## 3. Cláusulas de Guarda (*Early Return*)

En lugar de anidar múltiples `if` uno dentro de otro (el antipatrón "pirámide de la muerte" o *arrow code*), valida primero los casos de error o salida y retorna inmediatamente:

```javascript
// ❌ Difícil de leer (anidamiento profundo)
function procesarPago(usuario, monto) {
    if (usuario) {
        if (usuario.activo) {
            if (typeof monto === "number" && Number.isFinite(monto) && monto > 0) {
                return `Pago de $${monto} procesado.`;
            }
        }
    }
    return "No se pudo procesar.";
}

// ✅ Limpio y profesional (Cláusulas de guarda)
function procesarPagoLimpio(usuario, monto) {
    if (!usuario) return "Usuario requerido.";
    if (!usuario.activo) return "Usuario inactivo.";
    if (typeof monto !== "number" || !Number.isFinite(monto) || monto <= 0) return "El monto debe ser un número finito mayor a 0.";

    return `Pago de $${monto} procesado.`;
}
```

---

## 4. Sentencia `switch`

Ideal cuando comparas **una misma expresión** contra múltiples valores exactos (usa comparación estricta `===` internamente).

```javascript
const rol = "editor";

switch (rol) {
    case "admin":
        console.log("Acceso total");
        break;
    case "editor":
    case "moderador": // Agrupación de casos (fall-through intencional)
        console.log("Acceso de edición");
        break;
    default:
        console.log("Acceso de solo lectura");
}
```

> **Tip de Scope en `switch`:** Si declaras variables con `let` o `const` dentro de un `case`, envuelve el bloque del `case` en llaves `{ ... }` para evitar colisiones de nombres con otros casos.

### Alternativa moderna: Diccionario / Objeto de mapeo
Para mapeos directos de clave-valor, un objeto o `Map` suele ser más conciso y extensible que un `switch`:

```javascript
const permisosPorRol = {
    admin: "Acceso total",
    editor: "Acceso de edición",
    invitado: "Solo lectura",
};

// Solo se aceptan claves propias: "constructor" no es un rol.
const mensaje = Object.hasOwn(permisosPorRol, rol) ? permisosPorRol[rol] : "Rol desconocido";
```

---

## 5. Operador Ternario (`? :`)

Es una **expresión** (devuelve un valor) pensada para asignaciones simples en una sola línea:

```javascript
const edad = 19;
const tarifa = edad >= 18 ? 15 : 8;
```

---

## ⚠️ Errores Comunes

* **Olvidar el `break` en un `switch`:** Provoca *fall-through* involuntario, ejecutando todos los casos siguientes hasta encontrar un `break` o el final del bloque.
* **Usar `=` en lugar de `===`:** `if (activo = true)` asigna en lugar de comparar.
* **Evaluar arrays u objetos vacíos directamente con `if (arr)`:** `[]` y `{}` siempre son *truthy*. Usa `arr.length > 0` u `Object.keys(obj).length > 0`.
* **Anidar ternarios:** `a ? b : c ? d : e` hace el código ilegible; usa `if / else if / else`.

## ✅ Buenas Prácticas

* Usa **cláusulas de guarda** (*early return*) al inicio de las funciones para mantener el código plano.
* Reserva el operador ternario para decisiones binarias cortas que devuelven un valor.
* Usa un objeto diccionario o `Map` cuando un `switch` solo sirve para devolver un valor por cada clave.

---

## Hoja de Trucos (Cheatsheet) — Condicionales

| Estructura | Cuándo usarla | Ejemplo |
| :--- | :--- | :--- |
| **`if / else if / else`** | Rangos numéricos o condiciones complejas | `if (x > 10 && ok) { ... }` |
| **Cláusula de guarda** | Validar precondiciones al inicio de funciones | `if (!user) return;` |
| **Ternario `? :`** | Asignar uno de dos valores en línea | `const estado = ok ? "ON" : "OFF";` |
| **`switch`** | Múltiples valores exactos con lógica distinta | `switch (codigo) { case 200: ... break; }` |
| **Objeto / `Map`** | Mapeo directo clave → valor sin lógica extra | `const label = Object.hasOwn(mapa, estado) ? mapa[estado] : "Otro";` |

## Referencias oficiales

- [MDN: valores truthy/falsy](https://developer.mozilla.org/en-US/docs/Glossary/Truthy) y [Object.hasOwn](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn).

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🚦 Guía Completa de Estructuras Condicionales (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Comparaciones.

Prueba edad > 18 para un ingreso permitido desde los 18.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El límite queda fuera. Usa >= y comprueba 17, 18 y 19.

## Laboratorio · valida antes de comparar

Una puerta comprueba primero que exista un documento y luego la edad. No confunde ausencia con cero.

```text
[Leer texto] -> ¿Ausente? -> Sí: inválido
                    No -> ¿Entero válido? -> No: inválido
                                    Sí -> ¿18 o más? -> acceso / rechazo
```

1. Ejecuta este bloque en una consola nueva para cada entrada: `"17"`, `"18"`, `"19"`, `""`, `" "`, `"18x"`, `"18.5"`, `"Infinity"`. Cambia solo la constante inicial.
2. Anota antes de cada ejecución qué rama se tomará. Compara con `Number("")` y explica por qué no basta comprobar el número tras convertir.

```javascript
const textoEdad = "18"; // Texto de ejemplo recibido de un formulario.
const edad = Number(textoEdad); // Convierte el texto completo, no un prefijo numérico.
if (textoEdad.trim() === "" || !Number.isInteger(edad) || edad < 0 || edad > 120) {
    console.log("Edad inválida"); // La ausencia y edades fuera del dominio no son menores válidos.
} else if (edad >= 18) {
    console.log("Acceso permitido"); // Incluye exactamente 18.
} else {
    console.log("Acceso denegado"); // Solo llegan edades válidas inferiores a 18.
}
```

### Ejercicios y evaluación

- Guiado: cambia el dato por 17, 18 y 19; explica qué operadores importan.
- Semiguiado: incorpora la condición de una entrada válida (booleano) sin permitir menores.
- Autónomo: después de Funciones, refactoriza en guardas y comprueba que las salidas coinciden.

Pista conceptual: la edad inválida no es una edad válida menor. Pista de herramienta: `Number.isInteger` y `trim()`. Pista de procedimiento: valida primero, evalúa el umbral después y finalmente la entrada.

### Solución razonada (consulta después del intento)

```javascript
const texto = "18"; // Sustituye en cada intento.
const tieneEntrada = true; // Usa false para probar rechazo aunque tenga 18 años.
const edad = Number(texto); // Conserva el texto para comprobar la ausencia.
if (texto.trim() === "" || !Number.isInteger(edad) || edad < 0 || edad > 120) {
    console.log("Edad inválida");
} else if (edad >= 18 && tieneEntrada) {
    console.log("Acceso permitido");
} else {
    console.log("Acceso denegado");
}
```

La solución permite 18 con entrada y rechaza 17 aunque tenga entrada, 19 sin entrada e inválidos. Contrasta las salidas y justifica el orden. Alternativa válida: dos `if` anidados después de validar.
