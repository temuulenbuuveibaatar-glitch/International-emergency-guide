// Offline: hashed assets are immutable (cache-first). Pages are network-first with a 1.5 s
// fallback to the cached shell, so deploys show at once and a bad network still opens fast.
const CACHE = "ieg-v4";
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
    // network first so a new deploy shows at once; after 1.5 s, or offline, fall back to the cached shell
    const net = fetch(r).then(save("/"));
    e.waitUntil(net.catch(() => {}));
    const cached = () => caches.match("/").then((hit) => hit || net);
    const slow = new Promise((ok) => setTimeout(ok, 1500)).then(cached);
    e.respondWith(Promise.race([net.catch(cached), slow]));
    return;
  }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then(save(r))));
});
