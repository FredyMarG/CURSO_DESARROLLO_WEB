/**
 * GUÍA INTERACTIVA: VARIABLES, SCOPE Y TIPOS DE DATOS (ES2023+)
 * Demuestra declaración, tipos primitivos/referencia, TDZ y validación sin alert/prompt.
 */

"use strict"; // Activa el modo estricto de JavaScript

// Obtiene la referencia DOM (liveConsole) para leer o actualizar su estado en la interfaz.
const liveConsole = document.getElementById("live-console");

/**
 * Registra un mensaje tanto en el panel visual del DOM como en la consola real del navegador.
 */
function registrar(mensaje, tipo = "normal") {
    // Crea dinámicamente un elemento DOM en linea para insertarlo sin inyectar HTML inseguro.
    const linea = document.createElement("div");
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Actualiza contenido en el DOM
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight;

    // Comprueba la igualdad estricta (tipo === "err") console.error(mensaje) evitando coerciones implícitas.
    if (tipo === "err") console.error(mensaje);
    else if (tipo === "warn") console.warn(mensaje); // Evalúa condición alternativa
    else console.log(mensaje); // Rama alternativa
}

console.log("%c--- LABORATORIO INTERACTIVO: VARIABLES ---", "color: #3b82f6; font-weight: bold;"); // Imprime salida en consola

// 1. Inspector de typeof y comprobaciones seguras
const muestras = {
    string: { valor: "Hola JS", etiqueta: '"Hola JS"' },
    number: { valor: 42, etiqueta: "42" },
    bigint: { valor: 9007199254740995n, etiqueta: "9007199254740995n" },
    boolean: { valor: true, etiqueta: "true" },
    undefined: { valor: undefined, etiqueta: "undefined" },
    null: { valor: null, etiqueta: "null" },
    nan: { valor: NaN, etiqueta: "NaN" },
    array: { valor: [1, 2, 3], etiqueta: "[1, 2, 3]" },
    symbol: { valor: Symbol("id"), etiqueta: 'Symbol("id")' }
};

document.getElementById("btn-inspeccionar").addEventListener("click", () => {
    // Obtiene la referencia DOM (clave) para leer o actualizar su estado en la interfaz.
    const clave = document.getElementById("preset-tipo").value;
    // Asigna a { valor, etiqueta } el resultado de muestras[clave] para su uso en Variables, scope y tipos.
    const { valor, etiqueta } = muestras[clave];
    // Asigna a tipo el resultado de typeof valor para su uso en Variables, scope y tipos.
    const tipo = typeof valor;

    // Inicializa notaExtra con el valor "Comportamiento estándar." (estado reasignable) en Variables, scope y tipos.
    let notaExtra = "Comportamiento estándar.";
    // Comprueba la igualdad estricta (valor === null) evitando coerciones implícitas.
    if (valor === null) notaExtra = "⚠️ typeof null devuelve 'object' por un bug histórico de 1995. Valida con valor === null.";
    else if (Array.isArray(valor)) notaExtra = "⚠️ typeof [] devuelve 'object'. Valida siempre con Array.isArray(valor)."; // Evalúa condición alternativa
    else if (Number.isNaN(valor)) notaExtra = "⚠️ typeof NaN devuelve 'number'. Valida con Number.isNaN(valor)."; // Evalúa condición alternativa

    // Inicializa salida con el valor `Valor: ${etiqueta}\ntypeof: "${tipo}"\nArray.isArray: ${Array.isArray(valor)}\nNumber.isNaN: ${Number.isNaN(valor)}\n\n${notaExtra}` (referencia inmutable) en Variables, scope y tipos.
    const salida = `Valor: ${etiqueta}\ntypeof: "${tipo}"\nArray.isArray: ${Array.isArray(valor)}\nNumber.isNaN: ${Number.isNaN(valor)}\n\n${notaExtra}`;
    document.getElementById("out-tipo").textContent = salida; // Actualiza contenido en el DOM
    registrar(`typeof ${etiqueta} -> "${tipo}"`, tipo === "object" ? "warn" : "ok");
});

// 2. Conversión segura de inputs del DOM
document.getElementById("btn-calcular").addEventListener("click", () => {
    // Obtiene la referencia DOM (nombre) para leer o actualizar su estado en la interfaz.
    const nombre = document.getElementById("input-nombre").value.trim() || "Estudiante";
    // Obtiene la referencia DOM (entrada) para leer o actualizar su estado en la interfaz.
    const entrada = document.getElementById("input-numero").value.trim();
    // Obtiene la referencia DOM (out) para leer o actualizar su estado en la interfaz.
    const out = document.getElementById("out-calculo");

    // Comprueba la igualdad estricta (entrada === "") evitando coerciones implícitas.
    if (entrada === "") {
        out.textContent = "❌ Por favor ingresa un número."; // Actualiza contenido en el DOM
        registrar("Entrada vacía al calcular cuadrado.", "err");
        // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
        return;
    }

    // Asigna a numero el resultado de Number(entrada) para su uso en Variables, scope y tipos.
    const numero = Number(entrada);
    // Evalúa la condición (Number.isNaN(numero) || !Number.isFinite(numero) para decidir la rama de ejecución.
    if (Number.isNaN(numero) || !Number.isFinite(numero)) {
        out.textContent = `❌ "${entrada}" es de tipo string y no se pudo convertir a un número válido.`; // Actualiza contenido en el DOM
        registrar(`Conversión fallida para "${entrada}"`, "err");
        // Finaliza anticipadamente la función actual sin continuar con el resto del bloque.
        return;
    }

    // Asigna a resultado el resultado de numero ** 2 para su uso en Variables, scope y tipos.
    const resultado = numero ** 2;
    out.textContent = `Hola ${nombre} 👋\nEntrada original: "${entrada}" (string)\nConvertido: ${numero} (number)\nResultado (${numero}²): ${resultado}`; // Actualiza contenido en el DOM
    registrar(`Hola ${nombre}: ${numero}² = ${resultado}`, "ok");
});

// 3. Scope de Bloque y TDZ
document.getElementById("btn-scope-block").addEventListener("click", () => {
    // Inicializa mensaje con el valor "" (estado reasignable) en Variables, scope y tipos.
    let mensaje = "";
    // Evalúa la condición (true) para decidir la rama de ejecución.
    if (true) {
        // Inicializa filtrada con el valor "Soy var (me escapo del bloque if)" (estado reasignable) en Variables, scope y tipos.
        var filtrada = "Soy var (me escapo del bloque if)";
        // Inicializa privada con el valor "Soy let (solo vivo dentro del if)" (estado reasignable) en Variables, scope y tipos.
        let privada = "Soy let (solo vivo dentro del if)";
        mensaje += `Dentro del bloque:\n  var filtrada = "${filtrada}"\n  let privada = "${privada}"\n\n`;
    }
    mensaje += `Fuera del bloque:\n  filtrada -> "${filtrada}" (✅ accesible)\n  privada -> ReferenceError (❌ protegida por scope de bloque)`;
    document.getElementById("out-scope").textContent = mensaje; // Actualiza contenido en el DOM
    registrar("Scope comprobado: 'var' se filtró fuera del bloque if; 'let' quedó encapsulada.", "warn");
});

document.getElementById("btn-tdz").addEventListener("click", () => {
    try { // Inicia bloque protegido contra errores
        // Simulamos la lectura antes de inicializar dentro de un bloque aislado
        (() => {
            // @ts-ignore - demostración intencional de TDZ
            console.log(temporal); // Imprime salida en consola
            // Inicializa temporal con el valor 100 (estado reasignable) en Variables, scope y tipos.
            let temporal = 100;
        })();
    } catch (error) {
        // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
        document.getElementById("out-scope").textContent =
            `TDZ activada al leer 'let temporal' antes de su declaración:\n${error.name}: ${error.message}`;
        registrar(`TDZ capturada: ${error.name} - ${error.message}`, "err");
    }
});

// 4. Valor vs Referencia
document.getElementById("btn-ref-compartida").addEventListener("click", () => {
    // Constante original: construye el objeto de configuración o estado para Variables, scope y tipos.
    const original = { nombre: "Ana", rol: "Junior" };
    const copiaPorReferencia = original; // Apuntan al mismo objeto
    copiaPorReferencia.rol = "Senior";

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById("out-ref").textContent =
        `Al usar '=' ambos apuntan al mismo objeto:\noriginal.rol = "${original.rol}" ⚠️ (cambió también)\ncopia.rol = "${copiaPorReferencia.rol}"`;
    registrar("Referencia compartida: mutar la copia afectó al objeto original.", "warn");
});

document.getElementById("btn-ref-clon").addEventListener("click", () => {
    // Constante original: construye el objeto de configuración o estado para Variables, scope y tipos.
    const original = { nombre: "Ana", rol: "Junior" };
    // Asigna a clonReal el resultado de structuredClone(original) para su uso en Variables, scope y tipos.
    const clonReal = structuredClone(original);
    clonReal.rol = "Senior";

    // Actualiza el texto visible mediante textContent para evitar interpretación de HTML (prevención XSS).
    document.getElementById("out-ref").textContent =
        `Al usar structuredClone():\noriginal.rol = "${original.rol}" ✅ (intacto)\nclonReal.rol = "${clonReal.rol}"`;
    registrar("structuredClone(): copia independiente sin mutar el original.", "ok");
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => {
    liveConsole.replaceChildren();
});

registrar("Laboratorio de Variables listo. Interactúa con las tarjetas.", "ok");
