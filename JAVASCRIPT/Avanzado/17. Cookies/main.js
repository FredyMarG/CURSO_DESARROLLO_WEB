/**
 * M50 · Cookies en consola: composición de la cadena, lectura y eliminación.
 * Ejecutar desde Git Bash con node main.js si Node ya está disponible.
 * Es un modelo de pares en memoria, no document.cookie ni un servidor HTTP.
 * El inspector de la presentación (app.js) permite contrastar con el navegador.
 */
"use strict";

// Al visitar la presentación no se ejecutan los ejemplos ni se escriben cookies.
if (typeof window === "undefined") {
    // Un Map mantiene valores por identidad nombre/ruta en esta simulación.
    // No modela Domain, SameSite, Secure, HttpOnly, envío por HTTP ni cuotas.
    const mapa = new Map();
    const identidad = (nombre, ruta) => JSON.stringify([nombre, ruta]);

    // Interpreta solo la parte que necesita esta demostración; no es un parser HTTP.
    function guardarEnModelo(cadena) {
        // El primer fragmento contiene un nombre y un valor; el resto son atributos.
        const [par, ...atributos] = cadena.split(";").map(texto => texto.trim());
        const separador = par.indexOf("=");
        if (separador < 1) return; // Sin nombre y separador no hay par.
        const nombre = par.slice(0, separador);
        const valor = par.slice(separador + 1); // No perder los demás iguales.
        const atributo = nombre => atributos.find(a => a.toLowerCase().startsWith(nombre + "="))?.slice(nombre.length + 1);
        const ruta = atributo("path") ?? "/";
        const edad = atributo("max-age"); // Max-Age prevalece sobre Expires.
        const vencimiento = edad !== undefined ? Date.now() + Number(edad) * 1000 :
            atributo("expires") !== undefined ? Date.parse(atributo("expires")) : Infinity;
        const k = identidad(nombre, ruta);
        // En este modelo una fecha inválida no se presenta como una escritura válida.
        if (Number.isNaN(vencimiento)) return;
        if (vencimiento <= Date.now()) mapa.delete(k);
        else mapa.set(k, { valor, vencimiento });
    }

    // Compone atributos de ejemplo para mostrar la sintaxis. Usa solo datos ficticios.
    function setCookie(nombre, valor, opciones = {}) {
        const { maxAge, expires, path = "/", secure = false, sameSite = "Lax" } = opciones;
        // Los nombres de esta práctica son tokens; codificamos el texto del valor.
        if (!/^[A-Za-z0-9_-]+$/.test(nombre)) throw new TypeError("Nombre de ejemplo inválido");
        let cadena = `${nombre}=${encodeURIComponent(valor)}; path=${path}; SameSite=${sameSite}`;
        // La presencia de atributos cambia la cadena, no convierte el modelo en navegador.
        if (typeof maxAge === "number") cadena += `; max-age=${maxAge}`;
        if (expires) cadena += `; expires=${expires}`;
        if (secure) cadena += "; Secure";
        guardarEnModelo(cadena);
        return cadena; // La consola permite inspeccionar la expresión construida.
    }

    function getCookie(nombre, ruta = "/") {
        const k = identidad(nombre, ruta); // Aquí pasamos la identidad explícita.
        const dato = mapa.get(k);
        if (!dato) return null;
        // Un dato vencido no es observable, aunque siga en memoria hasta esta lectura.
        if (dato.vencimiento <= Date.now()) {
            mapa.delete(k);
            return null;
        }
        try { return decodeURIComponent(dato.valor); }
        catch { return null; } // Un porcentaje mal formado no es un valor decodificado.
    }

    function deleteCookie(nombre, path = "/") {
        // Expirar el mismo nombre y ruta representa la eliminación de esa identidad.
        return setCookie(nombre, "", { maxAge: 0, path });
    }

    console.log("=== MODELO EN MEMORIA DE COOKIES (NO HTTP REAL) ===");
    console.log("\n1) Crear cookies ficticias; observar los atributos:");
    console.log("  ", setCookie("usuario", "JuanPerez", { maxAge: 86400 }));
    console.log("  ", setCookie("perfil", "María José; rol=Admin", { maxAge: 3600 }));

    console.log("\n2) Leer valores decodificados:");
    console.log("   usuario =>", getCookie("usuario"));
    console.log("   perfil  =>", getCookie("perfil"));

    console.log("\n3) Modificar la misma identidad:");
    setCookie("usuario", "JuanPerez_Pro", { maxAge: 86400 });
    console.log("   usuario actualizado =>", getCookie("usuario"));

    console.log("\n4) Eliminar solo una identidad:");
    deleteCookie("perfil", "/otra-ruta/");
    console.log("   perfil tras expirar otra ruta =>", getCookie("perfil"));
    deleteCookie("perfil");
    console.log("   perfil tras borrar =>", getCookie("perfil"));
    console.log("   usuario conservado =>", getCookie("usuario"));
}
