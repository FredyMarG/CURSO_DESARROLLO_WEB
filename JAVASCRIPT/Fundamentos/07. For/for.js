/**
 * GUÍA INTERACTIVA: FOR, FOR...OF, FOR...IN Y LABELS
 */

"use strict"; // Activa el modo estricto de JavaScript

const liveConsole = document.getElementById("live-console"); // Región de registro de experimentos.

function registrar(mensaje, tipo = "ok") { // Añade un mensaje y su estado al registro del laboratorio.
    const linea = document.createElement("div"); // Crea una línea independiente para el mensaje.
    linea.className = `log-line ${tipo}`;
    linea.textContent = `> ${mensaje}`; // Inserta texto literal, no HTML.
    liveConsole.append(linea);
    liveConsole.scrollTop = liveConsole.scrollHeight; // Mantiene visible la última salida.
    console.log(mensaje); // Imprime salida en consola
}

// 1. for clásico
document.getElementById("btn-tabla").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const base = Number(document.getElementById("input-tabla-num").value); // Lee la base; el vacío produce 0, fuera del rango.
    if (!Number.isInteger(base) || base < 1 || base > 20) {
        document.getElementById("out-tabla").textContent = "Introduce un número entero entre 1 y 20.";
        registrar("Base de tabla inválida.", "warn");
        return; // No presenta una tabla que el estudiante no pidió.
    }
    const lineas = []; // Cada vuelta agrega una línea de la tabla.
    for (let i = 1; i <= 5; i++) { // Itera sobre elementos o rango
        lineas.push(`${base} x ${i} = ${base * i}`);
    }
    document.getElementById("out-tabla").textContent = lineas.join("\n"); // Actualiza contenido en el DOM
    registrar(`Tabla del ${base} generada con bucle for.`);
});

// 2. for...of vs for...in vs Object.entries
const animales = ["gato", "perro", "loro"]; // Datos compartidos para los experimentos de enumeración.

document.getElementById("btn-for-of").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const pasos = []; // Registra los pares que devuelve el recorrido seleccionado.
    for (const [indice, animal] of animales.entries()) { // Itera sobre elementos o rango
        pasos.push(`[${indice}] => "${animal}"`);
    }
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-for-comp").textContent =
        `for...of con .entries() (Valores reales):\n${pasos.join("\n")}`;
    registrar("for...of ejecutado sobre array de animales.");
});

document.getElementById("btn-for-in").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const copia = [...animales]; // Copia superficial para no añadir propiedades al original.
    copia.extra = "propiedad_ajena"; // Demostración de por qué evitar for...in en arrays
    const pasos = []; // Registra los pares que devuelve el recorrido seleccionado.
    for (const clave in copia) { // Itera sobre elementos o rango
        pasos.push(`clave "${clave}" => ${copia[clave]}`);
    }
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-for-comp").textContent =
        `for...in (⚠️ incluye propiedades extra en arrays):\n${pasos.join("\n")}`;
    registrar("for...in capturó índices como strings + propiedad extra.", "warn");
});

document.getElementById("btn-entries").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const perfil = { nombre: "Carlos", nivel: "Junior", activo: true }; // Ejemplo de objeto con claves propias enumerables.
    const pasos = []; // Registra los pares que devuelve el recorrido seleccionado.
    for (const [clave, valor] of Object.entries(perfil)) { // Itera sobre elementos o rango
        pasos.push(`${clave}: ${valor}`);
    }
    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-for-comp").textContent =
        `Object.entries(perfil) + for...of (Recomendado para objetos):\n${pasos.join("\n")}`;
    registrar("Object.entries() + for...of ejecutado sobre objeto.");
});

// 3. Labels en bucles anidados
const grupos = [
    ["pedro", "marcelo"],
    ["maria", "josefa", "roberta"],
    ["josefina", "lucas"]
];

document.getElementById("btn-label").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const objetivo = document.getElementById("input-buscar-label").value.trim().toLowerCase(); // Normaliza búsqueda sin distinguir mayúsculas.
    const visitados = []; // Guarda el recorrido exacto para demostrar dónde termina.
    let encontrado = false; // Cambia solo cuando se encuentra un nombre igual al objetivo.

    bucleExterno:
    for (let i = 0; i < grupos.length; i++) { // Itera sobre elementos o rango
        for (let j = 0; j < grupos[i].length; j++) { // Itera sobre elementos o rango
            const actual = grupos[i][j]; // Selecciona el valor de la fila i y posición j.
            visitados.push(`[${i}][${j}] ${actual}`);
            if (actual === objetivo) { // Evalúa condición lógica
                encontrado = true;
                break bucleExterno;
            }
        }
    }

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-label").textContent =
        `Buscando "${objetivo}": ${encontrado ? "✅ ENCONTRADO (break bucleExterno)" : "❌ No existe"}\nRecorrido:\n${visitados.join(" -> ")}`;
    registrar(`Búsqueda con label ("${objetivo}"): ${encontrado ? "encontrado" : "no encontrado"}`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren();
});

registrar("Laboratorio de For y Labels listo.");

