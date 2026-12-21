/* FC Castellón PWA service worker.
   Network-only by design: never persist private club/API data or stale app assets.
   Changing this file also gives installed clients a new worker version. */
const FC_SW_VERSION = "2026-12-21-seasonal-theme-fix-2";

self.addEventListener("install", event => {
  // Activate the new worker as soon as it has installed successfully.
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    // This worker intentionally owns no Cache Storage entries. Remove only
    // legacy FC caches, if any, left by an earlier implementation.
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith("fc-") || key.startsWith("football-castellon-"))
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Bypass the browser HTTP cache for same-origin resources. HTML, scripts,
  // styles and API GETs therefore always revalidate against the live server.
  // Responses are never copied into Cache Storage.
  event.respondWith(fetch(request, { cache: "no-store" }));
});
