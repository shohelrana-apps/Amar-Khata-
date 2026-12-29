const C='khata-v1';
const HOSTS=[location.host,'www.gstatic.com','cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||!HOSTS.includes(u.host)||u.pathname.startsWith('/__/'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:u.host==location.host}).then(r=>r||Response.error())))});
