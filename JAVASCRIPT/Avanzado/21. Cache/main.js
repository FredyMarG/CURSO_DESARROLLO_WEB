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

        // Asigna a encontrado el resultado de await cachesRef.match("/api/saludo") para su uso en 21. Cache.
        const encontrado = await cachesRef.match("/api/saludo");
        // Evalúa la condición (encontrado) para decidir la rama de ejecución.
        if (encontrado) {
            console.log("4️⃣ [match] ¡Encontrado al instante! ->", await encontrado.text()); // Imprime salida en consola
        }

        // Asigna a todas el resultado de await cache.matchAll() para su uso en 21. Cache.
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
    // Instancia Map en la constante almacenes para gestionar su ciclo de vida o datos.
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
            // Recorre la secuencia (const u of urls) await this.add(u) aplicando la lógica por iteración.
            for (const u of urls) await this.add(u);
        }
        async put(req, res) {
            this.entradas.set(typeof req === "string" ? req : req.url, res);
        }
        async match(req) {
            // Retorna this.entradas.get(typeof req === "string" ? req : re… como salida de la función actual.
            return this.entradas.get(typeof req === "string" ? req : req.url);
        }
        async matchAll() {
            // Retorna Array.from(this.entradas.values()) como salida de la función actual.
            return Array.from(this.entradas.values());
        }
        async keys() {
            // Retorna Array.from(this.entradas.keys()).map((u) => ({ url: … como salida de la función actual.
            return Array.from(this.entradas.keys()).map((u) => ({ url: u }));
        }
        async delete(req) {
            // Retorna this.entradas.delete(typeof req === "string" ? req :… como salida de la función actual.
            return this.entradas.delete(typeof req === "string" ? req : req.url);
        }
    }
    // Retorna { como salida de la función actual.
    return {
        async open(nombre) {
            // Valida la ausencia o falsedad de almacenes.has(nombre)) almacenes.set(nombre, para cortar el flujo de forma segura.
            if (!almacenes.has(nombre)) almacenes.set(nombre, new CacheSimulada(nombre));
            // Retorna almacenes.get(nombre) como salida de la función actual.
            return almacenes.get(nombre);
        },
        async match(req) {
            // Recorre la secuencia (const c of almacenes.values()) aplicando la lógica por iteración.
            for (const c of almacenes.values()) {
                // Asigna a hit el resultado de await c.match(req) para su uso en 21. Cache.
                const hit = await c.match(req);
                // Evalúa la condición (hit) para decidir la rama de ejecución.
                if (hit) return hit;
            }
            // Retorna undefined como salida de la función actual.
            return undefined;
        },
        async keys() { return Array.from(almacenes.keys()); },
        async delete(nombre) { return almacenes.delete(nombre); }
    };
}
