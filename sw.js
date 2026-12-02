// Minimal service worker so the site is installable as a web app.
// Network-first, no caching of content: the portfolio is tiny and local.
self.addEventListener('install', (event) => self.skipWaiting());
self.addEventListener('activate', (event) => self.clients.claim());
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
