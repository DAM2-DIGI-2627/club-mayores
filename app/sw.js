// Club Mayores · service worker mínimo.
// Cambia la versión cada vez que modifiques un fichero de la lista: así el
// móvil descarga la versión nueva y borra la antigua.
const CACHE = 'club-mayores-v1';

// Rutas relativas a la carpeta del service worker (…/club-mayores/app/).
const FICHEROS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

// Al instalarse: guarda todos los ficheros en la caché.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(FICHEROS))
      .then(() => self.skipWaiting())
  );
});

// Al activarse: borra las cachés de versiones anteriores.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((nombres) => Promise.all(
        nombres.filter((nombre) => nombre !== CACHE).map((nombre) => caches.delete(nombre))
      ))
      .then(() => self.clients.claim())
  );
});

// Cada petición: primero la caché; si no está, la red. Sin red, la portada.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((enCache) => {
      if (enCache) return enCache;
      return fetch(event.request).catch(() => {
        if (event.request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
