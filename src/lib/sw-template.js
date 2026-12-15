/* Service worker da Linha Nova. Gerado no build (versão __VERSION__).
   - Páginas: rede primeiro; sem internet, usa a cópia guardada.
   - Arquivos (CSS, JS, fontes, imagens): usa a cópia e atualiza em segundo plano.
   - Textos salvos pelo leitor ficam num cache próprio, que nunca é apagado sozinho. */
const VERSION = '__VERSION__';
const SHELL = 'ln-shell-' + VERSION;
const PAGES = 'ln-paginas-v1';
const ASSETS = 'ln-assets-v1';
const SAVED = 'ln-salvos-v1';
const MAX_PAGES = 60;
const SCOPE = self.registration.scope;
const OFFLINE = new URL('offline/', SCOPE).href;
const ASSET_RE = /\.(?:css|js|mjs|svg|png|jpe?g|webp|avif|gif|ico|woff2?|webmanifest)$/i;

const sameOrigin = (u) => u.origin === self.location.origin;

// Guarda uma página e tudo que ela precisa para abrir sem internet.
async function cacheDeep(cacheName, pageUrl) {
  const cache = await caches.open(cacheName);
  const res = await fetch(pageUrl, { cache: 'reload' });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const html = await res.clone().text();
  await cache.put(pageUrl, res);
  const found = new Set();
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    try {
      const u = new URL(m[1].replace(/&amp;/g, '&'), pageUrl);
      if (sameOrigin(u) && ASSET_RE.test(u.pathname)) found.add(u.href);
    } catch {}
  }
  const assets = await caches.open(ASSETS);
  for (const href of found) {
    try {
      const r = await fetch(href);
      if (!r.ok) continue;
      await assets.put(href, r.clone());
      if (/\.css$/i.test(href)) {
        const css = await r.text();
        for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
          if (/^data:/i.test(m[1])) continue;
          try {
            const u = new URL(m[1], href);
            if (sameOrigin(u) && !(await assets.match(u.href))) {
              const f = await fetch(u.href);
              if (f.ok) await assets.put(u.href, f);
            }
          } catch {}
        }
      }
    } catch {}
  }
}

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    try { await cacheDeep(SHELL, OFFLINE); await cacheDeep(SHELL, SCOPE); } catch {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('ln-shell-') && key !== SHELL) await caches.delete(key);
    await self.clients.claim();
  })());
});

async function pageStrategy(req) {
  const cached = await caches.match(req, { ignoreSearch: true });
  const network = fetch(req).then(async (res) => {
    if (res && res.ok) {
      const cache = await caches.open(PAGES);
      await cache.put(req, res.clone());
      trim(PAGES, MAX_PAGES);
    }
    return res;
  });
  if (cached) {
    // Com internet fraca, não faz o leitor esperar: depois de 3,5 s mostra a cópia guardada.
    return Promise.race([network.catch(() => cached), new Promise((resolve) => setTimeout(() => resolve(cached), 3500))]);
  }
  return network.catch(async () => (await caches.match(OFFLINE)) || Response.error());
}

async function networkFirst(req, cacheName) {
  try {
    const res = await fetch(req);
    if (res.ok) (await caches.open(cacheName)).put(req, res.clone());
    return res;
  } catch {
    return (await caches.match(req, { ignoreSearch: true })) || Response.error();
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(ASSETS);
  const cached = await cache.match(req);
  const network = fetch(req).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
  return cached || (await network) || Response.error();
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!sameOrigin(url) || !url.href.startsWith(SCOPE) || url.pathname.endsWith('/sw.js')) return;
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(pageStrategy(req));
  } else if (url.pathname.endsWith('/search-index.json')) {
    event.respondWith(networkFirst(req, PAGES));
  } else {
    event.respondWith(staleWhileRevalidate(req));
  }
});

// Mensagens da página: salvar ou remover textos para leitura offline.
self.addEventListener('message', (event) => {
  const data = event.data || {};
  const port = event.ports && event.ports[0];
  const reply = (payload) => { if (port) port.postMessage(payload); };
  if (data.type === 'SAVE' && Array.isArray(data.urls)) {
    event.waitUntil((async () => {
      try {
        for (const raw of data.urls) {
          const url = new URL(raw, SCOPE);
          if (sameOrigin(url) && url.href.startsWith(SCOPE)) await cacheDeep(SAVED, url.href);
        }
        reply({ ok: true });
      } catch (error) { reply({ ok: false, error: String(error) }); }
    })());
  } else if (data.type === 'UNSAVE' && Array.isArray(data.urls)) {
    event.waitUntil((async () => {
      const cache = await caches.open(SAVED);
      for (const raw of data.urls) await cache.delete(new URL(raw, SCOPE).href, { ignoreSearch: true });
      reply({ ok: true });
    })());
  } else if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
