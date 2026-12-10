// Ciclo de vida del Service Worker con caché aislada por prefijo exclusivo
const CACHE_PREFIX = "curso-pwa-";
// Inicializa CACHE_NAME con el valor `${CACHE_PREFIX}v1` (referencia inmutable) en Offline Productivity PWA.
const CACHE_NAME = `${CACHE_PREFIX}v1`;
// Constante ASSETS: inicializa el arreglo de elementos (["./", "./index.html", "./manifest.json"…).
const ASSETS = ["./", "./index.html", "./manifest.json"];

// Registra el manejador del evento "install" sobre self para responder a la interacción sin bloquear el hilo.
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

// Registra el manejador del evento "activate" sobre self para responder a la interacción sin bloquear el hilo.
self.addEventListener("activate", (event) => {
  // Elimina únicamente versiones anteriores pertenecientes a esta aplicación
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Estrategia Cache-First limitada al alcance de ./
self.addEventListener("fetch", (event) => {
  // Comprueba la igualdad estricta (event.request.method !== "GET") evitando coerciones implícitas.
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
