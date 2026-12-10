// Ciclo de vida del Service Worker con caché aislada por prefijo exclusivo
const CACHE_PREFIX = "curso-pwa-";
// Prepara CACHE_NAME con el valor derivado de `${CACHE_PREFIX}v1`.
const CACHE_NAME = `${CACHE_PREFIX}v1`;
// Constante ASSETS: inicializa el arreglo de elementos (["./", "./index.html", "./manifest.json"…).
const ASSETS = ["./", "./index.html", "./manifest.json"];

// Escucha el evento "install" en self para actualizar el estado y la vista ante la interacción.
self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

// Escucha el evento "activate" en self para actualizar el estado y la vista ante la interacción.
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
  // Compara valor y tipo sin coerción implícita (event.request.method !== "GET").
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
