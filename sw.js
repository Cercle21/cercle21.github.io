/* Service worker : met le jeu en cache pour qu'il fonctionne hors ligne,
   sans jamais bloquer les mises à jour.
   - Les pages (vitrine index.html, jeu play.html) sont toujours demandées au réseau d'abord : en ligne, on a la dernière version.
     Hors ligne (ou réseau trop lent), on sert la copie en cache.
   - Les fichiers lourds (polices, images, moteur 3D) sont servis depuis le cache ;
     changer le numéro ci-dessous les recharge tous.
   - Le pré-chargement contourne le cache HTTP de GitHub Pages (10 min), sinon une
     nouvelle version pouvait enregistrer d'anciens fichiers. */
const CACHE = 'blackjack-v40';
const FILES = [
  './', 'index.html', 'play.html', 'fond.jpg', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png',
  'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-600-normal.woff2', 'fonts/inter-latin-700-normal.woff2',
  'fonts/libre-baskerville-latin-400-normal.woff2', 'fonts/libre-baskerville-latin-700-normal.woff2',
  'fonts/libre-baskerville-latin-400-italic.woff2', 'fonts/old-standard-tt-latin-700-normal.woff2',
  'fonts/cinzel-latin-600-normal.woff2', 'fonts/bodoni-moda-latin-600-italic.woff2',
  'vendor/three-bj.min.js', 'academy.js', 'lessons-en.js', 'lessons-fr.js', 'multi.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const BASE = new URL(self.registration.scope).pathname;
const pageKey = req => /play\.html$/.test(new URL(req.url).pathname) ? 'play.html' : 'index.html';
/* seules la vitrine et le jeu passent par le cache ; les pages de leçons (learn/, fr/apprendre/) vont directement au réseau */
const isPage = req => { const p = new URL(req.url).pathname; return p === BASE || p === BASE + 'index.html' || p === BASE + 'play.html'; };

/* réseau d'abord pour la page, avec repli sur le cache si pas de réponse en 4 s */
function pageFirst(req) {
  return new Promise(resolve => {
    let done = false;
    const key = pageKey(req), fallback = () => caches.match(key).then(r => r || caches.match('./'));
    const timer = setTimeout(() => { if (!done) fallback().then(r => { if (r && !done) { done = true; resolve(r); } }); }, 4000);
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      clearTimeout(timer); if (!done) { done = true; resolve(res); }
    }).catch(() => { clearTimeout(timer); fallback().then(r => { if (!done) { done = true; resolve(r || Response.error()); } }); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (isPage(req)) { e.respondWith(pageFirst(req)); return; }
  if (req.mode === 'navigate') return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
