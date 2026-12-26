/**
 * Laboratorio Application: demuestra localStorage y sessionStorage reales sin tocar el progreso.
 * Dependencias: controles de Application/index.html; APIs Storage y DOM del navegador.
 */
"use strict";

// El prefijo es exclusivo de esta práctica; incluso una clave llamada "js_progress" se almacena bajo él.
const PREFIJO_DEMO = "academy_devtools_demo:";
const keyInput = document.getElementById("keyInput");
const valInput = document.getElementById("valInput");
const storageView = document.getElementById("storageView");
const statusView = document.getElementById("storageStatus");

// Extrae solo entradas de la práctica. La lista de claves permite borrar sin saltar índices.
function clavesDemo(storage) {
    const claves = [];
    for (let i = 0; i < storage.length; i++) {
        const clave = storage.key(i);
        if (clave?.startsWith(PREFIJO_DEMO)) claves.push(clave);
    }
    return claves;
}

// El prototipo nulo evita tratar "__proto__" o "constructor" como propiedades especiales.
function leerDemo(storage) {
    const datos = Object.create(null);
    for (const clave of clavesDemo(storage)) {
        datos[clave.slice(PREFIJO_DEMO.length)] = storage.getItem(clave);
    }
    return datos;
}

// Presenta valores como texto literal y no expone datos de otros ejercicios ni del curso.
function renderStorage() {
    storageView.textContent = "localStorage (práctica):\n" + JSON.stringify(leerDemo(localStorage), null, 2) +
        "\n\nsessionStorage (práctica):\n" + JSON.stringify(leerDemo(sessionStorage), null, 2);
}

// Si Storage está deshabilitado, no simulamos un guardado real.
function operar(accion, mensaje) {
    try {
        accion();
        renderStorage();
        statusView.textContent = mensaje;
    } catch (error) {
        statusView.textContent = "Almacenamiento no disponible: " + error.name + ". Prueba con HTTP local.";
    }
}

function guardar(tipo) {
    const clave = keyInput.value.trim();
    if (!clave) {
        statusView.textContent = "Escribe una clave no vacía.";
        keyInput.focus();
        return;
    }
    operar(() => {
        // Se obtiene Storage dentro de try porque la política del navegador puede impedir su acceso.
        const storage = tipo === "local" ? localStorage : sessionStorage;
        storage.setItem(PREFIJO_DEMO + clave, valInput.value);
    }, "Guardado solo en " + tipo + "Storage de la práctica.");
}

document.getElementById("btnSaveLocal").addEventListener("click", () => guardar("local"));
document.getElementById("btnSaveSession").addEventListener("click", () => guardar("session"));
document.getElementById("btnClearStorage").addEventListener("click", () => {
    operar(() => {
        // Nunca usar clear(): elimina también el progreso y los datos de otras prácticas del origen.
        for (const storage of [localStorage, sessionStorage]) {
            for (const clave of clavesDemo(storage)) storage.removeItem(clave);
        }
    }, "Solo se borraron las claves de esta práctica.");
});
operar(() => {}, "Listo. Usa Application para comprobar las claves con el prefijo de práctica.");
