# GUÍA — El Objeto Date en JavaScript

> **Nivel:** Intermedio (M21).
> **Prerrequisitos:** M12 funciones, M14 cadenas y M16 objetos.
> **Objetivos:** representar instantes, distinguir zona local y UTC, diagnosticar fechas inválidas, formatear sin ambigüedad.
> **Objetivo:** Comprender el funcionamiento del objeto nativo `Date` en JavaScript, dominar sus métodos de extracción de tiempo y evitar las trampas clásicas de indexación y métodos obsoletos.

---

# ¿Qué es el Objeto Date?

El objeto **`Date`** es una herramienta nativa en JavaScript que permite trabajar con fechas y horas. Internamente, almacena un número entero (o NaN para una fecha inválida) que representa los milisegundos transcurridos desde el **1 de enero de 1970 a las 00:00:00 UTC** (conocido como *Unix Epoch*).

A diferencia de otros tipos de datos primitivos, para utilizar `Date` y acceder a sus métodos de lectura se utiliza una instancia, por ejemplo mediante `new Date()`. Las funciones estáticas Date.now(), Date.parse() y Date.UTC() no requieren instancia. Date() sin new devuelve una cadena de la fecha actual. Una vez creado el objeto, podemos extraer el año, mes, día, hora, minutos y segundos mediante métodos específicos (*getters*).

---

# Sintaxis básica y anatomía de métodos

Para extraer fragmentos específicos de una fecha, primero creamos la instancia y luego invocamos los métodos correspondientes:

```javascript
const ahora = new Date();
```

### 🔍 Desglose de los métodos de extracción (Getters):
1. **`getDate()`:** Devuelve el día del mes en formato numérico (`1` al `31`).
2. **`getDay()`:** Devuelve el día de la semana (`0` para Domingo hasta `6` para Sábado). *(Nota: En apuntes suele confundirse con `getDays()`, pero en JS es singular).*
3. **`getMonth()`:** Devuelve el mes del año indexado desde cero (`0` para Enero hasta `11` para Diciembre).
4. **`getFullYear()`:** Devuelve el año numérico completo (ej. `2026`), que no tiene longitud fija. *(Reemplaza al antiguo y obsoleto `getYear()`).*
5. **`getHours()`:** Devuelve la hora en formato militar de 24 horas (`0` a `23`).
6. **`getMinutes()`:** Devuelve los minutos actuales (`0` a `59`).
7. **`getSeconds()`:** Devuelve los segundos actuales (`0` a `59`).

---

# Extracción y formateo práctico

Al combinar estos métodos podemos desglosar cualquier marca temporal en variables legibles para mostrarlas en la interfaz de usuario o guardarlas en registros:

```javascript
const fechaActual = new Date();

const diaMes = fechaActual.getDate();
const mes = fechaActual.getMonth() + 1; // Se suma 1 porque Enero es 0
const anio = fechaActual.getFullYear();

const horas = fechaActual.getHours();
const minutos = fechaActual.getMinutes();
const segundos = fechaActual.getSeconds();

console.log(`Fecha: ${diaMes}/${mes}/${anio} - Hora: ${horas}:${minutos}:${segundos}`);
```

---

# Comparativa: Código con trampas vs. Estándar moderno

En apuntes antiguos pueden aparecer `getDays()` y `getYear()`. Es fundamental conocer la diferencia entre lo que suele aparecer en apuntes antiguos y cómo lo ejecuta realmente el motor de JavaScript moderno:

### Enfoque propenso a errores / Obsoleto (`getYear` y `getDays`)
```javascript
const fecha = new Date("2026-10-29T14:30:00");

// ❌ ERROR: getDays() en plural no existe, lanzará TypeError
// const diaSemana = fecha.getDays(); 

// ⚠️ OBSOLETO: getYear() resta 1900 al año actual (Efecto Y2K)
const anioIncorrecto = fecha.getYear(); // Devuelve 126 en lugar de 2026

// ⚠️ CONFUSO: getMonth() sin sumar 1 muestra Octubre como mes 9
const mesCrudo = fecha.getMonth(); // Devuelve 9
```

### Estándar moderno y seguro (`getFullYear` y `getDay`)
```javascript
const fecha = new Date("2026-10-29T14:30:00");

// ✅ CORRECTO: En singular, devuelve de 0 (Dom) a 6 (Sáb)
const diaSemana = fecha.getDay(); 

// ✅ CORRECTO: Devuelve el año completo de 4 dígitos
const anioCorrecto = fecha.getFullYear(); // Devuelve 2026

// ✅ CORRECTO: Ajustado para lectura humana (1 a 12)
const mesReal = fecha.getMonth() + 1; // Devuelve 10
```

---

# Analogía del mundo real: El Reloj Astronómico de pared 🕰️

Imagina que tienes un reloj mecánico antiguo con múltiples esferas e indicadores en tu pared:

```
1. La instancia (new Date()) es como tomar una fotografía instantánea del reloj en este preciso milisegundo; las agujas en la foto quedan congeladas hasta modificar el objeto con un método setter como setHours.
2. Llamar a getHours(), getMinutes() o getSeconds() es simplemente mirar la aguja de las horas, los minutos o el segundero dentro de esa foto.
3. Llamar a getMonth() o getDay() es mirar las rueditas del calendario que empiezan a contar desde la posición 0 en lugar de la posición 1.
```

---

# Diagrama de flujo de extracción

```
                     [ new Date() ]
               (Instancia de Tiempo Actual)
                            │
       ┌────────────────────┼────────────────────┐
       ▼                    ▼                    ▼
[ Calendario ]      [ Día de Semana ]       [ Reloj 24h ]
 ├─ getDate() (1-31)  └─ getDay() (0-6)      ├─ getHours() (0-23)
 ├─ getMonth() (0-11)                        ├─ getMinutes() (0-59)
 └─ getFullYear() (YYYY)                     └─ getSeconds() (0-59)
```

---

# Buenas prácticas

✅ **Usa siempre `getFullYear()` en lugar de `getYear()`:** `getYear()` es un método heredado de los años 90 que devuelve el año actual menos 1900 (para el año 2026 devuelve `126`). Está oficialmente desaprobado (*deprecated*).

✅ **Usa `padStart(2, "0")` al construir relojes digitales:** Los métodos como `getMinutes()` o `getSeconds()` devuelven números simples (ej. `5` en lugar de `05`). Formatearlos garantiza que un reloj se vea como `14:05:09` y no como `14:5:9`.

```javascript
const min = String(new Date().getMinutes()).padStart(2, "0");
```

✅ **Apóyate en arreglos para nombrar meses y días:** Como `getDay()` y `getMonth()` empiezan en `0`, coinciden exactamente con los índices de un Array en JavaScript.

```javascript
const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const hoyNombre = dias[new Date().getDay()];
```

---

# Errores comunes

### ❌ Confundir `getDate()` con `getDay()` (o escribir `getDays()`)
Es el tropiezo número uno en entrevistas y pruebas técnicas:
* **`getDate()`** te da el número del calendario (ej. `29` de octubre).
* **`getDay()`** (sin "s" al final) te da el día de la semana (`0` al `6`).
* **`getDays()`** (con "s") no existe en el estándar de JavaScript y rompe el programa con un `TypeError`.

```javascript
const hoy = new Date();
// ❌ INCORRECTO: Intentar obtener el día del mes con getDay()
console.log(`Hoy es el día ${hoy.getDay()} del mes`); // Imprime un número del 0 al 6
```

### ❌ Olvidar que `getMonth()` empieza en 0
En JavaScript los meses van del `0` (Enero) al `11` (Diciembre). Si muestras el resultado directamente al usuario sin sumarle `1`, el mes estará desfasado.

```javascript
// ❌ INCORRECTO: En diciembre imprimirá "Mes: 11"
console.log("Mes: " + new Date(2026, 11, 25).getMonth());
```

---

# Ejercicios

## Nivel 1
Crea una instancia de la fecha actual guardada en una constante `hoy`. Extrae el día del mes, el mes (ajustado del 1 al 12) y el año completo de 4 dígitos, e imprime en consola una cadena con el formato `"DD/MM/YYYY"`.

## Nivel 2
Escribe una función llamada `obtenerNombreDia` que reciba un objeto `Date` como parámetro. Utilizando el método `getDay()` y un arreglo con los días de la semana, la función debe retornar el nombre del día en español (teniendo en cuenta que `0` es `"Domingo"`).

## Nivel 3
Crea una función flecha llamada `relojDigital` que tome la hora actual del sistema (`getHours()`, `getMinutes()`, `getSeconds()`) y devuelva un string con el formato exacto `"HH:MM:SS"`, asegurándote de que los números menores a 10 lleven un cero a la izquierda (por ejemplo, `"08:05:09"`).

---

# Solucionario paso a paso

### Solución Nivel 1
```javascript
const hoy = new Date();

const dia = hoy.getDate();
const mes = hoy.getMonth() + 1; // Sumamos 1 porque enero es 0
const anio = hoy.getFullYear(); // Evitamos getYear() para obtener los 4 dígitos

const fechaFormateada = `${String(dia).padStart(2, "0")}/${String(mes).padStart(2, "0")}/${String(anio).padStart(4, "0")}`;
console.log(fechaFormateada);
```
> **Nota clave:** Usamos `getFullYear()` para evitar el problema del año de 2/3 dígitos de `getYear()`, sumamos `1` al resultado de `getMonth()` y usamos padStart para el formato solicitado (años 0000–9999).

### Solución Nivel 2
```javascript
function obtenerNombreDia(fecha) {
    // El índice 0 corresponde obligatoriamente a Domingo
    const diasSemana = [
        "Domingo", 
        "Lunes", 
        "Martes", 
        "Miércoles", 
        "Jueves", 
        "Viernes", 
        "Sábado"
    ];
    
    if (!Number.isFinite(fecha.getTime())) return "Fecha inválida";
    const indiceDia = fecha.getDay();
    return diasSemana[indiceDia];
}

// Prueba:
const miFecha = new Date();
console.log("Hoy es:", obtenerNombreDia(miFecha));
```
> **Nota clave:** Como `getDay()` retorna valores de `0` a `6`, encaja de forma nativa con los índices de un Array sin necesidad de restar ni sumar nada.

### Solución Nivel 3
```javascript
const relojDigital = () => {
    const ahora = new Date();
    
    const horas = String(ahora.getHours()).padStart(2, "0");
    const minutos = String(ahora.getMinutes()).padStart(2, "0");
    const segundos = String(ahora.getSeconds()).padStart(2, "0");
    
    return `${horas}:${minutos}:${segundos}`;
};

console.log(relojDigital()); // Ejemplo de salida: "14:05:09"
```
> **Nota clave:** Convertimos cada número a `String` para poder aplicar el método `.padStart(2, "0")`, el cual rellena con un `"0"` a la izquierda si el texto mide menos de 2 caracteres.

---

# Resumen

* **El objeto `Date`** requiere instanciarse con `new Date()` para poder invocar sus métodos de extracción de fecha y hora.
* **Cuidado con los nombres de métodos:** en JavaScript real se escribe **`getDay()`** (en singular, no `getDays()`) para el día de la semana, y se debe usar **`getFullYear()`** en lugar del obsoleto `getYear()`.
* **Atención a la indexación en cero:** tanto `getMonth()` (`0-11`) como `getDay()` (`0-6`) comienzan a contar desde cero, mientras que `getDate()` (`1-31`) empieza desde uno.


---

# Conceptos Complementarios: Formateo Moderno con `Intl.DateTimeFormat` y `Date.now()`

### 1. Formateo Internacional Elegante (`Intl.DateTimeFormat`)
En lugar de concatenar manualmente meses y días, la API nativa `Intl` formatea fechas según idioma y zona horaria:
```javascript
const fecha = new Date();
const formato = new Intl.DateTimeFormat("es-CO", {
    dateStyle: "full",
    timeStyle: "short"
}).format(fecha);
console.log(formato); // Ej: "jueves, 19 de noviembre de 2026, 7:20 p. m."
```

### 2. Timestamps rápidos con `Date.now()`
Date.now() devuelve la marca temporal actual en milisegundos. Para medir duración en navegador, performance.now() es un reloj monotónico preferible (adelanto M60); el reloj civil puede ajustarse.

### 3. El futuro moderno: la API `Temporal`
Aunque `Date` ha sido el estándar desde 1995, presenta problemas históricos bien conocidos: es **mutable** (métodos como `setHours()` alteran la instancia original), los meses empiezan en `0`, y su soporte de zonas horarias es limitado.  
Para resolverlo, el estándar ECMAScript introduce la API **`Temporal`** (sucesora moderna de `Date`), que ofrece:
* **Inmutabilidad total:** Cada operación devuelve un nuevo objeto sin modificar el original.
* **Meses humanos (`1` a `12`):** Enero es `1` y Diciembre es `12`.
* **Zonas horarias IANA nativas:** Soporte de primera clase para `Temporal.ZonedDateTime`, `Temporal.PlainDate` y `Temporal.Instant`.

```javascript
// Ejemplo conceptual de Temporal (en navegadores modernos / polyfill @js-temporal/polyfill)
if (typeof Temporal !== "undefined") {
    const hoy = Temporal.Now.plainDateISO();
    const enUnaSemana = hoy.add({ days: 7 }); // No muta 'hoy'
    console.log(hoy.toString(), "->", enUnaSemana.toString());
}
```

---

# Hoja de Trucos (Cheatsheet)

| Método / API | Retorno / Rango | Uso Principal |
| :--- | :--- | :--- |
| `new Date()` | Objeto `Date` | Fecha y hora actual del sistema |
| `getFullYear()` | Número (4 dígitos) | Año completo (ej. `2026`) |
| `getMonth()` | `0` a `11` | Mes (sumar `+1` al mostrarlo) |
| `getDate()` / `getDay()` | `1..31` / `0..6` | Día del mes / Día de la semana (`0` = Domingo) |
| `getHours() / Minutes() / Seconds()` | `0..23` / `0..59` | Componentes de hora |
| `Date.now()` | Número (ms) | Milisegundos desde 1 de enero de 1970 |
| `Intl.DateTimeFormat` | String formateado | Formateo localizado por idioma y zona horaria |
| `Temporal` (Estándar moderno) | Objetos inmutables | Sucesor moderno de `Date` para fechas y zonas horarias |

## Referencias oficiales

- **MDN Web Docs — JavaScript / Web APIs:** documentación oficial de referencia para GUÍA — El Objeto Date en JavaScript (<https://developer.mozilla.org/es/docs/Web/JavaScript> y <https://developer.mozilla.org/es/docs/Web/API>).
- **Especificación ECMAScript / WHATWG:** comportamiento estándar del lenguaje y APIs del navegador.

## Práctica de diagnóstico

**Prerrequisitos.** Tipos numéricos.

Construye new Date(2024, 1, 29) y consulta getMonth().

Antes de consultar la respuesta, anota tu predicción y contrástala con el resultado. Cambia una condición y explica cómo afectaría a tu proyecto.

**Resultado esperado.** Devuelve 1 para febrero. El mes empieza en cero.


## Instante, fecha civil y zona horaria

Un Date no conserva la zona IANA ni el texto original; guarda un instante. Los getters locales usan la zona del entorno, y los getters UTC interpretan ese mismo número en UTC. Una fecha ISO sin hora como "2026-01-01" se interpreta a medianoche UTC; una fecha con hora sin offset se interpreta localmente. Un sufijo Z significa UTC; +HH:MM o -HH:MM indica un desplazamiento explícito. Para una fecha civil de cumpleaños, conserva la fecha de calendario o componentes locales, no la conviertas implícitamente a un instante. Para mostrar en una zona concreta, Intl.DateTimeFormat admite timeZone.

Date acepta también componentes fuera del rango y los normaliza: new Date(2024, 1, 30) cae en marzo. Una cadena no interpretable produce Invalid Date; getTime() devuelve NaN y toISOString() lanza RangeError. Comprueba calendario explícitamente al validar una fecha civil. Temporal queda como consulta opcional con detección de disponibilidad; no es dependencia del curso.

## Laboratorio paso a paso: valida y formatea

1. En una consola local copia el bloque siguiente, pero predice primero las salidas para febrero de 2024 y 2025.
2. Compara el timestamp del mismo instante expresado con Z y -05:00.
3. Obtén la fecha local y UTC: cambia el ambiente de zona horaria en DevTools como ampliación, sin modificar el código.
4. Reto: muestra DD/MM/YYYY para los días y meses de un dígito y diagnostica 30/02, un mes fuera de rango y una cadena inválida.
5. No dependas de la hora del día del sistema para exigir un valor fijo; usa una fecha de prueba.

### Pistas progresivas

1. Concepto: los meses del constructor de componentes empiezan en cero y JavaScript puede normalizar fechas.
2. Herramienta: Number.isInteger, Date, getTime/getFullYear/getMonth/getDate, padStart.
3. Procedimiento: restringe el rango, construye con componentes, comprueba que los componentes obtenidos sean los iniciales.
4. Contrasta con la solución.

### Solución razonada

```javascript
function formatearFechaCivil(anio, mes, dia) {
    // Este ejercicio admite años 1000–9999, meses civiles 1–12 y días 1–31.
    if (![anio, mes, dia].every(Number.isInteger) ||
        anio < 1000 || anio > 9999 || mes < 1 || mes > 12 || dia < 1 || dia > 31) return null;
    const fecha = new Date(anio, mes - 1, dia); // Zona local, no cadena UTC.
    if (!Number.isFinite(fecha.getTime()) ||
        fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 ||
        fecha.getDate() !== dia) return null; // Detecta normalización de días inexistentes.
    return String(dia).padStart(2, "0") + "/" + String(mes).padStart(2, "0") + "/" + anio;
}
console.log(formatearFechaCivil(2024, 2, 9)); // 09/02/2024
console.log(formatearFechaCivil(2024, 2, 29)); // 29/02/2024
console.log(formatearFechaCivil(2025, 2, 29)); // null
console.log(formatearFechaCivil(2024, 2, 30)); // null
console.log(new Date("2026-01-01T05:00:00Z").getTime() === new Date("2026-01-01T00:00:00-05:00").getTime()); // true
console.log(new Date("2026-01-01").getUTCHours(), Number.isNaN(new Date("no-fecha").getTime())); // 0 true
```

Alternativa válida: validar el calendario mediante UTC explícito o mantener fecha civil como texto ISO tras validación; no adoptar una librería si las funciones nativas bastan. Los ejemplos usan fechas normales del entorno local. Casos históricos con cambios de zona que omiten un día pueden requerir representar fecha civil sin Date.

**Evaluación:** predice getMonth y getDay; explica por qué dos cadenas de offset pueden referir el mismo instante; distingue Invalid Date de normalización de un día inexistente; justifica por qué un reloj requiere crear/actualizar instancias periódicamente. Comprueba la salida sin depender de la zona de un servidor.

Referencias específicas: [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date), [Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat), [Date.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse).
