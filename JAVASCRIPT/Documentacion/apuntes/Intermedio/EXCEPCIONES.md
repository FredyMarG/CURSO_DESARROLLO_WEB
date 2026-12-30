# GUÍA — EXCEPCIONES Y TIPOS DE EXCEPCIONES EN JAVASCRIPT

**Nivel:** Intermedio · ampliación de M22.  
**Prerrequisitos:** variables, funciones, condiciones y pila de llamadas; clases y prototipos para los errores personalizados. Promesas y HTTP se tratan como ampliación posterior (M33–M37), no son requisitos para M22.  
**Objetivos:** distinguir error de valor lanzado, predecir propagación, reconocer errores de sintaxis y ejecución, gestionar casos esperados y conservar la causa de un error sin ocultar fallos desconocidos.

**Entorno:** consola local de JavaScript, ejecuta cada bloque completo por separado. Los bloques marcados como antiejemplo producen errores deliberados; las plantillas y fragmentos conceptuales se marcan como texto. No pruebes credenciales, datos personales ni servicios reales.

---


# 🌐 ¿QUÉ ES UNA EXCEPCIÓN?

Una excepción se produce al lanzar un valor, explícitamente con throw o implícitamente cuando una operación detecta una condición excepcional.

---

# 🧠 DEFINICIÓN SIMPLE

Una excepción interrumpe el camino normal de ejecución y transfiere el control a un manejador si existe.

---

# 🧠 DEFINICIÓN PROFESIONAL

Una excepción es un mecanismo de interrupción controlada del flujo normal de ejecución que permite detectar, propagar y gestionar situaciones inesperadas producidas durante la ejecución de una aplicación.

---

# 🚀 ¿POR QUÉ EXISTEN LAS EXCEPCIONES?

Las excepciones permiten interrumpir una operación y transferir el control a un manejador. Algunas situaciones se expresan mejor como resultados de validación; no todo error requiere lanzar una excepción.

---

# 🧪 EJEMPLO

**Antiejemplo ejecutable:** ReferenceError deliberado; predice qué línea no se alcanza.

```javascript id="g5dnwl"
console.log("Inicio");

console.log(variableInexistente);

console.log("Fin");
```

Resultado:

```text id="i3j4mu"
Inicio
ReferenceError
```

La ejecución se interrumpe.

---

# ⚠️ PROBLEMA

En aplicaciones reales:

* Bancos.
* Redes sociales.
* Videojuegos.
* APIs.

Conviene contener fallos recuperables sin continuar operaciones cuyo estado sea desconocido o inválido.

---

# ERROR VS EXCEPCIÓN

---

# 🧠 ERROR

Representa una condición incorrecta.

---

# 🧠 EXCEPCIÓN

Es el mecanismo de transferencia de control mediante un valor lanzado; `throw` acepta cualquier valor, aunque se recomienda una instancia de `Error` para conservar contexto.

---

# EJEMPLO COTIDIANO

```text id="u5ym85"
Error:
"No hay electricidad"

Excepción:
"La alarma se activa para avisar"
```

---

# ⚙️ ¿CÓMO FUNCIONA INTERNAMENTE?

JavaScript utiliza:

```text id="zfd7y6"
Call Stack
```

para ejecutar funciones.

---

# FLUJO NORMAL

```text id="ajk7f6"
main()
  ↓
funcionA()
  ↓
funcionB()
  ↓
fin
```

---

# FLUJO CON EXCEPCIÓN

```text id="p34c9n"
main()
  ↓
funcionA()
  ↓
funcionB()
  ↓
ERROR
  ↓
Buscar Catch
  ↓
Manejar Error
```

---

# 🔥 PROPAGACIÓN DE EXCEPCIONES

Cuando ocurre un error:

1. Se genera la excepción.
2. JavaScript busca un catch.
3. Si no existe:

   * Sube por el Call Stack.
4. Continúa buscando.
5. Si no encuentra ninguno:

   * Termina la ejecución afectada; el entorno anfitrión (navegador, proceso o prueba) determina cómo informa el error y qué otras tareas pueden continuar. Una promesa rechazada tiene su propio mecanismo de propagación, estudiado después en M33.

---

# DIAGRAMA

```text id="1mjlwm"
funcion3()
     ↑
funcion2()
     ↑
funcion1()
     ↑
  main()
```

La excepción se propaga por las llamadas activas hasta encontrar un manejador; los bloques finally correspondientes se ejecutan al salir de ellos.

---

# 🧩 JERARQUÍA DE EXCEPCIONES ECMASCRIPT

JavaScript incluye múltiples tipos de errores.

---

# ESTRUCTURA GENERAL

```text id="nnjv77"
Error
 ├─ EvalError
 ├─ RangeError
 ├─ ReferenceError
 ├─ SyntaxError
 ├─ TypeError
 ├─ URIError
 └─ AggregateError
```

---

# ERROR

Clase base de los objetos de error integrados mostrados arriba. Un valor lanzado no tiene por qué heredar de Error; por ejemplo, `throw "texto"` es válido pero pierde información útil y no se recomienda.

---

# EJEMPLO

**Antiejemplo ejecutable:** Error deliberado y no capturado.

```javascript id="8f2mkv"
throw new Error(
    "Algo salió mal"
);
```

---

# PROPIEDADES

```text
error.name // Tipo o nombre declarado.
error.message // Mensaje de diagnóstico.
error.stack // Extensión proporcionada por muchos motores; formato no portable.
```

---

# EVALERROR

Error relacionado históricamente con:

```text
eval()
```

---

# IMPORTANTE

El estándar conserva EvalError por compatibilidad; los motores modernos no lo lanzan como resultado normal de `eval()`. No evalúes código desconocido ni entradas del usuario.

---

# RANGEERROR

Ocurre cuando un valor está fuera del rango permitido.

---

# EJEMPLO

**Antiejemplo ejecutable:** RangeError deliberado: longitud negativa.

```javascript id="pw6nnl"
let numeros = [];

numeros.length = -1;
```

Resultado:

```text id="zh0qq2"
RangeError
```

---

# CASO REAL

Intentar crear:

**Antiejemplo ejecutable:** RangeError deliberado: tamaño negativo.

```javascript id="zw6sk0"
new Array(-5);
```

---

# REFERENCEERROR

Uno de los errores más comunes.

---

# DEFINICIÓN

Puede producirse al resolver un identificador no declarado o acceder a una vinculación léxica antes de su inicialización (zona temporal muerta).

---

# EJEMPLO

**Antiejemplo ejecutable:** ReferenceError deliberado: nombre sin declarar.

```javascript id="31gptw"
console.log(usuario);
```

Resultado:

```text id="4u2l0y"
ReferenceError
```

---

# CASO REAL

Error de escritura:

**Antiejemplo ejecutable:** ReferenceError deliberado: nombre mal escrito.

```javascript id="3dxs5n"
let nombre = "Fredy";

console.log(nomre);
```

---

# SYNTAXERROR

Error de sintaxis.

---

# EJEMPLO

**Antiejemplo ejecutable:** SyntaxError deliberado: interpreta el bloque como un script separado.

```javascript id="v9bwec"
if(true{
}
```

Resultado:

```text id="u8j5wz"
SyntaxError
```

---

# IMPORTANTE

Un error de sintaxis al analizar el propio script impide su ejecución. En cambio, `JSON.parse("{mal}")` puede lanzar un SyntaxError durante la ejecución de un script válido, y ese error sí puede capturarse con try/catch.

```javascript
try {
    JSON.parse("{mal}"); // Entrada JSON inválida dentro de código JavaScript válido.
} catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    console.log(error.name); // SyntaxError.
}
```

---

# TYPEERROR

Probablemente el error más frecuente.

---

# DEFINICIÓN

Ocurre cuando una operación no admite el valor recibido, por ejemplo acceder a una propiedad de null o llamar un valor que no es una función.

---

# EJEMPLO

**Antiejemplo ejecutable:** TypeError deliberado: acceso a null.

```javascript id="2mjlwm"
let usuario = null;

usuario.nombre;
```

Resultado:

```text id="yzvh4w"
TypeError
```

---

# CASOS REALES

**Antiejemplo ejecutable:** TypeError deliberado: propiedad de undefined.

```javascript id="8wkl8s"
undefined.metodo()
```

**Antiejemplo ejecutable:** TypeError deliberado: propiedad de null.

```javascript id="lrzwvj"
null.propiedad
```

**Antiejemplo ejecutable:** TypeError deliberado: llamada de un número.

```javascript id="c40iqc"
5()
```

---

# URIERROR

Relacionado con funciones URI.

---

# EJEMPLO

**Antiejemplo ejecutable:** URIError deliberado: escape porcentual incompleto.

```javascript id="mblgdr"
decodeURIComponent("%");
```

Resultado:

```text id="2jkdr4"
URIError
```

---

# AGGREGATEERROR

Representa varios errores agrupados, por ejemplo si ninguno de los candidatos de Promise.any se cumple.

---

# USADO EN

```text
Promise.any(iterable)
```

---

# EJEMPLO

```javascript id="xti53s"
// Ampliación posterior a M33: captura el rechazo si todas las promesas fallan.
Promise.any([
    Promise.reject(new Error("A")),
    Promise.reject(new Error("B"))
]).catch(error => {
    console.log(error.name, error.errors.length); // AggregateError 2.
});
```

---

# INTERNALERROR

Más común en motores específicos.

---

# EJEMPLO

Referencia histórica y dependiente del motor: agotar la pila por recursión sin caso base puede producir RangeError (Chrome/Node) o InternalError (Firefox). Reconoce el antiejemplo sin ejecutarlo:

```text
function prueba(){
    prueba();
}
prueba();
```

La corrección es establecer un caso base y progresar hacia él. No depende de un texto de error único.

---

# THROW

---

# ¿QUÉ ES?

Permite lanzar excepciones manualmente.

---

# EJEMPLO

**Antiejemplo ejecutable:** Error deliberado: lanzamiento manual.

```javascript id="m3j53p"
throw new Error(
    "Acceso denegado"
);
```

---

# CASO REAL

**Antiejemplo ejecutable:** Error deliberado en la validación ficticia.

```javascript id="jlwm5i"
let edad = 15;

if(edad < 18){

    throw new Error(
        "Debe ser mayor de edad"
    );

}
```

---

# TRY

Bloque donde intentamos ejecutar código.

---

# SINTAXIS

```text
try{

}
```

---

# CATCH

Captura valores lanzados durante la ejecución del try correspondiente; no captura rechazos de promesas futuras que no se esperan dentro de ese try.

---

# SINTAXIS

```text
catch(error){

}
```

---

# EJEMPLO

```javascript id="nqfjtb"
try{

    console.log(usuario);

}
catch(error){

    console.log(
        "Error controlado"
    );

}
```

---

# FINALLY

Se ejecuta al salir del bloque try/catch por el flujo normal, por return o por throw. No garantiza limpieza si el proceso se interrumpe externamente o nunca se sale del bloque. Un return o throw dentro de finally puede ocultar un resultado previo y debe evitarse.

---

# EJEMPLO

```text
try{

    conectar();

}
catch(error){

    console.log(error);

}
finally{

    cerrarConexion();

}
```

---

# STACK TRACE

---

# DEFINICIÓN SIMPLE

Muestra el camino que siguió el error.

---

# DEFINICIÓN PROFESIONAL

Es una representación de las llamadas activas en el punto asociado al error; según el motor puede incluir información asíncrona.

---

# EJEMPLO

```text id="bkh2gk"
main()
 ↓
login()
 ↓
api()
 ↓
ERROR
```

---

# ERROR.STACK

Permite acceder al stack trace cuando el motor lo implementa; no hay que depender de su formato ni publicar detalles sensibles.

---

# EJEMPLO

```text
console.log(error.stack);
```

---

# CASOS REALES

---

# LOGIN

```text
if(!password){

    throw new Error(
        "Contraseña requerida"
    );

}
```

---

# API

```text
if(!response.ok){

    throw new Error(
        "Error en API"
    );

}
```

---

# BANCO

```text
if(saldo < retiro){

    throw new Error(
        "Fondos insuficientes"
    );

}
```

---

# ❌ ERRORES COMUNES

---

# CAPTURAR Y NO HACER NADA

```text
catch(error){

}
```

Oculta problemas.

---

# USAR MENSAJES VAGOS

**Antiejemplo ejecutable:** Error deliberado con mensaje poco útil.

```javascript id="f9xtxn"
throw new Error("Error");
```

---

# MEJOR

**Antiejemplo ejecutable:** Error deliberado con mensaje más específico.

```javascript id="jlwm8p"
throw new Error(
    "Saldo insuficiente"
);
```

---

# NO USAR FINALLY

Puede dejar recursos abiertos.

---

# 🐛 DEBUGGING PROFESIONAL

---

# PASO 1

Leer mensaje.

---

# PASO 2

Leer stack trace.

---

# PASO 3

Encontrar línea exacta.

---

# PASO 4

Identificar tipo de error.

---

# PASO 5

Corregir origen.

---

# ✅ BUENAS PRÁCTICAS

---

## Lanzar errores descriptivos

---

## Utilizar try solo donde sea necesario

---

## Registra errores importantes de forma segura, sin credenciales, datos sensibles ni stacks públicos

---

## Utilizar finally para la limpieza de recursos adquiridos

---

## No ignorar excepciones

---

# 🏁 RESUMEN PARCIAL

Las excepciones permiten manejar situaciones inesperadas cuando existe una recuperación válida; si no la hay, no deben ocultarse para aparentar que la aplicación funciona.

JavaScript proporciona múltiples tipos de errores integrados:

✅ Error

✅ EvalError

✅ RangeError

✅ ReferenceError

✅ SyntaxError

✅ TypeError

✅ URIError

✅ AggregateError

Comprenderlos es fundamental para escribir aplicaciones robustas y profesionales.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ Error

✅ TypeError

✅ ReferenceError

✅ Try

✅ Catch

---

## Nivel Intermedio

✅ Throw

✅ Finally

✅ Stack Trace

✅ RangeError

---

## Nivel Profesional

✅ Propagación de excepciones

✅ AggregateError

✅ Debugging avanzado

✅ Manejo estructurado de errores

✅ Arquitectura resiliente

---

# 🚀 Errores Personalizados y `cause` (ES2022)

En aplicaciones profesionales se crean clases de error propias heredando de `Error` y conservando la causa con `{ cause }`. En este ejemplo sabemos que la causa es un Error que creamos; en código genérico puede ser cualquier valor o no existir, así que no se debe acceder a `cause.message` sin verificarlo:

```javascript
class HttpError extends Error {
    constructor(status, message, options) {
        super(message, options);
        this.name = "HttpError";
        this.status = status;
    }
}

try {
    // Causa sintética de una operación anterior; no se realiza una petición HTTP.
    const originalErr = new Error("Registro de prueba ausente");
    throw new HttpError(404, "Usuario no encontrado", { cause: originalErr });
} catch (err) {
    if (err instanceof HttpError) {
        console.log(err.status, err.message, err.cause.message);
    } else {
        throw err; // No oculta errores que este manejador no entiende.
    }
}
// 404 Usuario no encontrado Registro de prueba ausente
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Tipo de Error | Cuándo ocurre | Ejemplo |
| :--- | :--- | :--- |
| `Error` | Error genérico o lanzado manualmente con `throw`. | `throw new Error("Algo falló")` |
| `TypeError` | Operación sobre un tipo incompatible (`null.prop`). | `undefined.map(...)` |
| `ReferenceError` | Identificador no resoluble o acceso antes de inicialización (TDZ). | `console.log(noExiste)` |
| `SyntaxError` | Código JS o JSON mal formado. | `JSON.parse("{mal}")` |
| `RangeError` | Valor numérico fuera de rango válido; algunos motores también lo usan al agotar la pila. | `new Array(-1)` |
| `URIError` | Uso inválido de `decodeURIComponent` / `encodeURI`. | `decodeURIComponent("%")` |
| `AggregateError` | Múltiples errores agrupados (ej. `Promise.any`). | `err.errors` |
| `new Error(msg, { cause })` | Preserva la causa raíz al relanzar errores (ES2022). | `throw new Error("Fallo", { cause: e })` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — EXCEPCIONES Y TIPOS DE EXCEPCIONES EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.


## Laboratorio paso a paso · retiro ficticio y propagación

1. Predice qué ocurre si el retiro vale 30, 0, 101 o un string. Usa importes enteros ficticios; no se integra una cuenta real.
2. Construye una función que valide importe y saldo, lance un subtipo de RangeError para casos de dominio inválidos y devuelva el saldo restante para el caso válido.
3. Invoca desde otra función que capture solo el error de dominio esperado (en este ejemplo se define un subtipo específico de RangeError). Añade finally para registrar el fin del intento sin alterar el retorno. Comprueba y explica la diferencia entre una entrada de usuario inválida y un fallo de programación inesperado.

### Ayudas progresivas

1. Conceptual: una excepción interrumpe la función que la lanza; quien pueda decidir cómo recuperarse debe manejarla.
2. Herramienta: `throw`, `try/catch/finally` e `instanceof` con un tipo de error de dominio.
3. Procedimiento: valida antes de restar; captura el tipo esperado y relanza el resto. Registra la limpieza fuera del valor devuelto.
4. Solucionario razonado: compara los cuatro casos y su orden de salida con la referencia.

### Solución razonada

```javascript
class RetiroInvalido extends RangeError {
    constructor() {
        super("Importe o saldo inválido"); // Inicializa mensaje y pila mediante Error.
        this.name = "RetiroInvalido"; // Identifica el fallo de dominio esperado.
    }
}
function retirar(saldo, importe) {
    // Contrato de datos de dominio: solo enteros seguros, importe positivo y saldo suficiente.
    if (!Number.isSafeInteger(saldo) || saldo < 0 || !Number.isSafeInteger(importe) || importe <= 0 || importe > saldo) {
        throw new RetiroInvalido();
    }
    return saldo - importe; // No muta estado externo.
}
function intentarRetiro(saldo, importe) {
    try {
        console.log("saldo", retirar(saldo, importe)); // Solo ocurre si retirar devuelve un valor.
    } catch (error) {
        if (!(error instanceof RetiroInvalido)) throw error; // No disfraza otros RangeError ni fallos inesperados.
        console.log(error.name, error.message); // Informa el problema del dominio, sin credenciales.
    } finally {
        console.log("fin del intento"); // No retorna ni sustituye una excepción.
    }
}
for (const importe of [30, 0, 101, "30"]) intentarRetiro(100, importe);
```

Primera pareja: `saldo 70`, `fin del intento`. Las otras tres: `RetiroInvalido Importe o saldo inválido`, `fin del intento`. Una alternativa es devolver un resultado etiquetado para errores esperados; justifica cuándo conviene.

### Reto y evaluación

Prueba el límite 100 (resultado 0), diagnostica un código que acepta "30" por coerción y explica por qué un catch que acepta cualquier error ocultaría un fallo inesperado. Añade una llamada que falle antes de entrar a intentarRetiro y explica por qué no se ejecuta su finally. Registra código, predicción y salida; no copies el resultado como evidencia de dominio. Tras M33 puedes comparar la propagación con un rechazo de Promise.

### Referencias específicas

- [MDN · Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)
- [MDN · throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw)
- [MDN · try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN · AggregateError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError)
- [MDN · Error: cause](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause)
- [MDN · Exceso de recursión](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)
