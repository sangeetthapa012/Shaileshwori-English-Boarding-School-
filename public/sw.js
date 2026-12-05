const IMAGE_CACHE_NAME = 'sebs-images-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('sebs-images-') && key !== IMAGE_CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isCacheableImageRequest(request) {
  if (request.method !== 'GET') return false;
  if (request.destination === 'image') return true;
  const url = new URL(request.url);
  if (url.hostname === 'i.ibb.co') return true;
  if (url.origin === self.location.origin && /\.(png|jpe?g|webp|gif|svg|avif)$/i.test(url.pathname)) {
    return true;
  }
  return false;
}

self.addEventListener('fetch', (event) => {
  if (!isCacheableImageRequest(event.request)) return;

  event.respondWith(
    caches.open(IMAGE_CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && (response.ok || response.type === 'opaque')) {
            cache.put(event.request, response.clone()).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);

      // Serve cached image immediately on reloads; refresh in background
      return cached || networkFetch;
    })
  );
});
