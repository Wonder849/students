// Service Worker — cache-first strategy
const CACHE_NAME = "student-cms-v2";

const ASSETS = [
  "./",
  "./index.html",
  "./styles/style.css",
  "./js/script.js"
];

// Install: pre-cache all assets
self.addEventListener("install", (event) => 
{
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => 
    {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate: remove old caches
self.addEventListener("activate", (event) => 
{
  event.waitUntil(
    caches.keys().then((keys) => 
    {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch: cache-first, fallback to network
self.addEventListener("fetch", (event) => 
{
  event.respondWith(
    caches.match(event.request).then((cached) => 
    {
      return cached || fetch(event.request);
    })
  );
});