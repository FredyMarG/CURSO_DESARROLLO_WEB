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
    // Instancia Map en la constante mapa para gestionar su ciclo de vida o datos.
    const mapa = new Map();
    // Retorna { como salida de la función actual.
    return {
        set(raw) {
            const [par, ...attrs] = raw.split(";").map(s => s.trim());
            // Asigna a eq el resultado de par.indexOf("=") para su uso en 17. Cookies.
            const eq = par.indexOf("=");
            // Comprueba la igualdad estricta (eq === -1) evitando coerciones implícitas.
            if (eq === -1) return;
            // Asigna a clave el resultado de par.slice(0, eq) para su uso en 17. Cookies.
            const clave = par.slice(0, eq);
            // Asigna a valor el resultado de par.slice(eq + 1) para su uso en 17. Cookies.
            const valor = par.slice(eq + 1);
            // Constante maxAge: almacena la función flecha que procesa esta acción en 17. Cookies.
            const maxAge = attrs.find(a => a.toLowerCase().startsWith("max-age="));
            // Evalúa la condición (maxAge && Number(maxAge.split("=")[1]) <= 0) para decidir la rama de ejecución.
            if (maxAge && Number(maxAge.split("=")[1]) <= 0) {
                mapa.delete(clave);
            } else {
                mapa.set(clave, valor);
            }
        },
        getAll() {
            // Retorna Array.from(mapa.entries()).map(([k, v]) => `${k}=${v… como salida de la función actual.
            return Array.from(mapa.entries()).map(([k, v]) => `${k}=${v}`).join("; ");
        }
    };
})();

// Función setCookie (recibiendo (nombre, valor, opciones = {})): encapsula esta lógica de 17. Cookies.
function setCookie(nombre, valor, opciones = {}) {
    // Inicializa { maxAge, expires, path con el valor "/", secure = false, sameSite = "Lax" } = opciones (referencia inmutable) en 17. Cookies.
    const { maxAge, expires, path = "/", secure = false, sameSite = "Lax" } = opciones;
    // Inicializa cadena con el valor `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}; path=${path}; SameSite=${sameSite}` (estado reasignable) en 17. Cookies.
    let cadena = `${encodeURIComponent(nombre)}=${encodeURIComponent(valor)}; path=${path}; SameSite=${sameSite}`;
    // Verifica el tipo en tiempo de ejecución (typeof maxAge === "number") para evitar errores de tipo.
    if (typeof maxAge === "number") cadena += `; max-age=${maxAge}`;
    // Evalúa la condición (expires) para decidir la rama de ejecución.
    if (expires) cadena += `; expires=${expires}`;
    // Evalúa la condición (secure) para decidir la rama de ejecución.
    if (secure) cadena += `; Secure`;

    // Evalúa la condición (esNavegador) para decidir la rama de ejecución.
    if (esNavegador) document.cookie = cadena;
    else CookieStore.set(cadena); // Rama alternativa
    // Retorna cadena como salida de la función actual.
    return cadena;
}

// Función getCookie (recibiendo (nombre)): encapsula esta lógica de 17. Cookies.
function getCookie(nombre) {
    // Asigna a raw el resultado de esNavegador ? document.cookie : CookieStore.getA… para su uso en 17. Cookies.
    const raw = esNavegador ? document.cookie : CookieStore.getAll();
    // Asigna a clave el resultado de encodeURIComponent(nombre) + "=" para su uso en 17. Cookies.
    const clave = encodeURIComponent(nombre) + "=";
    // Recorre la secuencia (const item of raw.split("; ")) aplicando la lógica por iteración.
    for (const item of raw.split("; ")) {
        // Evalúa la condición (item.startsWith(clave) para decidir la rama de ejecución.
        if (item.startsWith(clave)) {
            // Retorna decodeURIComponent(item.slice(clave.length)) como salida de la función actual.
            return decodeURIComponent(item.slice(clave.length));
        }
    }
    // Retorna null como salida de la función actual.
    return null;
}

// Función deleteCookie (recibiendo (nombre, path = "/")): encapsula esta lógica de 17. Cookies.
function deleteCookie(nombre, path = "/") {
    // Retorna setCookie(nombre, "", { maxAge: 0, path }) como salida de la función actual.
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
