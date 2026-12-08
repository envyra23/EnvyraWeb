const V='a001-v9',STATIC=['a001.css?v=9','a001-orb.js?v=9','a001-app.js?v=9','a001-ui.js?v=9','a001-logo.png','icon-192.png','icon-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(STATIC.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return; // APIs, Supabase y CDN: siempre a la red
 if(r.mode==='navigate'){ // HTML: red primero, caché si no hay conexión
  e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x;}).catch(()=>caches.match(r).then(x=>x||caches.match('./'))));return;}
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(V).then(h=>h.put(r,c));}return n;})));
});
