# GUÍA — Async y Await en JavaScript

**Nivel:** Intermedio. **Prerrequisitos:** M33 Promesas y M22 Try/catch; HTTP real viene después (M36–37).

## Objetivos verificables

Identificar qué función se suspende, distinguir dependencias secuenciales de operaciones independientes y practicar carga, éxito, fallo y limpieza sin servidor.

> **Nivel:** Desde principiante hasta avanzado (Junior → Semi Senior)
> **Objetivo:** Comprender completamente cómo funcionan `async` y `await`, cuándo utilizarlos, cómo evitar errores comunes y cómo escribir código asíncrono profesional.

---


# ¿Qué es la programación asíncrona?

La programación asíncrona permite que JavaScript **no se quede esperando** mientras una tarea tarda en completarse.

Imagina que vas a un restaurante.

### Código síncrono

```
Llegas
↓
Pides comida
↓
Esperas sentado
↓
Comes
↓
Te vas
```

No haces absolutamente nada mientras esperas.

---

### Código asíncrono

```
Llegas
↓
Pides comida
↓
Mientras la preparan hablas con amigos
↓
La comida está lista
↓
Comes
```

Aquí aprovechas el tiempo.

Así funciona JavaScript.

---

# ¿Por qué existe async y await?

Antes se usaban únicamente Promises.

Ejemplo:

```javascript
obtenerUsuario()
.then(usuario => {
    return obtenerPedidos(usuario.id);
})
.then(pedidos => {
    console.log(pedidos);
})
.catch(error=>{
    console.log(error);
});
```

Aunque funciona, cuando el código crece termina apareciendo algo llamado:

> Promise Hell

Muchos `.then()` uno dentro de otro.

Para solucionarlo nació:

```
async
await
```

que hacen que el código parezca síncrono aunque realmente siga siendo asíncrono.

---

# ¿Qué es async?

`async` convierte una función normal en una función asíncrona.

```javascript
async function saludar(){

}
```

También:

```javascript
const saludar = async ()=>{

}
```

---

## ¿Qué ocurre al colocar async?

Esta función automáticamente devuelve una Promise.

```javascript
async function hola(){

    return "Hola";
}

console.log(hola());
```

Resultado:

```
Promise { "Hola" }
```

Aunque retornes un string.

Internamente JavaScript hace algo parecido a:

```javascript
return Promise.resolve("Hola");
```

---

# ¿Qué es await?

`await` significa literalmente

> Espera aquí.

Solo puede usarse dentro de funciones `async`.

Ejemplo

```javascript
const promesa = Promise.resolve("Hola");

async function ejemplo(){

    const mensaje = await promesa;

    console.log(mensaje);

}
```

Salida

```
Hola
```

---

# ¿Cómo funciona internamente?

Supongamos

```javascript
async function obtenerDatos(){

    const datos = await fetch(url);

    console.log(datos);

}
```

JavaScript hace aproximadamente esto:

```
Llamar fetch
↓

Esperar respuesta

↓

Cuando llegue

↓

Continuar ejecutando
```

Mientras tanto el resto del programa sigue funcionando.

---

# Ejemplo sencillo

```javascript
function esperar(){

    return new Promise(resolve=>{

        setTimeout(()=>{

            resolve("Terminó");

        },3000);

    });

}
```

Ahora usamos async.

```javascript
async function iniciar(){

    console.log("Inicio");

    const respuesta = await esperar();

    console.log(respuesta);

    console.log("Fin");

}

iniciar();
```

Salida

```
Inicio

(espera 3 segundos)

Terminó

Fin
```

---

# ¿Qué ocurre mientras espera?

```
Inicio

↓

await

↓

JavaScript sigue ejecutando otras tareas

↓

Promise termina

↓

Continúa
```

---

# Ejemplo del mundo real

Descargar una foto.

```javascript
async function descargar(){

    const imagen = await fetch("foto.jpg");

}
```

Mientras descarga:

* Puedes mover el mouse.
* Puedes escribir.
* Puedes hacer scroll.

El navegador nunca se congela.

---

# Varias esperas

```javascript
async function ejemplo(){

    const usuario = await obtenerUsuario();

    const pedidos = await obtenerPedidos();

    const pagos = await obtenerPagos();

}
```

Todo ocurre en este orden.

```
Usuario

↓

Pedidos

↓

Pagos
```

Es completamente secuencial.

---

# ¿Cómo ejecutar todo al mismo tiempo?

Mucha gente hace esto.

```javascript
const a = await tarea1();

const b = await tarea2();

const c = await tarea3();
```

Si son independientes, aquí esperas una por una innecesariamente. Si tienen dependencias, el orden sí es correcto. Para operaciones independientes:

```javascript
const [a,b,c]=await Promise.all([

    tarea1(),

    tarea2(),

    tarea3()

]);
```

Ahora:

```
Tarea1

Tarea2

Tarea3

↓

Todas terminan

↓

Continúa
```

Puede reducir la espera total si el entorno permite solaparlas; no garantiza un tiempo exacto ni paralelismo físico.

---

# Await dentro de un ciclo

Incorrecto

```javascript
for(const usuario of usuarios){

    await enviarCorreo(usuario);

}
```

Esto envía un correo a la vez.

Si hay 100 usuarios tardará muchísimo.

---

Correcto

```javascript
await Promise.all(

    usuarios.map(usuario=>enviarCorreo(usuario))

);
```

Todos comienzan casi simultáneamente.

---

# Manejo de errores

Usa un límite de manejo de errores cuando puedas recuperar, traducir o informar el fallo; si no, deja que el rechazo se propague.

```javascript
try{

}catch(error){

}
```

Ejemplo

```javascript
async function cargar(){

    try{

        const respuesta = await fetch(url);
        if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);

        const datos = await respuesta.json();

        console.log(datos);

    }catch(error){

        console.log("Ocurrió un error");

        console.error(error);

    }

}
```

---

# Múltiples await dentro del try

```javascript
try{

    const usuario = await obtenerUsuario();

    const pedidos = await obtenerPedidos(usuario.id);

    const pagos = await obtenerPagos(usuario.id);

}catch(error){

}
```

Si cualquiera falla, pasa al `catch`.

---

# ¿Cuándo usar async?

Cuando la función necesita esperar:

* Peticiones HTTP
* Base de datos
* Leer archivos
* Escribir archivos
* Esperar temporizadores
* Consultar APIs
* Operaciones lentas

---

# Caso real con Fetch

```javascript
async function obtenerUsuarios(){

    try{

        const respuesta = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
        const usuarios = await respuesta.json();

        console.log(usuarios);

    }catch(error){

        console.log(error);

    }

}

obtenerUsuarios();
```

---

# Analogía con un automóvil 🚗

Sin async

```
Conduces

↓

Semáforo rojo

↓

Apagas el carro

↓

Esperas

↓

Lo vuelves a prender
```

Muy ineficiente.

---

Con async

```
Conduces

↓

Semáforo rojo

↓

Esperas

↓

Continúas
```

El flujo sigue siendo ordenado y eficiente.

---

# Analogía con un perro 🐶

Lanzas una pelota.

```
Perro corre

↓

Tú esperas

↓

Regresa

↓

Continúas jugando
```

`await` sería esperar a que vuelva con la pelota antes de seguir con el siguiente lanzamiento.

---

# Diagrama completo

```
Inicio

↓

Función async

↓

Llega await

↓

Se pausa SOLO esa función

↓

JavaScript sigue trabajando

↓

Promise termina

↓

Continúa la función

↓

return
```

---

# Async + Await vs Then

Con Promise

```javascript
obtenerDatos()

.then(datos=>{

    console.log(datos);

})

.catch(error=>{

    console.log(error);

});
```

Con async

```javascript
try{

    const datos = await obtenerDatos();

    console.log(datos);

}catch(error){

    console.log(error);

}
```

La segunda versión suele ser más legible.

---

# Buenas prácticas

✅ Usa `await` únicamente cuando realmente necesites el resultado.

✅ Agrupa operaciones independientes con `Promise.all()`.

✅ Maneja errores con `try/catch`.

✅ Mantén las funciones pequeñas y con una sola responsabilidad.

✅ Usa nombres descriptivos (`obtenerUsuarios`, `guardarPedido`) para que el flujo sea fácil de leer.

---

# Errores comunes

### ❌ Usar await fuera de async en un script clásico

```javascript
const datos = await fetch(url);
```

Error.

Debe estar dentro de una función `async` (o en módulos con soporte para top-level await).

---

### ❌ Esperar tareas independientes

```javascript
await tarea1();
await tarea2();
await tarea3();
```

Usa `Promise.all()` si no dependen entre sí.

---

### ❌ No capturar errores

```javascript
const datos = await fetch(url);
```

Si falla la petición, la función puede rechazar la promesa y terminar con un error no controlado.

---

### ❌ Olvidar await

```javascript
const datos = fetch(url);

console.log(datos);
```

Obtendrás una `Promise`, no la respuesta.

---

# Casos reales

## Consumir una API

```javascript
const respuesta = await fetch(url);
const datos = await respuesta.json();
```

---

## Leer un archivo (Node.js; ampliación posterior)

```javascript
const contenido = await fs.readFile("datos.txt","utf8");
```

---

## Guardar en una base de datos (conceptual; requiere un cliente posterior)

```javascript
await usuario.save();
```

---

## Esperar un temporizador

```javascript
await new Promise(resolve=>setTimeout(resolve,2000));
```

---

# Ejercicios

## Nivel 1

Crea una función `esperar()` que devuelva una promesa y espera 2 segundos antes de mostrar `"Listo"`.

---

## Nivel 2

Consume una API simulada local y muestra el nombre del primer usuario. Como ampliación tras M36–37, usa fetch y comprueba HTTP y datos.

---

## Nivel 3

Inicia tres consultas simuladas independientes y agrega sus resultados con `Promise.all()`. HTTP real es ampliación después de M37.

---

## Nivel 4

Simula un sistema de compras:

1. Obtener usuario.
2. Obtener carrito.
3. Calcular total.
4. Realizar pago.
5. Mostrar confirmación.

Controla los errores con `try/catch`.

---

# Resumen

* `async` convierte una función en una función que devuelve una `Promise`.
* `await` pausa únicamente la ejecución de esa función hasta que la promesa se resuelva o rechace.
* `try/catch` es la forma recomendada de manejar errores con `async/await`.
* `Promise.all()` agrega resultados de operaciones independientes ya iniciadas y rechaza si una entrada rechaza.
* `async/await` mejora la legibilidad del código, pero no hace que las operaciones sean más rápidas por sí mismas; la mejora proviene de usar correctamente la concurrencia cuando es posible.
* Comprender cómo interactúan `Promises`, `async`, `await` y el Event Loop es fundamental para desarrollar aplicaciones JavaScript modernas.

---

# Novedades Modernas y Optimización de Concurrencia

### 1. Top-Level `await` (ES2022)
En **ES Modules** (`<script type="module">` o archivos `.mjs` / `"type": "module"` en Node.js), puedes usar `await` directamente en el nivel superior del módulo sin envolverlo en una función `async`:

```javascript
// archivo: config.js (ES Module)
const res = await fetch("/config.json");
export const config = await res.json();
```

### 2. Error común: Loops secuenciales innecesarios vs. Paralelismo
Usar `await` dentro de un `for` o `for...of` cuando las peticiones son independientes las vuelve **secuenciales** (una espera a la anterior). Si son independientes, usa `Promise.all()` o `Promise.allSettled()`:

```javascript
// ❌ LENTO (Secuencial: 3s si cada una tarda 1s)
for (const id of [1, 2, 3]) {
    const user = await fetch(`/api/users/${id}`).then(r => r.json());
}

// ✅ RÁPIDO (Paralelo: ~1s en total)
const resultados = await Promise.allSettled(
    [1, 2, 3].map(id => fetch(`/api/users/${id}`).then(r => r.json()))
);
```

---

# Hoja de Trucos (Cheatsheet)

| Sintaxis / Patrón | Propósito | Ejemplo |
| :--- | :--- | :--- |
| `async function fn()` | Declara una función que siempre retorna una `Promise`. | `async function cargar() { return 42; }` |
| `await promesa` | Pausa la función `async` hasta resolver/rechazar. | `const data = await res.json();` |
| Top-level `await` | `await` en raíz de un ES Module (ES2022). | `const cfg = await loadConfig();` |
| `try / catch / finally` | Captura rechazos de `await` y ejecuta limpieza. | `try { await api(); } catch (e) { ... }` |
| `Promise.all([...])` | Agrega resultados (rechaza si una entrada rechaza). | `const [a, b] = await Promise.all([p1, p2]);` |
| `Promise.allSettled([...])` | Agrega estados individuales cuando todas las entradas se liquidan. | `const res = await Promise.allSettled([p1, p2]);` |
| `for await (const x of stream)` | Itera sobre iterables asíncronos (streams, paginación). | `for await (const chunk of body) { ... }` |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — Async y Await en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Promesas y errores.

Espera una promesa rechazada dentro de try en una función async.

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** El rechazo llega a catch. Comprueba qué ocurre si omites await y no retornas la promesa.


## Laboratorio reproducible sin dependencias externas

Selecciona éxito, pulsa Ejecutar async() y observa carga y finally. Repite con fallo y con dos ejecuciones rápidas. Solo la vigente actualiza el estado. Guarda el ejemplo como compras.js, ejecútalo en Node o consola; servicios y pagos ficticios, sin HTTP ni base de datos.

**Ayudas progresivas.** 1. Una función async devuelve una promesa. 2. Retorna la espera y usa await dentro de async. 3. Respeta las dependencias entre consultas; inicia juntas las independientes. 4. finally restablece la carga en éxito y fallo.

### Soluciones razonadas

```javascript
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));
async function usuarios() { return [{id: 42, nombre: "Ana"}]; }
async function carrito(id) {
    if (id !== 42) throw new Error("Usuario inexistente");
    return [{precio: 10, cantidad: 2}, {precio: 5, cantidad: 1}];
}
async function pagar(total, falla = false) {
    if (falla) throw new Error("Pago simulado rechazado");
    return {total, estado: "confirmado"};
}
async function comprar(falla = false) {
    let cargando = true;
    console.log("Cargando", cargando);
    try {
        const [usuario] = await usuarios();
        const productos = await carrito(usuario.id); // Depende del usuario.
        const total = productos.reduce((s, p) => s + p.precio * p.cantidad, 0);
        console.log(await pagar(total, falla));
    } catch (error) {
        console.log(error.message);
    } finally {
        cargando = false;
        console.log("Cargando", cargando);
    }
}
async function niveles() {
    await esperar(2000);
    console.log("Listo");
    console.log((await usuarios())[0].nombre);
    const resultados = await Promise.all([usuarios(), carrito(42), pagar(25)]);
    console.log(resultados.length);
    await comprar();
    await comprar(true);
}
niveles().catch(console.error);
```

**Resultado y explicación.** Listo, Ana, 3; carga true, confirmación con total 25, carga false; carga true, rechazo simulado, carga false. catch captura rechazos que se esperan en try, no rechazos de promesas olvidadas. Un return o throw en finally puede sustituir el resultado anterior; evita hacerlo para limpieza. Las muestras HTTP, archivos y clientes de base de datos previas son ampliaciones, no prerrequisitos.

**Evaluación.** Justifica usuario → carrito → pago, comprueba carga false en los dos caminos y predice qué cambia al olvidar await.

**Referencias:** [async function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function), [await](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await), [try...catch](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/try...catch).
