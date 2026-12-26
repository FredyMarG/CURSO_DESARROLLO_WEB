# GUÍA — SENTENCIA SWITCH EN JAVASCRIPT

**Nivel:** Fundamentos · 07. **Objetivos:** elegir casos exactos, comprobar el tipo, prever fall-through y diseñar una rama por defecto.

**Prerrequisitos:** variables, igualdad estricta y condicionales. Funciones, objetos, Map, APIs y máquinas de estado son ampliaciones posteriores, no requisitos para el menú inicial.

---


# 🌐 ¿QUÉ ES SWITCH?

Switch es una estructura de control de flujo que permite ejecutar diferentes bloques de código dependiendo del valor de una expresión.

---

# 🧠 DEFINICIÓN SIMPLE

Es una estructura que permite elegir entre varias opciones posibles.

---

# 🧠 DEFINICIÓN PROFESIONAL

La sentencia `switch` es una estructura de selección múltiple que evalúa una expresión y empieza a ejecutar en el primer caso que coincida por comparación estricta (o en default cuando ninguno coincide), y continúa hasta una salida como break o el final.

---

# 🚀 ¿PARA QUÉ SIRVE REALMENTE?

Permite:

✅ Crear menús.

✅ Manejar estados.

✅ Gestionar permisos.

✅ Controlar videojuegos.

✅ Procesar respuestas.

✅ Organizar múltiples decisiones.

---

# 🧩 PROBLEMA QUE RESUELVE

Supongamos que tenemos un sistema con muchas opciones.

---

# ❌ SIN SWITCH

```javascript
const opcion = 2; // Prueba valores de 1 a 4 y una opción desconocida.
if(opcion === 1){
    console.log("Crear");
}
else if(opcion === 2){
    console.log("Editar");
}
else if(opcion === 3){
    console.log("Eliminar");
}
else if(opcion === 4){
    console.log("Buscar");
}
```

A medida que crecen las opciones, el código se vuelve difícil de mantener.

---

# ✅ CON SWITCH

```javascript
const opcion = 2; // Ejecuta este bloque por separado del anterior.
switch(opcion){

    case 1:
        console.log("Crear");
        break;

    case 2:
        console.log("Editar");
        break;

    case 3:
        console.log("Eliminar");
        break;

    case 4:
        console.log("Buscar");
        break;
}
```

Más limpio.

Más legible.

Más mantenible.

---

# ⚙️ ¿CÓMO FUNCIONA INTERNAMENTE?

Cuando JavaScript encuentra un switch:

```javascript
switch(valor)
```

Realiza los siguientes pasos:

---

## PASO 1

Evalúa la expresión.

```javascript
switch(opcion)
```

---

## PASO 2

Obtiene el valor resultante.

```javascript
opcion = 3
```

---

## PASO 3

Compara con cada case.

```javascript
case 1
case 2
case 3
```

---

## PASO 4

Encuentra coincidencia.

---

## PASO 5

Ejecuta instrucciones.

---

## PASO 6

Busca break.

---

## PASO 7

Finaliza.

---

# 🔬 DIAGRAMA INTERNO

```text
              switch()
                  |
                  V
         Evaluar expresión
                  |
                  V
         Comparar case 1
                  |
         ¿Coincide?
           /      \
         No       Sí
         |         |
         V         V
   Siguiente    Ejecutar
      Case      instrucciones
                    |
                    V
             ¿Existe break?
                 /      \
               Sí       No
               |         |
               V         V
            Final    Continúa
```

---

# 🧩 ANATOMÍA COMPLETA

```javascript
switch(expresion){

    case valor1:
        instrucciones;
        break;

    case valor2:
        instrucciones;
        break;

    default:
        instrucciones;
}
```

---

# 🎯 EXPRESIÓN EVALUADA

Es el valor que JavaScript analizará.

---

## EJEMPLO

```javascript
let rol = "admin";

switch(rol){

}
```

La expresión evaluada es:

```javascript
rol
```

---

# 📌 CASE

Representa una posible coincidencia.

---

## EJEMPLO

```javascript
case "admin":
```

---

## EJEMPLO

```javascript
case 5:
```

---

## EJEMPLO

```javascript
case true:
```

---

# 🛑 BREAK

---

# 🧠 ¿QUÉ HACE?

Detiene inmediatamente la ejecución del switch.

---

# EJEMPLO

```javascript
case 1:
    console.log("Uno");
    break;
```

---

# 🚀 ¿POR QUÉ ES TAN IMPORTANTE?

Porque evita ejecutar casos posteriores.

---

# 🎯 DEFAULT

---

# DEFINICIÓN

Punto de entrada cuando ningún caso coincide. Si está después de un caso sin break, también puede ejecutarse por caída desde ese caso.

---

# EJEMPLO

```javascript
default:
    console.log("No encontrado");
```

---

# COMPARACIÓN ESTRICTA

Uno de los detalles más importantes.

Switch utiliza:

```javascript
===
```

Internamente.

---

# EJEMPLO

```javascript
let numero = "5";

switch(numero){

    case 5:
        console.log("Coincide");
        break;

    default:
        console.log("No coincide");
}
```

Resultado:

```text
No coincide
```

Porque:

```javascript
"5" !== 5
```

---

# 🌊 FALL THROUGH

---

# ¿QUÉ ES?

Comportamiento donde la ejecución continúa hacia los siguientes cases.

---

# EJEMPLO

```javascript
switch(2){

    case 1:
        console.log("Uno");

    case 2:
        console.log("Dos");

    case 3:
        console.log("Tres");

    case 4:
        console.log("Cuatro");
}
```

Resultado:

```text
Dos
Tres
Cuatro
```

---

# ¿POR QUÉ OCURRE?

Porque no existe break.

---

# 🧠 AGRUPACIÓN DE CASES

Una técnica profesional.

---

# EJEMPLO

```javascript
const mes = 1; // Mes numérico; cambia a 2 o 12 para probar la agrupación.
switch(mes){

    case 12:
    case 1:
    case 2:
        console.log("Invierno");
        break;
}
```

---

# VENTAJA

Evita duplicar código.

---

# SWITCH CON STRINGS

---

## EJEMPLO

```javascript
let color = "rojo";

switch(color){

    case "rojo":
        console.log("Color rojo");
        break;

    case "azul":
        console.log("Color azul");
        break;
}
```

---

# SWITCH CON NÚMEROS

```javascript
let dia = 3;

switch(dia){

    case 1:
        console.log("Lunes");
        break;

    case 2:
        console.log("Martes");
        break;

    case 3:
        console.log("Miércoles");
        break;
}
```

---

# SWITCH CON BOOLEANOS

```javascript
let activo = true;

switch(activo){

    case true:
        console.log("Activo");
        break;

    case false:
        console.log("Inactivo");
        break;
}
```

---

# SWITCH CON EXPRESIONES

La expresión puede calcularse.

```javascript
switch(2 + 3){

    case 5:
        console.log("Correcto");
        break;
}
```

---

# SWITCH(TRUE)

Patrón avanzado.

---

# ¿PARA QUÉ SIRVE?

Permite evaluar condiciones complejas.

---

# EJEMPLO

```javascript
let edad = 20;

switch(true){

    case edad < 18:
        console.log("Menor");
        break;

    case edad >= 18:
        console.log("Adulto");
        break;
}
```

---

# 🚀 CASOS REALES

---

# MENÚ INTERACTIVO

Los siguientes fragmentos de aplicaciones son esquemas: las funciones con nombres como crearUsuario se implementan después de estudiar Funciones. No se requiere una API ni un videojuego para esta práctica.

```javascript
switch(opcion){

    case 1:
        crearUsuario();
        break;

    case 2:
        editarUsuario();
        break;

    case 3:
        eliminarUsuario();
        break;
}
```

---

# SISTEMA DE ROLES

```javascript
switch(rol){

    case "admin":
        accesoTotal();
        break;

    case "editor":
        accesoEdicion();
        break;

    case "cliente":
        accesoLectura();
        break;
}
```

---

# API REST

```javascript
switch(metodo){

    case "GET":
        obtener();
        break;

    case "POST":
        crear();
        break;

    case "PUT":
        actualizar();
        break;

    case "DELETE":
        eliminar();
        break;
}
```

---

# VIDEOJUEGOS

```javascript
switch(tecla){

    case "W":
        moverArriba();
        break;

    case "S":
        moverAbajo();
        break;

    case "A":
        moverIzquierda();
        break;

    case "D":
        moverDerecha();
        break;
}
```

---

# 🎮 MÁQUINAS DE ESTADO

Muy utilizadas profesionalmente.

---

## EJEMPLO

```javascript
switch(estado){

    case "loading":
        mostrarSpinner();
        break;

    case "success":
        mostrarDatos();
        break;

    case "error":
        mostrarError();
        break;
}
```

---

# ⚡ OPTIMIZACIÓN

Cuando existen demasiados cases:

```javascript
case ...
case ...
case ...
case ...
```

Puede ser más legible usar objetos en un mapeo directo. No se puede asegurar que sea más rápido sin medir; estas alternativas son ampliaciones después de Objetos y Funciones.

---

# EJEMPLO

```javascript
const acciones = {

    crear: crearUsuario,
    editar: editarUsuario,
    eliminar: eliminarUsuario

};

// Evita invocar propiedades heredadas o acciones inexistentes.
if (Object.hasOwn(acciones, accion)) acciones[accion]();
else console.log("Acción desconocida");
```

---

# SWITCH VS IF ELSE

| Característica        | Switch    | If        |
| --------------------- | --------- | --------- |
| Legibilidad           | Alta      | Media     |
| Muchas opciones       | Excelente | Regular   |
| Condiciones complejas | Mala      | Excelente |
| Mantenimiento         | Alto      | Medio     |
| Comparación exacta    | Sí        | Opcional  |

---

# ❌ ERRORES COMUNES

---

# OLVIDAR BREAK

```javascript
case 1:
    console.log("Uno");
```

---

# CONFUNDIR TIPOS

```javascript
case 1
```

No coincide con:

```javascript
"1"
```

---

# NO USAR DEFAULT

Puede dejar casos sin controlar.

---

# DEMASIADOS CASES

Indica posible problema de diseño.

---

# 🐛 DEBUGGING PROFESIONAL

---

# PASO 1

Agregar logs.

```javascript
console.log(opcion);
```

---

# PASO 2

Verificar tipo.

```javascript
console.log(typeof opcion);
```

---

# PASO 3

Confirmar coincidencia.

```javascript
case "1"
```

vs

```javascript
1
```

---

# PASO 4

Verificar break.

---

# PASO 5

Probar cada ruta.

---

# ✅ BUENAS PRÁCTICAS

---

## Usar break al separar ramas; omitirlo solo al agrupar o cuando la caída sea intencional

---

## Declarar default cuando los valores no contemplados requieran respuesta

---

## Agrupar casos repetidos

---

## Mantener pocos niveles de complejidad

---

## Usar nombres descriptivos

---

## Comentar casos complejos

---

# 🎯 FLUJO PROFESIONAL

```text
Identificar variable
          ↓
Analizar opciones
          ↓
Crear switch
          ↓
Agregar cases
          ↓
Agregar break
          ↓
Agregar default
          ↓
Probar todas las rutas
```

---

# 🧪 EJERCICIOS

---

# EJERCICIO 1

Crear menú:

```text
1. Crear
2. Editar
3. Eliminar
4. Salir
```

---

# EJERCICIO 2

Crear sistema de permisos:

```text
Admin
Editor
Cliente
Invitado
```

---

# EJERCICIO 3

Crear simulador de semáforo.

```text
Rojo
Amarillo
Verde
```

---

# EJERCICIO 4

Crear videojuego usando:

```text
W
A
S
D
```

---

# EJERCICIO 5

Determinar trimestre del año según el mes.

---

# 🏁 RESUMEN FINAL

La sentencia Switch es una estructura de control de flujo diseñada para gestionar múltiples decisiones basadas en una única expresión.

Sus componentes principales son:

✅ switch

✅ case

✅ break

✅ default

Comprender correctamente:

* Comparación estricta.
* Fall Through.
* Agrupación de Cases.
* Uso profesional.
* Optimización.

permite escribir aplicaciones más organizadas, mantenibles y fáciles de escalar.

---

# 🎯 LO MÁS IMPORTANTE QUE DEBES DOMINAR

## Nivel Junior

✅ switch

✅ case

✅ break

✅ default

---

## Nivel Intermedio

✅ Fall Through

✅ Comparación estricta

✅ Agrupación de Cases

✅ Debugging

---

## Nivel Profesional

✅ Máquinas de estado

✅ Optimización

✅ Arquitectura basada en estados

✅ Integración con APIs

✅ Patrones avanzados como switch(true)

---

# 🚀 Alternativa Moderna: Tablas de Búsqueda (Object / Map Lookup)

Cuando un `switch` solo mapea un valor a otro o ejecuta una función por clave, un **Objeto** o **`Map`** suele ser más limpio, extensible y evita olvidar el `break`:

```javascript
const acciones = {
    admin: () => "Panel completo",
    editor: () => "Panel de contenido",
    lector: () => "Solo lectura"
};

const rol = "constructor"; // Prueba también "admin", "editor" y "lector".
const resultado = Object.hasOwn(acciones, rol) ? acciones[rol]() : "Acceso denegado";
console.log(resultado); // Acceso denegado; las propiedades heredadas no otorgan permisos.
```

---

# 📋 HOJA DE TRUCOS (CHEATSHEET)

| Concepto / Sintaxis | Detalle clave | Ejemplo |
| :--- | :--- | :--- |
| `switch (expr)` | Evalúa `expr` con comparación estricta (`===`). | `switch (estado) { ... }` |
| `case valor:` | Rama que coincide si `expr === valor`. | `case 200: return "OK";` |
| `break;` | Detiene la ejecución para evitar *fall-through*. | `case "a": hacerAlgo(); break;` |
| Fall-through intencional | Agrupa varios `case` que comparten lógica. | `case "sab": case "dom": esFinde = true;` |
| `default:` | Rama por defecto si ningún `case` coincide. | `default: console.warn("Desconocido");` |
| `switch (true)` | Permite evaluar rangos y condiciones booleanas. | `case nota >= 90: return "A";` |
| Object / `Map` Lookup | Alternativa declarativa sin `break`. | `const msg = Object.hasOwn(mapa, codigo) ? mapa[codigo] : "Otro";` |

## Referencias oficiales

- [MDN: switch y fall-through](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/switch) y [Object.hasOwn](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn).

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — SENTENCIA SWITCH EN JAVASCRIPT (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Igualdad estricta.

Usa "2" frente a case 2 con una rama default.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Se ejecuta default. Normaliza el tipo antes del switch.

## Laboratorio paso a paso · coincidencia y caída

1. Abre una consola nueva. Ejecuta el bloque y observa el resultado. Cambia `opcion` por `"2"` (cadena), por 1 y por 9. Predice antes de ejecutar.
2. Quita solo el primer break y prueba 1. Comprueba que la segunda rama también se ejecuta aunque no coincida; vuelve a restaurarlo.

```javascript
const opcion = 2; // El tipo number importa: "2" no equivale a 2.
switch (opcion) {
    case 1: console.log("Crear"); break; // Una salida evita ejecutar Editar.
    case 2: console.log("Editar"); break; // Se ejecuta con la entrada 2.
    default: console.log("Opción desconocida"); // No hay coincidencia.
}
```

**Práctica semiguiada:** añade Eliminar y Salir. **Reto autónomo:** agrupa meses del mismo trimestre, y rechaza meses no enteros o fuera de 1–12 a través de default. No necesitas bucles ni funciones.

Pista conceptual: un case compara igualdad exacta. Pista de herramienta: break termina el switch. Pista de procedimiento: define el dato, escribe cada rama, prueba coincidencias y default, luego modifica una sola salida.

### Solucionario independiente de los cinco ejercicios

Ejecuta cada bloque separadamente y cambia solo la constante inicial. Son soluciones de referencia, no la única forma válida.

#### 1. Menú

```javascript
const opcion = 3;
switch (opcion) {
    case 1: console.log("Crear"); break;
    case 2: console.log("Editar"); break;
    case 3: console.log("Eliminar"); break;
    case 4: console.log("Salir"); break;
    default: console.log("Opción desconocida");
}
```

#### 2. Permisos

```javascript
const rol = "Invitado";
switch (rol) {
    case "Admin": console.log("Total"); break;
    case "Editor": console.log("Edición"); break;
    case "Cliente": case "Invitado": console.log("Lectura"); break; // Agrupación intencional.
    default: console.log("Denegado");
}
```

#### 3. Semáforo

```javascript
const luz = "Amarillo";
switch (luz) {
    case "Rojo": console.log("Detener"); break;
    case "Amarillo": console.log("Precaución"); break;
    case "Verde": console.log("Avanzar"); break;
    default: console.log("Estado desconocido");
}
```

#### 4. Teclas (simulación sin DOM)

```javascript
const tecla = "A";
switch (tecla) {
    case "W": console.log("Arriba"); break;
    case "A": console.log("Izquierda"); break;
    case "S": console.log("Abajo"); break;
    case "D": console.log("Derecha"); break;
    default: console.log("Sin movimiento");
}
```

#### 5. Trimestre

```javascript
const mes = 12;
switch (mes) {
    case 1: case 2: case 3: console.log("T1"); break;
    case 4: case 5: case 6: console.log("T2"); break;
    case 7: case 8: case 9: console.log("T3"); break;
    case 10: case 11: case 12: console.log("T4"); break;
    default: console.log("Mes inválido");
}
```

**Evaluación y evidencia:** prueba 1, 3, 4, 12, 13, "12" y 2.5; deben salir T1, T1, T2, T4 e inválido en los tres últimos. Explica por qué cambiar el orden de cases agrupados no cambia el resultado cuando conservas break.
