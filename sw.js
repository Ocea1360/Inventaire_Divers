const cacheName='inventaire-divers-v1-'+self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icone.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 try{const r=await fetch(e.request);if(r.ok)await cache.put(e.request,r.clone());return r}
 catch{return (await cache.match(e.request,{ignoreSearch:true}))||Response.error()}
 })())
});
