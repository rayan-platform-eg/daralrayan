/* Offline cache for the mushaf module. In the app's sw.js add near the top:  importScripts('mushaf/mushaf-sw.js');
   It caches every request under /mushaf/ (cache-first) the first time it is fetched. */
(function () {
  var C = "mushaf-v3";
  self.addEventListener("fetch", function (e) {
    var u = new URL(e.request.url);
    if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.indexOf("/mushaf/") === -1) return;
    e.respondWith(caches.open(C).then(function (c) {
      return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
        return hit || fetch(e.request).then(function (r) { if (r.ok) c.put(e.request, r.clone()); return r; });
      });
    }));
  });
})();
