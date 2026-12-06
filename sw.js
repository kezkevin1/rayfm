// Caches only the app shell. The live stream and song info are never cached.
const CACHE = "rayfm-v10";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png"];
const EXTRA = ["./icon-512.png", "./welcome.mp3", "./banner.jpg", "./default-art.jpg", "./logo.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(async c => { await c.addAll(CORE); await Promise.all(EXTRA.map(u => c.add(u).catch(() => {}))); })); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== "GET") return;
  if (e.request.headers.has("range")) return;   // audio range requests (iPhone) go straight to the network
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
