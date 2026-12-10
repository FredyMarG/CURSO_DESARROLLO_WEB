/**
 * ============================================================================
 * JAVASCRIPT MASTER LEVEL - MÓDULO: COOKIES (document.cookie)
 * ARCHIVO: main.js
 * Guía teórica, simulador universal en Node.js y ejemplos prácticos paso a paso
 * Documentación pedagógica LÍNEA POR LÍNEA en español
 * ============================================================================
 */
"use strict"; // Activa el modo estricto de JavaScript

/* ==========================================================================
   0. ADAPTADOR UNIVERSAL PARA EJECUCIÓN EN NAVEGADOR Y NODE.JS
   ========================================================================== */
const esNavegador = typeof document !== "undefined";

// Simulador en memoria de document.cookie para ejecutar esta guía en Node.js
const CookieStore = (() => {
    // Instancia Map en la constante mapa para gestionar su ciclo de vida o datos.
    const mapa = new Map();
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return {
        set(raw) {
            const [par, ...attrs] = raw.split(";").map(s => s.trim());
            // Declara la constante eq con su valor inicial para utilizarla en este bloque lógico.
            const eq = par.indexOf("=");
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (eq === -1) return;
            // Declara la constante clave con su valor inicial para utilizarla en este bloque lógico.
            const clave = par.slice(0, eq);
            // Declara la constante valor con su valor inicial para utilizarla en este bloque lógico.
            const valor = par.slice(eq + 1);
            // Declara la constante maxAge con su valor inicial para utilizarla en este bloque lógico.
            const maxAge = attrs.find(a => a.toLowerCase().startsWith("max-age="));
            // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
            if (maxAge && Number(maxAge.split("=")[1]) <= 0) {
                mapa.delete(clave);
            } else {
                mapa.set(clave, valor);
            }
        },
        getAll() {
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return Array.from(mapa.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
        }
    };
})();

// Función setCookie(nombre, valor, opciones = {}): ejecuta esta operación dentro de main.js.
function setCookie(nombre, valor, opciones = {}) {
    // Declara la constante { maxAge, expires, path con su valor inicial para utilizarla en este bloque lógico.
    const { maxAge, expires, path = "/", secure = false, sameSite = "Lax" } = opciones;
    // Declara la variable cadena con su valor inicial para utilizarla en este bloque lógico.
    let cadena = `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}; path=${path}; SameSite=${sameSite}`;
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (typeof maxAge === "number") cadena += `; max-age=${maxAge}`;
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (expires) cadena += `; expires=${expires}`;
    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (secure) cadena += `; Secure`;

    // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
    if (esNavegador) document.cookie = cadena;
    else CookieStore.set(cadena); // Rama alternativa
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return cadena;
}

// Función getCookie(nombre): ejecuta esta operación dentro de main.js.
function getCookie(nombre) {
    // Declara la constante raw con su valor inicial para utilizarla en este bloque lógico.
    const raw = esNavegador ? document.cookie : CookieStore.getAll();
    // Declara la constante clave con su valor inicial para utilizarla en este bloque lógico.
    const clave = encodeURIComponent(nombre) + "=";
    // Itera sobre los elementos o repeticiones definidas hasta completar la condición de salida.
    for (const item of raw.split("; ")) {
        // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
        if (item.startsWith(clave)) {
            // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
            return decodeURIComponent(item.slice(clave.length));
        }
    }
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return null;
}

// Función deleteCookie(nombre, path = "/"): ejecuta esta operación dentro de main.js.
function deleteCookie(nombre, path = "/") {
    // Devuelve el resultado calculado o interrumpe la ejecución temprana de la función.
    return setCookie(nombre, "", { maxAge: 0, path });
}

/* ==========================================================================
   1. DEMOSTRACIÓN PASO A PASO EN CONSOLA
   ========================================================================== */
console.log("=== 🍪 GUÍA PRÁCTICA DE COOKIES EN JAVASCRIPT ==="); // Imprime salida en consola

// 1. Crear cookies
console.log("\n1) Crear cookies:"); // Imprime salida en consola
console.log("  ", setCookie("usuario", "JuanPerez", { maxAge: 86400 })); // Imprime salida en consola
console.log("  ", setCookie("perfil", "María José; rol=Admin", { maxAge: 3600 })); // Imprime salida en consola

// 2. Leer cookies con decodeURIComponent()
console.log("\n2) Leer cookies decodificadas:"); // Imprime salida en consola
console.log("   usuario =>", getCookie("usuario")); // Imprime salida en consola
console.log("   perfil  =>", getCookie("perfil")); // Imprime salida en consola

// 3. Modificar cookie existente (mismo nombre y path)
console.log("\n3) Modificar cookie 'usuario':"); // Imprime salida en consola
setCookie("usuario", "JuanPerez_Pro", { maxAge: 86400 });
console.log("   usuario actualizado =>", getCookie("usuario")); // Imprime salida en consola

// 4. Eliminar cookie (max-age=0)
console.log("\n4) Eliminar cookie 'perfil':"); // Imprime salida en consola
deleteCookie("perfil");
console.log("   perfil tras borrar =>", getCookie("perfil")); // Imprime salida en consola
