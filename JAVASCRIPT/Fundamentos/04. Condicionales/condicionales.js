/**
 * Guía interactiva de condicionales: clasifica hora, roles, coerción y guardas.
 * Depende de los controles HTML del módulo; no usa red ni persiste datos.
 */

"use strict"; // Activa el modo estricto de JavaScript

const liveConsole = document.getElementById("live-console"); // Panel local que conserva los resultados.

function registrar(mensaje, tipo = "ok") { // Registra un resultado con el estilo de estado indicado.
    const linea = document.createElement("div"); // Crea una fila sin reemplazar las anteriores.
    linea.className = `log-line ${tipo}`; // Aplica el estado del registro.
    linea.textContent = `> ${mensaje}`; // Inserta texto literal, no marcado HTML.
    liveConsole.append(linea); // Añade el diagnóstico al final.
    liveConsole.scrollTop = liveConsole.scrollHeight; // Mantiene visible la última salida.
    console.log(mensaje); // Imprime salida en consola
}

// 1. if / else if / else + Ternario
document.getElementById("btn-eval-hora").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const texto = document.getElementById("input-hora").value; // Conserva la ausencia antes de convertir.
    const hora = Number(texto); // Convierte la entrada completa, no un prefijo.
    const out = document.getElementById("out-hora"); // Región viva de la decisión.

    if (texto.trim() === "" || !Number.isInteger(hora) || hora < 0 || hora > 23) { // Rechaza ausencia y horas fuera del intervalo entero.
        out.textContent = "❌ Ingresa una hora entera válida entre 0 y 23."; // Actualiza contenido en el DOM
        registrar("Hora inválida (entero 0-23).", "err");
        return; // Retorna el resultado de la función
    }

    let saludo = ""; // Recibe una única de las tres ramas.
    if (hora < 12) saludo = "Buenos días ☀️"; // 0 a 11.
    else if (hora <= 18) saludo = "Buenas tardes 🌤️"; // 12 a 18 inclusive.
    else saludo = "Buenas noches 🌙"; // 19 a 23, por exclusión.

    const jornada = hora >= 6 && hora < 19 ? "Horario diurno" : "Horario nocturno"; // Selecciona una de dos etiquetas.
    out.textContent = `Hora: ${hora}:00\nSaludo (if/else): ${saludo}\nTernario: ${jornada}`; // Actualiza contenido en el DOM
    registrar(`Hora ${hora} -> ${saludo} (${jornada})`);
});

// 2. Switch vs Diccionario
document.getElementById("btn-eval-rol").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const rol = document.getElementById("select-rol").value; // Las opciones entregan cadenas exactas.
    let permisoSwitch = ""; // Cada rama asigna su mensaje.

    switch (rol) { // Evalúa múltiples casos
        case "admin":
            permisoSwitch = "Acceso total al sistema";
            break;
        case "editor":
        case "moderador":
            permisoSwitch = "Edición y moderación de contenido";
            break;
        case "invitado":
            permisoSwitch = "Solo lectura";
            break;
        default:
            permisoSwitch = "Sin permisos asignados";
    }

    // Constante mapa: construye el objeto de configuración o estado para 04. Condicionales.
    const mapa = {
        admin: "Acceso total al sistema",
        editor: "Edición y moderación de contenido",
        moderador: "Edición y moderación de contenido",
        invitado: "Solo lectura"
    };
    // Una clave heredada como constructor no debe otorgar permisos.
    const permisoMapa = Object.hasOwn(mapa, rol) ? mapa[rol] : "Sin permisos asignados";

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-rol").textContent =
        `Rol: "${rol}"\nResultado switch: ${permisoSwitch}\nResultado diccionario: ${permisoMapa}`;
    registrar(`Rol "${rol}" -> ${permisoSwitch}`);
});

// 3. Truthy vs Falsy
const muestrasTruthy = {
    empty_str: { val: "", label: '""' },
    zero_str: { val: "0", label: '"0"' },
    zero: { val: 0, label: "0" },
    empty_arr: { val: [], label: "[]" },
    empty_obj: { val: {}, label: "{}" },
    null: { val: null, label: "null" },
    nan: { val: NaN, label: "NaN" }
};

document.getElementById("btn-eval-truthy").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const item = muestrasTruthy[document.getElementById("select-truthy").value]; // Declara e inicializa variable local
    const esTruthy = Boolean(item.val); // Aplica la coerción que usa una condición if.

    // Inserta texto plano en el nodo mediante textContent, evitando interpretar cadenas como HTML.
    document.getElementById("out-truthy").textContent =
        `Valor: ${item.label}\nBoolean(valor): ${esTruthy}\nClasificación: ${esTruthy ? "✅ TRUTHY (entra al if)" : "❌ FALSY (entra al else)"}`;
    registrar(`${item.label} es ${esTruthy ? "Truthy" : "Falsy"}`, esTruthy ? "ok" : "warn");
});

// 4. Cláusulas de guarda (Early Return)
function verificarAcceso(edad, tieneEntrada) { // Define función reutilizable
    if (!Number.isInteger(edad) || edad < 0 || edad > 120) return { ok: false, msg: "❌ Edad inválida." }; // El dominio es una edad entera de 0 a 120.
    if (edad < 18) return { ok: false, msg: "⛔ Denegado: debes tener 18 años o más." }; // Evalúa condición lógica
    if (!tieneEntrada) return { ok: false, msg: "⛔ Denegado: necesitas una entrada válida." }; // Evalúa condición lógica
    return { ok: true, msg: "✅ Acceso concedido. ¡Bienvenido al evento!" }; // Retorna el resultado de la función
}

document.getElementById("btn-eval-acceso").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    const texto = document.getElementById("input-edad-acceso").value; // Captura la ausencia antes de Number.
    const edad = texto.trim() === "" ? NaN : Number(texto); // NaN representa dato ausente para la guarda.
    const tieneEntrada = document.getElementById("chk-entrada").checked; // El checkbox entrega booleano.
    const res = verificarAcceso(edad, tieneEntrada); // Evalúa la decisión sin modificar la entrada.

    document.getElementById("out-acceso").textContent = res.msg; // Actualiza contenido en el DOM
    registrar(`Validar acceso (edad=${edad}, entrada=${tieneEntrada}) -> ${res.msg}`, res.ok ? "ok" : "warn");
});

document.getElementById("btn-limpiar-log").addEventListener("click", () => { // Registra escuchador de evento en el DOM
    liveConsole.replaceChildren(); // Limpia el historial sin alterar los controles.
});

registrar("Laboratorio de Condicionales listo.");

