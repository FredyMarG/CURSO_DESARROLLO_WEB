/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: COOKIES (document.cookie)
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
    // Prepara mapa con el valor derivado de new Map().
    const mapa = new Map();
    // Entrega { al invocador.
    return {
        set(raw) {
            const [par, ...attrs] = raw.split(";").map(s => s.trim());
            // Prepara eq con el valor derivado de par.indexOf("=").
            const eq = par.indexOf("=");
            // Compara valor y tipo sin coerción implícita (eq === -1).
            if (eq === -1) return;
            // Prepara clave con el valor derivado de par.slice(0, eq).
            const clave = par.slice(0, eq);
            // Prepara valor con el valor derivado de par.slice(eq + 1).
            const valor = par.slice(eq + 1);
            // Constante maxAge: almacena la función flecha que procesa esta acción en 17. Cookies.
            const maxAge = attrs.find(a => a.toLowerCase().startsWith("max-age="));
            // Bifurca la lógica cuando se cumple (maxAge && Number(maxAge.split("=")[1]) <= 0).
            if (maxAge && Number(maxAge.split("=")[1]) <= 0) {
                mapa.delete(clave);
            } else {
                mapa.set(clave, valor);
            }
        },
        getAll() {
            // Entrega Array.from(mapa.entries()).map(([k, v]) => ` al invocador.
            return Array.from(mapa.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
        }
    };
})();

// Función setCookie (recibiendo (nombre, valor, opciones = {})): encapsula esta lógica de 17. Cookies.
function setCookie(nombre, valor, opciones = {}) {
    // Prepara { maxAge, expires, path con el valor derivado de "/", secure = false, sameSite = "Lax" } = op….
    const { maxAge, expires, path = "/", secure = false, sameSite = "Lax" } = opciones;
    // Prepara cadena con el valor derivado de `${encodeURIComponent(nombre)}=${encodeURICo….
    let cadena = `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}; path=${path}; SameSite=${sameSite}`;
    // Compara valor y tipo sin coerción implícita (typeof maxAge === "number").
    if (typeof maxAge === "number") cadena += `; max-age=${maxAge}`;
    // Bifurca la lógica cuando se cumple (expires).
    if (expires) cadena += `; expires=${expires}`;
    // Bifurca la lógica cuando se cumple (secure).
    if (secure) cadena += `; Secure`;

    // Bifurca la lógica cuando se cumple (esNavegador).
    if (esNavegador) document.cookie = cadena;
    else CookieStore.set(cadena); // Rama alternativa
    // Entrega cadena al invocador.
    return cadena;
}

// Función getCookie (recibiendo (nombre)): encapsula esta lógica de 17. Cookies.
function getCookie(nombre) {
    // Prepara raw con el valor derivado de esNavegador ? document.cookie : CookieStore.….
    const raw = esNavegador ? document.cookie : CookieStore.getAll();
    // Prepara clave con el valor derivado de encodeURIComponent(nombre) + "=".
    const clave = encodeURIComponent(nombre) + "=";
    // Itera paso a paso sobre la colección o rango hasta agotar la condición.
    for (const item of raw.split("; ")) {
        // Bifurca la lógica cuando se cumple (item.startsWith(clave).
        if (item.startsWith(clave)) {
            // Entrega decodeURIComponent(item.slice(clave.length)) al invocador.
            return decodeURIComponent(item.slice(clave.length));
        }
    }
    // Entrega null al invocador.
    return null;
}

// Función deleteCookie (recibiendo (nombre, path = "/")): encapsula esta lógica de 17. Cookies.
function deleteCookie(nombre, path = "/") {
    // Entrega setCookie(nombre, "", { maxAge: 0, path }) al invocador.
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
