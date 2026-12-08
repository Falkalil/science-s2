// يعمل الكتاب دون إنترنت: كلُّ ملفٍّ يُحفظ في الذاكرة المؤقتة ويُقدَّم منها
const CACHE = 'sci4s2-v6';
const CORE = ['./js/pen.js', "./", "./index.html", "./manifest.webmanifest", "./fonts/tajawal.css", "./js/app.js", "./js/assist.js", "./js/assistant.js", "./js/data.js", "./js/kit.js", "./js/lesson.js", "./js/lessonsS2a.js", "./js/lessonsS2b.js", "./js/lessonsS2c.js", "./js/lessonsS2d.js", "./js/m2.js", "./js/m3s2a.js", "./js/m3s2b.js", "./js/m4a.js", "./js/m4s2.js", "./js/m5.js", "./js/models6a.js", "./js/mphys.js", "./js/ms2.js", "./js/offline.js", "./js/practice.js", "./js/three.module.min.js", "./js/txt.js", "./js/vlab.js", "./js/wheel.js", "./js/addons/controls/OrbitControls.js", "./precache.json"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sci4s2-') && k !== CACHE && k !== 'sci4s2-files').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res && res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
