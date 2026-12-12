// MOD0 office app: network-first shell so updates land on the first open,
// cache as the offline fallback. Bump CACHE when the app files change.
const CACHE = 'mod0-v7';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './app.js',
  './three.module.min.js',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon-180.png'
];

// on a weak connection, don't wait forever for the network before using the cache
const NET_TIMEOUT = 5000;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

function store(request, response) {
  if (!response || !response.ok || response.type === 'opaque') return response;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
  return response;
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('timeout')), ms);
    promise.then(
      (value) => { clearTimeout(timer); resolve(value); },
      (error) => { clearTimeout(timer); reject(error); }
    );
  });
}

// network first: fresh files when the network answers, cache when it doesn't
function networkFirst(request, fallbackKey) {
  return withTimeout(fetch(request, { cache: 'no-store' }), NET_TIMEOUT)
    .then((response) => store(request, response))
    .catch(() => caches.match(request, { ignoreSearch: true })
      .then((hit) => hit || (fallbackKey ? caches.match(fallbackKey) : undefined))
      .then((hit) => hit || fetch(request).catch(() => new Response('', { status: 504, statusText: 'offline' }))));
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // the page itself
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, './index.html'));
    return;
  }

  // app shell files: always try the network first so a new build shows up on open
  const isShell = ASSETS.some((asset) => {
    const path = asset.replace('./', '/');
    return url.pathname === path || url.pathname === path.replace(/\/$/, '');
  });

  if (isShell) {
    event.respondWith(networkFirst(request));
    return;
  }

  // anything else: serve the cache, refresh it in the background
  event.respondWith(
    caches.match(request).then((hit) => {
      const network = fetch(request).then((response) => store(request, response)).catch(() => hit);
      return hit || network;
    })
  );
});
