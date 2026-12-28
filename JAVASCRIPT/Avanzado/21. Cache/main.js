/**
 * M56: modelo de CacheStorage en memoria para practicar el flujo sin red.
 * No reproduce cuota, Vary, caché HTTP ni todas las reglas del navegador.
 * Al visitar el módulo no consulta ni modifica CacheStorage real.
 */
"use strict";

// El nombre exclusivo separa este laboratorio de Service Workers y de otras aplicaciones.
const NOMBRE_CACHE_M56 = "curso-desarrollo-web-js-m56-v1";

// Modelo limitado a claves URL de texto y respuestas clonables, no polyfill.
function crearModeloCacheM56() {
    const almacenes = new Map(); // Cada nombre identifica un almacén independiente.
    class CacheSimulada {
        constructor() {
            this.entradas = new Map(); // Una clave exacta por respuesta en este modelo.
        }
        async put(url, res) {
            // La copia evita que leer una respuesta recuperada consuma la almacenada.
            this.entradas.set(url, res.clone());
        }
        async match(url) {
            // undefined representa una ausencia; cada lectura recibe una copia nueva.
            return this.entradas.get(url)?.clone();
        }
        async matchAll() {
            // Devuelve todas las respuestas del modelo, cada una con cuerpo independiente.
            return Array.from(this.entradas.values(), res => res.clone());
        }
        async keys() {
            // Recrea la forma URL de las peticiones; no representa todos sus metadatos.
            return Array.from(this.entradas.keys(), url => ({ url }));
        }
        async delete(url) {
            return this.entradas.delete(url); // Booleano: existía o no.
        }
        async add(url) {
            // Recurso ficticio: no ejecuta fetch ni acredita que exista el archivo.
            await this.put(url, new Response("Archivo simulado " + url));
        }
        async addAll(urls) {
            // Ejemplo de varios recursos ficticios; no prueba atomicidad de red.
            for (const url of urls) await this.add(url);
        }
    }
    return {
        async has(nombre) {
            return almacenes.has(nombre); // Consultar no crea el almacén.
        },
        async open(nombre) {
            // open sí crea el almacén cuando no existe.
            if (!almacenes.has(nombre)) almacenes.set(nombre, new CacheSimulada());
            return almacenes.get(nombre);
        },
        async match(url, opciones = {}) {
            // cacheName limita la búsqueda; sin él, recorre los almacenes del modelo.
            const nombres = opciones.cacheName === undefined ? almacenes.keys() : [opciones.cacheName];
            for (const nombre of nombres) {
                const respuesta = await almacenes.get(nombre)?.match(url);
                if (respuesta !== undefined) return respuesta;
            }
            return undefined;
        },
        async keys() {
            return Array.from(almacenes.keys()); // No son claves de recursos sino nombres.
        },
        async delete(nombre) {
            return almacenes.delete(nombre); // Solo el nombre solicitado.
        }
    };
}

// Interfaz pequeña del laboratorio; recibe CacheStorage real o el modelo de arriba.
function crearAlmacenM56(storage, base) {
    // URLs sintéticas del mismo origen, relativas a la lección: no son endpoints de red.
    const config = new URL("./__cache_m56__/config", base).href;
    const saludo = new URL("./__cache_m56__/saludo", base).href;
    return {
        async guardar() {
            // Solo la escritura explícita abre/crea el almacén propio.
            const cache = await storage.open(NOMBRE_CACHE_M56);
            // Dos operaciones individuales: si la segunda falla, puede quedar la primera.
            await cache.put(config, new Response(JSON.stringify({ tema: "oscuro" }), {
                headers: { "Content-Type": "application/json" }
            }));
            await cache.put(saludo, new Response("Hola desde Cache M56", {
                headers: { "Content-Type": "text/plain" }
            }));
        },
        async consultar() {
            // No se busca en otras cachés ni se crea una cuando está ausente.
            const response = await storage.match(saludo, { cacheName: NOMBRE_CACHE_M56 });
            // Leer el cuerpo es asíncrono; undefined se conserva como ausencia.
            return response === undefined ? undefined : await response.text();
        },
        async listar() {
            // Evita recrear el almacén tras borrarlo; otro contexto podría cambiarlo entre llamadas.
            if (!await storage.has(NOMBRE_CACHE_M56)) return [];
            const cache = await storage.open(NOMBRE_CACHE_M56);
            const requests = await cache.keys();
            return requests.map(req => req.url); // Conserva la URL completa, incluida su búsqueda.
        },
        async borrarSaludo() {
            if (!await storage.has(NOMBRE_CACHE_M56)) return false;
            const cache = await storage.open(NOMBRE_CACHE_M56);
            return cache.delete(saludo); // Booleano real, no afirmación de borrado incondicional.
        },
        async borrarAlmacen() {
            return storage.delete(NOMBRE_CACHE_M56); // No se reabre tras el borrado.
        }
    };
}

// Demostración de terminal: la red y el navegador no intervienen.
async function aprenderCachePasoAPaso() {
    const storage = crearModeloCacheM56();
    const cache = await storage.open(NOMBRE_CACHE_M56);
    console.log("Modelo en memoria: open", await storage.keys());
    // add/addAll del modelo generan recursos ficticios de texto.
    await cache.add("https://m56.invalid/estilos.css");
    await cache.addAll(["https://m56.invalid/index.html", "https://m56.invalid/app.js"]);
    const lab = crearAlmacenM56(storage, "https://m56.invalid/leccion/");
    await lab.guardar();
    console.log("keys", await lab.listar());
    console.log("match", await lab.consultar());
    console.log("matchAll", (await cache.matchAll()).length);
    console.log("delete recurso", await lab.borrarSaludo(), "miss", await lab.consultar());
    console.log("delete almacén", await lab.borrarAlmacen(), "existe", await storage.has(NOMBRE_CACHE_M56));
}

// Node.js puede importar las funciones para pruebas sin ejecutar la demostración.
if (typeof module !== "undefined" && module.exports) {
    module.exports = { NOMBRE_CACHE_M56, crearModeloCacheM56, crearAlmacenM56, aprenderCachePasoAPaso };
    if (require.main === module) {
        aprenderCachePasoAPaso().catch(error => {
            console.error("Error en el modelo:", error.message);
            process.exitCode = 1; // El fallo observable no se convierte en éxito.
        });
    }
}
