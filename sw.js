/* ZY Tech Solutions — service worker.
   Objectif : le site reste consultable hors ligne (un visiteur dans un bâtiment sans réseau),
   sans servir une version périmée : les pages passent par le réseau d'abord, les fichiers
   (CSS/JS/icônes) sortent du cache et se mettent à jour en arrière-plan. */
const VERSION = "zy-2026-12-27-7";
const BASE = new URL(self.registration.scope).pathname;
const SHELL = [
  BASE,
  BASE + "index.html",
  BASE + "services.html",
  BASE + "contact.html",
  BASE + "devis.html",
  BASE + "realisations.html",
  BASE + "404.html",
  BASE + "assets/css/style.css?v=20261231",
  BASE + "assets/js/content.js?v=20261231",
  BASE + "assets/js/app.js?v=20261231",
  BASE + "assets/img/favicon.svg",
  BASE + "assets/img/icon-192.png",
  BASE + "assets/img/og-image.png",
  BASE + "manifest.webmanifest"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      // Ne supprimer que nos propres caches : l'origine est partagée par plusieurs applications.
      return Promise.all(keys.filter(function (k) { return k.indexOf("zy-") === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        const copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match(BASE + "index.html"); });
      })
    );
    return;
  }

  // CSS et JS : réseau d'abord, cache en secours. Le cache-first rendait une version
  // périmée au premier chargement après un déploiement (une peinture avec l'ancienne feuille).
  const isAsset = /\.(css|js)$/.test(url.pathname);
  if (isAsset) {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match(BASE + "index.html"); });
      })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (cached) {
      const network = fetch(req).then(function (res) {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
