# GUÍA — Código obsoleto en JavaScript

> **Nivel:** Intermedio - Profesional

> **Objetivo:** Aprender a identificar código obsoleto (deprecated), comprender sus consecuencias y adoptar las alternativas modernas recomendadas por los estándares actuales del desarrollo web.

---


---

# 1. Introducción

JavaScript es un lenguaje que evoluciona constantemente.

Lo que hace algunos años era considerado una práctica correcta, hoy puede representar problemas de:

* Rendimiento.
* Seguridad.
* Compatibilidad.
* Mantenimiento.
* Escalabilidad.

Un error muy común en los desarrolladores principiantes es pensar:

> "Si funciona, entonces está bien."

Eso es incorrecto.

Un desarrollador profesional no solamente escribe código que funciona, sino código que pueda mantenerse y evolucionar con el tiempo.

---

# 2. ¿Qué significa trabajar de manera obsoleta?

Distingue una API desaprobada formalmente de una alternativa vigente menos conveniente y de un defecto concreto. Antigüedad, preferencia y rendimiento no implican deprecated. Ejemplos: document.write y métodos HTML de String son legados; var, ==, XHR y concatenación siguen siendo válidos.

No significa que el código deje de funcionar inmediatamente.

Significa que:

* Ha perdido relevancia.
* Existen mejores alternativas.
* Puede desaparecer en el futuro.
* Presenta limitaciones.

---

## Analogía del mundo real

Imagina dos personas.

Persona A:

```text
Usa un teléfono de hace 20 años.
```

Persona B:

```text
Usa un smartphone moderno.
```

Ambos pueden hacer llamadas.

Sin embargo, uno posee:

* Mayor velocidad.
* Más herramientas.
* Más seguridad.

Lo mismo ocurre en programación.

---

# 3. ¿Cuándo algo se vuelve obsoleto?

Estos factores motivan una evaluación; la desaprobación formal debe contrastarse con la especificación y documentación. Hay tecnologías válidas con alternativas.

## Existen alternativas mejores

Ejemplo:

Antes:

```javascript
var nombre = "Fredy";
```

Ahora:

```javascript
const nombre = "Fredy";
```

o

```javascript
let nombre = "Fredy";
```

---

## Tiene problemas de seguridad

Puede permitir vulnerabilidades.

---

## Consume demasiados recursos

Mide si realmente consume recursos; la antigüedad por sí sola no determina el resultado:

* CPU.
* RAM.
* Tiempo de procesamiento.

---

## Es difícil de mantener

Otros desarrolladores tendrán dificultades para comprenderlo.

---

## Los estándares dejan de recomendarlo

Los organismos oficiales dejan de promover su uso.

---

# 4. ¿Qué significa `Deprecated`?

`Deprecated` significa:

> Desaprobado, desaconsejado o marcado para dejar de utilizarse.

No significa:

```text
❌ Está roto.
```

Significa:

```text
⚠️ Todavía funciona, pero ya no deberías utilizarlo.
```

---

## Ciclo de vida de una tecnología

```text
Nueva
 ↓

Popular
 ↓

Deprecated
 ↓

Obsoleta
 ↓

Eliminada
```

---

## Ejemplo

```javascript
texto.big();
```

Todavía puede funcionar.

Sin embargo, ya no se recomienda utilizarlo.

---

# 5. Código inútil

El código inútil realiza operaciones innecesarias.

---

## Ejemplo incorrecto

```javascript
let numero = Number(parseInt("25"));
```

---

## Ejemplo correcto

```javascript
let numero = parseInt("25");
```

o

```javascript
let numero = Number("25");
```

---

# 6. Código no recomendado

El código no recomendado no está prohibido.

Simplemente existen mejores alternativas.

---

## Ejemplo

Evitar:

```javascript
document.write("Hola");
```

Utilizar:

```javascript
document.getElementById("mensaje").textContent = "Hola";
```

---

# 7. Código con Bugs o Fallos

El código antiguo puede producir errores inesperados.

---

## Ejemplo

```javascript
0 == false
```

Resultado:

```javascript
true
```

Porque JavaScript convierte los tipos automáticamente.

---

Si el contrato exige el mismo tipo, utilizar (cambia el resultado de la comparación):

```javascript
0 === false
```

Resultado:

```javascript
false
```

---

# 8. Está por ser reemplazado

Algunas APIs siguen existiendo por compatibilidad. XHR en sí no está deprecated: Fetch ofrece una alternativa con promesas, pero XHR tiene usos como seguimiento de progreso de subida. Conserva la semántica al migrar.

---

## Ejemplo

Antes:

```javascript
XMLHttpRequest
```

Ahora:

```javascript
fetch()
```

---

### Código antiguo

```javascript
const xhr = new XMLHttpRequest();

xhr.open("GET", "usuarios.json");

xhr.onload = function () {

 if (xhr.status >= 200 && xhr.status < 300) console.log(xhr.responseText);
 else console.error("HTTP " + xhr.status);

};

xhr.onerror = () => console.error("Sin respuesta HTTP");
xhr.send();
```

---

### Código moderno

```javascript
fetch("usuarios.json")
 .then(respuesta => {
   if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
   return respuesta.text(); // Mismo contrato de texto del ejemplo XHR.
 })
 .then(datos => console.log(datos))
 .catch(error => console.error(error.message));
```

---

# 9. ¿Por qué existen mejores formas de hacerlo?

La evolución tecnológica busca:

```text
Menos código
     ↓

Más claridad
     ↓

Menos errores
     ↓

Mayor rendimiento
```

---

# 10. Efectos negativos del código obsoleto

El código obsoleto puede afectar:

* Métodos.
* Funciones.
* Propiedades.
* Clases.
* Objetos.
* Librerías.

---

# 11. Uso excesivo de recursos

Puede consumir demasiada memoria.

## Ejemplo

Incorrecto:

```javascript
for(let i=0;i<100000;i++){

 document.querySelector("#titulo");

}
```

Correcto:

```javascript
const titulo = document.querySelector("#titulo");

// Usa la referencia almacenada sólo si permanece válida; no repitas consultas vacías.
console.log(titulo);
```

---

# 12. Código innecesariamente largo

Incorrecto:

```javascript
let persona = new Object();

persona.nombre = "Fredy";

persona.edad = 25;
```

---

Correcto:

```javascript
const persona = {

 nombre:"Fredy",

 edad:25

};
```

---

# 13. Impacto en el SEO

SEO significa:

```text
Search Engine Optimization
```

Es la optimización para motores de búsqueda.

---

## Consecuencias

El código obsoleto puede:

* Hacer más lenta la página.
* Aumentar el tiempo de carga.
* Empeorar la experiencia del usuario.
* Reducir el posicionamiento.

---

# 14. ¿Cómo verificar si algo está obsoleto?

Hazte estas preguntas.

## ¿Existe una forma más moderna?

---

## ¿Está marcado como Deprecated?

---

## ¿La documentación oficial lo recomienda?

---

## ¿Consume demasiados recursos?

---

## ¿Complica el mantenimiento?

---

# 15. Verificar mediante estándares oficiales

Fuentes confiables:

* MDN Web Docs.
* ECMAScript.
* W3C.
* WHATWG.

Nunca utilices únicamente tutoriales antiguos.

---

# 16. Métodos transformadores de cadenas obsoletos o no recomendados

Todos pertenecen a:

```javascript
String.prototype
```

---

## ¿Por qué no se recomiendan?

Porque mezclan:

```text
JavaScript
     +
HTML
     +
Presentación visual
```

Esto rompe la separación de responsabilidades.

---

# big()

Genera:

```html
<big>
```

```javascript
texto.big();
```

Resultado:

```html
<big>Hola</big>
```

---

# blink()

Genera:

```html
<blink>
```

```javascript
texto.blink();
```

Resultado:

```html
<blink>Hola</blink>
```

---

# bold()

Genera:

```html
<b>
```

```javascript
texto.bold();
```

Resultado:

```html
<b>Hola</b>
```

---

# fixed()

Genera:

```html
<tt>
```

```javascript
texto.fixed();
```

Resultado:

```html
<tt>Hola</tt>
```

---

# fontcolor()

Genera:

```html
<font color="">
```

```javascript
texto.fontcolor("red");
```

Resultado:

```html
<font color="red">Hola</font>
```

---

# fontsize()

Genera:

```html
<font size="">
```

```javascript
texto.fontsize(7);
```

Resultado:

```html
<font size="7">Hola</font>
```

---

# italics()

Genera:

```html
<i>
```

```javascript
texto.italics();
```

Resultado:

```html
<i>Hola</i>
```

---

# anchor()

Genera:

```html
<a>
```

Sin `href`.

```javascript
texto.anchor("inicio");
```

Resultado:

```html
<a name="inicio">Hola</a>
```

---

# link()

Genera:

```html
<a href="">
```

```javascript
texto.link("https://google.com");
```

Resultado:

```html
<a href="https://google.com">Hola</a>
```

---

# small()

Genera:

```html
<small>
```

```javascript
texto.small();
```

Resultado:

```html
<small>Hola</small>
```

---

# strike()

Genera:

```html
<strike>
```

```javascript
texto.strike();
```

Resultado:

```html
<strike>Hola</strike>
```

---

# sub()

Genera:

```html
<sub>
```

```javascript
texto.sub();
```

Resultado:

```html
<sub>Hola</sub>
```

---

# sup()

Genera:

```html
<sup>
```

```javascript
texto.sup();
```

Resultado:

```html
<sup>Hola</sup>
```

---

# 17. Alternativas modernas

❌ Evitar:

```javascript
texto.bold();
```

---

✅ Utilizar:

HTML

```html
<strong>Hola</strong>
```

o

```html
<span class="negrita">Hola</span>
```

CSS

```css
.negrita{

 font-weight: bold;

}
```

---

# 18. Comparaciones

| Código antiguo   | Código moderno |
| ---------------- | -------------- |
| var              | let / const    |
| XMLHttpRequest   | fetch          |
| ==               | ===            |
| document.write() | textContent    |
| Callback Hell    | async/await    |
| texto.bold()     | HTML + CSS     |

---

# 19. Errores comunes

❌ Pensar:

> Si funciona, está bien.

❌ No actualizar dependencias.

❌ No revisar documentación oficial.

❌ Utilizar tutoriales de hace 10 años.

---

# 20. Casos prácticos

## Caso 1

Código antiguo:

```javascript
document.write("Bienvenido");
```

Código moderno:

```javascript
document.getElementById("saludo").textContent = "Bienvenido";
```

---

## Caso 2

Código antiguo:

```javascript
var usuario = "Fredy";
```

Código moderno:

```javascript
const usuario = "Fredy";
```

---

# 21. Debugging

Preguntas importantes:

```text
¿Existe una alternativa moderna?

¿Está marcado como Deprecated?

¿Lo recomienda MDN?

¿Consume demasiados recursos?

¿Complica el mantenimiento?
```

---

# 22. Optimización

Objetivos:

```text
Menos líneas
Más claridad
Menos memoria
Más velocidad
Menos errores
```

---

# 23. Buenas prácticas

Según el contrato y compatibilidad:

✅ Preferir const cuando no se reasigna.

✅ Utilizar let.

✅ Preferir Fetch cuando su interfaz cubre el caso; XHR permanece vigente.

✅ Utilizar async/await.

✅ Revisar y actualizar dependencias con pruebas, versiones y compatibilidad.

✅ Revisar documentación oficial.

✅ Separar HTML, CSS y JavaScript.

---

# 24. Ejercicios

## Ejercicio 1

Identifica lo obsoleto.

```javascript
document.write("Hola");

let texto = "Hola";

texto.big();
```

---

## Ejercicio 2

Convierte:

```javascript
var nombre = "Fredy";
```

a una versión moderna.

---

## Ejercicio 3

Reemplaza:

```javascript
XMLHttpRequest
```

por:

```javascript
fetch()
```

---

# 25. Resumen final

El código obsoleto no siempre deja de funcionar, pero deja de ser una buena práctica.

Un desarrollador profesional debe:

* Identificar código deprecated.
* Actualizar metodologías.
* Seguir los estándares oficiales.
* Priorizar el rendimiento.
* Reducir errores.
* Escribir código mantenible.

---

# Regla de oro

> Si una alternativa mejora un requisito demostrado, evalúa el cambio con pruebas. Sólo llama deprecated a la API cuando una fuente normativa o del proveedor la marca como tal.

Y recuerda:

> El código que funciona hoy no siempre será el código correcto para mañana.

---

# 📋 HOJA DE TRUCOS (CHEATSHEET): OBSOLETO → MODERNO

| Código Obsoleto / Legacy | Estándar Moderno Recomendado | Motivo |
| :--- | :--- | :--- |
| `var x = 1` | `const x = 1` / `let x = 1` | Alcance de bloque y zona temporal muerta; no son reemplazos sin comprobar alcance. |
| `document.write()` | `el.textContent` / `el.append()` | `document.write` altera el flujo del analizador; fuera de su contexto puede borrar el documento o ignorarse. |
| `XMLHttpRequest` (vigente) / `ActiveXObject` (legado) | `fetch()` + `async/await` | Basado en Promesas, sintaxis limpia y `AbortSignal`. |
| `substr(inicio, long)` | `slice(inicio, fin)` | `substr` está marcado como legado en ECMAScript. |
| `escape()` / `unescape()` | `encodeURIComponent()` / `decodeURIComponent()` | Soporte correcto de UTF-8 y caracteres especiales. |
| `e.keyCode` / `e.which` | `e.key` / `e.code` | key depende de la tecla interpretada y distribución; code representa posición física. |
| `axios.CancelToken` | `AbortController` (`signal`) | Estándar Web API unificado para Fetch y Axios. |
| `alert()` / `prompt()` | `<dialog>` con `.showModal()` | No detiene la ejecución como los diálogos síncronos; el modal vuelve inerte el exterior. |
| `JSON.parse(JSON.stringify(x))` | `structuredClone(x)` | Preserva Date, Map, Set y ciclos; no clona funciones ni nodos DOM, no preserva todos los prototipos. |

## Práctica de diagnóstico

**Prerrequisitos.** DOM y eventos.

Sustituye un manejador en línea por addEventListener y pulsa una vez.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Debe ejecutarse una vez. Si se duplica, revisa si quedó el manejador anterior.


## Prerrequisitos y objetivos verificables

M01–02 (variables y operadores), M18–19 (DOM y eventos), M33–38 (Promesas y HTTP). Clasificar al menos seis patrones; medir y predecir diferencias de salida; migrar sin perder estado ni claves; preservar errores HTTP/red/contrato. No se trata de eliminar todo código anterior.

## Laboratorio reproducible

Usa el comparador M40 sin red externa. Anota cada predicción antes de seleccionar var, concatenación, igualdad, URI, substr y texto seguro. Prueba luego el siguiente bloque en consola o en un archivo JavaScript independiente. No ejecutes document.write() sobre la academia.

```javascript
// M40: comprueba contratos antes de sustituir patrones.
function compararMigracion() {
    function antiguo() { if (true) { var x = 10; } return typeof x; }
    function nuevo() { if (true) { let x = 10; } return typeof x; }
    const nombre = "Ana";
    const texto = "JavaScript";
    return {
        alcance: [antiguo(), nuevo()],
        igualdad: ["5" == 5, "5" === 5],
        concatenacion: "Hola " + nombre === `Hola ${nombre}`,
        segmento: texto.slice(4, 10),
        uri: decodeURIComponent(encodeURIComponent("Diseño & JS 🚀"))
    };
}
console.log(compararMigracion());
```

Esperado: alcance number/undefined, igualdad true/false, concatenación true, segmento Script y URI original. El valor de slice coincide aquí con substr(4,6), pero no generalices a índices negativos o longitudes negativas. Para copiar estructuras usa structuredClone cuando el entorno lo ofrezca y el conjunto de tipos lo permita; JSON sigue siendo formato de intercambio, no está obsoleto. Comprueba DataCloneError ante funciones o nodos DOM. No confundas seguridad, soporte y velocidad.

## Ayudas progresivas

1. Concepto: identifica qué contrato cambia (scope, tipo, texto, transporte).
2. Herramienta: consulta MDN, DevTools y pruebas de caso normal y límite.
3. Procedimiento: vuelve observable el resultado anterior, refactoriza una operación, repite con la misma entrada; explica diferencias.
4. Solución razonada: compara los bloques siguientes y el resultado anterior.

## Soluciones razonadas y evaluación

**Ejercicio 1:** document.write y los métodos String que generan etiquetas están desaconsejados. Para salida literal utiliza un elemento existente, no inyectes HTML.

```javascript
function insertarTexto(salida, valor) {
    salida.textContent = valor; // Conserva literalmente el dato, aunque contenga etiquetas.
}
// Con <p id="salida"></p>: insertarTexto(document.querySelector("#salida"), "<b>Hola</b>");
// Resultado visible: <b>Hola</b>, no crea una etiqueta b.
```

**Ejercicio 2:** const sólo si el enlace no se reasigna. Si el código posterior depende del ámbito de función, mueve la declaración al bloque apropiado antes de sustituir var.

```javascript
const nombre = "Fredy"; // No se reasigna.
let intentos = 0;
intentos += 1; // Sí necesita reasignación.
console.log(nombre, intentos); // Fredy, 1.
```

**Ejercicio 3:** conserva el contrato de texto, el estado y la posibilidad de cancelar. Sirve el fichero usuarios.json (una lista o texto JSON) por HTTP local; usa el laboratorio 08 al terminar M40 para reproducir ambos clientes.

```javascript
async function migrarLectura(url, signal) {
    const respuesta = await fetch(url, {signal});
    if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
    return respuesta.text(); // El XHR original entregaba responseText.
}
```

Autoevaluación: ¿por qué no es correcto afirmar que var, == y XHR están retirados? ¿Qué diferencia observarías en la consola y el DOM si el reemplazo cambia el contrato? Comprueba 200 y 404, sin respuesta y texto literal. Entrega una tabla de ejemplos y regresiones; la migración propuesta conserva el propósito, no solamente produce menos líneas.

Referencias: [var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var), [document.write](https://developer.mozilla.org/en-US/docs/Web/API/Document/write), [encodeURIComponent](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent), [escape](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/escape), [structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone), [XHR](https://developer.mozilla.org/en-US/docs/Web/API/XMLHttpRequest).
