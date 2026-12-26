# 📘 Guía Definitiva de Métodos de Cadena en JavaScript (ES2023–ES2025)

**Nivel:** JavaScript · Fundamentos (M14).  
**Prerrequisitos:** cadenas y concatenación (M03), arrays (M09), funciones (M12). Las expresiones regulares, las APIs y el ordenamiento por comparación se profundizan después.  
**Objetivos:** elegir métodos por su salida y parámetros, separar limpieza de validación, y distinguir unidades UTF-16 de caracteres visibles.

Referencia técnica completa de los métodos de `String.prototype`, con casos reales, introducción a expresiones regulares y comparativas prácticas.

---

## 1. Catálogo de Métodos por Categoría

* **Acceso:** `.at()`, `.charAt()`, `.charCodeAt()`, `.codePointAt()`
* **Búsqueda:** `.includes()`, `.startsWith()`, `.endsWith()`, `.indexOf()`, `.lastIndexOf()`, `.search()`, `.match()`, `.matchAll()`
* **Extracción:** `.slice()`, `.substring()` *(evitar `.substr()`)*
* **Transformación y Limpieza:** `.toLowerCase()`, `.toUpperCase()`, `.trim()`, `.trimStart()`, `.trimEnd()`, `.normalize()`
* **Reemplazo:** `.replace()`, `.replaceAll()`
* **División, Unión y Formato:** `.split()`, `.concat()`, `.repeat()`, `.padStart()`, `.padEnd()`, `.localeCompare()`

---

## 2. Acceso y Búsqueda Avanzada

### `.at(indice)` (ES2022)
Permite acceder a unidades de código UTF-16 con índices positivos o negativos (contando desde el final). Fuera del rango devuelve undefined; length tampoco cuenta necesariamente caracteres visibles:
```javascript
const texto = "Frontend";
texto.at(0);   // "F"
texto.at(-1);  // "d"
```

### `.includes()`, `.startsWith()`, `.endsWith()`
includes y startsWith reciben un índice inicial opcional; endsWith recibe la longitud de la porción inicial en la que compara. Son sensibles a mayúsculas. La subcadena vacía coincide siempre.
```javascript
const archivo = "reporte-2025.pdf";
archivo.startsWith("reporte"); // true
archivo.endsWith(".pdf");      // true
archivo.includes("2025");      // true
```

---

## 3. Introducción a Expresiones Regulares (RegExp) con Strings

Muchos métodos de cadena aceptan **Expresiones Regulares** (`/patrón/banderas`) para búsquedas y reemplazos inteligentes:
* `g` (*global*): busca todas las coincidencias, no solo la primera.
* `i` (*insensitive*): ignora mayúsculas y minúsculas.

```javascript
const mensaje = "Pedido #1042 y Pedido #2099 listos";

// .match(regex): extrae coincidencias
const numeros = mensaje.match(/\d+/g); // ["1042", "2099"]

// .replace() con RegExp para limpiar múltiples espacios internos
const sucio = "Hola     mundo   JS";
const limpio = sucio.replace(/\s+/g, " "); // "Hola mundo JS"

// .search(regex): devuelve el índice de la primera coincidencia o -1
const posPrimerNumero = mensaje.search(/\d+/); // 8
```

> **Nota sobre `.replaceAll()`:** Si pasas una expresión regular a `.replaceAll()`, es obligatorio incluir la bandera `g` (`/patron/g`); de lo contrario lanzará un `TypeError`.

---

## 4. Limpieza, Relleno y División

### `.trim()`, `.trimStart()`, `.trimEnd()`
```javascript
const entrada = "   hola@web.dev   ";
entrada.trim();      // "hola@web.dev"
entrada.trimStart(); // "hola@web.dev   "
entrada.trimEnd();   // "   hola@web.dev"
```

### `.padStart()` y `.padEnd()`
Ideales para formatear relojes, códigos, facturas o enmascarar datos sensibles:
```javascript
const segundos = "9".padStart(2, "0");         // "09"
const ultimos4 = "4821";
const enmascarado = ultimos4.padStart(16, "•"); // "••••••••••••4821"
```

### `.split(separador, limite?)`
```javascript
const csv = "Ana,Luis,Sofía,Carlos";
csv.split(",", 2); // ["Ana", "Luis"] (el segundo parámetro limita el resultado)
```

---

## 5. Ordenación Alfabética Correcta: `.localeCompare()`

Comparar strings con `<` o `>` usa orden de unidades UTF-16, que no es el orden lingüístico esperado (`"á"` queda después de `"z"`). Usa `localeCompare()`:

```javascript
const nombres = ["Ángel", "Zoe", "Ana", "ñandú"];
const ordenados = nombres.toSorted((a, b) => a.localeCompare(b, "es"));
// ["Ana", "Ángel", "ñandú", "Zoe"]
```

---

## 6. Caso Real: Generador de *Slug* para URLs

```javascript
function crearSlug(titulo) {
    return titulo
        .trim()
        .toLowerCase()
        .normalize("NFD")                   // Separa letras de sus tildes
        .replace(/[\u0300-\u036f]/g, "")    // Elimina las tildes
        .replace(/[^a-z0-9\s-]/g, "")       // Elimina caracteres especiales
        .replace(/\s+/g, "-");              // Espacios a guiones
}

console.log(crearSlug("  Guía de JavaScript: ¡Nivel Pro!  "));
// "guia-de-javascript-nivel-pro"
```

---

## ⚠️ Errores Comunes

* **Olvidar que los strings son inmutables:** Llamar a `str.toUpperCase()` sin guardar el resultado en una variable no cambia `str`.
* **Usar `.substr()`:** Está obsoleto (*deprecated*). Usa `.slice(inicio, fin)`.
* **Usar `.replace(" ", "-")` esperando reemplazar todos los espacios:** `.replace()` con string solo reemplaza la **primera** coincidencia. Usa `.replaceAll(" ", "-")`.
* **Llamar métodos sobre `null` o `undefined`:** Usa `typeof texto === "string" ? texto.trim() : ""` si puede llegar un tipo distinto. El encadenamiento opcional solo protege null/undefined, no números.

## ✅ Buenas Prácticas

* Para buscar texto sin distinguir mayúsculas, compara copias tras trim/toLowerCase. No equivale a validar una dirección de correo; el dominio puede normalizarse, pero no cambies necesariamente la parte local.
* Usa `.localeCompare()` con el código de idioma (`"es"`) al ordenar listas visibles para el usuario.
* Usa `.slice()` en lugar de `.substring()` para aprovechar índices negativos de forma consistente con `Array.prototype.slice()`.

---

## Hoja de Trucos (Cheatsheet) — Métodos de Cadena

| Método | Uso Principal | Ejemplo |
| :--- | :--- | :--- |
| `.at(-1)` | Último carácter | `"JS".at(-1)` → `"S"` |
| `.includes(sub)` | ¿Contiene el texto? | `"Hola".includes("la")` → `true` |
| `.startsWith()` / `.endsWith()` | Validar prefijo o sufijo | `"app.js".endsWith(".js")` → `true` |
| `.trim()` / `.trimStart()` / `.trimEnd()` | Quitar espacios sobrantes | `"  a ".trim()` → `"a"` |
| `.slice(ini, fin)` | Extraer subcadena (acepta negativos) | `"Hola".slice(0, -1)` → `"Hol"` |
| `.replaceAll(a, b)` | Reemplazar todas las apariciones | `"a-b-c".replaceAll("-", "/")` → `"a/b/c"` |
| `.split(sep)` | Dividir string en Array | `"1,2,3".split(",")` → `["1","2","3"]` |
| `.padStart(n, ch)` | Rellenar al inicio | `"7".padStart(2, "0")` → `"07"` |
| `.match(regex)` | Extraer coincidencias con RegExp | `"a1b2".match(/\d/g)` → `["1", "2"]` |
| `.localeCompare(otro, "es")` | Ordenar respetando tildes y ñ | `"árbol".localeCompare("casa", "es")` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para 📘 Guía Definitiva de Métodos de Cadena en JavaScript (ES2023–ES2025) (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Cadenas.

Aplica trim a " a " y compara el original con el resultado.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El original conserva los espacios. Guarda el valor retornado.

## Laboratorio paso a paso: entrada, recorte y formato

El flujo es entrada original → método → retorno. Los strings no se mutan; cada operación produce su propio resultado o devuelve otra clase de valor (booleano, índice, array). La expresión regular del slug es una ampliación de M23, no un requisito de M14.

1. Escribe "  Ana  " y pulsa trim. Original 7 unidades, resultado 3. Prueba "😀" (2 unidades UTF-16 aunque visualmente es un emoji).
2. Busca "Ana" en la entrada recortada. Índice 0. Busca "ana": -1. Busca vacío: includes true, índice 0. No confundas ausencia de subcadena con posición 0.
3. Escribe número de factura 42: FAC-00042. Valida el rango 1–999 antes de formatear; vacío, 0 y texto no simulan una factura.
4. Con texto vacío o solo espacios, la lista de palabras del simulador es []; se evita contar una palabra inexistente. El método nativo "".split(/\s+/) por sí solo retorna [""] (sin esa guarda).

### Ejercicios y reto

- Básico: extrae los tres últimos caracteres de "JS-2025-PRO" y predice la salida.
- Intermedio: compara "Ana" y "ana" tras normalizar solo la clave de búsqueda.
- Reto: construye un código de factura que rechace datos inválidos; no alteres el identificador original.

### Solución razonada

```javascript
const codigo = "JS-2025-PRO";
console.log(codigo.slice(-3)); // PRO
const entrada = "  Ana  ";
console.log(entrada.trim().toLowerCase() === "ana", entrada.length); // true, 7
console.log("😀".length, Array.from("😀").length); // 2 unidades y 1 punto de código
function factura(valor) {
    if (!Number.isInteger(valor) || valor < 1 || valor > 999) return null;
    return "FAC-" + String(valor).padStart(5, "0");
}
console.log(factura(42), factura(0), factura(1000)); // FAC-00042, null, null
```

**Autoevaluación:** ¿replace con un string cambia todas las coincidencias? No, solo la primera. ¿Puede un slug ser vacío o coincidir con otro? Sí; no es una validación de unicidad o de URL. ¿Cuánto vale "😀".at(-1)? Una unidad de código, no el emoji completo. Para caracteres percibidos por el usuario pueden requerirse segmentación Unicode y APIs adicionales.
