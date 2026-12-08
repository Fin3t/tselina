// Keeps the game playable without the network. Online, every file is fetched anew and kept, so one reload shows the
// newest build and the page and the world's thread get the same one; when the network fails, or takes longer than
// WAIT and there is a kept copy, the kept copy answers and the file is renewed behind it. The page tells which files
// it had fetched before this worker took over.
// ponytail: on a slow network a load can still mix a kept file with a fresh one until the next good load. A
// versioned cache (a build step writing the file list) if that ever bites.
const CACHE = 'tselina';
const WAIT = 4000;
const SHELL = ['./', 'sim_worker.js', 'pkg/fm_web.js', 'pkg/fm_web_bg.wasm', 'manifest.webmanifest', 'icons/icon-192.png'];

const keep = async (request) => {
  const reply = await fetch(request, { cache: 'no-cache' });
  if (reply.ok) await (await caches.open(CACHE)).put(request, reply.clone());
  return reply;
};

self.oninstall = (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
self.onactivate = (e) => e.waitUntil(self.clients.claim());
self.onmessage = (e) => e.waitUntil(Promise.allSettled(e.data.filter((u) => u.startsWith(self.location.origin)).map(keep)));
self.onfetch = (e) => {
  const { request } = e;
  if (request.method !== 'GET' || !request.url.startsWith(self.location.origin)) return;
  const fresh = keep(request);
  e.waitUntil(fresh.catch(() => {}));
  // A page's address may carry ?mods=...: the one kept page serves them all.
  const kept = caches.match(request, { ignoreSearch: request.mode === 'navigate' });
  const slow = new Promise((done) => setTimeout(done, WAIT)).then(() => kept);
  e.respondWith(Promise.race([fresh.catch(() => kept), slow.then((k) => k || fresh)]).then((r) => r || fresh));
};
