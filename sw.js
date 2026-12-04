/* ذخیره آفلاین | Offline Cache: خود صفحه را نگه می‌دارد؛ فایل‌های بزرگ را خود برنامه موقع دانلود ذخیره می‌کند */
const V='fd-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&/\.wasm$/.test(e.request.url)){const c=res.clone();caches.open(V).then(x=>x.put(e.request,c))}return res}))));
