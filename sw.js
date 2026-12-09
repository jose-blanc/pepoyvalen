/* Para que la app funcione sin señal: guarda la página y las fotos en el teléfono.
   La página se busca primero en internet (así llegan las actualizaciones) y, si no hay señal, sale de lo guardado. */
const CACHE = "oceania-v1";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html", "manifest.json", "icon-180.png", "fotos-web/acdc-lane.jpg","fotos-web/akaroa.jpg","fotos-web/ao-2.jpg","fotos-web/ao.jpg","fotos-web/arrowtown.jpg","fotos-web/auckland-viaduct-harbour.jpg","fotos-web/auckland.jpg","fotos-web/barangaroo-reserve.jpg","fotos-web/barco-murray.jpg","fotos-web/blue-pools.jpg","fotos-web/bondi-to-coogee-2.jpg","fotos-web/bondi-to-coogee.jpg","fotos-web/bondi.jpg","fotos-web/darling-harbour.jpg","fotos-web/fergburger.jpg","fotos-web/glenorchy-2.jpg","fotos-web/glenorchy.jpg","fotos-web/great-ocean-road-2.jpg","fotos-web/great-ocean-road.jpg","fotos-web/heritage-park.jpg","fotos-web/hermitage-foreshore-2.jpg","fotos-web/hermitage-foreshore.jpg","fotos-web/hyams-beach.jpg","fotos-web/maits-rainforest-walk.jpg","fotos-web/manly-ferry.jpg","fotos-web/manly.jpg","fotos-web/mount-cook.jpg","fotos-web/nevis-swing.jpg","fotos-web/okains-bay.jpg","fotos-web/palm-beach.jpg","fotos-web/piha.jpg","fotos-web/port-campbell.jpg","fotos-web/queenstown-gardens.jpg","fotos-web/queenstown-gondola.jpg","fotos-web/queenstown-hill.jpg","fotos-web/robertson-park.jpg","fotos-web/robertsons-park-sunset.jpg","fotos-web/rocky-mountain.jpg","fotos-web/sea-cliff-bridge.jpg","fotos-web/shamarra-alpacas.jpg","fotos-web/shelly-beach.jpg","fotos-web/shotover-jet-boat.jpg","fotos-web/skydive-wanaka.jpg","fotos-web/st-marys-cathedral.jpg","fotos-web/stonyridge.jpg","fotos-web/summit-road.jpg","fotos-web/the-rocks-2.jpg","fotos-web/the-rocks-3.jpg","fotos-web/the-rocks.jpg","fotos-web/twelve-apostles-2.jpg","fotos-web/twelve-apostles-3.jpg","fotos-web/twelve-apostles.jpg","fotos-web/waiheke.jpg","fotos-web/wanaka-tree.jpg","fotos-web/wanaka.jpg","fotos-web/watsons-bay.jpg","fotos-web/yarra-river.jpg"])));
  self.skipWaiting();
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const esPagina = req.mode === "navigate" || req.url.endsWith(".html");
  if(esPagina){
    e.respondWith(fetch(req).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
  } else {
    e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
      if(res.ok || res.type === "opaque"){ const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return res;
    })));
  }
});
