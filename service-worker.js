const CACHE_NAME = "pvz-offline-v1";

const CACHE_FILES = [
  "./index.html",
  "./manifest.webmanifest",
  "./icons/pvz-icon.svg",
  "./assets/pvz_plants/pea_vertical.jpg",
  "./assets/pvz_plants/pea_vertical_v2.jpg",
  "./assets/pvz_plants/sunflower_vertical.jpg",
  "./assets/pvz_plants/sunflower_vertical_v2.jpg",
  "./assets/pvz_plants/wallnut_vertical.jpg",
  "./assets/pvz_plants/wallnut_vertical_v2.jpg",
  "./assets/pvz_plants/redneedle_vertical.jpg",
  "./assets/pvz_plants/redneedle_vertical_v2.jpg",
  "./assets/pvz_plants/radish_boxer_vertical.jpg",
  "./assets/pvz_plants/corn_cannon2_vertical.jpg",
  "./assets/pvz_plants/squash_vertical.jpg",
  "./assets/pvz_plants/squash_vertical_v2.jpg",
  "./assets/pvz_plants/chomper_vertical.jpg",
  "./assets/pvz_plants/gatling_vertical.jpg",
  "./assets/pvz_plants/gatling_vertical_v2.jpg",
  "./assets/pvz_plants/angel_star_vertical.jpg",
  "./assets/pvz_plants/angel_star_vertical_v2.jpg",
  "./assets/pvz_plants/angel_star_vertical_v3.jpg",
  "./assets/pvz_zombies/normal_zombie.jpg",
  "./assets/pvz_zombies/elite_zombie.jpg",
  "./assets/pvz_zombies/brute_zombie.jpg",
  "./assets/pvz_zombies/giant_boss_zombie.jpg",
  "./assets/pvz_zombies/sleep_boss_zombie.jpg",
  "./assets/pvz_zombies/airdrop_zombie.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CACHE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key !== CACHE_NAME)
        .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          return response;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
