// يعمل الكتاب دون إنترنت: كلُّ ملفٍّ يُحفظ في الذاكرة المؤقتة ويُقدَّم منها
const CACHE = 'sci2s2-v5';
const CORE = ['./js/pen.js', "./", "./index.html", "./manifest.webmanifest", "./fonts/tajawal.css", "./js/app.js", "./js/assist.js", "./js/assistant.js", "./js/data.js", "./js/kit.js", "./js/lesson.js", "./js/lessons2a.js", "./js/lessons2b.js", "./js/lessons2c.js", "./js/m2.js", "./js/m4a.js", "./js/models6a.js", "./js/ms2.js", "./js/offline.js", "./js/practice.js", "./js/three.module.min.js", "./js/vlab.js", "./js/addons/controls/OrbitControls.js", "./precache.json"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sci2s2-') && k !== CACHE && k !== 'sci2s2-v1').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res && res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
