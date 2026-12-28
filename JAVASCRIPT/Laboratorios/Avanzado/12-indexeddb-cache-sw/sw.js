/* Lab 12: precarga y respuesta Cache-First reales, aisladas del portal y otras aplicaciones.
 * Dependencias: CacheStorage y Service Worker nativos en contexto seguro. */
'use strict';
// Usa el alcance asignado, incluido el prefijo de GitHub Pages.
const scope = self.registration.scope;
// Nombre único de este laboratorio; nunca se buscan ni borran otros nombres.
const CACHE = 'curso-desarrollo-web-js-lab12-v2';
// La sonda no es un endpoint del servidor: solo existe en esta caché.
const SONDA = new URL('./__lab12_probe__', scope).href;
// Incluye cada recurso local necesario para volver a abrir el laboratorio.
const ASSETS = ['./', './index.html', './lab12.js',
    '../../../../RESOURCES%20COURSE/css/academy.css',
    '../../../../RESOURCES%20COURSE/config/courses.js',
    '../../../../RESOURCES%20COURSE/js/academy.js',
    '../../../../RESOURCES%20COURSE/assets/fonts/outfit-latin.woff2',
    '../../../../RESOURCES%20COURSE/assets/constellation.svg',
    ...['git.svg','html5.svg','css3.svg','js.svg','node.svg'].map(icon => '../../../../RESOURCES%20COURSE/assets/icons/' + icon), './sw.js'].map(r => new URL(r, scope).href);
// El evento no termina hasta que toda la precarga y la sonda se hayan guardado.
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE); // Abre solo el almacén de esta versión.
        await cache.addAll(ASSETS); // Si falta un recurso, falla la instalación; no anuncia éxito.
        await cache.put(SONDA, new Response('Lab 12 desde caché propia', {
            headers: {'Content-Type':'text/plain;charset=utf-8','X-Lab12-Cache':CACHE}
        })); // Guarda una respuesta inequívoca para medir un HIT.
    })());
});
// Reclama clientes del mismo alcance solo cuando la versión se activa normalmente.
self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim()); // No fuerza skipWaiting ni borra otras versiones.
});
// Intercepta únicamente GET de la lista exacta de recursos y de la sonda.
self.addEventListener('fetch', event => {
    const request = event.request; // URL, método y modo de la petición real.
    if (request.method !== 'GET' || ![...ASSETS, SONDA].includes(request.url)) return;
    event.respondWith((async () => {
        const cached = await caches.match(request, {cacheName:CACHE}); // Búsqueda acotada a la versión.
        if (cached) return cached; // No toca otras cachés ni la red en un HIT.
        if (request.url === SONDA) return new Response('Sonda ausente', {status:503}); // Nunca solicita la sonda ficticia al servidor.
        try { return await fetch(request); } // MISS de un recurso real: consulta la red sin almacenar datos arbitrarios.
        catch { return new Response('Recurso no precargado', {status:503}); } // El fallo offline es explícito.
    })());
});
