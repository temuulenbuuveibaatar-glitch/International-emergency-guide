// Offline: hashed assets are immutable (cache-first); the app shell is served from cache
// at once and refreshed in the background, so it opens instantly on a bad network.
const CACHE = "ieg-v3";
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.add("/"))); });
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const url = new URL(r.url);
  const fonts = url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com";
  if (url.origin !== location.origin && !fonts) return; // maps and other APIs stay live
  const save = (key) => (res) => {
    if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); }
    return res;
  };
  if (r.mode === "navigate") {
    const net = fetch(r).then(save("/"));
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match("/").then((hit) => hit || net));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then(save(r))));
});
