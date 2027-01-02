const CACHE_NAME = "indic-bharat-v34";
const PRECACHE_URLS = [
  "/",
  "/index.html",
  "/bhajans/",
  "/bhajans/index.html",
  "/bhajans/bhajans-data.js",
  "/mantras/",
  "/mantras/index.html",
  "/mantras/mantras-data.js",
  "/stories/",
  "/stories/index.html",
  "/stories/stories-data.js",
  "/kathaloka/",
  "/kathaloka/index.html",
  "/gita-rap/",
  "/gita-rap/index.html",
  "/gita-rap/tracks-data.js",
  "/games/",
  "/games/index.html",
  "/manifest.json",
  "/assets/growth.js",
  "/assets/indic-bharat-hero.jpg",
  "/assets/hero-baithak.jpg",
  "/assets/mantras-vedic.jpg",
  "/assets/stories-katha.jpg",
  "/assets/kathaloka-universe.jpg",
  "/assets/gita-rap.jpg",
  "/assets/gita-rap/kaal-hoon-main-cover.jpg",
  "/assets/games-khel.jpg",
  "/assets/stories/cat-panchatantra.jpg",
  "/assets/stories/cat-vikram-betaal.jpg",
  "/assets/stories/cat-folk.jpg",
  "/assets/stories/cat-epics.jpg",
  "/assets/stories/cat-saints.jpg",
  "/assets/stories/cat-jataka.jpg",
  "/assets/stories/cat-heroes.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE_URLS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
