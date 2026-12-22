// Network first, so edits show up at once; the last copy is used when offline.
const C="nakshatra-1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","css/style.css","js/data.js","js/markdown.js","js/app.js"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();if(r.ok||r.type==="opaque")e.waitUntil(caches.open(C).then(c=>c.put(e.request,copy)));return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())));
});
