// Ciclo de vida del Service Worker con caché aislada por prefijo exclusivo
const CACHE_PREFIX = "curso-pwa-";
// Declara la constante CACHE_NAME con su valor inicial para utilizarla en este bloque lógico.
const CACHE_NAME = `${CACHE_PREFIX}v1`;
// Declara la constante ASSETS con su valor inicial para utilizarla en este bloque lógico.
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
  // Evalúa la condición indicada antes de ejecutar la rama correspondiente y proteger casos límite.
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
