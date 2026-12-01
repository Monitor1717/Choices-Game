/*
 * sw.js: the service worker for a phone (DESIGN.md 14.19).
 *
 * Registered only when the game is served over http or https (js/ui/install.js),
 * never from disk. It keeps every file the game loads in a cache, answers
 * from that cache first, and so lets the game install and play offline. When
 * the list's VERSION changes (any listed file changed), the new worker fills
 * a new cache and drops the old one; the next load uses the new files.
 *
 * The list between the markers is written by js/ui/dev/sw-files.js, which
 * records what the loader really loads. Do not edit it by hand; check-all
 * fails when it is out of date. The vendored WebLLM is not listed: it is
 * fetched only when a player turns flavor on in the browser.
 */
"use strict";

// ---- files: written by js/ui/dev/sw-files.js ----
const VERSION = "339fc314eeb7";
const FILES = [
  "index.html",
  "css/base.css",
  "css/screens.css",
  "css/game.css",
  "js/engine/registry.js",
  "js/ui/dom.js",
  "js/ui/shell.js",
  "js/ui/install.js",
  "js/ui/art.js",
  "js/ui/meters.js",
  "js/ui/chart.js",
  "js/ui/ledger.js",
  "js/ui/sound.js",
  "js/ui/chooser.js",
  "js/ui/flavor.js",
  "js/ui/card.js",
  "js/ui/screens.js",
  "js/ui/main.js",
  "js/engine/rng.js",
  "js/engine/text-checks.js",
  "js/engine/conditions.js",
  "js/engine/templates.js",
  "js/engine/compile.js",
  "js/engine/records.js",
  "js/engine/engine.js",
  "content/packs.js",
  "content/mafia/index.js",
  "content/mafia/pack.js",
  "content/mafia/art.js",
  "content/mafia/sound.js",
  "content/mafia/flavor.js",
  "content/mafia/pools.js",
  "content/mafia/cast.js",
  "content/mafia/origins.js",
  "content/mafia/endings.js",
  "content/mafia/twists.js",
  "content/mafia/cards/intro.js",
  "content/mafia/cards/core-street.js",
  "content/mafia/cards/core-cast.js",
  "content/mafia/cards/core-all-ranks.js",
  "content/mafia/cards/core-vice.js",
  "content/mafia/cards/core-m5-vice.js",
  "content/mafia/cards/core-m5-disputes.js",
  "content/mafia/cards/core-m5-scores.js",
  "content/mafia/cards/core-m5-favors.js",
  "content/mafia/cards/core-m5-collections.js",
  "content/mafia/cards/core-m5-top.js",
  "content/mafia/cards/core-m5-street.js",
  "content/mafia/cards/core-m5-more.js",
  "content/mafia/cards/core-law.js",
  "content/mafia/cards/core-late.js",
  "content/mafia/cards/core-soldier.js",
  "content/mafia/cards/core-capo.js",
  "content/mafia/cards/core-capo-2.js",
  "content/mafia/cards/core-top.js",
  "content/mafia/cards/core-top-2.js",
  "content/mafia/cards/core-top-earnings.js",
  "content/mafia/cards/core-short.js",
  "content/mafia/cards/core-short-top.js",
  "content/mafia/cards/core-seasons-1.js",
  "content/mafia/cards/core-seasons-2.js",
  "content/mafia/cards/core-late-years.js",
  "content/mafia/cards/arc-okoro.js",
  "content/mafia/cards/arc-renzo.js",
  "content/mafia/cards/arc-crumbs.js",
  "content/mafia/cards/arc-deacon.js",
  "content/mafia/cards/arc-bernie.js",
  "content/mafia/cards/arc-prokop.js",
  "content/mafia/cards/arc-decimal.js",
  "content/mafia/cards/arc-dunleavy.js",
  "content/mafia/cards/arc-endings.js",
  "content/mafia/cards/origin-street-kid.js",
  "content/mafia/cards/origin-nephew.js",
  "content/mafia/cards/origin-fresh-out.js",
  "content/mafia/cards/origin-accountant.js",
  "content/mafia/cards/origin-hitter.js",
  "content/mafia/cards/origin-driver.js",
  "content/mafia/cards/origin-widow.js",
  "content/mafia/cards/origin-ex-cop.js",
  "content/mafia/cards/origin-ex-cop-2.js",
  "content/mafia/cards/origin-dock-kid.js",
  "content/mafia/cards/origin-front.js",
  "content/mafia/cards/origin-ci.js",
  "content/mafia/cards/origin-orphan.js",
  "content/mafia/cards/origin-thirds.js",
  "content/mafia/cards/scheduled.js",
  "content/mafia/cards/promotions.js",
  "content/mafia/cards/lifelines.js",
  "content/mafia/cards/health.js",
  "content/mafia/cards/pressure.js",
  "content/mafia/cards/succession.js",
  "content/mafia/cards/heirs.js",
  "content/mafia/cards/ongoing.js",
  "content/mafia/cards/demotion.js",
  "content/cartel/index.js",
  "content/cartel/pack.js",
  "content/cartel/art.js",
  "content/cartel/sound.js",
  "content/cartel/flavor.js",
  "content/cartel/pools.js",
  "content/cartel/cast.js",
  "content/cartel/origins.js",
  "content/cartel/endings.js",
  "content/cartel/twists.js",
  "content/cartel/cards/intro.js",
  "content/cartel/cards/core-street.js",
  "content/cartel/cards/core-mid.js",
  "content/cartel/cards/core-top.js",
  "content/cartel/cards/core-all.js",
  "content/cartel/cards/core-street-2.js",
  "content/cartel/cards/core-mid-2.js",
  "content/cartel/cards/core-top-2.js",
  "content/cartel/cards/core-all-2.js",
  "content/cartel/cards/core-3.js",
  "content/cartel/cards/core-short.js",
  "content/cartel/cards/core-short-2.js",
  "content/cartel/cards/core-late-years.js",
  "content/cartel/cards/arc-whitcomb.js",
  "content/cartel/cards/arc-rosa.js",
  "content/cartel/cards/arc-tailor.js",
  "content/cartel/cards/origin-lookout.js",
  "content/cartel/cards/origin-fisherman.js",
  "content/cartel/cards/origin-chemist.js",
  "content/cartel/cards/origin-cop.js",
  "content/cartel/cards/origin-pilot.js",
  "content/cartel/cards/origin-daughter.js",
  "content/cartel/cards/arc-endings.js",
  "content/cartel/cards/health.js",
  "content/cartel/cards/demotion.js",
  "content/cartel/cards/ongoing.js",
  "content/cartel/cards/scheduled.js",
  "content/cartel/cards/promotions.js",
  "content/cartel/cards/pressure.js",
  "content/cartel/cards/lifelines.js",
  "manifest.webmanifest",
  "content/mafia/icons/icon-192.png",
  "content/mafia/icons/icon-512.png",
  "content/mafia/icons/icon-maskable-192.png",
  "content/mafia/icons/icon-maskable-512.png",
  "content/mafia/icons/apple-touch-icon-180.png",
  "content/mafia/icons/splash-768x1024.png",
  "content/cartel/icons/apple-touch-icon-180.png",
  "content/cartel/icons/splash-768x1024.png"
];
// ---- end of files ----

// One origin can hold several games (a GitHub Pages user site), so the cache
// name carries this worker's scope.
const PREFIX = "mafia-game " + self.registration.scope + " ";
const CACHE = PREFIX + VERSION;

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    // "reload": take each file from the server, not from the browser's HTTP cache.
    return cache.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (names) {
    return Promise.all(names.filter(function (n) { return n.indexOf(PREFIX) === 0 && n !== CACHE; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  // Opening the game, with or without ?seed=, is index.html.
  const key = req.mode === "navigate" ? "index.html" : req;
  event.respondWith(caches.open(CACHE).then(function (cache) {
    return cache.match(key, { ignoreSearch: true }).then(function (hit) {
      return hit || fetch(req);
    });
  }));
});
