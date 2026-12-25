// Dayfold PWA service worker: offline support + fast updates.
// The page itself is network-first (so a new deploy shows up right
// away), hashed assets are cache-first (their names change per build).
const VERSION = "dayfold-b2929cf4b1";
const FILES = [
  ".",
  "index.html",
  "manifest.webmanifest",
  "icon-v4.png",
  "icon-192-v4.png",
  "apple-touch-icon-v4.png",
  "assets/billy-zkavvney.webp",
  "assets/index-7hkvf0a9.js",
  "assets/index-yppmaxdt.css",
  "assets/mobius-4197dtep.webp",
  "assets/roki-fng7h0bc.webp",
  "assets/thor-ndthn2dw.webp",
  "assets/tva-office-a7mnvm3a.webp"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);

  // Page navigations: fresh copy when online, cached app when offline.
  if (e.request.mode === "navigate") {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put("index.html", copy));
          return res;
        })
        .catch(() => caches.match("index.html")),
    );
    return;
  }

  // Same-origin files and map tiles: cache-first, then network.
  if (url.origin === self.location.origin || url.hostname === "tile.openstreetmap.org") {
    e.respondWith(
      caches.match(e.request, { ignoreSearch: true }).then(
        (hit) =>
          hit ||
          fetch(e.request).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(VERSION).then((c) => c.put(e.request, copy));
            }
            return res;
          }),
      ),
    );
  }
});
