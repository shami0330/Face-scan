/* ذخیره آفلاین | Offline Cache: همه فایل‌ها بار اول ذخیره می‌شوند تا بعدش بدون اینترنت کار کند */
const V='fd-v1',F=['./','index.html','human.js'];
for(const m of ['blazeface','facemesh','movenet-lightning','centernet'])F.push(`models/${m}.json`,`models/${m}.bin`);
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
