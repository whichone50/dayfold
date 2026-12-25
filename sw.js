// Dayfold PWA service worker: offline support + fast updates.
// The whole app is the single index.html (JS/CSS/images/fonts
// embedded), so updating the site is uploading that one file; the
// page is network-first, meaning a fresh upload shows up on the next
// open even when sw.js itself was not re-uploaded, and the cached
// copy keeps the app working offline. Manifest/icons are cache-first.
const VERSION = "dayfold-a3def6e366";
const FILES = [
  ".",
  "index.html",
  "manifest.webmanifest",
  "icon-v4.png",
  "icon-192-v4.png",
  "apple-touch-icon-v4.png"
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

  // Manifest/icons and map tiles: cache-first, then network.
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
