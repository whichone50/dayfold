// Dayfold PWA service worker: cache-first so the app opens offline.
// Bump VERSION when you update the files, so phones pick up the new version.
const VERSION = "dayfold-v1";
const FILES = [
  ".", "index.html", "dayfold.css", "manifest.webmanifest",
  "icon.png", "icon-192.png", "apple-touch-icon.png", "data.json",
  "assets/roki.webp", "assets/thor.webp", "assets/mobius.webp",
  "assets/billy.webp", "assets/tva-office.webp",
  "assets/pinyon-script.woff2", "assets/allura.woff2", "assets/dancing-script-bold.woff2",
  "assets/playfair-display-bold.woff2", "assets/playfair-display-italic.woff2",
  "assets/cormorant-garamond.woff2", "assets/cormorant-garamond-italic.woff2",
  "assets/roboto-italic.woff2", "assets/jost.woff2", "assets/anton.woff2"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit || fetch(e.request).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(e.request, copy));
        return res;
      }).catch(() => caches.match("index.html"))
    )
  );
});
