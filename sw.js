/* Local LLM Fit Calculator — offline service worker.
   On GitHub Pages this file must sit next to index.html as /sw.js
   (a service worker can only control its own folder and below).
   The copy under assets/ is the source to upload to the repo root. */
var CACHE = "llm-fit-v2";
var CORE = [
  "./",
  "./index.html",
  "./assets/og-image.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/manifest.webmanifest"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(CORE); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Network-first for the page (fresh model list), cache fallback offline. */
self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(event.request).then(function (hit) {
        return hit || caches.match("./index.html");
      });
    })
  );
});
