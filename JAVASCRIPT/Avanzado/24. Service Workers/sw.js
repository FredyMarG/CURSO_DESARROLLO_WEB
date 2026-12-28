/**
 * M57 — Service Worker real. Depende únicamente de APIs del navegador y de
 * los recursos locales enumerados; nunca del DOM ni del controlador del panel.
 * El registro abarca esta carpeta, no la academia completa.
 */
'use strict';

// Nombre exclusivo; una versión futura debe acordar explícitamente su retirada.
const NOMBRE_CACHE = 'curso-desarrollo-web-js-m57-v1';
// La URL del registro respeta tanto localhost como el prefijo de GitHub Pages.
const ALCANCE = self.registration.scope;
// Las claves absolutas evitan resolver rutas contra la página que envía un mensaje.
const SONDA = new URL('./__m57_probe__', ALCANCE).href;
// Solo estos recursos forman la instantánea local; no se cachean API ni datos de usuario.
const RECURSOS_BASE = [
    './', './index.html', './app.js', './main.js',
    '../../../RESOURCES%20COURSE/css/academy.css',
    '../../../RESOURCES%20COURSE/config/courses.js',
    '../../../RESOURCES%20COURSE/js/slides.js',
    '../../../RESOURCES%20COURSE/js/markdown.js',
    '../../../RESOURCES%20COURSE/js/academy.js',
    '../../../RESOURCES%20COURSE/assets/fonts/outfit-latin.woff2',
    '../../../RESOURCES%20COURSE/assets/icons/js.svg',
    '../../Documentacion/docs-data.js'
].map(ruta => new URL(ruta, ALCANCE).href);

// Una instalación fallida no debe anunciar una aplicación lista.
self.addEventListener('install', event => {
    // waitUntil prolonga install; si falla la precarga, la instalación no culmina.
    event.waitUntil((async () => {
        // Abrimos únicamente nuestro almacén durante la instalación explícita.
        const cache = await caches.open(NOMBRE_CACHE);
        // addAll rechaza si un recurso esencial no es recuperable.
        await cache.addAll(RECURSOS_BASE);
        // La sonda sintética permite demostrar un HIT sin pedir una ruta inexistente al servidor.
        await cache.put(SONDA, new Response('Sonda M57 desde CacheStorage', {
            headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Academy-Cache': NOMBRE_CACHE }
        }));
    })());
    // No forzamos skipWaiting: el relevo de una versión puede esperar a cerrar clientes previos.
});

// claim permite a la primera página dentro de este alcance observar el controlador.
self.addEventListener('activate', event => {
    // No se eliminan versiones ajenas; se espera también la promesa de claim.
    event.waitUntil(self.clients.claim());
});

// Fetch se invoca para solicitudes de clientes controlados, incluso subrecursos fuera del scope.
self.addEventListener('fetch', event => {
    const request = event.request; // Una Request describe método, URL y modo.
    if (request.method !== 'GET') return; // Mutaciones y sus efectos pertenecen a la red.
    const url = new URL(request.url); // Compara URL normalizada, sin coincidencias parciales de origen.
    if (url.origin !== new URL(ALCANCE).origin) return; // No tocamos servicios externos.
    const esNavegacion = request.mode === 'navigate' && url.href.startsWith(ALCANCE);
    // URL exacta para recursos conocidos y sonda; otras solicitudes se dejan al navegador.
    if (!esNavegacion && !RECURSOS_BASE.includes(url.href) && url.href !== SONDA) return;

    event.respondWith((async () => {
        if (url.href === SONDA) {
            // Búsqueda restringida: ni crea un almacén ausente ni lee cachés ajenas.
            const guardada = await caches.match(SONDA, { cacheName: NOMBRE_CACHE });
            // La sonda jamás cae a una petición de red; 503 distingue MISS de HIT.
            return guardada || new Response('Sonda no disponible', { status: 503 });
        }
        try {
            // Network-first evita servir indefinidamente una plantilla antigua si hay conexión.
            return await fetch(request);
        } catch {
            // fetch rechaza por error de red, no por un HTTP 404/500 recibido.
            const guardada = await caches.match(request, { cacheName: NOMBRE_CACHE });
            if (guardada) return guardada; // La instantánea se usa solo si existe la clave exacta.
            // Una navegación ausente obtiene una respuesta explícita; no se inventa offline.html.
            return new Response('Recurso no disponible sin conexión', {
                status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            });
        }
    })());
});

// El panel espera una respuesta correlacionada mediante un MessageChannel.
self.addEventListener('message', event => {
    // Un comando desconocido no produce una confirmación de éxito ficticia.
    if (event.data?.tipo !== 'PING' && event.data?.tipo !== 'OBTENER_VERSION') return;
    // Si no hay puerto, el ejemplo clásico responde solo al cliente emisor.
    const destino = event.ports?.[0] || event.source;
    // El mensaje acredita que este worker respondió; no que todos los clientes lo controlan.
    destino?.postMessage({ respuesta: 'PONG', version: NOMBRE_CACHE });
});
