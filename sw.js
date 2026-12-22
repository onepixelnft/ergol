const CACHE = 'ergol-v3';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
  'js/engine.js',
  'js/formula.js',
  'js/gen.js',
  'js/main.js',
  'js/store.js',
  'js/ui.js',
  'js/data/formulas.js',
  'js/data/lab.js',
  'js/data/lessons-engine.js', 'js/data/lessons-chimie.js',
  'js/data/lessons-math.js',
  'js/data/lessons-simu.js',
  'js/data/lessons-thermo.js',
  'js/data/path.js',
  'js/data/problems.js',
  'js/data/usages.js',
  'js/data/vars.js',
  'js/views/engine.js',
  'js/views/home.js',
  'js/views/hubs.js',
  'js/views/lab.js',
  'js/views/learn.js',
  'js/views/sims.js',
  'js/views/train.js',
  'js/views/tutor.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !/^https?:/.test(req.url)) return;
  const own = new URL(req.url).origin === self.location.origin;
  e.respondWith(
    fetch(own ? new Request(req.url, { cache: 'no-cache', credentials: 'same-origin' }) : req).then(r => {
      const res = r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r;
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
