// Service Worker: macht die Seite installierbar. Holt immer die neueste Version
// aus dem Internet und nimmt nur ohne Netz die gespeicherte Kopie.
const C="kirchen-uebersetzer-v1";
self.addEventListener("install",e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","icon-512.png","speech-sdk.js","img/hero-cross.jpg","img/church.jpg"]).catch(()=>{}))); });
self.addEventListener("activate",e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch",e=>{
  const r=e.request; if(r.method!=="GET" || new URL(r.url).origin!==location.origin) return;
  e.respondWith(fetch(r).then(res=>{ const copy=res.clone(); caches.open(C).then(c=>c.put(r,copy)).catch(()=>{}); return res; })
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("index.html"))));
});
