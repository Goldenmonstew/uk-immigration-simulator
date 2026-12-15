// The site moved to immigration-simulator. Remove the old offline cache and
// this service worker, then reload open pages so they follow the redirect.
// Cache Storage is per origin, and the new site's mirror at
// /immigration-simulator/ is on this origin with the same cache prefix. Only
// delete this site's caches, named by date (uk-immigration-pwa-2026-11-04-v4);
// the mirror's are named by commit (uk-immigration-pwa-431b04e) or -dev.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => /^uk-immigration-pwa-\d{4}-\d{2}-\d{2}-/.test(key))
          .map((key) => caches.delete(key)),
      );
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      pages.forEach((page) => page.navigate(page.url));
    })(),
  );
});
