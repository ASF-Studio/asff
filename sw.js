self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let d = {};
  if (e.data) {
    try {
      d = e.data.json();
    } catch (_) {
      d = { title: 'تنبيه', body: e.data.text() };
    }
  }

  const title = d.title || 'تنبيه';
  const opts = {
    body: d.body || '',
    icon: 'icon.png',
    badge: 'icon.png',
    dir: 'rtl',
    lang: 'ar',
    renotify: true,
    tag: d.tag || ('push-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7)),
  };

  e.waitUntil(self.registration.showNotification(title, opts));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
