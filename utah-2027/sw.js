// Keeps the page itself openable with no signal. The list data is cached separately by Firestore.
const CACHE = 'utah-2027-v1', SHELL = ['./', 'store.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('utah-2027-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), own = u.origin === location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || !(own || font)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), hit = await c.match(e.request, {ignoreSearch: own});
    if (font && hit) return hit;
    const net = fetch(e.request).then(r => {if (r.ok) c.put(e.request, r.clone()); return r});
    if (!hit) return net;
    net.catch(() => {});
    // Newest version when the network answers within 3 seconds, else the saved copy.
    return Promise.race([net.catch(() => hit), new Promise(r => setTimeout(() => r(hit), 3000))]);
  })());
});
