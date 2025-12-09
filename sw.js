
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("quiz-cache").then(cache => {
      return cache.addAll([
        "index.html",
        "manifest.json",
        "icon192.png",
        "icon512.png"
      ]);
    })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(resp => {
      return resp || fetch(event.request);
    })
  );
});
