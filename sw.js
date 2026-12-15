/* Animal Word Safari - Service Worker (v2)
   หน้าเว็บ: โหลดจากเน็ตก่อน (ได้เวอร์ชันใหม่เสมอ) ถ้าออฟไลน์ใช้ของที่แคชไว้
   ไฟล์อื่น: ใช้แคชก่อน | คำขอซิงก์ไปยัง Apps Script ไม่ผ่านแคช */
const CACHE_NAME = 'animal-word-safari-v2';
const ASSETS = [
  './', './index.html', './manifest.json',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './icons/favicon-32.png', './icons/favicon-16.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(ASSETS.map((a) => cache.add(a).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return; // sync / cross-origin: ผ่านตรง
  const isPage = req.mode === 'navigate' || req.destination === 'document';
  const store = (res) => {
    if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(req, copy)); }
    return res;
  };
  if (isPage) {
    event.respondWith(fetch(req).then(store).catch(() => caches.match(req).then((c) => c || caches.match('./index.html'))));
  } else {
    event.respondWith(caches.match(req).then((c) => c || fetch(req).then(store)));
  }
});
