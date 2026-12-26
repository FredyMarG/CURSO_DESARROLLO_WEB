# GUÍA — Datos Estructurados (JSON)

**Nivel:** Intermedio. **Prerrequisitos:** M09 Arrays, M16 Objetos y M22 Try/catch.

## Objetivos verificables

Diferenciar texto JSON, valor JavaScript y contrato; serializar datos compatibles, detectar pérdidas, distinguir sintaxis de forma y renderizar sin interpretar etiquetas.

> **Nivel:** Desde principiante hasta avanzado (Junior → Semi Senior)
> **Objetivo:** Comprender qué es el formato JSON, sus reglas estrictas de sintaxis, y cómo transformar datos entre texto y objetos utilizando la serialización y deserialización en JavaScript.

---

# ¿Qué es JSON?

JSON significa **JavaScript Object Notation** (Notación de Objetos de JavaScript). Aunque nació inspirado en la sintaxis de JavaScript, hoy en día es un formato de texto **completamente independiente del lenguaje**. 

Casi cualquier lenguaje de programación moderno (Python, Java, PHP, C#) puede leer y generar texto en formato JSON.

---

# Definición, Usos y Sintaxis

### ¿Para qué se usa?
JSON es el estándar de oro en la web para **intercambiar datos**. Se utiliza principalmente para enviar información desde un servidor hacia un navegador web, o entre diferentes aplicaciones a través de APIs HTTP.

### Reglas Estrictas de Sintaxis
A diferencia de un objeto literal de JavaScript, JSON tiene reglas muy rígidas. Si rompes una regla gramatical, el texto no será JSON válido:

1. **Comillas dobles obligatorias:** Todas las propiedades (claves) y los valores de tipo texto *deben* envolverse en comillas dobles (`" propiedad "` / `" valor "`). Las comillas simples (`'`) son ilegales.
2. **Tipos de datos limitados:** JSON solo acepta los siguientes valores de datos:
   * Cadenas de texto (`strings`)
   * Números (`numbers`)
   * Objetos (`JSON objects`)
   * Arreglos (`arrays`)
   * Booleanos (`true` / `false`)
   * Valores nulos (`null`)
3. **Prohibido funciones y datos especiales:** No puedes guardar funciones, métodos, variables, fechas nativas (Date), `BigInt` ni `undefined` dentro de un JSON.
4. **Sin comas colgantes:** El último elemento de un objeto o de un arreglo **no** debe tener una coma al final.

### Comparación visual:

**Objeto JavaScript (Flexible):**
```javascript
const usuario = {
    nombre: 'Carlos', // Comillas simples y sin comillas en la clave
    edad: 28,
    activo: true, // Coma al final permitida
};
```

**Formato JSON (Estricto):**
```json
{
    "nombre": "Carlos",
    "edad": 28,
    "activo": true
}
```

---

# El viaje de los datos: Red vs. Memoria

Para entender por qué transformamos los datos, debemos entender cómo viajan:

*   **En la Memoria (JavaScript):** Los datos viven como estructuras complejas de objetos y arreglos interconectados. Los programas pueden leerlos y modificarlos instantáneamente, pero no se pueden enviar así a través de un cable de internet.
*   **En la Red (JSON):** Internet solo entiende de texto plano (una cadena de caracteres). Por lo tanto, antes de enviar un objeto por la red, debemos "aplanarlo" y convertirlo en texto.

---

# Serialización con `JSON.stringify()`

> **Definición:** La serialización es el proceso de convertir un objeto o valor de JavaScript en una cadena de texto plana con formato JSON.

Para lograr esto en JavaScript, utilizamos el método estático `JSON.stringify()`.

```javascript
const persona = {
    nombre: "Ana",
    roles: ["admin", "editor"],
    edad: 32
};

// Serializamos el objeto para poder enviarlo
const cadenaJSON = JSON.stringify(persona);

console.log(typeof cadenaJSON); // "string"
console.log(cadenaJSON); 
// Resultado: '{"nombre":"Ana","roles":["admin","editor"],"edad":32}'
```

### Parámetros avanzados: `replacer` y `space`
`JSON.stringify(valor, replacer, space)` acepta dos parámetros opcionales muy útiles:
1. **`replacer` (función o array):** Filtra o transforma qué propiedades incluir (por ejemplo, ocultar contraseñas).
2. **`space` (número o string):** Define la indentación para hacer el JSON legible ("pretty print").

```javascript
const cuenta = { usuario: "ana", password: "123", rol: "admin" };

// Ocultar 'password' usando replacer e indentar con 2 espacios
const seguro = JSON.stringify(cuenta, (clave, valor) => {
    return clave === "password" ? undefined : valor;
}, 2);
```

---

# Deserialización con `JSON.parse()`

> **Definición:** La deserialización es el proceso inverso. Toma una cadena de texto plana que tiene una estructura JSON válida y la reconstruye en un objeto o valor nativo de JavaScript en la memoria.

Para esto utilizamos el método estático `JSON.parse()`.

```javascript
const respuestaDelServidor = '{"id": 101, "completado": true}';

// Deserializamos el texto para poder usarlo en nuestro código
const tarea = JSON.parse(respuestaDelServidor);

console.log(typeof tarea); // "object"
console.log(tarea.id);      // 101
console.log(tarea.completado); // true
```

### Serialización de `Date`, `Map` y `Set` (y uso de `reviver`)
* **`Date`:** `JSON.stringify()` convierte un `Date` válido a string ISO (`"2026-10-19T12:00:00.000Z"`), pero `JSON.parse()` lo deja como string. Puedes reconstruirlo con el segundo parámetro **`reviver`**:
```javascript
const texto = '{"evento":"Lanzamiento","fecha":"2026-10-19T12:00:00.000Z"}';
const obj = JSON.parse(texto, (clave, valor) => {
    return clave === "fecha" ? new Date(valor) : valor;
});
console.log(obj.fecha instanceof Date); // true
```
* **`Map` y `Set`:** Si los pasas directo a `JSON.stringify()`, se convierten en `{}` vacío. Conviértelos antes a estructuras estándar:
```javascript
const etiquetas = new Set(["js", "web"]);
const mapa = new Map([["tema", "oscuro"]]);

JSON.stringify([...etiquetas]);            // '["js","web"]'
JSON.stringify(Object.fromEntries(mapa));  // '{"tema":"oscuro"}'
```

---

# Copia profunda moderna: `structuredClone()` vs `JSON`

Durante años se usó el truco `JSON.parse(JSON.stringify(obj))` para clonar objetos profundamente, pero **pierde** tipos como `Date`, `Map`, `Set`, `RegExp`, `undefined` y falla con referencias circulares.

Hoy el estándar moderno en navegadores y Node.js es **`structuredClone()`**:

```javascript
const original = {
    nombre: "Proyecto",
    creado: new Date(),
    tags: new Set(["es2024", "web"]),
    meta: { version: 2 }
};
original.self = original; // Referencia circular soportada

const copia = structuredClone(original);
copia.meta.version = 3;

console.log(original.meta.version); // 2 (intacto)
console.log(copia.creado instanceof Date); // true
console.log(copia.tags instanceof Set);    // true
```

---

# ¿Qué es un JSON Polyfill?

Hoy en día, el objeto global `JSON` y sus métodos (`parse()` y `stringify()`) están integrados de forma nativa en todos los navegadores modernos y entornos de ejecución. Sin embargo, esto no siempre fue así.

### El origen del Polyfill
Un **Polyfill** es un fragmento de código (normalmente una biblioteca de JavaScript) que se utiliza para proveer una funcionalidad moderna en navegadores antiguos que no la soportan de manera nativa.

*   Antes de que se estandarizara la especificación global de JavaScript (ECMAScript 5), los navegadores viejos (como Internet Explorer 7 o inferiores) no sabían qué era el objeto `JSON`.
*   Para solucionar esto, los desarrolladores de la época incluían un archivo script externo (como el famoso `json2.js` creado por Douglas Crockford) que actuaba como un **JSON Polyfill**.
*   **¿Cómo funcionaba?** El script verificaba: *"¿Existe el objeto nativo JSON en el navegador?"*. Si no existía, el Polyfill creaba un objeto manual llamado `JSON` en el espacio global de la ventana y programaba las funciones de parseo a nivel lógico analizando el texto caracter por caracter.

Hoy en día, gracias a los estándares modernos establecidos, el ecosistema utiliza polyfills avanzados para características de vanguardia (como parámetros específicos del contexto de revividores en entornos legacy de `core-js`), pero los métodos base de JSON están disponibles universalmente.

---

# Analogía de la mudanza de una casa 📦

Imagina que tienes una mesa de madera hermosa en tu sala (Objeto en Memoria). Quieres enviársela a un amigo que vive en otra ciudad por correo (Enviar por la Red).

```
1. No puedes meter la mesa armada directamente en un sobre postal.
2. Desarmas la mesa pieza por pieza y la metes en una caja plana de cartón.
   --> Esto es SERIALIZAR (JSON.stringify()).
3. Envías la caja plana por el camión de correo hacia el destino.
   --> Este es el viaje del texto plano JSON por el internet.
4. Tu amigo recibe la caja de cartón, la abre y vuelve a armar la mesa usando los tornillos.
   --> Esto es DESERIALIZAR (JSON.parse()).
```

---

# Diagrama de flujo conceptual

```
Objeto Complejo (Memoria)
       │
       ▼
 ┌───────────────┐
 │ JSON.stringify│  <─── Convierte el objeto a Texto plano
 └───────┬───────┘
         │
         ▼
 Cadena de texto JSON (Listo para viajar por la Red)
         │
         ▼
 ┌───────────────┐
 │  JSON.parse   │  <─── Reconstruye el texto a objeto nativo
 └───────┬───────┘
         │
         ▼
 Nuevo Objeto (Memoria)
```

---

# Buenas prácticas

✅ **Valida tu JSON antes de parsearlo:** Si recibes datos de una fuente externa inestable, introduce el método `JSON.parse()` dentro de un bloque `try/catch` para evitar que tu aplicación se detenga por completo si el texto viene corrupto.

✅ **Evita serializar referencias circulares:** Si un objeto `A` apunta a un objeto `B`, y el objeto `B` apunta de vuelta al objeto `A`, `JSON.stringify()` fallará catastróficamente arrojando un error de tipo `TypeError`.

✅ **Usa las opciones de formateo para depurar:** Puedes pasar parámetros adicionales a `JSON.stringify(objeto, null, 2)` para que el texto plano resultante se imprima de forma ordenada, indentada y legible para los ojos humanos en la consola.

---

# Errores comunes (SyntaxError)

Cuando `JSON.parse()` recibe una cadena de texto que no cumple perfectamente con las reglas de la gramática JSON, detendrá la ejecución del programa lanzando un **`SyntaxError`**.

### 1. El uso de comillas simples en las claves
```javascript
// ❌ INCORRECTO: Lanzará un SyntaxError
JSON.parse("{'nombre': 'Luis'}"); 

//  CORRECTO
JSON.parse('{"nombre": "Luis"}'); 
```

### 2. Comas colgantes al final del objeto
```javascript
// ❌ INCORRECTO: La coma después del 25 rompe las reglas de JSON
JSON.parse('{"nombre": "Luis", "edad": 25, }'); 

//  CORRECTO
JSON.parse('{"nombre": "Luis", "edad": 25}'); 
```

### 3. Olvidar poner comillas en las propiedades
```javascript
// ❌ INCORRECTO: La clave 'nombre' carece de comillas
JSON.parse('{nombre: "Luis"}'); 
```

---

# Ejercicios

## Nivel 1
Escribe manualmente un archivo de texto plano con extensión `.json` que guarde la información de tu perfil de desarrollador (nombre, tecnologías que dominas como un arreglo, y un sub-objeto con tus redes sociales). Valida que sea un JSON estrictamente válido.

## Nivel 2
Crea `clonarObjeto(obj)` para datos compuestos exclusivamente de objetos planos, arrays, strings, números finitos, booleanos y null. Comprueba independencia de los objetos anidados y explica por qué no clona exactamente cualquier objeto JavaScript.

## Nivel 3
Simula la recepción de una respuesta de API corrupta usando una cadena de texto mal formateada (por ejemplo, omitiendo una comilla doble). Escribe un bloque `try/catch` capaz de interceptar el `SyntaxError`, mostrando un mensaje amigable en la consola que diga `"Error: Los datos del servidor están dañados"`.

---

# Resumen

*   **JSON** es un formato de texto plano universal para el intercambio de datos, con claves y textos entre comillas dobles y valores de seis tipos; la raíz puede ser cualquiera de ellos.
*   **`JSON.stringify()`** realiza la **serialización**: transforma estructuras vivas de memoria en strings planos aptos para viajar por la red.
*   **`JSON.parse()`** realiza la **deserialización**: toma un string con formato JSON válido y lo reconstruye en un valor de JavaScript: objeto, array o primitivo incluido null.
*   Cualquier fallo de formato al usar `.parse()` disparará un **`SyntaxError`** que debe ser controlado.
*   Históricamente se usaban **JSON Polyfills** para dotar de soporte de parseo nativo a los navegadores que carecían de estas herramientas globales.

---

# Hoja de Trucos (Cheatsheet)

| Método / Concepto | Descripción | Ejemplo |
| :--- | :--- | :--- |
| `JSON.stringify(obj)` | Convierte objeto JS a string JSON. | `JSON.stringify({ a: 1 })` → `'{"a":1}'` |
| `JSON.stringify(obj, null, 2)` | Serializa con indentación legible de 2 espacios. | `JSON.stringify(user, null, 2)` |
| `JSON.stringify(obj, replacer)` | Filtra o transforma claves al serializar. | `JSON.stringify(obj, ["id", "name"])` |
| `JSON.parse(str)` | Convierte texto JSON válido en un valor JS. | `JSON.parse('{"ok":true}')` |
| `JSON.parse(str, reviver)` | Transforma valores al deserializar (ej. `Date`). | `JSON.parse(str, (k, v) => ...)` |
| `structuredClone(obj)` | Copia profunda moderna (preserva `Date`, `Map`, `Set`). | `const copia = structuredClone(original)` |
| `[...set]` / `Object.fromEntries(map)` | Prepara `Set` y `Map` antes de serializar a JSON. | `JSON.stringify([...miSet])` |
| `try { JSON.parse(...) } catch` | Distingue error de sintaxis de null válido. | `try { return {ok:true, value:JSON.parse(raw)}; } catch { return {ok:false}; }` |

## Práctica de diagnóstico

**Prerrequisitos.** Objetos.

Serializa {a: undefined, b: null} y recupera el objeto.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Solo queda b con null. Valida los campos antes de guardar.


## Laboratorio reproducible sin dependencias externas

En el simulador elige parse. Prueba null, [], {}, {"id":1,"curso":"JS","activo":true,"temas":[]} y una cadena incompleta. Los primeros cuatro son JSON válido; solo el cuarto cumple el contrato. Modificar indentación no cambia el valor. Prueba también una cadena que contenga <b>literal</b> y verifica que no produce una etiqueta. Laboratorio 06 de HTTP: después de M36–37.

**Ayudas progresivas.** 1. Usa comillas dobles. 2. Serializa solo datos compatibles. 3. SyntaxError no equivale a null válido. 4. Después de parse, contrasta tipo, campos y elementos.

### Soluciones razonadas

```javascript
const perfil = '{"nombre":"Ana","tecnologias":["HTML","JS"],"redes":{"github":"ana-ejemplo"}}';
function clonarObjeto(obj) {
    // Solo datos compatibles JSON: no preserva prototipos ni métodos.
    return JSON.parse(JSON.stringify(obj));
}
function leerCurso(texto) {
    let dato;
    try { dato = JSON.parse(texto); }
    catch (error) {
        if (error instanceof SyntaxError) return {estado:"sintaxis"};
        throw error;
    }
    // El contrato añade condiciones distintas de las reglas de sintaxis.
    const valido = dato !== null && typeof dato === "object" && !Array.isArray(dato)
        && Number.isSafeInteger(dato.id) && typeof dato.curso === "string"
        && typeof dato.activo === "boolean" && Array.isArray(dato.temas)
        && dato.temas.every(t => typeof t === "string");
    return {estado: valido ? "curso" : "contrato", dato};
}
const original = JSON.parse(perfil);
const copia = clonarObjeto(original);
copia.tecnologias.push("CSS");
console.log(original.tecnologias.length, copia.tecnologias.length);
for (const texto of ["null", "[]", "{}", '{"id":1,"curso":"JS","activo":true,"temas":[]}', '{"id":']) {
    console.log(leerCurso(texto).estado);
}
```

**Resultado y explicación.** 2 y 3; contrato, contrato, contrato, curso, sintaxis. Ante sintaxis inválida muestra «Error: Los datos del servidor están dañados»; no confundas ese error con un contrato incumplido. En objetos se omiten undefined, funciones y símbolos; en arrays se convierten en null. NaN e Infinity se serializan como null. JSON.stringify(undefined) retorna undefined, no texto; BigInt y ciclos ordinarios provocan TypeError. No uses eval ni fusiones claves no confiables indiscriminadamente. El texto parseado no ejecuta código, pero una fusión posterior puede ser insegura. Usa textContent.

**Evaluación.** Explica por qué null es JSON válido, prueba una copia anidada independiente y distingue gramática de contrato en los cinco casos. No incluyas datos personales reales.

**Referencias:** [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse), [JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify), [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259).
