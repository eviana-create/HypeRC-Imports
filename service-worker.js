import { cache } from "react";

const CACHE_NAME = "estoque-roupas-v1";
const urlTocache = [
    "/",
    "/index.html",
    "/produtos.html",
    "/css/style.css",
    "/pwa.js"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => cacheaddAll(urlTocache))
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});