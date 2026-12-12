// Network-only PWA: no stored attendance data or stale pages.
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin || !new URL(event.request.url).pathname.startsWith('/app/')) return;
  event.respondWith(fetch(event.request, {cache:'no-store'}).catch(() => new Response('<!doctype html><html lang="mr"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>e Pragati</title><p>इंटरनेट जोडणी तपासा आणि पुन्हा प्रयत्न करा.</p><button onclick="location.reload()">पुन्हा प्रयत्न करा</button></html>', {status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})));
});
