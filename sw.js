importScripts("mushaf/mushaf-sw.js");
var CACHE = "daralrayan-v24";
var SHELL = [
  "./",
  "index.html",
  "style.css?v=20",
  "theme.js?v=20",
  "app.js?v=22",
  "data.json",
  "manifest.webmanifest",
  "art/kid.svg",
  "art/kid.png?v=20",
  "fonts/amiri-quran.woff2",
  "fonts/ui-arabic.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "sfx/applause.mp3",
  "stories.js?v=20",
  "stories.css?v=20",
  "mushaf/mushaf.js?v=20",
  "mushaf/mushaf.css?v=2",
  "mushaf/mushaf-sw.js",
  "mushaf/data/pages.json",
  "mushaf/fonts/qcf-bsml.ttf",
  "mushaf/flip2.mp3"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(SHELL.map(function (u) {
        return c.add(new Request(u, { cache: "reload" })).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        /* keep this build's caches, cached audio and the mushaf fonts; drop every older build */
        if (k === CACHE || k.indexOf("-audio") !== -1 || k.indexOf("mushaf-") === 0) return;
        return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

var AUDIO_CACHE = "daralrayan-audio";
/* per-ayah clips are served by everyayah.com: public, no key, CORS, byte ranges */
function isAudio(url) { return url.indexOf("everyayah.com/data/") !== -1; }

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = req.url;

  if (isAudio(url)) {
    e.respondWith(cacheFirstAudio(req));
    return;
  }

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy).catch(function () {}); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || caches.match("index.html");
        });
      })
    );
    return;
  }

  /* code and text: network first so a new deploy shows up on the very next load,
     cache only as the offline fallback */
  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.status === 200 && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy).catch(function () {}); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        return hit || caches.match("index.html");
      });
    })
  );
});

/* cache first, then the CDN. The stored copy is what the app pre-downloaded for
   offline listening; when nothing is cached yet the request goes straight to the
   CDN so byte-range streaming stays native. */
function cacheFirstAudio(req) {
  return caches.open(AUDIO_CACHE).then(function (c) {
    return c.match(req.url).then(function (hit) {
      return hit || fetch(req);
    });
  }).catch(function () { return fetch(req); });
}
