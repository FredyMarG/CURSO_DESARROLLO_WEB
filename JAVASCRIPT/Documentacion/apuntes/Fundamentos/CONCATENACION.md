# 🔗 Guía Completa de Concatenación y Template Literals

**Nivel:** Fundamentos · M03.

**Objetivos:** predecir concatenaciones mixtas, seleccionar interpolación o join y distinguir texto de HTML interpretado.

**Prerrequisitos:** M01 y M02; consola del navegador. Arrays, funciones y DOM se profundizan en M09, M12 y M18; tagged templates y textContent son transferencias guiadas, no requisitos previos.

La concatenación e interpolación permiten construir cadenas de texto dinámicas combinando strings, variables y expresiones. En JavaScript moderno, elegir la técnica correcta mejora la legibilidad y previene vulnerabilidades de seguridad como XSS.

---

## 1. Métodos para Unir Cadenas

### A. Template Literals (Estándar moderno ES6+)
Utilizan comillas invertidas o *backticks* (`` ` ``) e interpolación `${expresión}`. Son útiles cuando se interpolan varias expresiones o se necesitan líneas múltiples.

```javascript
const nombre = "Sofía";
const precio = 25;
const cantidad = 3;

// Interpolación de variables y expresiones JavaScript
// Tasa ficticia para ilustrar interpolación, no una tarifa aplicable.
const resumen = `Cliente: ${nombre} | Total con impuesto de ejemplo: ${(precio * cantidad * 1.16).toFixed(2)}`;
console.log(resumen);
```

**Ventajas clave:**
* Permiten **cadenas multilínea** reales sin usar `\n` ni `+`:
  ```javascript
  const tarjeta = `
      Usuario: ${nombre}
      Estado: Activo
  `;
  ```
* Evalúan cualquier expresión válida dentro de `${...}` (operadores ternarios, llamadas a funciones, cálculos).

### B. El Operador Suma (`+`) y `+=`
El método clásico. Une cadenas literalmente sin añadir espacios automáticos.

```javascript
let saludo = "Hola, " + "mundo";
saludo += "!"; // "Hola, mundo!"
```

> **Cuidado con la precedencia:** `console.log("Suma: " + 5 + 3)` devuelve `"Suma: 53"` porque evalúa de izquierda a derecha (`"Suma: 5" + 3`). Usa paréntesis: `"Suma: " + (5 + 3)`.

### C. Método `String.prototype.concat()`
Une una o más cadenas y devuelve un nuevo string sin modificar el original. Es menos legible que los *Template Literals*.

```javascript
const frase = "Aprender ".concat("JavaScript ", "moderno");
```

### D. `Array.prototype.join()` para listas
Cuando necesitas unir muchos fragmentos o elementos de una lista con un separador consistente, `join()` expresa el separador directamente. La eficiencia depende del motor y la carga; no presupongas una mejora sin medir:

```javascript
const etiquetas = ["HTML", "CSS", "JavaScript"];
console.log(etiquetas.join(" • ")); // "HTML • CSS • JavaScript"
```

---

## 2. Caracteres de Escape

Dentro de comillas normales (`'...'` o `"..."`), ciertos caracteres requieren una barra invertida `\` para representarse:

| Secuencia | Significado | Ejemplo |
| :--- | :--- | :--- |
| `\n` | Salto de línea | `"Línea 1\nLínea 2"` |
| `\t` | Tabulación | `"Col1\tCol2"` |
| `\"` o `\'` | Comilla literal dentro del mismo tipo de comilla | `'Es \'genial\''` |
| `\\` | Barra invertida literal | `"C:\\Users\\Dev"` |
| `` \` `` | Backtick literal dentro de un Template Literal | `` `Usa \`backticks\`` `` |

---

## 3. Tagged Templates (Introducción)

Un *Tagged Template* es una función que procesa un *Template Literal* antes de producir el string final. Permite que una función interprete los fragmentos; puede reutilizarse para CSS o parametrización, pero un tag cualquiera no sanitiza HTML ni vuelve segura una consulta SQL:

```javascript
function destacar(textos, ...valores) {
    return textos.reduce((acc, texto, i) => {
        const valor = valores[i] !== undefined ? `[${valores[i]}]` : "";
        return acc + texto + valor;
    }, "");
}

const lenguaje = "JavaScript";
const version = "ES2025";
console.log(destacar`Dominando ${lenguaje} en su versión ${version}`);
// "Dominando [JavaScript] en su versión [ES2025]"
```

---

## 4. Seguridad: Prevención de XSS (`textContent` vs `innerHTML`)

Un error crítico al concatenar datos ingresados por el usuario e insertarlos en el DOM es usar `innerHTML`:

```javascript
const inputUsuario = "<b>texto de prueba</b>"; // Simula entrada no confiable sin ejecutar ataques.
const contenedor = document.createElement("div"); // Área desechable.

// ❌ No ejecutar: innerHTML interpretaría la entrada como marcado.
// contenedor.innerHTML = `<p>Hola ${inputUsuario}</p>`;

// ✅ textContent conserva toda la cadena como texto literal.
const parrafo = document.createElement("p");
parrafo.textContent = `Hola ${inputUsuario}`;
contenedor.append(parrafo);
console.log(contenedor.textContent); // Hola <b>texto de prueba</b>
console.log(contenedor.querySelector("b") === null); // true: no se creó una etiqueta.
```

---

## ⚠️ Errores Comunes

* **Usar comillas simples o dobles en lugar de backticks:** `'Hola ${nombre}'` imprime literalmente `${nombre}` en pantalla.
* **Olvidar que `+` mezcla suma y concatenación:** `"Total: " + 10 + 5` da `"Total: 105"`.
* **Inyectar texto de usuario con `innerHTML`:** Abre la puerta a ataques *Cross-Site Scripting (XSS)*.

## ✅ Buenas Prácticas

* Usa **Template Literals** (`` `...` ``) siempre que interpoles variables o escribas textos multilínea.
* Usa `Array.prototype.join()` cuando concatenes listas dinámicas de elementos.
* Usa `textContent` (nunca `innerHTML`) al mostrar texto dinámico proveniente de usuarios o APIs externas.

---

## Hoja de Trucos (Cheatsheet) — Concatenación

| Técnica | Sintaxis | Mejor uso |
| :--- | :--- | :--- |
| **Template Literal** | `` `Hola ${nombre}` `` | Estándar para interpolar variables y multilínea |
| **Operador `+`** | `"Hola " + nombre` | Uniones muy simples de 2 literales |
| **Asignación `+=`** | `texto += " más"` | Acumulación incremental |
| **`Array.join()`** | `["a", "b"].join(", ")` | Unir arrays con separador |
| **`String.concat()`** | `"a".concat("b", "c")` | Encadenamiento funcional (poco frecuente) |
| **Inserción segura DOM** | `el.textContent = \`Hola ${user}\`` | Evita ataques XSS al mostrar datos |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 🔗 Guía Completa de Concatenación y Template Literals (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Operador +.

Predice `2 + 3 + "4"` y `"2" + 3 + 4`. Analogía: el signo + suma números hasta encontrar texto; después une etiquetas. Flujo: `operandos → tipos → cálculo/concatenación → salida textual`.

Práctica guiada: en el simulador introduce nombre y lenguaje con espacios y compara los cuatro métodos. Semiguiada: cambia el orden de los operandos y comprueba el tipo. Autónoma: después de M06, prepara un recibo en el ejercicio Helados y Precios, calculando primero el cambio. Contrasta la pregunta 3 de Fundamentos. No conviertas el texto del recibo en HTML; comprueba el ejemplo de marcado literal.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Resultan "54" y "234" por la evaluación de izquierda a derecha.

### Pistas y solución

1. Identifica el tipo de cada operando y el orden de evaluación.
2. Usa paréntesis para calcular antes de concatenar, o interpolación con backticks.
3. Contrasta las dos expresiones en consola con `typeof`, y repite con números sin comillas.
4. `2 + 3 + "4"` produce "54"; `"2" + 3 + 4` produce "234". Ambas son cadenas. El ejemplo DOM conserva literalmente la entrada con etiquetas y no crea el nodo b. Aplica el mismo criterio al recibo y guarda la evidencia.
