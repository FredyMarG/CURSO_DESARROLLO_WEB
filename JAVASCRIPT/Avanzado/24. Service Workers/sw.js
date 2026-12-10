/**
 * ============================================================================
 * JAVASCRIPT (AVANZADO) - MÓDULO: SERVICE WORKERS
 * ARCHIVO: sw.js (Service Worker Real en Segundo Plano)
 * Gestiona ciclo de vida (install, activate), caché offline y mensajería
 * Documentación pedagógica LÍNEA POR LÍNEA al 100%
 * ============================================================================
 */

// Definimos el prefijo exclusivo y el nombre versionado de nuestra caché estática
const CACHE_PREFIX = "sw-master-level-";
// Inicializa NOMBRE_CACHE con el valor `${CACHE_PREFIX}v3` (referencia inmutable) en 24. Service Workers.
const NOMBRE_CACHE = `${CACHE_PREFIX}v3`;

// Listamos los recursos mínimos del App Shell a precargar en la instalación
const RECURSOS_BASE = [
    "./", "./index.html", "./app.js", "./main.js", // Contenido y demostraciones del módulo.
    "../../../RESOURCES%20COURSE/css/academy.css", // Plantilla visual única.
    "../../../RESOURCES%20COURSE/config/courses.js", // Registro del itinerario.
    "../../../RESOURCES%20COURSE/js/slides.js", // Motor compartido de diapositivas.
    "../../../RESOURCES%20COURSE/js/markdown.js", // Lectura de apuntes.
    "../../../RESOURCES%20COURSE/js/academy.js", // Controles y componentes comunes.
    "../../../RESOURCES%20COURSE/assets/fonts/outfit-latin.woff2", // Fuente local utilizada por la plantilla.
    "../../../RESOURCES%20COURSE/assets/icons/js.svg", // Identidad visual de JavaScript.
    "../../Documentacion/docs-data.js" // Apuntes disponibles sin conexión.
];

// 1. EVENTO INSTALL: Se dispara al registrar por primera vez o actualizar sw.js
self.addEventListener("install", (event) => {
    // Mantenemos el estado 'installing' hasta que todos los archivos se guarden en caché
    event.waitUntil(
        caches.open(NOMBRE_CACHE).then((cache) => cache.addAll(RECURSOS_BASE))
    );
    // Forzamos la activación inmediata sin esperar a cerrar pestañas abiertas
    self.skipWaiting();
});

// 2. EVENTO ACTIVATE: Se dispara cuando el Service Worker toma el control
self.addEventListener("activate", (event) => {
    // Limpiamos únicamente versiones anteriores de esta aplicación sin borrar cachés ajenas
    event.waitUntil(
        caches.keys().then((nombres) =>
            Promise.all(
                nombres
                    .filter((nombre) => nombre.startsWith(CACHE_PREFIX) && nombre !== NOMBRE_CACHE)
                    .map((nombre) => caches.delete(nombre))
            )
        )
    );
    // Reclamamos el control inmediato de los clientes activos
    self.clients.claim();
});

// 3. EVENTO FETCH: Intercepta peticiones GET para aplicar estrategia Cache-First
self.addEventListener("fetch", (event) => {
    // Ignoramos peticiones que no sean GET
    if (event.request.method !== "GET") return;

    // Respondemos desde caché si existe; de lo contrario consultamos la red
    event.respondWith(
        caches.open(NOMBRE_CACHE).then((cache) => cache.match(event.request)).then((respuestaCache) => respuestaCache || fetch(event.request))
    );
});

// 4. EVENTO MESSAGE: Escucha mensajes enviados desde la página con postMessage()
self.addEventListener("message", (event) => {
    // Si la página solicita la versión activa del Service Worker
    if (event.data && event.data.tipo === "OBTENER_VERSION") {
        // Respondemos directamente al cliente emisor usando event.source
        event.source.postMessage({
            version: NOMBRE_CACHE,
            estado: "Service Worker activo y controlando la página"
        });
    }
});
