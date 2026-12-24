self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (err) {}
  const n = Number(d.badge) || 0;
  const badge = self.navigator.setAppBadge
    ? (n ? self.navigator.setAppBadge(n) : self.navigator.clearAppBadge()).catch(() => {})
    : Promise.resolve();
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title || 'Trợ Lý 3947', {
      body: d.body || '', icon: 'troly3947_pwa/icons/icon-192.png', tag: 'bcbh', renotify: true }),
    badge
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => list.length ? list[0].focus() : clients.openWindow('./')));
});
