/// <reference lib="webworker" />

const worker = globalThis as unknown as ServiceWorkerGlobalScope;
const cacheName = "metcloud-profile-images";
const imageUrls = new Set([
  "https://met6.top/res/avatar_QQ3578235616.jpg",
  "https://met6.top/res/favicon.ico",
]);

worker.addEventListener("activate", (event) => {
  event.waitUntil(worker.clients.claim());
});

worker.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.destination !== "image" || !imageUrls.has(request.url)) return;

  const cache = caches.open(cacheName);
  const network = fetch(request);
  const cached = cache
    .then((store) => store.match(request))
    .catch(() => undefined);

  event.waitUntil(
    network
      .then(async (response) => {
        if (
          response.ok &&
          response.headers.get("content-type")?.startsWith("image/")
        ) {
          const copy = response.clone();
          await (await cache).put(request, copy);
        }
      })
      .catch(() => {}),
  );

  event.respondWith(cached.then((response) => response ?? network));
});

export {};
