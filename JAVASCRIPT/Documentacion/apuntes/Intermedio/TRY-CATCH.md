# GUÍA — TRY...CATCH EN JAVASCRIPT

**Nivel:** Intermedio (M22).

**Prerrequisitos:** M06 condicionales, M12 funciones. Async/await, APIs y bases de datos se tratan como adelantos, no requisitos.

**Objetivos:** explicar propagación de excepciones, distinguir error esperado y fallo inesperado, relanzar conservando causa, comprobar limpieza con finally y presentar salida útil al usuario.

---


# 🌐 ¿QUÉ ES TRY...CATCH?

Es una estructura utilizada para detectar y manejar excepciones durante la ejecución de un programa.

---

# 🧠 DEFINICIÓN SIMPLE

Permite decidir cómo recuperar o propagar una excepción que ocurre durante el flujo protegido. No evita todos los fallos.

---

# 🧠 DEFINICIÓN PROFESIONAL

Try...Catch es un mecanismo de manejo de excepciones que permite interceptar errores producidos durante la ejecución de una aplicación y definir una respuesta controlada para ellos.

---

# 🚀 ¿POR QUÉ EXISTE?

Sin un manejador aplicable, una excepción interrumpe el flujo actual y se propaga por la pila. En navegador, una excepción no capturada en un listener no detiene necesariamente toda la página; el proceso Node puede terminar si no se maneja.

---

# EJEMPLO

```javascript
console.log("Inicio");

console.log(variableInexistente);

console.log("Fin");
```

Resultado:

```text
Inicio
ReferenceError
```

Nunca se ejecuta:

```javascript
console.log("Fin");
```

---

# PROBLEMA QUE RESUELVE

Permite:

✅ Detectar errores.

✅ Mostrar mensajes amigables.

✅ Evitar caídas de la aplicación.

✅ Registrar errores.

✅ Continuar la ejecución cuando sea posible.

---

# ⚙️ FUNCIONAMIENTO INTERNO

Cuando JavaScript encuentra un error:

```text
Error
 ↓
Buscar Catch
 ↓
¿Existe?
 ↓
Sí → Ejecutar Catch
 ↓
No → Propagar al invocador/entorno
```

---

# 🔄 FLUJO DE MANEJO DE EXCEPCIONES

```text
Try
 ↓
Ejecutar código
 ↓
¿Error?
 ↓
No → Continuar
 ↓
Sí
 ↓
Catch
 ↓
Finally
```

---

# 🔬 SINTAXIS GENERAL

```javascript
try{

    // Código

}
catch(error){

    // Manejo de error

}
finally{

    // Limpieza

}
```

---

# 🧩 BLOQUE TRY

Contiene el código que puede generar excepciones.

---

# EJEMPLO

```javascript
try{

    console.log("Inicio");

}
catch(error){

}
```

---

# IMPORTANTE

El bloque instala una región de manejo de excepciones durante su ejecución; las funciones síncronas invocadas dentro pueden propagar errores hacia él.

---

# DIAGRAMA

```text
Try
 ├─ Línea 1
 ├─ Línea 2
 ├─ Línea 3
 └─ Línea 4
```

---

# 🧩 BLOQUE CATCH

Captura excepciones producidas dentro del Try.

---

# EJEMPLO

```javascript
try{

    console.log(variable);

}
catch(error){

    console.log("Error capturado");

}
```

Resultado:

```text
Error capturado
```

---

# 🚀 VENTAJA

La aplicación no se detiene abruptamente.

---

# 🧠 OBJETO ERROR

Catch recibe el valor lanzado, que puede ser de cualquier tipo. Prefiere lanzar objetos Error para obtener name, message y, según el entorno, stack.

---

# EJEMPLO

```javascript
catch(error){

}
```

---

# ¿QUÉ CONTIENE?

Información completa sobre el error.

---

# DIAGRAMA

```text
error
 ├─ name
 ├─ message
 └─ stack
```

---

# ERROR.NAME

Indica el tipo de excepción.

---

# EJEMPLO

```javascript
try{

    console.log(variable);

}
catch(error){

    console.log(error.name);

}
```

Resultado:

```text
ReferenceError
```

---

# ERROR.MESSAGE

Describe el problema.

---

# EJEMPLO

```javascript
try{

    console.log(variable);

}
catch(error){

    console.log(error.message);

}
```

Resultado aproximado:

```text
variable is not defined
```

---

# ERROR.STACK

Muestra la ruta que siguió el error.

---

# EJEMPLO

```javascript
console.log(error.stack);
```

---

# ¿PARA QUÉ SIRVE?

Ayuda a identificar la pila de llamadas asociada al error; el formato y disponibilidad de stack dependen del entorno y no siempre indican la causa raíz.

---

# CATCH INCONDICIONAL

---

# DEFINICIÓN

Captura cualquier valor lanzado en el flujo protegido sin discriminar su tipo de forma automática.

---

# EJEMPLO

```javascript
try{

    ejecutar();

}
catch(error){

    console.log("Error detectado");

}
```

---

# VENTAJA

Sencillo de implementar.

---

# DESVENTAJA

No diferencia tipos de errores.

---

# CATCH CONDICIONAL

JavaScript no posee Catch Condicional nativo como otros lenguajes.

Sin embargo puede simularse usando:

```javascript
if
```

dentro del Catch.

---

# EJEMPLO

```javascript
try{

    console.log(variable);

}
catch(error){

    if(error instanceof ReferenceError){

        console.log(
            "Variable inexistente"
        );

    }

}
```

---

# EJEMPLO PROFESIONAL

```javascript
try{

    ejecutar();

}
catch(error){

    if(error instanceof TypeError){

        console.log(
            "Error de tipo"
        );

    }
    else if(error instanceof RangeError){

        console.log(
            "Valor fuera de rango"
        );

    }
    else{

        // No se conoce una recuperación segura: conserva la excepción.
        throw error;

    }

}
```

---

# 🧩 SENTENCIA THROW

---

# ¿QUÉ ES?

Permite lanzar excepciones manualmente.

---

# SINTAXIS

```javascript
throw valor;
```

---

# EJEMPLO SIMPLE

```javascript
throw "Error";
```

---

# PROBLEMA

No es recomendable.

---

# MEJOR OPCIÓN

```javascript
throw new Error(
    "Error controlado"
);
```

---

# CASO REAL

```javascript
let edad = 16;

if(edad < 18){

    throw new Error(
        "Acceso denegado"
    );

}
```

---

# FLUJO INTERNO DE THROW

```text
Throw
 ↓
Generar excepción
 ↓
Buscar Catch
 ↓
Ejecutar Catch
```

---

# TRY + THROW + CATCH

```javascript
try{

    throw new Error(
        "Algo salió mal"
    );

}
catch(error){

    console.log(
        error.message
    );

}
```

Resultado:

```text
Algo salió mal
```

---

# 🧩 FINALLY

---

# ¿QUÉ ES?

Bloque ejecutado al salir de try/catch, incluso con return o throw. No es garantía frente a terminación forzada del proceso, caída de la pestaña o bucle que nunca termina. Evita return o throw en finally porque puede sustituir el retorno o error anterior.

---

# IMPORTANTE

Se ejecuta exista o no exista error.

---

# EJEMPLO

```javascript
try{

    console.log("Try");

}
catch(error){

    console.log("Catch");

}
finally{

    console.log("Finally");

}
```

Resultado:

```text
Try
Finally
```

---

# EJEMPLO CON ERROR

```javascript
try{

    console.log(variable);

}
catch(error){

    console.log("Catch");

}
finally{

    console.log("Finally");

}
```

Resultado:

```text
Catch
Finally
```

---

# ¿CUÁNDO UTILIZAR FINALLY?

---

## Cerrar archivos

```javascript
finally{

    archivo.close();

}
```

---

## Cerrar conexiones

```javascript
finally{

    conexion.close();

}
```

---

## Ocultar loaders

```javascript
finally{

    ocultarSpinner();

}
```

---

# TRY CATCH FINALLY COMPLETO

```javascript
try{

    conectar();

    obtenerDatos();

}
catch(error){

    console.log(
        error.message
    );

}
finally{

    desconectar();

}
```

---

# PROPAGACIÓN DE ERRORES

---

# DEFINICIÓN

Los errores pueden viajar entre funciones.

---

# EJEMPLO

```javascript
function c(){

    throw new Error(
        "Error"
    );

}

function b(){

    c();

}

function a(){

    b();

}

a();
```

---

# DIAGRAMA

```text
a()
 ↓
b()
 ↓
c()
 ↓
ERROR
 ↑
b()
 ↑
a()
```

---

# RE-THROWING

---

# ¿QUÉ ES?

Volver a lanzar una excepción.

---

# EJEMPLO

```javascript
try{

    ejecutar();

}
catch(error){

    console.log(
        "Registrando..."
    );

    throw error;

}
```

---

# ¿PARA QUÉ SIRVE?

Permite registrar el error y seguir propagándolo.

---

# 🚀 CASOS PRÁCTICOS REALES

---

# LOGIN

Pseudocódigo de una operación local; en una aplicación real no confundir fallo de autenticación, caída del servicio y error de programación, ni exponer detalles sensibles.

```javascript
try{

    login();

}
catch(error){

    mostrarMensaje(
        "Usuario incorrecto"
    );

}
```

---

# API

Adelanto conceptual M34–M37: si obtenerDatos devuelve una promesa, un catch alrededor de esa llamada sin await no captura su rechazo futuro. El fragmento de abajo solo representa una operación síncrona.

```javascript
try{

    obtenerDatos();

}
catch(error){

    mostrarError();

}
```

---

# BANCO

```javascript
try{

    retirarDinero();

}
catch(error){

    console.log(
        "Operación cancelada"
    );

}
```

---

# FORMULARIOS

```javascript
try{

    validarFormulario();

}
catch(error){

    mostrarErrores();

}
```

---

# ❌ ERRORES COMUNES

---

# CATCH VACÍO

```javascript
catch(error){

}
```

Mala práctica.

---

# THROW CON STRINGS

```javascript
throw "Error";
```

Evitar.

---

# OLVIDAR FINALLY

Puede dejar recursos abiertos.

---

# OCULTAR ERRORES IMPORTANTES

```javascript
catch(error){

    console.log("Error");

}
```

Sin registrar detalles.

---

# NO USAR ERROR.MESSAGE

```javascript
catch(error){

    console.log(error);

}
```

A veces genera información difícil de leer.

---

# 🐛 DEBUGGING PROFESIONAL

---

# PASO 1

Leer:

```javascript
error.name
```

---

# PASO 2

Leer:

```javascript
error.message
```

---

# PASO 3

Analizar:

```javascript
error.stack
```

---

# PASO 4

Encontrar línea exacta.

---

# PASO 5

Corregir causa raíz.

---

# ✅ BUENAS PRÁCTICAS

---

## Utilizar mensajes descriptivos

```javascript
throw new Error(
    "Saldo insuficiente"
);
```

---

## Capturar únicamente donde sea necesario

---

## Utilizar Finally para limpieza

---

## No ignorar excepciones

---

## Registrar errores importantes

---

## Manejar tipos específicos cuando sea posible

```javascript
if (error instanceof TypeError) {
    console.log(error.message);
} else {
    throw error;
}
```

---

# 🧪 EJERCICIOS

---

# EJERCICIO 1

Crear un programa que lance un error si la edad es menor de 18.

---

# EJERCICIO 2

Capturar un ReferenceError.

---

# EJERCICIO 3

Mostrar:

```javascript
error.name
error.message
```

---

# EJERCICIO 4

Crear un sistema bancario usando:

```javascript
throw
try
catch
```

---

# EJERCICIO 5

Simular una API que falle y utilizar Finally para ocultar un loader.

---

# 🏁 RESUMEN FINAL

Try...Catch es el mecanismo principal de manejo de excepciones en JavaScript.

Sus componentes fundamentales son:

✅ Try

✅ Catch

✅ Throw

✅ Finally

✅ Error

Dominar estas herramientas permite crear aplicaciones más robustas, seguras y fáciles de mantener.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ Try

✅ Catch

✅ Error.message

✅ Error.name

---

## Nivel Intermedio

✅ Throw

✅ Finally

✅ Catch Condicional

✅ Stack Trace

---

## Nivel Profesional

✅ Propagación de errores

✅ Re-Throwing

✅ Arquitectura de manejo de excepciones

✅ Logging profesional

✅ Manejo centralizado de errores

---

# 🚀 Mejoras Modernas en `try / catch`

### 1. Optional Catch Binding (ES2019)
Si no necesitas inspeccionar el objeto `error` (por ejemplo, al intentar un `JSON.parse` con valor de respaldo), puedes omitir los paréntesis:
```javascript
const raw = "{invalido}";
let datos;
try {
    datos = JSON.parse(raw);
} catch {
    datos = {}; // Sin '(error)' innecesario
}
```

### 2. Encadenar errores con `{ cause }` (ES2022)
Al capturar un error técnico y relanzar uno de dominio, conserva el error original en `cause`:
```javascript
try {
    JSON.parse("{invalido}"); // Operación síncrona reproducible sin DB.
} catch (err) {
    throw new Error("No se pudo leer la configuración local", { cause: err });
}
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Bloque / Propiedad | Función | Ejemplo |
| :--- | :--- | :--- |
| `try { ... }` | Envuelve código susceptible de lanzar excepciones. | `try { riesgos(); }` |
| `catch (err) { ... }` | Captura el error lanzado en `try` (solo síncrono o `await`). | `catch (err) { console.error(err.message); }` |
| `catch { ... }` | Captura sin declarar variable de error (ES2019). | `catch { return fallback; }` |
| `finally { ... }` | Se ejecuta al salir normalmente o por return/throw; no garantiza ejecución si finaliza el entorno de forma abrupta. | `finally { loader.hide(); }` |
| `throw new Error(msg)` | Lanza una excepción personalizada. | `throw new Error("ID inválido");` |
| `err.name` / `err.message` / `err.stack` | Tipo, descripción y traza de llamadas del error. | `console.error(err.name, err.stack);` |
| `err.cause` | Error original encadenado (ES2022). | `new Error("Fallo API", { cause: err })` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — TRY...CATCH EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Funciones.

Lanza un Error dentro de try y registra catch y finally.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Se ejecutan ambos en ese orden. Relanza si no puedes recuperar la operación.


## Límites del mecanismo

Un SyntaxError al analizar el mismo script impide ejecutarlo, incluido su try. Una llamada como JSON.parse("{mal}") sí puede lanzar SyntaxError durante la ejecución. Un try que registra un listener o temporizador no captura las excepciones que se produzcan más tarde dentro del callback; protege ese flujo en su propio manejador. Promesas y await se estudiarán en M33–M34. No requieren ejercicio de red aquí.

Ejemplo: try recibe el control, la función llamada lanza Error, la pila se desenrolla hasta catch, y finally se ejecuta al salir. Es como el responsable de un taller que puede corregir un problema conocido o escalarlo, pero no declarar que reparó una máquina desconocida.

## Laboratorio paso a paso

1. Crea errores.js en una carpeta práctica y ejecuta con node errores.js o copia bloques independientes a la consola del navegador.
2. Antes de ejecutar, predice el orden de try/catch/finally en los cinco casos de la solución.
3. Cambia un caso válido por inválido; verifica name y message, no el texto exacto del motor para ReferenceError.
4. Abre la presentación M22: introduce JSON válido, incorrecto y texto con marcado HTML como contenido JSON; comprueba que se muestra como texto. Prueba edad vacía, 0, 17, 18, 18.5 y causa encadenada.
5. Reto semiguiado: un dato inválido no debe mutar saldo ni mostrar éxito. Reto autónomo: crea una función pura que valide un dato, distinga RangeError de falla inesperada, conserve la causa y siempre quite el estado de carga.

### Pistas progresivas

1. Concepto: una excepción cambia el flujo, no equivale a un retorno normal.
2. Herramientas: throw new TypeError/RangeError/Error, instanceof, finally, cause.
3. Procedimiento: valida antes de modificar estado; intercepta únicamente el fallo recuperable; libera o restablece estado en finally.
4. Solucionario separado para los cinco ejercicios previos:

### Solución razonada

```javascript
// 1. Regla ficticia de edad: ausencia no es cero, y 18 sí se acepta.
function validarEdad(raw) {
    if (typeof raw !== "string" || !raw.trim()) throw new TypeError("Edad ausente");
    const edad = Number(raw);
    if (!Number.isSafeInteger(edad) || edad < 0) throw new TypeError("Edad inválida");
    if (edad < 18) throw new RangeError("Se requieren 18 años o más");
    return edad;
}
for (const entrada of ["18", "17", "", "18.5"]) {
    try { console.log(validarEdad(entrada)); }
    catch (err) { console.log(err.name); }
}
// Salidas: 18, RangeError, TypeError, TypeError.

// 2 y 3. ReferenceError en una operación ejecutada; lee name y message.
try { console.log(variableQueNoExiste); }
catch (err) { console.log(err.name, typeof err.message); } // ReferenceError string

// 4. Saldo ficticio: se calcula primero, se modifica solo si la validación pasa.
let saldo = 100;
function retirar(monto) {
    if (!Number.isFinite(monto) || monto <= 0 || monto > saldo) throw new RangeError("Monto inválido");
    saldo -= monto;
    return saldo;
}
try { retirar(101); }
catch (err) { console.log(err.name, saldo); } // RangeError 100
console.log(retirar(40)); // 60

// 5. Simulación local de API: no hay HTTP, ni promesa, ni servidor.
let cargando = true;
try {
    JSON.parse("{mal json}");
} catch (origen) {
    const error = new Error("No se pudo leer la respuesta ficticia", { cause: origen });
    console.log(error.message, error.cause.name); // ... SyntaxError
} finally {
    cargando = false;
}
console.log(cargando); // false
```

Alternativa válida: si el dato inválido es normal y esperable, devuelve un objeto {ok:false, mensaje} sin usar excepciones para control rutinario; reserva throw a fallos del contrato. No ocultes errores de programación como si fueran un dato inválido.

**Evaluación:** explica qué ocurre si catch relanza el Error, por qué finally no debe devolver otro valor, por qué JSON.parse inválido se captura pero la sintaxis rota del propio archivo no, y qué evidencia entregarías para probar que saldo y cargando quedan correctos. Inserta un caso válido y otro inválido en cada ejercicio y verifica con consola.

Referencias específicas: [try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch), [throw](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw), [Error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error), [Error.cause](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error/cause).
