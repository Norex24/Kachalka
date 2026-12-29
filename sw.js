self.addEventListener('install',e=>e.waitUntil(caches.open('gym').then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open('gym').then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))});
