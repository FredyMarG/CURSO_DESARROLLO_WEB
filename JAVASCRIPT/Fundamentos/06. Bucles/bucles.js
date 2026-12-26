/**
 * GUÍA INTERACTIVA: BUCLES WHILE, DO...WHILE, BREAK Y CONTINUE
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

// 1. while vs do...while
document.getElementById("btn-while-cmp").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const entrada = document.getElementById("input-limite-while").value.trim(); // Conserva la diferencia entre vacío y cero.
    const limite = Number(entrada);
    if (entrada === "" || !Number.isInteger(limite) || limite < 0 || limite > 10) {
        document.getElementById("out-while-cmp").textContent = "Introduce un límite entero entre 0 y 10.";
        registrar("Límite de iteraciones inválido.", "warn");
        return; // Evita mostrar un recorrido distinto del solicitado.
    }

    const pasosWhile = []; // Guarda las vueltas efectivamente ejecutadas por while.
    let i = 0; // Primer contador; se comprueba antes de entrar al cuerpo.
    while (i < limite) { // Ejecuta bucle mientras se cumpla la condición
        pasosWhile.push(i);
        i++;
    }

    const pasosDo = []; // Guarda las vueltas ejecutadas por do...while.
    let j = 0; // Segundo contador; el cuerpo se ejecuta antes de comprobarlo.
    do {
        pasosDo.push(j);
        j++;
    } while (j < limite);

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-while-cmp").textContent =
        `Límite: ${limite}\nwhile:      ${JSON.stringify(pasosWhile)} (${pasosWhile.length} ejecuciones)\ndo...while: ${JSON.stringify(pasosDo)} (${pasosDo.length} ejecuciones)`;
    registrar(`while vs do...while con límite=${limite} -> while: ${pasosWhile.length}, do...while: ${pasosDo.length}`);
});

// 2. break y continue
document.getElementById("btn-flow").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const skip = Number(document.getElementById("input-skip").value); // Vuelta que se omite.
    const stop = Number(document.getElementById("input-stop").value); // Vuelta que detiene el bucle.
    if (!Number.isInteger(skip) || skip < 1 || skip > 10 || !Number.isInteger(stop) || stop < 1 || stop > 10) {
        document.getElementById("out-flow").textContent = "Introduce dos números enteros entre 1 y 10.";
        registrar("Salto o parada inválidos.", "warn");
        return; // Un campo vacío se convierte en 0, que no pertenece al rango.
    }

    const resultado = []; // Guarda solo los números no omitidos y la marca de parada.
    let n = 0; // El recorrido incrementa antes de comprobar salto y parada.
    while (n < 10) { // Ejecuta bucle mientras se cumpla la condición
        n++;
        if (n === skip) continue; // Omite el número, incluso si también coincide con stop.
        if (n === stop) { // Solo llega aquí si la vuelta no fue omitida.
            resultado.push(`[BREAK en ${n}]`);
            break;
        }
        resultado.push(n);
    }

    document.getElementById("out-flow").textContent = `Salida: ${resultado.join(" → ")}`; // Actualiza contenido en el DOM
    registrar(`Secuencia (skip=${skip}, stop=${stop}): ${resultado.join(", ")}`);
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren();
});

registrar("Laboratorio de Bucles (while / do...while) listo.");

