/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: CACHE API (caches)
 * ARCHIVO: main.js
 * Guía práctica simplificada paso a paso (Navegador + Node.js)
 * ============================================================================
 */

// Activamos el modo estricto para escribir JavaScript seguro y sin errores silenciosos
"use strict"; // Activa el modo estricto de JavaScript

// ----------------------------------------------------------------------------
// 1. PRIMER PASO: ABRIR O CREAR UN ALMACÉN DE CACHÉ
// ----------------------------------------------------------------------------
// En el navegador usamos window.caches; si ejecutamos con Node.js usamos el simulador de abajo
const cachesRef = (typeof window !== "undefined" && "caches" in window)
    ? window.caches
    : crearSimuladorCache();

// Código inicial preservado: abre o crea el almacén llamado "archivos.estaticos"
cachesRef.open("archivos.estaticos");

// ----------------------------------------------------------------------------
// 2. LECCIÓN PASO A PASO (FÁCIL DE LEER Y SEGUIR)
// ----------------------------------------------------------------------------
async function aprenderCachePasoAPaso() {
    console.log("🚀 INICIANDO GUÍA PRÁCTICA DE CACHE API\n"); // Imprime salida en consola

    // PASO 1: Abrir nuestra "despensa" de archivos
    const cache = await cachesRef.open("archivos.estaticos");
    console.log("1️⃣ [open] Almacén 'archivos.estaticos' abierto y listo."); // Imprime salida en consola

    // En Node.js demostramos el ciclo completo de guardar, buscar y borrar sin depender de internet
    if (typeof window === "undefined") {
        // PASO 2: Guardar archivos (add, addAll, put)
        await cache.add("/estilos.css");
        // Aguarda la resolución de la promesa (cache.addAll(["/index.html", "/app.js"])) antes de procesar el resultado.
        await cache.addAll(["/index.html", "/app.js"]);
        // Aguarda la resolución de la promesa (cache.put("/api/saludo", { status: 200, text:) antes de procesar el resultado.
        await cache.put("/api/saludo", { status: 200, text: async () => "¡Hola desde Caché!" });
        console.log("2️⃣ [add / addAll / put] Archivos guardados en el almacén."); // Imprime salida en consola

        // PASO 3: Consultar lo que guardamos (keys, match, matchAll)
        const llaves = await cache.keys();
        console.log("3️⃣ [keys] Archivos en caché:", llaves.map((req) => req.url)); // Imprime salida en consola

        // Prepara encontrado con el valor derivado de await cachesRef.match("/api/saludo").
        const encontrado = await cachesRef.match("/api/saludo");
        // Bifurca la lógica cuando se cumple (encontrado).
        if (encontrado) {
            console.log("4️⃣ [match] ¡Encontrado al instante! ->", await encontrado.text()); // Imprime salida en consola
        }

        // Prepara todas con el valor derivado de await cache.matchAll().
        const todas = await cache.matchAll();
        console.log("5️⃣ [matchAll] Total de respuestas almacenadas:", todas.length); // Imprime salida en consola

        // PASO 4: Limpiar un archivo puntual o borrar una versión vieja
        await cache.delete("/estilos.css");
        console.log("6️⃣ [delete] '/estilos.css' eliminado correctamente."); // Imprime salida en consola
    } else {
        console.log("💡 Estás en el navegador: abre la Diapositiva 9 para probar todo con botones."); // Imprime salida en consola
    }

    console.log("\n🎓 Resumen: open() -> add()/put() -> match()/keys() -> delete()"); // Imprime salida en consola
}

// Ejecutamos la lección
aprenderCachePasoAPaso();

/* ============================================================================
   SIMULADOR PARA NODE.JS (Permite ejecutar 'node main.js' sin navegador)
   ============================================================================ */
function crearSimuladorCache() {
    // Prepara almacenes con el valor derivado de new Map().
    const almacenes = new Map();
    class CacheSimulada { // Define clase
        constructor(nombre) {
            this.nombre = nombre;
            this.entradas = new Map();
        }
        async add(url) {
            this.entradas.set(url, { url, status: 200, text: async () => `Archivo ${url}` });
        }
        async addAll(urls) {
            // Itera paso a paso sobre la colección o rango hasta agotar la condición.
            for (const u of urls) await this.add(u);
        }
        async put(req, res) {
            this.entradas.set(typeof req === "string" ? req : req.url, res);
        }
        async match(req) {
            // Entrega this.entradas.get(typeof req === "string" ?  al invocador.
            return this.entradas.get(typeof req === "string" ? req : req.url);
        }
        async matchAll() {
            // Entrega Array.from(this.entradas.values()) al invocador.
            return Array.from(this.entradas.values());
        }
        async keys() {
            // Entrega Array.from(this.entradas.keys()).map((u) =>  al invocador.
            return Array.from(this.entradas.keys()).map((u) => ({ url: u }));
        }
        async delete(req) {
            // Entrega this.entradas.delete(typeof req === "string" al invocador.
            return this.entradas.delete(typeof req === "string" ? req : req.url);
        }
    }
    // Entrega { al invocador.
    return {
        async open(nombre) {
            // Corta la ejecución temprana si falta almacenes.has(nombre)) almacenes.set(no para evitar referencias nulas.
            if (!almacenes.has(nombre)) almacenes.set(nombre, new CacheSimulada(nombre));
            // Entrega almacenes.get(nombre) al invocador.
            return almacenes.get(nombre);
        },
        async match(req) {
            // Itera paso a paso sobre la colección o rango hasta agotar la condición.
            for (const c of almacenes.values()) {
                // Prepara hit con el valor derivado de await c.match(req).
                const hit = await c.match(req);
                // Bifurca la lógica cuando se cumple (hit).
                if (hit) return hit;
            }
            // Entrega undefined al invocador.
            return undefined;
        },
        async keys() { return Array.from(almacenes.keys()); },
        async delete(nombre) { return almacenes.delete(nombre); }
    };
}
