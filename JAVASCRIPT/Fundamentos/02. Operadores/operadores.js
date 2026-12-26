/**
 * GUÍA INTERACTIVA: OPERADORES EN JAVASCRIPT (ES2020+)
 * Propósito: comparar asignación, coerción, valores de respaldo y lectura opcional.
 * Dependencias: controles y paneles del documento del módulo; sin paquetes.
 */

"use strict"; // Hace explícitos fallos como asignar identificadores no declarados.

const liveConsole = document.getElementById("live-console"); // Acumula los diagnósticos visibles del laboratorio.

function registrar(mensaje, tipo = "ok") { // Unifica la salida y su estado visual; por defecto es informativo.
    const linea = document.createElement("div"); // Crea una entrada independiente para conservar el historial.
    linea.className = `log-line ${tipo}`; // Aplica el estado de la plantilla sin modificar el mensaje.
    linea.textContent = `> ${mensaje}`; // Muestra el contenido literalmente, sin interpretar marcado.
    liveConsole.append(linea); // Añade la salida sin reemplazar las anteriores.
    liveConsole.scrollTop = liveConsole.scrollHeight; // Lleva la vista al último diagnóstico.
    console.log(mensaje); // Permite contrastar el panel con DevTools.
}

// 1. Asignación compuesta
let valor = 10; // Estado reasignable que se conserva entre clics.
const outAcumulador = document.getElementById("out-acumulador"); // Recibe el resumen de la operación y su nuevo valor.

document.querySelectorAll("[data-op]").forEach((btn) => { // Cada botón declara la operación que demuestra.
    btn.addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
        const op = btn.dataset.op; // Selecciona el operador a partir del atributo de la interfaz.
        const previo = valor; // Conserva el dato anterior antes de modificarlo.
        let expresion = ""; // Guardará el texto de la expresión aplicada.

        // Cada rama usa el operador compuesto real; el cálculo cambia valor y el texto registra la entrada previa.
        if (op === "add") { valor += 5; expresion = `${previo} += 5`; }
        else if (op === "sub") { valor -= 3; expresion = `${previo} -= 3`; }
        else if (op === "mul") { valor *= 2; expresion = `${previo} *= 2`; }
        else if (op === "pow") { valor **= 2; expresion = `${previo} **= 2`; }
        else if (op === "mod") { valor %= 3; expresion = `${previo} %= 3`; }
        else { valor = 10; expresion = "Reset a 10"; } // El botón de reinicio restaura la base para repetir una prueba.

        outAcumulador.textContent = `Operación: ${expresion}\nValor actual: ${valor}`; // Actualiza el resultado observado.
        registrar(`Asignación (${expresion}) -> ${valor}`);
    });
});

// 2. Comparación == vs ===
const paresComparacion = { // Los casos conservan tipos distintos para mostrar cuándo hay coerción.
    "5_str5": { a: 5, b: "5", label: '5 y "5"' },
    "0_false": { a: 0, b: false, label: "0 y false" },
    "empty_0": { a: "", b: 0, label: '"" y 0' },
    "null_undef": { a: null, b: undefined, label: "null y undefined" },
    "5_5": { a: 5, b: 5, label: "5 y 5" }
};

document.getElementById("btn-comparar").addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
    const par = paresComparacion[document.getElementById("cmp-preset").value]; // Recupera datos tipados, no el texto de la opción.
    // eslint-disable-next-line eqeqeq
    const debil = par.a == par.b; // Se usa intencionalmente para contrastar la coerción.
    const estricta = par.a === par.b; // Compara sin convertir los operandos.

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-comparar").textContent =
        `Comparando ${par.label}:\n  ==  (débil):    ${debil}\n  === (estricta): ${estricta}`;
    registrar(`Comparar ${par.label} -> ==: ${debil}, ===: ${estricta}`, debil !== estricta ? "warn" : "ok");
});

// 3. || vs ??
const valoresNullish = { // Separa valores falsy válidos de ausencia real.
    "0": { v: 0, label: "0" },
    "empty": { v: "", label: '""' },
    "false": { v: false, label: "false" },
    "null": { v: null, label: "null" },
    "undefined": { v: undefined, label: "undefined" }
};

document.getElementById("btn-nullish").addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
    const item = valoresNullish[document.getElementById("nullish-input").value]; // Recupera número, cadena, booleano o ausencia reales.
    const conOr = item.v || 100; // Sustituye cualquier valor falsy.
    const conNullish = item.v ?? 100; // Sustituye únicamente null o undefined.

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-nullish").textContent =
        `Entrada: ${item.label}\n  entrada || 100 -> ${JSON.stringify(conOr)}\n  entrada ?? 100 -> ${JSON.stringify(conNullish)}`;
    registrar(`OR vs Nullish (${item.label}) -> ||: ${conOr}, ??: ${conNullish}`);
});

// 4. Optional Chaining ?.
function evaluarCadena(usuario, etiqueta) { // Aplica el mismo acceso a un objeto completo y uno sin perfil.
    const ciudad = usuario.perfil?.direccion?.ciudad ?? "Sin ciudad registrada"; // El acceso se detiene ante ausencia y usa respaldo.
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-chain").textContent =
        `${etiqueta}\nResultado seguro: "${ciudad}" (cero errores lanzados)`;
    registrar(`Optional Chaining (${etiqueta}) -> "${ciudad}"`);
}

document.getElementById("btn-chain-ok").addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
    evaluarCadena({ perfil: { direccion: { ciudad: "Bogotá" } } }, "Objeto completo");
});

document.getElementById("btn-chain-null").addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
    evaluarCadena({ perfil: null }, "Objeto con perfil: null");
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Ejecuta la comparación cuando el estudiante activa el control.
    liveConsole.replaceChildren(); // Borra solo el historial visual, no modifica el valor acumulado.
});

registrar("Laboratorio de Operadores listo."); // Señala que los controles ya están conectados.

