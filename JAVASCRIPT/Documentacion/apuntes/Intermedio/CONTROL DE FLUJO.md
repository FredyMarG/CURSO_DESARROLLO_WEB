# GUÍA — CONTROL DE FLUJO Y MANEJO DE ERRORES

**Nivel:** Intermedio · ampliación de M22.  
**Prerrequisitos:** M06–M13 (condicionales, switch, arrays, bucles y funciones), M22 (try/catch), y operadores de M02.  
**Objetivos:** predecir secuencias, elegir entre condición y repetición, validar fronteras, diagnosticar interrupciones y proteger el estado ante una entrada inválida.

**Cómo practicar:** ejecuta cada bloque completo por separado en una consola propia de JavaScript (sin dependencias). Las plantillas de sintaxis y los casos esquemáticos se identifican como tales y no se ejecutan directamente. Los ejemplos de acceso y banca simulan decisiones locales, no autentican ni autorizan operaciones reales.

---


# 🌐 ¿QUÉ ES EL CONTROL DE FLUJO?

El control de flujo es el mecanismo que determina el orden en que se ejecutan las instrucciones dentro de un programa.

---

# 🧠 DEFINICIÓN SIMPLE

Es la forma en que un programa decide qué hacer primero, qué hacer después, qué repetir y qué ignorar.

---

# 🧠 DEFINICIÓN PROFESIONAL

El control de flujo es el conjunto de estructuras y mecanismos que permiten modificar, dirigir o alterar la secuencia normal de ejecución de un programa mediante decisiones, repeticiones y saltos controlados.

---

# 🚀 ¿POR QUÉ ES IMPORTANTE?

Sin control de flujo todos los programas funcionarían así:

```javascript
console.log("Paso 1");
console.log("Paso 2");
console.log("Paso 3");
```

Siempre de arriba hacia abajo.

Pero en aplicaciones reales necesitamos:

✅ Tomar decisiones.

✅ Repetir procesos.

✅ Validar información.

✅ Controlar accesos.

✅ Manejar errores.

---

# ⚙️ ¿CÓMO FUNCIONA INTERNAMENTE?

JavaScript ejecuta instrucciones utilizando:

```text
Call Stack
```

La pila contiene los contextos de ejecución de las llamadas activas, no una entrada por línea. Las sentencias de una ejecución síncrona se evalúan según las reglas del lenguaje; condiciones, llamadas, retornos y excepciones cambian el siguiente paso. La asincronía se estudia después en M31–M34.

---

# 🧠 FLUJO NORMAL

```text
Línea 1
 ↓
Línea 2
 ↓
Línea 3
 ↓
Línea 4
```

---

# 🔬 EJEMPLO

```javascript
console.log("A");
console.log("B");
console.log("C");
```

Resultado:

```text
A
B
C
```

---

# 🔄 FLUJO DE EJECUCIÓN SECUENCIAL

Es el flujo por defecto.

---

# 🧪 EJEMPLO

```javascript
let nombre = "Fredy";

console.log(nombre);

nombre = "Ana";

console.log(nombre);
```

Resultado:

```text
Fredy
Ana
```

---

# 📦 SENTENCIAS DE BLOQUE

---

# 🧠 ¿QUÉ ES UN BLOQUE?

Un bloque es un conjunto de instrucciones agrupadas mediante llaves.

```javascript
{
    console.log("Hola");
}
```

---

# 🚀 ¿PARA QUÉ SIRVEN?

Permiten:

✅ Agrupar instrucciones.

✅ Organizar código.

✅ Crear ámbitos (scope).

✅ Controlar visibilidad de variables.

---

# 🔬 EJEMPLO

```javascript
{
    let edad = 20;

    console.log(edad);
}
```

---

# 🧩 DIAGRAMA

```text
{
    instrucción 1
    instrucción 2
    instrucción 3
}
```

Todo pertenece al mismo bloque.

---

# 🌍 SCOPE DE BLOQUE

---

# 🧠 DEFINICIÓN SIMPLE

Es la región del código desde donde una vinculación puede resolverse por su nombre.

---

# 🧠 DEFINICIÓN PROFESIONAL

El Block Scope es el alcance limitado que poseen las variables declaradas con let y const dentro del bloque donde fueron creadas.

---

# 🔬 EJEMPLO

**Antiejemplo deliberado:** al llegar a la segunda sentencia se lanza ReferenceError.

```javascript
{
    let ciudad = "Bogotá";
}

console.log(ciudad);
```

Resultado:

```text
ReferenceError
```

---

# 🚀 ¿POR QUÉ OCURRE?

Porque la vinculación léxica de `let` no es accesible desde fuera de su bloque. Si una función cerrara sobre ella, su valor podría seguir siendo accesible mediante esa función; no significa necesariamente que se libere la memoria inmediatamente.

---

# 🧩 DIAGRAMA

```text
{
    let ciudad
}

↓ sale del bloque

ciudad ❌
```

---

# 🔀 SENTENCIA IF

---

# 🧠 ¿QUÉ ES?

Permite ejecutar código si la condición convertida a booleano es verdadera; por ejemplo, `0` es falsy aunque no sea el booleano `false`.

---

# SINTAXIS

```text
if(condicion){

}
```

---

# 🔬 EJEMPLO

```javascript
let edad = 20;

if(edad >= 18){
    console.log("Puede ingresar");
}
```

---

# DIAGRAMA

```text
        Condición
            |
      ┌─────┴─────┐
      |           |
    TRUE       FALSE
      |           |
 Ejecuta      Ignora
```

---

# 🏦 CASO REAL

Simulación de validación de retiro (sin movimiento real de dinero):

```javascript
const saldo = 100; // Saldo ficticio en unidades enteras.
const retiro = 120; // Prueba también 0, 100 y -1.
if (Number.isSafeInteger(retiro) && retiro > 0 && retiro <= saldo) {
    console.log("Retiro permitido en la simulación", saldo - retiro);
} else {
    console.log("Retiro rechazado"); // No cambia el saldo.
}
```

Salida con 120: `Retiro rechazado`. Con 100: `Retiro permitido en la simulación 0`. Verificar solamente `saldo > 0` no asegura que alcance para el retiro.

---

# 🔀 IF ELSE

---

# ¿QUÉ HACE?

Permite ejecutar una alternativa.

---

# SINTAXIS

```text
if(condicion){

}
else{

}
```

---

# EJEMPLO

```javascript
let edad = 15;

if(edad >= 18){
    console.log("Adulto");
}
else{
    console.log("Menor");
}
```

---

# DIAGRAMA

```text
       Condición
           |
    ┌──────┴──────┐
    |             |
 TRUE         FALSE
    |             |
 Adulto       Menor
```

---

# 🔀 ELSE IF

---

# ¿QUÉ HACE?

Permite evaluar múltiples caminos.

---

# EJEMPLO

```javascript
let nota = 4.5;

if(nota >= 4.5){
    console.log("Excelente");
}
else if(nota >= 3){
    console.log("Aprobado");
}
else{
    console.log("Reprobado");
}
```

---

# 🧠 OPERADORES LÓGICOS

---

# AND (&&)

En un contexto condicional, todos los operandos deben ser truthy. `&&` evalúa de izquierda a derecha y se detiene al encontrar el primer falsy; devuelve un operando, no necesariamente un booleano.

```text
if(
    edad >= 18 &&
    tieneDocumento
){
    ingresar();
}
```

---

# OR (||)

En un contexto condicional, basta un operando truthy. `||` devuelve el primer truthy o el último operando si ninguno lo es.

```text
if(
    esAdmin ||
    esModerador
){
    acceder();
}
```

---

# NOT (!)

Convierte el valor a booleano y niega el resultado.

```text
if(!activo){
    bloquear();
}
```

---

# 🪆 ANIDACIÓN DE ESTRUCTURAS

Un if puede contener otro if.

```text
if(usuario){

    if(usuario.activo){

        ingresar();

    }

}
```

---

# ⚠️ PROBLEMA

Demasiada anidación produce:

```text
if(){

   if(){

      if(){

      }

   }

}
```

Difícil de mantener.

---

# 🔀 SWITCH

Permite comparar el resultado de una expresión contra múltiples opciones. Si un caso coincide, se ejecuta desde ese caso hasta un `break` u otra salida; sin ella puede continuar al siguiente caso.

```text
switch(opcion){

    case 1:
        break;

    case 2:
        break;

    default:
}
```

---

# ¿CUÁNDO USARLO?

Cuando comparas una misma expresión con valores discretos (comparación estricta en cada `case`); para rangos y condiciones combinadas suele ser más claro `if`.

---

# 🔁 BUCLE FOR

---

# DEFINICIÓN SIMPLE

Repite mientras se cumpla una condición. Es útil para recuentos conocidos, pero las tres expresiones de `for` son opcionales y no garantizan una cantidad fija.

---

# SINTAXIS

```text
for(
    inicio;
    condicion;
    incremento
){

}
```

---

# EJEMPLO

```javascript
for(
    let i = 1;
    i <= 5;
    i++
){
    console.log(i);
}
```

---

# FUNCIONAMIENTO INTERNO

```text
Inicializar
     ↓
Condición
     ↓
 Ejecutar
     ↓
Incrementar
     ↓
Condición
```

---

# 🏫 CASO REAL

Mostrar estudiantes:

```javascript
const estudiantes = ["Ana", "Luis"]; // Datos locales para reproducir el recorrido.
for(
    let i = 0;
    i < estudiantes.length;
    i++
){
    console.log(estudiantes[i]);
}
```

Salida: Ana y Luis, en ese orden.

---

# 🔁 WHILE

---

# DEFINICIÓN

Repite mientras la condición sea verdadera.

---

# EJEMPLO

```javascript
let contador = 1;

while(contador <= 5){

    console.log(contador);

    contador++;

}
```

---

# DIAGRAMA

```text
Condición
    |
 TRUE
    |
 Ejecutar
    |
 Volver
```

---

# 🔁 DO WHILE

---

# DIFERENCIA PRINCIPAL

Se ejecuta al menos una vez.

---

# EJEMPLO

```javascript
let numero = 10;

do{

    console.log(numero);

}
while(numero < 5);
```

Resultado:

```text
10
```

---

# 🛑 BREAK

---

# ¿QUÉ HACE?

Interrumpe el bucle o `switch` más interno; con una etiqueta válida puede terminar la sentencia etiquetada correspondiente.

---

# EJEMPLO

```javascript
for(let i = 1; i <= 10; i++){

    if(i === 5){
        break;
    }

    console.log(i);
}
```

Resultado:

```text
1
2
3
4
```

---

# ⏭️ CONTINUE

---

# ¿QUÉ HACE?

Salta la iteración actual.

---

# EJEMPLO

```javascript
for(let i = 1; i <= 5; i++){

    if(i === 3){
        continue;
    }

    console.log(i);
}
```

Resultado:

```text
1
2
4
5
```

---

# 🏷️ LABELS

Característica poco usada.

---

# DEFINICIÓN

Permite etiquetar sentencias. `break etiqueta` sale de una sentencia etiquetada envolvente; `continue etiqueta` requiere una iteración etiquetada. Aquí se muestra un bucle anidado.

---

# EJEMPLO

```javascript
externo:

for(let i=0;i<3;i++){

    for(let j=0;j<3;j++){

        break externo;

    }

}
```

---

# ⚠️ ¿DEBERÍAS USARLAS?

Generalmente NO.

Suelen dificultar la lectura.

---

# 🚀 CASOS PRÁCTICOS REALES

---

# LOGIN

Esquema de validación de presencia, no autentica una identidad ni reemplaza la comprobación del servidor.

```text
if(usuario && password){

    autenticar();

}
```

---

# CARRITO DE COMPRAS

```text
for(
    let i = 0;
    i < carrito.length;
    i++
){
    total += carrito[i].precio;
}
```

---

# VIDEOJUEGO

```text
while(vida > 0){

    jugar();

}
```

---

# API

```text
if(response.ok){

    procesar();

}
else{

    mostrarError();

}
```

---

# ❌ ERRORES COMUNES

---

# BUCLES INFINITOS

**Antiejemplo: no ejecutar**; un bucle síncrono sin salida bloquea el hilo donde corre JavaScript. En un juego real se procesa un paso por evento o frame en vez de mantener un `while` síncrono infinito.

```text
while(true){

}
```

---

# OLVIDAR BREAK

```text
switch(opcion){

    case 1:
        console.log("Uno");

    case 2:
        console.log("Dos");
}
```

---

# ANIDACIÓN EXCESIVA

```text
if(){

   if(){

      if(){

      }

   }

}
```

---

# COMPARACIONES INCORRECTAS

`=` asigna y devuelve el valor asignado; `===` compara sin conversión de tipos. Los fragmentos siguientes ilustran la diferencia, no son programas completos.

```text
if(edad = 18)
```

En lugar de:

```text
if(edad === 18)
```

---

# ✅ BUENAS PRÁCTICAS

---

## Usa llaves siempre

```text
if(condicion){

}
```

---

## Evita anidaciones profundas

---

## Usa nombres descriptivos

```text
usuarioAutenticado
```

Mejor que:

```text
u
```

---

## Utiliza switch cuando existan opciones discretas de una misma expresión

---

## Evita bucles infinitos

---

# 🏁 RESUMEN PARCIAL

El control de flujo permite dirigir la ejecución de un programa mediante decisiones, repeticiones y agrupaciones de instrucciones.

Las estructuras más importantes son:

✅ Bloques.

✅ If.

✅ If Else.

✅ Else If.

✅ Switch.

✅ For.

✅ While.

✅ Do While.

✅ Break.

✅ Continue.

✅ Labels.

Dominar estas estructuras es fundamental antes de aprender manejo de excepciones, debugging avanzado, asincronía y arquitectura profesional de aplicaciones.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ if

✅ else

✅ for

✅ while

✅ break

✅ continue

---

## Nivel Intermedio

✅ Scope de bloque

✅ Anidación

✅ Switch

✅ Optimización de bucles

---

## Nivel Profesional

✅ Diseño de flujos complejos

✅ Legibilidad

✅ Mantenimiento

✅ Prevención de bucles infinitos

✅ Arquitectura basada en estados

---

# 🚀 Patrones Modernos de Control de Flujo

1. **Early Return (Cláusulas de Guarda):** Valida errores al inicio y retorna pronto para evitar `if/else` profundamente anidados.
```text
function procesarPedido(pedido) {
    if (!pedido) return;
    if (!pedido.pagado) throw new Error("Pendiente de pago");
    enviar(pedido);
}
```

Aquí `enviar` representa una operación externa; no se realiza ningún envío. Este ejemplo ejecutable usa un resultado local y decisiones explícitas:

```javascript
function estadoPedido(pedido) {
    if (!pedido) return "ausente"; // Guarda: no se accede a propiedades de null.
    if (pedido.pagado !== true) return "pendiente"; // No confunde valores truthy con pago confirmado.
    return "preparado"; // Estado simulado, no envía ni autoriza un pedido real.
}
console.log(estadoPedido(null), estadoPedido({ pagado: false }), estadoPedido({ pagado: true }));
```

Salida: ausente pendiente preparado.
2. **Nullish Coalescing (`??`) y Optional Chaining (`?.`):** Evitan condicionales largos para comprobar `null`/`undefined`.
```javascript
const usuario = { preferencias: { tema: "" } }; // String vacío intencional.
const tema = usuario?.preferencias?.tema ?? "oscuro"; // No sustituye valores falsy válidos.
console.log(JSON.stringify(tema)); // ""
console.log(null?.preferencias?.tema ?? "oscuro"); // oscuro
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Estructura / Operador | Uso principal | Ejemplo |
| :--- | :--- | :--- |
| `if / else if / else` | Bifurcación condicional estándar. | `if (edad >= 18) { ... }` |
| Ternario (`cond ? a : b`) | Asignación condicional en una expresión. | `const tipo = ok ? "Pro" : "Free";` |
| `for...of` | Itera valores de iterables (`Array`, `String`, `Set`). | `for (const item of lista) { ... }` |
| `for...in` | Itera claves enumerables de un objeto. | `for (const key in obj) { ... }` |
| `while` / `do...while` | Repite mientras la condición sea verdadera. | `while (cola.length > 0) { ... }` |
| `break` / `continue` | Sale del bucle o salta a la siguiente iteración. | `if (x < 0) continue;` |
| `?.` y `??` | Acceso seguro y valor por defecto ante `null/undefined`. | `user?.name ?? "Anónimo"` |


## Laboratorio paso a paso · procesar solicitudes de inventario ficticias

1. Antes de ejecutar, predice las salidas para 0, una cantidad negativa, exactamente el stock y una solicitud posterior al límite. Diseña una función que recorra solicitudes, ignore las inválidas y reste únicamente las aceptadas. Conserva el stock inicial sin mutarlo externamente. El contrato recibe un array de cantidades y un stock entero seguro no negativo.
2. Ejecuta la solución después de intentar tu propia versión. Verifica el resultado con las entradas descritas y con la lista vacía.
3. Reto semiguiado: distingue solicitud inválida de insuficiente. En variante autónoma explica por qué `continue` no termina el bucle y cómo cambiaría el resultado con `break`.

### Ayudas progresivas

1. Conceptual: valida antes de descontar; el estado solo cambia con una solicitud aceptada.
2. Herramienta: `for...of`, condiciones, `continue` y función con retorno.
3. Procedimiento: inicia un saldo, recorre cada valor, clasifica inválidos e insuficientes, descuenta y devuelve los resultados.
4. Solución razonada: compara tu código con la referencia independiente.

### Solución razonada

```javascript
function procesarSolicitudes(stock, solicitudes) {
    // Rechaza un stock inicial inválido antes de modificar el estado local.
    if (!Number.isSafeInteger(stock) || stock < 0) throw new RangeError("Stock inválido");
    let restante = stock; // Copia numérica independiente del argumento inicial.
    const estados = []; // Registra una decisión por solicitud en el orden de entrada.
    for (const cantidad of solicitudes) {
        if (!Number.isSafeInteger(cantidad) || cantidad <= 0) {
            estados.push("invalida"); // No descuenta solicitudes inválidas.
            continue;
        }
        if (cantidad > restante) {
            estados.push("insuficiente"); // Tampoco descuenta por encima del stock.
            continue;
        }
        restante -= cantidad; // Solo llegamos aquí con entrada válida y stock suficiente.
        estados.push("aceptada");
    }
    return { restante, estados }; // Expone el resultado sin cambiar el array de entrada.
}
console.log(JSON.stringify(procesarSolicitudes(5, [0, -1, 5, 1])));
console.log(JSON.stringify(procesarSolicitudes(5, [])));
```

Resultado: `{"restante":0,"estados":["invalida","invalida","aceptada","insuficiente"]}` y `{"restante":5,"estados":[]}`. Una solución con `for` indexado o `for...of` y `else if` también es válida si respeta el contrato.

### Evaluación

Demuestra las dos salidas anteriores, prueba `[2, 4, 3]` con stock 5 (aceptada, insuficiente, aceptada; quedan 0) y diagnostica una versión que descuenta antes de validar. Comprueba que la lista original no se modificó. Explica el comportamiento ante stock inicial negativo y decide cuándo una condición debe usar `break` en vez de `continue`. Guarda predicción, entrada, salida y explicación propias; copiar la salida de referencia no demuestra dominio.

### Referencias oficiales

- [MDN · Control de flujo y manejo de errores](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Control_flow_and_error_handling)
- [MDN · Bucles e iteraciones](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Loops_and_iteration)
- [MDN · Operadores lógicos](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND)
