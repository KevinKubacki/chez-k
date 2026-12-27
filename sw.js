/* ancienne adresse : ce gardien s'efface et renvoie les écrans ouverts vers la nouvelle. Les données du téléphone, communes aux deux adresses, ne sont pas touchées. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim(); const L = await self.clients.matchAll({ type: 'window' }), n = new URL('../chez-les-k/', self.registration.scope).href;
  await self.registration.unregister();
  await Promise.all(L.map(c => c.navigate(n).catch(() => {})));
})()));
