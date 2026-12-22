// The learning site was closed on 2026-12-22. Phones that had it installed fetch this worker
// once more: it drops the saved pages and removes itself, and the address leads to the deck.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(
  caches.keys()
    .then(names => Promise.all(names.map(name => caches.delete(name))))
    .then(() => self.registration.unregister())
));
