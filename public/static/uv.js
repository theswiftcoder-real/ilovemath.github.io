importScripts("/pages/petezah/bundle.js");
importScripts("/pages/petezah/config.js");
importScripts("/pages/petezah/rizz.sw.js");
importScripts("https://arc.io/arc-sw-core.js");

const sw = new UVServiceWorker();

self.addEventListener("fetch", (event) => event.respondWith(sw.fetch(event)));
