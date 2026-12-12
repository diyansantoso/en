/* English Mastery service worker — aman & sederhana.
   - Aset statis (/_next/static, ikon, font): cache-first.
   - Halaman: network-first, fallback cache hanya untuk halaman publik yang pernah dibuka.
   - TIDAK pernah meng-cache: /auth, /dashboard, /admin, /api, permintaan ke Supabase,
     permintaan non-GET, dan permintaan dengan header Authorization. */
const CACHE = "english-mastery-v1";
const STATIC_PREFIXES = ["/_next/static/", "/icons/"];
const NEVER_CACHE_PREFIXES = ["/auth", "/dashboard", "/admin", "/api", "/profile", "/settings"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(["/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"]))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if (req.headers.has("authorization")) return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }
  // Hanya tangani origin sendiri; Supabase & pihak ketiga lewat jaringan biasa.
  if (url.origin !== self.location.origin) return;
  if (NEVER_CACHE_PREFIXES.some((p) => url.pathname.startsWith(p))) return;

  const isStatic =
    STATIC_PREFIXES.some((p) => url.pathname.startsWith(p)) ||
    /\.(?:png|jpg|jpeg|svg|webp|ico|woff2?|css|js)$/.test(url.pathname);

  if (isStatic) {
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(CACHE).then((cache) => cache.put(req, copy));
            }
            return res;
          })
      )
    );
    return;
  }

  // Halaman & navigasi: network-first.
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && req.mode === "navigate") {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
