const CACHE_VERSION = "flavian-pwa-v2";
const OFFLINE_URL = "/offline.html";
const APP_SHELL = [OFFLINE_URL, "/icons/icon-192.png", "/icons/icon-512.png"];
const ASSET_EXTENSIONS = [".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".webp", ".woff", ".woff2"];

function isFingerprintNextAsset(path) {
  if (!path.startsWith("/_next/static/")) return false;
  const filename = path.split("/").pop() || "";
  return /-[a-zA-Z0-9_-]{8,}\.(js|css|woff2?)$/.test(filename);
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await Promise.allSettled(APP_SHELL.map((asset) => cache.add(asset)));
    try {
      const response = await fetch("/");
      if (response.ok) {
        await cache.put("/", response.clone());
        const html = await response.text();
        const assets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
          .map((match) => match[1])
          .filter((asset) => asset.startsWith("/") && !asset.includes(" ") && !asset.includes(","))
          .filter((asset) => {
            const path = asset.split("?")[0];
            if (path.startsWith("/_next/static/")) return isFingerprintNextAsset(path);
            return path.startsWith("/icons/") || ASSET_EXTENSIONS.some((extension) => path.endsWith(extension));
          });
        await Promise.allSettled(assets.map((asset) => cache.add(asset)));
      }
    } catch {}
  })());
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key.startsWith("flavian-pwa-") && key !== CACHE_VERSION).map((key) => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.put(request, response.clone())));
          return response;
        })
        .catch(async () => (await caches.match(request)) || (await caches.match("/")) || (await caches.match(OFFLINE_URL)))
    );
    return;
  }

  const path = url.pathname;
  const isStaticAsset = path.startsWith("/_next/static/")
    ? isFingerprintNextAsset(path)
    : path.startsWith("/_next/image") || path.startsWith("/icons/") ||
      ASSET_EXTENSIONS.some((extension) => path.endsWith(extension));

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((response) => {
          if (response.ok) event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.put(request, response.clone())));
          return response;
        });
      })
    );
  }
});
