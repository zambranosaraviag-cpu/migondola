// Service worker mínimo: permite instalar el app. Siempre pide la versión nueva (red primero) y usa la copia guardada si no hay señal.
const C='migondola-v60';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(fetch('./',{cache:'no-cache'}).then(r=>r.ok?caches.open(C).then(c=>c.put(new URL('./',location).href,r)):0).catch(()=>{}));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('migondola-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(u.origin+u.pathname,cp));}return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));});
