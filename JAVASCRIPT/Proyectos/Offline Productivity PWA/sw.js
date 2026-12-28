/* Offline Productivity PWA: precarga versionada y aislamiento de respuestas.
 * Depende de CacheStorage, Service Worker y recursos locales del proyecto y de la plantilla.
 * No procesa peticiones arbitrarias ni almacena datos del alumno; eso corresponde a localStorage. */
'use strict';
const scope = self.registration.scope; // URL absoluta con el prefijo de publicación y el alcance de este proyecto.
const CACHE = 'curso-pwa-v2'; // Nueva versión porque cambia el conjunto de recursos.
const PREVIOUS = 'curso-pwa-v1'; // Nombre anterior exacto; no se elimina nada por prefijo.
const PROBE = new URL('./__pwa_probe__', scope).href; // Sonda sintética de esta sola versión.
const ASSETS = [
    './', './index.html', './app.js', './manifest.json', './rubrica.json', './documentacion/01-guia-construccion.md',
    './assets/icon-192.png', './assets/icon-512.png',
    '../../../RESOURCES%20COURSE/css/academy.css',
    '../../../RESOURCES%20COURSE/config/courses.js',
    '../../../RESOURCES%20COURSE/js/academy.js',
    '../../../RESOURCES%20COURSE/assets/fonts/outfit-latin.woff2',
    '../../../RESOURCES%20COURSE/assets/constellation.svg',
    ...['git.svg','html5.svg','css3.svg','js.svg','node.svg'].map(icon => '../../../RESOURCES%20COURSE/assets/icons/' + icon)
].map(relative => new URL(relative, scope).href); // URLs exactas, también bajo un prefijo Pages.

self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE); // Crea o abre únicamente el contenedor de esta versión.
        await cache.addAll(ASSETS); // Si falta un recurso, la promesa falla y no se activa el worker.
        await cache.put(PROBE, new Response('Offline Productivity PWA desde caché propia', {
            headers: {'Content-Type':'text/plain;charset=utf-8','X-PWA-Cache':CACHE}
        })); // Solo la respuesta sintética permite comprobar un HIT de la versión.
    })()); // Mantiene vivo el evento hasta finalizar ambas escrituras.
    // No se fuerza skipWaiting: otra pestaña puede seguir usando la versión activa.
});
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        await caches.delete(PREVIOUS); // Al activarse normalmente, la versión anterior exacta ya no es necesaria.
        await self.clients.claim(); // Reclama clientes del alcance cuando termina la preparación.
    })()); // La activación espera la retirada anterior y claim, sin carreras.
});
self.addEventListener('fetch', event => {
    const request = event.request; // Contiene método, URL y opciones de la petición.
    if (request.method !== 'GET' || ![...ASSETS, PROBE].includes(request.url)) return; // Deja navegar normalmente el resto de la academia.
    event.respondWith((async () => {
        const cached = await caches.match(request, {cacheName:CACHE}); // No consulta cachés ajenas aunque tengan igual URL.
        if (cached) return cached; // Cache-First para recursos estáticos versionados.
        if (request.url === PROBE) return new Response('Sonda ausente', {status:503}); // Nunca pide el endpoint ficticio al servidor.
        try { return await fetch(request); } // Recurre a red solo para un recurso real conocido, sin guardarlo arbitrariamente.
        catch { return new Response('Recurso no precargado', {status:503}); } // Falla de forma explícita sin conexión.
    })());
});
